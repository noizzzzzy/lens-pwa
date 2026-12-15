import React, { lazy, Suspense, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronRight,
  Compass,
  ExternalLink,
  Globe,
  Heart,
  Languages,
  Layers,
  LayoutGrid,
  Maximize2,
  RefreshCw,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Volume2,
  X
} from 'lucide-react';
import type { ClusterId, CompanionView, DomainId, Lang, LensCard, LinkKind, PaceTier, RegionMode, ThemeMode } from '../types/lens';
import { I18N } from '../data/i18n';
import type { AudioDemoKey } from '../services/audioEngine';
import { isAbstractOnlySource } from '../services/cardQuality';

const SensoryDemos = lazy(() =>
  import('./SensoryDemos').then((m) => ({ default: m.SensoryDemos }))
);

export interface ExploreViewProps {
  lang: Lang;
  theme: ThemeMode;
  paceTier: PaceTier;
  regionMode: RegionMode;
  batchTick: number;
  cardsMap: Record<string, LensCard>;
  trail: string[];
  companion: CompanionView | null;
  browseMode: 'grid' | 'focus';
  gridCards: LensCard[];
  filteredTotal: number;
  exploredIds: string[];
  clusterFilter: ClusterId | 'all' | 'custom';
  domainFilter: DomainId | 'all';
  hasCustomCards: boolean;
  savedSparks: string[];
  bookmarkedIds: string[];
  dismissedIds: string[];
  showBookmarksOnly: boolean;
  bilingual: boolean;
  grainLevel: number;
  bridgeLoad: number;
  slimeStage: number;
  activeAudio: string | null;
  isFetchingLive: boolean;
  isLeapingDomain: boolean;
  liveNotice: string | null;
  onSetBrowseMode: (mode: 'grid' | 'focus') => void;
  onShuffleGrid: () => void;
  onInspectCard: (id: string) => void;
  onOpenReader: (id: string) => void;
  onQuickCompareCard: (id: string) => void;
  onSetCluster: (c: ClusterId | 'all' | 'custom') => void;
  onSetDomainFilter: (d: DomainId | 'all') => void;
  onToggleBookmarksOnly: () => void;
  onLeapDomain: () => void;
  onDeepDiveSameDomain: (card: LensCard) => void;
  onCrossDomainLeap: (card: LensCard) => void;
  onJumpTrail: (idx: number) => void;
  onToggleBilingual: () => void;
  onSkip: () => void;
  onNext: () => void;
  onToggleSave: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onDismissCard: (card: LensCard) => void;
  onOpenCompanion: (kind: LinkKind) => void;
  onSwapCross: () => void;
  onCloseCompanion: () => void;
  onFollowCompanion: (id: string) => void;
  onFetchLive: () => void;
  onDerivePair?: (card: LensCard) => void;
  onGrainChange: (v: number) => void;
  onBridgeLoadChange: (v: number) => void;
  onSlimeStageChange: (s: number) => void;
  onPlayDemo: (k: AudioDemoKey) => void;
  onPlayLocalAudio: (id: string, url: string) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  lang,
  theme,
  paceTier,
  regionMode,
  batchTick,
  cardsMap,
  trail,
  companion,
  browseMode,
  gridCards,
  filteredTotal,
  exploredIds,
  clusterFilter,
  domainFilter,
  hasCustomCards,
  savedSparks,
  bookmarkedIds,
  dismissedIds,
  showBookmarksOnly,
  bilingual,
  grainLevel,
  bridgeLoad,
  slimeStage,
  activeAudio,
  isFetchingLive,
  isLeapingDomain,
  liveNotice,
  onSetBrowseMode,
  onShuffleGrid,
  onInspectCard,
  onOpenReader,
  onQuickCompareCard,
  onSetCluster,
  onSetDomainFilter,
  onToggleBookmarksOnly,
  onLeapDomain,
  onDeepDiveSameDomain,
  onCrossDomainLeap,
  onJumpTrail,
  onToggleBilingual,
  onSkip,
  onNext,
  onToggleSave,
  onToggleBookmark,
  onDismissCard,
  onOpenCompanion,
  onSwapCross,
  onCloseCompanion,
  onFollowCompanion,
  onFetchLive,
  onDerivePair,
  onGrainChange,
  onBridgeLoadChange,
  onSlimeStageChange,
  onPlayDemo,
  onPlayLocalAudio
}) => {
  const t = I18N[lang];
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const currentId = trail[trail.length - 1];
  const currentCard = currentId ? cardsMap[currentId] : undefined;
  const companionCard = companion ? cardsMap[companion.targetId] : undefined;

  const clusterOptions: Array<ClusterId | 'all' | 'custom'> = [
    'all',
    'noise',
    'gravity',
    'tension',
    'resilience',
    'emergence',
    'perception',
    ...(hasCustomCards ? (['custom'] as const) : [])
  ];

  const availableDomains = useMemo<Array<DomainId | 'all'>>(() => {
    const counts = new Map<DomainId, number>();
    for (const c of Object.values(cardsMap)) {
      if (dismissedIds.includes(c.id)) continue;
      if (showBookmarksOnly && !bookmarkedIds.includes(c.id)) continue;
      if (clusterFilter === 'custom' && !c.isCustom && !c.isLivePublic) continue;
      if (clusterFilter !== 'all' && clusterFilter !== 'custom' && c.cluster !== clusterFilter) continue;
      counts.set(c.domain, (counts.get(c.domain) ?? 0) + 1);
    }
    const order: DomainId[] = [
      'physics',
      'math',
      'bio',
      'philosophy',
      'lit',
      'history',
      'arch',
      'music',
      'film',
      'visual',
      'audio',
      'eng',
      'cognition',
      'custom'
    ];
    return ['all', ...order.filter((d) => counts.has(d))];
  }, [bookmarkedIds, cardsMap, clusterFilter, dismissedIds, showBookmarksOnly]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    if (target && target.closest('canvas, svg, input, textarea, button, a, [data-no-swipe]')) {
      touchStartRef.current = null;
      return;
    }
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    if (companion) {
      touchStartRef.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    // Strict horizontal-only swipe so native vertical scrolling never misfires as a page turn
    if (Math.abs(dx) < 85 || Math.abs(dx) <= Math.abs(dy) * 1.8) return;
    if (dx < -85) {
      onNext();
    } else if (dx > 85 && trail.length > 1) {
      onJumpTrail(trail.length - 2);
    }
  };

  const renderCardBody = (card: LensCard, isCompanion: boolean) => {
    const primaryTitle = lang === 'zh' ? card.title_zh : card.title_en;
    const secondaryTitle = lang === 'zh' ? card.title_en : card.title_zh;
    const primaryBody = lang === 'zh' ? card.body_zh : card.body_en;
    const secondaryBody = lang === 'zh' ? card.body_en : card.body_zh;
    const primarySteal = (lang === 'zh' ? card.steal_zh : card.steal_en)?.trim();
    const secondarySteal = (lang === 'zh' ? card.steal_en : card.steal_zh)?.trim();
    const isSaved = savedSparks.includes(card.id);
    const isBookmarked = bookmarkedIds.includes(card.id);

    const hasSensoryDemo = Boolean(
      card.diagram ||
        card.audioDemo ||
        card.canvasDemo ||
        card.bridgeDemo ||
        card.slimeDemo ||
        card.localAudioUrl ||
        (card.swatches && card.swatches.length > 0)
    );

    return (
      <>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--accent)] text-[var(--primary)]">
              {t.clusters[card.cluster]}
            </span>
            <span className="px-2 py-0.5 rounded-md text-xs lens-pill text-[var(--muted)] border">
              {t.domains[card.domain] ?? card.domain}
            </span>
            <span className="text-xs mono-num text-[var(--muted)]">{card.meta}</span>
          </div>
          {card.sourceUrl && (
            <a
              href={card.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline"
            >
              <span>{t.sourceLink}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {(card.cardKind || card.mediaType || card.region) && (
          <div className="flex flex-wrap items-center gap-1.5 mb-2">
            {card.cardKind && (
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                  card.cardKind === 'law'
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                    : card.cardKind === 'counter'
                      ? 'bg-[var(--error)] text-white'
                      : 'lens-accent-box border text-[var(--primary)]'
                }`}
              >
                {t.cardKinds[card.cardKind]}
              </span>
            )}
            {card.mediaType && (
              <span className="px-2 py-0.5 rounded-md text-[11px] lens-pill border text-[var(--muted)]">
                {t.mediaTypes[card.mediaType] ?? card.mediaType}
              </span>
            )}
            {card.region && (
              <span className="px-2 py-0.5 rounded-md text-[11px] lens-pill border text-[var(--muted)]">
                {t.regionBtn[card.region]}
              </span>
            )}
          </div>
        )}

        {(lang === 'zh' ? card.bridgeFormula_zh : card.bridgeFormula_en) && (
          <div className="mb-2.5 rounded-lg border border-dashed border-[var(--primary)]/45 bg-[var(--accent)]/45 px-3 py-1.5 text-xs mono-num text-[var(--primary)]">
            <span className="font-semibold">{t.bridgeLabel}：</span>
            <span>{lang === 'zh' ? card.bridgeFormula_zh : card.bridgeFormula_en}</span>
          </div>
        )}

        <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-[var(--fg)] leading-snug">
          {primaryTitle}
        </h2>
        {bilingual && secondaryTitle && secondaryTitle !== primaryTitle && (
          <p className="text-sm text-[var(--muted)] mt-1">{secondaryTitle}</p>
        )}

        <p className="text-sm md:text-base leading-relaxed text-[var(--fg)] mt-3 whitespace-pre-line">
          {primaryBody}
        </p>
        {bilingual && secondaryBody && secondaryBody !== primaryBody && (
          <p className="text-xs leading-relaxed text-[var(--muted)] mt-2 pl-3 border-l-2 border-[var(--border)] whitespace-pre-line">
            {secondaryBody}
          </p>
        )}

        {hasSensoryDemo && (
          <Suspense fallback={null}>
            <SensoryDemos
              card={card}
              lang={lang}
              theme={theme}
              grainLevel={grainLevel}
              onGrainChange={onGrainChange}
              bridgeLoad={bridgeLoad}
              onBridgeLoadChange={onBridgeLoadChange}
              slimeStage={slimeStage}
              onSlimeStageChange={onSlimeStageChange}
              activeAudio={activeAudio}
              onPlayDemo={onPlayDemo}
              onPlayLocalAudio={onPlayLocalAudio}
            />
          </Suspense>
        )}

        {primarySteal && (
          <div className="mt-4 rounded-lg lens-accent-box border p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.stealLabel}</span>
            </div>
            <p className="text-sm text-[var(--fg)] leading-relaxed">{primarySteal}</p>
            {bilingual && secondarySteal && secondarySteal !== primarySteal && (
              <p className="text-xs text-[var(--muted)] mt-1.5">{secondarySteal}</p>
            )}
          </div>
        )}

        {!isCompanion && (
          <div className="mt-5 pt-4 border-t border-[var(--card-border)] space-y-3">
            {/* Primary controls */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenReader(card.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border lens-accent-box text-[var(--primary)] hover:border-[var(--primary)] cursor-pointer transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{isAbstractOnlySource(card.sourceKind) ? t.readAbstractAndSource : t.readFull}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(card.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                    isBookmarked
                      ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                      : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                  <span>{isBookmarked ? t.bookmarked : t.bookmark}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSave(card.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                    isSaved
                      ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                      : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? t.saved : t.save}</span>
                </button>
                {onDerivePair && (
                  <button
                    type="button"
                    onClick={() => onDerivePair(card)}
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium border lens-accent-box text-[var(--primary)] hover:border-[var(--primary)] cursor-pointer transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.derivePairBtn}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onDismissCard(card)}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium border lens-pill text-[var(--muted)] hover:text-[var(--error)] hover:border-[var(--error)] cursor-pointer transition-colors"
                  title={t.dismiss}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.dismiss}</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onSkip}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium border lens-pill text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer transition-colors"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  <span>{t.skip}</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] hover:opacity-95 cursor-pointer transition-opacity"
                >
                  <span>{t.next}</span>
                </button>
              </div>
            </div>

            {/* 2-Axis Field Navigation: Same-Domain Deep Dive & Same-Axis Cross-Domain Leap */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={isFetchingLive || isLeapingDomain}
                onClick={() => onDeepDiveSameDomain(card)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border lens-pill text-[var(--fg)] hover:border-[var(--primary)] disabled:opacity-50 cursor-pointer transition-colors"
              >
                <ArrowDown className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
                <span className="truncate">{t.deepSameDomain}</span>
              </button>
              <button
                type="button"
                disabled={isFetchingLive || isLeapingDomain}
                onClick={() => onCrossDomainLeap(card)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border lens-accent-box text-[var(--primary)] hover:border-[var(--primary)] disabled:opacity-50 cursor-pointer transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.leapSameDim}</span>
              </button>
            </div>

            {/* Mechanism comparison chips */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onOpenCompanion('origin')}
                className={`inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                  companion?.type === 'origin'
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                    : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
                }`}
              >
                <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.expandOrigin}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenCompanion('cross')}
                className={`inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                  companion?.type === 'cross'
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                    : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
                }`}
              >
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.expandCross}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenCompanion('counter')}
                className={`inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                  companion?.type === 'counter'
                    ? 'bg-[var(--error)] text-white border-[var(--error)]'
                    : 'lens-pill text-[var(--fg)] hover:border-[var(--error)]'
                }`}
              >
                <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.expandCounter}</span>
              </button>
            </div>
          </div>
        )}
      </>
    );
  };

  const renderCompanionContent = (comp: CompanionView, compCard: LensCard, primaryCard: LensCard) => {
    const isCounter = comp.type === 'counter';
    const whyPrimary = lang === 'zh' ? comp.why_zh : comp.why_en;
    const whySecondary = lang === 'zh' ? comp.why_en : comp.why_zh;
    const canSwapCross = comp.type === 'cross' && primaryCard.links.cross.length > 1;
    const isCompSaved = savedSparks.includes(compCard.id);

    return (
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <span
            className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
              isCounter
                ? 'bg-[var(--error)] text-white'
                : 'bg-[var(--primary)] text-[var(--primary-fg)]'
            }`}
          >
            {t.whyHead[comp.type]}
          </span>
          <button
            type="button"
            onClick={onCloseCompanion}
            aria-label="Close companion"
            className="p-1.5 rounded-md text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mb-4 rounded-lg lens-inset border p-3">
          <p className="text-xs font-medium text-[var(--fg)] leading-relaxed">{whyPrimary}</p>
          {bilingual && whySecondary && whySecondary !== whyPrimary && (
            <p className="text-xs text-[var(--muted)] mt-1">{whySecondary}</p>
          )}
        </div>

        {renderCardBody(compCard, true)}

        <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {canSwapCross && (
              <button
                type="button"
                onClick={onSwapCross}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border lens-pill text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t.swapCross}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onToggleSave(compCard.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                isCompSaved
                  ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                  : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isCompSaved ? 'fill-current' : ''}`} />
              <span>{isCompSaved ? t.saved : t.save}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => onFollowCompanion(compCard.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] hover:opacity-95 cursor-pointer"
          >
            <span>{t.follow}</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Single Clean Action Bar + On-Demand Filter Tray */}
      <div className={`${browseMode === 'grid' ? 'w-full' : 'max-w-5xl mx-auto'} space-y-2.5`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* 10-Card Fullscreen / Single Focus Toggle */}
            <div className="inline-flex items-center rounded-lg border border-[var(--glass-border)] lens-pill p-0.5 gap-0.5">
              <button
                type="button"
                onClick={() => onSetBrowseMode('grid')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                  browseMode === 'grid'
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{t.viewGrid}</span>
              </button>
              <button
                type="button"
                onClick={() => onSetBrowseMode('focus')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                  browseMode === 'focus'
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{t.viewFocus}</span>
              </button>
            </div>

            {browseMode === 'grid' && filteredTotal > 1 && (
              <button
                type="button"
                onClick={onShuffleGrid}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border lens-pill text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[var(--primary)]" />
                <span>{t.shuffleBatch}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onLeapDomain}
              disabled={isLeapingDomain || isFetchingLive}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border lens-accent-box text-[var(--primary)] hover:border-[var(--primary)] disabled:opacity-60 cursor-pointer transition-colors"
            >
              <Compass className={`w-3.5 h-3.5 ${isLeapingDomain ? 'animate-spin' : ''}`} />
              <span>{isLeapingDomain ? t.jumpingField : t.jumpField}</span>
            </button>

            <button
              type="button"
              onClick={onFetchLive}
              disabled={isFetchingLive || isLeapingDomain}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border lens-pill text-[var(--fg)] hover:border-[var(--primary)] disabled:opacity-60 cursor-pointer transition-colors"
            >
              <Globe className={`w-3.5 h-3.5 text-[var(--primary)] ${isFetchingLive ? 'animate-spin' : ''}`} />
              <span>{isFetchingLive ? t.fetchingLive : t.fetchLive}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex items-center">
              <button
                type="button"
                onClick={() => setFilterOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border cursor-pointer transition-colors ${
                  clusterFilter !== 'all' || domainFilter !== 'all'
                    ? 'rounded-l-lg lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                    : filterOpen
                      ? 'rounded-lg lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                      : 'rounded-lg lens-pill text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>
                  {t.filterBtn}
                  {clusterFilter !== 'all' || domainFilter !== 'all'
                    ? ` · ${[
                        clusterFilter !== 'all' ? t.clusters[clusterFilter] : null,
                        domainFilter !== 'all' ? (t.domains[domainFilter] ?? domainFilter) : null
                      ]
                        .filter(Boolean)
                        .join(' / ')}`
                    : ''}
                </span>
              </button>
              {(clusterFilter !== 'all' || domainFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => onSetCluster('all')}
                  aria-label={t.filterClear}
                  title={t.filterClear}
                  className="px-1.5 py-1.5 rounded-r-lg border border-l-0 border-[var(--primary)] lens-accent-box text-[var(--primary)] hover:opacity-80 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleBookmarksOnly}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                showBookmarksOnly
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'lens-pill text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${showBookmarksOnly ? 'fill-current' : ''}`} />
              <span>
                {t.bookmarksTab} {bookmarkedIds.length}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleBilingual}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                bilingual
                  ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                  : 'lens-pill text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{t.bilingual}</span>
            </button>
          </div>
        </div>

        {/* Collapsible Filter Tray */}
        {filterOpen && (
          <div className="rounded-xl border lens-surface p-3 space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-[var(--muted)] mr-1">
                {t.filterClusterLabel}:
              </span>
              {clusterOptions.map((c) => {
                const active = clusterFilter === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => onSetCluster(c)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                        : 'lens-pill text-[var(--muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {t.clusters[c]}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-[var(--muted)] mr-1">
                {t.filterDomainLabel}:
              </span>
              {availableDomains.map((d) => {
                const active = domainFilter === d;
                const label = d === 'all' ? t.domainAll : (t.domains[d] ?? d);
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => onSetDomainFilter(d)}
                    className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap border transition-colors cursor-pointer ${
                      active
                        ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)] font-medium'
                        : 'lens-pill text-[var(--muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
              {(clusterFilter !== 'all' || domainFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => onSetCluster('all')}
                  className="ml-auto text-xs text-[var(--muted)] hover:text-[var(--primary)] underline cursor-pointer"
                >
                  {t.filterClear}
                </button>
              )}
            </div>
          </div>
        )}

        {liveNotice && (
          <div className="text-xs text-[var(--muted)] lens-inset border rounded-lg px-3 py-1.5">
            {liveNotice}
          </div>
        )}

        {/* Back to 10-Card Wall + Trail Breadcrumbs (Focus Mode) */}
        {browseMode === 'focus' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSetBrowseMode('grid')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border lens-pill text-[var(--primary)] hover:border-[var(--primary)] shrink-0 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.viewGrid}</span>
            </button>

            {trail.length > 0 && (
              <div className="flex items-center gap-1 overflow-x-auto pb-0.5 min-w-0">
                {trail.map((id, idx) => {
                  const item = cardsMap[id];
                  if (!item) return null;
                  const isLast = idx === trail.length - 1;
                  const label = lang === 'zh' ? item.title_zh : item.title_en;
                  return (
                    <React.Fragment key={`${id}-${idx}`}>
                      {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />}
                      <button
                        type="button"
                        onClick={() => onJumpTrail(idx)}
                        className={`px-2 py-1 rounded-md text-xs whitespace-nowrap max-w-[160px] truncate cursor-pointer transition-colors ${
                          isLast
                            ? 'font-semibold text-[var(--primary)] bg-[var(--accent)]'
                            : 'text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface)]'
                        }`}
                      >
                        {label}
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Active Depth & Region Context Strip */}
      <div
        className={`${browseMode === 'grid' ? 'w-full' : 'max-w-5xl mx-auto'} flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--glass-border)] lens-inset px-3 py-1.5 text-[11px] text-[var(--muted)]`}
      >
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[var(--primary)]" />
          <span className="font-medium text-[var(--fg)]">{t.paceHints[paceTier]}</span>
        </div>
        <span className="truncate">{t.regionHints[regionMode]}</span>
      </div>

      {/* Mode 1: Full-Screen 10-Card Matrix */}
      {browseMode === 'grid' && (
        gridCards.length === 0 ? (
          <div className="max-w-2xl mx-auto rounded-xl border lens-surface p-8 text-center text-sm text-[var(--muted)]">
            {t.palette.noMatch}
          </div>
        ) : (
          <div
            key={`grid-${paceTier}-${regionMode}-${batchTick}`}
            className={`grid gap-3.5 w-full ${
              paceTier === 'deep'
                ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                : paceTier === 'stretch'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
            }`}
          >
            {gridCards.map((card) => {
              const primaryTitle = lang === 'zh' ? card.title_zh : card.title_en;
              const secondaryTitle = lang === 'zh' ? card.title_en : card.title_zh;
              const primaryBody = lang === 'zh' ? card.body_zh : card.body_en;
              const primarySteal = (lang === 'zh' ? card.steal_zh : card.steal_en)?.trim();
              const bridgeFormula = (lang === 'zh' ? card.bridgeFormula_zh : card.bridgeFormula_en)?.trim();
              const originWhy = (lang === 'zh' ? card.links.origin.why_zh : card.links.origin.why_en)?.trim();
              const isSaved = savedSparks.includes(card.id);
              const isBookmarked = bookmarkedIds.includes(card.id);
              const isLit = exploredIds.includes(card.id);
              const thumbSrc = card.imageDataUrl || card.remoteImageUrl;
              const isDeep = paceTier === 'deep';
              const isShallow = paceTier === 'easy';
              const demoKind =
                card.audioDemo || card.localAudioUrl
                  ? 'audio'
                  : card.canvasDemo || card.bridgeDemo || card.slimeDemo
                    ? 'interactive'
                    : card.diagram
                      ? 'diagram'
                      : null;

              return (
                <article
                  key={`${card.id}-${batchTick}`}
                  onClick={() => onInspectCard(card.id)}
                  className={`lens-surface border rounded-xl p-4 flex flex-col justify-between gap-3 transition-all duration-150 hover:border-[var(--primary)] hover:-translate-y-0.5 cursor-pointer group ${
                    isDeep
                      ? 'min-h-[280px] border-[var(--glass-border-strong)]'
                      : 'min-h-[225px] xl:min-h-[calc((100vh-15rem)/2)]'
                  }`}
                >
                  {/* Top Row: Tags + Demo Cue + Bookmark/Save/Dismiss */}
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-1.5">
                      <div className="flex flex-wrap items-center gap-1 min-w-0">
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[var(--accent)] text-[var(--primary)] truncate">
                          {t.clusters[card.cluster]}
                        </span>
                        <span className="px-1.5 py-0.5 rounded-md text-[11px] lens-pill text-[var(--muted)] border">
                          {t.domains[card.domain] ?? card.domain}
                        </span>
                        {card.mediaType && (
                          <span className="px-1.5 py-0.5 rounded-md text-[11px] lens-pill text-[var(--muted)] border">
                            {t.mediaTypes[card.mediaType] ?? card.mediaType}
                          </span>
                        )}
                        {(card.cardKind === 'law' || card.role === 'origin') && (
                          <span className="px-1.5 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--primary)] text-[var(--primary-fg)]">
                            {t.cardKinds.law}
                          </span>
                        )}
                        {card.role === 'counter' && (
                          <span className="px-1.5 py-0.5 rounded-md text-[11px] font-medium bg-[var(--error)] text-white">
                            {t.whyHead.counter}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {demoKind && (
                          <span
                            title={t.demoTags[demoKind]}
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] lens-pill border text-[var(--primary)]"
                          >
                            {demoKind === 'audio' && <Volume2 className="w-3 h-3" />}
                            {demoKind === 'interactive' && <SlidersHorizontal className="w-3 h-3" />}
                            {demoKind === 'diagram' && <Layers className="w-3 h-3" />}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(card.id);
                          }}
                          aria-label={isBookmarked ? t.bookmarked : t.bookmark}
                          title={isBookmarked ? t.bookmarked : t.bookmark}
                          className={`p-1 rounded-md border transition-colors cursor-pointer ${
                            isBookmarked
                              ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                              : 'lens-pill text-[var(--muted)] hover:text-[var(--fg)]'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSave(card.id);
                          }}
                          aria-label={isSaved ? t.saved : t.save}
                          className={`p-1 rounded-md border transition-colors cursor-pointer ${
                            isSaved
                              ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                              : 'lens-pill text-[var(--muted)] hover:text-[var(--fg)]'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDismissCard(card);
                          }}
                          aria-label={t.dismiss}
                          title={t.dismiss}
                          className="p-1 rounded-md border lens-pill text-[var(--muted)] hover:text-[var(--error)] hover:border-[var(--error)] transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {thumbSrc && (
                      <img
                        src={thumbSrc}
                        alt=""
                        loading="lazy"
                        className="h-24 w-full object-cover rounded-lg border border-[var(--glass-border)]"
                      />
                    )}

                    <div>
                      <h3 className="text-sm font-semibold text-[var(--fg)] leading-snug line-clamp-2 group-hover:text-[var(--primary)] transition-colors">
                        {primaryTitle}
                      </h3>
                      {bilingual && secondaryTitle && secondaryTitle !== primaryTitle && (
                        <p className="text-[11px] text-[var(--muted)] mt-0.5 line-clamp-1">
                          {secondaryTitle}
                        </p>
                      )}
                    </div>

                    {isDeep && bridgeFormula && (
                      <div className="rounded-md border border-dashed border-[var(--primary)]/45 bg-[var(--accent)]/40 px-2 py-1 text-[11px] mono-num text-[var(--primary)] line-clamp-1">
                        {t.bridgeLabel}: {bridgeFormula}
                      </div>
                    )}

                    <p
                      className={`text-xs text-[var(--muted)] leading-relaxed ${
                        isDeep ? 'line-clamp-5' : isShallow ? 'line-clamp-2' : 'line-clamp-3'
                      }`}
                    >
                      {primaryBody}
                    </p>
                  </div>

                  {/* Bottom Conditional Insight + Reader & Quick Cross-Compare Footer */}
                  <div className="space-y-2 pt-1">
                    {isDeep && originWhy && (
                      <div className="text-[11px] text-[var(--muted)] border-l-2 border-[var(--primary)]/60 pl-2 line-clamp-2">
                        {originWhy}
                      </div>
                    )}
                    {primarySteal && (!isShallow || !thumbSrc) && (
                      <div
                        className={`lens-accent-box border rounded-lg px-2.5 py-1.5 text-xs text-[var(--fg)] leading-snug ${
                          isDeep ? 'line-clamp-3' : 'line-clamp-2'
                        }`}
                      >
                        <span className="font-semibold text-[var(--primary)]">{t.stealLabel}: </span>
                        <span>{primarySteal}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-1.5 pt-0.5">
                      <span className="inline-flex items-center gap-1.5 text-[11px] mono-num text-[var(--muted)] truncate min-w-0">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            isLit ? 'bg-[var(--primary)]' : 'bg-[var(--muted)]/40'
                          }`}
                        />
                        <span className="truncate">{card.meta}</span>
                      </span>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenReader(card.id);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium lens-accent-box border text-[var(--primary)] hover:border-[var(--primary)] cursor-pointer transition-colors"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>{isAbstractOnlySource(card.sourceKind) ? t.readAbstractAndSource : t.readFull}</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickCompareCard(card.id);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium lens-pill border text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer transition-colors"
                        >
                          <span>{t.quickCompare}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      )}

      {/* Mode 2: Single Card Focus / Side-by-Side Comparison */}
      {browseMode === 'focus' && (
        !currentCard ? (
          <div className="max-w-2xl mx-auto rounded-xl border lens-surface p-8 text-center text-sm text-[var(--muted)]">
            {t.palette.noMatch}
          </div>
        ) : (
          <div
            className={`mx-auto transition-all duration-200 ${
              companion && companionCard
                ? 'max-w-5xl md:grid md:grid-cols-2 md:gap-4 md:items-start'
                : 'max-w-2xl'
            }`}
          >
            {/* Primary Card (hidden on mobile only while mobile companion sheet is open) */}
            <article
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className={`lens-surface border rounded-xl p-5 ${
                companion && companionCard ? 'hidden md:block' : 'block'
              }`}
            >
              {renderCardBody(currentCard, false)}
              <p className="md:hidden mt-3 text-xs text-center text-[var(--muted)]">
                {t.swipeHint}
              </p>
            </article>

            {/* Desktop Companion Panel */}
            {companion && companionCard && (
              <aside className="hidden md:block companion-desktop-enter lens-companion border rounded-xl">
                {renderCompanionContent(companion, companionCard, currentCard)}
              </aside>
            )}

            {/* Mobile Stacked Sheet with Pinned Top Flip-Bar */}
            {companion && companionCard && (
              <aside className="md:hidden companion-mobile-enter lens-companion border rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={onCloseCompanion}
                  className="sticky top-0 z-10 w-full px-4 py-3 lens-chrome border-b text-xs font-semibold text-[var(--primary)] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{t.flipBackPrimary}</span>
                </button>
                {renderCompanionContent(companion, companionCard, currentCard)}
              </aside>
            )}
          </div>
        )
      )}
    </div>
  );
};
