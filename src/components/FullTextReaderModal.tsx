import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Bookmark,
  BookOpen,
  ExternalLink,
  Heart,
  Sparkles,
  Trash2,
  X
} from 'lucide-react';
import type { Lang, LensCard, RegionMode, ThemeMode } from '../types/lens';
import { I18N } from '../data/i18n';
import type { AudioDemoKey } from '../services/audioEngine';
import { fetchCardFullText } from '../services/publicKnowledge';
import { isAbstractOnlySource } from '../services/cardQuality';
import { SensoryDemos } from './SensoryDemos';

export interface FullTextReaderModalProps {
  card: LensCard | null;
  lang: Lang;
  theme: ThemeMode;
  regionMode: RegionMode;
  isBookmarked: boolean;
  isSaved: boolean;
  initialProgress: number;
  isNavigating: boolean;
  grainLevel: number;
  bridgeLoad: number;
  slimeStage: number;
  activeAudio: string | null;
  onClose: () => void;
  onToggleBookmark: (id: string) => void;
  onToggleSave: (id: string) => void;
  onSaveProgress: (id: string, progress: number) => void;
  onDeepDiveSameDomain: (card: LensCard) => void;
  onCrossDomainLeap: (card: LensCard) => void;
  onDismissCard: (card: LensCard) => void;
  onGrainChange: (v: number) => void;
  onBridgeLoadChange: (v: number) => void;
  onSlimeStageChange: (s: number) => void;
  onPlayDemo: (k: AudioDemoKey) => void;
  onPlayLocalAudio: (id: string, url: string) => void;
}

type ReadMode = 'translated' | 'original' | 'bilingual';

export const FullTextReaderModal: React.FC<FullTextReaderModalProps> = ({
  card,
  lang,
  theme,
  regionMode,
  isBookmarked,
  isSaved,
  initialProgress,
  isNavigating,
  grainLevel,
  bridgeLoad,
  slimeStage,
  activeAudio,
  onClose,
  onToggleBookmark,
  onToggleSave,
  onSaveProgress,
  onDeepDiveSameDomain,
  onCrossDomainLeap,
  onDismissCard,
  onGrainChange,
  onBridgeLoadChange,
  onSlimeStageChange,
  onPlayDemo,
  onPlayLocalAudio
}) => {
  const t = I18N[lang];
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const saveTimerRef = useRef<number | null>(null);

  const [loading, setLoading] = useState(false);
  const [translatedText, setTranslatedText] = useState('');
  const [originalText, setOriginalText] = useState('');
  const [embedUrl, setEmbedUrl] = useState<string | undefined>(undefined);
  const [resolvedSourceUrl, setResolvedSourceUrl] = useState<string | undefined>(undefined);
  const [showEmbed, setShowEmbed] = useState(false);
  const [readMode, setReadMode] = useState<ReadMode>('translated');
  const [liveProgress, setLiveProgress] = useState(initialProgress);
  const [resumedBanner, setResumedBanner] = useState(false);

  // Fetch full readable prose whenever card or language changes
  useEffect(() => {
    if (!card) return;
    let active = true;
    setLoading(true);
    setShowEmbed(false);
    setReadMode('translated');
    setResumedBanner(false);
    setLiveProgress(initialProgress);

    const baseOrig = card.fullText_en || card.body_en || card.body_zh;
    const baseTrans = lang === 'zh' ? card.body_zh : card.body_en;
    setTranslatedText(baseTrans);
    setOriginalText(baseOrig);
    setEmbedUrl(undefined);
    setResolvedSourceUrl(card.sourceUrl);

    void fetchCardFullText(card, lang, regionMode).then((res) => {
      if (!active) return;
      setTranslatedText(res.text);
      setOriginalText(res.origText);
      setEmbedUrl(res.embedUrl);
      if (res.resolvedSourceUrl) {
        setResolvedSourceUrl(res.resolvedSourceUrl);
      }
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [card?.id, lang, regionMode]);

  // Restore scroll position smoothly once content finishes loading
  useEffect(() => {
    if (!card || loading || showEmbed) return;
    const el = scrollRef.current;
    if (!el) return;
    if (initialProgress > 0.05) {
      const timer = window.setTimeout(() => {
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (maxScroll > 40) {
          el.scrollTop = Math.round(maxScroll * initialProgress);
          setResumedBanner(true);
        }
      }, 60);
      return () => window.clearTimeout(timer);
    } else {
      el.scrollTop = 0;
    }
  }, [card?.id, loading, showEmbed]);

  useEffect(() => {
    if (!card) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [card, onClose]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, []);

  if (!card) return null;

  const titlePrimary = lang === 'zh' ? card.title_zh : card.title_en;
  const titleSecondary = lang === 'zh' ? card.title_en : card.title_zh;
  const stealText = (lang === 'zh' ? card.steal_zh : card.steal_en)?.trim();
  const imgSrc = card.imageDataUrl || card.remoteImageUrl;
  const hasDistinctOrig =
    Boolean(originalText.trim()) && originalText.trim() !== translatedText.trim();

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 20) return;
    const ratio = Math.min(1, Math.max(0, Number((el.scrollTop / maxScroll).toFixed(3))));
    setLiveProgress(ratio);
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      onSaveProgress(card.id, ratio);
    }, 280);
  };

  const effectiveSourceUrl = resolvedSourceUrl || card.sourceUrl;
  const sourceHost = (() => {
    if (!effectiveSourceUrl) return '';
    try {
      return new URL(effectiveSourceUrl).hostname.replace(/^www\./, '');
    } catch {
      return '';
    }
  })();
  const abstractOnly = isAbstractOnlySource(card.sourceKind);

  const transParas = translatedText
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const origParas = originalText
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-md p-2 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl h-[92vh] sm:h-[88vh] rounded-2xl border lens-modal flex flex-col overflow-hidden"
      >
        {/* Sticky Reader Top Bar */}
        <div className="shrink-0 border-b border-[var(--glass-border)] bg-[var(--glass-subtle)] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--accent)] text-[var(--primary)]">
              {t.clusters[card.cluster]}
            </span>
            <span className="px-2 py-0.5 rounded-md text-xs lens-pill border text-[var(--muted)]">
              {t.domains[card.domain] ?? card.domain}
            </span>
            <span className="text-xs mono-num text-[var(--muted)] truncate max-w-[200px]">
              {card.meta}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {hasDistinctOrig && !showEmbed && (
              <div className="inline-flex rounded-lg border border-[var(--glass-border)] lens-pill p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setReadMode('translated')}
                  className={`px-2 py-1 rounded-md cursor-pointer ${
                    readMode === 'translated'
                      ? 'bg-[var(--primary)] text-[var(--primary-fg)] font-medium'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {t.reader.modeZh}
                </button>
                <button
                  type="button"
                  onClick={() => setReadMode('original')}
                  className={`px-2 py-1 rounded-md cursor-pointer ${
                    readMode === 'original'
                      ? 'bg-[var(--primary)] text-[var(--primary-fg)] font-medium'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {t.reader.modeOrig}
                </button>
                <button
                  type="button"
                  onClick={() => setReadMode('bilingual')}
                  className={`px-2 py-1 rounded-md cursor-pointer ${
                    readMode === 'bilingual'
                      ? 'bg-[var(--primary)] text-[var(--primary-fg)] font-medium'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {t.reader.modeBi}
                </button>
              </div>
            )}

            {embedUrl && (
              <button
                type="button"
                onClick={() => setShowEmbed((v) => !v)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                  showEmbed
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                    : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
                }`}
              >
                {showEmbed ? t.reader.textView : t.reader.archiveEmbed}
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleBookmark(card.id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                isBookmarked
                  ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                  : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span>{isBookmarked ? t.bookmarked : t.bookmark}</span>
            </button>

            {effectiveSourceUrl && (
              <a
                href={effectiveSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-[var(--muted)] hover:text-[var(--primary)] lens-pill border"
                title={t.reader.openExternal}
              >
                <span>{t.reader.openExternal}</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={t.reader.close}
              className="p-1.5 rounded-lg lens-pill border text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Thin reading progress bar */}
        <div className="h-0.5 w-full bg-[var(--glass-subtle)] shrink-0">
          <div
            className="h-full bg-[var(--primary)] transition-all duration-150"
            style={{ width: `${Math.round(liveProgress * 100)}%` }}
          />
        </div>

        {/* Main Scrollable Reader Body */}
        {showEmbed && embedUrl ? (
          <div className="flex-1 bg-black/20">
            <iframe
              src={embedUrl}
              title={titlePrimary}
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        ) : (
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-5"
          >
            {resumedBanner && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs lens-accent-box border text-[var(--primary)]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>
                  {t.reader.restoredAt} · {Math.round(initialProgress * 100)}%
                </span>
              </div>
            )}

            <header className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-semibold text-[var(--fg)] leading-snug">
                {titlePrimary}
              </h2>
              {titleSecondary && titleSecondary !== titlePrimary && (
                <p className="text-sm text-[var(--muted)]">{titleSecondary}</p>
              )}
            </header>

            {imgSrc && (
              <img
                src={imgSrc}
                alt={titlePrimary}
                className="w-full max-h-80 object-contain rounded-xl border border-[var(--glass-border)] bg-black/15"
              />
            )}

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

            {loading && (
              <div className="text-xs text-[var(--primary)] lens-inset border rounded-lg px-3 py-2 flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse" />
                <span>{t.reader.loading}</span>
              </div>
            )}

            {/* Body Prose */}
            <article className="space-y-4 text-sm sm:text-base leading-loose text-[var(--fg)]">
              {readMode === 'original' &&
                origParas.map((para, i) => <p key={`orig-${i}`}>{para}</p>)}

              {readMode === 'translated' &&
                transParas.map((para, i) => <p key={`tr-${i}`}>{para}</p>)}

              {readMode === 'bilingual' && (
                <div className="space-y-5">
                  {Array.from(
                    { length: Math.max(transParas.length, origParas.length) },
                    (_, idx) => (
                      <div key={`bi-${idx}`} className="space-y-1.5">
                        {transParas[idx] && <p>{transParas[idx]}</p>}
                        {origParas[idx] && origParas[idx] !== transParas[idx] && (
                          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed pl-3 border-l-2 border-[var(--glass-border)]">
                            {origParas[idx]}
                          </p>
                        )}
                      </div>
                    )
                  )}
                </div>
              )}
            </article>

            {stealText && (
              <div className="rounded-xl lens-accent-box border p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.stealLabel}</span>
                </div>
                <p className="text-sm text-[var(--fg)] leading-relaxed">{stealText}</p>
              </div>
            )}

            {(effectiveSourceUrl || card.isLivePublic) && (
              <section className="rounded-xl border border-[var(--glass-border)] lens-inset p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-xs font-semibold text-[var(--primary)]">
                      {t.reader.sourceSection}
                    </div>
                    <div className="text-xs text-[var(--muted)] break-all">
                      {card.meta}
                      {sourceHost ? ` · ${sourceHost}` : ''}
                    </div>
                  </div>
                  {effectiveSourceUrl && (
                    <a
                      href={effectiveSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--primary)] text-[var(--primary-fg)] hover:opacity-95 shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{abstractOnly ? t.reader.openFullPaper : t.reader.openSource}</span>
                    </a>
                  )}
                </div>
                {abstractOnly && (
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {t.reader.abstractOnlyNote}
                  </p>
                )}
              </section>
            )}
          </div>
        )}

        {/* Bottom Deep-Dive / Cross-Axis / Save / Dismiss Bar */}
        <div className="shrink-0 border-t border-[var(--glass-border)] bg-[var(--glass-subtle)] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isNavigating}
              onClick={() => onDeepDiveSameDomain(card)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border lens-pill text-[var(--fg)] hover:border-[var(--primary)] disabled:opacity-50 cursor-pointer"
            >
              <ArrowDown className="w-3.5 h-3.5 text-[var(--primary)]" />
              <span>{t.deepSameDomain}</span>
            </button>
            <button
              type="button"
              disabled={isNavigating}
              onClick={() => onCrossDomainLeap(card)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border lens-accent-box text-[var(--primary)] hover:border-[var(--primary)] disabled:opacity-50 cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>{t.leapSameDim}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(card.id)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                isSaved
                  ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                  : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? t.saved : t.save}</span>
            </button>

            <button
              type="button"
              onClick={() => onDismissCard(card)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border lens-pill text-[var(--muted)] hover:text-[var(--error)] hover:border-[var(--error)] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.dismiss}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
