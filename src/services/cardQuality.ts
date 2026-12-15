import type { Lang, LensCard, PublicSourceKind } from '../types/lens';

const CJK_RE = /[\u3400-\u9FFF\uF900-\uFAFF]/g;
const EN_STOPWORD_RE = /\b(the|of|and|in|to|for|that|with|this|from|between|which|are|is|an|as)\b/gi;
const NON_EN_LATIN_RE =
  /\b(el|la|los|las|del|una|para|con|por|como|sobre|entre|sus|este|esta|dos|das|pelos|pela|uma|não|yang|dan|dari|untuk|dengan|dalam|pada|sebagai|keputusan|strategi|der|die|das|und|mit|für|von|les|des|une|dans|pour|avec|sur)\b/gi;

export const TOC_TITLE_RE =
  /(^|[\s/·\-:：(（])(目[录錄]|卷目|[總总]目|Table of Contents|Contents|Index of|List of|Catalog(ue)?)\b/i;
const TOC_LINE_RE =
  /^(卷[一二三四五六七八九十百\d]+|第[一二三四五六七八九十百\d]+[卷回章节篇部]|[（(][一二三四五六七八九十百\d]+[）)]|Chapter\s+[IVX\d]+|Book\s+[IVX\d]+|Part\s+[IVX\d]+|Section\s+\d+|目[录錄]|Contents|[\d一二三四五六七八九十]+[\.、]\s*\S{1,24})$/i;
const METADATA_LINE_RE =
  /^(Author|Authors|Themes|Subjects|Topics|Publisher\s*\/\s*Creator|Public-domain edition|Source|Journal|Venue|Publication|First published|Creator\s*\/\s*Publisher|Date)\s*:/i;

const ACADEMIC_BOILERPLATE_RE =
  /^(abstract|background|objective|purpose|introduction|summary|motivation)\s*[:：]\s*/i;
const PAPER_LEADIN_RE =
  /^(in this (paper|study|article|work|research),?\s*(we|the authors?)\s+(propose|present|investigate|examine|explore|analyze|study|introduce)\s+|this (paper|study|article)\s+(investigates|examines|presents|explores|analyzes|introduces)\s+)/i;

function detectLangHint(text: string): Lang {
  const compact = text.replace(/\s+/g, '');
  if (!compact) return 'en';
  const matches = compact.match(CJK_RE);
  const cjkCount = matches ? matches.length : 0;
  return cjkCount >= 4 || cjkCount / compact.length >= 0.15 ? 'zh' : 'en';
}

export function cleanAcademicProse(raw: string): string {
  return raw
    .replace(/\[\d+(?:\s*[-–,]\s*\d+)*\]/g, '')
    .replace(/\((?:Fig\.|Figure|Table|Eq\.|Section)\s*\d+[a-z]?\)/gi, '')
    .replace(ACADEMIC_BOILERPLATE_RE, '')
    .replace(PAPER_LEADIN_RE, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isValidHttpUrl(url?: string): url is string {
  if (!url) return false;
  return /^https?:\/\/[^\s/$.?#].\S*$/i.test(url.trim());
}

export function isTruncatedFragment(text: string): boolean {
  const clean = text.trim();
  if (!clean) return false;
  return /(\[\.{2,}\]|\(\s*truncated\s*\)|\.{3}|…|……)\s*$/i.test(clean);
}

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
  if (proseAfterMetadata.length < 95) return true;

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

export function isAbstractOnlySource(sourceKind?: PublicSourceKind): boolean {
  return sourceKind === 'doaj' || sourceKind === 'crossref' || sourceKind === 'openalex';
}

export function isMuseumSource(sourceKind?: PublicSourceKind): boolean {
  return sourceKind === 'artic' || sourceKind === 'cleveland' || sourceKind === 'met';
}

export function isCompleteLiveCard(card: LensCard): boolean {
  if (!card.isLivePublic) return true;
  if (!isValidHttpUrl(card.sourceUrl)) return false;
  if (!card.meta?.trim()) return false;

  const fullBody = (card.fullText_en || card.fullText_zh || '').trim();
  const bodyPrimary = (card.body_zh || '').trim();
  const bodyAlt = (card.body_en || '').trim();
  const minLen = isMuseumSource(card.sourceKind) ? 65 : 130;
  const maxBodyLen = Math.max(bodyPrimary.length, bodyAlt.length, fullBody.length);
  if (maxBodyLen < minLen) return false;

  if (!isMuseumSource(card.sourceKind)) {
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
