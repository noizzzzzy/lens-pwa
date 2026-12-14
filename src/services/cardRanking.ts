import type {
  CardViewStats,
  DomainId,
  LensCard,
  PaceTier,
  UserPreferences
} from '../types/lens';

export interface CardWeightOptions {
  cardViews: Record<string, CardViewStats>;
  exploredSet: Set<string>;
  preferences: UserPreferences;
  now: number;
  isAvoided?: boolean;
  paceTier?: PaceTier;
  currentCard?: LensCard;
  recentDomains?: DomainId[];
}

export interface WeightedGridBatchOptions {
  cardViews: Record<string, CardViewStats>;
  exploredIds: string[];
  preferences: UserPreferences;
  avoidIds?: string[];
  pinFirstId?: string;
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
 * Computes sampling weight for a card using view-frequency decay, recency cooldown, and preferences.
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
    weight *= 2.0;
  }

  if (opts.paceTier) {
    weight *= card.paceTier === opts.paceTier ? 1.45 : 0.9;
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

function interleaveSmallPoolByDomain(items: LensCard[]): LensCard[] {
  const buckets = new Map<DomainId, LensCard[]>();
  for (const item of items) {
    const arr = buckets.get(item.domain) ?? [];
    arr.push(item);
    buckets.set(item.domain, arr);
  }
  const queues = Array.from(buckets.values());
  const out: LensCard[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const q of queues) {
      const next = q.shift();
      if (next) {
        out.push(next);
        added = true;
      }
    }
  }
  return out;
}

/**
 * Picks up to `limit` cards for the Discovery grid, favoring unseen cards and domain diversity.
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

  const pinCard = opts.pinFirstId ? pool.find((c) => c.id === opts.pinFirstId) : undefined;
  const remaining = pinCard ? pool.filter((c) => c.id !== pinCard.id) : [...pool];

  if (pool.length <= limit) {
    const sorted = [...remaining].sort((a, b) => {
      const sa = getEffectiveViewStats(a.id, opts.cardViews, exploredSet);
      const sb = getEffectiveViewStats(b.id, opts.cardViews, exploredSet);
      const expA = sa.views * 1.5 + sa.seenInGrid * 0.45;
      const expB = sb.views * 1.5 + sb.seenInGrid * 0.45;
      if (Math.abs(expA - expB) > 0.001) return expA - expB;
      return sa.lastSeenAt - sb.lastSeenAt;
    });
    const interleaved = interleaveSmallPoolByDomain(sorted);
    return pinCard ? [pinCard, ...interleaved] : interleaved;
  }

  const picked: LensCard[] = [];
  const domainCounts: Partial<Record<DomainId, number>> = {};

  if (pinCard) {
    picked.push(pinCard);
    domainCounts[pinCard.domain] = 1;
  }

  const working = [...remaining];
  while (picked.length < limit && working.length > 0) {
    const chosen = pickWeightedOne(working, (c) => {
      const base = computeCardWeight(c, {
        cardViews: opts.cardViews,
        exploredSet,
        preferences: opts.preferences,
        now,
        isAvoided: avoidSet.has(c.id)
      });
      const dupCount = domainCounts[c.domain] ?? 0;
      return base * Math.pow(0.18, dupCount);
    });
    if (!chosen) break;
    picked.push(chosen);
    domainCounts[chosen.domain] = (domainCounts[chosen.domain] ?? 0) + 1;
    const idx = working.findIndex((x) => x.id === chosen.id);
    if (idx >= 0) working.splice(idx, 1);
  }

  return picked;
}
