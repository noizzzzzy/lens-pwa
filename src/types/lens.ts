export type Lang = 'zh' | 'en';
export type ThemeMode = 'light' | 'dark';
export type SpaceId = 'browse' | 'map' | 'sparks';
export type ClusterId = 'noise' | 'gravity' | 'tension' | 'resilience' | 'emergence' | 'perception';
export type PaceTier = 'easy' | 'stretch' | 'deep';
export type DomainId =
  | 'bio'
  | 'audio'
  | 'visual'
  | 'arch'
  | 'film'
  | 'eng'
  | 'cognition'
  | 'music'
  | 'physics'
  | 'philosophy'
  | 'lit'
  | 'math'
  | 'history'
  | 'custom';
export type LinkKind = 'origin' | 'cross' | 'counter';
export type PublicSourceKind =
  | 'wiki'
  | 'wikisource'
  | 'doaj'
  | 'archive'
  | 'openlibrary'
  | 'crossref'
  | 'openalex'
  | 'artic'
  | 'gutendex';

export interface CardLink {
  targetId: string;
  why_zh: string;
  why_en: string;
}

export interface LensCard {
  id: string;
  cluster: ClusterId;
  role: 'origin' | 'cross' | 'counter';
  inFeed: boolean;
  paceTier: PaceTier;
  domain: DomainId;
  meta: string;
  title_zh: string;
  title_en: string;
  body_zh: string;
  body_en: string;
  steal_zh?: string;
  steal_en?: string;
  isCustom?: boolean;
  isLivePublic?: boolean;
  sourceUrl?: string;
  sourceKind?: PublicSourceKind;
  sourceRef?: string;
  fullText_zh?: string;
  fullText_en?: string;

  // Interactive demo / media fields
  diagram?: 'crayfish' | 'bird_claw' | 'hitchcock_bomb' | 'ryoanji_stone' | 'tcp_routing' | 'flying_buttress';
  audioDemo?: 'dither' | 'midi' | 'dom7';
  canvasDemo?: 'grain';
  bridgeDemo?: boolean;
  slimeDemo?: boolean;

  // User-imported or fetched museum/audio media
  imageDataUrl?: string | null;
  remoteImageUrl?: string;
  swatches?: string[];
  waveform?: number[];
  localAudioUrl?: string | null;
  durationSec?: number;

  links: {
    origin: CardLink;
    cross: CardLink[];
    counter: CardLink;
  };
}

export interface CompanionView {
  type: LinkKind;
  targetId: string;
  why_zh: string;
  why_en: string;
  crossIdx?: number;
}

export interface SparkNote {
  zh: string;
  en: string;
}

export interface UserPreferences {
  blockedTerms: string[];
  domainPenalty: Partial<Record<DomainId, number>>;
  domainBoost: Partial<Record<DomainId, number>>;
  sourcePenalty: Record<string, number>;
}

export interface CardViewStats {
  views: number;
  seenInGrid: number;
  lastSeenAt: number;
}

export interface PersistedVault {
  lang: Lang;
  theme: ThemeMode;
  pace: number;
  exploredIds: string[];
  savedSparks: string[];
  bookmarkedIds: string[];
  readingProgress: Record<string, number>;
  dismissedIds: string[];
  cardViews: Record<string, CardViewStats>;
  preferences: UserPreferences;
  sparkNotes: Record<string, SparkNote>;
  customCards: LensCard[];
}
