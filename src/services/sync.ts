import type { CardViewStats, DomainId, LensCard, PersistedVault, SparkNote, UserPreferences } from '../types/lens';
import { exportVaultJson, parseVaultJson } from './storage';

const WEBDAV_CFG_KEY = 'lens_webdav_cfg_v1';
const LAST_BACKUP_AT_KEY = 'lens_last_backup_at_v1';
const HANDLE_DB_NAME = 'lens_sync_handles_db';
const HANDLE_STORE = 'handles';
const BACKUP_HANDLE_KEY = 'auto_backup_file_v1';

export interface WebDavConfig {
  url: string;
  username: string;
  password: string;
  autoSync: boolean;
}

export interface SyncResult {
  ok: boolean;
  error?: string;
  corsBlocked?: boolean;
  merged?: PersistedVault;
}

interface BackupFilePickerWindow {
  showSaveFilePicker?: (options?: {
    suggestedName?: string;
    types?: Array<{ description?: string; accept: Record<string, string[]> }>;
  }) => Promise<FileSystemFileHandle>;
}

interface WritableHandleLike extends FileSystemFileHandle {
  queryPermission?: (desc?: { mode?: 'read' | 'readwrite' }) => Promise<'granted' | 'denied' | 'prompt'>;
  requestPermission?: (desc?: { mode?: 'read' | 'readwrite' }) => Promise<'granted' | 'denied' | 'prompt'>;
}

export function loadWebDavConfig(): WebDavConfig {
  try {
    const raw = localStorage.getItem(WEBDAV_CFG_KEY);
    if (!raw) return { url: '', username: '', password: '', autoSync: false };
    const parsed = JSON.parse(raw) as Partial<WebDavConfig>;
    return {
      url: typeof parsed.url === 'string' ? parsed.url : '',
      username: typeof parsed.username === 'string' ? parsed.username : '',
      password: typeof parsed.password === 'string' ? parsed.password : '',
      autoSync: Boolean(parsed.autoSync)
    };
  } catch {
    return { url: '', username: '', password: '', autoSync: false };
  }
}

export function saveWebDavConfig(cfg: WebDavConfig): void {
  try {
    localStorage.setItem(WEBDAV_CFG_KEY, JSON.stringify(cfg));
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

export function clearWebDavConfig(): void {
  try {
    localStorage.removeItem(WEBDAV_CFG_KEY);
  } catch {
    // Ignore storage errors.
  }
}

export function getLastBackupAt(): number | null {
  try {
    const raw = localStorage.getItem(LAST_BACKUP_AT_KEY);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

export function setLastBackupAt(ts: number): void {
  try {
    localStorage.setItem(LAST_BACKUP_AT_KEY, String(ts));
  } catch {
    // Ignore storage errors.
  }
}

function encodeBasicAuth(username: string, password: string): string {
  const bytes = new TextEncoder().encode(`${username}:${password}`);
  let bin = '';
  for (const b of bytes) {
    bin += String.fromCharCode(b);
  }
  return `Basic ${btoa(bin)}`;
}

function normalizeWebDavTargetUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.endsWith('/')) return `${trimmed}lens-vault-backup.json`;
  if (!/\.json(\?.*)?$/i.test(trimmed)) return `${trimmed}/lens-vault-backup.json`;
  return trimmed;
}

/**
 * Merges a remote vault snapshot with the local vault cleanly without dropping notes, progress, or cards.
 */
export function mergeVaults(local: PersistedVault, remote: PersistedVault): PersistedVault {
  const dismissedSet = new Set([...local.dismissedIds, ...remote.dismissedIds]);
  const savedSet = new Set([...local.savedSparks, ...remote.savedSparks]);
  const bookmarkedSet = new Set([...local.bookmarkedIds, ...remote.bookmarkedIds]);

  // Keep user-saved or bookmarked cards even if previously dismissed on another device
  for (const id of savedSet) dismissedSet.delete(id);
  for (const id of bookmarkedSet) dismissedSet.delete(id);

  const exploredIds = Array.from(new Set([...local.exploredIds, ...remote.exploredIds]));
  const savedSparks = Array.from(savedSet);
  const bookmarkedIds = Array.from(bookmarkedSet);
  const dismissedIds = Array.from(dismissedSet);

  const readingProgress: Record<string, number> = { ...remote.readingProgress };
  for (const [id, val] of Object.entries(local.readingProgress)) {
    readingProgress[id] = Math.max(val, readingProgress[id] ?? 0);
  }

  const cardViews: Record<string, CardViewStats> = { ...remote.cardViews };
  for (const [id, stat] of Object.entries(local.cardViews)) {
    const r = cardViews[id];
    if (!r) {
      cardViews[id] = { ...stat };
    } else {
      cardViews[id] = {
        views: Math.max(stat.views, r.views),
        seenInGrid: Math.max(stat.seenInGrid, r.seenInGrid),
        lastSeenAt: Math.max(stat.lastSeenAt, r.lastSeenAt)
      };
    }
  }

  const customById = new Map<string, LensCard>();
  for (const c of remote.customCards) customById.set(c.id, c);
  for (const c of local.customCards) customById.set(c.id, c);

  const sparkNotes: Record<string, SparkNote> = {};
  const allNoteIds = new Set([...Object.keys(remote.sparkNotes), ...Object.keys(local.sparkNotes)]);
  for (const id of allNoteIds) {
    const ln = local.sparkNotes[id];
    const rn = remote.sparkNotes[id];
    sparkNotes[id] = {
      zh: ln?.zh?.trim() ? ln.zh : (rn?.zh ?? ''),
      en: ln?.en?.trim() ? ln.en : (rn?.en ?? '')
    };
  }

  const mergeNumberRecord = <K extends string>(
    a: Partial<Record<K, number>>,
    b: Partial<Record<K, number>>
  ): Partial<Record<K, number>> => {
    const out: Partial<Record<K, number>> = { ...b };
    for (const [k, v] of Object.entries(a) as Array<[K, number | undefined]>) {
      if (typeof v === 'number') {
        out[k] = Math.max(v, out[k] ?? 0);
      }
    }
    return out;
  };

  const preferences: UserPreferences = {
    blockedTerms: Array.from(new Set([...local.preferences.blockedTerms, ...remote.preferences.blockedTerms])),
    domainPenalty: mergeNumberRecord<DomainId>(local.preferences.domainPenalty, remote.preferences.domainPenalty),
    domainBoost: mergeNumberRecord<DomainId>(local.preferences.domainBoost, remote.preferences.domainBoost),
    sourcePenalty: mergeNumberRecord<string>(local.preferences.sourcePenalty, remote.preferences.sourcePenalty) as Record<
      string,
      number
    >
  };

  return {
    lang: local.lang,
    theme: local.theme,
    regionMode: local.regionMode,
    pace: local.pace,
    exploredIds,
    savedSparks,
    bookmarkedIds,
    readingProgress,
    dismissedIds,
    cardViews,
    preferences,
    sparkNotes,
    customCards: Array.from(customById.values())
  };
}

/**
 * Uploads the vault JSON snapshot to a standard WebDAV server via HTTP PUT.
 */
export async function pushVaultToWebDav(cfg: WebDavConfig, vault: PersistedVault): Promise<SyncResult> {
  const endpoint = normalizeWebDavTargetUrl(cfg.url);
  if (!endpoint) {
    return { ok: false, error: 'Missing WebDAV URL' };
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json;charset=utf-8'
  };
  if (cfg.username || cfg.password) {
    headers.Authorization = encodeBasicAuth(cfg.username, cfg.password);
  }

  try {
    const res = await fetch(endpoint, {
      method: 'PUT',
      headers,
      body: exportVaultJson(vault)
    });
    if (!res.ok) {
      return { ok: false, error: `HTTP ${res.status}` };
    }
    setLastBackupAt(Date.now());
    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Network error';
    return {
      ok: false,
      error: msg,
      corsBlocked: true
    };
  }
}

/**
 * Downloads a remote WebDAV vault snapshot via HTTP GET and merges it with the local vault.
 */
export async function pullVaultFromWebDav(cfg: WebDavConfig, localVault: PersistedVault): Promise<SyncResult> {
  const endpoint = normalizeWebDavTargetUrl(cfg.url);
  if (!endpoint) {
    return { ok: false, error: 'Missing WebDAV URL' };
  }

  const headers: Record<string, string> = {};
  if (cfg.username || cfg.password) {
    headers.Authorization = encodeBasicAuth(cfg.username, cfg.password);
  }

  try {
    const res = await fetch(endpoint, { method: 'GET', headers });
    if (!res.ok) {
      return { ok: false, error: `HTTP ${res.status}` };
    }
    const raw = await res.text();
    const parsed = parseVaultJson(raw);
    if (!parsed) {
      return { ok: false, error: 'Invalid backup JSON on WebDAV server' };
    }
    setLastBackupAt(Date.now());
    return { ok: true, merged: mergeVaults(localVault, parsed) };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Network error';
    return {
      ok: false,
      error: msg,
      corsBlocked: true
    };
  }
}

function openHandleDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(HANDLE_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(HANDLE_STORE)) {
          db.createObjectStore(HANDLE_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readStoredHandle(): Promise<WritableHandleLike | null> {
  const db = await openHandleDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(HANDLE_STORE, 'readonly');
      const req = tx.objectStore(HANDLE_STORE).get(BACKUP_HANDLE_KEY);
      req.onsuccess = () => resolve((req.result as WritableHandleLike) ?? null);
      req.onerror = () => resolve(null);
      tx.oncomplete = () => db.close();
      tx.onerror = () => db.close();
    } catch {
      db.close();
      resolve(null);
    }
  });
}

async function writeStoredHandle(handle: WritableHandleLike | null): Promise<void> {
  const db = await openHandleDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(HANDLE_STORE, 'readwrite');
      const store = tx.objectStore(HANDLE_STORE);
      if (handle) store.put(handle, BACKUP_HANDLE_KEY);
      else store.delete(BACKUP_HANDLE_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export function supportsLocalFileBackup(): boolean {
  return typeof window !== 'undefined' && typeof (window as BackupFilePickerWindow).showSaveFilePicker === 'function';
}

export async function getBoundBackupFileName(): Promise<string | null> {
  const handle = await readStoredHandle();
  return handle?.name ?? null;
}

export async function unbindAutoBackupFile(): Promise<void> {
  await writeStoredHandle(null);
}

/**
 * Lets the user bind a local .json file (such as inside an iCloud/OneDrive/Nutstore sync folder) for auto-backups.
 */
export async function pickAutoBackupFile(vault: PersistedVault): Promise<{ name: string } | null> {
  const picker = (window as BackupFilePickerWindow).showSaveFilePicker;
  if (!picker) return null;
  const handle = (await picker({
    suggestedName: 'lens-vault-backup.json',
    types: [{ description: 'JSON Backup', accept: { 'application/json': ['.json'] } }]
  })) as WritableHandleLike;
  await writeStoredHandle(handle);
  const writable = await handle.createWritable();
  await writable.write(exportVaultJson(vault));
  await writable.close();
  setLastBackupAt(Date.now());
  return { name: handle.name };
}

/**
 * Writes the vault to the bound local backup file when write permission is still active.
 */
export async function writeToBoundBackupFile(
  vault: PersistedVault,
  requestIfPrompt = false
): Promise<boolean> {
  try {
    const handle = await readStoredHandle();
    if (!handle) return false;
    let perm = handle.queryPermission ? await handle.queryPermission({ mode: 'readwrite' }) : 'granted';
    if (perm === 'prompt' && requestIfPrompt && handle.requestPermission) {
      perm = await handle.requestPermission({ mode: 'readwrite' });
    }
    if (perm !== 'granted') return false;
    const writable = await handle.createWritable();
    await writable.write(exportVaultJson(vault));
    await writable.close();
    setLastBackupAt(Date.now());
    return true;
  } catch {
    return false;
  }
}
