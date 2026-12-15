import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Globe, PlusCircle, Search, Upload, X } from 'lucide-react';
import type { ClusterId, Lang, LensCard, RegionMode } from '../types/lens';
import { I18N } from '../data/i18n';
import { buildCustomCard, deriveLawAndExpansionCards, extractLocalFile } from '../services/localExtractor';
import { searchPublicKnowledge } from '../services/publicKnowledge';

export interface CommandCaptureModalProps {
  open: boolean;
  tab: 'search' | 'capture';
  lang: Lang;
  regionMode: RegionMode;
  cardsMap: Record<string, LensCard>;
  onClose: () => void;
  onSetTab: (tab: 'search' | 'capture') => void;
  onSelectLocalCard: (id: string) => void;
  onAddCard: (card: LensCard | LensCard[]) => void;
}

export const CommandCaptureModal: React.FC<CommandCaptureModalProps> = ({
  open,
  tab,
  lang,
  regionMode,
  cardsMap,
  onClose,
  onSetTab,
  onSelectLocalCard,
  onAddCard
}) => {
  const t = I18N[lang];
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const titleInputRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Search state
  const [query, setQuery] = useState('');
  const [isSearchingOnline, setIsSearchingOnline] = useState(false);
  const [onlineResults, setOnlineResults] = useState<LensCard[]>([]);
  const [onlineQueried, setOnlineQueried] = useState(false);
  const [onlineError, setOnlineError] = useState<string | null>(null);

  // Capture state
  const [cluster, setCluster] = useState<ClusterId | 'auto'>('auto');
  const [deriveTwinPair, setDeriveTwinPair] = useState<boolean>(true);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [captureError, setCaptureError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      if (tab === 'search') {
        searchInputRef.current?.focus();
      } else {
        titleInputRef.current?.focus();
      }
    }, 30);
    return () => window.clearTimeout(timer);
  }, [open, tab]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const localMatches = useMemo(() => {
    const all = Object.values(cardsMap);
    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 8);
    return all.filter((c) => {
      const hay = [
        c.title_zh,
        c.title_en,
        c.body_zh,
        c.body_en,
        c.steal_zh,
        c.steal_en,
        c.meta,
        c.domain,
        c.cluster
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [cardsMap, query]);

  if (!open) return null;

  const handleOnlineSearch = async () => {
    const q = query.trim();
    if (!q || isSearchingOnline) return;
    setIsSearchingOnline(true);
    setOnlineError(null);
    setOnlineQueried(true);
    try {
      const res = await searchPublicKnowledge(q, lang, regionMode);
      setOnlineResults(res);
    } catch {
      setOnlineResults([]);
      setOnlineError(t.offlineHint);
    } finally {
      setIsSearchingOnline(false);
    }
  };

  const handleCreateTextCard = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanBody = body.trim();
    if (!cleanTitle && !cleanBody) return;
    setCaptureError(null);
    const opts = {
      title: cleanTitle || cleanBody.slice(0, 32),
      body: cleanBody || cleanTitle,
      cluster,
      region: regionMode
    };
    const created = deriveTwinPair ? deriveLawAndExpansionCards(opts) : buildCustomCard(opts);
    onAddCard(created);
    setTitle('');
    setBody('');
    onClose();
  };

  const handlePickedFile = async (file: File) => {
    setIsExtracting(true);
    setCaptureError(null);
    try {
      const card = await extractLocalFile(file, cluster);
      if (deriveTwinPair) {
        const pair = deriveLawAndExpansionCards({
          title: card.title_zh,
          body: card.body_zh,
          cluster: card.cluster,
          domain: card.domain,
          meta: card.meta,
          region: regionMode,
          imageDataUrl: card.imageDataUrl,
          swatches: card.swatches,
          localAudioUrl: card.localAudioUrl,
          waveform: card.waveform,
          durationSec: card.durationSec
        });
        onAddCard(pair);
      } else {
        onAddCard(card);
      }
      onClose();
    } catch {
      setCaptureError(
        lang === 'zh'
          ? '无法解析该文件，请尝试图片、TXT/MD 或 MP3/WAV 音频'
          : 'Could not extract file; try Image, TXT/MD, or MP3/WAV audio'
      );
    } finally {
      setIsExtracting(false);
    }
  };

  const clusterChoices: Array<{ id: ClusterId | 'auto'; label: string }> = [
    { id: 'auto', label: t.palette.autoMatch },
    { id: 'noise', label: t.clusters.noise },
    { id: 'gravity', label: t.clusters.gravity },
    { id: 'tension', label: t.clusters.tension },
    { id: 'resilience', label: t.clusters.resilience },
    { id: 'emergence', label: t.clusters.emergence },
    { id: 'perception', label: t.clusters.perception }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/35 backdrop-blur-md px-3 pt-10 md:pt-16 pb-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-2xl rounded-xl border lens-modal shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Tab Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--glass-border)] bg-[var(--glass-subtle)] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSetTab('search')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                tab === 'search'
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                  : 'text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>{t.palette.tabSearch}</span>
            </button>
            <button
              type="button"
              onClick={() => onSetTab('capture')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                tab === 'capture'
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                  : 'text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>{t.palette.tabCapture}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab 1: Search Local + Public Knowledge */}
        {tab === 'search' && (
          <div className="p-4 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && localMatches.length === 0 && query.trim()) {
                      void handleOnlineSearch();
                    }
                  }}
                  placeholder={t.palette.searchPh}
                  className="w-full rounded-lg border lens-inset pl-9 pr-3 py-2 text-xs text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
              <button
                type="button"
                disabled={!query.trim() || isSearchingOnline}
                onClick={() => void handleOnlineSearch()}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] hover:opacity-95 disabled:opacity-50 shrink-0 cursor-pointer"
              >
                <Globe className={`w-3.5 h-3.5 ${isSearchingOnline ? 'animate-spin' : ''}`} />
                <span>{isSearchingOnline ? t.palette.searchingOnline : t.palette.onlineSearchBtn}</span>
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto space-y-3 pr-0.5">
              {/* Local matches */}
              {localMatches.length > 0 && (
                <div className="space-y-1.5">
                  {localMatches.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        onSelectLocalCard(card.id);
                        onClose();
                      }}
                      className="w-full text-left rounded-lg border lens-inset hover:border-[var(--primary)] px-3 py-2.5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-xs font-semibold text-[var(--fg)]">
                          {lang === 'zh' ? card.title_zh : card.title_en}
                        </span>
                        <span className="text-xs text-[var(--primary)] shrink-0">
                          {t.clusters[card.cluster]} · {t.domains[card.domain] ?? card.domain}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--muted)] line-clamp-1">
                        {lang === 'zh' ? card.body_zh : card.body_en}
                      </p>
                    </button>
                  ))}
                </div>
              )}

              {/* Public Knowledge Results */}
              {onlineQueried && (
                <div className="space-y-2 pt-1 border-t border-[var(--border)]">
                  <div className="text-xs font-semibold text-[var(--primary)]">
                    {t.palette.onlineSection}
                  </div>
                  {onlineError && <p className="text-xs text-[var(--error)]">{onlineError}</p>}
                  {!isSearchingOnline && !onlineError && onlineResults.length === 0 && (
                    <p className="text-xs text-[var(--muted)]">{t.palette.noMatch}</p>
                  )}
                  {onlineResults.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border lens-inset p-3 flex items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        {item.remoteImageUrl && (
                          <img
                            src={item.remoteImageUrl}
                            alt=""
                            className="w-12 h-12 rounded-md object-cover border border-[var(--border)] shrink-0"
                          />
                        )}
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-semibold text-[var(--fg)]">
                              {lang === 'zh' ? item.title_zh : item.title_en}
                            </span>
                            <span className="text-xs text-[var(--muted)] mono-num">{item.meta}</span>
                          </div>
                          <p className="text-xs text-[var(--muted)] line-clamp-2">
                            {lang === 'zh' ? item.body_zh : item.body_en}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onAddCard(item);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] hover:opacity-95 shrink-0 cursor-pointer"
                      >
                        {t.palette.addOnlineCard}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {localMatches.length === 0 && !onlineQueried && (
                <p className="text-xs text-[var(--muted)] py-4 text-center">{t.palette.noMatch}</p>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Capture Text Card or Local File */}
        {tab === 'capture' && (
          <div className="p-4 space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--fg)]">{t.palette.clusterLabel}</div>
              <div className="flex flex-wrap gap-1.5">
                {clusterChoices.map((choice) => {
                  const active = cluster === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => setCluster(choice.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                        active
                          ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                          : 'lens-pill text-[var(--muted)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {choice.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleCreateTextCard} className="space-y-2.5">
              <input
                ref={titleInputRef}
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.palette.titlePh}
                className="w-full rounded-lg border lens-inset px-3 py-2 text-xs text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--primary)]"
              />
              <label className="flex items-start gap-2 rounded-lg border lens-accent-box px-3 py-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={deriveTwinPair}
                  onChange={(e) => setDeriveTwinPair(e.target.checked)}
                  className="mt-0.5 accent-[var(--primary)]"
                />
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-[var(--primary)]">{t.palette.deriveTwinLabel}</div>
                  <div className="text-[11px] text-[var(--muted)]">{t.palette.deriveTwinDesc}</div>
                </div>
              </label>
              <textarea
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={t.palette.bodyPh}
                className="w-full rounded-lg border lens-inset px-3 py-2 text-xs text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--primary)] resize-y"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!title.trim() && !body.trim()}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] hover:opacity-95 disabled:opacity-45 cursor-pointer"
                >
                  {t.palette.createTextBtn}
                </button>
              </div>
            </form>

            {/* Drag / Drop / Pick Local File */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const dropped = e.dataTransfer.files?.[0];
                if (dropped) void handlePickedFile(dropped);
              }}
              className={`rounded-xl border-2 border-dashed p-5 text-center space-y-2.5 transition-colors ${
                isDragging
                  ? 'border-[var(--primary)] lens-accent-box'
                  : 'border-[var(--glass-border)] lens-inset'
              }`}
            >
              <Upload className="w-5 h-5 text-[var(--primary)] mx-auto" />
              <p className="text-xs text-[var(--muted)]">{t.palette.dropHint}</p>
              <button
                type="button"
                disabled={isExtracting}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border lens-pill text-[var(--fg)] hover:border-[var(--primary)] disabled:opacity-50 cursor-pointer"
              >
                <span>{isExtracting ? '...' : t.palette.chooseFile}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,text/plain,.md,.markdown,audio/*"
                onChange={(e) => {
                  const chosen = e.target.files?.[0];
                  e.target.value = '';
                  if (chosen) void handlePickedFile(chosen);
                }}
                className="hidden"
              />
            </div>

            {captureError && <p className="text-xs text-[var(--error)]">{captureError}</p>}
          </div>
        )}
      </div>
    </div>
  );
};
