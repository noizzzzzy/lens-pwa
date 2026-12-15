import type {
  ClusterId,
  DomainId,
  Lang,
  LensCard,
  MediaType,
  PaceTier,
  PublicSourceKind,
  RegionMode,
  UserPreferences
} from '../types/lens';
import { buildCustomCard, inferClusterWithConfidence, inferDomain } from './localExtractor';
import { detectTextLang, translateCardForLang, translateText } from './translator';
import {
  cleanAcademicProse,
  isAbstractOnlySource,
  isCompleteLiveCard,
  isReadableZhOrEn,
  isTocOrCatalogText,
  isTruncatedFragment,
  isValidHttpUrl,
  TOC_TITLE_RE,
  trimToSentenceBoundary
} from './cardQuality';

export {
  isAbstractOnlySource,
  isCompleteLiveCard,
  isReadableZhOrEn,
  isTocOrCatalogText,
  trimToSentenceBoundary
};

const REQUEST_TIMEOUT_MS = 12000;
const WIKI_LIST_OR_CAT_RE = /^(List of|列表|Category:|分类:|Portal:|Wikipedia:|Template:)/i;
const WIKI_GEO_STUB_RE =
  /(位于.*省|is a (village|town|municipality|commune|asteroid|parish|creek) in|是位于.*的|是.*的一个区|是.*的一个市镇|是.*的小行星)/i;
const LOW_VALUE_BIO_RE =
  /\b(member of (the )?(parliament|legislative|assembly|congress|senate)|former (mayor|minister|governor|senator|representative|council(lor|man)|diplomat|ambassador|mp)|municipal politician|local politician|football(er)? who played|professional basketball player)\b|(曾任.*(市长|省长|议员|部长|驻.*大使|书记|厅长|局长|副市长|委员)|前.*(议员|市长|部长|政务官)|是一位.*政治(人物|家)|前.*总统候选人|职业足球运动员)/i;
const BIO_PERSON_RE =
  /(\b(was an?|is an?) .*\b(politician|official|diplomat|actor|actress|singer|footballer|player|athlete|journalist|writer|composer|physicist|mathematician|philosopher)\b|\b(born|died) \d{4}\b|生于\d{4}年|出生于|逝世)/i;
const GUTENDEX_CATALOG_RE =
  /^(Index of|Catalog|Catalogue|Project Gutenberg|Concordance|Classified Catalogue)/i;

type CorePublicDomain = Exclude<DomainId, 'custom' | 'audio'>;

interface DomainTopicSeed {
  wikiZh: string[];
  wikiEn: string[];
  wikisourceZh: string[];
  wikisourceEn: string[];
  doajQuery: string[];
  crossrefQuery: string[];
  archiveQuery: string[];
  openAlex: string[];
  openLibSubject: string;
  articQuery: string;
  gutendexTopic: string;
}

const ALL_PUBLIC_DOMAINS: CorePublicDomain[] = [
  'physics',
  'bio',
  'math',
  'philosophy',
  'lit',
  'history',
  'arch',
  'music',
  'film',
  'visual',
  'eng',
  'cognition'
];

const DOMAIN_TOPIC_SEEDS: Record<CorePublicDomain, DomainTopicSeed> = {
  physics: {
    wikiZh: ['双缝实验', '卡西米尔效应', '超流动性', '费马原理', '相变', '混沌理论'],
    wikiEn: ['Double-slit experiment', 'Superfluidity', 'Fermat principle', 'Quantum tunneling', 'Chaotic attractor'],
    wikisourceZh: ['天工開物', '夢溪筆談', '考工記'],
    wikisourceEn: ['Opticks', 'Relativity: The Special and General Theory', 'Six Lectures on Light'],
    doajQuery: ['thermodynamics entropy', 'quantum optics', 'nonlinear fluid'],
    crossrefQuery: ['phase transition physics', 'acoustic resonance', 'chaos attractor'],
    archiveQuery: ['Popular Science physics', 'Scientific American'],
    openAlex: ['thermodynamics entropy', 'fluid dynamics vortex', 'quantum coherence'],
    openLibSubject: 'physics',
    articQuery: 'prism light optics',
    gutendexTopic: 'physics'
  },
  bio: {
    wikiZh: ['趋化性', '共生', '表观遗传学', '拟态', '生物发光', '菌根'],
    wikiEn: ['Bioluminescence', 'Endosymbiosis', 'Echolocation', 'Mycorrhizal network', 'Batesian mimicry'],
    wikisourceZh: ['本草綱目', '齊民要術', '博物志'],
    wikisourceEn: ['On the Origin of Species', 'The Power of Movement in Plants'],
    doajQuery: ['mycorrhizal network forest', 'morphogenesis biology', 'biomimicry ecology'],
    crossrefQuery: ['swarm intelligence biology', 'slime mold network', 'symbiosis evolution'],
    archiveQuery: ['Natural History magazine', 'botany illustration'],
    openAlex: ['swarm intelligence biology', 'morphogenesis', 'neural plasticity'],
    openLibSubject: 'biology',
    articQuery: 'botanical flora',
    gutendexTopic: 'natural history'
  },
  math: {
    wikiZh: ['哥德尔不完备定理', '分形', '博弈论', '莫比乌斯带', '贝叶斯定理', '图论'],
    wikiEn: ['Game theory', 'Topological space', 'Bayes theorem', 'Mandelbrot set', 'Pigeonhole principle'],
    wikisourceZh: ['九章算術', '周髀算經'],
    wikisourceEn: ['Elements of Euclid', 'Philosophical Essay on Probabilities'],
    doajQuery: ['graph topology', 'game theory equilibrium', 'information entropy'],
    crossrefQuery: ['Braess paradox network', 'Bayesian inference', 'fractal dimension'],
    archiveQuery: ['mathematics journal probability', 'geometry treatise'],
    openAlex: ['network topology graph', 'bayesian inference', 'algorithmic information'],
    openLibSubject: 'mathematics',
    articQuery: 'geometric tessellation',
    gutendexTopic: 'mathematics'
  },
  philosophy: {
    wikiZh: ['奥卡姆剃刀', '现象学', '斯多葛学派', '忒修斯之船', '不可知论', '维特根斯坦'],
    wikiEn: ['Occam razor', 'Phenomenology', 'Stoicism', 'Hermeneutics', 'Ship of Theseus'],
    wikisourceZh: ['莊子', '道德經', '傳習錄', '論語'],
    wikisourceEn: ['Meditations Marcus Aurelius', 'Nicomachean Ethics', 'Tractatus Logico-Philosophicus'],
    doajQuery: ['epistemology philosophy', 'phenomenology aesthetics', 'ethics technology'],
    crossrefQuery: ['phenomenology perception', 'philosophy of mind', 'hermeneutics'],
    archiveQuery: ['journal of philosophy', 'classical philosophy'],
    openAlex: ['epistemology philosophy', 'moral philosophy ethics', 'philosophy of mind'],
    openLibSubject: 'philosophy',
    articQuery: 'classical antiquity bust',
    gutendexTopic: 'philosophy'
  },
  lit: {
    wikiZh: ['意识流', '魔幻现实主义', '博尔赫斯', '俳句', '互文性', '卡夫卡'],
    wikiEn: ['Stream of consciousness', 'Magical realism', 'Jorge Luis Borges', 'Haiku', 'Intertextuality'],
    wikisourceZh: ['文心雕龍', '人間詞話', '詩品', '古詩源'],
    wikisourceEn: ['The Art of Fiction', 'Poetics Aristotle', 'Biographia Literaria'],
    doajQuery: ['narrative poetics literature', 'comparative literature metaphor', 'modernist fiction'],
    crossrefQuery: ['narratology literary', 'poetics metaphor', 'iceberg theory'],
    archiveQuery: ['literary review magazine', 'Paris Review essays'],
    openAlex: ['narrative theory literature', 'poetics metaphor', 'comparative literature'],
    openLibSubject: 'literature',
    articQuery: 'manuscript calligraphy',
    gutendexTopic: 'fiction'
  },
  history: {
    wikiZh: ['古腾堡印刷术', '丝绸之路', '亚历山大图书馆', '大航海时代', '罗塞塔石碑', '活字印刷'],
    wikiEn: ['Printing press', 'Rosetta Stone', 'Silk Road', 'Library of Alexandria', 'Bronze Age'],
    wikisourceZh: ['史記', '資治通鑑', '東京夢華錄'],
    wikisourceEn: ['The Histories Herodotus', 'Decline and Fall of the Roman Empire'],
    doajQuery: ['history of science', 'material culture archaeology', 'maritime trade history'],
    crossrefQuery: ['printing press history', 'craft history ceramics', 'silk road archaeology'],
    archiveQuery: ['archaeology history periodical', 'historical quarterly'],
    openAlex: ['economic history trade', 'history of science printing', 'archaeology civilization'],
    openLibSubject: 'history',
    articQuery: 'ancient ceramic artifact',
    gutendexTopic: 'history'
  },
  arch: {
    wikiZh: ['悬链线', '飞扶壁', '枯山水', '包豪斯', '拱券', '斗拱'],
    wikiEn: ['Catenary arch', 'Geodesic dome', 'Bauhaus', 'Tensegrity', 'Vernacular architecture'],
    wikisourceZh: ['營造法式', '園冶'],
    wikisourceEn: ['Ten Books on Architecture Vitruvius', 'Towards a New Architecture'],
    doajQuery: ['architectural morphology', 'passive cooling architecture', 'urban space'],
    crossrefQuery: ['tensegrity architecture', 'daylighting acoustics architecture', 'timber structure'],
    archiveQuery: ['Architectural Forum magazine', 'Progressive Architecture'],
    openAlex: ['structural tensegrity architecture', 'urban morphology', 'daylighting architecture'],
    openLibSubject: 'architecture',
    articQuery: 'architectural drawing blueprint',
    gutendexTopic: 'architecture'
  },
  music: {
    wikiZh: ['对位法', '五声音阶', '泛音', '十二平均律', '赋格', '极简主义音乐'],
    wikiEn: ['Counterpoint', 'Overtone series', 'Equal temperament', 'Fugue', 'Minimal music'],
    wikisourceZh: ['樂記', '溪山琴況'],
    wikisourceEn: ['On the Sensations of Tone', 'Essays on Music'],
    doajQuery: ['music acoustics timbre', 'psychoacoustics rhythm', 'ethnomusicology'],
    crossrefQuery: ['musical counterpoint perception', 'harmonics timbre', 'rhythm microtiming'],
    archiveQuery: ['Musical Quarterly', 'Etude music magazine'],
    openAlex: ['psychoacoustics harmony', 'music perception rhythm', 'spectral acoustics'],
    openLibSubject: 'music',
    articQuery: 'musical instrument violin',
    gutendexTopic: 'music'
  },
  film: {
    wikiZh: ['库里肖夫效应', '长镜头', '蒙太奇', '麦高芬', '黑泽明', '希区柯克'],
    wikiEn: ['Kuleshov effect', 'Long take', 'Soviet montage theory', 'MacGuffin', 'Film noir'],
    wikisourceZh: ['閒情偶寄'],
    wikisourceEn: ['Film Form Eisenstein', 'The Art of the Moving Picture'],
    doajQuery: ['film editing montage', 'visual storytelling cinema', 'documentary narrative'],
    crossrefQuery: ['Kuleshov effect', 'film suspense pacing', 'cinema sound design'],
    archiveQuery: ['Sight and Sound', 'cinema film magazine'],
    openAlex: ['cinema editing montage', 'visual storytelling film', 'audience suspense narrative'],
    openLibSubject: 'cinema',
    articQuery: 'cinema shadow chiaroscuro',
    gutendexTopic: 'drama'
  },
  visual: {
    wikiZh: ['明暗对照法', '浮世绘', '包豪斯', '黄金比例', '错视', '单色画'],
    wikiEn: ['Chiaroscuro', 'Ukiyo-e', 'Negative space', 'Optical illusion', 'Trompe-l-oeil'],
    wikisourceZh: ['芥子園畫傳', '歷代名畫記'],
    wikisourceEn: ['Treatise on Painting Leonardo', 'Interaction of Color'],
    doajQuery: ['visual perception color', 'typography layout grid', 'aesthetic design'],
    crossrefQuery: ['checker shadow illusion', 'negative space typography', 'visual composition'],
    archiveQuery: ['Commercial Art magazine', 'Print design periodical'],
    openAlex: ['visual perception color', 'visual attention salience', 'aesthetics composition'],
    openLibSubject: 'design',
    articQuery: 'woodblock landscape abstract',
    gutendexTopic: 'art'
  },
  eng: {
    wikiZh: ['香农定理', '负反馈', '图灵机', '容错设计', '香农熵', 'PID控制器'],
    wikiEn: ['Information theory', 'Feedback loop', 'Graceful degradation', 'PID controller', 'Unix philosophy'],
    wikisourceZh: ['天工開物'],
    wikisourceEn: ['A Mathematical Theory of Communication', 'Cybernetics'],
    doajQuery: ['distributed fault tolerance', 'control system feedback', 'resilient infrastructure'],
    crossrefQuery: ['graceful degradation systems', 'stochastic resonance engineering', 'packet routing resilience'],
    archiveQuery: ['Bell System Technical Journal', 'Popular Mechanics'],
    openAlex: ['fault tolerant distributed systems', 'control theory feedback', 'information entropy'],
    openLibSubject: 'engineering',
    articQuery: 'mechanical clockwork sketch',
    gutendexTopic: 'science'
  },
  cognition: {
    wikiZh: ['工作记忆', '组块效应', '确认偏误', '元认知', '心流', '格式塔心理学'],
    wikiEn: ['Chunking psychology', 'Metacognition', 'Gestalt psychology', 'Flow psychology', 'Cognitive load'],
    wikisourceZh: ['大學', '知行合一'],
    wikisourceEn: ['The Principles of Psychology William James', 'How We Think'],
    doajQuery: ['cognitive load learning', 'metacognition insight', 'analogical reasoning'],
    crossrefQuery: ['insight problem solving cognition', 'working memory chunking', 'cross-domain analogy'],
    archiveQuery: ['Psychological Review', 'Scientific American Mind'],
    openAlex: ['cognitive load learning', 'insight problem solving', 'analogical reasoning'],
    openLibSubject: 'psychology',
    articQuery: 'labyrinth map engraving',
    gutendexTopic: 'psychology'
  }
};

// Module-level diversity history prevents repeated domains/sources on successive fetches
const recentSources: PublicSourceKind[] = [];
const recentDomains: DomainId[] = [];
const seenKeys = new Set<string>();

function rememberSeen(key: string, domain: DomainId, source: PublicSourceKind) {
  seenKeys.add(key);
  recentDomains.push(domain);
  if (recentDomains.length > 6) recentDomains.shift();
  recentSources.push(source);
  if (recentSources.length > 4) recentSources.shift();
}

/**
 * Registers persisted live public cards in seenKeys on hydration so reloads avoid re-fetching them.
 */
export function seedSeenPublicCards(cards: LensCard[]): void {
  const prefixMap: Record<PublicSourceKind, string> = {
    wiki: 'wiki',
    wikisource: 'ws',
    doaj: 'doaj',
    archive: 'ia',
    crossref: 'cr',
    openlibrary: 'ol',
    artic: 'artic',
    cleveland: 'cma',
    met: 'met',
    openalex: 'oa',
    gutendex: 'gutendex'
  };

  for (const card of cards) {
    if (!card.isLivePublic || !card.sourceKind) continue;
    const prefix = prefixMap[card.sourceKind];
    if (!prefix) continue;

    if (card.sourceRef) {
      const refVal =
        card.sourceKind === 'wiki' || card.sourceKind === 'wikisource'
          ? card.sourceRef.replace(/^(zh|en):/i, '')
          : card.sourceRef;
      const normalizedRef =
        card.sourceKind === 'archive' || card.sourceKind === 'artic' ? refVal : refVal.toLowerCase();
      if (normalizedRef) seenKeys.add(`${prefix}:${normalizedRef}`);
    }

    if (card.title_zh) seenKeys.add(`${prefix}:${card.title_zh.toLowerCase()}`);
    if (card.title_en) seenKeys.add(`${prefix}:${card.title_en.toLowerCase()}`);
  }
}

function pickRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function stripXmlHtml(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

const WIKISOURCE_FRONTMATTER_RE =
  /\/(目[录錄]|卷目|凡例|序|自序|總目|总目|附[錄录]|Index|Contents|Table of Contents|Preface|Front matter|Title page|Errata|Glossary|Bibliography)\b/i;

export function passesNotabilityFilter(
  title: string,
  body: string,
  meta = '',
  blockedTerms: string[] = []
): boolean {
  const combined = `${title} ${body} ${meta}`;
  if (LOW_VALUE_BIO_RE.test(combined)) return false;

  const lower = combined.toLowerCase();
  for (const term of blockedTerms) {
    const clean = term.trim().toLowerCase();
    if (clean.length >= 2 && lower.includes(clean)) {
      return false;
    }
  }
  return true;
}

function chooseDiverseDomain(
  targetDomain?: DomainId,
  avoidDomains: DomainId[] = [],
  prefs?: UserPreferences
): CorePublicDomain {
  if (targetDomain && targetDomain !== 'custom' && targetDomain !== 'audio') {
    return targetDomain;
  }
  const excluded = new Set<DomainId>([...avoidDomains, ...recentDomains.slice(-4)]);
  const candidates = ALL_PUBLIC_DOMAINS.filter((d) => !excluded.has(d));
  const pool =
    candidates.length > 0
      ? candidates
      : ALL_PUBLIC_DOMAINS.filter((d) => d !== recentDomains[recentDomains.length - 1]);
  const finalPool = pool.length > 0 ? pool : ALL_PUBLIC_DOMAINS;

  if (!prefs) return pickRandomItem(finalPool);

  // Preference-weighted sampling: boost liked domains, softly penalize dismissed domains (never zero)
  const weights = finalPool.map((d) => {
    const boost = prefs.domainBoost[d] ?? 0;
    const penalty = prefs.domainPenalty[d] ?? 0;
    return Math.max(0.15, 1 + boost * 0.45 - penalty * 0.35);
  });
  const total = weights.reduce((acc, w) => acc + w, 0);
  let r = Math.random() * total;
  for (let i = 0; i < finalPool.length; i++) {
    r -= weights[i];
    if (r <= 0) return finalPool[i];
  }
  return finalPool[0];
}

interface MechanismLiveSeed {
  crossref: string[];
  openalex: string[];
  artic: string[];
  tagZh: string;
  tagEn: string;
  reasonZh: string;
  reasonEn: string;
}

const MECHANISM_LIVE_SEEDS: Record<ClusterId, MechanismLiveSeed> = {
  noise: {
    crossref: ['stochastic resonance threshold noise', 'audio dithering quantization perceptual', 'microtiming musical expressiveness'],
    openalex: ['stochastic resonance biological sensory', 'dithering quantization signal', 'microtiming groove perception'],
    artic: ['stipple etching grain texture', 'chiaroscuro atmospheric print'],
    tagZh: '阈值微扰 · 随机共振',
    tagEn: 'Threshold Noise Assist',
    reasonZh: '聚焦“受控微噪如何跨越感知门槛或消除机械断层”的同构机理。',
    reasonEn: 'Anchored on how controlled micro-noise lifts weak signals or smooths discrete thresholds.'
  },
  gravity: {
    crossref: ['tensegrity passive stability structure', 'catenary arch gravity equilibrium', 'passive dynamic walker inertia'],
    openalex: ['tensegrity structural equilibrium', 'passive dynamic walking biomechanics', 'frictional self locking mechanism'],
    artic: ['stone arch bridge cantilever blueprint', 'gothic vault equilibrium drawing'],
    tagZh: '顺势自锁 · 重力借力',
    tagEn: 'Passive Structural Lock',
    reasonZh: '聚焦“借用外部重力或惯性构筑自稳自锁机关”的结构规律。',
    reasonEn: 'Anchored on harnessing external weight or friction into passive structural stability.'
  },
  tension: {
    crossref: ['narrative suspense delayed closure', 'musical cadence harmonic tension', 'negative space visual figure ground'],
    openalex: ['musical harmonic expectation tension', 'narrative suspense cognitive attention', 'figure ground visual perception'],
    artic: ['storm crest drama composition', 'ukiyo-e wave composition shadow'],
    tagZh: '悬留张力 · 延迟闭合',
    tagEn: 'Suspended Tension Gap',
    reasonZh: '聚焦“推迟闭合落点与精细留白以最大化注意力势能”的机制。',
    reasonEn: 'Anchored on holding unresolved structural gaps to sustain attention and energy.'
  },
  resilience: {
    crossref: ['slime mold network fault tolerance', 'sacrificial layer structural resilience', 'graceful degradation distributed system'],
    openalex: ['slime mold adaptive network routing', 'graceful degradation distributed fault tolerance', 'modular resilience engineering'],
    artic: ['stained glass mosaic window medieval', 'ceramic vessel lacquer crack repair'],
    tagZh: '多径冗余 · 韧性缓冲',
    tagEn: 'Multi-Path Buffer Resilience',
    reasonZh: '聚焦“借多路径分流、模块化隔离与缓冲层化解单点冲击”的韧性结构。',
    reasonEn: 'Anchored on distributing load across redundant paths and compliant buffer layers.'
  },
  emergence: {
    crossref: ['Braess paradox network equilibrium', 'Schelling focal point coordination', 'boids self organizing collective motion'],
    openalex: ['Braess paradox congestion flow', 'Schelling focal point game theory', 'self organizing swarm collective motion'],
    artic: ['geometric cellular tessellation pattern', 'arabesque recursive tile motif'],
    tagZh: '局部反馈 · 自发涌现',
    tagEn: 'Local Feedback Emergence',
    reasonZh: '聚焦“无中央总控下由简明局部规则与焦点锚定长出全局秩序”。',
    reasonEn: 'Anchored on how clean local interaction rules and focal hubs grow macro order.'
  },
  perception: {
    crossref: ['simultaneous lightness contrast illusion', 'Goodhart law metric distortion', 'Gestalt figure ground ambiguity'],
    openalex: ['simultaneous contrast lightness perception', 'Goodhart law performance metric', 'Gestalt illusion contextual framing'],
    artic: ['optical illusion trompe loeil perspective', 'luminance contrast shadow study'],
    tagZh: '参照偏移 · 感知重构',
    tagEn: 'Contextual Frame Relativity',
    reasonZh: '聚焦“剥离孤立绝对值，看清背景参照系如何改写表观判断”。',
    reasonEn: 'Anchored on how reference frames transform perceived truth without altering the center.'
  }
};

function buildRotatedSourceOrder(
  domain: CorePublicDomain,
  prefs?: UserPreferences,
  regionMode: RegionMode = 'cn',
  paceTier?: PaceTier
): PublicSourceKind[] {
  let baseByDomain: PublicSourceKind[];
  if (regionMode === 'cn') {
    baseByDomain =
      paceTier === 'easy'
        ? ['cleveland', 'met', 'artic', 'openalex', 'crossref']
        : paceTier === 'deep'
          ? ['openalex', 'crossref', 'cleveland', 'met', 'artic']
          : domain === 'visual' || domain === 'arch' || domain === 'history'
            ? ['cleveland', 'met', 'artic', 'openalex', 'crossref']
            : ['openalex', 'crossref', 'cleveland', 'met', 'artic'];
  } else {
    baseByDomain =
      paceTier === 'easy'
        ? ['cleveland', 'met', 'artic', 'wiki', 'archive', 'openlibrary', 'crossref']
        : paceTier === 'deep'
          ? ['wikisource', 'openalex', 'crossref', 'wiki', 'doaj', 'openlibrary', 'cleveland']
          : domain === 'visual' || domain === 'arch'
            ? ['cleveland', 'met', 'artic', 'archive', 'wiki', 'openlibrary', 'openalex', 'doaj', 'crossref']
            : ['wiki', 'wikisource', 'cleveland', 'met', 'openalex', 'crossref', 'doaj', 'archive', 'openlibrary', 'artic'];
  }

  const recentSet = new Set(recentSources.slice(-2));
  const fresh = baseByDomain.filter((s) => !recentSet.has(s));
  const tail = baseByDomain.filter((s) => recentSet.has(s));
  const combined = [...fresh, ...tail];

  if (!prefs) return combined;

  return [...combined].sort((a, b) => {
    const penA = prefs.sourcePenalty[a] ?? 0;
    const penB = prefs.sourcePenalty[b] ?? 0;
    if (penA !== penB) return penA - penB;
    return 0;
  });
}

interface WikiSummaryResponse {
  type?: string;
  title?: string;
  description?: string;
  extract?: string;
  thumbnail?: { source?: string };
  originalimage?: { source?: string };
  content_urls?: { desktop?: { page?: string } };
}

interface WikiBatchPage {
  pageid?: number;
  title?: string;
  extract?: string;
  fullurl?: string;
  thumbnail?: { source?: string };
  langlinks?: Array<{ lang?: string; '*'?: string }>;
}

interface WikiBatchResponse {
  query?: {
    pages?: Record<string, WikiBatchPage>;
  };
}

interface WikisourceSearchResponse {
  query?: {
    search?: Array<{ title?: string; snippet?: string }>;
    prefixsearch?: Array<{ title?: string }>;
  };
}

interface DoajBibjson {
  title?: string;
  abstract?: string;
  year?: string;
  journal?: { title?: string; language?: string[] };
  author?: Array<{ name?: string }>;
  identifier?: Array<{ type?: string; id?: string }>;
  link?: Array<{ url?: string; type?: string }>;
}

interface DoajSearchResponse {
  results?: Array<{
    id?: string;
    bibjson?: DoajBibjson;
  }>;
}

interface ArchiveSearchResponse {
  response?: {
    docs?: Array<{
      identifier?: string;
      title?: string;
      creator?: string | string[];
      date?: string;
      description?: string | string[];
    }>;
  };
}

interface ArchiveMetadataResponse {
  metadata?: {
    title?: string | string[];
    creator?: string | string[];
    date?: string;
    publisher?: string | string[];
    subject?: string | string[];
    description?: string | string[];
  };
}

interface CrossrefWorkItem {
  DOI?: string;
  URL?: string;
  title?: string[];
  abstract?: string;
  'container-title'?: string[];
  author?: Array<{ given?: string; family?: string }>;
  published?: { 'date-parts'?: number[][] };
}

interface CrossrefResponse {
  message?: {
    items?: CrossrefWorkItem[];
  };
}

interface OpenAlexWork {
  id?: string;
  title?: string;
  publication_year?: number;
  cited_by_count?: number;
  doi?: string;
  open_access?: { oa_url?: string };
  primary_location?: {
    landing_page_url?: string;
    source?: { display_name?: string };
  };
  authorships?: Array<{ author?: { display_name?: string } }>;
  abstract_inverted_index?: Record<string, number[]>;
}

interface OpenAlexResponse {
  results?: OpenAlexWork[];
}

interface OpenLibraryWork {
  key?: string;
  title?: string;
  authors?: Array<{ name?: string }>;
  subject?: string[];
  first_publish_year?: number;
  cover_id?: number;
}

interface OpenLibrarySubjectResponse {
  works?: OpenLibraryWork[];
}

interface OpenLibraryWorkDetailResponse {
  title?: string;
  description?: string | { value?: string };
  first_sentence?: string | { value?: string };
  subjects?: string[];
  excerpts?: Array<{ excerpt?: string; comment?: string }>;
}

interface ArticArtworkItem {
  id: number;
  title?: string;
  artist_display?: string;
  date_display?: string;
  image_id?: string | null;
  medium_display?: string;
  is_public_domain?: boolean;
}

interface ArticDetailResponse {
  data?: ArticArtworkItem & {
    dimensions?: string;
    description?: string | null;
    provenance_text?: string | null;
    publication_history?: string | null;
  };
}

interface ArticSearchResponse {
  data?: ArticArtworkItem[];
}

interface GutendexAuthor {
  name?: string;
}

interface GutendexBook {
  id: number;
  title?: string;
  authors?: GutendexAuthor[];
  subjects?: string[];
  bookshelves?: string[];
  formats?: Record<string, string>;
  download_count?: number;
}

interface GutendexResponse {
  results?: GutendexBook[];
}

async function fetchJsonWithTimeout<T>(url: string): Promise<T | null> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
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

function passesWikiNoiseGates(
  summary: WikiSummaryResponse | null,
  lang: Lang = 'en',
  blockedTerms: string[] = []
): summary is WikiSummaryResponse {
  if (!summary) return false;
  if (summary.type !== 'standard') return false;
  const title = summary.title?.trim() ?? '';
  const extract = summary.extract?.trim() ?? '';
  const minLen = lang === 'zh' ? 50 : 100;
  if (!title || extract.length < minLen) return false;
  if (WIKI_LIST_OR_CAT_RE.test(title)) return false;
  if (WIKI_GEO_STUB_RE.test(extract)) return false;
  return passesNotabilityFilter(title, extract, summary.description ?? '', blockedTerms);
}

function wikiSummaryToCard(summary: WikiSummaryResponse, lang: Lang, domainOverride?: DomainId): LensCard {
  const title = summary.title?.trim() ?? 'Wikipedia';
  const extract = summary.extract?.trim() ?? '';
  const desc = summary.description?.trim();
  const body = desc ? `${desc}\n${extract}` : extract;
  const wikiHost = lang === 'zh' ? 'zh' : 'en';
  const resolvedDomain = domainOverride ?? inferDomain(`${title} ${body}`, 'cognition');
  const rawUrl = summary.content_urls?.desktop?.page;
  const sourceUrl = isValidHttpUrl(rawUrl)
    ? rawUrl
    : `https://${wikiHost}.wikipedia.org/wiki/${encodeURIComponent(title)}`;

  return buildCustomCard({
    title,
    body: trimToSentenceBoundary(body, 520),
    cluster: 'auto',
    domain: resolvedDomain,
    meta: `Wikipedia · ${desc || (lang === 'zh' ? '百科词条' : 'Encyclopedia')}`,
    remoteImageUrl: summary.thumbnail?.source ?? summary.originalimage?.source,
    sourceUrl,
    sourceKind: 'wiki',
    sourceRef: `${wikiHost}:${title}`,
    fullTextZh: detectTextLang(extract) === 'zh' ? extract : undefined,
    fullTextEn: detectTextLang(extract) === 'en' ? extract : undefined,
    isLivePublic: true,
    paceTier: extract.length > 260 ? 'stretch' : 'easy'
  });
}

async function fetchRandomWikiCard(
  lang: Lang,
  targetDomain: CorePublicDomain,
  prefs?: UserPreferences
): Promise<LensCard | null> {
  const wikiHost = lang === 'zh' ? 'zh' : 'en';
  const seeds = lang === 'zh' ? DOMAIN_TOPIC_SEEDS[targetDomain].wikiZh : DOMAIN_TOPIC_SEEDS[targetDomain].wikiEn;
  const unseenSeeds = seeds.filter((s) => !seenKeys.has(`wiki:${s.toLowerCase()}`));
  const topic = pickRandomItem(unseenSeeds.length > 0 ? unseenSeeds : seeds);
  const blocked = prefs?.blockedTerms ?? [];

  const directSummary = await fetchJsonWithTimeout<WikiSummaryResponse>(
    `https://${wikiHost}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`
  );
  if (passesWikiNoiseGates(directSummary, lang, blocked)) {
    const key = `wiki:${(directSummary.title ?? topic).toLowerCase()}`;
    if (!seenKeys.has(key)) {
      rememberSeen(key, targetDomain, 'wiki');
      return wikiSummaryToCard(directSummary, lang, targetDomain);
    }
  }

  // Random batch fallback with langlinks notability check so obscure biographies/officials are filtered out
  const batchUrl = `https://${wikiHost}.wikipedia.org/w/api.php?action=query&generator=random&grnnamespace=0&grnlimit=8&prop=extracts|pageimages|info|langlinks&inprop=url&exintro=1&explaintext=1&pithumbsize=600&lllimit=20&format=json&origin=*`;
  const batch = await fetchJsonWithTimeout<WikiBatchResponse>(batchUrl);
  const pages = batch?.query?.pages ? Object.values(batch.query.pages) : [];
  const minLen = lang === 'zh' ? 55 : 100;

  const cleanPages = pages.filter((p) => {
    const title = p.title?.trim() ?? '';
    const extract = p.extract?.trim() ?? '';
    if (!title || extract.length < minLen) return false;
    if (WIKI_LIST_OR_CAT_RE.test(title)) return false;
    if (WIKI_GEO_STUB_RE.test(extract)) return false;
    if (!passesNotabilityFilter(title, extract, '', blocked)) return false;
    // If biographical entry, require notable global coverage (>= 8 Wikipedia language editions)
    if (BIO_PERSON_RE.test(extract) && (p.langlinks?.length ?? 0) < 8) return false;
    return !seenKeys.has(`wiki:${title.toLowerCase()}`);
  });

  if (cleanPages.length > 0) {
    const picked = pickRandomItem(cleanPages);
    const card = wikiSummaryToCard(
      {
        type: 'standard',
        title: picked.title,
        extract: picked.extract,
        thumbnail: picked.thumbnail,
        content_urls: picked.fullurl ? { desktop: { page: picked.fullurl } } : undefined
      },
      lang
    );
    rememberSeen(`wiki:${(picked.title ?? '').toLowerCase()}`, card.domain, 'wiki');
    return card;
  }

  return null;
}

async function fetchWikisourceCard(
  lang: Lang,
  targetDomain: CorePublicDomain,
  prefs?: UserPreferences
): Promise<LensCard | null> {
  const host = lang === 'zh' ? 'zh' : 'en';
  const seeds =
    lang === 'zh' ? DOMAIN_TOPIC_SEEDS[targetDomain].wikisourceZh : DOMAIN_TOPIC_SEEDS[targetDomain].wikisourceEn;
  const query = pickRandomItem(seeds);
  const blocked = prefs?.blockedTerms ?? [];

  // Drill into concrete chapter subpages first so we never emit root book TOC/directory pages
  const prefixUrl = `https://${host}.wikisource.org/w/api.php?action=query&list=prefixsearch&pssearch=${encodeURIComponent(
    `${query}/`
  )}&pslimit=14&format=json&origin=*`;
  const prefixRes = await fetchJsonWithTimeout<WikisourceSearchResponse>(prefixUrl);
  const subpages = (prefixRes?.query?.prefixsearch ?? [])
    .map((item) => item.title?.trim() ?? '')
    .filter(
      (title) =>
        title.includes('/') &&
        !WIKISOURCE_FRONTMATTER_RE.test(title) &&
        !TOC_TITLE_RE.test(title) &&
        !seenKeys.has(`ws:${title.toLowerCase()}`)
    );

  let candidates = [...subpages].sort(() => Math.random() - 0.5).slice(0, 4);

  if (candidates.length === 0) {
    const searchUrl = `https://${host}.wikisource.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      query
    )}&srlimit=8&format=json&origin=*`;
    const searchRes = await fetchJsonWithTimeout<WikisourceSearchResponse>(searchUrl);
    candidates = (searchRes?.query?.search ?? [])
      .map((item) => item.title?.trim() ?? '')
      .filter(
        (title) =>
          Boolean(title) &&
          !WIKISOURCE_FRONTMATTER_RE.test(title) &&
          !TOC_TITLE_RE.test(title) &&
          !seenKeys.has(`ws:${title.toLowerCase()}`)
      )
      .slice(0, 4);
  }

  for (const pickedTitle of candidates) {
    const extractUrl = `https://${host}.wikisource.org/w/api.php?action=query&titles=${encodeURIComponent(
      pickedTitle
    )}&prop=extracts|info&inprop=url&explaintext=1&exchars=5000&redirects=1&format=json&origin=*`;
    const detail = await fetchJsonWithTimeout<WikiBatchResponse>(extractUrl);
    const pages = detail?.query?.pages ? Object.values(detail.query.pages) : [];
    const page = pages.find((p) => p.title && (p.extract?.trim().length ?? 0) >= 180);
    if (!page || !page.title || !page.extract) continue;

    const title = page.title.trim();
    const fullExtract = page.extract.trim();
    if (isTocOrCatalogText(title, fullExtract)) continue;
    if (!passesNotabilityFilter(title, fullExtract, '', blocked)) continue;

    const preview = trimToSentenceBoundary(fullExtract, 520);
    rememberSeen(`ws:${title.toLowerCase()}`, targetDomain, 'wikisource');

    return buildCustomCard({
      title,
      body: preview,
      cluster: 'auto',
      domain: targetDomain,
      meta: lang === 'zh' ? '维基文库 · 原典选段' : 'Wikisource · Primary Passage',
      sourceUrl: page.fullurl || `https://${host}.wikisource.org/wiki/${encodeURIComponent(title)}`,
      sourceKind: 'wikisource',
      sourceRef: `${host}:${title}`,
      fullTextZh: detectTextLang(fullExtract) === 'zh' ? fullExtract : undefined,
      fullTextEn: detectTextLang(fullExtract) === 'en' ? fullExtract : undefined,
      isLivePublic: true,
      paceTier: 'deep'
    });
  }

  return null;
}

function resolveDoajSourceUrl(id: string | undefined, bib: DoajBibjson): string | undefined {
  const fulltextLink = bib.link?.find((l) => l.type === 'fulltext' && isValidHttpUrl(l.url))?.url;
  if (fulltextLink) return fulltextLink.trim();
  const anyLink = bib.link?.find((l) => isValidHttpUrl(l.url))?.url;
  if (anyLink) return anyLink.trim();
  const doiId = bib.identifier?.find((item) => item.type?.toLowerCase() === 'doi' && item.id?.trim())?.id?.trim();
  if (doiId) {
    return doiId.startsWith('http') ? doiId : `https://doi.org/${doiId.replace(/^doi:\s*/i, '')}`;
  }
  if (id) return `https://doaj.org/article/${encodeURIComponent(id)}`;
  return undefined;
}

function resolveDoajLanguageOk(bib: DoajBibjson, title: string, abs: string): boolean {
  const langs = bib.journal?.language?.map((l) => l.toUpperCase()) ?? [];
  if (langs.length > 0 && !langs.some((l) => l === 'EN' || l === 'ENG' || l === 'ZH' || l === 'ZHO')) {
    return false;
  }
  return isReadableZhOrEn(`${title} ${abs}`);
}

async function fetchDoajArticleCard(
  targetDomain: CorePublicDomain,
  prefs?: UserPreferences
): Promise<LensCard | null> {
  const rawTopic = pickRandomItem(DOMAIN_TOPIC_SEEDS[targetDomain].doajQuery);
  const terms = rawTopic
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean)
    .join(' AND ');
  const scopedQuery = `bibjson.abstract:(${terms}) AND bibjson.journal.language:EN`;
  const page = 1 + Math.floor(Math.random() * 4);
  const url = `https://doaj.org/api/search/articles/${encodeURIComponent(scopedQuery)}?pageSize=10&page=${page}`;
  const payload = await fetchJsonWithTimeout<DoajSearchResponse>(url);
  const items = payload?.results ?? [];
  const blocked = prefs?.blockedTerms ?? [];

  const valid = items.filter((item) => {
    const bib = item.bibjson;
    const title = bib?.title?.trim() ?? '';
    const abs = bib?.abstract ? stripXmlHtml(bib.abstract) : '';
    if (!bib || !title || abs.length < 240) return false;
    if (isTruncatedFragment(abs)) return false;
    if (!resolveDoajLanguageOk(bib, title, abs)) return false;
    if (!isValidHttpUrl(resolveDoajSourceUrl(item.id, bib))) return false;
    if (seenKeys.has(`doaj:${(item.id ?? title).toLowerCase()}`)) return false;
    return passesNotabilityFilter(title, abs, bib.journal?.title ?? '', blocked);
  });
  if (valid.length === 0) return null;

  const picked = pickRandomItem(valid);
  const bib = picked.bibjson!;
  const title = bib.title!.trim();
  const fullAbs = stripXmlHtml(bib.abstract!);
  const journal = bib.journal?.title?.trim() || 'DOAJ Journal';
  const year = bib.year ? ` (${bib.year})` : '';
  const sourceUrl = resolveDoajSourceUrl(picked.id, bib);
  if (!isValidHttpUrl(sourceUrl)) return null;

  const authors = (bib.author ?? [])
    .map((a) => a.name?.trim())
    .filter((n): n is string => Boolean(n))
    .slice(0, 3)
    .join(', ');
  const fullText = [
    authors ? `Authors: ${authors}` : '',
    `Journal: ${journal}${year}`,
    `Source: ${sourceUrl}`,
    '',
    fullAbs
  ]
    .filter((line, idx) => line || idx === 3)
    .join('\n')
    .trim();

  rememberSeen(`doaj:${(picked.id ?? title).toLowerCase()}`, targetDomain, 'doaj');

  return buildCustomCard({
    title,
    body: trimToSentenceBoundary(fullAbs, 520),
    cluster: 'auto',
    domain: targetDomain,
    meta: `DOAJ 期刊 · ${journal}${year}`,
    sourceUrl,
    sourceKind: 'doaj',
    sourceRef: picked.id,
    fullTextEn: fullText,
    isLivePublic: true,
    paceTier: 'stretch'
  });
}

async function fetchArchivePeriodicalCard(
  targetDomain: CorePublicDomain,
  prefs?: UserPreferences
): Promise<LensCard | null> {
  const query = pickRandomItem(DOMAIN_TOPIC_SEEDS[targetDomain].archiveQuery);
  const page = 1 + Math.floor(Math.random() * 4);
  const q = `mediatype:texts AND (collection:magazine_rack OR collection:periodicals) AND (${query})`;
  const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(
    q
  )}&fl[]=identifier,title,creator,date,description&rows=10&page=${page}&output=json`;
  const payload = await fetchJsonWithTimeout<ArchiveSearchResponse>(url);
  const docs = payload?.response?.docs ?? [];
  const blocked = prefs?.blockedTerms ?? [];

  const valid = docs.filter((d) => {
    if (!d.identifier || !d.title) return false;
    const descRaw = Array.isArray(d.description) ? d.description.join(' ') : (d.description ?? '');
    const clean = stripXmlHtml(descRaw);
    if (clean.length < 140) return false;
    if (isTocOrCatalogText(d.title, clean)) return false;
    if (!isReadableZhOrEn(`${d.title} ${clean}`)) return false;
    if (seenKeys.has(`ia:${d.identifier}`)) return false;
    return passesNotabilityFilter(d.title, clean, '', blocked);
  });
  if (valid.length === 0) return null;

  const picked = pickRandomItem(valid);
  const id = picked.identifier!;
  const title = picked.title!.trim();
  const creator = Array.isArray(picked.creator) ? picked.creator.join(', ') : (picked.creator ?? '');
  const descRaw = Array.isArray(picked.description)
    ? picked.description.join('\n')
    : (picked.description ?? '');
  const cleanDesc = stripXmlHtml(descRaw);
  const date = picked.date?.slice(0, 10) ?? '';
  const body = [creator ? `Publisher / Creator: ${creator}` : '', cleanDesc]
    .filter(Boolean)
    .join('\n');

  rememberSeen(`ia:${id}`, targetDomain, 'archive');

  return buildCustomCard({
    title,
    body: trimToSentenceBoundary(body, 520),
    cluster: 'auto',
    domain: targetDomain,
    meta: `报刊档案 · ${date || creator || 'Internet Archive'}`,
    remoteImageUrl: `https://archive.org/services/img/${encodeURIComponent(id)}`,
    sourceUrl: `https://archive.org/details/${encodeURIComponent(id)}`,
    sourceKind: 'archive',
    sourceRef: id,
    fullTextEn: body,
    isLivePublic: true,
    paceTier: 'stretch'
  });
}

async function fetchCrossrefCard(
  targetDomain: CorePublicDomain,
  prefs?: UserPreferences,
  targetCluster?: ClusterId
): Promise<LensCard | null> {
  const mechSeed = targetCluster ? MECHANISM_LIVE_SEEDS[targetCluster] : undefined;
  const query = mechSeed
    ? pickRandomItem(mechSeed.crossref)
    : pickRandomItem(DOMAIN_TOPIC_SEEDS[targetDomain].crossrefQuery);
  const url = `https://api.crossref.org/works?query=${encodeURIComponent(
    query
  )}&rows=10&filter=has-abstract:true`;
  const payload = await fetchJsonWithTimeout<CrossrefResponse>(url);
  const items = payload?.message?.items ?? [];
  const blocked = prefs?.blockedTerms ?? [];

  const valid = items.filter((item) => {
    const title = item.title?.[0]?.trim() ?? '';
    const abs = item.abstract ? cleanAcademicProse(stripXmlHtml(item.abstract)) : '';
    const candidateUrl = item.URL || (item.DOI ? `https://doi.org/${item.DOI}` : undefined);
    if (!title || abs.length < 240) return false;
    if (isTruncatedFragment(abs)) return false;
    if (!isReadableZhOrEn(`${title} ${abs}`)) return false;
    if (!isValidHttpUrl(candidateUrl)) return false;
    const key = `cr:${(item.DOI ?? title).toLowerCase()}`;
    if (seenKeys.has(key)) return false;
    if (!targetCluster && !inferClusterWithConfidence(`${title} ${abs}`).isConfident) return false;
    return passesNotabilityFilter(title, abs, item['container-title']?.[0] ?? '', blocked);
  });
  if (valid.length === 0) return null;

  const picked = pickRandomItem(valid);
  const title = picked.title![0].trim();
  const abs = cleanAcademicProse(stripXmlHtml(picked.abstract!));
  const venue = picked['container-title']?.[0]?.trim() || 'Academic Journal';
  const year = picked.published?.['date-parts']?.[0]?.[0];
  const sourceUrl = picked.URL || (picked.DOI ? `https://doi.org/${picked.DOI}` : undefined);
  if (!isValidHttpUrl(sourceUrl)) return null;

  const authors = (picked.author ?? [])
    .map((a) => [a.given, a.family].filter(Boolean).join(' ').trim())
    .filter(Boolean)
    .slice(0, 3)
    .join(', ');
  const fullText = [
    authors ? `Authors: ${authors}` : '',
    `Publication: ${venue}${year ? ` (${year})` : ''}`,
    `Source: ${sourceUrl}`,
    '',
    abs
  ]
    .filter((line, idx) => line || idx === 3)
    .join('\n')
    .trim();

  rememberSeen(`cr:${(picked.DOI ?? title).toLowerCase()}`, targetDomain, 'crossref');

  return buildCustomCard({
    title,
    body: trimToSentenceBoundary(abs, 520),
    cluster: targetCluster ?? 'auto',
    domain: targetDomain,
    mediaType: 'paper',
    mechanismTagZh: mechSeed?.tagZh,
    mechanismTagEn: mechSeed?.tagEn,
    linkReasonZh: mechSeed?.reasonZh,
    linkReasonEn: mechSeed?.reasonEn,
    meta: `Crossref 学术论文 · ${venue}${year ? ` · ${year}` : ''}`,
    sourceUrl,
    sourceKind: 'crossref',
    sourceRef: picked.DOI,
    fullTextEn: fullText,
    isLivePublic: true,
    paceTier: 'deep'
  });
}

async function fetchOpenLibraryCard(
  targetDomain: CorePublicDomain,
  prefs?: UserPreferences
): Promise<LensCard | null> {
  const subject = DOMAIN_TOPIC_SEEDS[targetDomain].openLibSubject;
  const offset = Math.floor(Math.random() * 45);
  const url = `https://openlibrary.org/subjects/${encodeURIComponent(subject)}.json?limit=15&offset=${offset}`;
  const payload = await fetchJsonWithTimeout<OpenLibrarySubjectResponse>(url);
  if (!payload?.works) return null;
  const blocked = prefs?.blockedTerms ?? [];

  const valid = payload.works.filter((w) => {
    const title = w.title?.trim();
    if (!title || !w.key) return false;
    const key = `ol:${(w.key ?? title).toLowerCase()}`;
    if (seenKeys.has(key)) return false;
    return passesNotabilityFilter(title, (w.subject ?? []).join(' '), subject, blocked);
  });
  if (valid.length === 0) return null;

  // Probe up to 3 candidates so only books with genuine synopsis/excerpts enter the feed
  const shuffled = [...valid].sort(() => Math.random() - 0.5).slice(0, 3);
  for (const picked of shuffled) {
    const title = picked.title!.trim();
    const workPath = picked.key!.startsWith('/') ? picked.key! : `/works/${picked.key!}`;
    const detail = await fetchJsonWithTimeout<OpenLibraryWorkDetailResponse>(
      `https://openlibrary.org${workPath}.json`
    );
    if (!detail) continue;

    const rawDesc =
      typeof detail.description === 'string' ? detail.description : detail.description?.value;
    const rawFirst =
      typeof detail.first_sentence === 'string' ? detail.first_sentence : detail.first_sentence?.value;
    const excerpts = (detail.excerpts ?? [])
      .map((e) => e.excerpt?.trim())
      .filter((x): x is string => Boolean(x))
      .slice(0, 3);
    const cleanDesc = rawDesc ? stripXmlHtml(rawDesc) : '';
    const richBody = [cleanDesc, ...excerpts].filter(Boolean).join('\n\n');
    if (richBody.length < 100 || !isReadableZhOrEn(`${title} ${richBody}`)) continue;

    const authors = (picked.authors ?? [])
      .map((a) => a.name?.trim())
      .filter((n): n is string => Boolean(n))
      .slice(0, 2)
      .join(', ');
    const topics = (picked.subject ?? []).slice(0, 5).join(' · ');
    const year = picked.first_publish_year ? `First published ${picked.first_publish_year}` : '';
    const fullText = [
      authors ? `Author: ${authors}` : '',
      year,
      topics ? `Subjects: ${topics}` : '',
      rawFirst ? `Opening: ${rawFirst.trim()}` : '',
      '',
      richBody
    ]
      .filter(Boolean)
      .join('\n\n');

    rememberSeen(`ol:${(picked.key ?? title).toLowerCase()}`, targetDomain, 'openlibrary');

    return buildCustomCard({
      title,
      body: trimToSentenceBoundary(richBody, 520),
      cluster: 'auto',
      domain: targetDomain,
      meta: `Open Library 书目 · ${authors || subject}`,
      remoteImageUrl: picked.cover_id ? `https://covers.openlibrary.org/b/id/${picked.cover_id}-M.jpg` : undefined,
      sourceUrl: `https://openlibrary.org${workPath}`,
      sourceKind: 'openlibrary',
      sourceRef: picked.key,
      fullTextEn: fullText,
      isLivePublic: true,
      paceTier: 'stretch'
    });
  }

  return null;
}

async function fetchRandomArticCard(
  lang: Lang,
  targetDomain: CorePublicDomain,
  prefs?: UserPreferences,
  targetCluster?: ClusterId
): Promise<LensCard | null> {
  const mechSeed = targetCluster ? MECHANISM_LIVE_SEEDS[targetCluster] : undefined;
  const query = mechSeed ? pickRandomItem(mechSeed.artic) : DOMAIN_TOPIC_SEEDS[targetDomain].articQuery;
  const page = 1 + Math.floor(Math.random() * 5);
  const url = `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(
    query
  )}&page=${page}&limit=10&fields=id,title,artist_display,date_display,image_id,medium_display,is_public_domain`;
  const payload = await fetchJsonWithTimeout<ArticSearchResponse>(url);
  if (!payload?.data) return null;
  const blocked = prefs?.blockedTerms ?? [];

  const valid = payload.data.filter(
    (item) =>
      Boolean(item.title?.trim()) &&
      Boolean(item.image_id?.trim()) &&
      Boolean(item.medium_display?.trim()) &&
      item.is_public_domain !== false &&
      !seenKeys.has(`artic:${item.id}`) &&
      passesNotabilityFilter(item.title ?? '', item.artist_display ?? '', item.medium_display ?? '', blocked)
  );
  if (valid.length === 0) return null;

  const picked = pickRandomItem(valid);
  const artist = picked.artist_display?.trim() || 'Collection Artist';
  const date = picked.date_display?.trim() || '';
  const medium = picked.medium_display?.trim() || '';
  const body =
    lang === 'zh'
      ? `作者：${artist}${date ? `（${date}）` : ''}。材质与工艺：${medium}。点开可高清查看并读取博物馆溯源说明，观察构图张力、留白对比或纹样结构。`
      : `Artist: ${artist}${date ? ` (${date})` : ''}. Medium: ${medium}. Open full card for museum provenance and examine composition tension, contrast, or lattice pattern.`;
  const museumName = lang === 'zh' ? '芝加哥艺术博物馆' : 'Art Institute of Chicago';
  const cardDomain: DomainId = targetDomain === 'arch' || targetDomain === 'history' ? targetDomain : 'visual';

  rememberSeen(`artic:${picked.id}`, cardDomain, 'artic');

  return buildCustomCard({
    title: picked.title!.trim(),
    body,
    cluster: targetCluster ?? 'auto',
    domain: cardDomain,
    mediaType: 'museum',
    mechanismTagZh: mechSeed?.tagZh ?? '馆藏图像 · 形式构造',
    mechanismTagEn: mechSeed?.tagEn ?? 'Museum Artifact · Formal Structure',
    linkReasonZh: mechSeed?.reasonZh,
    linkReasonEn: mechSeed?.reasonEn,
    meta: `${museumName} · ${date || (lang === 'zh' ? '开放馆藏' : 'Open Collection')}`,
    remoteImageUrl: `https://www.artic.edu/iiif/2/${picked.image_id!.trim()}/full/600,/0/default.jpg`,
    sourceUrl: `https://www.artic.edu/artworks/${picked.id}`,
    sourceKind: 'artic',
    sourceRef: String(picked.id),
    isLivePublic: true,
    paceTier: 'easy'
  });
}


interface ClevelandArtwork {
  id: number;
  title?: string;
  creation_date?: string;
  technique?: string;
  wall_description?: string;
  url?: string;
  creators?: Array<{ description?: string }>;
  images?: { web?: { url?: string } };
}

async function fetchClevelandArtCard(
  lang: Lang,
  targetDomain: CorePublicDomain,
  prefs?: UserPreferences,
  targetCluster?: ClusterId
): Promise<LensCard | null> {
  const mechSeed = targetCluster ? MECHANISM_LIVE_SEEDS[targetCluster] : undefined;
  const query = mechSeed ? pickRandomItem(mechSeed.artic) : DOMAIN_TOPIC_SEEDS[targetDomain].articQuery;
  const skip = Math.floor(Math.random() * 20);
  const url = `https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(
    query
  )}&has_image=1&cc0=1&limit=10&skip=${skip}`;
  const payload = await fetchJsonWithTimeout<{ data?: ClevelandArtwork[] }>(url);
  if (!payload?.data) return null;
  const blocked = prefs?.blockedTerms ?? [];

  const valid = payload.data.filter(
    (item) =>
      Boolean(item.title?.trim()) &&
      Boolean(item.images?.web?.url) &&
      Boolean(item.wall_description && item.wall_description.trim().length >= 85) &&
      !seenKeys.has(`cma:${item.id}`) &&
      passesNotabilityFilter(item.title ?? '', item.wall_description ?? '', item.technique ?? '', blocked)
  );
  if (valid.length === 0) return null;

  const picked = pickRandomItem(valid);
  const artist = picked.creators?.[0]?.description?.trim() || 'Cleveland Collection';
  const desc = cleanAcademicProse(stripXmlHtml(picked.wall_description!));
  const museumName = lang === 'zh' ? '克利夫兰艺术博物馆 (CC0)' : 'Cleveland Museum of Art (CC0)';
  const cardDomain: DomainId = targetDomain === 'arch' || targetDomain === 'history' ? targetDomain : 'visual';

  rememberSeen(`cma:${picked.id}`, cardDomain, 'cleveland');

  return buildCustomCard({
    title: picked.title!.trim(),
    body: trimToSentenceBoundary(
      `${artist}${picked.creation_date ? ` (${picked.creation_date})` : ''} — ${desc}`,
      520
    ),
    cluster: targetCluster ?? 'auto',
    domain: cardDomain,
    mediaType: 'museum',
    mechanismTagZh: mechSeed?.tagZh ?? 'CC0 馆藏 · 形式构造',
    mechanismTagEn: mechSeed?.tagEn ?? 'CC0 Museum Artifact',
    linkReasonZh: mechSeed?.reasonZh,
    linkReasonEn: mechSeed?.reasonEn,
    meta: `${museumName} · ${picked.creation_date || (lang === 'zh' ? '开放馆藏' : 'Open Access')}`,
    remoteImageUrl: picked.images!.web!.url,
    sourceUrl: picked.url || `https://www.clevelandart.org/art/${picked.id}`,
    sourceKind: 'cleveland',
    sourceRef: String(picked.id),
    fullTextEn: `${picked.title}\n${artist} (${picked.creation_date ?? ''})\n${picked.technique ?? ''}\n\n${desc}`,
    isLivePublic: true,
    paceTier: 'easy'
  });
}

async function searchClevelandArt(query: string, lang: Lang): Promise<LensCard[]> {
  const url = `https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(
    query
  )}&has_image=1&cc0=1&limit=6`;
  const payload = await fetchJsonWithTimeout<{ data?: ClevelandArtwork[] }>(url);
  if (!payload?.data) return [];

  const museumName = lang === 'zh' ? '克利夫兰艺术博物馆' : 'Cleveland Museum of Art';
  const cards: LensCard[] = [];
  for (const item of payload.data) {
    const title = item.title?.trim();
    const imgUrl = item.images?.web?.url;
    if (!title || !imgUrl) continue;
    const artist = item.creators?.[0]?.description?.trim() || 'Cleveland Collection';
    const desc = item.wall_description ? cleanAcademicProse(stripXmlHtml(item.wall_description)) : '';
    const body = desc
      ? trimToSentenceBoundary(`${artist} — ${desc}`, 420)
      : [artist, item.creation_date, item.technique].filter(Boolean).join(' · ');

    cards.push(
      buildCustomCard({
        title,
        body: body || title,
        cluster: 'auto',
        domain: 'visual',
        mediaType: 'museum',
        meta: `${museumName} · ${item.creation_date || 'CC0'}`,
        remoteImageUrl: imgUrl,
        sourceUrl: item.url || `https://www.clevelandart.org/art/${item.id}`,
        sourceKind: 'cleveland',
        sourceRef: String(item.id),
        fullTextEn: desc || body,
        isLivePublic: true,
        paceTier: 'easy'
      })
    );
    if (cards.length >= 3) break;
  }
  return cards;
}

interface MetObjectDetail {
  objectID: number;
  isPublicDomain?: boolean;
  primaryImageSmall?: string;
  title?: string;
  artistDisplayName?: string;
  objectDate?: string;
  medium?: string;
  department?: string;
  objectURL?: string;
}

async function fetchMetMuseumCard(
  lang: Lang,
  targetDomain: CorePublicDomain,
  prefs?: UserPreferences,
  targetCluster?: ClusterId
): Promise<LensCard | null> {
  const mechSeed = targetCluster ? MECHANISM_LIVE_SEEDS[targetCluster] : undefined;
  const query = mechSeed ? pickRandomItem(mechSeed.artic) : DOMAIN_TOPIC_SEEDS[targetDomain].articQuery;
  const searchUrl = `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&isPublicDomain=true&q=${encodeURIComponent(
    query
  )}`;
  const searchRes = await fetchJsonWithTimeout<{ objectIDs?: number[] }>(searchUrl);
  const ids = (searchRes?.objectIDs ?? []).filter((id) => !seenKeys.has(`met:${id}`));
  if (ids.length === 0) return null;

  const sampleIds = [...ids].sort(() => Math.random() - 0.5).slice(0, 4);
  const blocked = prefs?.blockedTerms ?? [];

  for (const objId of sampleIds) {
    const obj = await fetchJsonWithTimeout<MetObjectDetail>(
      `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objId}`
    );
    if (!obj || !obj.title?.trim() || !obj.primaryImageSmall?.trim() || obj.isPublicDomain === false) {
      continue;
    }
    const artist = obj.artistDisplayName?.trim() || (obj.department ? `${obj.department} Collection` : 'The Met Collection');
    const date = obj.objectDate?.trim() || '';
    const medium = obj.medium?.trim() || '';
    if (!passesNotabilityFilter(obj.title, artist, medium, blocked)) continue;

    const body =
      lang === 'zh'
        ? `创作者/馆部：${artist}${date ? `（${date}）` : ''}。材质工艺：${medium || '开放馆藏文物'}。观察其结构比例、材质肌理与负空间构图张力。`
        : `Creator / Dept: ${artist}${date ? ` (${date})` : ''}. Medium: ${medium || 'Public-domain artifact'}. Examine structural proportion, surface texture, and negative-space tension.`;
    const museumName = lang === 'zh' ? '大都会艺术博物馆 (Open Access)' : 'The Metropolitan Museum of Art';
    const cardDomain: DomainId = targetDomain === 'arch' || targetDomain === 'history' ? targetDomain : 'visual';

    rememberSeen(`met:${obj.objectID}`, cardDomain, 'met');

    return buildCustomCard({
      title: obj.title.trim(),
      body,
      cluster: targetCluster ?? 'auto',
      domain: cardDomain,
      mediaType: 'museum',
      mechanismTagZh: mechSeed?.tagZh ?? '大都会馆藏 · 形式原型',
      mechanismTagEn: mechSeed?.tagEn ?? 'Met Open Access · Archetype',
      linkReasonZh: mechSeed?.reasonZh,
      linkReasonEn: mechSeed?.reasonEn,
      meta: `${museumName} · ${date || 'Open Access'}`,
      remoteImageUrl: obj.primaryImageSmall.trim(),
      sourceUrl: obj.objectURL || `https://www.metmuseum.org/art/collection/search/${obj.objectID}`,
      sourceKind: 'met',
      sourceRef: String(obj.objectID),
      isLivePublic: true,
      paceTier: 'easy'
    });
  }
  return null;
}

async function searchMetMuseum(query: string, lang: Lang): Promise<LensCard[]> {
  const searchUrl = `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&isPublicDomain=true&q=${encodeURIComponent(
    query
  )}`;
  const searchRes = await fetchJsonWithTimeout<{ objectIDs?: number[] }>(searchUrl);
  const ids = (searchRes?.objectIDs ?? []).slice(0, 4);
  if (ids.length === 0) return [];

  const details = await Promise.all(
    ids.map((id) =>
      fetchJsonWithTimeout<MetObjectDetail>(
        `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
      )
    )
  );

  const museumName = lang === 'zh' ? '大都会艺术博物馆' : 'The Met Museum';
  const cards: LensCard[] = [];
  for (const obj of details) {
    if (!obj || !obj.title?.trim() || !obj.primaryImageSmall?.trim()) continue;
    const artist = obj.artistDisplayName?.trim() || obj.department || 'The Met';
    const body = [artist, obj.objectDate, obj.medium].filter(Boolean).join(' · ');
    cards.push(
      buildCustomCard({
        title: obj.title.trim(),
        body: body || obj.title.trim(),
        cluster: 'auto',
        domain: 'visual',
        mediaType: 'museum',
        meta: `${museumName} · ${obj.objectDate || 'Open Access'}`,
        remoteImageUrl: obj.primaryImageSmall.trim(),
        sourceUrl: obj.objectURL || `https://www.metmuseum.org/art/collection/search/${obj.objectID}`,
        sourceKind: 'met',
        sourceRef: String(obj.objectID),
        isLivePublic: true,
        paceTier: 'easy'
      })
    );
    if (cards.length >= 3) break;
  }
  return cards;
}

function reconstructAbstract(index?: Record<string, number[]>): string {
  if (!index) return '';
  const words: string[] = [];
  for (const [word, positions] of Object.entries(index)) {
    for (const pos of positions) {
      if (pos >= 0 && pos < 1200) {
        words[pos] = word;
      }
    }
  }
  return words.filter(Boolean).join(' ').trim();
}

async function fetchRandomOpenAlexCard(
  lang: Lang,
  targetDomain: CorePublicDomain,
  prefs?: UserPreferences,
  targetCluster?: ClusterId
): Promise<LensCard | null> {
  const mechSeed = targetCluster ? MECHANISM_LIVE_SEEDS[targetCluster] : undefined;
  const searchTopic = mechSeed
    ? pickRandomItem(mechSeed.openalex)
    : pickRandomItem(DOMAIN_TOPIC_SEEDS[targetDomain].openAlex);
  const page = 1 + Math.floor(Math.random() * 4);
  const url = `https://api.openalex.org/works?search=${encodeURIComponent(
    searchTopic
  )}&filter=has_abstract:true,is_oa:true,cited_by_count:>40&per-page=10&page=${page}&select=id,title,publication_year,cited_by_count,doi,open_access,primary_location,authorships,abstract_inverted_index`;
  const payload = await fetchJsonWithTimeout<OpenAlexResponse>(url);
  if (!payload?.results) return null;
  const blocked = prefs?.blockedTerms ?? [];

  const valid = payload.results
    .map((w) => {
      const abs = cleanAcademicProse(reconstructAbstract(w.abstract_inverted_index));
      const sourceUrl =
        w.open_access?.oa_url ||
        w.primary_location?.landing_page_url ||
        w.doi ||
        w.id;
      return { work: w, abs, sourceUrl };
    })
    .filter(
      (item) =>
        Boolean(item.work.title?.trim()) &&
        item.abs.length >= 240 &&
        !isTruncatedFragment(item.abs) &&
        isReadableZhOrEn(`${item.work.title ?? ''} ${item.abs}`) &&
        isValidHttpUrl(item.sourceUrl) &&
        (Boolean(targetCluster) ||
          inferClusterWithConfidence(`${item.work.title ?? ''} ${item.abs}`).isConfident) &&
        !seenKeys.has(`oa:${(item.work.id ?? item.work.title ?? '').toLowerCase()}`) &&
        passesNotabilityFilter(item.work.title ?? '', item.abs, '', blocked)
    );

  if (valid.length === 0) return null;
  const { work, abs, sourceUrl } = pickRandomItem(valid);
  if (!isValidHttpUrl(sourceUrl)) return null;
  const title = work.title!.trim();
  const citeLabel = lang === 'zh' ? '引用' : 'cites';
  const venue = work.primary_location?.source?.display_name?.trim() || '';
  const authors = (work.authorships ?? [])
    .map((a) => a.author?.display_name?.trim())
    .filter((n): n is string => Boolean(n))
    .slice(0, 3)
    .join(', ');

  const fullText = [
    authors ? `Authors: ${authors}` : '',
    venue ? `Venue: ${venue}${work.publication_year ? ` (${work.publication_year})` : ''}` : '',
    `Source: ${sourceUrl}`,
    '',
    abs
  ]
    .filter((line, idx) => line || idx === 3)
    .join('\n')
    .trim();

  rememberSeen(`oa:${(work.id ?? title).toLowerCase()}`, targetDomain, 'openalex');

  return buildCustomCard({
    title,
    body: trimToSentenceBoundary(abs, 520),
    cluster: targetCluster ?? 'auto',
    domain: targetDomain,
    mediaType: 'paper',
    mechanismTagZh: mechSeed?.tagZh,
    mechanismTagEn: mechSeed?.tagEn,
    linkReasonZh: mechSeed?.reasonZh,
    linkReasonEn: mechSeed?.reasonEn,
    meta: `OpenAlex ${lang === 'zh' ? 'OA论文' : 'OA Paper'}${venue ? ` · ${venue}` : ''} · ${work.publication_year ?? ''} · ${work.cited_by_count?.toLocaleString() ?? ''} ${citeLabel}`,
    sourceUrl,
    sourceKind: 'openalex',
    sourceRef: work.id,
    fullTextEn: fullText,
    isLivePublic: true,
    paceTier: 'deep'
  });
}

async function searchWikipedia(query: string, lang: Lang): Promise<LensCard[]> {
  const wikiHost = lang === 'zh' ? 'zh' : 'en';
  const openSearchUrl = `https://${wikiHost}.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(
    query
  )}&limit=5&namespace=0&format=json&origin=*`;

  const openSearch = await fetchJsonWithTimeout<unknown[]>(openSearchUrl);
  if (!Array.isArray(openSearch) || !Array.isArray(openSearch[1])) {
    return [];
  }

  const titles = openSearch[1]
    .filter((t): t is string => typeof t === 'string' && !WIKI_LIST_OR_CAT_RE.test(t))
    .slice(0, 4);

  const summaries = await Promise.all(
    titles.map((title) =>
      fetchJsonWithTimeout<WikiSummaryResponse>(
        `https://${wikiHost}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
      )
    )
  );

  return summaries
    .filter((summary) => passesWikiNoiseGates(summary, lang))
    .map((summary) => wikiSummaryToCard(summary, lang));
}

async function searchArtInstitute(query: string, lang: Lang): Promise<LensCard[]> {
  const url = `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(
    query
  )}&fields=id,title,artist_display,date_display,image_id,medium_display,is_public_domain&limit=8`;
  const payload = await fetchJsonWithTimeout<ArticSearchResponse>(url);
  if (!payload?.data) return [];

  const museumName = lang === 'zh' ? '芝加哥艺术博物馆' : 'Art Institute of Chicago';
  const cards: LensCard[] = [];
  for (const item of payload.data) {
    const title = item.title?.trim();
    const imageId = item.image_id?.trim();
    if (!title || !imageId) continue;
    if (item.is_public_domain === false) continue;

    const artist = item.artist_display?.trim() || 'Unknown Artist';
    const date = item.date_display?.trim() || '';
    const medium = item.medium_display?.trim() || '';
    const body = [artist, date, medium].filter(Boolean).join(' · ');

    cards.push(
      buildCustomCard({
        title,
        body: body || title,
        cluster: 'auto',
        domain: 'visual',
        meta: `${museumName} · ${date || (lang === 'zh' ? '馆藏' : 'Collection')}`,
        remoteImageUrl: `https://www.artic.edu/iiif/2/${imageId}/full/600,/0/default.jpg`,
        sourceUrl: `https://www.artic.edu/artworks/${item.id}`,
        sourceKind: 'artic',
        sourceRef: String(item.id),
        isLivePublic: true,
        paceTier: 'easy'
      })
    );
    if (cards.length >= 4) break;
  }
  return cards;
}

function mapDownloadsToPace(downloadCount: number): PaceTier {
  if (downloadCount > 2000) return 'easy';
  if (downloadCount >= 300) return 'stretch';
  return 'deep';
}

function gutendexBookToCard(book: GutendexBook, domainOverride?: DomainId): LensCard | null {
  const title = book.title?.trim();
  if (!title || GUTENDEX_CATALOG_RE.test(title)) return null;

  const authors = (book.authors ?? [])
    .map((a) => a.name?.trim())
    .filter((name): name is string => Boolean(name))
    .join(', ');
  const topics = [...(book.subjects ?? []), ...(book.bookshelves ?? [])].slice(0, 4).join(' · ');
  const downloads = book.download_count ?? 0;

  const bodyParts = [
    authors ? `Author: ${authors}` : '',
    topics ? `Themes: ${topics}` : '',
    `Public-domain edition (${downloads.toLocaleString()} downloads)`
  ].filter(Boolean);
  const fullBody = bodyParts.join('\n');

  const htmlFormat = book.formats?.['text/html'];
  const sourceUrl = isValidHttpUrl(htmlFormat)
    ? htmlFormat.trim()
    : `https://www.gutenberg.org/ebooks/${book.id}`;

  return buildCustomCard({
    title,
    body: trimToSentenceBoundary(fullBody, 520),
    cluster: 'auto',
    domain: domainOverride ?? inferDomain(`${title} ${topics}`, 'lit'),
    meta: `Gutendex 藏书 · ${authors || 'Public Domain'}`,
    remoteImageUrl: book.formats?.['image/jpeg'],
    sourceUrl,
    sourceKind: 'gutendex',
    sourceRef: String(book.id),
    fullTextEn: `${fullBody}\n\nSource: ${sourceUrl}`,
    isLivePublic: true,
    paceTier: mapDownloadsToPace(downloads)
  });
}

async function searchGutendex(query?: string, domainOverride?: DomainId): Promise<LensCard[]> {
  const url = query
    ? `https://gutendex.com/books/?search=${encodeURIComponent(query)}`
    : domainOverride
      ? `https://gutendex.com/books/?topic=${encodeURIComponent(DOMAIN_TOPIC_SEEDS[domainOverride as CorePublicDomain]?.gutendexTopic || 'philosophy')}`
      : 'https://gutendex.com/books/?sort=popular';

  const payload = await fetchJsonWithTimeout<GutendexResponse>(url);
  if (!payload?.results) return [];

  const cards: LensCard[] = [];
  for (const book of payload.results) {
    const card = gutendexBookToCard(book, domainOverride);
    if (card && !seenKeys.has(`gutendex:${book.id}`)) {
      cards.push(card);
      if (cards.length >= 4) break;
    }
  }
  return cards;
}

export interface FetchKnowledgeOptions {
  targetDomain?: DomainId;
  targetCluster?: ClusterId;
  avoidDomains?: DomainId[];
  preferences?: UserPreferences;
  regionMode?: RegionMode;
  paceTier?: PaceTier;
}

const ALL_CORE_CLUSTERS: ClusterId[] = [
  'noise',
  'gravity',
  'tension',
  'resilience',
  'emergence',
  'perception'
];

async function fetchFromSource(
  source: PublicSourceKind,
  lang: Lang,
  domain: CorePublicDomain,
  prefs?: UserPreferences,
  targetCluster?: ClusterId
): Promise<LensCard | null> {
  switch (source) {
    case 'wiki':
      return fetchRandomWikiCard(lang, domain, prefs);
    case 'wikisource':
      return fetchWikisourceCard(lang, domain, prefs);
    case 'doaj':
      return fetchDoajArticleCard(domain, prefs);
    case 'archive':
      return fetchArchivePeriodicalCard(domain, prefs);
    case 'crossref':
      return fetchCrossrefCard(domain, prefs, targetCluster);
    case 'openlibrary':
      return fetchOpenLibraryCard(domain, prefs);
    case 'openalex':
      return fetchRandomOpenAlexCard(lang, domain, prefs, targetCluster);
    case 'artic':
      return fetchRandomArticCard(lang, domain, prefs, targetCluster);
    case 'cleveland':
      return fetchClevelandArtCard(lang, domain, prefs, targetCluster);
    case 'met':
      return fetchMetMuseumCard(lang, domain, prefs, targetCluster);
    case 'gutendex': {
      const books = await searchGutendex(undefined, domain);
      if (books.length === 0) return null;
      const picked = pickRandomItem(books);
      rememberSeen(`gutendex:${picked.title_en.toLowerCase()}`, picked.domain, 'gutendex');
      return picked;
    }
  }
}

/**
 * Fetches a diverse cross-domain public knowledge card anchored to real mechanism laws and regional network rules.
 */
export async function fetchRandomPublicKnowledge(
  lang: Lang,
  opts: FetchKnowledgeOptions = {}
): Promise<LensCard | null> {
  try {
    const region = opts.regionMode ?? (lang === 'zh' ? 'cn' : 'global');
    const chosenDomain = chooseDiverseDomain(opts.targetDomain, opts.avoidDomains, opts.preferences);
    const chosenCluster =
      opts.targetCluster ?? pickRandomItem(ALL_CORE_CLUSTERS);
    const sourceOrder = buildRotatedSourceOrder(chosenDomain, opts.preferences, region, opts.paceTier);

    for (const source of sourceOrder) {
      const card = await fetchFromSource(source, lang, chosenDomain, opts.preferences, chosenCluster);
      if (card && isCompleteLiveCard(card)) {
        const clustered = { ...card, cluster: opts.targetCluster ?? card.cluster };
        const isMuseum = source === 'artic' || source === 'cleveland' || source === 'met';
        const enriched: LensCard = {
          ...clustered,
          region: clustered.region ?? region,
          mediaType: clustered.mediaType ?? (isMuseum ? 'museum' : ('paper' as MediaType))
        };
        return await translateCardForLang(enriched, lang, region);
      }
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Fetches complete readable prose & optional embed URL for in-page full-text reading.
 */
export async function fetchCardFullText(
  card: LensCard,
  lang: Lang,
  regionMode: RegionMode = 'cn'
): Promise<{ text: string; origText: string; embedUrl?: string; resolvedSourceUrl?: string }> {
  const existingOrig = (card.fullText_en || card.body_en || card.body_zh).trim();
  const cachedFullZh = (card.fullText_zh || '').trim();

  let fetchedRaw = '';
  let embedUrl: string | undefined;
  let resolvedSourceUrl: string | undefined = isValidHttpUrl(card.sourceUrl)
    ? card.sourceUrl
    : undefined;

  if (card.sourceKind === 'wiki' && card.sourceRef?.includes(':')) {
    const [host, ...rest] = card.sourceRef.split(':');
    const title = rest.join(':');
    const url = `https://${host}.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      title
    )}&prop=extracts&exintro=0&explaintext=1&exchars=5500&redirects=1&format=json&origin=*`;
    const res = await fetchJsonWithTimeout<WikiBatchResponse>(url);
    const page = res?.query?.pages ? Object.values(res.query.pages)[0] : undefined;
    fetchedRaw = page?.extract?.trim() ?? '';
    if (!resolvedSourceUrl && title) {
      resolvedSourceUrl = `https://${host}.wikipedia.org/wiki/${encodeURIComponent(title)}`;
    }
  } else if (card.sourceKind === 'wikisource' && card.sourceRef?.includes(':')) {
    const [host, ...rest] = card.sourceRef.split(':');
    const title = rest.join(':');
    const url = `https://${host}.wikisource.org/w/api.php?action=query&titles=${encodeURIComponent(
      title
    )}&prop=extracts&explaintext=1&exchars=6500&redirects=1&format=json&origin=*`;
    const res = await fetchJsonWithTimeout<WikiBatchResponse>(url);
    const page = res?.query?.pages ? Object.values(res.query.pages)[0] : undefined;
    fetchedRaw = page?.extract?.trim() ?? '';
    if (!resolvedSourceUrl && title) {
      resolvedSourceUrl = `https://${host}.wikisource.org/wiki/${encodeURIComponent(title)}`;
    }
  } else if (card.sourceKind === 'openlibrary' && card.sourceRef) {
    const workPath = card.sourceRef.startsWith('/') ? card.sourceRef : `/works/${card.sourceRef}`;
    if (!resolvedSourceUrl) {
      resolvedSourceUrl = `https://openlibrary.org${workPath}`;
    }
    const res = await fetchJsonWithTimeout<OpenLibraryWorkDetailResponse>(
      `https://openlibrary.org${workPath}.json`
    );
    if (res) {
      const desc = typeof res.description === 'string' ? res.description : res.description?.value;
      const first = typeof res.first_sentence === 'string' ? res.first_sentence : res.first_sentence?.value;
      const excerpts = (res.excerpts ?? [])
        .map((e) => e.excerpt?.trim())
        .filter((x): x is string => Boolean(x))
        .slice(0, 3);
      const parts = [
        desc ? stripXmlHtml(desc) : '',
        first ? `Opening: ${first.trim()}` : '',
        ...excerpts,
        res.subjects?.length ? `Topics: ${res.subjects.slice(0, 8).join(' · ')}` : ''
      ].filter(Boolean);
      fetchedRaw = parts.join('\n\n');
    }
  } else if (card.sourceKind === 'archive' && card.sourceRef) {
    embedUrl = `https://archive.org/embed/${encodeURIComponent(card.sourceRef)}`;
    if (!resolvedSourceUrl) {
      resolvedSourceUrl = `https://archive.org/details/${encodeURIComponent(card.sourceRef)}`;
    }
    const res = await fetchJsonWithTimeout<ArchiveMetadataResponse>(
      `https://archive.org/metadata/${encodeURIComponent(card.sourceRef)}`
    );
    const m = res?.metadata;
    if (m) {
      const desc = Array.isArray(m.description) ? m.description.join('\n') : (m.description ?? '');
      const creator = Array.isArray(m.creator) ? m.creator.join(', ') : (m.creator ?? '');
      const subj = Array.isArray(m.subject) ? m.subject.join(' · ') : (m.subject ?? '');
      const parts = [
        creator ? `Creator / Publisher: ${creator}` : '',
        m.date ? `Date: ${m.date}` : '',
        desc ? stripXmlHtml(desc) : '',
        subj ? `Subjects: ${subj}` : ''
      ].filter(Boolean);
      fetchedRaw = parts.join('\n\n');
    }
  } else if (card.sourceKind === 'artic' && card.sourceRef) {
    if (!resolvedSourceUrl) {
      resolvedSourceUrl = `https://www.artic.edu/artworks/${encodeURIComponent(card.sourceRef)}`;
    }
    const res = await fetchJsonWithTimeout<ArticDetailResponse>(
      `https://api.artic.edu/api/v1/artworks/${encodeURIComponent(card.sourceRef)}?fields=title,artist_display,date_display,medium_display,dimensions,description,provenance_text,publication_history`
    );
    const d = res?.data;
    if (d) {
      const parts = [
        [d.artist_display, d.date_display, d.medium_display, d.dimensions].filter(Boolean).join(' · '),
        d.description ? stripXmlHtml(d.description) : '',
        d.provenance_text ? `Provenance: ${stripXmlHtml(d.provenance_text)}` : ''
      ].filter(Boolean);
      fetchedRaw = parts.join('\n\n');
    }
  } else if (card.sourceKind === 'doaj' && card.sourceRef && (!resolvedSourceUrl || isTruncatedFragment(existingOrig) || !card.fullText_en)) {
    const res = await fetchJsonWithTimeout<{ id?: string; bibjson?: DoajBibjson }>(
      `https://doaj.org/api/articles/${encodeURIComponent(card.sourceRef)}`
    );
    const bib = res?.bibjson;
    if (bib) {
      const abs = bib.abstract ? stripXmlHtml(bib.abstract) : '';
      const recoveredUrl = resolveDoajSourceUrl(res.id ?? card.sourceRef, bib);
      if (recoveredUrl) resolvedSourceUrl = recoveredUrl;
      const journal = bib.journal?.title?.trim() || 'DOAJ Journal';
      const year = bib.year ? ` (${bib.year})` : '';
      const authors = (bib.author ?? [])
        .map((a) => a.name?.trim())
        .filter((n): n is string => Boolean(n))
        .slice(0, 3)
        .join(', ');
      if (abs) {
        fetchedRaw = [
          authors ? `Authors: ${authors}` : '',
          `Journal: ${journal}${year}`,
          resolvedSourceUrl ? `Source: ${resolvedSourceUrl}` : '',
          '',
          abs
        ]
          .filter(Boolean)
          .join('\n\n');
      }
    }
  } else if (card.sourceKind === 'crossref' && card.sourceRef && (!resolvedSourceUrl || isTruncatedFragment(existingOrig) || !card.fullText_en)) {
    const res = await fetchJsonWithTimeout<{ message?: CrossrefWorkItem }>(
      `https://api.crossref.org/works/${encodeURIComponent(card.sourceRef)}`
    );
    const m = res?.message;
    if (m) {
      const abs = m.abstract ? stripXmlHtml(m.abstract) : '';
      const candidateUrl = m.URL || (m.DOI ? `https://doi.org/${m.DOI}` : undefined);
      if (isValidHttpUrl(candidateUrl)) resolvedSourceUrl = candidateUrl;
      const venue = m['container-title']?.[0]?.trim() || 'Academic Journal';
      const year = m.published?.['date-parts']?.[0]?.[0];
      const authors = (m.author ?? [])
        .map((a) => [a.given, a.family].filter(Boolean).join(' ').trim())
        .filter(Boolean)
        .slice(0, 3)
        .join(', ');
      if (abs) {
        fetchedRaw = [
          authors ? `Authors: ${authors}` : '',
          `Publication: ${venue}${year ? ` (${year})` : ''}`,
          resolvedSourceUrl ? `Source: ${resolvedSourceUrl}` : '',
          '',
          abs
        ]
          .filter(Boolean)
          .join('\n\n');
      }
    }
  } else if (card.sourceKind === 'openalex' && card.sourceRef && (!resolvedSourceUrl || isTruncatedFragment(existingOrig) || !card.fullText_en)) {
    const workId = card.sourceRef.replace(/^https?:\/\/openalex\.org\//i, '');
    const work = await fetchJsonWithTimeout<OpenAlexWork>(
      `https://api.openalex.org/works/${encodeURIComponent(workId)}?select=id,title,publication_year,cited_by_count,doi,open_access,primary_location,authorships,abstract_inverted_index`
    );
    if (work) {
      const abs = reconstructAbstract(work.abstract_inverted_index);
      const candidateUrl =
        work.open_access?.oa_url ||
        work.primary_location?.landing_page_url ||
        work.doi ||
        work.id;
      if (isValidHttpUrl(candidateUrl)) resolvedSourceUrl = candidateUrl;
      const venue = work.primary_location?.source?.display_name?.trim() || '';
      const authors = (work.authorships ?? [])
        .map((a) => a.author?.display_name?.trim())
        .filter((n): n is string => Boolean(n))
        .slice(0, 3)
        .join(', ');
      if (abs) {
        fetchedRaw = [
          authors ? `Authors: ${authors}` : '',
          venue ? `Venue: ${venue}${work.publication_year ? ` (${work.publication_year})` : ''}` : '',
          resolvedSourceUrl ? `Source: ${resolvedSourceUrl}` : '',
          '',
          abs
        ]
          .filter(Boolean)
          .join('\n\n');
      }
    }
  }

  const origText = (fetchedRaw.length >= existingOrig.length ? fetchedRaw : existingOrig || fetchedRaw || card.body_zh).trim();
  const srcLang = detectTextLang(origText);

  if (lang === srcLang) {
    return { text: origText, origText, embedUrl, resolvedSourceUrl };
  }

  // Only short-circuit with cached fullText_zh if it is genuinely full-length and un-truncated
  if (
    lang === 'zh' &&
    cachedFullZh &&
    !isTruncatedFragment(cachedFullZh) &&
    !fetchedRaw &&
    cachedFullZh.length >= origText.length * 0.45
  ) {
    return { text: cachedFullZh, origText, embedUrl, resolvedSourceUrl };
  }

  const sliceToTranslate = trimToSentenceBoundary(origText, 3600);
  const translated = await translateText(sliceToTranslate, srcLang, lang, regionMode);
  return {
    text: translated || cachedFullZh || origText,
    origText,
    embedUrl,
    resolvedSourceUrl
  };
}

/**
 * Searches Wikipedia, Art Institute of Chicago, DOAJ, and Gutendex concurrently with 12s timeouts and translates top matches.
 */
export async function searchPublicKnowledge(
  query: string,
  lang: Lang,
  regionMode: RegionMode = 'cn'
): Promise<LensCard[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  try {
    const openAlexTask = fetchJsonWithTimeout<OpenAlexResponse>(
      `https://api.openalex.org/works?search=${encodeURIComponent(
        trimmed
      )}&filter=has_abstract:true,is_oa:true&per-page=6&select=id,title,publication_year,cited_by_count,doi,open_access,primary_location,authorships,abstract_inverted_index`
    ).then((payload) => {
      const list: LensCard[] = [];
      for (const w of payload?.results ?? []) {
        const title = w.title?.trim();
        const abs = cleanAcademicProse(reconstructAbstract(w.abstract_inverted_index));
        const sourceUrl =
          w.open_access?.oa_url ||
          w.primary_location?.landing_page_url ||
          w.doi ||
          w.id;
        if (!title || abs.length < 180 || isTruncatedFragment(abs) || !isValidHttpUrl(sourceUrl)) {
          continue;
        }
        const venue = w.primary_location?.source?.display_name?.trim() || 'OpenAlex OA';
        list.push(
          buildCustomCard({
            title,
            body: trimToSentenceBoundary(abs, 480),
            cluster: 'auto',
            domain: inferDomain(`${title} ${abs}`, 'cognition'),
            mediaType: 'paper',
            region: regionMode,
            meta: `OpenAlex 论文 · ${venue}${w.publication_year ? ` · ${w.publication_year}` : ''}`,
            sourceUrl,
            sourceKind: 'openalex',
            sourceRef: w.id,
            fullTextEn: `Venue: ${venue}\nSource: ${sourceUrl}\n\n${abs}`,
            isLivePublic: true,
            paceTier: 'deep'
          })
        );
      }
      return list;
    });

    const clevelandTask = searchClevelandArt(trimmed, lang);
    const metTask = searchMetMuseum(trimmed, lang);
    const articTask = searchArtInstitute(trimmed, lang);

    const wikiTask =
      regionMode === 'global' ? searchWikipedia(trimmed, lang) : Promise.resolve<LensCard[]>([]);
    const gutendexTask =
      regionMode === 'global' ? searchGutendex(trimmed) : Promise.resolve<LensCard[]>([]);
    const doajTask =
      regionMode === 'global'
        ? fetchJsonWithTimeout<DoajSearchResponse>(
            `https://doaj.org/api/search/articles/${encodeURIComponent(trimmed)}?pageSize=5`
          ).then((payload) => {
            const list: LensCard[] = [];
            for (const item of payload?.results ?? []) {
              const bib = item.bibjson;
              const t = bib?.title?.trim();
              const abs = bib?.abstract ? cleanAcademicProse(stripXmlHtml(bib.abstract)) : '';
              if (!bib || !t || abs.length < 180) continue;
              if (isTruncatedFragment(abs)) continue;
              if (!resolveDoajLanguageOk(bib, t, abs)) continue;
              const sourceUrl = resolveDoajSourceUrl(item.id, bib);
              if (!isValidHttpUrl(sourceUrl)) continue;
              const journal = bib.journal?.title?.trim() || 'DOAJ Journal';
              const year = bib.year ? ` (${bib.year})` : '';
              list.push(
                buildCustomCard({
                  title: t,
                  body: trimToSentenceBoundary(abs, 520),
                  cluster: 'auto',
                  domain: inferDomain(`${t} ${abs}`, 'cognition'),
                  mediaType: 'paper',
                  region: 'global',
                  meta: `DOAJ 期刊 · ${journal}${year}`,
                  sourceUrl,
                  sourceKind: 'doaj',
                  sourceRef: item.id,
                  fullTextEn: `Journal: ${journal}${year}\nSource: ${sourceUrl}\n\n${abs}`,
                  isLivePublic: true,
                  paceTier: 'stretch'
                })
              );
            }
            return list;
          })
        : Promise.resolve<LensCard[]>([]);

    const [oaRes, cmaRes, metRes, articRes, wikiRes, doajRes, gutendexRes] =
      await Promise.allSettled([
        openAlexTask,
        clevelandTask,
        metTask,
        articTask,
        wikiTask,
        doajTask,
        gutendexTask
      ]);

    const merged: LensCard[] = [
      ...(oaRes.status === 'fulfilled' ? oaRes.value : []),
      ...(cmaRes.status === 'fulfilled' ? cmaRes.value : []),
      ...(metRes.status === 'fulfilled' ? metRes.value : []),
      ...(articRes.status === 'fulfilled' ? articRes.value : []),
      ...(wikiRes.status === 'fulfilled' ? wikiRes.value : []),
      ...(doajRes.status === 'fulfilled' ? doajRes.value : []),
      ...(gutendexRes.status === 'fulfilled' ? gutendexRes.value : [])
    ];

    const seen = new Set<string>();
    const deduped = merged.filter((card) => {
      const key = `${card.title_zh.toLowerCase()}::${card.sourceUrl ?? ''}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return (
        isCompleteLiveCard(card) &&
        passesNotabilityFilter(card.title_zh, card.body_zh, card.meta)
      );
    });

    const headTranslated = await Promise.all(
      deduped.slice(0, 6).map((card) => translateCardForLang(card, lang, regionMode))
    );
    return [...headTranslated, ...deduped.slice(6)];
  } catch {
    return [];
  }
}
