import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Compass,
  HelpCircle,
  Moon,
  Network,
  Plus,
  Search,
  Sun
} from 'lucide-react';
import type {
  ClusterId,
  CompanionView,
  DomainId,
  Lang,
  LensCard,
  LinkKind,
  PaceTier,
  PersistedVault,
  RegionMode,
  SpaceId
} from './types/lens';
import { I18N } from './data/i18n';
import { SEED_CARDS } from './data/seedMechanisms';
import { CURATED_ATLAS_CARDS } from './data/curatedAtlas';
import { deriveFromExistingCard } from './services/localExtractor';
import {
  clearVault,
  DEFAULT_VAULT,
  loadVault,
  saveVault
} from './services/storage';
import type { AudioDemoKey } from './services/audioEngine';
import { isCompleteLiveCard } from './services/cardQuality';
import { computeCardWeight, pickWeightedGridBatch, pickWeightedOne } from './services/cardRanking';
import { ExploreView } from './components/ExploreView';

const MechanismMapView = lazy(() =>
  import('./components/MechanismMapView').then((m) => ({ default: m.MechanismMapView }))
);
const SparksView = lazy(() =>
  import('./components/SparksView').then((m) => ({ default: m.SparksView }))
);
const CommandCaptureModal = lazy(() =>
  import('./components/CommandCaptureModal').then((m) => ({ default: m.CommandCaptureModal }))
);
const FullTextReaderModal = lazy(() =>
  import('./components/FullTextReaderModal').then((m) => ({ default: m.FullTextReaderModal }))
);

function getPaceTier(pace: number): PaceTier {
  if (pace < 0.33) return 'easy';
  if (pace <= 0.67) return 'stretch';
  return 'deep';
}

function buildCardsMap(customCards: LensCard[]): Record<string, LensCard> {
  const map: Record<string, LensCard> = { ...SEED_CARDS, ...CURATED_ATLAS_CARDS };
  for (const c of customCards) {
    map[c.id] = c;
  }
  return map;
}

function filterPoolForGrid(
  map: Record<string, LensCard>,
  opts: {
    dismissedIds: string[];
    bookmarkedIds: string[];
    showBookmarksOnly: boolean;
    clusterFilter: ClusterId | 'all' | 'custom';
    domainFilter: DomainId | 'all';
  }
): LensCard[] {
  const dismissedSet = new Set(opts.dismissedIds);
  const bookmarkedSet = new Set(opts.bookmarkedIds);
  return Object.values(map).filter((c) => {
    if (dismissedSet.has(c.id)) return false;
    if (opts.showBookmarksOnly && !bookmarkedSet.has(c.id)) return false;
    if (opts.clusterFilter === 'custom' && !c.isCustom && !c.isLivePublic) return false;
    if (
      opts.clusterFilter !== 'all' &&
      opts.clusterFilter !== 'custom' &&
      c.cluster !== opts.clusterFilter
    ) {
      return false;
    }
    if (opts.domainFilter !== 'all' && c.domain !== opts.domainFilter) return false;
    return true;
  });
}

export default function App() {
  const [vault, setVault] = useState<PersistedVault>(DEFAULT_VAULT);
  const [hydrated, setHydrated] = useState(false);

  const [space, setSpace] = useState<SpaceId>('browse');
  const [browseMode, setBrowseMode] = useState<'grid' | 'focus'>('grid');
  const [gridOffset, setGridOffset] = useState(0);
  const [clusterFilter, setClusterFilter] = useState<ClusterId | 'all' | 'custom'>('all');
  const [domainFilter, setDomainFilter] = useState<DomainId | 'all'>('all');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [gridBatchTick, setGridBatchTick] = useState(0);
  const [gridBatchIds, setGridBatchIds] = useState<string[]>(() =>
    pickWeightedGridBatch(Object.values({ ...SEED_CARDS, ...CURATED_ATLAS_CARDS }), {
      cardViews: DEFAULT_VAULT.cardViews,
      exploredIds: DEFAULT_VAULT.exploredIds,
      preferences: DEFAULT_VAULT.preferences,
      preferredPaceTier: getPaceTier(DEFAULT_VAULT.pace),
      regionMode: DEFAULT_VAULT.regionMode,
      limit: 10
    }).map((c) => c.id)
  );
  const [bilingual, setBilingual] = useState(false);
  const [trail, setTrail] = useState<string[]>(['crayfish']);
  const [companion, setCompanion] = useState<CompanionView | null>(null);

  // Interactive demo states
  const [grainLevel, setGrainLevel] = useState(0); // 0..100
  const [bridgeLoad, setBridgeLoad] = useState(40); // 0..100
  const [slimeStage, setSlimeStage] = useState(2); // 0 | 1 | 2
  const [activeAudio, setActiveAudio] = useState<string | null>(null);

  // Live public API state
  const [isFetchingLive, setIsFetchingLive] = useState(false);
  const [isLeapingDomain, setIsLeapingDomain] = useState(false);
  const [liveNotice, setLiveNotice] = useState<string | null>(null);
  const translateTrackRef = useRef<Set<string>>(new Set());
  const recentIdsRef = useRef<string[]>(['crayfish']);
  const recentDomainsRef = useRef<DomainId[]>(['bio']);
  const recentBatchIdsRef = useRef<string[]>([]);

  // Overlays & Dismiss Toast
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteTab, setPaletteTab] = useState<'search' | 'capture'>('search');
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [readerCardId, setReaderCardId] = useState<string | null>(null);
  const [dismissNotice, setDismissNotice] = useState<{
    cardId: string;
    title: string;
    domain: DomainId;
    sourceKind?: string;
  } | null>(null);
  const dismissTimerRef = useRef<number | null>(null);
  const skipNextAutoSyncRef = useRef(false);

  // Load IndexedDB vault on mount and prune incomplete/broken cached live cards
  useEffect(() => {
    let active = true;
    loadVault().then((loaded) => {
      if (!active) return;
      const savedSet = new Set(loaded.savedSparks);
      const bookmarkedSet = new Set(loaded.bookmarkedIds);
      const cleanedCustom = loaded.customCards.filter(
        (c) => !c.isLivePublic || savedSet.has(c.id) || bookmarkedSet.has(c.id) || isCompleteLiveCard(c)
      );
      const normalizedLoaded =
        cleanedCustom.length === loaded.customCards.length
          ? loaded
          : { ...loaded, customCards: cleanedCustom };

      if (normalizedLoaded.customCards.some((c) => c.isLivePublic)) {
        void import('./services/publicKnowledge').then(({ seedSeenPublicCards }) => {
          if (active) seedSeenPublicCards(normalizedLoaded.customCards);
        });
      }
      const loadedMap = buildCardsMap(normalizedLoaded.customCards);
      const initialPool = filterPoolForGrid(loadedMap, {
        dismissedIds: normalizedLoaded.dismissedIds,
        bookmarkedIds: normalizedLoaded.bookmarkedIds,
        showBookmarksOnly: false,
        clusterFilter: 'all',
        domainFilter: 'all'
      });
      setVault(normalizedLoaded);
      setGridBatchIds(
        pickWeightedGridBatch(initialPool, {
          cardViews: normalizedLoaded.cardViews,
          exploredIds: normalizedLoaded.exploredIds,
          preferences: normalizedLoaded.preferences,
          preferredPaceTier: getPaceTier(normalizedLoaded.pace),
          regionMode: normalizedLoaded.regionMode,
          limit: 10
        }).map((c) => c.id)
      );
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', vault.theme);
  }, [vault.theme]);

  // Persist vault whenever hydrated state changes
  useEffect(() => {
    if (!hydrated) return;
    void saveVault(vault);
  }, [vault, hydrated]);

  // Debounced automatic backup to bound local cloud-drive file or WebDAV (when enabled)
  useEffect(() => {
    if (!hydrated) return;
    if (skipNextAutoSyncRef.current) {
      skipNextAutoSyncRef.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      void import('./services/sync').then(
        async ({ loadWebDavConfig, pushVaultToWebDav, writeToBoundBackupFile }) => {
          await writeToBoundBackupFile(vault, false);
          const cfg = loadWebDavConfig();
          if (cfg.autoSync && cfg.url.trim()) {
            await pushVaultToWebDav(cfg, vault);
          }
        }
      );
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [vault, hydrated]);

  // Automatically translate live public cards (including persisted cards & bilingual mode)
  useEffect(() => {
    if (!hydrated) return;
    const liveCards = vault.customCards.filter((c) => c.isLivePublic);
    if (liveCards.length === 0) return;

    const neededLangs: Lang[] = bilingual
      ? [vault.lang, vault.lang === 'zh' ? 'en' : 'zh']
      : [vault.lang];

    let active = true;
    void import('./services/translator').then(({ needsTranslation, translateCardForLang }) => {
      if (!active) return;
      const tasks: Array<{ card: LensCard; targetLang: Lang; key: string }> = [];
      for (const card of liveCards) {
        for (const targetLang of neededLangs) {
          const key = `${card.id}:${targetLang}`;
          if (!translateTrackRef.current.has(key) && needsTranslation(card, targetLang)) {
            tasks.push({ card, targetLang, key });
          }
        }
        if (tasks.length >= 4) break;
      }

      if (tasks.length === 0) return;

      for (const item of tasks) {
        translateTrackRef.current.add(item.key);
      }

      void Promise.all(
        tasks.map(async ({ card, targetLang }) => {
          const updated = await translateCardForLang(card, targetLang, vault.regionMode);
          return { original: card, updated };
        })
      ).then((results) => {
        if (!active) return;
        const updatesById = new Map<string, LensCard>();
        for (const { original, updated } of results) {
          if (updated !== original) {
            const prevMerged = updatesById.get(original.id) ?? original;
            updatesById.set(original.id, {
              ...prevMerged,
              title_zh:
                updated.title_zh !== original.title_zh ? updated.title_zh : prevMerged.title_zh,
              title_en:
                updated.title_en !== original.title_en ? updated.title_en : prevMerged.title_en,
              body_zh: updated.body_zh !== original.body_zh ? updated.body_zh : prevMerged.body_zh,
              body_en: updated.body_en !== original.body_en ? updated.body_en : prevMerged.body_en
            });
          }
        }
        if (updatesById.size > 0) {
          setVault((prev) => ({
            ...prev,
            customCards: prev.customCards.map((c) => updatesById.get(c.id) ?? c)
          }));
        }
      });
    });

    return () => {
      active = false;
    };
  }, [bilingual, hydrated, vault.customCards, vault.lang, vault.regionMode]);

  const cardsMap = useMemo<Record<string, LensCard>>(() => buildCardsMap(vault.customCards), [
    vault.customCards
  ]);

  const filteredGridPool = useMemo(
    () =>
      filterPoolForGrid(cardsMap, {
        dismissedIds: vault.dismissedIds,
        bookmarkedIds: vault.bookmarkedIds,
        showBookmarksOnly,
        clusterFilter,
        domainFilter
      }),
    [cardsMap, clusterFilter, domainFilter, showBookmarksOnly, vault.bookmarkedIds, vault.dismissedIds]
  );

  const gridCards = useMemo<LensCard[]>(() => {
    if (showBookmarksOnly) {
      const poolById = new Map(filteredGridPool.map((c) => [c.id, c]));
      const orderedBookmarks: LensCard[] = [];
      for (const id of vault.bookmarkedIds) {
        const card = poolById.get(id);
        if (card) {
          orderedBookmarks.push(card);
          poolById.delete(id);
        }
      }
      for (const rest of poolById.values()) {
        orderedBookmarks.push(rest);
      }
      if (orderedBookmarks.length <= 10) return orderedBookmarks;
      const start = gridOffset % orderedBookmarks.length;
      return Array.from(
        { length: 10 },
        (_, idx) => orderedBookmarks[(start + idx) % orderedBookmarks.length]
      );
    }

    const dismissedSet = new Set(vault.dismissedIds);
    const chosen = gridBatchIds
      .map((id) => cardsMap[id])
      .filter((c): c is LensCard => Boolean(c && !dismissedSet.has(c.id)));
    if (chosen.length > 0) return chosen.slice(0, 10);
    return filteredGridPool.slice(0, 10);
  }, [
    cardsMap,
    filteredGridPool,
    gridBatchIds,
    gridOffset,
    showBookmarksOnly,
    vault.bookmarkedIds,
    vault.dismissedIds
  ]);

  const currentCardId = trail[trail.length - 1] || 'crayfish';
  const currentCard = cardsMap[currentCardId] || SEED_CARDS.crayfish;
  const t = I18N[vault.lang];
  const paceKey = getPaceTier(vault.pace);

  const markExplored = useCallback((id: string) => {
    const now = Date.now();
    setVault((prev) => {
      const prevEntry = prev.cardViews[id];
      const baseViews = prevEntry
        ? prevEntry.views
        : prev.exploredIds.includes(id)
          ? 1
          : 0;
      return {
        ...prev,
        exploredIds: prev.exploredIds.includes(id)
          ? prev.exploredIds
          : [...prev.exploredIds, id],
        cardViews: {
          ...prev.cardViews,
          [id]: {
            views: baseViews + 1,
            seenInGrid: prevEntry?.seenInGrid ?? 0,
            lastSeenAt: now
          }
        }
      };
    });
  }, []);

  const recordVisited = useCallback((id: string) => {
    const card = cardsMap[id];
    recentIdsRef.current = [...recentIdsRef.current.filter((x) => x !== id), id].slice(-6);
    if (card) {
      recentDomainsRef.current = [
        ...recentDomainsRef.current.filter((d) => d !== card.domain),
        card.domain
      ].slice(-5);
    }
  }, [cardsMap]);

  const pickNextCardId = useCallback(
    (fromId: string) => {
      const feedCards = Object.values(cardsMap).filter(
        (c) => c.inFeed && !vault.dismissedIds.includes(c.id)
      );
      let pool = feedCards.filter(
        (c) => c.id !== fromId && !recentIdsRef.current.slice(-4).includes(c.id)
      );
      if (pool.length === 0) {
        pool = feedCards.filter((c) => c.id !== fromId);
      }
      if (clusterFilter !== 'all') {
        const sub = pool.filter((c) =>
          clusterFilter === 'custom'
            ? Boolean(c.isCustom || c.isLivePublic)
            : c.cluster === clusterFilter
        );
        if (sub.length > 0) pool = sub;
      }
      if (domainFilter !== 'all') {
        const domSub = pool.filter((c) => c.domain === domainFilter);
        if (domSub.length > 0) pool = domSub;
      }
      if (pool.length === 0) return 'crayfish';

      const now = Date.now();
      const exploredSet = new Set(vault.exploredIds);
      const tier = getPaceTier(vault.pace);
      const cur = cardsMap[fromId];
      const recentDomains = recentDomainsRef.current.slice(-3);

      const pickedCard =
        pickWeightedOne(pool, (c) =>
          computeCardWeight(c, {
            cardViews: vault.cardViews,
            exploredSet,
            preferences: vault.preferences,
            now,
            paceTier: tier,
            currentCard: cur,
            recentDomains
          })
        ) ?? pool[0];

      recordVisited(pickedCard.id);
      return pickedCard.id;
    },
    [
      cardsMap,
      clusterFilter,
      domainFilter,
      recordVisited,
      vault.cardViews,
      vault.dismissedIds,
      vault.exploredIds,
      vault.pace,
      vault.preferences
    ]
  );

  const stopAudio = useCallback(() => {
    setActiveAudio(null);
    void import('./services/audioEngine').then(({ stopAllAudio }) => stopAllAudio());
  }, []);

  const handlePlayDemo = useCallback(
    (key: AudioDemoKey) => {
      if (activeAudio === key) {
        stopAudio();
        return;
      }
      setActiveAudio(key);
      void import('./services/audioEngine').then(({ playSensoryDemo }) =>
        playSensoryDemo(key, () => setActiveAudio(null))
      );
    },
    [activeAudio, stopAudio]
  );

  const handlePlayLocalAudio = useCallback(
    (id: string, url: string) => {
      if (activeAudio === id) {
        stopAudio();
        return;
      }
      setActiveAudio(id);
      void import('./services/audioEngine').then(({ playLocalAudioUrl }) =>
        playLocalAudioUrl(url, () => setActiveAudio(null))
      );
    },
    [activeAudio, stopAudio]
  );

  const handleNext = useCallback(() => {
    const nxt = pickNextCardId(currentCard.id);
    markExplored(nxt);
    setTrail([nxt]);
    setCompanion(null);
    setLiveNotice(null);
    stopAudio();
  }, [currentCard.id, markExplored, pickNextCardId, stopAudio]);

  const handleSkip = useCallback(() => {
    setVault((prev) => ({
      ...prev,
      pace: Math.max(0.1, Number((prev.pace - 0.14).toFixed(2)))
    }));
    const nxt = pickNextCardId(currentCard.id);
    markExplored(nxt);
    setTrail([nxt]);
    setCompanion(null);
    setLiveNotice(null);
    stopAudio();
  }, [currentCard.id, markExplored, pickNextCardId, stopAudio]);

  const handleToggleSave = useCallback((id: string) => {
    setVault((prev) => {
      const exists = prev.savedSparks.includes(id);
      return {
        ...prev,
        savedSparks: exists
          ? prev.savedSparks.filter((x) => x !== id)
          : [id, ...prev.savedSparks],
        exploredIds: prev.exploredIds.includes(id) ? prev.exploredIds : [...prev.exploredIds, id],
        pace: exists ? prev.pace : Math.min(0.95, Number((prev.pace + 0.1).toFixed(2)))
      };
    });
  }, []);

  const handleOpenCompanion = useCallback(
    (kind: LinkKind) => {
      if (companion?.type === kind) {
        setCompanion(null);
        return;
      }
      if (kind === 'cross') {
        const list = currentCard.links.cross;
        if (list.length > 0) {
          setCompanion({
            type: 'cross',
            crossIdx: 0,
            targetId: list[0].targetId,
            why_zh: list[0].why_zh,
            why_en: list[0].why_en
          });
          markExplored(list[0].targetId);
          setVault((prev) => ({
            ...prev,
            pace: Math.min(0.95, Number((prev.pace + 0.08).toFixed(2)))
          }));
        }
      } else {
        const lk = currentCard.links[kind];
        setCompanion({
          type: kind,
          targetId: lk.targetId,
          why_zh: lk.why_zh,
          why_en: lk.why_en
        });
        markExplored(lk.targetId);
      }
    },
    [companion?.type, currentCard.links, markExplored]
  );

  const handleSwapCross = useCallback(() => {
    const list = currentCard.links.cross;
    if (list.length <= 1 || companion?.type !== 'cross') return;
    const nextIdx = ((companion.crossIdx ?? 0) + 1) % list.length;
    setCompanion({
      type: 'cross',
      crossIdx: nextIdx,
      targetId: list[nextIdx].targetId,
      why_zh: list[nextIdx].why_zh,
      why_en: list[nextIdx].why_en
    });
    markExplored(list[nextIdx].targetId);
  }, [companion, currentCard.links.cross, markExplored]);

  const handleFollowCompanion = useCallback(
    (id: string) => {
      if (!cardsMap[id]) return;
      markExplored(id);
      setTrail((prev) => [...prev, id]);
      setCompanion(null);
      setLiveNotice(null);
      stopAudio();
    },
    [cardsMap, markExplored, stopAudio]
  );

  const handleJumpTrail = useCallback(
    (idx: number) => {
      setTrail((prev) => prev.slice(0, idx + 1));
      setCompanion(null);
      stopAudio();
    },
    [stopAudio]
  );

  const handleInspectCard = useCallback(
    (id: string) => {
      markExplored(id);
      setTrail([id]);
      setCompanion(null);
      setLiveNotice(null);
      setBrowseMode('focus');
      stopAudio();
    },
    [markExplored, stopAudio]
  );

  const handleQuickCompareCard = useCallback(
    (id: string) => {
      const card = cardsMap[id];
      if (!card) return;
      markExplored(id);
      setTrail([id]);
      setLiveNotice(null);
      stopAudio();
      const firstCross = card.links.cross?.[0];
      if (firstCross) {
        setCompanion({
          type: 'cross',
          crossIdx: 0,
          targetId: firstCross.targetId,
          why_zh: firstCross.why_zh,
          why_en: firstCross.why_en
        });
        markExplored(firstCross.targetId);
      } else {
        setCompanion(null);
      }
      setBrowseMode('focus');
    },
    [cardsMap, markExplored, stopAudio]
  );

  const handleShuffleGrid = useCallback(() => {
    if (showBookmarksOnly) {
      setGridOffset((v) => v + 10);
      setGridBatchTick((v) => v + 1);
      return;
    }

    const now = Date.now();
    const nextCardViews = { ...vault.cardViews };
    const exploredSet = new Set(vault.exploredIds);
    for (const id of gridBatchIds) {
      const prevEntry = nextCardViews[id];
      const baseViews = prevEntry ? prevEntry.views : exploredSet.has(id) ? 1 : 0;
      nextCardViews[id] = {
        views: baseViews,
        seenInGrid: (prevEntry?.seenInGrid ?? 0) + 1,
        lastSeenAt: now
      };
    }

    setVault((prev) => ({
      ...prev,
      cardViews: {
        ...prev.cardViews,
        ...Object.fromEntries(gridBatchIds.map((id) => [id, nextCardViews[id]]))
      }
    }));

    const updatedRecent = Array.from(
      new Set([...gridBatchIds, ...recentBatchIdsRef.current])
    ).slice(0, 30);
    recentBatchIdsRef.current = updatedRecent;

    const activeTier = getPaceTier(vault.pace);
    const nextBatch = pickWeightedGridBatch(filteredGridPool, {
      cardViews: nextCardViews,
      exploredIds: vault.exploredIds,
      preferences: vault.preferences,
      hardExcludeIds: gridBatchIds,
      avoidIds: updatedRecent,
      preferredPaceTier: activeTier,
      regionMode: vault.regionMode,
      limit: 10,
      now
    });

    let nextIds = nextBatch.map((c) => c.id);
    if (nextIds.length > 1 && nextIds.join(',') === gridBatchIds.join(',')) {
      nextIds = [...nextIds.slice(1), nextIds[0]];
    }
    setGridBatchIds(nextIds);
    setGridBatchTick((v) => v + 1);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [
    filteredGridPool,
    gridBatchIds,
    showBookmarksOnly,
    vault.cardViews,
    vault.exploredIds,
    vault.pace,
    vault.preferences,
    vault.regionMode
  ]);

  const handleSelectDepth = useCallback(
    (tier: PaceTier) => {
      const nextPace = tier === 'easy' ? 0.2 : tier === 'stretch' ? 0.5 : 0.85;
      setVault((prev) => ({ ...prev, pace: nextPace }));
      if (!showBookmarksOnly) {
        const nextBatch = pickWeightedGridBatch(filteredGridPool, {
          cardViews: vault.cardViews,
          exploredIds: vault.exploredIds,
          preferences: vault.preferences,
          hardExcludeIds: gridBatchIds,
          preferredPaceTier: tier,
          regionMode: vault.regionMode,
          limit: 10
        });
        setGridBatchIds(nextBatch.map((c) => c.id));
        setGridBatchTick((v) => v + 1);
      }
      if (browseMode === 'focus') {
        const tierCandidates = filteredGridPool.filter(
          (c) => c.inFeed && c.paceTier === tier && c.id !== currentCardId
        );
        const pool = tierCandidates.length > 0 ? tierCandidates : filteredGridPool.filter((c) => c.inFeed);
        const exploredSet = new Set(vault.exploredIds);
        const now = Date.now();
        const picked = pickWeightedOne(pool, (c) =>
          computeCardWeight(c, {
            cardViews: vault.cardViews,
            exploredSet,
            preferences: vault.preferences,
            preferredPaceTier: tier,
            regionMode: vault.regionMode,
            now
          })
        );
        if (picked) {
          markExplored(picked.id);
          recordVisited(picked.id);
          setTrail([picked.id]);
          setCompanion(null);
          stopAudio();
        }
      }
    },
    [
      browseMode,
      currentCardId,
      filteredGridPool,
      gridBatchIds,
      markExplored,
      recordVisited,
      showBookmarksOnly,
      stopAudio,
      vault.cardViews,
      vault.exploredIds,
      vault.preferences,
      vault.regionMode
    ]
  );

  const handleToggleRegion = useCallback(() => {
    const nextRegion: RegionMode = vault.regionMode === 'cn' ? 'global' : 'cn';
    setVault((prev) => ({ ...prev, regionMode: nextRegion }));
    if (!showBookmarksOnly) {
      const nextBatch = pickWeightedGridBatch(filteredGridPool, {
        cardViews: vault.cardViews,
        exploredIds: vault.exploredIds,
        preferences: vault.preferences,
        hardExcludeIds: gridBatchIds,
        preferredPaceTier: getPaceTier(vault.pace),
        regionMode: nextRegion,
        limit: 10
      });
      setGridBatchIds(nextBatch.map((c) => c.id));
      setGridBatchTick((v) => v + 1);
    }
  }, [
    filteredGridPool,
    gridBatchIds,
    showBookmarksOnly,
    vault.cardViews,
    vault.exploredIds,
    vault.pace,
    vault.preferences,
    vault.regionMode
  ]);

  const handleSetDomainFilter = useCallback(
    (d: DomainId | 'all') => {
      setDomainFilter(d);
      setGridOffset(0);
      const nextPool = filterPoolForGrid(cardsMap, {
        dismissedIds: vault.dismissedIds,
        bookmarkedIds: vault.bookmarkedIds,
        showBookmarksOnly,
        clusterFilter,
        domainFilter: d
      });
      if (!showBookmarksOnly) {
        setGridBatchIds(
          pickWeightedGridBatch(nextPool, {
            cardViews: vault.cardViews,
            exploredIds: vault.exploredIds,
            preferences: vault.preferences,
            limit: 10
          }).map((c) => c.id)
        );
      }

      if (browseMode === 'focus' && d !== 'all') {
        const candidates = nextPool.filter((item) => item.inFeed);
        const pool = candidates.length > 0 ? candidates : nextPool;
        const exploredSet = new Set(vault.exploredIds);
        const now = Date.now();
        const match = pickWeightedOne(pool, (c) =>
          computeCardWeight(c, {
            cardViews: vault.cardViews,
            exploredSet,
            preferences: vault.preferences,
            now
          })
        );
        if (match) {
          markExplored(match.id);
          recordVisited(match.id);
          setTrail([match.id]);
          setCompanion(null);
          stopAudio();
        }
      }
    },
    [
      browseMode,
      cardsMap,
      clusterFilter,
      markExplored,
      recordVisited,
      showBookmarksOnly,
      stopAudio,
      vault.bookmarkedIds,
      vault.cardViews,
      vault.dismissedIds,
      vault.exploredIds,
      vault.preferences
    ]
  );

  const handleSetCluster = useCallback(
    (c: ClusterId | 'all' | 'custom') => {
      setClusterFilter(c);
      setDomainFilter('all');
      setGridOffset(0);
      const nextPool = filterPoolForGrid(cardsMap, {
        dismissedIds: vault.dismissedIds,
        bookmarkedIds: vault.bookmarkedIds,
        showBookmarksOnly,
        clusterFilter: c,
        domainFilter: 'all'
      });
      if (!showBookmarksOnly) {
        setGridBatchIds(
          pickWeightedGridBatch(nextPool, {
            cardViews: vault.cardViews,
            exploredIds: vault.exploredIds,
            preferences: vault.preferences,
            limit: 10
          }).map((item) => item.id)
        );
      }

      if (browseMode === 'focus' && c !== 'all') {
        const candidates = nextPool.filter((item) => item.inFeed);
        const pool = candidates.length > 0 ? candidates : nextPool;
        const exploredSet = new Set(vault.exploredIds);
        const now = Date.now();
        const match = pickWeightedOne(pool, (item) =>
          computeCardWeight(item, {
            cardViews: vault.cardViews,
            exploredSet,
            preferences: vault.preferences,
            now
          })
        );
        if (match) {
          markExplored(match.id);
          recordVisited(match.id);
          setTrail([match.id]);
          setCompanion(null);
          stopAudio();
        }
      }
    },
    [
      browseMode,
      cardsMap,
      markExplored,
      recordVisited,
      showBookmarksOnly,
      stopAudio,
      vault.bookmarkedIds,
      vault.cardViews,
      vault.dismissedIds,
      vault.exploredIds,
      vault.preferences
    ]
  );

  const handleAddCard = useCallback(
    (cardOrCards: LensCard | LensCard[]) => {
      const incoming = Array.isArray(cardOrCards) ? cardOrCards : [cardOrCards];
      if (incoming.length === 0) return;
      const primaryCard = incoming[incoming.length - 1];
      const incomingIds = new Set(incoming.map((c) => c.id));
      const enterFocus = paletteOpen || browseMode === 'focus';
      const now = Date.now();
      setVault((prev) => {
        const mergedCustom = [
          ...incoming,
          ...prev.customCards.filter((x) => !incomingIds.has(x.id))
        ];
        if (!enterFocus) {
          return {
            ...prev,
            customCards: mergedCustom
          };
        }
        const prevEntry = prev.cardViews[primaryCard.id];
        const baseViews = prevEntry
          ? prevEntry.views
          : prev.exploredIds.includes(primaryCard.id)
            ? 1
            : 0;
        return {
          ...prev,
          customCards: mergedCustom,
          exploredIds: prev.exploredIds.includes(primaryCard.id)
            ? prev.exploredIds
            : [...prev.exploredIds, primaryCard.id],
          cardViews: {
            ...prev.cardViews,
            [primaryCard.id]: {
              views: baseViews + 1,
              seenInGrid: prevEntry?.seenInGrid ?? 0,
              lastSeenAt: now
            }
          }
        };
      });
      setSpace('browse');
      setLiveNotice(incoming.length > 1 ? t.derivedPairNotice : null);
      stopAudio();
      if (enterFocus) {
        recordVisited(primaryCard.id);
        setTrail([primaryCard.id]);
        setCompanion(null);
        setBrowseMode('focus');
      } else {
        setGridBatchIds((prev) =>
          [...incoming.map((c) => c.id), ...prev.filter((id) => !incomingIds.has(id))].slice(0, 10)
        );
        setGridBatchTick((v) => v + 1);
      }
      setPaletteOpen(false);
    },
    [browseMode, paletteOpen, recordVisited, stopAudio, t.derivedPairNotice]
  );

  const handleDerivePairFromCard = useCallback(
    (card: LensCard) => {
      const pair = deriveFromExistingCard(card);
      handleAddCard(pair);
    },
    [handleAddCard]
  );

  const handleFetchLive = useCallback(async () => {
    if (isFetchingLive) return;
    setIsFetchingLive(true);
    setLiveNotice(null);
    try {
      const { fetchRandomPublicKnowledge } = await import('./services/publicKnowledge');
      const card = await fetchRandomPublicKnowledge(vault.lang, {
        targetDomain: domainFilter === 'all' ? undefined : domainFilter,
        avoidDomains: recentDomainsRef.current,
        preferences: vault.preferences,
        regionMode: vault.regionMode,
        paceTier: getPaceTier(vault.pace)
      });
      if (card) {
        recordVisited(card.id);
        recentDomainsRef.current = [
          ...recentDomainsRef.current.filter((d) => d !== card.domain),
          card.domain
        ].slice(-5);
        handleAddCard(card);
      } else {
        setLiveNotice(t.offlineHint);
      }
    } catch {
      setLiveNotice(t.offlineHint);
    } finally {
      setIsFetchingLive(false);
    }
  }, [domainFilter, handleAddCard, isFetchingLive, recordVisited, t.offlineHint, vault.lang, vault.pace, vault.preferences, vault.regionMode]);

  const handleToggleBookmark = useCallback(
    (id: string) => {
      const card = cardsMap[id];
      setVault((prev) => {
        const exists = prev.bookmarkedIds.includes(id);
        const domain = card?.domain;
        const curBoost = domain ? (prev.preferences.domainBoost[domain] ?? 0) : 0;
        return {
          ...prev,
          bookmarkedIds: exists
            ? prev.bookmarkedIds.filter((x) => x !== id)
            : [id, ...prev.bookmarkedIds],
          preferences:
            !exists && domain
              ? {
                  ...prev.preferences,
                  domainBoost: { ...prev.preferences.domainBoost, [domain]: curBoost + 1 }
                }
              : prev.preferences
        };
      });
    },
    [cardsMap]
  );

  const handleSaveProgress = useCallback((id: string, progress: number) => {
    setVault((prev) => ({
      ...prev,
      readingProgress: {
        ...prev.readingProgress,
        [id]: progress
      }
    }));
  }, []);

  const handleDismissCard = useCallback(
    (card: LensCard) => {
      setVault((prev) => {
        const prevDomainPenalty = prev.preferences.domainPenalty[card.domain] ?? 0;
        const nextSourcePenalty = { ...prev.preferences.sourcePenalty };
        if (card.sourceKind) {
          nextSourcePenalty[card.sourceKind] = (nextSourcePenalty[card.sourceKind] ?? 0) + 1;
        }
        return {
          ...prev,
          dismissedIds: prev.dismissedIds.includes(card.id)
            ? prev.dismissedIds
            : [card.id, ...prev.dismissedIds],
          savedSparks: prev.savedSparks.filter((x) => x !== card.id),
          bookmarkedIds: prev.bookmarkedIds.filter((x) => x !== card.id),
          preferences: {
            ...prev.preferences,
            domainPenalty: {
              ...prev.preferences.domainPenalty,
              [card.domain]: prevDomainPenalty + 1
            },
            sourcePenalty: nextSourcePenalty
          }
        };
      });

      if (readerCardId === card.id) {
        setReaderCardId(null);
      }
      if (companion?.targetId === card.id) {
        setCompanion(null);
      }
      setGridBatchIds((prev) => {
        if (!prev.includes(card.id)) return prev;
        const remainingIds = prev.filter((id) => id !== card.id);
        const existingSet = new Set(remainingIds);
        const backfillCandidates = filteredGridPool.filter(
          (c) => c.id !== card.id && !existingSet.has(c.id)
        );
        if (backfillCandidates.length === 0) return remainingIds;
        const exploredSet = new Set(vault.exploredIds);
        const now = Date.now();
        const extra = pickWeightedOne(backfillCandidates, (c) =>
          computeCardWeight(c, {
            cardViews: vault.cardViews,
            exploredSet,
            preferences: vault.preferences,
            now
          })
        );
        return extra ? [...remainingIds, extra.id].slice(0, 10) : remainingIds;
      });
      if (browseMode === 'focus' && currentCard.id === card.id) {
        const nxt = pickNextCardId(card.id);
        markExplored(nxt);
        setTrail([nxt]);
        setCompanion(null);
      }

      if (dismissTimerRef.current) window.clearTimeout(dismissTimerRef.current);
      setDismissNotice({
        cardId: card.id,
        title: vault.lang === 'zh' ? card.title_zh : card.title_en,
        domain: card.domain,
        sourceKind: card.sourceKind
      });
      dismissTimerRef.current = window.setTimeout(() => setDismissNotice(null), 6500);
    },
    [
      browseMode,
      companion?.targetId,
      currentCard.id,
      filteredGridPool,
      markExplored,
      pickNextCardId,
      readerCardId,
      vault.cardViews,
      vault.exploredIds,
      vault.lang,
      vault.preferences
    ]
  );

  const handleUndoDismiss = useCallback(() => {
    if (!dismissNotice) return;
    const { cardId, domain, sourceKind } = dismissNotice;
    setVault((prev) => {
      const nextDom = { ...prev.preferences.domainPenalty };
      if ((nextDom[domain] ?? 0) > 0) nextDom[domain] = (nextDom[domain] ?? 1) - 1;
      const nextSrc = { ...prev.preferences.sourcePenalty };
      if (sourceKind && (nextSrc[sourceKind] ?? 0) > 0) {
        nextSrc[sourceKind] = nextSrc[sourceKind] - 1;
      }
      return {
        ...prev,
        dismissedIds: prev.dismissedIds.filter((x) => x !== cardId),
        preferences: {
          ...prev.preferences,
          domainPenalty: nextDom,
          sourcePenalty: nextSrc
        }
      };
    });
    setDismissNotice(null);
  }, [dismissNotice]);

  const handleBlockSource = useCallback(() => {
    if (!dismissNotice?.sourceKind) return;
    const sk = dismissNotice.sourceKind;
    setVault((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        sourcePenalty: {
          ...prev.preferences.sourcePenalty,
          [sk]: (prev.preferences.sourcePenalty[sk] ?? 0) + 4
        }
      }
    }));
    setDismissNotice(null);
  }, [dismissNotice]);

  const handleBlockBio = useCallback(() => {
    const bioTerms = ['former minister', 'former mayor', 'member of parliament', '政治人物', '曾任', '前部长', '前市长'];
    setVault((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        blockedTerms: Array.from(new Set([...prev.preferences.blockedTerms, ...bioTerms]))
      }
    }));
    setDismissNotice(null);
  }, []);

  const handleDeepDiveSameDomain = useCallback(
    async (card: LensCard) => {
      if (isFetchingLive || isLeapingDomain) return;
      const openerWasReader = readerCardId === card.id;
      setIsFetchingLive(true);
      setLiveNotice(null);
      try {
        const { fetchRandomPublicKnowledge } = await import('./services/publicKnowledge');
        const fetched = await fetchRandomPublicKnowledge(vault.lang, {
          targetDomain: card.domain,
          targetCluster: card.cluster,
          preferences: vault.preferences,
          regionMode: vault.regionMode,
          paceTier: 'deep'
        });
        if (fetched) {
          setVault((prev) => ({
            ...prev,
            customCards: [fetched, ...prev.customCards.filter((x) => x.id !== fetched.id)],
            exploredIds: prev.exploredIds.includes(fetched.id)
              ? prev.exploredIds
              : [...prev.exploredIds, fetched.id]
          }));
          recordVisited(fetched.id);
          setTrail((prev) => [...prev, fetched.id]);
          setCompanion(null);
          if (openerWasReader) {
            setReaderCardId(fetched.id);
          } else {
            setBrowseMode('focus');
          }
          return;
        }
      } catch {
        // Local same-domain fallback below
      } finally {
        setIsFetchingLive(false);
      }

      const localSameDomain = Object.values(cardsMap).filter(
        (c) =>
          c.domain === card.domain &&
          c.id !== card.id &&
          !vault.dismissedIds.includes(c.id)
      );
      const exploredSet = new Set(vault.exploredIds);
      const now = Date.now();
      const nextLocal = pickWeightedOne(localSameDomain, (c) =>
        computeCardWeight(c, {
          cardViews: vault.cardViews,
          exploredSet,
          preferences: vault.preferences,
          now
        })
      );
      if (nextLocal) {
        markExplored(nextLocal.id);
        recordVisited(nextLocal.id);
        setTrail((prev) => [...prev, nextLocal.id]);
        setCompanion(null);
        if (openerWasReader) setReaderCardId(nextLocal.id);
        else setBrowseMode('focus');
      } else {
        setLiveNotice(t.offlineHint);
      }
    },
    [
      cardsMap,
      isFetchingLive,
      isLeapingDomain,
      markExplored,
      readerCardId,
      recordVisited,
      t.offlineHint,
      vault.cardViews,
      vault.dismissedIds,
      vault.exploredIds,
      vault.lang,
      vault.preferences,
      vault.regionMode
    ]
  );

  const handleCrossDomainLeap = useCallback(
    async (card: LensCard) => {
      if (isFetchingLive || isLeapingDomain) return;
      const openerWasReader = readerCardId === card.id;
      setIsLeapingDomain(true);
      setLiveNotice(null);

      const allDomains: DomainId[] = [
        'physics',
        'math',
        'philosophy',
        'lit',
        'history',
        'bio',
        'arch',
        'music',
        'film',
        'visual',
        'eng',
        'cognition'
      ];
      const candidates = allDomains.filter(
        (d) => d !== card.domain && !recentDomainsRef.current.slice(-2).includes(d)
      );
      const targetDomain =
        candidates[Math.floor(Math.random() * candidates.length)] || 'philosophy';

      try {
        const { fetchRandomPublicKnowledge } = await import('./services/publicKnowledge');
        const fetched = await fetchRandomPublicKnowledge(vault.lang, {
          targetDomain,
          targetCluster: card.cluster,
          avoidDomains: [card.domain, ...recentDomainsRef.current],
          preferences: vault.preferences,
          regionMode: vault.regionMode,
          paceTier: 'stretch'
        });
        if (fetched) {
          setVault((prev) => ({
            ...prev,
            customCards: [fetched, ...prev.customCards.filter((x) => x.id !== fetched.id)],
            exploredIds: prev.exploredIds.includes(fetched.id)
              ? prev.exploredIds
              : [...prev.exploredIds, fetched.id]
          }));
          recordVisited(fetched.id);
          setTrail((prev) => [...prev, fetched.id]);
          setCompanion(null);
          if (openerWasReader) {
            setReaderCardId(fetched.id);
          } else {
            setBrowseMode('focus');
          }
          return;
        }
      } catch {
        // Local same-cluster cross-domain fallback below
      } finally {
        setIsLeapingDomain(false);
      }

      const localSameAxis = Object.values(cardsMap).filter(
        (c) =>
          c.cluster === card.cluster &&
          c.domain !== card.domain &&
          c.id !== card.id &&
          !vault.dismissedIds.includes(c.id)
      );
      const exploredSet = new Set(vault.exploredIds);
      const now = Date.now();
      const nextLocal = pickWeightedOne(localSameAxis, (c) =>
        computeCardWeight(c, {
          cardViews: vault.cardViews,
          exploredSet,
          preferences: vault.preferences,
          now
        })
      );
      if (nextLocal) {
        markExplored(nextLocal.id);
        recordVisited(nextLocal.id);
        setTrail((prev) => [...prev, nextLocal.id]);
        setCompanion(null);
        if (openerWasReader) setReaderCardId(nextLocal.id);
        else setBrowseMode('focus');
      } else {
        setLiveNotice(t.offlineHint);
      }
    },
    [
      cardsMap,
      isFetchingLive,
      isLeapingDomain,
      markExplored,
      readerCardId,
      recordVisited,
      t.offlineHint,
      vault.cardViews,
      vault.dismissedIds,
      vault.exploredIds,
      vault.lang,
      vault.preferences,
      vault.regionMode
    ]
  );

  const handleLeapDomain = useCallback(async () => {
    if (isLeapingDomain || isFetchingLive) return;
    const allDomains: DomainId[] = [
      'physics',
      'math',
      'philosophy',
      'lit',
      'history',
      'bio',
      'arch',
      'music',
      'film',
      'visual',
      'eng',
      'cognition'
    ];
    const recent = new Set<DomainId>([
      ...recentDomainsRef.current,
      currentCard.domain,
      ...(domainFilter === 'all' ? [] : [domainFilter])
    ]);
    const unfamiliar = allDomains.filter((d) => !recent.has(d));
    const targetDomain =
      unfamiliar.length > 0
        ? unfamiliar[Math.floor(Math.random() * unfamiliar.length)]
        : allDomains.filter((d) => d !== currentCard.domain)[0] || 'physics';

    setIsLeapingDomain(true);
    setLiveNotice(null);
    setClusterFilter('all');
    setDomainFilter('all');

    try {
      const { fetchRandomPublicKnowledge } = await import('./services/publicKnowledge');
      const card = await fetchRandomPublicKnowledge(vault.lang, {
        targetDomain,
        avoidDomains: recentDomainsRef.current,
        preferences: vault.preferences,
        regionMode: vault.regionMode,
        paceTier: getPaceTier(vault.pace)
      });
      if (card) {
        recentDomainsRef.current = [
          ...recentDomainsRef.current.filter((d) => d !== card.domain),
          card.domain
        ].slice(-5);
        handleAddCard(card);
        return;
      }
    } catch {
      // Fallback to local unexplored card in the target unfamiliar discipline
    } finally {
      setIsLeapingDomain(false);
    }

    const localPool = Object.values(cardsMap).filter(
      (c) =>
        c.domain === targetDomain &&
        c.id !== currentCard.id &&
        !vault.dismissedIds.includes(c.id)
    );
    const fallbackPool =
      localPool.length > 0
        ? localPool
        : Object.values(cardsMap).filter(
            (c) => c.domain !== currentCard.domain && !vault.dismissedIds.includes(c.id)
          );
    const exploredSet = new Set(vault.exploredIds);
    const now = Date.now();
    const pickedLocal = pickWeightedOne(fallbackPool, (c) =>
      computeCardWeight(c, {
        cardViews: vault.cardViews,
        exploredSet,
        preferences: vault.preferences,
        now
      })
    );
    if (pickedLocal) {
      recordVisited(pickedLocal.id);
      if (browseMode === 'focus') {
        markExplored(pickedLocal.id);
      } else {
        const allPool = filterPoolForGrid(cardsMap, {
          dismissedIds: vault.dismissedIds,
          bookmarkedIds: vault.bookmarkedIds,
          showBookmarksOnly: false,
          clusterFilter: 'all',
          domainFilter: 'all'
        });
        setGridBatchIds(
          pickWeightedGridBatch(allPool, {
            cardViews: vault.cardViews,
            exploredIds: vault.exploredIds,
            preferences: vault.preferences,
            pinFirstId: pickedLocal.id,
            limit: 10,
            now
          }).map((c) => c.id)
        );
      }
      setTrail([pickedLocal.id]);
      setCompanion(null);
      setGridOffset(0);
    } else {
      setLiveNotice(t.offlineHint);
    }
  }, [
    browseMode,
    cardsMap,
    currentCard.domain,
    currentCard.id,
    domainFilter,
    handleAddCard,
    isFetchingLive,
    isLeapingDomain,
    markExplored,
    recordVisited,
    t.offlineHint,
    vault.bookmarkedIds,
    vault.cardViews,
    vault.dismissedIds,
    vault.exploredIds,
    vault.lang,
    vault.pace,
    vault.preferences,
    vault.regionMode
  ]);

  const handleSelectCard = useCallback(
    (id: string) => {
      markExplored(id);
      setTrail([id]);
      setCompanion(null);
      setSpace('browse');
      setBrowseMode('focus');
      setPaletteOpen(false);
      stopAudio();
    },
    [markExplored, stopAudio]
  );

  const handleUpdateNote = useCallback(
    (id: string, text: string) => {
      setVault((prev) => {
        const cur = prev.sparkNotes[id] || { zh: '', en: '' };
        return {
          ...prev,
          sparkNotes: {
            ...prev.sparkNotes,
            [id]: {
              ...cur,
              [prev.lang]: text
            }
          }
        };
      });
    },
    []
  );

  const handleResetDemo = useCallback(() => {
    void clearVault();
    setVault(DEFAULT_VAULT);
    setTrail(['crayfish']);
    setCompanion(null);
    setClusterFilter('all');
    setDomainFilter('all');
    setShowBookmarksOnly(false);
    setGridOffset(0);
    setGridBatchIds(
      pickWeightedGridBatch(Object.values(SEED_CARDS), {
        cardViews: DEFAULT_VAULT.cardViews,
        exploredIds: DEFAULT_VAULT.exploredIds,
        preferences: DEFAULT_VAULT.preferences,
        limit: 10
      }).map((c) => c.id)
    );
    setReaderCardId(null);
    stopAudio();
  }, [stopAudio]);

  // Global keyboard shortcuts (Desktop)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        setShortcutsOpen(false);
        return;
      }

      if (paletteOpen) {
        if (e.key === 'Escape') {
          setPaletteOpen(false);
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      if (target && target.closest('input, textarea, select')) return;

      if (e.key === 'Tab') {
        e.preventDefault();
        setSpace((prev) => (prev === 'map' ? 'browse' : 'map'));
      } else if (e.key === '/') {
        e.preventDefault();
        setPaletteTab('search');
        setPaletteOpen(true);
      } else if (e.key === '1') {
        setSpace('browse');
      } else if (e.key === '2') {
        setSpace('map');
      } else if (e.key === '3') {
        setSpace('sparks');
      } else if (e.key === 'Escape') {
        if (shortcutsOpen) setShortcutsOpen(false);
        else if (companion) setCompanion(null);
        else if (space === 'browse' && browseMode === 'focus') setBrowseMode('grid');
        else if (space !== 'browse') setSpace('browse');
      } else if ((e.key === 'ArrowRight' || e.key === ' ') && space === 'browse') {
        e.preventDefault();
        if (browseMode === 'grid') handleShuffleGrid();
        else handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [browseMode, companion, handleNext, handleShuffleGrid, paletteOpen, shortcutsOpen, space]);

  const totalNodes = Object.keys(cardsMap).length;
  const litCount = vault.exploredIds.filter((id) => Boolean(cardsMap[id])).length;

  return (
    <div className="min-h-screen flex flex-col lens-ambient-bg text-[var(--fg)] text-xs sm:text-sm">
      {/* Top Bar: Minimal on Mobile, Full Studio Bar on Desktop */}
      <header className="sticky top-0 z-30 shrink-0 lens-chrome border-b px-3 pt-safe">
        <div className="h-12 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
            <defs>
              <radialGradient id="headerLampHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#DFC9A4" stopOpacity="0.58" />
                <stop offset="45%" stopColor="#DFC9A4" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#DFC9A4" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="headerStarCore" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--fg)" stopOpacity="0.92" />
                <stop offset="76%" stopColor="var(--fg)" stopOpacity="0.92" />
                <stop offset="100%" stopColor="var(--fg)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="headerRayH" x1="10.4" y1="10.2" x2="18.0" y2="10.2" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--fg)" stopOpacity="0" />
                <stop offset="50%" stopColor="var(--fg)" stopOpacity="0.34" />
                <stop offset="100%" stopColor="var(--fg)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="headerRayV" x1="14.2" y1="7.0" x2="14.2" y2="13.4" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--fg)" stopOpacity="0" />
                <stop offset="50%" stopColor="var(--fg)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--fg)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 20.45 11.11 A 8.5 8.5 0 1 1 15.99 4.49"
              stroke="var(--muted)"
              strokeOpacity="0.72"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="14.2" cy="10.2" r="5.6" fill="url(#headerLampHalo)" />
            <line x1="10.4" y1="10.2" x2="18.0" y2="10.2" stroke="url(#headerRayH)" strokeWidth="0.65" />
            <line x1="14.2" y1="7.0" x2="14.2" y2="13.4" stroke="url(#headerRayV)" strokeWidth="0.65" />
            <circle cx="14.2" cy="10.2" r="1.9" fill="url(#headerStarCore)" />
          </svg>
          <span className="font-semibold text-sm tracking-tight">{t.brand}</span>
          <span className="mono-num text-xs text-[var(--muted)] hidden sm:inline">{t.brandSub}</span>
        </div>

        {/* Desktop Command Trigger */}
        <button
          type="button"
          onClick={() => {
            setPaletteTab('search');
            setPaletteOpen(true);
            setShortcutsOpen(false);
          }}
          className="hidden md:flex flex-1 max-w-md px-3 py-1.5 rounded-md border lens-pill hover:border-[var(--primary)] text-xs text-[var(--muted)] items-center justify-between gap-2 min-w-0 cursor-pointer"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t.cmdTrigger}</span>
          </span>
          <span className="mono-num px-1.5 py-0.5 rounded border border-[var(--glass-border)] bg-[var(--glass-surface)] shrink-0">
            ⌘K
          </span>
        </button>

        {/* Right Controls: Explicit Shallow / Stretch / Deep Segmented Switch + CN/Global Direct Route */}
        <div className="flex items-center gap-1.5 text-xs shrink-0">
          <div
            className="inline-flex items-center rounded-md border border-[var(--glass-border)] lens-pill p-0.5 gap-0.5"
            title={t.paceHints[paceKey]}
          >
            {(['easy', 'stretch', 'deep'] as const).map((tier) => {
              const active = paceKey === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => handleSelectDepth(tier)}
                  className={`px-2 py-0.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {t.paces[tier]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleRegion}
            title={t.regionHints[vault.regionMode]}
            className={`px-2 py-1 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
              vault.regionMode === 'cn'
                ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                : 'lens-pill text-[var(--muted)] hover:text-[var(--fg)]'
            }`}
          >
            {t.regionBtn[vault.regionMode]}
          </button>

          <button
            type="button"
            onClick={() =>
              setVault((prev) => ({
                ...prev,
                theme: prev.theme === 'dark' ? 'light' : 'dark'
              }))
            }
            aria-label="Toggle theme"
            className="p-1.5 rounded-md border lens-pill text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
          >
            {vault.theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() =>
              setVault((prev) => ({ ...prev, lang: prev.lang === 'zh' ? 'en' : 'zh' }))
            }
            className="px-2 py-1 rounded-md border lens-pill hover:bg-[var(--accent)] mono-num cursor-pointer"
          >
            {t.langBtn}
          </button>

          <button
            type="button"
            onClick={() => setShortcutsOpen((v) => !v)}
            aria-label={t.shortcutsTitle}
            className="hidden md:inline-flex p-1.5 rounded-md border lens-pill text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </button>
        </div>
        </div>

        {shortcutsOpen && (
          <div className="absolute right-3 top-full mt-1 z-40 w-64 rounded-lg lens-modal border p-3 space-y-1.5 text-xs">
            <div className="font-semibold border-b border-[var(--card-border)] pb-1">
              {t.shortcutsTitle}
            </div>
            {t.shortcuts.map(([k, desc]) => (
              <div key={k} className="flex items-center justify-between gap-2">
                <span className="text-[var(--muted)]">{desc}</span>
                <span className="mono-num px-1.5 py-0.5 border border-[var(--card-border)] bg-[var(--content)]">
                  {k}
                </span>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col md:flex-row min-w-0">
        {/* Desktop Left Studio Rail */}
        <nav className="hidden md:flex lens-rail border-r p-2 flex-col justify-between gap-2 w-16 shrink-0">
          <div className="flex flex-col gap-2">
            {(
              [
                { id: 'browse' as SpaceId, label: t.spaces.browse, Icon: Compass },
                { id: 'map' as SpaceId, label: t.spaces.map, Icon: Network },
                {
                  id: 'sparks' as SpaceId,
                  label: t.spaces.sparks,
                  Icon: Bookmark,
                  count: vault.savedSparks.length
                }
              ] as const
            ).map(({ id, label, Icon, ...rest }) => {
              const active = space === id;
              const count = 'count' in rest ? rest.count : undefined;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSpace(id)}
                  className={`py-2 px-1 rounded-lg border text-xs flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)] font-medium'
                      : 'lens-pill border-transparent hover:border-[var(--glass-border-strong)] text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>
                    {label}
                    {count !== undefined ? ` ${count}` : ''}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setPaletteTab('capture');
              setPaletteOpen(true);
            }}
            className="py-2 px-1 rounded-lg border lens-pill hover:border-[var(--primary)] text-xs flex flex-col items-center justify-center gap-1 text-[var(--primary)] font-medium cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.spaces.add}</span>
          </button>
        </nav>

        {/* Workspace Stage with Optical Dot Grid */}
        <main className="flex-1 min-w-0 optical-dot-grid px-3 pt-4 md:px-6 md:pt-5 pb-20 md:pb-6">
          {space === 'browse' && (
            <ExploreView
              lang={vault.lang}
              theme={vault.theme}
              paceTier={paceKey}
              regionMode={vault.regionMode}
              batchTick={gridBatchTick}
              cardsMap={cardsMap}
              trail={trail}
              companion={companion}
              browseMode={browseMode}
              gridCards={gridCards}
              filteredTotal={filteredGridPool.length}
              exploredIds={vault.exploredIds}
              clusterFilter={clusterFilter}
              domainFilter={domainFilter}
              hasCustomCards={vault.customCards.length > 0}
              savedSparks={vault.savedSparks}
              bookmarkedIds={vault.bookmarkedIds}
              dismissedIds={vault.dismissedIds}
              showBookmarksOnly={showBookmarksOnly}
              bilingual={bilingual}
              grainLevel={grainLevel}
              bridgeLoad={bridgeLoad}
              slimeStage={slimeStage}
              activeAudio={activeAudio}
              isFetchingLive={isFetchingLive}
              isLeapingDomain={isLeapingDomain}
              liveNotice={liveNotice}
              onSetBrowseMode={setBrowseMode}
              onShuffleGrid={handleShuffleGrid}
              onInspectCard={handleInspectCard}
              onOpenReader={(id) => {
                markExplored(id);
                setReaderCardId(id);
              }}
              onQuickCompareCard={handleQuickCompareCard}
              onSetCluster={handleSetCluster}
              onSetDomainFilter={handleSetDomainFilter}
              onToggleBookmarksOnly={() => {
                const next = !showBookmarksOnly;
                setShowBookmarksOnly(next);
                setGridOffset(0);
                if (!next) {
                  const nextPool = filterPoolForGrid(cardsMap, {
                    dismissedIds: vault.dismissedIds,
                    bookmarkedIds: vault.bookmarkedIds,
                    showBookmarksOnly: false,
                    clusterFilter,
                    domainFilter
                  });
                  setGridBatchIds(
                    pickWeightedGridBatch(nextPool, {
                      cardViews: vault.cardViews,
                      exploredIds: vault.exploredIds,
                      preferences: vault.preferences,
                      limit: 10
                    }).map((c) => c.id)
                  );
                }
              }}
              onLeapDomain={handleLeapDomain}
              onDeepDiveSameDomain={handleDeepDiveSameDomain}
              onCrossDomainLeap={handleCrossDomainLeap}
              onJumpTrail={handleJumpTrail}
              onToggleBilingual={() => setBilingual((b) => !b)}
              onSkip={handleSkip}
              onNext={handleNext}
              onToggleSave={handleToggleSave}
              onToggleBookmark={handleToggleBookmark}
              onDismissCard={handleDismissCard}
              onOpenCompanion={handleOpenCompanion}
              onSwapCross={handleSwapCross}
              onCloseCompanion={() => setCompanion(null)}
              onFollowCompanion={handleFollowCompanion}
              onFetchLive={handleFetchLive}
              onDerivePair={handleDerivePairFromCard}
              onGrainChange={setGrainLevel}
              onBridgeLoadChange={setBridgeLoad}
              onSlimeStageChange={setSlimeStage}
              onPlayDemo={handlePlayDemo}
              onPlayLocalAudio={handlePlayLocalAudio}
            />
          )}

          {space === 'map' && (
            <Suspense fallback={null}>
              <MechanismMapView
                lang={vault.lang}
                cardsMap={cardsMap}
                currentCardId={currentCard.id}
                exploredIds={vault.exploredIds}
                savedSparks={vault.savedSparks}
                onSelectCard={handleSelectCard}
              />
            </Suspense>
          )}

          {space === 'sparks' && (
            <Suspense fallback={null}>
              <SparksView
                lang={vault.lang}
                theme={vault.theme}
                cardsMap={cardsMap}
                savedSparks={vault.savedSparks}
                bookmarkedIds={vault.bookmarkedIds}
                readingProgress={vault.readingProgress}
                sparkNotes={vault.sparkNotes}
                vaultSnapshot={vault}
                grainLevel={grainLevel}
                bridgeLoad={bridgeLoad}
                slimeStage={slimeStage}
                activeAudio={activeAudio}
                onUpdateNote={handleUpdateNote}
                onToggleSave={handleToggleSave}
                onToggleBookmark={handleToggleBookmark}
                onOpenReader={(id) => {
                  markExplored(id);
                  setReaderCardId(id);
                }}
                onResumeCard={handleSelectCard}
                onImportVault={(imported) => {
                  skipNextAutoSyncRef.current = true;
                  if (imported.customCards.some((c) => c.isLivePublic)) {
                    void import('./services/publicKnowledge').then(({ seedSeenPublicCards }) => {
                      seedSeenPublicCards(imported.customCards);
                    });
                  }
                  const importedMap = buildCardsMap(imported.customCards);
                  const pool = filterPoolForGrid(importedMap, {
                    dismissedIds: imported.dismissedIds,
                    bookmarkedIds: imported.bookmarkedIds,
                    showBookmarksOnly: false,
                    clusterFilter: 'all',
                    domainFilter: 'all'
                  });
                  setVault(imported);
                  setClusterFilter('all');
                  setDomainFilter('all');
                  setShowBookmarksOnly(false);
                  setGridOffset(0);
                  setGridBatchIds(
                    pickWeightedGridBatch(pool, {
                      cardViews: imported.cardViews,
                      exploredIds: imported.exploredIds,
                      preferences: imported.preferences,
                      limit: 10
                    }).map((c) => c.id)
                  );
                  setSpace('browse');
                }}
                onGrainChange={setGrainLevel}
                onBridgeLoadChange={setBridgeLoad}
                onSlimeStageChange={setSlimeStage}
                onPlayDemo={handlePlayDemo}
                onPlayLocalAudio={handlePlayLocalAudio}
              />
            </Suspense>
          )}
        </main>
      </div>

      {/* Desktop Bottom Status Bar */}
      <footer className="hidden md:flex h-8 shrink-0 lens-chrome border-t px-3 items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <div className="flex items-center gap-3">
          <span className="mono-num">
            {t.statusLit} {litCount} / {totalNodes}
          </span>
          <span>· {t.statusSaved}</span>
          {(vault.customCards.length > 0 || vault.exploredIds.length > 2) && (
            <button
              type="button"
              onClick={handleResetDemo}
              className="underline hover:text-[var(--error)] cursor-pointer"
            >
              {t.statusReset}
            </button>
          )}
        </div>
        <span className="mono-num">{t.statusHints}</span>
      </footer>

      {/* Mobile Fixed 3-Tab Thumb Bar + Search/Capture Button */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 lens-chrome border-t px-3 pt-1.5 pb-safe flex items-center justify-around text-xs">
        <button
          type="button"
          onClick={() => setSpace('browse')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-md cursor-pointer ${
            space === 'browse' ? 'text-[var(--primary)] font-semibold' : 'text-[var(--muted)]'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>{t.spaces.browse}</span>
        </button>

        <button
          type="button"
          onClick={() => setSpace('map')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-md cursor-pointer ${
            space === 'map' ? 'text-[var(--primary)] font-semibold' : 'text-[var(--muted)]'
          }`}
        >
          <Network className="w-4 h-4" />
          <span>{t.spaces.map}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setPaletteTab('search');
            setPaletteOpen(true);
          }}
          aria-label={t.cmdTrigger}
          className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-md bg-[var(--primary)] text-[var(--primary-fg)] font-medium cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.spaces.add}</span>
        </button>

        <button
          type="button"
          onClick={() => setSpace('sparks')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-md cursor-pointer ${
            space === 'sparks' ? 'text-[var(--primary)] font-semibold' : 'text-[var(--muted)]'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>
            {t.spaces.sparks} {vault.savedSparks.length}
          </span>
        </button>
      </nav>

      {/* Dismiss Preference & Undo Toast */}
      {dismissNotice && (
        <div className="fixed bottom-16 md:bottom-11 left-1/2 -translate-x-1/2 z-40 max-w-md w-[calc(100%-1.5rem)] rounded-xl lens-modal border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[var(--fg)] truncate max-w-[180px]">
            {t.dismissToast.removed} · {dismissNotice.title}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleUndoDismiss}
              className="px-2 py-1 rounded-md lens-pill border text-[var(--primary)] font-medium cursor-pointer"
            >
              {t.dismissToast.undo}
            </button>
            {dismissNotice.sourceKind && (
              <button
                type="button"
                onClick={handleBlockSource}
                className="px-2 py-1 rounded-md lens-pill border text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
              >
                {t.dismissToast.blockSource}
              </button>
            )}
            <button
              type="button"
              onClick={handleBlockBio}
              className="px-2 py-1 rounded-md lens-pill border text-[var(--muted)] hover:text-[var(--error)] cursor-pointer"
            >
              {t.dismissToast.blockBio}
            </button>
          </div>
        </div>
      )}

      {/* In-Page Full-Text Reader Drawer (lazy-loaded on open) */}
      {readerCardId && (
        <Suspense fallback={null}>
          <FullTextReaderModal
            card={cardsMap[readerCardId] ?? null}
            lang={vault.lang}
            theme={vault.theme}
            regionMode={vault.regionMode}
            isBookmarked={vault.bookmarkedIds.includes(readerCardId)}
            isSaved={vault.savedSparks.includes(readerCardId)}
            initialProgress={vault.readingProgress[readerCardId] ?? 0}
            isNavigating={isFetchingLive || isLeapingDomain}
            grainLevel={grainLevel}
            bridgeLoad={bridgeLoad}
            slimeStage={slimeStage}
            activeAudio={activeAudio}
            onClose={() => setReaderCardId(null)}
            onToggleBookmark={handleToggleBookmark}
            onToggleSave={handleToggleSave}
            onSaveProgress={handleSaveProgress}
            onDeepDiveSameDomain={handleDeepDiveSameDomain}
            onCrossDomainLeap={handleCrossDomainLeap}
            onDismissCard={handleDismissCard}
            onGrainChange={setGrainLevel}
            onBridgeLoadChange={setBridgeLoad}
            onSlimeStageChange={setSlimeStage}
            onPlayDemo={handlePlayDemo}
            onPlayLocalAudio={handlePlayLocalAudio}
          />
        </Suspense>
      )}

      {/* Unified Command & Capture Modal (lazy-loaded on open) */}
      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandCaptureModal
            open={paletteOpen}
            tab={paletteTab}
            lang={vault.lang}
            regionMode={vault.regionMode}
            cardsMap={cardsMap}
            onClose={() => setPaletteOpen(false)}
            onSetTab={setPaletteTab}
            onSelectLocalCard={handleSelectCard}
            onAddCard={handleAddCard}
          />
        </Suspense>
      )}
    </div>
  );
}
