import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpFromLine,
  Bookmark,
  BookOpen,
  Check,
  Cloud,
  Copy,
  Download,
  FileJson,
  FolderSync,
  Trash2,
  Upload
} from 'lucide-react';
import type { Lang, LensCard, PersistedVault, SparkNote, ThemeMode } from '../types/lens';
import { I18N } from '../data/i18n';
import type { AudioDemoKey } from '../services/audioEngine';
import { exportVaultJson, parseVaultJson } from '../services/storage';
import {
  getBoundBackupFileName,
  getLastBackupAt,
  loadWebDavConfig,
  pickAutoBackupFile,
  pullVaultFromWebDav,
  pushVaultToWebDav,
  saveWebDavConfig,
  supportsLocalFileBackup,
  unbindAutoBackupFile,
  writeToBoundBackupFile,
  type WebDavConfig
} from '../services/sync';

const SensoryDemos = lazy(() =>
  import('./SensoryDemos').then((m) => ({ default: m.SensoryDemos }))
);

export interface SparksViewProps {
  lang: Lang;
  theme: ThemeMode;
  cardsMap: Record<string, LensCard>;
  savedSparks: string[];
  bookmarkedIds: string[];
  readingProgress: Record<string, number>;
  sparkNotes: Record<string, SparkNote>;
  vaultSnapshot: PersistedVault;
  grainLevel: number;
  bridgeLoad: number;
  slimeStage: number;
  activeAudio: string | null;
  onUpdateNote: (id: string, text: string) => void;
  onToggleSave: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onOpenReader: (id: string) => void;
  onResumeCard: (id: string) => void;
  onImportVault: (v: PersistedVault) => void;
  onGrainChange: (v: number) => void;
  onBridgeLoadChange: (v: number) => void;
  onSlimeStageChange: (s: number) => void;
  onPlayDemo: (k: AudioDemoKey) => void;
  onPlayLocalAudio: (id: string, url: string) => void;
}

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const SparksView: React.FC<SparksViewProps> = ({
  lang,
  theme,
  cardsMap,
  savedSparks,
  bookmarkedIds,
  readingProgress,
  sparkNotes,
  vaultSnapshot,
  grainLevel,
  bridgeLoad,
  slimeStage,
  activeAudio,
  onUpdateNote,
  onToggleSave,
  onToggleBookmark,
  onOpenReader,
  onResumeCard,
  onImportVault,
  onGrainChange,
  onBridgeLoadChange,
  onSlimeStageChange,
  onPlayDemo,
  onPlayLocalAudio
}) => {
  const t = I18N[lang];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [syncOpen, setSyncOpen] = useState(false);
  const [davCfg, setDavCfg] = useState<WebDavConfig>(() => loadWebDavConfig());
  const [boundFileName, setBoundFileName] = useState<string | null>(null);
  const [lastBackupAt, setLastBackupAtState] = useState<number | null>(() => getLastBackupAt());
  const [syncBusy, setSyncBusy] = useState(false);
  const canBindLocalFile = supportsLocalFileBackup();

  useEffect(() => {
    void getBoundBackupFileName().then((name) => setBoundFileName(name));
  }, []);

  const refreshLastBackup = () => setLastBackupAtState(getLastBackupAt());

  const handleBindLocalFile = async () => {
    try {
      const res = await pickAutoBackupFile(vaultSnapshot);
      if (res) {
        setBoundFileName(res.name);
        refreshLastBackup();
        setStatusMsg(`${t.sparks.localFileSaved} (${res.name})`);
      }
    } catch {
      // User cancelled picker
    }
  };

  const handleWriteBoundFileNow = async () => {
    setSyncBusy(true);
    const ok = await writeToBoundBackupFile(vaultSnapshot, true);
    setSyncBusy(false);
    if (ok) {
      refreshLastBackup();
      setStatusMsg(t.sparks.localFileSaved);
    }
  };

  const handleUnbindFile = async () => {
    await unbindAutoBackupFile();
    setBoundFileName(null);
  };

  const updateDavCfg = (patch: Partial<WebDavConfig>) => {
    setDavCfg((prev) => {
      const next = { ...prev, ...patch };
      saveWebDavConfig(next);
      return next;
    });
  };

  const handlePushWebDav = async () => {
    setSyncBusy(true);
    saveWebDavConfig(davCfg);
    const res = await pushVaultToWebDav(davCfg, vaultSnapshot);
    setSyncBusy(false);
    if (res.ok) {
      refreshLastBackup();
      setStatusMsg(t.sparks.webdavPushOk);
    } else {
      setStatusMsg(res.corsBlocked ? t.sparks.webdavCorsHint : `${t.sparks.webdavCorsHint} (${res.error ?? ''})`);
    }
  };

  const handlePullWebDav = async () => {
    setSyncBusy(true);
    saveWebDavConfig(davCfg);
    const res = await pullVaultFromWebDav(davCfg, vaultSnapshot);
    setSyncBusy(false);
    if (res.ok && res.merged) {
      refreshLastBackup();
      onImportVault(res.merged);
      setStatusMsg(t.sparks.webdavPullOk);
    } else {
      setStatusMsg(res.corsBlocked ? t.sparks.webdavCorsHint : `${t.sparks.webdavCorsHint} (${res.error ?? ''})`);
    }
  };

  const savedCards = savedSparks
    .map((id) => cardsMap[id])
    .filter((card): card is LensCard => Boolean(card));
  const bookmarkedCards = bookmarkedIds
    .map((id) => cardsMap[id])
    .filter((card): card is LensCard => Boolean(card));

  const buildMarkdown = (): string => {
    const header = `# ${t.sparks.title} (${savedCards.length})\n\n`;
    const body = savedCards
      .map((card) => {
        const title = lang === 'zh' ? card.title_zh : card.title_en;
        const desc = lang === 'zh' ? card.body_zh : card.body_en;
        const steal = (lang === 'zh' ? card.steal_zh : card.steal_en)?.trim();
        const note = sparkNotes[card.id]?.[lang]?.trim();
        const lines = [
          `## ${title}`,
          `- **${t.clusters[card.cluster]}** · ${t.domains[card.domain] ?? card.domain} · ${card.meta}`,
          '',
          desc
        ];
        if (steal) {
          lines.push('', `> **${t.stealLabel}:** ${steal}`);
        }
        if (note) {
          lines.push('', `- **Note:** ${note}`);
        }
        if (card.sourceUrl) {
          lines.push(`- ${t.sourceLink}: ${card.sourceUrl}`);
        }
        return lines.join('\n');
      })
      .join('\n\n---\n\n');
    return `${header}${body}\n`;
  };

  const handleCopyMd = async () => {
    try {
      await navigator.clipboard.writeText(buildMarkdown());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatusMsg(lang === 'zh' ? '复制失败，请尝试下载 .md' : 'Clipboard unavailable; try Download .md');
    }
  };

  const handleDownloadMd = () => {
    triggerDownload('lens-sparks.md', buildMarkdown(), 'text/markdown;charset=utf-8');
  };

  const handleExportJson = () => {
    const json = exportVaultJson(vaultSnapshot);
    triggerDownload('lens-vault-backup.json', json, 'application/json;charset=utf-8');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const raw = await file.text();
      const parsed = parseVaultJson(raw);
      if (!parsed) {
        setStatusMsg(lang === 'zh' ? '备份文件格式无效' : 'Invalid backup JSON file');
        return;
      }
      onImportVault(parsed);
      setStatusMsg(t.sparks.importOk);
      window.setTimeout(() => setStatusMsg(null), 2600);
    } catch {
      setStatusMsg(lang === 'zh' ? '读取备份失败' : 'Failed to read backup file');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Header & Export/Backup Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-[var(--primary)]" />
          <h2 className="text-lg font-semibold text-[var(--fg)]">{t.sparks.title}</h2>
          <span className="px-2 py-0.5 rounded-full text-xs font-medium mono-num bg-[var(--accent)] text-[var(--primary)]">
            {savedCards.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={savedCards.length === 0}
            onClick={handleCopyMd}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border lens-pill text-[var(--fg)] hover:border-[var(--primary)] disabled:opacity-45 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[var(--success)]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? t.sparks.copied : t.sparks.copyMd}</span>
          </button>
          <button
            type="button"
            disabled={savedCards.length === 0}
            onClick={handleDownloadMd}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border lens-pill text-[var(--fg)] hover:border-[var(--primary)] disabled:opacity-45 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.sparks.downloadMd}</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border lens-pill text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
          >
            <FileJson className="w-3.5 h-3.5" />
            <span>{t.sparks.exportJson}</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border lens-pill text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{t.sparks.importJson}</span>
          </button>
          <button
            type="button"
            onClick={() => setSyncOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
              syncOpen || boundFileName || davCfg.autoSync
                ? 'lens-accent-box text-[var(--primary)] border-[var(--primary)]'
                : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
            }`}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>{t.sparks.syncBtn}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {syncOpen && (
        <section className="rounded-xl border lens-surface p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--glass-border)] pb-2.5">
            <h3 className="text-sm font-semibold text-[var(--fg)]">{t.sparks.syncTitle}</h3>
            <span className="text-xs mono-num text-[var(--muted)]">
              {t.sparks.lastBackup}:{' '}
              {lastBackupAt ? new Date(lastBackupAt).toLocaleString() : t.sparks.neverBackedUp}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Local File Auto-Backup (File System Access API) */}
            {canBindLocalFile && (
              <div className="rounded-lg border border-[var(--glass-border)] lens-inset p-3.5 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
                  <FolderSync className="w-4 h-4" />
                  <span>{t.sparks.localFileTitle}</span>
                </div>
                <p className="text-xs text-[var(--muted)] leading-relaxed">{t.sparks.localFileDesc}</p>
                {boundFileName ? (
                  <div className="space-y-2">
                    <div className="text-xs text-[var(--fg)] mono-num">
                      {t.sparks.localFileBound}: {boundFileName}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={syncBusy}
                        onClick={handleWriteBoundFileNow}
                        className="px-2.5 py-1.5 rounded-md text-xs font-medium bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer disabled:opacity-50"
                      >
                        {t.sparks.writeNowBtn}
                      </button>
                      <button
                        type="button"
                        onClick={handleUnbindFile}
                        className="px-2.5 py-1.5 rounded-md text-xs border lens-pill text-[var(--muted)] hover:text-[var(--error)] cursor-pointer"
                      >
                        {t.sparks.unbindFileBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleBindLocalFile}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium lens-accent-box border text-[var(--primary)] hover:border-[var(--primary)] cursor-pointer"
                  >
                    <FolderSync className="w-3.5 h-3.5" />
                    <span>{t.sparks.bindFileBtn}</span>
                  </button>
                )}
              </div>
            )}

            {/* WebDAV Cloud Sync */}
            <div
              className={`rounded-lg border border-[var(--glass-border)] lens-inset p-3.5 space-y-2.5 ${
                canBindLocalFile ? '' : 'md:col-span-2'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
                <Cloud className="w-4 h-4" />
                <span>{t.sparks.webdavTitle}</span>
              </div>
              <input
                type="url"
                value={davCfg.url}
                onChange={(e) => updateDavCfg({ url: e.target.value })}
                placeholder={t.sparks.webdavUrlPh}
                className="w-full rounded-md border border-[var(--glass-border)] bg-[var(--content)] px-2.5 py-1.5 text-xs text-[var(--fg)] focus:outline-none focus:border-[var(--primary)]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={davCfg.username}
                  onChange={(e) => updateDavCfg({ username: e.target.value })}
                  placeholder={t.sparks.webdavUserPh}
                  className="w-full rounded-md border border-[var(--glass-border)] bg-[var(--content)] px-2.5 py-1.5 text-xs text-[var(--fg)] focus:outline-none focus:border-[var(--primary)]"
                />
                <input
                  type="password"
                  value={davCfg.password}
                  onChange={(e) => updateDavCfg({ password: e.target.value })}
                  placeholder={t.sparks.webdavPassPh}
                  className="w-full rounded-md border border-[var(--glass-border)] bg-[var(--content)] px-2.5 py-1.5 text-xs text-[var(--fg)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <label className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={davCfg.autoSync}
                    onChange={(e) => updateDavCfg({ autoSync: e.target.checked })}
                  />
                  <span>{t.sparks.webdavAuto}</span>
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={syncBusy || !davCfg.url.trim()}
                    onClick={handlePushWebDav}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium lens-pill border text-[var(--fg)] hover:border-[var(--primary)] disabled:opacity-45 cursor-pointer"
                  >
                    <ArrowUpFromLine className="w-3.5 h-3.5" />
                    <span>{t.sparks.webdavPush}</span>
                  </button>
                  <button
                    type="button"
                    disabled={syncBusy || !davCfg.url.trim()}
                    onClick={handlePullWebDav}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-[var(--primary)] text-[var(--primary-fg)] disabled:opacity-45 cursor-pointer"
                  >
                    <ArrowDownToLine className="w-3.5 h-3.5" />
                    <span>{t.sparks.webdavPull}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {statusMsg && (
        <div className="rounded-lg border lens-accent-box px-3 py-2 text-xs font-medium text-[var(--primary)]">
          {statusMsg}
        </div>
      )}

      {/* Bookmarked Articles / Read-Later Shelf */}
      {bookmarkedCards.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--primary)]">
            <BookOpen className="w-4 h-4" />
            <span>
              {t.bookmarksTab} ({bookmarkedCards.length})
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {bookmarkedCards.map((card) => {
              const title = lang === 'zh' ? card.title_zh : card.title_en;
              const pct = Math.round((readingProgress[card.id] ?? 0) * 100);
              return (
                <div
                  key={`bm-${card.id}`}
                  className="lens-surface border rounded-xl p-3.5 flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] lens-pill border px-2 py-0.5 rounded-md text-[var(--muted)]">
                        {t.domains[card.domain] ?? card.domain} · {card.meta}
                      </span>
                      <span className="text-[11px] mono-num text-[var(--primary)]">
                        {t.reader.savedProgress} {pct}%
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-[var(--fg)] line-clamp-2">{title}</h4>
                    <div className="h-1 w-full rounded-full bg-[var(--glass-subtle)] overflow-hidden">
                      <div className="h-full bg-[var(--primary)]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(card.id)}
                      className="text-xs text-[var(--muted)] hover:text-[var(--error)] cursor-pointer"
                    >
                      {t.sparks.remove}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenReader(card.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium lens-accent-box border text-[var(--primary)] hover:border-[var(--primary)] cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{t.readFull}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {savedCards.length === 0 ? (
        <div className="lens-surface border rounded-xl p-10 text-center space-y-2">
          <Bookmark className="w-8 h-8 text-[var(--muted)] mx-auto" />
          <p className="text-sm text-[var(--muted)]">{t.sparks.empty}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {savedCards.map((card) => {
            const title = lang === 'zh' ? card.title_zh : card.title_en;
            const body = lang === 'zh' ? card.body_zh : card.body_en;
            const steal = (lang === 'zh' ? card.steal_zh : card.steal_en)?.trim();
            const noteText = sparkNotes[card.id]?.[lang] ?? '';

            return (
              <article key={card.id} className="lens-surface border rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--accent)] text-[var(--primary)]">
                      {t.clusters[card.cluster]}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-xs lens-pill text-[var(--muted)] border">
                      {t.domains[card.domain] ?? card.domain}
                    </span>
                  </div>
                  <span className="text-xs mono-num text-[var(--muted)]">{card.meta}</span>
                </div>

                <h3 className="text-base font-semibold text-[var(--fg)] leading-snug">{title}</h3>
                <p className="text-xs leading-relaxed text-[var(--muted)]">{body}</p>

                {(card.diagram ||
                  card.audioDemo ||
                  card.canvasDemo ||
                  card.bridgeDemo ||
                  card.slimeDemo ||
                  card.localAudioUrl ||
                  (card.swatches && card.swatches.length > 0)) && (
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

                {steal && (
                  <div className="rounded-lg lens-accent-box border px-3 py-2 text-xs text-[var(--fg)]">
                    <span className="font-semibold text-[var(--primary)]">{t.stealLabel}: </span>
                    <span>{steal}</span>
                  </div>
                )}

                {/* Inline Note */}
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => onUpdateNote(card.id, e.target.value)}
                  placeholder={t.sparks.notePh}
                  className="w-full rounded-lg border lens-inset px-3 py-2 text-xs text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--primary)]"
                />

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onToggleSave(card.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-[var(--muted)] hover:text-[var(--error)] border border-transparent hover:border-[var(--border)] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.sparks.remove}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onResumeCard(card.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] hover:opacity-95 cursor-pointer"
                  >
                    <span>{t.sparks.resume}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
