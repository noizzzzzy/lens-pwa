import type { Lang, LensCard } from '../types/lens';

const TRANSLATE_TIMEOUT_MS = 8000;
const MAX_CHUNK_CHARS = 450;
const CJK_RE = /[\u3400-\u9FFF\uF900-\uFAFF]/g;

const translationCache = new Map<string, string>();

/**
 * Detects whether a text is primarily Chinese or English/Latin.
 */
export function detectTextLang(text: string): Lang {
  const compact = text.replace(/\s+/g, '');
  if (!compact) return 'en';
  const matches = compact.match(CJK_RE);
  const cjkCount = matches ? matches.length : 0;
  if (cjkCount >= 4 || cjkCount / compact.length >= 0.15) {
    return 'zh';
  }
  return 'en';
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function splitTextIntoChunks(text: string, maxLen = MAX_CHUNK_CHARS): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (trimmed.length <= maxLen) return [trimmed];

  const paragraphs = trimmed.split(/\n+/);
  const chunks: string[] = [];

  for (const para of paragraphs) {
    const cleanPara = para.trim();
    if (!cleanPara) continue;
    if (cleanPara.length <= maxLen) {
      chunks.push(cleanPara);
      continue;
    }

    const sentences = cleanPara.split(/(?<=[.!?。！？;；])\s*/);
    let current = '';

    for (const sentence of sentences) {
      const part = sentence.trim();
      if (!part) continue;

      if (part.length > maxLen) {
        if (current) {
          chunks.push(current);
          current = '';
        }
        for (let i = 0; i < part.length; i += maxLen) {
          chunks.push(part.slice(i, i + maxLen));
        }
        continue;
      }

      const candidate = current ? `${current} ${part}` : part;
      if (candidate.length > maxLen) {
        if (current) chunks.push(current);
        current = part;
      } else {
        current = candidate;
      }
    }

    if (current) {
      chunks.push(current);
    }
  }

  return chunks;
}

async function fetchJsonWithTimeout<T>(url: string): Promise<T | null> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), TRANSLATE_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    globalThis.clearTimeout(timer);
  }
}

interface MyMemoryResponse {
  responseStatus?: number;
  responseData?: {
    translatedText?: string;
  };
}

async function translateViaMyMemory(chunk: string, from: Lang, to: Lang): Promise<string | null> {
  const srcCode = from === 'zh' ? 'zh-CN' : 'en';
  const dstCode = to === 'zh' ? 'zh-CN' : 'en';
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    chunk
  )}&langpair=${encodeURIComponent(`${srcCode}|${dstCode}`)}`;

  const payload = await fetchJsonWithTimeout<MyMemoryResponse>(url);
  if (!payload || payload.responseStatus !== 200) return null;
  const raw = payload.responseData?.translatedText?.trim();
  if (!raw) return null;
  if (/^(MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID LANGUAGE PAIR)/i.test(raw)) {
    return null;
  }
  return decodeHtmlEntities(raw);
}

async function translateViaGoogleGtx(chunk: string, from: Lang, to: Lang): Promise<string | null> {
  const sl = from === 'zh' ? 'zh-CN' : 'en';
  const tl = to === 'zh' ? 'zh-CN' : 'en';
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${encodeURIComponent(
    chunk
  )}`;

  const payload = await fetchJsonWithTimeout<unknown[]>(url);
  if (!Array.isArray(payload) || !Array.isArray(payload[0])) return null;

  const pieces: string[] = [];
  for (const seg of payload[0]) {
    if (Array.isArray(seg) && typeof seg[0] === 'string') {
      pieces.push(seg[0]);
    }
  }
  const joined = pieces.join('').trim();
  return joined || null;
}

async function translateChunk(chunk: string, from: Lang, to: Lang): Promise<string | null> {
  const primary = await translateViaMyMemory(chunk, from, to);
  if (primary) return primary;
  return translateViaGoogleGtx(chunk, from, to);
}

/**
 * Translates text cleanly between zh and en with caching, chunking, and CORS-safe fallbacks.
 */
export async function translateText(text: string, from: Lang, to: Lang): Promise<string | null> {
  const clean = text.trim();
  if (!clean) return '';
  if (from === to) return clean;

  const cacheKey = `${from}->${to}::${clean}`;
  const cached = translationCache.get(cacheKey);
  if (cached) return cached;

  const chunks = splitTextIntoChunks(clean);
  if (chunks.length === 0) return '';

  const translatedChunks = await Promise.all(chunks.map((c) => translateChunk(c, from, to)));
  if (translatedChunks.some((part) => !part)) {
    return null;
  }

  const joined = (translatedChunks as string[]).join('\n').trim();
  if (joined) {
    translationCache.set(cacheKey, joined);
  }
  return joined || null;
}

/**
 * Checks whether a card lacks a distinct translation in targetLang relative to its source language.
 */
export function needsTranslation(card: LensCard, targetLang: Lang): boolean {
  const sameTitle = card.title_zh.trim() === card.title_en.trim();
  const sameBody = card.body_zh.trim() === card.body_en.trim();
  if (!sameTitle && !sameBody) return false;

  const sourceText =
    targetLang === 'zh'
      ? `${card.title_en} ${card.body_en}`
      : `${card.title_zh} ${card.body_zh}`;
  const detectedSource = detectTextLang(sourceText);
  return detectedSource !== targetLang;
}

/**
 * Translates a card's title and body into targetLang while preserving original text in the other language slot.
 */
export async function translateCardForLang(card: LensCard, targetLang: Lang): Promise<LensCard> {
  if (!needsTranslation(card, targetLang)) {
    return card;
  }

  const origTitle = targetLang === 'zh' ? card.title_en : card.title_zh;
  const origBody = targetLang === 'zh' ? card.body_en : card.body_zh;
  const srcLang = detectTextLang(`${origTitle} ${origBody}`);
  if (srcLang === targetLang) {
    return card;
  }

  const [trTitle, trBody] = await Promise.all([
    translateText(origTitle, srcLang, targetLang),
    translateText(origBody, srcLang, targetLang)
  ]);

  if (!trTitle && !trBody) {
    return card;
  }

  if (targetLang === 'zh') {
    return {
      ...card,
      title_zh: trTitle || card.title_zh,
      body_zh: trBody || card.body_zh
    };
  }

  return {
    ...card,
    title_en: trTitle || card.title_en,
    body_en: trBody || card.body_en
  };
}
