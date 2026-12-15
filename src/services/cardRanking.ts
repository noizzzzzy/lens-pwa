import type {
  CardViewStats,
  DomainId,
  LensCard,
  MediaType,
  PaceTier,
  RegionMode,
  UserPreferences
} from '../types/lens';

export interface CardWeightOptions {
  cardViews: Record<string, CardViewStats>;
  exploredSet: Set<string>;
  preferences: UserPreferences;
  now: number;
  isAvoided?: boolean;
  preferredPaceTier?: PaceTier;
  regionMode?: RegionMode;
  paceTier?: PaceTier;
  currentCard?: LensCard;
  recentDomains?: DomainId[];
}

export interface WeightedGridBatchOptions {
  cardViews: Record<string, CardViewStats>;
  exploredIds: string[];
  preferences: UserPreferences;
  avoidIds?: string[];
  hardExcludeIds?: string[];
  pinFirstId?: string;
  preferredPaceTier?: PaceTier;
  regionMode?: RegionMode;
  limit?: number;
  now?: number;
}

const MIN_CARD_WEIGHT = 0.0005;
const COOLDOWN_WINDOW_MS = 5 * 60 * 1000;

/**
 * Resolves effective view counters, treating legacy exploredIds without cardViews as viewed once.
 */
export function getEffectiveViewStats(
  id: string,
  cardViews: Record<string, CardViewStats>,
  exploredSet: Set<string>
): CardViewStats {
  const recorded = cardViews[id];
  if (recorded) return recorded;
  if (exploredSet.has(id)) {
    return { views: 1, seenInGrid: 0, lastSeenAt: 0 };
  }
  return { views: 0, seenInGrid: 0, lastSeenAt: 0 };
}

/**
 * Computes sampling weight using view-frequency decay, depth tier differentiation, region accessibility, and diversity.
 */
export function computeCardWeight(card: LensCard, opts: CardWeightOptions): number {
  const stats = getEffectiveViewStats(card.id, opts.cardViews, opts.exploredSet);
  const effectiveExposure = stats.views * 1.5 + stats.seenInGrid * 0.45;
  const exposureWeight = 1 / Math.pow(1 + effectiveExposure, 2.2);

  let recencyFactor = 1.0;
  if (stats.views === 0 && stats.seenInGrid === 0) {
    recencyFactor = 1.0;
  } else if (stats.lastSeenAt <= 0) {
    recencyFactor = 0.75;
  } else {
    const ageMs = Math.max(0, opts.now - stats.lastSeenAt);
    if (ageMs < COOLDOWN_WINDOW_MS) {
      recencyFactor = 0.12;
    } else {
      const ageMinutes = ageMs / 60000;
      recencyFactor = Math.min(1, 0.2 + 0.8 * (Math.log1p(ageMinutes - 5) / Math.log1p(1440)));
    }
  }

  const domainPenalty = opts.preferences.domainPenalty[card.domain] ?? 0;
  const domainBoost = opts.preferences.domainBoost[card.domain] ?? 0;
  const sourcePenalty = card.sourceKind ? (opts.preferences.sourcePenalty[card.sourceKind] ?? 0) : 0;

  let weight = exposureWeight * recencyFactor;
  weight /= 1 + domainPenalty * 0.6;
  weight /= 1 + sourcePenalty * 0.8;
  weight *= Math.min(1.6, 1 + domainBoost * 0.15);

  if ((card.isCustom || card.isLivePublic) && stats.views === 0 && stats.seenInGrid === 0) {
    weight *= 1.8;
  }

  // Distinct depth weighting between Shallow (easy), Stretch (stretch), and Deep (deep)
  const activeDepth = opts.preferredPaceTier ?? opts.paceTier;
  if (activeDepth === 'easy') {
    if (card.paceTier === 'easy') weight *= 6.5;
    else if (card.paceTier === 'stretch') weight *= 0.85;
    else weight *= 0.12;

    if (
      card.mediaType === 'painting' ||
      card.mediaType === 'music' ||
      card.mediaType === 'museum' ||
      card.mediaType === 'video' ||
      card.diagram ||
      card.audioDemo ||
      card.canvasDemo
    ) {
      weight *= 1.4;
    }
  } else if (activeDepth === 'stretch') {
    if (card.paceTier === 'stretch') weight *= 6.5;
    else if (card.paceTier === 'deep') weight *= 0.85;
    else weight *= 0.6;

    if (card.mechanismTag_zh || card.role === 'cross') {
      weight *= 1.3;
    }
  } else if (activeDepth === 'deep') {
    if (card.paceTier === 'deep') weight *= 6.5;
    else if (card.paceTier === 'stretch') weight *= 0.85;
    else weight *= 0.12;

    if (
      card.mediaType === 'paper' ||
      card.mediaType === 'book' ||
      card.mediaType === 'column' ||
      card.role === 'counter'
    ) {
      weight *= 1.45;
    }
  }

  // Regional accessibility preference
  if (opts.regionMode === 'cn') {
    if (card.region === 'cn') weight *= 2.1;
    else if (!card.region) weight *= 1.3;
    else weight *= 0.55;
  } else if (opts.regionMode === 'global') {
    if (card.region === 'global') weight *= 1.5;
    else weight *= 1.0;
  }

  if (opts.currentCard) {
    weight *= card.domain !== opts.currentCard.domain ? 2.1 : 0.45;
    weight *= card.cluster !== opts.currentCard.cluster ? 1.5 : 0.8;
  }

  if (opts.recentDomains && opts.recentDomains.length > 0) {
    weight *= opts.recentDomains.includes(card.domain) ? 0.6 : 1.7;
  }

  if (opts.isAvoided) {
    weight *= 0.04;
  }

  return Math.max(MIN_CARD_WEIGHT, weight);
}

/**
 * Selects one item from candidates proportionally to positive weights.
 */
export function pickWeightedOne<T>(candidates: T[], weightFn: (item: T) => number): T | null {
  if (candidates.length === 0) return null;
  if (candidates.length === 1) return candidates[0];

  const weights = candidates.map((item) => Math.max(MIN_CARD_WEIGHT, weightFn(item)));
  const total = weights.reduce((sum, w) => sum + w, 0);
  if (!(total > 0)) return candidates[0];

  let r = Math.random() * total;
  for (let i = 0; i < candidates.length; i++) {
    r -= weights[i];
    if (r <= 0) return candidates[i];
  }
  return candidates[candidates.length - 1];
}

function drawWeightedWithoutReplacement(
  working: LensCard[],
  count: number,
  opts: WeightedGridBatchOptions,
  exploredSet: Set<string>,
  avoidSet: Set<string>,
  now: number,
  existingPicked: LensCard[]
): LensCard[] {
  const picked: LensCard[] = [];
  const domainCounts: Partial<Record<DomainId, number>> = {};
  const mediaCounts: Partial<Record<MediaType, number>> = {};
  for (const prev of existingPicked) {
    domainCounts[prev.domain] = (domainCounts[prev.domain] ?? 0) + 1;
    if (prev.mediaType) mediaCounts[prev.mediaType] = (mediaCounts[prev.mediaType] ?? 0) + 1;
  }

  const domainDupDecay = opts.preferredPaceTier === 'stretch' ? 0.06 : 0.16;

  while (picked.length < count && working.length > 0) {
    const chosen = pickWeightedOne(working, (c) => {
      const base = computeCardWeight(c, {
        cardViews: opts.cardViews,
        exploredSet,
        preferences: opts.preferences,
        preferredPaceTier: opts.preferredPaceTier,
        regionMode: opts.regionMode,
        now,
        isAvoided: avoidSet.has(c.id)
      });
      const dupCount = domainCounts[c.domain] ?? 0;
      const mediaDup = c.mediaType ? (mediaCounts[c.mediaType] ?? 0) : 0;
      return base * Math.pow(domainDupDecay, dupCount) * Math.pow(0.45, mediaDup);
    });
    if (!chosen) break;
    picked.push(chosen);
    domainCounts[chosen.domain] = (domainCounts[chosen.domain] ?? 0) + 1;
    if (chosen.mediaType) {
      mediaCounts[chosen.mediaType] = (mediaCounts[chosen.mediaType] ?? 0) + 1;
    }
    const idx = working.findIndex((x) => x.id === chosen.id);
    if (idx >= 0) working.splice(idx, 1);
  }

  return picked;
}

/**
 * Picks up to `limit` cards for the Discovery grid, supporting full-page refresh via hardExcludeIds.
 */
export function pickWeightedGridBatch(
  pool: LensCard[],
  opts: WeightedGridBatchOptions
): LensCard[] {
  const limit = opts.limit ?? 10;
  if (pool.length === 0) return [];

  const now = opts.now ?? Date.now();
  const exploredSet = new Set(opts.exploredIds);
  const avoidSet = new Set(opts.avoidIds ?? []);
  const hardSet = new Set(opts.hardExcludeIds ?? []);

  const pinCard = opts.pinFirstId ? pool.find((c) => c.id === opts.pinFirstId) : undefined;
  const remaining = pinCard ? pool.filter((c) => c.id !== pinCard.id) : [...pool];

  if (pool.length <= limit) {
    const sorted = [...remaining].sort((a, b) => {
      const wa = computeCardWeight(a, {
        cardViews: opts.cardViews,
        exploredSet,
        preferences: opts.preferences,
        preferredPaceTier: opts.preferredPaceTier,
        regionMode: opts.regionMode,
        now,
        isAvoided: hardSet.has(a.id) || avoidSet.has(a.id)
      });
      const wb = computeCardWeight(b, {
        cardViews: opts.cardViews,
        exploredSet,
        preferences: opts.preferences,
        preferredPaceTier: opts.preferredPaceTier,
        regionMode: opts.regionMode,
        now,
        isAvoided: hardSet.has(b.id) || avoidSet.has(b.id)
      });
      return wb - wa;
    });
    return pinCard ? [pinCard, ...sorted] : sorted;
  }

  const picked: LensCard[] = pinCard ? [pinCard] : [];
  const needed = limit - picked.length;

  // Prefer cards strictly outside hardExcludeIds first for true full-page refresh
  const nonExcluded = remaining.filter((c) => !hardSet.has(c.id));
  if (nonExcluded.length >= needed) {
    const drawn = drawWeightedWithoutReplacement(
      [...nonExcluded],
      needed,
      opts,
      exploredSet,
      avoidSet,
      now,
      picked
    );
    return [...picked, ...drawn];
  }

  const firstPass = drawWeightedWithoutReplacement(
    [...nonExcluded],
    nonExcluded.length,
    opts,
    exploredSet,
    avoidSet,
    now,
    picked
  );
  const combined = [...picked, ...firstPass];
  const stillNeeded = limit - combined.length;
  if (stillNeeded <= 0) return combined;

  const pickedIds = new Set(combined.map((c) => c.id));
  const fallbackExcluded = remaining.filter((c) => !pickedIds.has(c.id));
  const secondPass = drawWeightedWithoutReplacement(
    fallbackExcluded,
    stillNeeded,
    opts,
    exploredSet,
    avoidSet,
    now,
    combined
  );
  return [...combined, ...secondPass];
}
