import type { Lang } from '../types/lens';

export const I18N: Record<Lang, {
  brand: string;
  brandSub: string;
  cmdTrigger: string;
  paces: { easy: string; stretch: string; deep: string };
  paceHints: { easy: string; stretch: string; deep: string };
  regionBtn: { cn: string; global: string };
  regionHints: { cn: string; global: string };
  cardKinds: { law: string; expansion: string; counter: string };
  mediaTypes: Record<string, string>;
  bridgeLabel: string;
  anchorLawLabel: string;
  derivePairBtn: string;
  derivedPairNotice: string;
  langBtn: string;
  spaces: { browse: string; map: string; sparks: string; add: string };
  clusters: {
    all: string;
    noise: string;
    gravity: string;
    tension: string;
    resilience: string;
    emergence: string;
    perception: string;
    custom: string;
  };
  domains: Record<string, string>;
  domainAll: string;
  filterBtn: string;
  filterClear: string;
  filterClusterLabel: string;
  filterDomainLabel: string;
  jumpField: string;
  jumpingField: string;
  shortcutsTitle: string;
  shortcuts: Array<[string, string]>;
  statusLit: string;
  statusSaved: string;
  statusReset: string;
  statusHints: string;
  bilingual: string;
  viewGrid: string;
  viewFocus: string;
  backToGrid: string;
  shuffleBatch: string;
  openCard: string;
  quickCompare: string;
  demoTags: { audio: string; interactive: string; diagram: string };
  stealLabel: string;
  skip: string;
  save: string;
  saved: string;
  next: string;
  readFull: string;
  readAbstractAndSource: string;
  bookmark: string;
  bookmarked: string;
  bookmarksTab: string;
  dismiss: string;
  deepSameDomain: string;
  leapSameDim: string;
  fetchLive: string;
  fetchingLive: string;
  offlineHint: string;
  sourceLink: string;
  expandOrigin: string;
  expandCross: string;
  expandCounter: string;
  swapCross: string;
  whyHead: { origin: string; cross: string; counter: string };
  follow: string;
  flipBackPrimary: string;
  swipeHint: string;
  reader: {
    loading: string;
    translating: string;
    modeZh: string;
    modeOrig: string;
    modeBi: string;
    restoredAt: string;
    savedProgress: string;
    openExternal: string;
    close: string;
    noExtraText: string;
    archiveEmbed: string;
    textView: string;
    sourceSection: string;
    abstractOnlyNote: string;
    openFullPaper: string;
    openSource: string;
  };
  dismissToast: {
    removed: string;
    undo: string;
    blockSource: string;
    blockBio: string;
  };
  map: {
    hint: string;
    legendLit: string;
    legendUnlit: string;
    legendSaved: string;
    legendAnti: string;
  };
  sparks: {
    title: string;
    empty: string;
    notePh: string;
    copyMd: string;
    downloadMd: string;
    exportJson: string;
    importJson: string;
    importOk: string;
    copied: string;
    resume: string;
    remove: string;
    syncBtn: string;
    syncTitle: string;
    lastBackup: string;
    neverBackedUp: string;
    localFileTitle: string;
    localFileDesc: string;
    localFileBound: string;
    bindFileBtn: string;
    writeNowBtn: string;
    unbindFileBtn: string;
    localFileSaved: string;
    webdavTitle: string;
    webdavUrlPh: string;
    webdavUserPh: string;
    webdavPassPh: string;
    webdavAuto: string;
    webdavPush: string;
    webdavPull: string;
    webdavPushOk: string;
    webdavPullOk: string;
    webdavCorsHint: string;
  };
  palette: {
    tabSearch: string;
    tabCapture: string;
    searchPh: string;
    onlineSearchBtn: string;
    searchingOnline: string;
    onlineSection: string;
    addOnlineCard: string;
    noMatch: string;
    clusterLabel: string;
    autoMatch: string;
    deriveTwinLabel: string;
    deriveTwinDesc: string;
    titlePh: string;
    bodyPh: string;
    createTextBtn: string;
    dropHint: string;
    chooseFile: string;
  };
  demos: {
    ditherHarsh: string;
    ditherSmooth: string;
    midiDead: string;
    midiHuman: string;
    dom7Hang: string;
    dom7Resolve: string;
    grainLabel: string;
    grainRaw: string;
    grainDragHint: string;
    bridgeLoadLabel: string;
    bridgeLoose: string;
    bridgeTight: string;
    bridgeDragHint: string;
    slimeStages: [string, string, string];
    playLocalAudio: string;
    stopAudio: string;
  };
}> = {
  zh: {
    brand: '透镜',
    brandSub: 'LENS',
    cmdTrigger: '搜索概念、查免墙资源库，或导入文件...',
    paces: { easy: '浅滩', stretch: '拓展', deep: '深潜' },
    paceHints: {
      easy: '浅滩 · 轻盈跨界扫图、博物馆艺术与感官直觉',
      stretch: '拓展 · 跨学科同构映射与认知边界延伸',
      deep: '深潜 · 底层规律公式、原典论文与边界反例'
    },
    regionBtn: { cn: '国内直连', global: '国际多语' },
    regionHints: {
      cn: '国内直连模式 · 已优先路由故宫/书格/科普中国/克利夫兰与大都会博物馆/OpenAlex 等免翻墙高质量资源',
      global: '国际多语模式 · 已开启维基原典/Aeon/Quanta/e国宝/Gallica/J-STAGE/DOAJ 全网资源'
    },
    cardKinds: { law: '底层规律', expansion: '认知拓展', counter: '反面照镜' },
    mediaTypes: {
      website: '网站',
      magazine: '杂志',
      book: '书籍',
      paper: '论文',
      column: '专栏',
      music: '音乐',
      painting: '绘画',
      video: '视频',
      museum: '博物馆',
      concept: '规律'
    },
    bridgeLabel: '同构桥',
    anchorLawLabel: '锚定规律',
    derivePairBtn: '派生规律+拓展卡',
    derivedPairNotice: '已基于底层机制双生派生「底层规律卡 + 认知拓展卡」并锚定星图',
    langBtn: 'EN',
    spaces: { browse: '发现', map: '星图', sparks: '灵感', add: '记一条' },
    clusters: {
      all: '全部',
      noise: '可控噪声',
      gravity: '借力自锁',
      tension: '悬留张力',
      resilience: '黏菌韧性',
      emergence: '涌现演化',
      perception: '感知错觉',
      custom: '我的输入'
    },
    domains: {
      bio: '生物',
      audio: '音频',
      visual: '视觉',
      arch: '建筑',
      film: '叙事',
      eng: '工程',
      cognition: '认知',
      music: '音乐',
      physics: '物理',
      philosophy: '哲学',
      lit: '文学',
      math: '数学',
      history: '历史',
      custom: '笔记'
    },
    domainAll: '全领域混排',
    filterBtn: '筛选',
    filterClear: '清空筛选',
    filterClusterLabel: '底层机制',
    filterDomainLabel: '学科领域',
    jumpField: '跳去陌生领域',
    jumpingField: '跨界跃迁中...',
    shortcutsTitle: '快捷键',
    shortcuts: [
      ['Tab', '切换 发现 / 星图'],
      ['⌘K / Ctrl+K', '打开搜索与投喂'],
      ['→ / Space', '下一条 / 全页换一批'],
      ['1 / 2 / 3', '发现 / 星图 / 灵感'],
      ['Esc', '收起对照卡或弹窗']
    ],
    statusLit: '已点亮',
    statusSaved: '本地离线自动保存',
    statusReset: '重置演示',
    statusHints: 'Tab 星图 · ⌘K 搜索/导入 · → 换一批 · Esc 返回',
    bilingual: '双语',
    viewGrid: '10卡全屏',
    viewFocus: '单卡精读',
    backToGrid: '← 返回 10 卡全屏',
    shuffleBatch: '换一批',
    openCard: '展开精读',
    quickCompare: '跨界对照',
    demoTags: { audio: '可试听', interactive: '可互动', diagram: '结构图' },
    stealLabel: '迁移启发',
    skip: '跳过',
    save: '存灵感',
    saved: '已存',
    next: '下一条 →',
    readFull: '展开全文',
    readAbstractAndSource: '完整摘要与出处',
    bookmark: '书签',
    bookmarked: '已加书签',
    bookmarksTab: '书签',
    dismiss: '不感兴趣',
    deepSameDomain: '↓ 同领域深潜',
    leapSameDim: '→ 同维度跨领域',
    fetchLive: '捞一条真实公版新知',
    fetchingLive: '正在过滤捞取...',
    offlineHint: '当前离线或接口超时，已保持本地高质量库畅读',
    sourceLink: '原出处 ↗',
    expandOrigin: '↓ 挖深源头',
    expandCross: '→ 跨界同构',
    expandCounter: '⇄ 反面照镜',
    swapCross: '换一个跨界',
    whyHead: { origin: '原理源头', cross: '跨界同构 · 同一招', counter: '反面照镜' },
    follow: '顺着这张继续 →',
    flipBackPrimary: '↑ 点此切回原卡对照',
    swipeHint: '上下自由滚动阅读 · 左滑下一条 / 右滑返回',
    reader: {
      loading: '正在本页拉取完整正文...',
      translating: '正在翻译全文...',
      modeZh: '中文',
      modeOrig: '原文',
      modeBi: '双语对照',
      restoredAt: '已回到上次阅读位置',
      savedProgress: '阅读进度',
      openExternal: '原网页 ↗',
      close: '收起全文',
      noExtraText: '已展示全部可用正文内容。',
      archiveEmbed: '原刊翻页预览',
      textView: '纯净阅读',
      sourceSection: '出处与原文链接',
      abstractOnlyNote: '该学术文献受原刊版权与页面限制，站内展示完整摘要与引用信息，可直达原刊阅读全文。',
      openFullPaper: '前往原刊读全文 ↗',
      openSource: '查看原出处 ↗'
    },
    dismissToast: {
      removed: '已移除并记录偏好',
      undo: '撤回',
      blockSource: '少推该来源',
      blockBio: '屏蔽普通政要/传记'
    },
    map: {
      hint: '悬停或轻点节点预览脉络，再点进入卡片。',
      legendLit: '实心=已点亮',
      legendUnlit: '空心=待探索',
      legendSaved: '外环=已存灵感',
      legendAnti: '红×=反面照镜'
    },
    sparks: {
      title: '灵感本',
      empty: '还没有存下的灵感，去「发现」点亮几张吧。',
      notePh: '顺手记一句自己的灵感（选填）...',
      copyMd: '复制 Markdown',
      downloadMd: '下载 .md',
      exportJson: '备份 .json',
      importJson: '恢复备份',
      importOk: '已恢复本地备份',
      copied: '已复制',
      resume: '从这张继续探索 →',
      remove: '移出',
      syncBtn: '自动备份 / 同步',
      syncTitle: '本地自动备份与 WebDAV 云同步',
      lastBackup: '最近备份',
      neverBackedUp: '尚未自动备份',
      localFileTitle: '本地同步盘文件（免跨域）',
      localFileDesc: '绑定 OneDrive / iCloud / 坚果云本地文件夹内的 JSON 文件，改动后自动覆盖备份。',
      localFileBound: '已绑定文件',
      bindFileBtn: '选择备份文件',
      writeNowBtn: '立即写入',
      unbindFileBtn: '解除绑定',
      localFileSaved: '已写入同步文件',
      webdavTitle: 'WebDAV 云同步（支持自建或开启跨域的网盘）',
      webdavUrlPh: 'WebDAV 地址（如 https://dav.example.com/lens/）',
      webdavUserPh: '用户名',
      webdavPassPh: '应用密码',
      webdavAuto: '每次改动后自动上传',
      webdavPush: '上传云端',
      webdavPull: '拉取合并',
      webdavPushOk: '已上传到 WebDAV',
      webdavPullOk: '已拉取并合并云端数据',
      webdavCorsHint: '连接被拦截或失败：部分网盘不允许网页端直连跨域（CORS），建议改用左侧「本地同步盘文件」。'
    },
    palette: {
      tabSearch: '搜索 / 查公版库',
      tabCapture: '投喂新卡片',
      searchPh: '输入关键词（支持本地秒搜，或点击下方查博物馆/开放论文库）...',
      onlineSearchBtn: '在公版库中搜索',
      searchingOnline: '正在过滤低质条目并查询...',
      onlineSection: '公版知识源匹配（已过机制置信度门控）',
      addOnlineCard: '收进视场',
      noMatch: '本地没有匹配卡片，可点上方查公版源，或切到「投喂新卡片」。',
      clusterLabel: '归入哪条底层机制？',
      autoMatch: '自动匹配',
      deriveTwinLabel: '双生派生（同步生成「底层规律卡 + 认知拓展卡」）',
      deriveTwinDesc: '自动抽提触发条件与作用算子为底层规律母卡，并强绑定生成跨界认知拓展卡',
      titlePh: '卡片标题（例如：地铁盲道凹凸纹理的触觉引导）',
      bodyPh: '简短描述或启发（2–3 句即可）...',
      createTextBtn: '生成机制卡片',
      dropHint: '或直接选择/拖放手机相册图片、TXT/MD 文档、MP3/WAV 音频',
      chooseFile: '选择本地文件'
    },
    demos: {
      ditherHarsh: '听干硬锯齿截断',
      ditherSmooth: '听加微噪顺滑弱音',
      midiDead: '听 100% 机械量化',
      midiHuman: '听 ±12ms 人性微抖动',
      dom7Hang: '听悬在半空 (属七不落)',
      dom7Resolve: '听延迟后落回主音',
      grainLabel: '颗粒浓度',
      grainRaw: '0.0% 阶梯断层',
      grainDragHint: '直接在画布上左右划动',
      bridgeLoadLabel: '桥面受压荷载',
      bridgeLoose: '轻压未咬合',
      bridgeTight: '重压自锁咬紧',
      bridgeDragHint: '在木桥上往下按划增压',
      slimeStages: ['1. 广撒试探网', '2. 流量加粗', '3. 剪枝留主干'],
      playLocalAudio: '播放音频',
      stopAudio: '停止'
    }
  },
  en: {
    brand: 'LENS',
    brandSub: 'PWA',
    cmdTrigger: 'Search concepts, query open archives, or drop file...',
    paces: { easy: 'Shallow', stretch: 'Stretch', deep: 'Deep Dive' },
    paceHints: {
      easy: 'Shallow · Light cross-domain sweep, museum art & sensory intuition',
      stretch: 'Stretch · Structural twins & cognitive boundary expansion',
      deep: 'Deep Dive · Core law formulas, primary papers & counter-mirrors'
    },
    regionBtn: { cn: 'CN Direct', global: 'Global' },
    regionHints: {
      cn: 'CN Direct Mode · Prioritizing China-accessible museums, classical archives, OpenAlex & Crossref',
      global: 'Global Multilingual Mode · Full access to Wikipedia, Wikisource, Aeon, Quanta, e-Museum, Gallica & DOAJ'
    },
    cardKinds: { law: 'Core Law', expansion: 'Expansion', counter: 'Counter-Mirror' },
    mediaTypes: {
      website: 'Web',
      magazine: 'Magazine',
      book: 'Book',
      paper: 'Paper',
      column: 'Column',
      music: 'Music',
      painting: 'Painting',
      video: 'Video',
      museum: 'Museum',
      concept: 'Law'
    },
    bridgeLabel: 'Bridge',
    anchorLawLabel: 'Anchored Law',
    derivePairBtn: 'Derive Law + Expansion',
    derivedPairNotice: 'Synthesized a tightly bound Core Law + Cognitive Expansion pair on the map',
    langBtn: '中文',
    spaces: { browse: 'Explore', map: 'Map', sparks: 'Sparks', add: 'Add' },
    clusters: {
      all: 'All',
      noise: 'Good Noise',
      gravity: 'Gravity Lock',
      tension: 'Held Tension',
      resilience: 'Slime Network',
      emergence: 'Emergence',
      perception: 'Perception',
      custom: 'My Drops'
    },
    domains: {
      bio: 'Biology',
      audio: 'Audio',
      visual: 'Visual',
      arch: 'Arch',
      film: 'Story',
      eng: 'Systems',
      cognition: 'Cognition',
      music: 'Music',
      physics: 'Physics',
      philosophy: 'Philosophy',
      lit: 'Literature',
      math: 'Math',
      history: 'History',
      custom: 'Note'
    },
    domainAll: 'All Fields',
    filterBtn: 'Filter',
    filterClear: 'Clear',
    filterClusterLabel: 'Mechanism',
    filterDomainLabel: 'Field',
    jumpField: 'Leap Field',
    jumpingField: 'Leaping...',
    shortcutsTitle: 'Shortcuts',
    shortcuts: [
      ['Tab', 'Toggle Explore / Map'],
      ['⌘K / Ctrl+K', 'Search & Capture'],
      ['→ / Space', 'Next / Full-Page Shuffle'],
      ['1 / 2 / 3', 'Explore / Map / Sparks'],
      ['Esc', 'Close overlay or modal']
    ],
    statusLit: 'Lit',
    statusSaved: 'Saved offline locally',
    statusReset: 'Reset Demo',
    statusHints: 'Tab Map · ⌘K Search/Drop · → Shuffle · Esc Back',
    bilingual: 'Bilingual',
    viewGrid: '10-Card Wall',
    viewFocus: 'Focus View',
    backToGrid: '← Back to 10-Card Wall',
    shuffleBatch: 'Shuffle All 10',
    openCard: 'Inspect',
    quickCompare: 'Compare',
    demoTags: { audio: 'Audio', interactive: 'Interactive', diagram: 'Diagram' },
    stealLabel: 'Key Insight',
    skip: 'Skip',
    save: 'Save',
    saved: 'Saved',
    next: 'Next →',
    readFull: 'Read Full',
    readAbstractAndSource: 'Full Abstract & Source',
    bookmark: 'Bookmark',
    bookmarked: 'Bookmarked',
    bookmarksTab: 'Bookmarks',
    dismiss: 'Dismiss',
    deepSameDomain: '↓ Deeper in Field',
    leapSameDim: '→ Same Axis, New Field',
    fetchLive: 'Fetch Clean Public Knowledge',
    fetchingLive: 'Filtering & fetching...',
    offlineHint: 'Offline or timed out—curated local library ready',
    sourceLink: 'Source ↗',
    expandOrigin: '↓ Deeper Origin',
    expandCross: '→ Cross-Domain',
    expandCounter: '⇄ Counter-Mirror',
    swapCross: 'Another Twin',
    whyHead: { origin: 'Origin Principle', cross: 'Same Trick, Different Field', counter: 'Counter-Mirror' },
    follow: 'Continue Here →',
    flipBackPrimary: '↑ Tap to flip back to original card',
    swipeHint: 'Scroll freely · Swipe left for next / right to go back',
    reader: {
      loading: 'Loading full text in-page...',
      translating: 'Translating full text...',
      modeZh: 'Chinese',
      modeOrig: 'Original',
      modeBi: 'Bilingual',
      restoredAt: 'Resumed where you left off',
      savedProgress: 'Progress',
      openExternal: 'Source ↗',
      close: 'Close',
      noExtraText: 'Showing all available full text.',
      archiveEmbed: 'Page Viewer',
      textView: 'Clean Text',
      sourceSection: 'Source & Citation',
      abstractOnlyNote: 'This academic article displays its complete abstract and citation in-app; open the publisher page for the full paper.',
      openFullPaper: 'Read Full Paper ↗',
      openSource: 'Open Source ↗'
    },
    dismissToast: {
      removed: 'Dismissed & preference saved',
      undo: 'Undo',
      blockSource: 'Less from this source',
      blockBio: 'Block routine officials/bios'
    },
    map: {
      hint: 'Tap or hover any node to trace links; tap again to open.',
      legendLit: 'Solid=Explored',
      legendUnlit: 'Hollow=Unexplored',
      legendSaved: 'Halo=Saved',
      legendAnti: 'Red ×=Counter'
    },
    sparks: {
      title: 'Saved Sparks',
      empty: 'No saved sparks yet.',
      notePh: 'Optional 1-line note...',
      copyMd: 'Copy Markdown',
      downloadMd: 'Download .md',
      exportJson: 'Backup .json',
      importJson: 'Restore',
      importOk: 'Backup restored',
      copied: 'Copied',
      resume: 'Explore from here →',
      remove: 'Remove',
      syncBtn: 'Auto-Backup / Sync',
      syncTitle: 'Auto-Backup & WebDAV Cloud Sync',
      lastBackup: 'Last backup',
      neverBackedUp: 'No auto-backup yet',
      localFileTitle: 'Local Cloud-Folder File (Zero-CORS)',
      localFileDesc: 'Bind a JSON file inside OneDrive / iCloud / Dropbox; edits overwrite it automatically.',
      localFileBound: 'Bound file',
      bindFileBtn: 'Choose Backup File',
      writeNowBtn: 'Write Now',
      unbindFileBtn: 'Unbind',
      localFileSaved: 'Backup written to file',
      webdavTitle: 'WebDAV Cloud Sync',
      webdavUrlPh: 'WebDAV URL (e.g. https://dav.example.com/lens/)',
      webdavUserPh: 'Username',
      webdavPassPh: 'App Password',
      webdavAuto: 'Auto-upload on edits',
      webdavPush: 'Upload',
      webdavPull: 'Pull & Merge',
      webdavPushOk: 'Uploaded to WebDAV',
      webdavPullOk: 'Pulled & merged cloud vault',
      webdavCorsHint: 'Blocked or failed: some WebDAV servers block browser CORS. Use Local Cloud-Folder File instead.'
    },
    palette: {
      tabSearch: 'Search / Public Archives',
      tabCapture: 'Drop New Card',
      searchPh: 'Search local library, or query Museums & OpenAlex papers below...',
      onlineSearchBtn: 'Query Public Archives',
      searchingOnline: 'Filtering noise & searching...',
      onlineSection: 'Clean Public Matches (Mechanism-Gated)',
      addOnlineCard: 'Open Card',
      noMatch: 'No local match—query public archives above or create your own.',
      clusterLabel: 'Connect to mechanism cluster:',
      autoMatch: 'Auto-Match',
      deriveTwinLabel: 'Dual Derive (Generate Core Law + Cognitive Expansion Pair)',
      deriveTwinDesc: 'Distills trigger & operator into a Core Law anchor plus a linked Cognitive Expansion card',
      titlePh: 'Card title (e.g. Tactile paving bumps as sensory cue)',
      bodyPh: 'Short insight or observation (2–3 sentences)...',
      createTextBtn: 'Create Card',
      dropHint: 'Or pick/drop Image, TXT/MD doc, or MP3/WAV audio from device',
      chooseFile: 'Choose Local File'
    },
    demos: {
      ditherHarsh: 'Hear Quantized Buzz',
      ditherSmooth: 'Hear +Dither Smooth Tail',
      midiDead: 'Hear 100% Rigid Grid',
      midiHuman: 'Hear ±12ms Human Jitter',
      dom7Hang: 'Hear Unresolved G7',
      dom7Resolve: 'Hear Delayed Resolution',
      grainLabel: 'Grain Level',
      grainRaw: '0.0% Banding Steps',
      grainDragHint: 'Drag horizontally on the gradient',
      bridgeLoadLabel: 'Deck Load Pressure',
      bridgeLoose: 'Unloaded',
      bridgeTight: 'Locked Tight',
      bridgeDragHint: 'Drag downward on the bridge',
      slimeStages: ['1. Cast Wide Web', '2. Flow Reinforces', '3. Prune to Trunk'],
      playLocalAudio: 'Play Audio',
      stopAudio: 'Stop'
    }
  }
};
