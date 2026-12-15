import { SEED_CARDS } from '../data/seedMechanisms';
import { CURATED_ATLAS_CARDS } from '../data/curatedAtlas';
import type {
  CardKind,
  ClusterId,
  DomainId,
  LensCard,
  MediaType,
  PaceTier,
  PublicSourceKind,
  RegionMode
} from '../types/lens';

export const MIN_MECHANISM_SCORE = 3;

interface ClusterAnchorConfig {
  originId: string;
  crossIds: [string, string];
  counterId: string;
  lawTitleZh: string;
  lawTitleEn: string;
  lawZh: string;
  lawEn: string;
  formulaZh: string;
  formulaEn: string;
  defaultStealZh: string;
  defaultStealEn: string;
  boundaryZh: string;
  boundaryEn: string;
}

export const CLUSTER_ANCHORS: Record<ClusterId, ClusterAnchorConfig> = {
  noise: {
    originId: 'crayfish',
    crossIds: ['dither', 'film_grain'],
    counterId: 'midi_anti',
    lawTitleZh: '底层规律 · 随机共振与受控微扰阈值律',
    lawTitleEn: 'Core Law · Stochastic Resonance & Controlled Micro-Noise',
    lawZh: '以微幅受控波动托举弱信号或打破死板阶梯锁定',
    lawEn: 'controlled micro-variation lifts weak signals or breaks rigid threshold lock',
    formulaZh: '亚阈值弱信号 × 适度随机微扰 → 跨越非线性门限',
    formulaEn: 'Sub-Threshold Signal × Optimal Micro-Noise → Nonlinear Threshold Crossing',
    defaultStealZh: '别把边界修成零误差死角——注入 1%–3% 受控随机微差，弱信号与质感才会跨过阈值活起来。',
    defaultStealEn: 'Avoid sterile zero-error edges—inject 1%–3% controlled micro-variation so faint signals cross thresholds.',
    boundaryZh: '失效边界：当扰动频率锁死成同频正反馈（如塔科马大桥共振）或噪声掩盖主信号时即刻失控。',
    boundaryEn: 'Failure boundary: breaks down if perturbation phase-locks into runaway resonance or drowns signal-to-noise.'
  },
  gravity: {
    originId: 'bird_claw',
    crossIds: ['davinci_bridge', 'env_lock'],
    counterId: 'streak_anti',
    lawTitleZh: '底层规律 · 外部势能转化为被动自锁律',
    lawTitleEn: 'Core Law · Passive Self-Locking via External Load',
    lawZh: '把外界重力、惯性或环境阻力直接接进自锁与稳定结构',
    lawEn: 'wiring external load or friction directly into passive structural locking',
    formulaZh: '外部持续荷载 × 几何互承拓扑 → 零耗能被动自锁',
    formulaEn: 'Continuous External Load × Interlocking Geometry → Zero-Energy Passive Lock',
    defaultStealZh: '别靠持续意志力硬扛——把系统天然向下的重力、惯性或必经路径直接改造成结构锁扣。',
    defaultStealEn: 'Stop burning active willpower—wire natural downward load, inertia, or path geometry into a passive lock.',
    boundaryZh: '失效边界：一旦完全撤除外部约束荷载或接口几何错位，无胶互承结构会瞬间松脱。',
    boundaryEn: 'Failure boundary: interlocking load-dependent joints loosen if baseline load or alignment vanishes.'
  },
  tension: {
    originId: 'bach_dom7',
    crossIds: ['hitchcock_bomb', 'ryoanji_stone'],
    counterId: 'spoiler_anti',
    lawTitleZh: '底层规律 · 延迟闭合与结构性留白张力律',
    lawTitleEn: 'Core Law · Delayed Closure & Structural Negative-Space Tension',
    lawZh: '通过故意延迟闭合或精准留白制造持续高张力',
    lawEn: 'holding an intentional unresolved gap before closure to sustain high attention',
    formulaZh: '明确未解决缺口 × 延迟兑现节奏 → 持续注意力引力',
    formulaEn: 'Explicit Unresolved Gap × Delayed Resolution → Sustained Attention Pull',
    defaultStealZh: '别在第一秒把所有底牌一次性摊光——先立起一个清晰悬停的张力缺口，再控制何时闭合。',
    defaultStealEn: 'Never dump every conclusion on frame one—establish a clear unresolved pull before delivering closure.',
    boundaryZh: '失效边界：缺口模糊不清或无限期拖延不兑现，张力会退化为迷茫与疲劳。',
    boundaryEn: 'Failure boundary: vague gaps or endless non-resolution degrade tension into confusion and fatigue.'
  },
  resilience: {
    originId: 'slime_mold',
    crossIds: ['tcp_routing', 'flying_buttress'],
    counterId: 'fragile_anti',
    lawTitleZh: '底层规律 · 多径冗余与外部缓冲卸力律',
    lawTitleEn: 'Core Law · Multi-Path Redundancy & External Load Offloading',
    lawZh: '利用多路径冗余、隔离分层与外部分流消解单点冲击',
    lawEn: 'absorbing shocks via multi-path redundancy, buffer layers, and external routing',
    formulaZh: '模块化切分 × 柔性缓冲/旁路冗余 → 局部断裂全局自愈',
    formulaEn: 'Modular Subdivision × Compliant Buffers & Bypass Loops → Fault-Tolerant Resilience',
    defaultStealZh: '把脆弱单体切分成带柔性缓冲的模块，并保留旁路分流通道，局部受损时全局才能无缝绕行。',
    defaultStealEn: 'Subdivide brittle monoliths with compliant buffers and bypass routes so local breaks never halt the whole.',
    boundaryZh: '失效边界：若冗余通路共享同一个隐藏单点瓶颈，表面多路仍会在冲击下同时瘫痪。',
    boundaryEn: 'Failure boundary: hidden single points of failure shared across backup paths nullify redundancy.'
  },
  emergence: {
    originId: 'wood_wide_web',
    crossIds: ['braess_paradox', 'schelling_point'],
    counterId: 'central_plan_anti',
    lawTitleZh: '底层规律 · 局部梯度耦合与自发涌现律',
    lawTitleEn: 'Core Law · Local Substrate Coupling & Spontaneous Emergence',
    lawZh: '靠简单局部交互规则与少数焦点锚定涌现出全局秩序',
    lawEn: 'growing macro order from crisp local rules and shared focal landmarks',
    formulaZh: '自治边缘单元 × 公共梯度/焦点接口 → 无中枢全局秩序',
    formulaEn: 'Autonomous Edge Agents × Shared Substrate/Focal Interface → Bossless Macro Order',
    defaultStealZh: '减少中央微观指令，把共享信号沉入公共底层介质并设立清晰焦点，让秩序自下而上涌现。',
    defaultStealEn: 'Cut central micromanagement; embed shared gradients and focal landmarks so order emerges bottom-up.',
    boundaryZh: '失效边界：缺乏负反馈阻尼时，个体贪婪汇聚会触发布雷斯悖论式拥堵死锁。',
    boundaryEn: 'Failure boundary: without negative-feedback damping, greedy convergence triggers Braess-style gridlock.'
  },
  perception: {
    originId: 'checker_shadow',
    crossIds: ['shepard_tone', 'ship_of_theseus'],
    counterId: 'metric_tunnel_anti',
    lawTitleZh: '底层规律 · 相对参照系与语境重构律',
    lawTitleEn: 'Core Law · Relative Reference Frames & Contextual Reframing',
    lawZh: '脱离绝对孤立读数，从相对参照语境反观认知盲区',
    lawEn: 'exposing how relative context and reference frames reshape perceived reality',
    formulaZh: '不变内核信号 × 切换背景参照系 → 认知判断彻底翻转',
    formulaEn: 'Unchanged Core Signal × Shifted Backdrop Frame → Complete Perceptual Reversal',
    defaultStealZh: '大脑从不读取孤立绝对值——想改变核心元素的体感或揭穿指标幻觉，先重设它周围的参照系。',
    defaultStealEn: 'Brains never read isolated raw numbers—shift the surrounding reference frame to transform or audit the center.',
    boundaryZh: '失效边界：只盯单一局部指标而遗漏隐藏分组维度（辛普森悖论），会把整体趋势看反。',
    boundaryEn: 'Failure boundary: ignoring hidden confounding dimensions (Simpson’s paradox) inverts aggregate truth.'
  }
};

export interface ClusterMatchResult {
  cluster: ClusterId;
  score: number;
  matchedTerms: string[];
  isConfident: boolean;
}

const STRONG_MECHANISM_PHRASES: Record<ClusterId, string[]> = {
  noise: [
    'stochastic resonance', 'dithering', 'micro-noise', 'quantization error', 'white noise',
    'dropout', 'thermal fluctuation', 'crazing', 'microtiming',
    '随机共振', '抖动噪声', '色阶断层', '随机微扰', '随机失活', '热噪声', '冰裂纹', '走手音'
  ],
  gravity: [
    'self-locking', 'cantilever', 'tensegrity', 'passive lock', 'friction lock', 'interlocking',
    'catenary', 'miura-ori', 'origami', 'buoyancy', 'dougong',
    '自锁', '互承', '斗拱', '悬链线', '借力', '折纸', '缕悬', '浮力', '被动自稳'
  ],
  tension: [
    'delayed resolution', 'suspense', 'negative space', 'figure-ground', 'dominant seventh',
    'cliffhanger', 'derivative', 'critical damping', 'bokeh', 'camera obscura',
    '延迟解决', '悬念', '留白', '悬留张力', '微分阻尼', '散景', '按孔', '临界阻尼'
  ],
  resilience: [
    'graceful degradation', 'fault tolerance', 'redundancy', 'sacrificial layer', 'packet routing',
    'buttress', 'kleiber', 'fractal network', 'lead came', 'allometric',
    '容错', '冗余备份', '降级自治', '多路径', '分形网络', '幂律', '一钟双音', '正交解耦'
  ],
  emergence: [
    'self-organizing', 'braess', 'schelling point', 'swarm intelligence', 'cellular automata',
    'phase transition', 'synchronization', 'pulse-coupled', 'containerization', 'chromatophore',
    '涌现', '自组织', '谢林点', '布雷斯悖论', '群智', '自发同步', '标准化接口', '分布式'
  ],
  perception: [
    'optical illusion', 'goodhart', 'relative contrast', 'gestalt', 'cognitive bias',
    'chinese room', 'polyrhythm', 'overtone', 'formant', 'three distances',
    '视错觉', '图底反转', '古德哈特', '相对参照', '中文屋', '复节奏', '泛音', '三远法', '散点透视'
  ]
};

const CLUSTER_KEYWORDS: Record<ClusterId, string[]> = {
  noise: [
    'noise', 'grain', 'dither', 'stochastic', 'jitter', 'signal', 'static', 'texture',
    'hiss', 'threshold', 'quantize', 'random', 'perturbation', 'fluctuation',
    '噪声', '噪点', '颗粒', '抖动', '随机', '失真', '纹理', '杂音', '信号', '阈值', '微扰'
  ],
  gravity: [
    'gravity', 'lock', 'passive', 'bridge', 'weight', 'inertia', 'habit', 'friction',
    'tendon', 'equilibrium', 'fold', 'crease', 'suspension', 'load',
    '重力', '自锁', '惯性', '阻力', '拖延', '借力', '互承', '顺势', '肌腱', '平衡', '荷载'
  ],
  tension: [
    'tension', 'suspense', 'chord', 'tritone', 'cadence', 'mystery', 'gap', 'drama',
    'cinema', 'music', 'composition', 'harmony', 'damping', 'pause', 'rest',
    '张力', '悬念', '悬留', '和弦', '留白', '冲突', '戏剧', '叙事', '构图', '延迟', '阻尼'
  ],
  resilience: [
    'resilience', 'network', 'route', 'packet', 'slime', 'buttress', 'redundant',
    'fault', 'buffer', 'architecture', 'topology', 'modular', 'decouple', 'scaling',
    '韧性', '网络', '冗余', '备份', '容错', '绕行', '剪枝', '分布', '抗震', '解耦', '分流'
  ],
  emergence: [
    'emergence', 'forest', 'fungal', 'mycelium', 'paradox', 'braess', 'schelling',
    'game theory', 'ecology', 'self-organizing', 'decentralized', 'synchrony', 'swarm',
    '涌现', '自组织', '生态', '博弈', '悖论', '菌丝', '焦点', '去中心', '同步', '协同'
  ],
  perception: [
    'illusion', 'perception', 'shadow', 'octave', 'shepard', 'theseus', 'identity',
    'relative', 'contrast', 'optic', 'harmonic', 'perspective', 'frame', 'rhythm',
    '错觉', '感知', '视知觉', '阴影', '音阶', '哲学', '身份', '对比', '语境', '参照', '透视'
  ]
};

const DOMAIN_KEYWORDS: Array<{ domain: DomainId; words: string[] }> = [
  { domain: 'physics', words: ['physics', 'quantum', 'thermodynamic', 'entropy', 'resonance', 'fluid', 'gravity', 'energy', 'laser', 'wave', '物理', '量子', '热力学', '流体', '共振', '光学'] },
  { domain: 'math', words: ['math', 'theorem', 'paradox', 'probability', 'statistics', 'topology', 'geometry', 'prime', 'equation', 'calculus', 'scaling', '数学', '几何', '拓扑', '概率', '统计', '悖论', '幂律'] },
  { domain: 'bio', words: ['biology', 'cell', 'evolution', 'forest', 'ecosystem', 'neural', 'species', 'enzyme', 'genome', 'mushroom', 'octopus', '生物', '细胞', '生态', '演化', '神经', '物种'] },
  { domain: 'philosophy', words: ['philosophy', 'ethics', 'epistemology', 'metaphysics', 'logic', 'stoic', 'phenomenology', '存在', '哲学', '伦理', '逻辑', '认识论', '本体'] },
  { domain: 'lit', words: ['literature', 'novel', 'poetry', 'prose', 'poem', 'fiction', 'tragedy', 'essay', 'author', '文学', '小说', '诗歌', '散文', '叙事文学'] },
  { domain: 'history', words: ['history', 'ancient', 'dynasty', 'century', 'medieval', 'renaissance', 'archaeology', 'craft', 'typography', '历史', '古代', '王朝', '工艺史', '文明', '考古'] },
  { domain: 'arch', words: ['architecture', 'cathedral', 'bridge', 'pavilion', 'urban', 'vault', 'structural', 'facade', 'pagoda', '建筑', '桥梁', '空间', '园林', '拱顶', '斗拱'] },
  { domain: 'music', words: ['music', 'chord', 'melody', 'symphony', 'harmony', 'rhythm', 'jazz', 'pitch', 'sonata', 'overtone', 'polyrhythm', '音乐', '和弦', '旋律', '交响', '律动', '泛音', '古琴'] },
  { domain: 'film', words: ['cinema', 'film', 'montage', 'screenplay', 'director', 'storyboard', 'suspense', '电影', '导演', '蒙太奇', '剧本', '镜头'] },
  { domain: 'visual', words: ['painting', 'sculpture', 'print', 'woodblock', 'oil on canvas', 'photography', 'ceramic', 'illusion', 'color', 'visual', '绘画', '雕塑', '摄影', '视觉', '画作', '版画', '山水'] },
  { domain: 'eng', words: ['engineering', 'network', 'protocol', 'algorithm', 'circuit', 'robot', 'compiler', 'database', 'control', 'stent', '工程', '网络', '算法', '电路', '系统', '控制'] }
];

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
  cardKind?: CardKind;
  anchorLawId?: string;
  bridgeFormulaZh?: string;
  bridgeFormulaEn?: string;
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
  mediaType?: MediaType;
  region?: RegionMode;
  mechanismTagZh?: string;
  mechanismTagEn?: string;
  linkReasonZh?: string;
  linkReasonEn?: string;
  stealZh?: string;
  stealEn?: string;
}

export function inferClusterWithConfidence(text: string): ClusterMatchResult {
  const lower = text.toLowerCase();
  let bestCluster: ClusterId = 'noise';
  let bestScore = 0;
  let bestTerms: string[] = [];

  for (const cluster of Object.keys(CLUSTER_KEYWORDS) as ClusterId[]) {
    let score = 0;
    const matched: string[] = [];

    for (const phrase of STRONG_MECHANISM_PHRASES[cluster]) {
      if (lower.includes(phrase)) {
        score += 3;
        matched.push(phrase);
      }
    }
    for (const kw of CLUSTER_KEYWORDS[cluster]) {
      if (lower.includes(kw)) {
        score += 1;
        if (!matched.includes(kw)) matched.push(kw);
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestCluster = cluster;
      bestTerms = matched;
    }
  }

  return {
    cluster: bestCluster,
    score: bestScore,
    matchedTerms: bestTerms.slice(0, 4),
    isConfident: bestScore >= MIN_MECHANISM_SCORE
  };
}

export function inferCluster(text: string): ClusterId {
  return inferClusterWithConfidence(text).cluster;
}

function getAllReferenceCards(): Record<string, LensCard> {
  return { ...SEED_CARDS, ...CURATED_ATLAS_CARDS };
}

function makeCardLink(
  targetId: string,
  kind: 'origin' | 'cross' | 'counter',
  cluster: ClusterId,
  customReasonZh?: string,
  customReasonEn?: string
) {
  const allRefs = getAllReferenceCards();
  const target = allRefs[targetId];
  const anchor = CLUSTER_ANCHORS[cluster];
  const titleZh = target ? target.title_zh : targetId;
  const titleEn = target ? target.title_en : targetId;

  if (kind === 'origin') {
    return {
      targetId,
      why_zh: customReasonZh || `锚定底层规律「${anchor.lawZh}」 · 机制桥：${anchor.formulaZh}（源头样本：${titleZh}）`,
      why_en: customReasonEn || `Anchored to law (${anchor.lawEn}) · Bridge: ${anchor.formulaEn} (origin: ${titleEn})`
    };
  }
  if (kind === 'counter') {
    return {
      targetId,
      why_zh: `反面照镜边界对照：${titleZh} — ${anchor.boundaryZh}`,
      why_en: `Counter-mirror boundary contrast: ${titleEn} — ${anchor.boundaryEn}`
    };
  }
  return {
    targetId,
    why_zh: customReasonZh || `跨界同构映射：共享「${anchor.formulaZh}」— 对照：${titleZh}`,
    why_en: customReasonEn || `Cross-domain structural twin (${anchor.formulaEn}): ${titleEn}`
  };
}

function pickCrossDomainTwins(
  cluster: ClusterId,
  cardDomain: DomainId,
  fallbackIds: [string, string]
): string[] {
  const allCards = Object.values(getAllReferenceCards());
  const candidates = allCards.filter(
    (c) => c.cluster === cluster && c.role !== 'counter' && c.domain !== cardDomain
  );
  const picked: string[] = [];
  const usedDomains = new Set<DomainId>();
  for (const cand of candidates) {
    if (!usedDomains.has(cand.domain)) {
      picked.push(cand.id);
      usedDomains.add(cand.domain);
    }
    if (picked.length === 2) break;
  }
  for (const id of fallbackIds) {
    if (picked.length < 2 && !picked.includes(id)) {
      picked.push(id);
    }
  }
  return picked.slice(0, 2);
}

export function buildCustomCard(opts: BuildCustomCardOptions): LensCard {
  const title = opts.title.trim() || 'Untitled Note';
  const body = opts.body.trim() || title;
  const matchInfo = inferClusterWithConfidence(`${title} ${body} ${opts.meta ?? ''}`);
  const resolvedCluster = opts.cluster === 'auto' ? matchInfo.cluster : opts.cluster;
  const anchors = CLUSTER_ANCHORS[resolvedCluster];
  const resolvedDomain = opts.domain ?? inferDomain(`${title} ${body}`, 'cognition');
  const cardKind: CardKind = opts.cardKind ?? 'expansion';
  const role: LensCard['role'] =
    cardKind === 'law' ? 'origin' : cardKind === 'counter' ? 'counter' : 'cross';

  const whitespaceTag =
    typeof opts.whitespace === 'number' && Number.isFinite(opts.whitespace)
      ? `留白 ${Math.round(opts.whitespace * 100)}%`
      : null;

  const baseMeta =
    opts.meta?.trim() ||
    (cardKind === 'law'
      ? '提炼规律 · 底层骨架卡'
      : opts.isLivePublic
        ? '公共知识库 · 认知拓展'
        : '个人切片 · 认知拓展');
  const finalMeta =
    whitespaceTag && !baseMeta.includes('留白') ? `${baseMeta} · ${whitespaceTag}` : baseMeta;

  const uniqueId = `${cardKind}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const twinIds = pickCrossDomainTwins(resolvedCluster, resolvedDomain, anchors.crossIds);
  const keywordCue =
    matchInfo.matchedTerms.length > 0 ? `（命中机制词：${matchInfo.matchedTerms.join(' / ')}）` : '';

  const bridgeFormulaZh = opts.bridgeFormulaZh?.trim() || anchors.formulaZh;
  const bridgeFormulaEn = opts.bridgeFormulaEn?.trim() || anchors.formulaEn;
  const anchorLawId = opts.anchorLawId || anchors.originId;

  const reasonZh =
    opts.linkReasonZh ||
    `强绑定底层规律「${anchors.lawZh}」· 机制桥：${bridgeFormulaZh}${keywordCue}`;
  const reasonEn =
    opts.linkReasonEn ||
    `Bound to law (${anchors.lawEn}) · Bridge: ${bridgeFormulaEn}`;

  const synthesizedStealZh =
    opts.stealZh?.trim() ||
    (matchInfo.matchedTerms.length > 0
      ? `抓住「${matchInfo.matchedTerms.slice(0, 2).join(' + ')}」这一结构杠杆：${anchors.defaultStealZh}`
      : anchors.defaultStealZh);
  const synthesizedStealEn =
    opts.stealEn?.trim() || anchors.defaultStealEn;

  return {
    id: uniqueId,
    cluster: resolvedCluster,
    role,
    cardKind,
    anchorLawId,
    bridgeFormula_zh: bridgeFormulaZh,
    bridgeFormula_en: bridgeFormulaEn,
    inFeed: true,
    paceTier: opts.paceTier ?? (cardKind === 'law' ? 'deep' : 'stretch'),
    domain: resolvedDomain,
    mediaType: opts.mediaType ?? (cardKind === 'law' ? 'concept' : undefined),
    region: opts.region,
    mechanismTag_zh: opts.mechanismTagZh || (cardKind === 'law' ? '底层规律 · 母节点' : `认知拓展 · ${anchors.lawTitleZh.replace(/^底层规律 · /, '')}`),
    mechanismTag_en: opts.mechanismTagEn || (cardKind === 'law' ? 'Core Law · Anchor' : `Expansion · ${anchors.lawTitleEn.replace(/^Core Law · /, '')}`),
    meta: finalMeta,
    title_zh: opts.titleZh?.trim() || title,
    title_en: opts.titleEn?.trim() || title,
    body_zh: opts.bodyZh?.trim() || body,
    body_en: opts.bodyEn?.trim() || body,
    steal_zh: synthesizedStealZh,
    steal_en: synthesizedStealEn,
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
      origin: makeCardLink(anchorLawId, 'origin', resolvedCluster, reasonZh, reasonEn),
      cross: twinIds.map((id) => makeCardLink(id, 'cross', resolvedCluster, reasonZh, reasonEn)),
      counter: makeCardLink(anchors.counterId, 'counter', resolvedCluster)
    }
  };
}

export function deriveLawAndExpansionCards(opts: BuildCustomCardOptions): LensCard[] {
  const title = opts.title.trim() || 'Untitled Insight';
  const body = opts.body.trim() || title;
  const matchInfo = inferClusterWithConfidence(`${title} ${body} ${opts.meta ?? ''}`);
  const resolvedCluster = opts.cluster === 'auto' ? matchInfo.cluster : opts.cluster;
  const anchors = CLUSTER_ANCHORS[resolvedCluster];
  const resolvedDomain = opts.domain ?? inferDomain(`${title} ${body}`, 'cognition');

  const cuePhrase =
    matchInfo.matchedTerms.length > 0
      ? matchInfo.matchedTerms.slice(0, 2).join(' × ')
      : anchors.formulaZh.split('→')[0].trim();

  const lawCard = buildCustomCard({
    title: `规律抽提：${title.slice(0, 22)}${title.length > 22 ? '…' : ''}背后的「${anchors.lawTitleZh.replace(/^底层规律 · /, '')}」`,
    titleZh: `规律抽提：${title.slice(0, 22)}${title.length > 22 ? '…' : ''}背后的「${anchors.lawTitleZh.replace(/^底层规律 · /, '')}」`,
    titleEn: `Distilled Law: ${anchors.lawTitleEn.replace(/^Core Law · /, '')} via ${title.slice(0, 34)}`,
    body: `【触发与作用机制】${anchors.lawZh}（核心算子：${anchors.formulaZh}）。\n【实例印证】在「${title}」中，系统通过「${cuePhrase}」把局部约束转化为整体秩序。\n【${anchors.boundaryZh}】`,
    bodyZh: `【触发与作用机制】${anchors.lawZh}（核心算子：${anchors.formulaZh}）。\n【实例印证】在「${title}」中，系统通过「${cuePhrase}」把局部约束转化为整体秩序。\n【${anchors.boundaryZh}】`,
    bodyEn: `[Mechanism] ${anchors.lawEn} (${anchors.formulaEn}).\n[Evidence] In "${title}", ${cuePhrase} converts local constraints into macro order.\n[${anchors.boundaryEn}]`,
    cluster: resolvedCluster,
    domain: resolvedDomain,
    cardKind: 'law',
    paceTier: 'deep',
    mediaType: 'concept',
    region: opts.region,
    meta: `底层规律卡 · ${anchors.lawTitleZh.replace(/^底层规律 · /, '')}`,
    stealZh: opts.stealZh?.trim() || anchors.defaultStealZh,
    stealEn: opts.stealEn?.trim() || anchors.defaultStealEn,
    sourceUrl: opts.sourceUrl,
    sourceKind: opts.sourceKind,
    sourceRef: opts.sourceRef,
    isLivePublic: opts.isLivePublic
  });

  const expansionCard = buildCustomCard({
    ...opts,
    cluster: resolvedCluster,
    domain: resolvedDomain,
    cardKind: 'expansion',
    anchorLawId: lawCard.id,
    bridgeFormulaZh: anchors.formulaZh,
    bridgeFormulaEn: anchors.formulaEn,
    paceTier: opts.paceTier ?? 'stretch',
    meta: `${opts.meta?.trim() || '认知拓展卡'} · 锚定新规律`,
    linkReasonZh: `直接派生自底层规律卡「${lawCard.title_zh}」· 共享机制桥：${anchors.formulaZh}`,
    linkReasonEn: `Derived from Core Law "${lawCard.title_en}" · Bridge: ${anchors.formulaEn}`
  });

  lawCard.links.cross = [
    {
      targetId: expansionCard.id,
      why_zh: `规律落地实例：${expansionCard.title_zh}（${anchors.formulaZh}）`,
      why_en: `Concrete expansion: ${expansionCard.title_en} (${anchors.formulaEn})`
    },
    ...lawCard.links.cross.slice(0, 1)
  ];

  return [lawCard, expansionCard];
}

export function deriveFromExistingCard(card: LensCard): LensCard[] {
  return deriveLawAndExpansionCards({
    title: card.title_zh,
    body: card.body_zh,
    titleZh: card.title_zh,
    titleEn: card.title_en,
    bodyZh: card.body_zh,
    bodyEn: card.body_en,
    cluster: card.cluster,
    domain: card.domain,
    meta: card.meta,
    sourceUrl: card.sourceUrl,
    sourceKind: card.sourceKind,
    sourceRef: card.sourceRef,
    isLivePublic: card.isLivePublic,
    region: card.region,
    stealZh: card.steal_zh,
    stealEn: card.steal_en
  });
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
    normalized.length > maxChars
      ? `${normalized.slice(0, maxChars).replace(/[,;，；、\s]+\S*$/, '').trim()}`
      : normalized;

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
