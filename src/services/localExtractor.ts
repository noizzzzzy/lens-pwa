import { SEED_CARDS } from '../data/seedMechanisms';
import type { ClusterId, DomainId, LensCard, PaceTier, PublicSourceKind } from '../types/lens';

interface ClusterAnchorConfig {
  originId: string;
  crossIds: [string, string];
  counterId: string;
  stealZh: string;
  stealEn: string;
}

const CLUSTER_ANCHORS: Record<ClusterId, ClusterAnchorConfig> = {
  noise: {
    originId: 'crayfish',
    crossIds: ['dither', 'film_grain'],
    counterId: 'midi_anti',
    stealZh: '保留 1% 恰当的自然微差与随机颗粒，弱信号和质感才会活起来。',
    stealEn: 'Keep 1% organic micro-variation so faint signals and textures come alive.'
  },
  gravity: {
    originId: 'bird_claw',
    crossIds: ['davinci_bridge', 'env_lock'],
    counterId: 'streak_anti',
    stealZh: '把重力或自然惯性改造成结构自锁，别靠持续意志力硬扛。',
    stealEn: 'Wire natural gravity or inertia into a passive lock instead of forcing effort.'
  },
  tension: {
    originId: 'bach_dom7',
    crossIds: ['hitchcock_bomb', 'ryoanji_stone'],
    counterId: 'spoiler_anti',
    stealZh: '先留出一个明确悬停的张力缺口，再决定何时兑现闭合。',
    stealEn: 'Hold an intentional unresolved gap before delivering closure.'
  },
  resilience: {
    originId: 'slime_mold',
    crossIds: ['tcp_routing', 'flying_buttress'],
    counterId: 'fragile_anti',
    stealZh: '用多路径冗余与外部分流承压，别押注在脆弱的单线效率上。',
    stealEn: 'Distribute stress across redundant paths rather than one fragile express line.'
  },
  emergence: {
    originId: 'wood_wide_web',
    crossIds: ['braess_paradox', 'schelling_point'],
    counterId: 'central_plan_anti',
    stealZh: '保留清晰焦点和局部反馈阀门，让秩序自下而上涌现而非死管。',
    stealEn: 'Design shared focal landmarks and local feedback rather than rigid central micromanagement.'
  },
  perception: {
    originId: 'checker_shadow',
    crossIds: ['shepard_tone', 'ship_of_theseus'],
    counterId: 'metric_tunnel_anti',
    stealZh: '人不靠绝对数值感知世界，改变周围参照语境往往胜过硬改主体本身。',
    stealEn: 'Brains read relative context rather than raw numbers—shift the backdrop to transform the center.'
  }
};

const CLUSTER_KEYWORDS: Record<ClusterId, string[]> = {
  noise: [
    'noise',
    'grain',
    'dither',
    'stochastic',
    'jitter',
    'signal',
    'static',
    'texture',
    'hiss',
    'threshold',
    'quantize',
    '噪声',
    '噪点',
    '颗粒',
    '抖动',
    '随机',
    '失真',
    '纹理',
    '杂音',
    '信号',
    '阈值'
  ],
  gravity: [
    'gravity',
    'lock',
    'passive',
    'bridge',
    'weight',
    'inertia',
    'habit',
    'friction',
    'tendon',
    'equilibrium',
    '重力',
    '自锁',
    '惯性',
    '阻力',
    '拖延',
    '借力',
    '互承',
    '顺势',
    '肌腱',
    '平衡'
  ],
  tension: [
    'tension',
    'suspense',
    'chord',
    'tritone',
    'cadence',
    'mystery',
    'gap',
    'drama',
    'cinema',
    'music',
    'composition',
    'harmony',
    '张力',
    '悬念',
    '悬留',
    '和弦',
    '留白',
    '冲突',
    '戏剧',
    '叙事',
    '构图',
    '延迟'
  ],
  resilience: [
    'resilience',
    'network',
    'route',
    'packet',
    'slime',
    'buttress',
    'redundant',
    'fault',
    'buffer',
    'architecture',
    'topology',
    '韧性',
    '网络',
    '冗余',
    '备份',
    '容错',
    '绕行',
    '剪枝',
    '分布',
    '抗震',
    '解耦'
  ],
  emergence: [
    'emergence',
    'forest',
    'fungal',
    'mycelium',
    'paradox',
    'braess',
    'schelling',
    'game theory',
    'ecology',
    'self-organizing',
    'decentralized',
    '涌现',
    '自组织',
    '生态',
    '博弈',
    '悖论',
    '菌丝',
    '焦点',
    '去中心'
  ],
  perception: [
    'illusion',
    'perception',
    'shadow',
    'octave',
    'shepard',
    'theseus',
    'identity',
    'relative',
    'contrast',
    'optic',
    '错觉',
    '感知',
    '视知觉',
    '阴影',
    '音阶',
    '哲学',
    '身份',
    '对比',
    '语境'
  ]
};

const DOMAIN_KEYWORDS: Array<{ domain: DomainId; words: string[] }> = [
  { domain: 'physics', words: ['physics', 'quantum', 'thermodynamic', 'entropy', 'resonance', 'fluid', 'gravity', 'energy', 'laser', 'wave', '物理', '量子', '热力学', '流体', '共振', '光学'] },
  { domain: 'math', words: ['math', 'theorem', 'paradox', 'probability', 'statistics', 'topology', 'geometry', 'prime', 'equation', 'calculus', '数学', '几何', '拓扑', '概率', '统计', '悖论'] },
  { domain: 'bio', words: ['biology', 'cell', 'evolution', 'forest', 'ecosystem', 'neural', 'species', 'enzyme', 'genome', 'mushroom', '生物', '细胞', '生态', '演化', '神经', '物种'] },
  { domain: 'philosophy', words: ['philosophy', 'ethics', 'epistemology', 'metaphysics', 'logic', 'stoic', 'phenomenology', '存在', '哲学', '伦理', '逻辑', '认识论', '本体'] },
  { domain: 'lit', words: ['literature', 'novel', 'poetry', 'prose', 'poem', 'fiction', 'tragedy', 'essay', 'author', '文学', '小说', '诗歌', '散文', '叙事文学'] },
  { domain: 'history', words: ['history', 'ancient', 'dynasty', 'century', 'medieval', 'renaissance', 'archaeology', 'craft', 'typography', '历史', '古代', '王朝', '工艺史', '文明', '考古'] },
  { domain: 'arch', words: ['architecture', 'cathedral', 'bridge', 'pavilion', 'urban', 'vault', 'structural', 'facade', '建筑', '桥梁', '空间', '园林', '拱顶'] },
  { domain: 'music', words: ['music', 'chord', 'melody', 'symphony', 'harmony', 'rhythm', 'jazz', 'pitch', 'sonata', '音乐', '和弦', '旋律', '交响', '律动'] },
  { domain: 'film', words: ['cinema', 'film', 'montage', 'screenplay', 'director', 'storyboard', 'suspense', '电影', '导演', '蒙太奇', '剧本', '镜头'] },
  { domain: 'visual', words: ['painting', 'sculpture', 'print', 'woodblock', 'oil on canvas', 'photography', 'ceramic', 'illusion', 'color', '绘画', '雕塑', '摄影', '视觉', '画作', '版画'] },
  { domain: 'eng', words: ['engineering', 'network', 'protocol', 'algorithm', 'circuit', 'robot', 'compiler', 'database', '工程', '网络', '算法', '电路', '系统'] }
];

/**
 * Infers the most fitting academic/creative discipline from free text.
 */
export function inferDomain(text: string, fallback: DomainId = 'cognition'): DomainId {
  const lower = text.toLowerCase();
  let bestDomain: DomainId = fallback;
  let bestScore = 0;

  for (const bucket of DOMAIN_KEYWORDS) {
    let score = 0;
    for (const kw of bucket.words) {
      if (lower.includes(kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestDomain = bucket.domain;
    }
  }

  return bestDomain;
}

export interface BuildCustomCardOptions {
  title: string;
  body: string;
  titleZh?: string;
  titleEn?: string;
  bodyZh?: string;
  bodyEn?: string;
  cluster: ClusterId | 'auto';
  domain?: DomainId;
  meta?: string;
  imageDataUrl?: string | null;
  remoteImageUrl?: string;
  swatches?: string[];
  localAudioUrl?: string | null;
  waveform?: number[];
  durationSec?: number;
  whitespace?: number | null;
  sourceUrl?: string;
  sourceKind?: PublicSourceKind;
  sourceRef?: string;
  fullTextZh?: string;
  fullTextEn?: string;
  isLivePublic?: boolean;
  paceTier?: PaceTier;
  stealZh?: string;
  stealEn?: string;
}

/**
 * Infers the best matching mechanism cluster from free-form text.
 */
export function inferCluster(text: string): ClusterId {
  const lower = text.toLowerCase();
  let bestCluster: ClusterId = 'noise';
  let bestScore = -1;

  for (const cluster of Object.keys(CLUSTER_KEYWORDS) as ClusterId[]) {
    let score = 0;
    for (const kw of CLUSTER_KEYWORDS[cluster]) {
      if (lower.includes(kw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCluster = cluster;
    }
  }

  return bestCluster;
}

function makeCardLink(targetId: string, kind: 'origin' | 'cross' | 'counter') {
  const seed = SEED_CARDS[targetId];
  const titleZh = seed ? seed.title_zh : targetId;
  const titleEn = seed ? seed.title_en : targetId;

  if (kind === 'origin') {
    return {
      targetId,
      why_zh: `锚定同类机制源头：${titleZh}`,
      why_en: `Anchored to cluster origin: ${titleEn}`
    };
  }
  if (kind === 'counter') {
    return {
      targetId,
      why_zh: `反面照镜对照：${titleZh}`,
      why_en: `Counter-mirror contrast: ${titleEn}`
    };
  }
  return {
    targetId,
    why_zh: `跨领域同构机制：${titleZh}`,
    why_en: `Cross-domain structural twin: ${titleEn}`
  };
}

/**
 * Builds a LensCard linked to the corresponding cluster's origin, cross-domain twins, and counter-mirror.
 */
export function buildCustomCard(opts: BuildCustomCardOptions): LensCard {
  const title = opts.title.trim() || 'Untitled Note';
  const body = opts.body.trim() || title;
  const resolvedCluster =
    opts.cluster === 'auto' ? inferCluster(`${title} ${body} ${opts.meta ?? ''}`) : opts.cluster;
  const anchors = CLUSTER_ANCHORS[resolvedCluster];

  const whitespaceTag =
    typeof opts.whitespace === 'number' && Number.isFinite(opts.whitespace)
      ? `留白 ${Math.round(opts.whitespace * 100)}%`
      : null;

  const baseMeta = opts.meta?.trim() || (opts.isLivePublic ? '公共知识库 · 实时探索' : '个人切片 · 本地提取');
  const finalMeta =
    whitespaceTag && !baseMeta.includes('留白') ? `${baseMeta} · ${whitespaceTag}` : baseMeta;

  const uniqueId = `custom_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

  return {
    id: uniqueId,
    cluster: resolvedCluster,
    role: 'cross',
    inFeed: true,
    paceTier: opts.paceTier ?? 'easy',
    domain: opts.domain ?? 'custom',
    meta: finalMeta,
    title_zh: opts.titleZh?.trim() || title,
    title_en: opts.titleEn?.trim() || title,
    body_zh: opts.bodyZh?.trim() || body,
    body_en: opts.bodyEn?.trim() || body,
    steal_zh: opts.stealZh?.trim() || undefined,
    steal_en: opts.stealEn?.trim() || undefined,
    isCustom: !opts.isLivePublic,
    isLivePublic: opts.isLivePublic ?? false,
    sourceUrl: opts.sourceUrl,
    sourceKind: opts.sourceKind,
    sourceRef: opts.sourceRef,
    fullText_zh: opts.fullTextZh?.trim() || undefined,
    fullText_en: opts.fullTextEn?.trim() || undefined,
    imageDataUrl: opts.imageDataUrl,
    remoteImageUrl: opts.remoteImageUrl,
    swatches: opts.swatches,
    localAudioUrl: opts.localAudioUrl,
    waveform: opts.waveform,
    durationSec: opts.durationSec,
    links: {
      origin: makeCardLink(anchors.originId, 'origin'),
      cross: anchors.crossIds.map((id) => makeCardLink(id, 'cross')),
      counter: makeCardLink(anchors.counterId, 'counter')
    }
  };
}

function toHex(n: number): string {
  return Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
}

function loadImageElement(objectUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image decode failed'));
    img.src = objectUrl;
  });
}

async function extractImageFile(file: File, cluster: ClusterId | 'auto'): Promise<LensCard> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(objectUrl);
    const width = img.naturalWidth || img.width || 1;
    const height = img.naturalHeight || img.height || 1;

    // Compressed display thumbnail (max 720px on longest side)
    const maxThumb = 720;
    const thumbScale = Math.min(1, maxThumb / Math.max(width, height));
    const thumbW = Math.max(1, Math.round(width * thumbScale));
    const thumbH = Math.max(1, Math.round(height * thumbScale));
    const thumbCanvas = document.createElement('canvas');
    thumbCanvas.width = thumbW;
    thumbCanvas.height = thumbH;
    const thumbCtx = thumbCanvas.getContext('2d');
    let imageDataUrl: string | null = null;
    if (thumbCtx) {
      thumbCtx.drawImage(img, 0, 0, thumbW, thumbH);
      imageDataUrl = thumbCanvas.toDataURL('image/jpeg', 0.82);
    }

    // Small pixel sampling canvas for Top-5 swatches & whitespace ratio
    const sampleSize = 64;
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = sampleSize;
    sampleCanvas.height = sampleSize;
    const sampleCtx = sampleCanvas.getContext('2d');

    const swatches: string[] = [];
    let whitespace = 0;

    if (sampleCtx) {
      sampleCtx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const pixels = sampleCtx.getImageData(0, 0, sampleSize, sampleSize).data;
      const totalPixels = sampleSize * sampleSize;
      let brightCount = 0;
      const buckets = new Map<string, { count: number; rSum: number; gSum: number; bSum: number }>();

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const a = pixels[i + 3];

        const luma = 0.299 * r + 0.587 * g + 0.114 * b;
        if (a < 24 || luma >= 225) {
          brightCount += 1;
        }
        if (a < 40) continue;

        const key = `${r >> 4}_${g >> 4}_${b >> 4}`;
        const existing = buckets.get(key);
        if (existing) {
          existing.count += 1;
          existing.rSum += r;
          existing.gSum += g;
          existing.bSum += b;
        } else {
          buckets.set(key, { count: 1, rSum: r, gSum: g, bSum: b });
        }
      }

      whitespace = brightCount / totalPixels;

      const sorted = Array.from(buckets.values()).sort((a, b) => b.count - a.count);
      const pickedRgb: Array<[number, number, number]> = [];
      for (const bucket of sorted) {
        const r = bucket.rSum / bucket.count;
        const g = bucket.gSum / bucket.count;
        const b = bucket.bSum / bucket.count;
        const isDistinct = pickedRgb.every(
          ([pr, pg, pb]) => Math.hypot(r - pr, g - pg, b - pb) > 36
        );
        if (isDistinct || sorted.length <= 5) {
          pickedRgb.push([r, g, b]);
          swatches.push(`#${toHex(r)}${toHex(g)}${toHex(b)}`);
          if (swatches.length === 5) break;
        }
      }
    }

    const wsPct = Math.round(whitespace * 100);
    const title = file.name.replace(/\.[^.]+$/, '');
    const body = `本地图像切片 (${width}×${height}) · 留白占比约 ${wsPct}%，提取主色板 ${swatches.join(' ')}。观察构图中的留白张力与颗粒质感。`;

    return buildCustomCard({
      title,
      body,
      cluster: cluster === 'auto' ? (whitespace > 0.35 ? 'tension' : 'noise') : cluster,
      domain: 'visual',
      meta: `图像切片 · ${width}×${height}`,
      imageDataUrl,
      swatches,
      whitespace
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

async function extractAudioFile(file: File, cluster: ClusterId | 'auto'): Promise<LensCard> {
  const localAudioUrl = URL.createObjectURL(file);
  const title = file.name.replace(/\.[^.]+$/, '');
  const barCount = 80;
  let waveform: number[] = Array.from({ length: barCount }, () => 0.15);
  let durationSec = 0;
  let silenceRatio = 0;

  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (Ctor) {
    const ctx = new Ctor();
    try {
      const arrayBuffer = await file.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuffer);
      durationSec = decoded.duration;
      const samples = decoded.getChannelData(0);
      const chunkSize = Math.max(1, Math.floor(samples.length / barCount));

      const rawBars: number[] = [];
      let silentChunks = 0;
      let maxVal = 0.0001;

      for (let b = 0; b < barCount; b++) {
        const start = b * chunkSize;
        const end = Math.min(samples.length, start + chunkSize);
        let sumSq = 0;
        for (let i = start; i < end; i++) {
          sumSq += samples[i] * samples[i];
        }
        const rms = Math.sqrt(sumSq / Math.max(1, end - start));
        if (rms < 0.015) silentChunks += 1;
        if (rms > maxVal) maxVal = rms;
        rawBars.push(rms);
      }

      silenceRatio = silentChunks / barCount;
      waveform = rawBars.map((v) => Math.max(0.06, Number((v / maxVal).toFixed(3))));
    } catch {
      // Keep fallback waveform if browser cannot decode codec.
    } finally {
      await ctx.close().catch(() => undefined);
    }
  }

  const durLabel = durationSec > 0 ? `${durationSec.toFixed(1)}s` : '未知时长';
  const silencePct = Math.round(silenceRatio * 100);
  const body = `本地音频切片 (${durLabel}) · 静默/呼吸留白比约 ${silencePct}%。试听波形中的动态起伏、微扰颗粒与停顿张力。`;

  return buildCustomCard({
    title,
    body,
    cluster: cluster === 'auto' ? (silenceRatio > 0.28 ? 'tension' : 'noise') : cluster,
    domain: 'audio',
    meta: `音频切片 · ${durLabel} · 留白 ${silencePct}%`,
    localAudioUrl,
    waveform,
    durationSec
  });
}

async function extractTextFile(file: File, cluster: ClusterId | 'auto'): Promise<LensCard> {
  const raw = await file.text();
  const normalized = raw.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  const maxChars = 420;
  const excerpt =
    normalized.length > maxChars ? `${normalized.slice(0, maxChars).trim()}…` : normalized;

  const title = file.name.replace(/\.[^.]+$/, '');
  const charCount = normalized.length;

  return buildCustomCard({
    title,
    body: excerpt || `空文本文件 (${file.name})`,
    cluster,
    domain: 'custom',
    meta: `文本摘录 · ${charCount} 字符`,
    paceTier: charCount > 300 ? 'stretch' : 'easy'
  });
}

function isImageFile(file: File): boolean {
  return (
    file.type.startsWith('image/') ||
    /\.(png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(file.name)
  );
}

function isAudioFile(file: File): boolean {
  return (
    file.type.startsWith('audio/') ||
    /\.(mp3|wav|ogg|m4a|flac|aac|opus)$/i.test(file.name)
  );
}

/**
 * Extracts perceptual features (palette/whitespace, audio waveform/silence, or text excerpt) from a local file.
 */
export async function extractLocalFile(
  file: File,
  cluster: ClusterId | 'auto'
): Promise<LensCard> {
  if (isImageFile(file)) {
    return extractImageFile(file, cluster);
  }
  if (isAudioFile(file)) {
    return extractAudioFile(file, cluster);
  }
  return extractTextFile(file, cluster);
}
