import type {
  CardViewStats,
  ClusterId,
  DomainId,
  LensCard,
  PaceTier,
  PersistedVault,
  RegionMode,
  UserPreferences
} from '../types/lens';

const DB_NAME = 'lens_vault_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv';
const VAULT_KEY = 'vault_v1';
const LS_FALLBACK_KEY = 'lens_vault_v1';

const VALID_CLUSTERS = new Set<ClusterId>([
  'noise',
  'gravity',
  'tension',
  'resilience',
  'emergence',
  'perception'
]);
const VALID_PACES = new Set<PaceTier>(['easy', 'stretch', 'deep']);
const VALID_DOMAINS = new Set<DomainId>([
  'bio',
  'audio',
  'visual',
  'arch',
  'film',
  'eng',
  'cognition',
  'music',
  'physics',
  'philosophy',
  'lit',
  'math',
  'history',
  'custom'
]);

const DEFAULT_PREFERENCES: UserPreferences = {
  blockedTerms: [],
  domainPenalty: {},
  domainBoost: {},
  sourcePenalty: {}
};

export const DEFAULT_VAULT: PersistedVault = {
  lang: 'zh',
  theme: 'dark',
  regionMode: 'cn',
  pace: 0.45,
  exploredIds: ['crayfish', 'dither'],
  savedSparks: ['crayfish', 'dither'],
  bookmarkedIds: [],
  readingProgress: {},
  dismissedIds: [],
  cardViews: {},
  preferences: DEFAULT_PREFERENCES,
  sparkNotes: {
    crayfish: {
      zh: '微小随机波动能把弱信号托过阈值',
      en: 'Micro-noise lifts faint signals over thresholds'
    },
    dither: {
      zh: '做界面或声音时留 1% 自然微差，不死板',
      en: 'Keep 1% organic grain instead of sterile perfection'
    }
  },
  customCards: []
};

function cloneDefaultVault(): PersistedVault {
  return {
    lang: DEFAULT_VAULT.lang,
    theme: DEFAULT_VAULT.theme,
    regionMode: DEFAULT_VAULT.regionMode,
    pace: DEFAULT_VAULT.pace,
    exploredIds: [...DEFAULT_VAULT.exploredIds],
    savedSparks: [...DEFAULT_VAULT.savedSparks],
    bookmarkedIds: [],
    readingProgress: {},
    dismissedIds: [],
    cardViews: {},
    preferences: {
      blockedTerms: [],
      domainPenalty: {},
      domainBoost: {},
      sourcePenalty: {}
    },
    sparkNotes: {
      crayfish: { ...DEFAULT_VAULT.sparkNotes.crayfish },
      dither: { ...DEFAULT_VAULT.sparkNotes.dither }
    },
    customCards: []
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isValidCardLink(value: unknown): boolean {
  if (!isPlainRecord(value)) return false;
  return (
    typeof value.targetId === 'string' &&
    typeof value.why_zh === 'string' &&
    typeof value.why_en === 'string'
  );
}

function isValidLensCard(value: unknown): value is LensCard {
  if (!isPlainRecord(value)) return false;
  if (typeof value.id !== 'string' || !value.id) return false;
  if (typeof value.cluster !== 'string' || !VALID_CLUSTERS.has(value.cluster as ClusterId)) {
    return false;
  }
  if (value.role !== 'origin' && value.role !== 'cross' && value.role !== 'counter') {
    return false;
  }
  if (typeof value.inFeed !== 'boolean') return false;
  if (typeof value.paceTier !== 'string' || !VALID_PACES.has(value.paceTier as PaceTier)) {
    return false;
  }
  if (typeof value.domain !== 'string' || !VALID_DOMAINS.has(value.domain as DomainId)) {
    return false;
  }
  const requiredStrings = [
    'meta',
    'title_zh',
    'title_en',
    'body_zh',
    'body_en'
  ];
  for (const key of requiredStrings) {
    if (typeof value[key] !== 'string') return false;
  }
  const optionalStrings = ['steal_zh', 'steal_en', 'fullText_zh', 'fullText_en', 'sourceKind', 'sourceRef'];
  for (const key of optionalStrings) {
    if (value[key] !== undefined && typeof value[key] !== 'string') return false;
  }
  if (!isPlainRecord(value.links)) return false;
  if (!isValidCardLink(value.links.origin)) return false;
  if (!Array.isArray(value.links.cross) || !value.links.cross.every(isValidCardLink)) {
    return false;
  }
  if (!isValidCardLink(value.links.counter)) return false;
  return true;
}

function sanitizeNumberMap<K extends string>(raw: unknown): Partial<Record<K, number>> {
  if (!isPlainRecord(raw)) return {};
  const out: Partial<Record<K, number>> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === 'number' && Number.isFinite(v)) {
      out[k as K] = v;
    }
  }
  return out;
}

function validateVaultObject(data: unknown): PersistedVault | null {
  if (!isPlainRecord(data)) return null;
  if (data.lang !== 'zh' && data.lang !== 'en') return null;
  if (data.theme !== 'light' && data.theme !== 'dark') return null;
  if (typeof data.pace !== 'number' || !Number.isFinite(data.pace)) return null;
  if (!isStringArray(data.exploredIds)) return null;
  if (!isStringArray(data.savedSparks)) return null;
  if (!isPlainRecord(data.sparkNotes)) return null;

  const cleanNotes: PersistedVault['sparkNotes'] = {};
  for (const [id, note] of Object.entries(data.sparkNotes)) {
    if (!isPlainRecord(note) || typeof note.zh !== 'string' || typeof note.en !== 'string') {
      return null;
    }
    cleanNotes[id] = { zh: note.zh, en: note.en };
  }

  if (!Array.isArray(data.customCards) || !data.customCards.every(isValidLensCard)) {
    return null;
  }

  const bookmarkedIds = isStringArray(data.bookmarkedIds) ? [...data.bookmarkedIds] : [];
  const dismissedIds = isStringArray(data.dismissedIds) ? [...data.dismissedIds] : [];
  const rawProgress = isPlainRecord(data.readingProgress) ? data.readingProgress : {};
  const readingProgress: Record<string, number> = {};
  for (const [id, val] of Object.entries(rawProgress)) {
    if (typeof val === 'number' && Number.isFinite(val)) {
      readingProgress[id] = Math.min(1, Math.max(0, val));
    }
  }

  const rawPref = isPlainRecord(data.preferences) ? data.preferences : {};
  const rawViews = isPlainRecord(data.cardViews) ? data.cardViews : {};
  const cardViews: Record<string, CardViewStats> = {};
  for (const [id, entry] of Object.entries(rawViews)) {
    if (!isPlainRecord(entry)) continue;
    const views =
      typeof entry.views === 'number' && Number.isFinite(entry.views) && entry.views >= 0
        ? entry.views
        : 0;
    const seenInGrid =
      typeof entry.seenInGrid === 'number' && Number.isFinite(entry.seenInGrid) && entry.seenInGrid >= 0
        ? entry.seenInGrid
        : 0;
    const lastSeenAt =
      typeof entry.lastSeenAt === 'number' && Number.isFinite(entry.lastSeenAt) && entry.lastSeenAt >= 0
        ? entry.lastSeenAt
        : 0;
    cardViews[id] = { views, seenInGrid, lastSeenAt };
  }

  const preferences: UserPreferences = {
    blockedTerms: isStringArray(rawPref.blockedTerms) ? [...rawPref.blockedTerms] : [],
    domainPenalty: sanitizeNumberMap<DomainId>(rawPref.domainPenalty),
    domainBoost: sanitizeNumberMap<DomainId>(rawPref.domainBoost),
    sourcePenalty: sanitizeNumberMap<string>(rawPref.sourcePenalty) as Record<string, number>
  };

  const regionMode: RegionMode =
    data.regionMode === 'cn' || data.regionMode === 'global'
      ? data.regionMode
      : data.lang === 'zh'
        ? 'cn'
        : 'global';

  return {
    lang: data.lang,
    theme: data.theme,
    regionMode,
    pace: Math.min(1, Math.max(0, data.pace)),
    exploredIds: [...data.exploredIds],
    savedSparks: [...data.savedSparks],
    bookmarkedIds,
    readingProgress,
    dismissedIds,
    cardViews,
    preferences,
    sparkNotes: cleanNotes,
    customCards: data.customCards
  };
}

function openDatabase(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbGet(key: string): Promise<unknown> {
  const db = await openDatabase();
  if (!db) return undefined;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(undefined);
      tx.oncomplete = () => db.close();
      tx.onerror = () => db.close();
      tx.onabort = () => db.close();
    } catch {
      db.close();
      resolve(undefined);
    }
  });
}

async function idbSet(key: string, value: unknown): Promise<boolean> {
  const db = await openDatabase();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(value, key);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
      tx.onabort = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

async function idbDelete(key: string): Promise<void> {
  const db = await openDatabase();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
      tx.onabort = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

function readLocalFallback(): PersistedVault | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    return raw ? parseVaultJson(raw) : null;
  } catch {
    return null;
  }
}

function writeLocalFallback(vault: PersistedVault): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(vault));
    }
  } catch {
    // Ignore quota or privacy-mode storage blocks.
  }
}

/**
 * Parses and validates an exported JSON string into a PersistedVault.
 */
export function parseVaultJson(raw: string): PersistedVault | null {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return validateVaultObject(parsed);
  } catch {
    return null;
  }
}

/**
 * Serializes the vault to formatted JSON for user backup/export.
 */
export function exportVaultJson(vault: PersistedVault): string {
  return JSON.stringify(vault, null, 2);
}

/**
 * Loads the persisted vault from IndexedDB, falling back to localStorage or defaults.
 */
export async function loadVault(): Promise<PersistedVault> {
  const stored = await idbGet(VAULT_KEY);
  const validIdb = validateVaultObject(stored);
  if (validIdb) {
    return validIdb;
  }

  const validLocal = readLocalFallback();
  if (validLocal) {
    return validLocal;
  }

  return cloneDefaultVault();
}

/**
 * Saves the vault to IndexedDB with localStorage fallback if IndexedDB is blocked.
 */
export async function saveVault(vault: PersistedVault): Promise<void> {
  const ok = await idbSet(VAULT_KEY, vault);
  if (!ok) {
    writeLocalFallback(vault);
  }
}

/**
 * Clears persisted vault data from both IndexedDB and localStorage.
 */
export async function clearVault(): Promise<void> {
  await idbDelete(VAULT_KEY);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(LS_FALLBACK_KEY);
    }
  } catch {
    // Ignore blocked localStorage.
  }
}
