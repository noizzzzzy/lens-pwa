import type { Lang, LensCard, PublicSourceKind } from '../types/lens';

const CJK_RE = /[\u3400-\u9FFF\uF900-\uFAFF]/g;
const EN_STOPWORD_RE = /\b(the|of|and|in|to|for|that|with|this|from|between|which|are|is|an|as)\b/gi;
const NON_EN_LATIN_RE =
  /\b(el|la|los|las|del|una|para|con|por|como|sobre|entre|sus|este|esta|dos|das|pelos|pela|uma|não|yang|dan|dari|untuk|dengan|dalam|pada|sebagai|keputusan|strategi|der|die|das|und|mit|für|von|les|des|une|dans|pour|avec|sur)\b/gi;

export const TOC_TITLE_RE =
  /(^|[\s/·\-:：(（])(目[录錄]|卷目|[總总]目|Table of Contents|Contents|Index of|List of|Catalog(ue)?)\b/i;
const TOC_LINE_RE =
  /^(卷[一二三四五六七八九十百\d]+|第[一二三四五六七八九十百\d]+[卷回章节篇部]|[（(][一二三四五六七八九十\d]+[）)]|Chapter\s+[IVX\d]+|Book\s+[IVX\d]+|Part\s+[IVX\d]+|Section\s+\d+|目[录錄]|Contents|[\d一二三四五六七八九十]+[\.、]\s*\S{1,24})$/i;
const METADATA_LINE_RE =
  /^(Author|Authors|Themes|Subjects|Topics|Publisher\s*\/\s*Creator|Public-domain edition|Source|Journal|Venue|Publication|First published|Creator\s*\/\s*Publisher|Date)\s*:/i;

function detectLangHint(text: string): Lang {
  const compact = text.replace(/\s+/g, '');
  if (!compact) return 'en';
  const matches = compact.match(CJK_RE);
  const cjkCount = matches ? matches.length : 0;
  return cjkCount >= 4 || cjkCount / compact.length >= 0.15 ? 'zh' : 'en';
}

/**
 * Checks whether a URL is a valid HTTP(S) endpoint.
 */
export function isValidHttpUrl(url?: string): url is string {
  if (!url) return false;
  return /^https?:\/\/[^\s/$.?#].\S*$/i.test(url.trim());
}

/**
 * Detects fragments that end abruptly with an ellipsis or truncation marker.
 */
export function isTruncatedFragment(text: string): boolean {
  const clean = text.trim();
  if (!clean) return false;
  return /(\[\.{2,}\]|\(\s*truncated\s*\)|\.{3}|…|……)\s*$/i.test(clean);
}

/**
 * Preserves intact prose up to 650 chars, or trims cleanly at a sentence boundary without mid-sentence ellipsis.
 */
export function trimToSentenceBoundary(text: string, maxChars = 520): string {
  const clean = text.trim();
  if (!clean) return '';
  if (clean.length <= Math.max(maxChars, 650)) return clean;

  const head = clean.slice(0, maxChars);
  const minCut = Math.floor(maxChars * 0.45);
  const endRe = /[.!?。！？;；](?=\s|$|["'”’）\)])/g;
  let lastGood = -1;
  let m: RegExpExecArray | null;
  while ((m = endRe.exec(head)) !== null) {
    if (m.index >= minCut) {
      lastGood = m.index + 1;
    }
  }
  if (lastGood > 0) {
    return clean.slice(0, lastGood).trim();
  }

  const tail = clean.slice(maxChars, maxChars + 180);
  const nextEnd = tail.search(/[.!?。！？;；](?=\s|$|["'”’）\)])/);
  if (nextEnd >= 0) {
    return clean.slice(0, maxChars + nextEnd + 1).trim();
  }

  const lastSpace = head.lastIndexOf(' ');
  return (lastSpace > minCut ? head.slice(0, lastSpace) : head).trim();
}

/**
 * Ensures text is genuinely Chinese or readable English so untranslated third-language snippets are rejected.
 */
export function isReadableZhOrEn(text: string): boolean {
  const clean = text.trim();
  if (!clean) return false;
  if (detectLangHint(clean) === 'zh') return true;

  const sample = clean.slice(0, 380);
  const enMatches = sample.match(EN_STOPWORD_RE) ?? [];
  const otherMatches = sample.match(NON_EN_LATIN_RE) ?? [];
  if (otherMatches.length >= 2 && otherMatches.length >= enMatches.length) {
    return false;
  }
  return enMatches.length >= 2;
}

/**
 * Detects directory/table-of-contents pages or metadata-only catalog stubs with no real reading content.
 */
export function isTocOrCatalogText(title: string, text: string): boolean {
  const cleanTitle = title.trim();
  const cleanText = text.trim();
  if (!cleanText) return true;
  if (TOC_TITLE_RE.test(cleanTitle)) return true;

  const lines = cleanText
    .split(/\r?\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const proseAfterMetadata = lines
    .filter((l) => !METADATA_LINE_RE.test(l) && !/^Public-domain edition\b/i.test(l))
    .join(' ')
    .trim();
  if (proseAfterMetadata.length < 80) return true;

  const tocLineCount = lines.filter((l) => TOC_LINE_RE.test(l)).length;
  if (tocLineCount >= 4) return true;

  if (lines.length >= 5) {
    const shortUnpunctuated = lines.filter(
      (l) => l.length < 34 && !/[。！？.!?]$/.test(l)
    ).length;
    if (shortUnpunctuated / lines.length >= 0.6) return true;
  }

  return false;
}

/**
 * Identifies academic abstract-only sources whose full paper lives on an external publisher page.
 */
export function isAbstractOnlySource(sourceKind?: PublicSourceKind): boolean {
  return sourceKind === 'doaj' || sourceKind === 'crossref' || sourceKind === 'openalex';
}

/**
 * Checks whether a live public card has a valid source URL, non-truncated body/fullText, and real non-catalog prose.
 */
export function isCompleteLiveCard(card: LensCard): boolean {
  if (!card.isLivePublic) return true;
  if (!isValidHttpUrl(card.sourceUrl)) return false;
  if (!card.meta?.trim()) return false;

  const fullBody = (card.fullText_en || card.fullText_zh || '').trim();
  const bodyPrimary = (card.body_zh || '').trim();
  const bodyAlt = (card.body_en || '').trim();
  const minLen = card.sourceKind === 'artic' ? 60 : 120;
  const maxBodyLen = Math.max(bodyPrimary.length, bodyAlt.length, fullBody.length);
  if (maxBodyLen < minLen) return false;

  if (card.sourceKind !== 'artic') {
    const checkZh = bodyPrimary ? isTocOrCatalogText(card.title_zh, bodyPrimary) : false;
    const checkEn = bodyAlt ? isTocOrCatalogText(card.title_en, bodyAlt) : false;
    if (checkZh || (checkEn && !fullBody)) return false;
  }

  const hasValidFull = fullBody.length >= 200 && !isTruncatedFragment(fullBody);
  if (!hasValidFull && (isTruncatedFragment(bodyPrimary) || isTruncatedFragment(bodyAlt))) {
    return false;
  }
  return true;
}
