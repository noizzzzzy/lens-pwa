import type { LensCard } from '../types/lens';

/**
 * 24 curated cross-media mechanism & cognitive-expansion cards balancing CN direct-access and global free resources.
 */
export const CURATED_ATLAS_CARDS: Record<string, LensCard> = {
  // === 1. NOISE / 可控噪声 (4 cards) ===
  cn_guqin_zoushou: {
    id: 'cn_guqin_zoushou',
    cluster: 'noise',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'music',
    mediaType: 'music',
    region: 'cn',
    mechanismTag_zh: '微扰延音 · 非量化韵味',
    mechanismTag_en: 'Micro-Perturbation Sustain',
    meta: '国家大剧院 · 古典音乐专栏 · 古琴艺术',
    sourceUrl: 'https://www.ncpa-classic.com/',
    title_zh: '古琴“走手音”的奥秘：指腹擦弦的微噪为什么比纯音更动人？',
    title_en: 'Guqin Sliding Notes: Why Finger Friction Sounds More Alive Than Pure Pitch',
    body_zh:
      '现代电子合成器能发出绝对精准、毫无杂质的琴音，却怎么听都像塑料铃声。古琴弹奏时左手指腹在琴弦上吟猱绰注，会故意带出细微的丝弦摩擦声与音高微颤——正是这些不完美的声学“毛边”，让余韵在静止后继续在听觉里延展。',
    body_en:
      'Digital synthesizers produce mathematically pure tones that sound oddly sterile. Guqin players deliberately slide along silk strings, adding tiny fingertip friction and micro-vibrato that make the decaying tone feel alive.',
    steal_zh: '做界面动效或叙事节奏时，别把每条曲线修得零误差；留一点物理阻尼和呼吸毛边反而更耐品。',
    steal_en: 'Preserve tiny physical friction and micro-imperfection instead of smoothing every curve to sterile zero.',
    fullText_zh:
      '在西方十二平均律与现代音频采样工业里，理想音符往往被抽象为一个干干净净的基频与几条整数倍泛音。\n\n然而中国古琴美学里最核心的“走手音”（按弦后左手在徽位间滑行余音），却把“非音高成分”当作灵魂：指腹皮肤与老杉木面板、冰弦之间的轻擦声，以及吟猱带来的几音分微颤。\n\n从声学机制看，这与音频母带的 Dither 抖动噪声完全同构：极其微弱的连续微扰打破了人耳对稳态单音的听觉适应，让能量衰减到极低阈值以下时，大脑依然能顺着余音轨迹补全情感张力。',
    fullText_en:
      'Modern digital audio often abstracts a musical note into a clean fundamental frequency and integer harmonics.\n\nIn classical Chinese Guqin performance, however, the soul lies in Zoushouyin—sliding and micro-vibrato after plucking. Subtle finger-string friction and tiny pitch fluctuations prevent auditory adaptation, letting the fading tail remain vivid well past the threshold where a pure sine wave would feel dead.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '同构于生物随机共振：细微扰动把濒临消失的弱音托举过人耳感知阈值。',
        why_en: 'Shares stochastic resonance with crayfish receptors: tiny micro-noise keeps faint signals audible.'
      },
      cross: [
        {
          targetId: 'dither',
          why_zh: '录音室 CD 用白噪声抖动抹平量化台阶，古琴用走手音和擦弦声延续余韵生命。',
          why_en: 'Audio dither uses noise to preserve quiet tails just as Guqin friction extends decaying resonance.'
        },
        {
          targetId: 'film_grain',
          why_zh: '画面加 1% 胶片颗粒消去数码塑料感，声音留一分擦弦微噪消去电子机械感。',
          why_en: 'Like 1% film grain melting digital banding, acoustic micro-texture cures sterile synth flatness.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '反面对照：把音准与时值锁死到 0.00 毫秒的机械 MIDI 节拍器。',
        why_en: 'Counter-mirror: rigid zero-jitter MIDI grids stripped of physical micro-drift.'
      }
    }
  },
  cn_bird_quantum_noise: {
    id: 'cn_bird_quantum_noise',
    cluster: 'noise',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'bio',
    mediaType: 'website',
    region: 'cn',
    mechanismTag_zh: '热扰动协助 · 阈值跨越',
    mechanismTag_en: 'Thermal Noise Threshold Assist',
    meta: '科普中国 · 生命与量子专栏',
    sourceUrl: 'https://www.kepuchina.cn/',
    title_zh: '候鸟视网膜的“生物罗盘”：微弱热噪声怎样帮它读懂地磁场？',
    title_en: 'Avian Magnetoreception: How Thermal Noise Helps Birds Read Earth’s Field',
    body_zh:
      '地磁场微弱到连普通指南针都要悬空才转得动，候鸟却能在夜间高空精准辨向。生物物理研究指出，候鸟视网膜隐花色素蛋白中的自由基对，在体温的适度热噪声扰动下反而能维持量子相干转换的灵敏度，读出微弱的地磁倾角。',
    body_en:
      'Earth’s magnetic field is minuscule, yet migratory birds navigate thousands of kilometers at night. Cryptochrome radical pairs in avian retinas actually leverage moderate biological thermal fluctuations to stay sensitive to weak geomagnetic angles.',
    steal_zh: '系统面对极弱外部信号时，彻底隔绝环境波动反而盲目，保留适度底座热噪才读得出趋势。',
    steal_en: 'Total isolation blinds sensors to faint gradients; controlled ambient noise keeps sensitivity alive.',
    fullText_zh:
      '人们曾长期怀疑生物体“太热太嘈杂”，绝不可能发生精密的量子效应。\n\n然而针对欧洲知更鸟与信天翁的研究改变了这一判断：鸟类视网膜中的隐花色素（Cryptochrome）在吸收蓝光后产生纠缠自由基对，地磁场的微小倾角变化会改变量子自旋单态与三态之间的转换比例，从而在视野上形成明暗方位导航斑。\n\n更令人惊讶的是噪声的角色——在特定温度窗口内，适度的分子热振动（随机共振机制）不仅没摧毁导航信号，反而像水波微噪一样帮助信号跨越化学反应门槛。',
    fullText_en:
      'Physicists once assumed warm, wet living tissue was far too noisy for quantum sensitivity. Yet studies of migratory birds show retinal cryptochrome radical pairs convert subtle geomagnetic inclination shifts into chemical yield changes, with moderate physiological thermal motion sustaining responsiveness near the threshold.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '从水流振动到地磁导航，生物界反复利用环境噪声跨越亚阈值感知门槛。',
        why_en: 'From crayfish ripples to avian navigation, living sensors exploit ambient fluctuations to cross thresholds.'
      },
      cross: [
        {
          targetId: 'dither',
          why_zh: 'CD 工程与鸟类视网膜共享同一个数学事实：亚阈值信号靠微扰浮出。',
          why_en: 'Digital audio dithering and retinal cryptochrome follow the same sub-threshold physics.'
        },
        {
          targetId: 'leidenfrost',
          why_zh: '同样颠覆“越多干扰越坏”的直觉，把边界扰动改造成隔热或传感媒介。',
          why_en: 'Both invert naive intuition by turning boundary agitation into functional leverage.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '反面对照：消除一切随机波动的死静与绝对零误差系统。',
        why_en: 'Counter-mirror: noise-free sterile precision that loses threshold sensitivity.'
      }
    }
  },
  global_musopen_rubato: {
    id: 'global_musopen_rubato',
    cluster: 'noise',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'music',
    mediaType: 'music',
    region: 'global',
    mechanismTag_zh: '弹性节拍 · 有机偏差',
    mechanismTag_en: 'Elastic Micro-Timing (Rubato)',
    meta: 'Musopen 公版古典音乐库 · 演奏声学',
    sourceUrl: 'https://musopen.org/',
    title_zh: '肖邦手稿里的“弹性速度”：左手稳住节拍，右手为什么故意跑偏？',
    title_en: 'Chopin’s Tempo Rubato: Why One Hand Keeps Time While the Other Drifts',
    body_zh:
      '演奏家统计发现，顶级钢琴家演绎夜曲时，右手旋律常比左手伴奏滞后或提前十到三十毫秒——在均等时值里制造可听见的微小“分形偏移”。正是锚点与偏离之间的张力，让同一段谱子有了可呼吸的叙事人格。',
    body_en:
      'Performance measurements show master pianists let the right-hand melody drift 10–30 ms ahead or behind a steady left-hand pulse. That measurable micro-variance turns flat notation into breathing expression.',
    steal_zh: '主干节律保持稳定参照，表层细节允许小幅弹性偏移——稳与活可以同时存在。',
    steal_en: 'Keep the structural pulse steady while letting surface phrasing breathe with small timing drift.',
    fullText_zh:
      '“Rubato”在意大利语里本意是“被偷走的时间”。很多人误以为弹性速度就是整首曲子忽快忽慢。\n\n事实上肖邦本人的教导极其克制：左手像节拍器一样守住基本骨架，右手歌唱线条则在一小节内部借出几毫秒、再在尾音还回。\n\n认知神经科学研究也证实，人类听觉系统对“完全无偏差”极其麻木，却对“锚定在一个稳定底盘之上的可控微偏离”敏感到极致——这一招可以直接迁移到排版网格打破、文字长短句错落和产品引导节奏里。',
    fullText_en:
      'Rubato literally means "stolen time." Chopin insisted the left hand remain a steady conductor while the right-hand melody borrows and repays milliseconds within the bar. Auditory neuroscience confirms brains quickly tune out rigid repetition yet lock onto controlled drift anchored to a reliable pulse.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '微幅随机游走与稳态参照结合，才是最易被人类感知捕获的活性结构。',
        why_en: 'Controlled micro-drift over a stable baseline maximizes perceptual engagement.'
      },
      cross: [
        {
          targetId: 'film_grain',
          why_zh: '网格中的轻度留白错位与画面 1% 胶片颗粒，在视觉上等价于钢琴弹奏的微偏移。',
          why_en: 'Subtle organic grain in visual gradients plays the same anti-plastic role as rubato timing.'
        },
        {
          targetId: 'lead_spacing',
          why_zh: '同样是用微调“时间/空间间距”而非改动元素本身，彻底改写作品呼吸感。',
          why_en: 'Both transform the felt weight of a work solely by adjusting interval spacing.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '直接对比反面：把每个音符锁死到节拍网格的机械化演奏。',
        why_en: 'Direct opposite: quantized grid timing that drains human phrasing.'
      }
    }
  },
  global_pdr_weatherglass: {
    id: 'global_pdr_weatherglass',
    cluster: 'noise',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'history',
    mediaType: 'magazine',
    region: 'global',
    mechanismTag_zh: '浑浊显现 · 相变晶体噪点',
    mechanismTag_en: 'Crystalline Noise Readout',
    meta: 'The Public Domain Review · 科学史杂志',
    sourceUrl: 'https://publicdomainreview.org/',
    title_zh: '19 世纪航海“风暴瓶”：一瓶樟脑雪花混浊怎样预报气压剧变？',
    title_en: 'Admiral FitzRoy’s Storm Glass: How Crystal Noise Forecast Barometric Shifts',
    body_zh:
      '达尔文当年乘贝格尔号远航时，船长菲茨罗伊在舱室挂着装满樟脑与硝酸钾酒精的玻璃管。平时它看起来浑浊杂乱，但一旦温压梯度变化，管内雪花结晶的生长纹理立刻切分重组，让水手用肉眼读出即将袭来的风暴边界。',
    body_en:
      'On HMS Beagle, Captain FitzRoy carried sealed glass tubes of camphor, ethanol, and salts. Shifting ambient temperature and pressure reorganized the messy crystal suspension into sharp plumes, offering sailors a visual analog gauge.',
    steal_zh: '与其追着一排精密数字告警，不如设计一个能把背景微小变化“放大成纹理切换”的直觉晴雨表。',
    steal_en: 'Turn subtle background shifts into qualitative texture changes rather than noisy numeric dashboards.',
    fullText_zh:
      '在电子传感器出现前的百年远洋时代，皇家海军水手依赖“风暴玻璃”（Storm Glass）监测天气突变。\n\n玻璃管密封了樟脑、氯化铵、硝酸钾、乙醇与水。当环境温度和辐射冷却微调时，溶液处于过饱和临界态，微小的扰动会触发完全不同的结晶形态：晴朗时澄澈沉底，寒潮与低压锋面逼近前则悬浮起羽毛状针晶。\n\n现代复现实验表明，它并非纯魔术，而是临界态溶液把微小的边界热扰动直接渲染为高对比度宏观晶体纹理——恰如相变前夕的系统噪音放大。',
    fullText_en:
      'Before electronic barometers, Royal Navy ships mounted sealed FitzRoy storm glasses holding camphor and salts near saturation. Small ambient thermal and radiative shifts around the threshold flipped crystal growth between clear bottom sediment and feathery suspended plumes—amplifying weak precursors into unmistakable visual texture.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '均利用临界点附近的微弱波动触发宏观可辨识的跃迁状态。',
        why_en: 'Both exploit near-threshold amplification so subtle perturbations flip into readable signals.'
      },
      cross: [
        {
          targetId: 'film_grain',
          why_zh: '把看不见的阶梯差或环境梯度，转译为肉眼一秒能分辨的质感颗粒。',
          why_en: 'Translates invisible environmental gradients into immediate visible texture.'
        },
        {
          targetId: 'leidenfrost',
          why_zh: '同样处于物理临界相变带，少量边界能量彻底改写界面形态。',
          why_en: 'Like Leidenfrost vapor cushions, small threshold shifts reorganize macroscopic form.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '反面对照：死盯单一数字仪表却看不见整体形态变化的指标隧道。',
        why_en: 'Counter-mirror: fixating on one bare number while missing qualitative phase shifts.'
      }
    }
  },

  // === 2. GRAVITY / 借力自锁 (4 cards) ===
  cn_shuge_yingzao: {
    id: 'cn_shuge_yingzao',
    cluster: 'gravity',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'arch',
    mediaType: 'book',
    region: 'cn',
    mechanismTag_zh: '斗拱卸载 · 重力反锁',
    mechanismTag_en: 'Dougong Gravity Interlock',
    meta: '书格 · 数字古籍库 · 《营造法式》',
    sourceUrl: 'https://new.shuge.org/',
    title_zh: '宋代《营造法式》斗拱：不靠一颗铁钉，为什么屋顶越重越稳固？',
    title_en: 'Song Dynasty Dougong Brackets: Why Heavier Roofs Lock Wooden Joints Tighter',
    body_zh:
      '传统木构大殿重达数百吨却经千年强震而不散架。书格整理公开的宋《营造法式》图样揭示：斗拱层层悬挑把屋檐竖向重力切成水平摩擦与弹簧耗能，越是沉重的屋瓦下压，榫卯咬合面越紧，借重力把建筑本身锁成柔性抗震整体。',
    body_en:
      'Ancient Chinese timber halls carry massive tiled roofs without nails and survive severe earthquakes. Song dynasty architectural manuals show Dougong brackets convert downward gravity into tight frictional interlock and springy energy dissipation.',
    steal_zh: '做复杂系统时，别用刚性死螺栓抗拒压力；让外部载荷顺势压紧核心接口，阻力越强越稳。',
    steal_en: 'Stop fighting load with rigid bolts—route external pressure so it locks your core joints tighter.',
    fullText_zh:
      '宋代李诫编修的《营造法式》把木构建筑的受力逻辑推到了极致，整本典籍如今在书格等开源古籍平台即可免墙在线翻阅。\n\n斗拱并非单纯的雕花装饰。厚重的中国传统瓦顶带来巨大的竖向重力，若是普通柱梁结构早已被压弯折断；但斗拱用成组“拱、翘、昂、斗”组成多级杠杆悬臂，把垂直重量逐层分散，同时让木纹咬合面在重力下产生高摩擦自锁，把整座殿堂变成一只自带阻尼器的“机械弹簧”。\n\n这与达芬奇互承桥、鸟爪栖枝腱锁共享同一个工程公理：把最沉的负担，改造为维持稳定锁死的能量来源。',
    fullText_en:
      'Li Jie’s Song-era architectural manual Yingzao Fashi documents how interlocking wooden Dougong brackets work without iron nails. Massive tiled roof weight compresses layered cantilevers, increasing friction across timber interfaces while preserving flexible micro-slip that absorbs seismic waves—turning gravitational burden into structural stability.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '同源力学逻辑：越沉重的下压力反而自动收紧咬合机关，无需额外耗能维持。',
        why_en: 'Identical passive-lock physics: downward load automatically tightens the mechanical grip.'
      },
      cross: [
        {
          targetId: 'davinci_bridge',
          why_zh: '跟达芬奇互承木桥如出一辙：无钉无胶，全靠自重下压把结构咬成死结。',
          why_en: 'Exact structural twin to Da Vinci’s bridge: weight presses loose parts into a self-locking arch.'
        },
        {
          targetId: 'flying_buttress',
          why_zh: '东方木构用斗拱水平分散屋重，哥特石构用飞扶壁向侧外卸力。',
          why_en: 'Dougong spreads roof load through layered brackets just as Gothic buttresses channel thrust outward.'
        }
      ],
      counter: {
        targetId: 'streak_anti',
        why_zh: '反面对照：没有物理自锁机制、全靠人工意志咬牙硬扛的脆弱坚持。',
        why_en: 'Counter-mirror: brute willpower with zero structural lock once fatigue sets in.'
      }
    }
  },
  cn_minghuaji_mountain: {
    id: 'cn_minghuaji_mountain',
    cluster: 'gravity',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'visual',
    mediaType: 'painting',
    region: 'cn',
    mechanismTag_zh: '留白重力 · 势能构图',
    mechanismTag_en: 'Negative-Space Structural Load',
    meta: '故宫博物院 · 故宫名画记 · 宋元山水',
    sourceUrl: 'https://minghuaji.dpm.org.cn/',
    title_zh: '故宫名画记《溪山行旅图》：为什么顶部九分留空却让人觉得山在压顶？',
    title_en: 'Fan Kuan’s Travelers Among Mountains: How Empty Ink Margin Creates Physical Weight',
    body_zh:
      '放大高清版《溪山行旅图》会发现，真正逼出中峰千仞压迫感的不是满画石头，而是顶边那条窄窄天际留白与山腰一截虚白烟雾——大面积水雾把主山切成悬浮巨块，视觉瞬间自己补全出了向下的地心引力。',
    body_en:
      'In Fan Kuan’s Song masterpiece, monumental weight does not come from filling the silk with rocks. A thin band of empty sky above and mist cutting the lower slope make the central peak hover like a suspended cliff.',
    steal_zh: '想让重点显得有分量，别把四周塞满元素；用一刀干净的空隙把主体“托起来”。',
    steal_en: 'To give a focal element physical gravity, carve clean emptiness around its base instead of adding clutter.',
    fullText_zh:
      '在故宫名画记无损缩放浏览北宋范宽《溪山行旅图》时，最震撼的一点往往出现在细节之外的空间调度。\n\n画幅正中立起一整块占满三分之二视野的垂直主峰，却在山脚刻意留出一道淡墨溪水烟岚把山体“隔断”——人眼的格式塔完形机制在看到“浮起的巨石”瞬间，反而剧烈感受到它下方隐含的千钧重压。\n\n和实体桥梁相反，中国山水构图借用了观众大脑内置的“重力直觉”：只要把支撑底座画成虚空，沉重感自己就会从留白里生长出来。',
    fullText_en:
      'High-resolution inspection of Fan Kuan’s masterpiece on the Palace Museum archive reveals a counter-intuitive composition trick: an empty mist band severs the base of the towering central mountain. Because human vision automatically projects physical gravity onto floating mass, negative space makes the peak feel far heavier than solid rock.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '都在顺着自然重力方向做事，只用最小结构触发最大稳固或重量感。',
        why_en: 'Both harness gravity’s direction rather than fighting it with excessive detail.'
      },
      cross: [
        {
          targetId: 'ryoanji_stone',
          why_zh: '龙安寺石庭留白与宋画烟岚同一招：用空隙托举实体的重量与在场感。',
          why_en: 'Like Ryoan-ji’s raked gravel, empty mist carries the psychological weight of stone.'
        },
        {
          targetId: 'checker_shadow',
          why_zh: '依靠周边参照语境欺骗或放大感官体验，而非死加主体像素对比。',
          why_en: 'Transforms perceived mass through surrounding context rather than brute center contrast.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面对照：害怕空白而把每一寸版面填死、结果失去呼吸和重点的拥挤设计。',
        why_en: 'Counter-mirror: zero-whitespace saturation that destroys focal contrast.'
      }
    }
  },
  global_kintsugi_aozora: {
    id: 'global_kintsugi_aozora',
    cluster: 'gravity',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'arch',
    mediaType: 'museum',
    region: 'global',
    mechanismTag_zh: '缺陷承重 · 路径重写',
    mechanismTag_en: 'Fault-Line Reinforcement',
    meta: 'ColBase 日本国博整合库 · 东亚器物工艺',
    sourceUrl: 'https://colbase.nich.go.jp/',
    title_zh: '茶碗裂痕里的顺势力学：为什么金缮不把伤口磨平，反而沿着裂口走？',
    title_en: 'Ceramics & Fracture Routing: Why Gold Repair Follows the Crack Line',
    body_zh:
      '瓷器碎裂看似灾难，实际上裂纹正是整只碗应力释放后“最诚实的新边界”。金缮用柔韧生漆顺着现有裂谷填补贴金，相当于把原本高张力脆壳里的断层直接固化成最耐磕碰的柔性筋骨，不再在同一位置二次崩裂。',
    body_en:
      'Fracture lines reveal the exact path where brittle ceramic stress once peaked and released. Rather than hiding the seam, lacquer repair binds directly along that fault line with elastic resin, reinforcing the weakest vector into a shock-absorbing rib.',
    steal_zh: '系统第一次踩爆的坑，往往标出了真实压力的路径；顺着它补上弹性缓冲，不要假装没发生过。',
    steal_en: 'Where a system first cracks marks the real stress path—reinforce along that seam instead of masking it.',
    fullText_zh:
      '传统修复试图用白色石膏把瓷器修成“看起来从未破过”，结果第二次跌落时仍会在同一个胶接脆面崩开。\n\n在日本国立博物馆数字馆藏（ColBase）收录的漆艺茶器中，生漆加金粉并不与残片对抗：大漆干燥后既保留微弱弹性又具极强粘合阻力，顺着天然形成的应力释放缝生长出一道金属韧带。\n\n这一招从物质延伸到软件与习惯建设：把“已经发生过的失误边界”直接锁定成系统加固点。',
    fullText_en:
      'Concealing ceramic breaks with rigid white filler invites re-fracture along the exact same seam. Historic lacquerware in Japan’s ColBase museum archive routes flexible urushi resin directly along natural fracture paths, transforming the site of structural failure into an elastic load-bearing joint.',
    links: {
      origin: {
        targetId: 'kintsugi',
        why_zh: '承接金缮核心机制：不遮掩薄弱路径，而是沿故障轨迹重建增强关节。',
        why_en: 'Directly extends Kintsugi mechanics: rebuild strength along the revealed stress line.'
      },
      cross: [
        {
          targetId: 'env_lock',
          why_zh: '同样是不跟自然弱点死磕，把脆弱边缘锁进新的物理稳态。',
          why_en: 'Like environmental friction locks, works with structural limits instead of denying them.'
        },
        {
          targetId: 'slime_mold',
          why_zh: '生物与器物同构：沿着真实流量和压力暴露出的路径重新加粗。',
          why_en: 'Mirrors slime mold routing by reinforcing pathways proven under real stress.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：追求一次成型绝不出故障，一旦遇冲击便彻底碎裂。',
        why_en: 'Counter-mirror: zero-tolerance rigidity that shatters at the first unexpected shock.'
      }
    }
  },
  global_wip_polder: {
    id: 'global_wip_polder',
    cluster: 'gravity',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'history',
    mediaType: 'magazine',
    region: 'global',
    mechanismTag_zh: '高势能外借 · 环境做功',
    mechanismTag_en: 'Ambient Energy Harnessing',
    meta: 'Works in Progress · 技术与历史长文杂志',
    sourceUrl: 'https://worksinprogress.co/',
    title_zh: '17 世纪荷兰风车排海网：不跟大海硬拼，直接雇佣海风把海水抽回大海',
    title_en: 'Dutch Polder Windmills: Hiring Sea Wind to Pump Sea Water Out of Land',
    body_zh:
      '比海平面还低的低地永远面临渗水淹没。荷兰工程师没有只靠加高死堤坝硬堵，而是沿高差架设四级串联风车水闸：越是狂风逼近水位危急时刻，风轮转得越快，刚好自动把狂暴气象能量转换成抽水功率。',
    body_en:
      'Lowland drainage faces constant seepage. Rather than only raising static dikes, 17th-century Dutch engineers staged wind-powered pump cascades so storm winds that threatened flooding simultaneously drove faster drainage.',
    steal_zh: '最聪明的防御不是加厚死墙，而是设计一个结构让“冲击越猛、反制越强”的正反馈自锁。',
    steal_en: 'Instead of thicker static walls, wire incoming surges to power the stabilizing response.',
    fullText_zh:
      'Works in Progress 杂志梳理过近代基础设施史上的反直觉杰作：荷兰围海造田（Polder）与串联抽水风车（Molengang）。\n\n如果仅仅依赖死堤坝，每一毫米渗水都在不断抬高内部水位，一旦遇到北海大风浪就会决口；荷兰人改用“多级阶梯水库 + 迎风抽水机”：风暴刮得越大，驱动风车翼面的风压越高，排涝速率就自动成倍拉升。\n\n它和鸟爪负重自锁、互承木桥本质完全一样——不再用人力对抗环境阻力，而是把威胁本身接进动力输入端。',
    fullText_en:
      'Works in Progress chronicles how Dutch polder engineers staged cascaded windmills to keep sunk farmland dry. Rather than relying solely on passive levees that inevitably seep, they coupled storm winds directly to multi-stage Archimedes screws—turning the hazard’s own kinetic surge into drainage work.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '同构于顺势自锁：外界压力或风势越大，稳定机制驱动越有力。',
        why_en: 'Same structural reversal: incoming load strengthens the stabilizing force automatically.'
      },
      cross: [
        {
          targetId: 'davinci_bridge',
          why_zh: '木桥靠下行重力咬紧木棍，水闸靠狂风驱动排水，全都是无燃料自稳机构。',
          why_en: 'Like Da Vinci’s bridge locking under weight, storm wind drives the very counterforce needed.'
        },
        {
          targetId: 'env_lock',
          why_zh: '把需要靠意志/燃料苦撑的维持动作，交给环境物理条件自动触发。',
          why_en: 'Delegates continuous effort to environmental physics instead of constant manual force.'
        }
      ],
      counter: {
        targetId: 'streak_anti',
        why_zh: '反面对照：不建外部回路、只凭主观死扛的打卡耐力耗竭。',
        why_en: 'Counter-mirror: relying on unaided willpower against rising pressure.'
      }
    }
  },

  // === 3. TENSION / 悬留张力 (4 cards) ===
  cn_cctv_kunqu_pause: {
    id: 'cn_cctv_kunqu_pause',
    cluster: 'tension',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'film',
    mediaType: 'video',
    region: 'cn',
    mechanismTag_zh: '动作骤停 · 张力定格',
    mechanismTag_en: 'Kinetic Freeze & Suspended Release',
    meta: '央视网纪录片 · 戏曲美学视频志',
    sourceUrl: 'https://jishi.cctv.com/',
    title_zh: '昆曲“亮相”的慢动作哲学：为什么千钧一发时猛地定住，比打完整套招式更抓人？',
    title_en: 'Opera "Liangxiang": Why Freezing Mid-Motion Hits Harder Than Finishing the Move',
    body_zh:
      '传统戏曲打斗或长袖翻飞到最快的一刹那，演员突然双目定神、水袖悬停定格一两秒。这种“急动骤停”切断了观众期待的惯性落地，把所有动能压缩进一秒静默里——像交响乐里悬而不落的属七和弦。',
    body_en:
      'At peak momentum of a spinning sleeve or sword arc, Chinese opera performers snap into a razor-still pose for one or two seconds. Interrupting kinetic closure packs all prior motion into palpable silent suspense.',
    steal_zh: '高潮信息不要一口气滑溜溜流过去；在最紧绷的那半秒“故意卡住不放”，注意力立刻被抓死。',
    steal_en: 'Avoid gliding smoothly over peaks—hold a deliberate half-second freeze right before payoff.',
    fullText_zh:
      '观看央视戏曲纪录片高清慢镜时，会清晰看见昆曲和京剧里“亮相”的生理力学细节：前几秒的转身、抛袖、踩鼓点速度极快，把观众的眼球追随惯性推到顶点；紧接着在呼吸闭合的瞬间突然收死全身关节，只留眼珠微定。\n\n认知科学解释了其中的奥秘：大脑极其擅长预测连续运动轨迹；当高速动作在终点前一帧“悬空停住”，预测误差猛增，多巴胺与注意力瞬间锁死在这个未闭合缺口上，直到下一个鼓点敲响才如释重负。\n\n它和希区柯克桌下定时炸弹、巴赫属七和弦在结构上毫厘不差。',
    fullText_en:
      'Classical Chinese opera interrupts rapid spinning sleeves with "liangxiang"—an abrupt full-body freeze held for a heartbeat. Neuroscience links this to prediction error: when an anticipated kinetic trajectory stops right before resolution, attention locks onto the suspended gap until the next drumbeat releases it.',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '和巴赫属七和弦不直接回主音完全等价：推迟闭合点，让张力在空中回响。',
        why_en: 'Structurally identical to holding a dominant 7th chord before resolving home.'
      },
      cross: [
        {
          targetId: 'hitchcock_bomb',
          why_zh: '戏台水袖骤停与银幕桌下炸弹计时，都在靠延迟揭晓抓住观众呼吸。',
          why_en: 'Opera pose freeze and Hitchcock’s ticking bomb share the same delayed closure engine.'
        },
        {
          targetId: 'ryoanji_stone',
          why_zh: '一个是时间维度的悬停留白，一个是视觉构图里遮住一只石头的不闭合视角。',
          why_en: 'Temporal suspension here mirrors spatial occlusion at Ryoan-ji’s rock garden.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面对照：开场三秒就把底牌摊光、毫无悬停空间的平铺直叙。',
        why_en: 'Counter-mirror: zero-suspense front-loaded spoilers that kill momentum.'
      }
    }
  },
  cn_shidianguji_mengxi: {
    id: 'cn_shidianguji_mengxi',
    cluster: 'tension',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'history',
    mediaType: 'book',
    region: 'cn',
    mechanismTag_zh: '悬念留存 · 压缩留白',
    mechanismTag_en: 'Compressed Sketch & Open Gap',
    meta: '识典古籍 · 宋代笔记原典 · 《梦溪笔谈》',
    sourceUrl: 'https://www.shidianguji.com/',
    title_zh: '《梦溪笔谈》的百字短章法：沈括为什么只记最关键的“异象缺口”，不写全书推演？',
    title_en: 'Shen Kuo’s 100-Character Notes: Recording Only the Sharpest Anomaly Gap',
    body_zh:
      '翻开识典古籍的《梦溪笔谈》全文，你会惊奇发现沈括写透活字印刷、磁偏角与海市蜃楼每条常不足两百字。他砍掉繁琐前奏与空话，只钉住“常理认为 A，实测却出现 B”的矛盾切口——几百年后读者仍一眼掉进思考现场。',
    body_en:
      'Reading Shen Kuo’s 11th-century Brush Talks from Dream Brook reveals how entries covering movable type or magnetic declination stay under 200 characters. Stripping bloated preambles leaves only the stark friction between expectation and observation.',
    steal_zh: '写笔记和卡片别凑字数铺背景；用最小字数直接把“直觉假设 vs 真实意外”钉在一起。',
    steal_en: 'Skip verbose scene-setting—pin the contrast between naive intuition and surprising reality directly.',
    fullText_zh:
      '沈括在《梦溪笔谈》（可在识典古籍免墙全文阅读检索）里首创了一种极高密度的跨学科笔记本写法。\n\n写毕昇活字印刷，仅三百余字便涵盖刻胶泥、火烧成字、铁板松脂铺版与“常作二板更互用之”的并发瓶颈调度；写地磁偏角，起手便是“方家以磁石磨针锋，则能指南，然常微偏东，不全南也”。\n\n他从不把结论强行写成圆满封闭的教条，而是把自然界露出的一个小破口原封不动摆在读者面前——正是这份未经稀释的张力缺口，比长篇教科书更长久地点燃好奇心。',
    fullText_en:
      'Shen Kuo’s 11th-century Dream Pool Essays pioneered ultra-dense interdisciplinary note-taking. His entry on movable type uses roughly 300 characters to cover clay type, resin-bed heat release, and dual-plate alternation; his compass note immediately flags the unexplained eastward declination. Leaving the raw tension unpadded keeps curiosity active centuries later.',
    links: {
      origin: {
        targetId: 'hemingway_iceberg',
        why_zh: '千年之前的东方“冰山理论”：把八分冗长铺垫沉到水下，只留最尖锐的一角悬着。',
        why_en: 'An 11th-century iceberg principle: omit 80% scaffolding so only the active anomaly protrudes.'
      },
      cross: [
        {
          targetId: 'hitchcock_bomb',
          why_zh: '同样先亮出异常张力（磁针不指正南 / 桌下有炸弹），省去多余废话直接抓心。',
          why_en: 'Both surface the anomaly immediately instead of burying tension under slow exposition.'
        },
        {
          targetId: 'bach_dom7',
          why_zh: '不强行收口圆场，保留悬而未决的问题空间激发读者自行推演。',
          why_en: 'Holds an open question in suspension rather than forcing premature closure.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面对照：只给标准结论总结，把具体矛盾和探索乐趣全部喂死。',
        why_en: 'Counter-mirror: pre-digested summaries that strip out the tension of inquiry.'
      }
    }
  },
  global_aeon_boredom: {
    id: 'global_aeon_boredom',
    cluster: 'tension',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'philosophy',
    mediaType: 'column',
    region: 'global',
    mechanismTag_zh: '缺口激活 · 注意力重塑',
    mechanismTag_en: 'Unclosed Gap as Cognitive Engine',
    meta: 'Aeon Essays · 思想与哲学长文专栏',
    sourceUrl: 'https://aeon.co/',
    title_zh: 'Aeon 专栏思辨：为什么无聊与悬而未决，反而是大脑切换深层搜索的开关？',
    title_en: 'The Signal Inside Boredom: Why Unresolved Tension Triggers Deeper Search',
    body_zh:
      '哲学与认知科学专栏探讨发现，人们往往把“没抓手、没爽感”的悬停期当成时间浪费。其实无聊是神经系统发出的低熵警报：旧刺激已被完全预期、丧失张力，迫使注意力断开当前消费回路，转向未知跨界联想。',
    body_en:
      'Philosophical and cognitive research frames boredom not as emptiness, but as a regulatory signal: current inputs have grown too predictable and tension-free, pushing attention to forage for unfamiliar structure.',
    steal_zh: '别用密集短爽感填满每一秒空隙；有意识保留“待闭合问题”，让潜意识自己去撞跨界答案。',
    steal_en: 'Resist filling every quiet gap with instant closure; hold open questions to trigger deeper foraging.',
    fullText_zh:
      '在信息流产品争相把反馈周期压进三秒的时代，人越来越害怕面对“没立刻出答案”的空档。\n\n多篇 Aeon 长文梳理了现象学与神经科学的交叉证据：当一件作品或问题被完全提前剧透、闭环过早完成时，默认模式网络与探索欲望会同步熄火；相反，一段精准保留未闭合缺口的空白（Zeigarnik 效应与审美悬留），会持续在工作记忆后台拉高对关联线索的检索敏感度。\n\n留白和延迟不是效率折损，而是把思维从浅滩推向深水的必要助跑。',
    fullText_en:
      'Modern feeds compress payoff loops into seconds, training users to flee unresolved gaps. Essays in Aeon synthesize phenomenology and cognitive science showing that premature closure turns off exploratory foraging, whereas well-calibrated tension keeps associative memory alert across unrelated domains.',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '音乐延迟主音与思维留住悬念遵循同一神经机制：未完成张力维持检索张开。',
        why_en: 'Delayed musical resolution and held cognitive questions share the same tension-alert mechanism.'
      },
      cross: [
        {
          targetId: 'hitchcock_bomb',
          why_zh: '戏剧悬念靠未爆时间差制造张力，思考探索靠未闭环问题激活跨界检索。',
          why_en: 'Like Hitchcock’s clock, holding an unclosed loop sustains deep engagement.'
        },
        {
          targetId: 'ryoanji_stone',
          why_zh: '故意藏起一块石头不让你全看全，迫使想象在后台主动拼接结构。',
          why_en: 'Hiding one piece forces active mental construction rather than passive consumption.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面对照：立刻给透结论的快餐标题与零悬留闭合，一秒熄灭探究欲。',
        why_en: 'Counter-mirror: instant spoiler answers that terminate exploratory thought.'
      }
    }
  },
  global_met_wave: {
    id: 'global_met_wave',
    cluster: 'tension',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'visual',
    mediaType: 'painting',
    region: 'global',
    mechanismTag_zh: '崩落前一帧 · 静定动势',
    mechanismTag_en: 'Suspended Crest Compression',
    meta: 'The Met Open Access · 浮世绘馆藏名作',
    sourceUrl: 'https://www.metmuseum.org/art/collection/search/45434',
    title_zh: '葛饰北斋《神奈川冲浪里》：他为什么画巨浪卷爪的“崩塌前一毫秒”，而不是砸下以后？',
    title_en: 'Hokusai’s Great Wave: Freezing the Millisecond Right Before Impact',
    body_zh:
      '如果浪花已经砸碎在木船上，画面只是一团乱水泡沫。北斋把构图定死在浪尖爪牙伸到最高、将落未落的一毫秒——高高悬起的全部势能与下方矮小安静的富士山形成极窄焦距挤压，整幅静画在人眼里轰鸣起来。',
    body_en:
      'Had the wave already smashed the boats, only messy foam would remain. Hokusai locked the woodblock on the final split-second before collapse—aiming razor-sharp foam claws above tiny distant Mount Fuji so silent ink feels ready to thunder.',
    steal_zh: '展示冲击或转折时，定格在“即将落槌的前一格”，观众大脑会自动帮你把撞击演完，力量翻倍。',
    steal_en: 'Frame pivotal moments one beat before impact—let the viewer’s imagination deliver the crash.',
    fullText_zh:
      '在大都会艺术博物馆（The Met）开放高清馆藏《神奈川冲浪里》中，浪弧构成了天然的闭合抛物线陷阱。\n\n木船上的渔夫紧贴船身低头俯冲，顺着浪谷向斜上方滑进巨大水幕阴影；而远景几何对称的富士山低稳不动。全画真正的主角不是水，而是“下落尚差 0.1 秒”那截被拉紧到极致的时空张力。\n\n正如库里肖夫与希区柯克剪辑法则：最强大的爆发力，往往存在于爆发尚未完成前的静默定格里。',
    fullText_en:
      'High-resolution Met Open Access prints of Hokusai’s woodblock highlight its kinetic trap: curved boats dive down the trough directly beneath curling foam claws while distant Mount Fuji stands mathematically still. Locking the frame one beat prior to impact harnesses the viewer’s predictive brain to supply maximum force.',
    links: {
      origin: {
        targetId: 'hitchcock_bomb',
        why_zh: '同样不拍爆炸或砸碎的结果，而是把观众锁在倒数前一秒的窒息现场。',
        why_en: 'Same suspense rule as Hitchcock: freeze right before impact rather than showing messy aftermath.'
      },
      cross: [
        {
          targetId: 'bach_dom7',
          why_zh: '卷到顶点的浪爪就像属七和弦七度音，非落不可却偏偏卡在空中一秒。',
          why_en: 'The poised wave crest behaves like an unresolved chord poised to drop.'
        },
        {
          targetId: 'ryoanji_stone',
          why_zh: '动极静极的对峙构图：狂暴浪爪与极静远山彼此借力托出空间张力。',
          why_en: 'Dynamic crest vs. tranquil mountain mirrors contrasting anchors in visual composition.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面对照：直接画成浪花碎成一地水花、一眼看尽再无余地的闭合画面。',
        why_en: 'Counter-mirror: already-resolved aftermath with no remaining kinetic tension.'
      }
    }
  },

  // === 4. RESILIENCE / 黏菌韧性 (4 cards) ===
  cn_dunhuang_repair: {
    id: 'cn_dunhuang_repair',
    cluster: 'resilience',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'history',
    mediaType: 'museum',
    region: 'cn',
    mechanismTag_zh: '多层冗余 · 分离缓冲',
    mechanismTag_en: 'Sacrificial Buffer Layers',
    meta: '数字敦煌 · 壁画保护工程馆藏',
    sourceUrl: 'https://www.e-dunhuang.com/',
    title_zh: '莫高窟壁画在风沙千年后还在：唐代工匠的“芦苇泥层”怎样充当热胀缓冲垫？',
    title_en: 'Dunhuang Murals’ Millennial Survival: Reed-Clay Plaster as Thermal Buffer',
    body_zh:
      '戈壁滩昼夜温差剧烈，如果把颜料直接刷在硬崖石上，不到百年就会剥落。在数字敦煌高清微距里可见，古匠先在碎崖上糊混有粗麦草、芦苇的粗泥与细泥双层柔性垫——宁可让内部草泥纤维变形吸能，保住最外层精绘不断裂。',
    body_en:
      'Desert temperature swings shatter pigments painted directly onto rigid rock. Dunhuang artisans layered reed-and-straw coarse mud beneath fine clay, creating a flexible sacrificial cushion that absorbs stress before it reaches delicate brushwork.',
    steal_zh: '别把最金贵的核心直接焊死在易变底盘上；中间垫一层可牺牲变形的适配层，整体寿命翻十倍。',
    steal_en: 'Never bond fragile logic directly to volatile substrates—insert a flexible buffer layer in between.',
    fullText_zh:
      '数字敦煌高清晰全景展示了第 45、220 等千年洞窟完好如初的矿物色层。\n\n决定它寿命的不仅是矿石颜料耐光性，更是背面那几厘米看不见的“分层地仗结构”：砾石崖面极粗糙且随四季热胀冷缩；工匠先用澄板土掺入麦秸、苇草纤维做弹性粗泥，再加麻筋细泥找平，最后才施白粉层。\n\n一旦地震或干湿变化袭来，所有剪切应力都在麦草纤维网里分散消解。这与计算机系统架构里的防震队列缓冲层、黏菌网剪枝保留柔韧主干，如出一辙。',
    fullText_en:
      'Dunhuang’s desert caves endure blistering heat and freezing nights. Beneath the mineral pigments documented in the Digital Dunhuang archive lies a multi-layered earth-plaster matrix reinforced with chopped reeds and hemp fibers. Thermal expansion dissipates inside that compliant sub-layer so delicate outer artwork stays uncracked.',
    links: {
      origin: {
        targetId: 'slime_mold',
        why_zh: '自然纤维网格分散形变应力，避免任何单点断裂导致整体崩塌。',
        why_en: 'Fiber-mesh stress distribution prevents single-point failure across the whole layer.'
      },
      cross: [
        {
          targetId: 'tcp_routing',
          why_zh: '网络层靠缓冲队列与分片重传扛住链路抖动，壁画靠草泥缓冲垫扛住崖体伸缩。',
          why_en: 'Packet buffers decouple software from link jitter just as reed plaster decouples pigment from cliff shift.'
        },
        {
          targetId: 'flying_buttress',
          why_zh: '都是不靠本体硬顶，把应力引走或分散到专用的外部支撑/缓冲结构里。',
          why_en: 'Delegates structural stress to dedicated external or sacrificial buffers rather than overloading the core.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：零冗余直焊的脆性架构，一点外部波动立刻整片剥落崩溃。',
        why_en: 'Counter-mirror: zero-buffer brittle coupling that collapses at the first shock.'
      }
    }
  },
  cn_guobo_bianzhong: {
    id: 'cn_guobo_bianzhong',
    cluster: 'resilience',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'audio',
    mediaType: 'museum',
    region: 'cn',
    mechanismTag_zh: '一钟双音 · 正交解耦',
    mechanismTag_en: 'Orthogonal Dual-Mode Decoupling',
    meta: '中国国家博物馆 · 古代声学馆藏 · 曾侯乙编钟',
    sourceUrl: 'https://www.chnmuseum.cn/',
    title_zh: '一钟双音的工程奇迹：为什么把青铜钟捏成“扁杏仁截面”，敲两处声音互不打架？',
    title_en: 'One Bronze Bell, Two Pitches: How Almond Geometry Decouples Sound Waves',
    body_zh:
      '普通圆口大钟随便敲哪都只有一声混响嗡鸣。战国曾侯乙编钟截面被铸成独特的合瓦杏仁形：敲击正面“隧部”激起第一套驻波节线，敲击侧面“鼓部”激起与它正交互不干涉的第二套频率——同一块青铜凭几何解耦承载两套独立音阶。',
    body_en:
      'Round bells blur all strikes into one muddy ring. Warring States Bianzhong bells use an almond cross-section: striking front vs. side excites orthogonal vibration modes whose nodal lines align with the alternate strike zone, yielding two clean pitches without crosstalk.',
    steal_zh: '想让一个组件同时干两件事却不互相干扰？别靠后期降噪，在物理或接口几何上把两条通路正交错开。',
    steal_en: 'Give one component two non-interfering roles by orienting their active pathways orthogonally.',
    fullText_zh:
      '收藏展出的曾侯乙编钟全套 65 件不仅气势恢宏，在结构声学上更是惊人的“模式解耦”范本。\n\n圆形对称钟一旦受敲击，两个正交振动模式频率重叠且驻波节线乱窜，会剧烈“拍频”发嗡；而合瓦形（两片瓦扣合的扁尖截面）精确把两套振型固定成纯三度音程：敲击正中时，侧鼓恰处于振动静止节线上；敲击侧鼓时，正中反成静止节点，各自安静互不窜音。\n\n这与网络通信的正交频分复用、或双路径容错隔离设计在数学结构上完全相通。',
    fullText_en:
      'Ancient Chinese Bianzhong bells solve acoustic interference through geometry. Unlike circular bells whose overlapping modes beat chaotically, the almond cross-section pins two distinct standing-wave patterns orthogonally: the strike point of each pitch sits right on a zero-motion nodal line of the other, preventing crosstalk.',
    links: {
      origin: {
        targetId: 'tcp_routing',
        why_zh: '通过正交路径隔离让多路信号在同一载体上互不踩踏、稳健并行。',
        why_en: 'Isolates parallel channels on one medium so traffic neither collides nor muddies.'
      },
      cross: [
        {
          targetId: 'flying_buttress',
          why_zh: '几何分流大师课：不增加材料吨位，仅凭截面与力线走向改变就实现结构升级。',
          why_en: 'Pure geometric routing: changing shape geometry solves conflict without brute mass.'
        },
        {
          targetId: 'slime_mold',
          why_zh: '把混乱交织的耦合能量疏导为两条各行其道、互不拖累的稳态通路。',
          why_en: 'Channels tangled interference into crisp, decoupled stable tracks.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：所有模块强耦合缠死，一处受激便整体共振坍塌。',
        why_en: 'Counter-mirror: tightly coupled paths where a single pulse disrupts the entire system.'
      }
    }
  },
  global_cleveland_stainedglass: {
    id: 'global_cleveland_stainedglass',
    cluster: 'resilience',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'arch',
    mediaType: 'museum',
    region: 'global',
    mechanismTag_zh: '铅条网络 · 碎片承压',
    mechanismTag_en: 'Modular Lead-Came Matrix',
    meta: '克利夫兰艺术博物馆 · 开放馆藏',
    sourceUrl: 'https://www.clevelandart.org/art/collection/search',
    title_zh: '哥特教堂大彩窗八百年不碎的秘密：一扇玻璃为什么要拆成上千块用软铅卡住？',
    title_en: 'Gothic Stained Glass: Why Splitting Giant Windows Into Tiny Pieces Saves Them',
    body_zh:
      '教堂高层迎受强风昼夜挤压，整块大平板玻璃用不了几年就会因局部应力集中而整片炸裂。中世纪匠人故意把高窗切碎成上千片彩色小块，再用柔软的 H 形铅条卡成弹性蜂窝网——风暴来时每一片都可以微米级扭动卸压，坏了一块也只需单换一格。',
    body_en:
      'Huge monolithic panes crack under wind load and thermal expansion. Medieval glaziers subdivided giant windows into thousands of small colored shards joined by soft H-profile lead cames, creating a flexible mosaic grid that flexes without shattering and swaps damaged cells individually.',
    steal_zh: '面对长期变形压力，把一块脆弱巨物主动切分成带柔性接缝的模块化蜂窝网络。',
    steal_en: 'Break brittle monoliths into modular cells joined by compliant seams that flex and swap locally.',
    fullText_zh:
      '在克利夫兰艺术博物馆等开放馆藏中保存至今的中世纪彩绘玻璃窗，往往承受了七八百年的风压与冷暖交替。\n\n核心诀窍就在那些看似只是“描黑边线”的铅条（Lead came）。铅质地柔软延展极佳，把每一小片脆玻璃单独包边嵌入柔性网架。整面巨窗因此不再是脆性整板，而是一张由成千上万个微关节组成的软性鱼鳞甲。\n\n哪怕被飞石击碎几块，裂纹在铅条边界立即终止传播，绝不会牵连整面大窗——这正是软件微服务隔离舱壁与 TCP 分包重传在建筑史里的完美原版。',
    fullText_en:
      'Centuries-old stained glass preserved at the Cleveland Museum of Art owes its survival to lead cames. Rather than tempting fracture with one giant glass slab, artisans embedded tiny glass pieces inside soft lead grids. Cracks terminate at the lead boundary, wind bends the lattice harmlessly, and single damaged tiles swap out effortlessly.',
    links: {
      origin: {
        targetId: 'tcp_routing',
        why_zh: '分片隔离舱壁原理：坏了一小块仅局部重换，绝不让故障顺着整板蔓延全局。',
        why_en: 'Compartmentalized fault isolation: cracks stop at module seams rather than crashing the whole plane.'
      },
      cross: [
        {
          targetId: 'flying_buttress',
          why_zh: '哥特教堂的双重韧性组合：墙体靠飞扶壁外泄侧推，窗户靠铅条网分散风压。',
          why_en: 'Twin Gothic resilience: external buttresses offload wall thrust while lead grids flex under wind.'
        },
        {
          targetId: 'kintsugi',
          why_zh: '软性接缝比硬性整体拼接更能保住脆弱核心的长期存活。',
          why_en: 'Compliant seams outlast rigid monolithic bonds under repeated shock.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：追求无缝一整块玻璃幕墙或零隔离单体，一处受力全盘爆裂。',
        why_en: 'Counter-mirror: monolithic glass or unisolated single-line dependency.'
      }
    }
  },
  global_mit_control_loop: {
    id: 'global_mit_control_loop',
    cluster: 'resilience',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'eng',
    mediaType: 'video',
    region: 'global',
    mechanismTag_zh: '负反馈冗余 · 降级自治',
    mechanismTag_en: 'Local Feedback & Graceful Fallback',
    meta: 'MIT OpenCourseWare · 系统与控制论公开课',
    sourceUrl: 'https://ocw.mit.edu/',
    title_zh: '太空探测器为什么敢删掉“最聪明的中央决策”，保留三层笨拙局部容错电路？',
    title_en: 'Why Spacecraft Keep Dumb Local Fallback Loops Beside Smart Central Brains',
    body_zh:
      '深空探测器距离地球数光分、宇宙射线随时翻转内存位元。MIT 航天控制公开课强调：最可靠的高精系统从不押注“唯一完美软件”，而是让每个分系统保留物理机械保险与降级安全模式，哪怕主脑失联重启，姿控与散热仍靠低阶局部回路活下来。',
    body_en:
      'Deep-space probes face radiation bit-flips minutes away from human help. Aerospace engineering courses highlight graceful degradation: vital thermal and attitude loops stay grounded in simple local safing circuits so subsystems survive even when the smart main computer reboots.',
    steal_zh: '做任何重要计划，别只规划“A 方案完美运行”；先保住一条最朴素的局部保底死循环，保证跌不穿底线。',
    steal_en: 'Design a boring, autonomous fallback loop beneath your ambitious workflow so failures stay survivable.',
    fullText_zh:
      '在 MIT OpenCourseWare 开放的航空航天与系统工程课程里，容错设计的首要法则往往极其朴素：核心生命线（电源热控、姿态指向太阳）绝不能依赖单层高复杂度软件栈。\n\n航天器架构把智能分成“高层规划层”和“低阶反射保命层”：当宇宙射线击中主处理器造成逻辑异常，底层硬件看门狗立即接管，切换进功耗极低、逻辑极少的“安全模式”（Safe Mode），先对齐太阳帆板充电保暖，再慢慢等地面逐行诊断。\n\n越是顶级的系统越像生物黏菌——局部先能保命自治，才有资格谈高层智能协同。',
    fullText_en:
      'Aerospace systems courses on MIT OpenCourseWare stress layered autonomy over brittle brilliance. Because cosmic rays flip bits millions of kilometers from Earth, spacecraft guard high-level navigation behind minimal hardware watchdogs that trip straight into Safe Mode—locking solar panels and thermal survival locally while the main brain resets.',
    links: {
      origin: {
        targetId: 'slime_mold',
        why_zh: '去中心化保底自治：即使主干受阻，末端局部循环依然能独立维持系统存活。',
        why_en: 'Decentralized local autonomy keeps critical functions alive when central links stall.'
      },
      cross: [
        {
          targetId: 'tcp_routing',
          why_zh: '数据包超时绕行与航天器安全模式降级，都在容忍故障而非幻想零故障。',
          why_en: 'Both assume partial failure is normal and engineer graceful rerouting instead of fragility.'
        },
        {
          targetId: 'bird_claw',
          why_zh: '脱离主脑指令之后还能自动锁住保底姿态，靠的正是底层硬件安全结构。',
          why_en: 'Hardware safing locks survival state automatically even when active control sleeps.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：押注“不可能出错的单核完美主义”，一失灵即全线失控。',
        why_en: 'Counter-mirror: single-point optimization with no fallback buffer.'
      }
    }
  },

  // === 5. EMERGENCE / 涌现演化 (4 cards) ===
  cn_fanpu_boids: {
    id: 'cn_fanpu_boids',
    cluster: 'emergence',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'bio',
    mediaType: 'column',
    region: 'cn',
    mechanismTag_zh: '三条局部规则 · 鸟群涌现',
    mechanismTag_en: 'Three Local Rules → Swarm Choreography',
    meta: '返朴 · 科普与物理前沿专栏',
    sourceUrl: 'https://www.fanpu.cn/',
    title_zh: '天上万只椋鸟同时拐弯为什么从不撞车？没有领头鸟，只有三条“近邻口令”',
    title_en: 'Starling Murmurations: How Three Tiny Local Rules Choreograph 10,000 Birds',
    body_zh:
      '黄昏上万只椋鸟瞬间聚散成庞大流体波浪，看似背后有将军发号施令。其实科学模拟早已证明，每只鸟只需盯紧身边六七个邻居遵守三条死规则——别撞太近、别跟丢了、往邻居平均方向拐——宏大有序的群体智慧瞬间涌现。',
    body_en:
      'Ten thousand starlings twist in sweeping dusk waves without a single leader bird. Simulations prove only three local neighbor rules—avoid collisions, align heading, stay near group center—give rise to fluid swarm intelligence.',
    steal_zh: '管不好多人协作时，别急着写一百页总控指挥手册；把每个单元只盯紧的 3 条局部交互定清楚，大秩序自己长出来。',
    steal_en: 'Instead of heavy central micromanagement, define 3 crisp local interaction rules and let order emerge.',
    fullText_zh:
      '科学专栏反复探讨过生物物理学中最迷人的集体相变问题：椋鸟群（Starling murmuration）。\n\n物理学家曾用统计力学模型分析高速摄影轨迹，惊人地发现信息传递在鸟群中是“无标度关联”的——无论鸟群规模是五百只还是一万只，只要边缘一只鸟受惊偏转，整个群落都能在毫秒间协调转向。\n\n秘密不在于鸟群有超级视力看清全盘，而在于每只鸟严格只处理“拓扑意义上最近的 6 到 7 只邻居”。这跟布雷斯悖论及森林菌丝网共同说明：复杂大系统的最优协调往往发生在局部拓扑尺度，而不是自上而下的中央总控表。',
    fullText_en:
      'Statistical physics studies of starling murmurations show scale-free correlation: turning ripples propagate cleanly across ten thousand birds in milliseconds. Yet no leader exists; each bird tracks only its 6–7 closest topological neighbors using separation, alignment, and cohesion rules—proving macro choreography emerges from clean local rules.',
    links: {
      origin: {
        targetId: 'wood_wide_web',
        why_zh: '没有中央大脑，却靠邻近节点之间极简信号交换涌现出全局协调智慧。',
        why_en: 'Global coordination emerging strictly from local neighbor exchanges without central command.'
      },
      cross: [
        {
          targetId: 'schelling_point',
          why_zh: '个体无需开会通气，只靠对齐少数显著局部参照，就能瞬间自发收敛。',
          why_en: 'Shared local cues let independent agents converge without prior coordination.'
        },
        {
          targetId: 'slime_mold',
          why_zh: '简单局部试探 + 实时邻居反馈，往往比预先算死全局路线更鲁棒高效。',
          why_en: 'Local exploration paired with neighbor feedback outperforms rigid pre-planned routing.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '反面对照：试图由唯一控制塔逐一规定每个成员每步动作的死板科层调度。',
        why_en: 'Counter-mirror: central micromanagement choking under coordination delay.'
      }
    }
  },
  cn_allhistory_silkroad: {
    id: 'cn_allhistory_silkroad',
    cluster: 'emergence',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'history',
    mediaType: 'website',
    region: 'cn',
    mechanismTag_zh: '谢林焦点 · 自发汇聚枢纽',
    mechanismTag_en: 'Oasis Focal Nodes & Self-Formed Network',
    meta: '全历史 · 时空关系图谱',
    sourceUrl: 'https://www.allhistory.com/',
    title_zh: '丝绸之路不是谁画在地图上的公路：绿洲水源怎样逼出横跨欧亚的商业汇聚点？',
    title_en: 'The Silk Road Was Never Planned: How Desert Oases Naturally Formed Trade Hubs',
    body_zh:
      '打开交互式历史地图就能看见，古代商旅没人提前规划过“跨洲物流干线”。但在戈壁荒漠里，人畜每隔两天半必须补一次水——天然雪水绿洲自动成为彼此唯一的“谢林焦点”，商队不约而同在这些节点汇合，长出文明交换大动脉。',
    body_en:
      'No emperor drafted a continental highway blueprint for the Silk Road. Because desert caravans needed water every few days, rare snowmelt oases served as unavoidable Schelling focal points where distant merchants naturally converged.',
    steal_zh: '想把分散的人群或想法聚到一起，别硬靠口号组织；提供几个地理或语义上“绕不开的补水站”枢纽即可。',
    steal_en: 'Instead of forcing meetings across scattered agents, place unmistakable watering-hole hubs they naturally share.',
    fullText_zh:
      '在全历史交互时空图谱上回溯丝绸之路千年演变，最反直觉的事实在于：它既没有起点终点牌坊，也并非一条单一宽路，而是一张随水源、政权与季节动态呼吸的网络。\n\n塔克拉玛干沙漠边缘的敦煌、楼兰、撒马尔罕，本质上是大自然在地理荒原上按下的固定锚点。无论来自长安还是罗马的商队，语言不通、货币不同，却都必须停在有淡水的同一口绿洲——一旦被迫停靠于同处，译经、换货、造纸技术传播就作为副产品自发涌现。\n\n这与森林菌根网母树枢纽、博弈论谢林点一样：少数天然焦点就足以把无序游走折叠成高效交换网。',
    fullText_en:
      'Tracing Eurasian trade maps reveals the Silk Road had no central architect. Across harsh deserts, rare snowmelt oases like Dunhuang and Samarkand imposed unavoidable biological constraints. Merchants sharing no language or currency still converged at identical water hubs, letting exchange, translation, and technology diffusion emerge naturally.',
    links: {
      origin: {
        targetId: 'schelling_point',
        why_zh: '绿洲水源就是地理现实版的“谢林点”：零事先协商也必然在同一处相逢。',
        why_en: 'Desert oases function as physical Schelling points forcing uncoordinated convergence.'
      },
      cross: [
        {
          targetId: 'wood_wide_web',
          why_zh: '商队绿洲与森林老树枢纽结构同构：少数必经焦点支撑起跨尺度资源交换网。',
          why_en: 'Trade oases mirror forest hub trees in anchoring multi-hop resource flow.'
        },
        {
          targetId: 'braess_paradox',
          why_zh: '当某个关口盲目拓宽或被强行截断时，商队会立刻沿网络重新绕行引发整体格局洗牌。',
          why_en: 'Shows how shifting one hub dynamically reshapes flow across the whole network.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '反面对照：脱离水草约束、只在地图上硬划笔直虚线的纸上新城。',
        why_en: 'Counter-mirror: top-down geometric plans ignoring natural convergence attractors.'
      }
    }
  },
  global_3b1b_life: {
    id: 'global_3b1b_life',
    cluster: 'emergence',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'math',
    mediaType: 'video',
    region: 'global',
    mechanismTag_zh: '极简局部律 · 计算涌现',
    mechanismTag_en: 'Minimal Neighbor Rule → Self-Replication',
    meta: '3Blue1Brown / 数学可视化专栏',
    sourceUrl: 'https://www.3blue1brown.com/',
    title_zh: '康威《生命游戏》：四个只看上下左右八格的小规则，怎么自己长出会复制的“计算机”？',
    title_en: 'Conway’s Game of Life: Four Neighbor Rules That Grow a Working Computer',
    body_zh:
      '棋盘上每个黑格既不懂全局也无记忆，只盯周围八个邻格执行四条小学生算术规则（太孤单死、太拥挤死、恰有三邻复活）。可只要在黑板上点开几组简单图案，下一秒竟然自己演化出游走飞船、信号门甚至能计算素数的图灵机。',
    body_en:
      'Each cell in Conway’s grid knows nothing about the whole board—only whether 2 or 3 of its 8 immediate neighbors are alive. Yet from four trivial local rules emerge gliders, clocks, and full universal computation.',
    steal_zh: '判断一套规则是不是好规则，别看它写得有多繁复；看“少量最简公理叠在一起”能不能长出意外新生命。',
    steal_en: 'Judge a rule set not by complexity, but by whether minimal local rules compound into rich unexpected behavior.',
    fullText_zh:
      '数学科普视频常常展示一个震撼画面：在无限二维方格纸上，仅凭四条局部生死判定，就长出了跨屏发射脉冲的“滑翔机枪”。\n\n这揭示了复杂系统的核心秘密——层间跃迁（Emergence）。我们在单个网格的局部方程里找不到“飞船”或“逻辑门”的字眼；但当成千上万个微元反复并行迭代彼此状态时，全新尺度的实体突然浮出水面。\n\n所以设计工具或规则时，与其事无巨细写满死规矩，不如打磨好“原子操作之间的相容接口”。',
    fullText_en:
      'On an infinite 2D grid, four trivial birth-and-survival rules spontaneously assemble into traveling gliders, pulse guns, and Turing-complete logic gates. No word in the micro-rules mentions gliders—higher-level machines emerge strictly through parallel local iteration.',
    links: {
      origin: {
        targetId: 'wood_wide_web',
        why_zh: '底层简单微元的并行反馈，自发长出完全超越个体视野的新秩序。',
        why_en: 'Parallel local iterations spontaneously produce macro-structures invisible at the single-node level.'
      },
      cross: [
        {
          targetId: 'schelling_point',
          why_zh: '没有全局设计图，局部交互却能在稳定图案处自动锁死成型。',
          why_en: 'Uncoordinated local steps lock into stable higher-order patterns.'
        },
        {
          targetId: 'cn_fanpu_boids',
          why_zh: '三行规则的椋鸟群与四行规则的格子宇宙，分享同一套自下而上涌现语法。',
          why_en: 'Boids flocking and cellular automata run on the same bottom-up emergence grammar.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '反面对照：每一像素都必须由最高司令部手工指定的强控制思维。',
        why_en: 'Counter-mirror: rigid top-down specification of every cell’s fate.'
      }
    }
  },
  global_quanta_ant_jam: {
    id: 'global_quanta_ant_jam',
    cluster: 'emergence',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'eng',
    mediaType: 'magazine',
    region: 'global',
    mechanismTag_zh: '反直觉拥堵 · 流量相变',
    mechanismTag_en: 'Counter-Intuitive Congestion Phase Shift',
    meta: 'Quanta Magazine · 数理与复杂系统杂志',
    sourceUrl: 'https://www.quantamagazine.org/',
    title_zh: '为什么越往蚁穴管道里加高速岔道，总搬运效率反而跌得越惨，蚂蚁却天生懂得避开？',
    title_en: 'Traffic Traps & Ant Highways: Why Adding Shortcuts Can Slow Whole Flows Down',
    body_zh:
      '人类开车见缝插针抢道结果整条高速瘫痪（布雷斯悖论），Quanta Magazine 报道的生物实验却发现，当行军蚁密度飙高时，前排工蚁会刻意用身体把“贪心抄近道”铺平的瓶颈填成活桥或强制分流，阻止个体最优把整体拖进死锁。',
    body_en:
      'Selfish drivers taking a new shortcut often make everyone slower (Braess’s paradox). Yet Quanta Magazine highlights how dense ant trails self-regulate by sacrificing speed or bridging bottlenecks—preventing greedy local shortcuts from gridlocking the colony.',
    steal_zh: '个体都在算自己的局部最优时，整体往往会集体坠入低谷；好机制要敢于按住“最诱人的那条近路”。',
    steal_en: 'When every agent chases local shortcuts, global throughput drops—healthy systems constrain tempting bottlenecks.',
    fullText_zh:
      '复杂系统杂志 Quanta 多次梳理过群体运动与网络拥堵悖论：当每辆车只追求“此时此刻自己的最短路程”时，新增一条捷径往往把原本还算均衡的两条旧路流量全都吸干，在交汇点一起堵死——即经典的布雷斯悖论。\n\n自然界里的火蚁和行军蚁演化出了更反直觉的局部自抑制规则：当碰撞频率超过临界值，部分工蚁干脆停下来让出通道甚至折返改选次优旧路，整体食物吞吐率立刻重新回升。\n\n“少开一条捷径，整体反而更快”——这不仅是交通学，也是团队协作、信息减负和产品减法的底层法则。',
    fullText_en:
      'Quanta Magazine frequently examines how local greed ruins shared flow—Braess’s paradox in traffic networks. Ant colonies solve it without central cops: once collision density spikes on a tempting shortcut, ants pause or switch back to slower secondary trails, restoring peak colony throughput.',
    links: {
      origin: {
        targetId: 'braess_paradox',
        why_zh: '正面印证布雷斯悖论：多开一条捷径如何诱发全局拥堵，而抑制贪心捷径反而救活系统。',
        why_en: 'Directly mirrors Braess’s paradox: unrestrained local shortcuts trap global throughput.'
      },
      cross: [
        {
          targetId: 'wood_wide_web',
          why_zh: '群落通过局部反馈阀门动态调配流量，维持整体代谢效率而不崩盘。',
          why_en: 'Local feedback valves keep macro exchange healthy across dense networks.'
        },
        {
          targetId: 'tcp_routing',
          why_zh: '互联网 TCP 拥塞控制同样靠主动退避降速，防止大家一起抢带宽导致彻底瘫痪。',
          why_en: 'TCP congestion backoff solves the exact same collective-greed collapse.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '对比两种误区：既不能彻底放任纯贪心自私博弈，也不能靠死板的单线禁令强压。',
        why_en: 'Contrasts healthy local backoff against rigid central bottlenecks.'
      }
    }
  },

  // === 6. PERCEPTION / 感知错觉 (4 cards) ===
  cn_ncpssd_figure_ground: {
    id: 'cn_ncpssd_figure_ground',
    cluster: 'perception',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'cognition',
    mediaType: 'paper',
    region: 'cn',
    mechanismTag_zh: '图底翻转 · 相对语境重构',
    mechanismTag_en: 'Figure-Ground Contextual Inversion',
    meta: '国家哲学社会科学文献中心 · 美学与视知觉论文',
    sourceUrl: 'https://www.ncpssd.cn/',
    title_zh: '视觉与认知里的“图底反转”：不改物体一毫，换掉背景语境为什么就变出新物种？',
    title_en: 'Figure-Ground Reversal: How Flipping Background Context Creates a New Object',
    body_zh:
      '格式塔心理学最经典的鲁宾花瓶图里，黑白像素从头到尾一粒未改：把黑当背景看到的是白色花瓶，把白当背景瞬间跃出两张黑色侧脸。认知研究指出，大脑判读意义永远先看“什么是底色、什么算主体”，颠倒图底就能零成本翻转理解。',
    body_en:
      'In Rubin’s vase illusion, not a single pixel shifts. Treat black as background and you see a white chalice; flip white into background and two faces leap out. Meaning lives in the frame separating figure from ground.',
    steal_zh: '卡死在一个无解问题上时，先别急着改动核心部件；试着把原来的“副产品 / 背景板”翻过来当主角。',
    steal_en: 'When stuck inside a problem, leave the core untouched and invert what counts as backdrop vs. protagonist.',
    fullText_zh:
      '在国内开放可检索的哲学社会科学论文库中，格式塔（完形心理学）的“图与底关系”一直被视为突破思维定式的利器。\n\n人脑为了节省算力，习惯把画面划出“突出的前景（Figure）”和“可忽略的底景（Ground）”。边界轮廓线其实同时属于两边，但大脑强行只把它指派给前景那一方。\n\n一旦刻意训练“图底反转”（比如分析一款产品失败时，不看功能清单，专门看用户什么时候离开并关掉它；写小说时不写主角情绪，专门写围绕他的旁人反应），原先完全被视而不见的空白处会瞬间显露出新结构。',
    fullText_en:
      'Gestalt figure-ground theory notes that shared borders appear to belong strictly to whichever region the brain promotes as foreground, erasing the other side as mere backdrop. Intentionally reversing figure and ground—studying why users ignore a feature instead of what they click—uncovers hidden structure at zero cost.',
    links: {
      origin: {
        targetId: 'checker_shadow',
        why_zh: '共享同一条感知底层律：人眼与人脑从不孤立读取像素，只通过与周围背景的关系定义主体。',
        why_en: 'Shares the exact relativity principle: perception reads figure strictly relative to ground.'
      },
      cross: [
        {
          targetId: 'ship_of_theseus',
          why_zh: '连什么是“同一艘船”都取决于参照语境——改变视角，定义边界立刻迁移。',
          why_en: 'Identity boundaries shift just as figure-ground borders shift with framing.'
        },
        {
          targetId: 'simpson_paradox',
          why_zh: '换一个分组参照底图，原本同一份数据的胜负趋势直接一百八十度反转。',
          why_en: 'Re-framing data groups flips statistical conclusions identically to figure-ground reversal.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '反面对照：抽干上下文语境、只死盯一个孤立数字判断好坏的隧道视野。',
        why_en: 'Counter-mirror: stripping context away to judge isolated metrics blindly.'
      }
    }
  },
  cn_thepaper_goodhart: {
    id: 'cn_thepaper_goodhart',
    cluster: 'perception',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'cognition',
    mediaType: 'column',
    region: 'cn',
    mechanismTag_zh: '古德哈特定律 · 标尺反噬',
    mechanismTag_en: 'Goodhart Metric Distortion',
    meta: '澎湃新闻 · 思想市场专栏',
    sourceUrl: 'https://www.thepaper.cn/',
    title_zh: '指标一变成考核目标就会立刻失效：为什么“刷阅读数”反而杀死了真实思考？',
    title_en: 'Goodhart’s Law: Why Turning a Signal Into a Target Breaks What It Measured',
    body_zh:
      '一开始“被引用次数”或“阅读时长”只是真实价值的影子。思想市场多篇专栏分析指出：一旦组织把影子本身定成奖惩唯一标尺，所有人就会专门制造空心长文和互引联盟去投喂标尺——表盘数值越漂亮，真实认知深度越干瘪。',
    body_en:
      'Citations or read time start as honest side-effects of real insight. Yet once institutions turn that proxy into a strict target, people optimize for gaming the meter—producing hollow spectacles whose numbers soar while real substance collapses.',
    steal_zh: '小心自己设下的“虚假定量目标”：一旦感觉自己在为了凑打卡数或刷收藏数行动，立刻换回质感对照标尺。',
    steal_en: 'Audit your metrics: the moment you act to satisfy a counter rather than real curiosity, discard that counter.',
    fullText_zh:
      '社会科学与经济专栏反复引用的“古德哈特定律”（Goodhart’s Law）指出：当一项观察指标变成强施压目标时，它就不再是一个好指标。\n\n原因不在于人们天性懒惰，而在于感知系统与真实世界出现了“代理错位”：真实能力是多维、难量化的暗物质，KPI 只是选出来的一个一维投影；疯狂向单一投影做梯度上升，必然顺带拉爆所有没被写进指标的隐性质量。\n\n这正是为什么透镜在设计上弱化“囤了几万张卡、连续打卡多少天”，而强调用“底层原理对照”和“看过即降频”把注意力推回真实探索。',
    fullText_en:
      'Goodhart’s Law observes that when a measure becomes a target, it ceases to be a good measure. Optimizing fiercely along a one-dimensional proxy exploits blind spots outside that proxy, inflating scores while hollowing out real quality—which is why qualitative mechanism comparisons beat raw collection counters.',
    links: {
      origin: {
        targetId: 'metric_tunnel_anti',
        why_zh: '直接剖析“指标隧道效应”背后的数学必然：单一数字标尺迟早反噬其原初意图。',
        why_en: 'Directly explains why single-metric obsession corrupts the goal it meant to protect.'
      },
      cross: [
        {
          targetId: 'checker_shadow',
          why_zh: '都揭示感知系统对“表观读数”的易骗性：表盘数字没变或更高，真实明暗可能截然相反。',
          why_en: 'Both reveal how easily single readouts fool perception when decoupled from real structure.'
        },
        {
          targetId: 'simpson_paradox',
          why_zh: '汇总表盘看似全面上升，拆开真实子维度却可能全线衰退。',
          why_en: 'Aggregate proxies can look bright even while every underlying slice decays.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '对照反思：把收藏数字、打卡天数当作思考进展替代品的幻觉。',
        why_en: 'Direct mirror: mistaking vanity collection numbers for cognitive growth.'
      }
    }
  },
  global_sep_chinese_room: {
    id: 'global_sep_chinese_room',
    cluster: 'perception',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'philosophy',
    mediaType: 'website',
    region: 'global',
    mechanismTag_zh: '句法 vs 语义 · 理解边界',
    mechanismTag_en: 'Syntax Simulation vs. Grounded Meaning',
    meta: 'Stanford Encyclopedia of Philosophy · 斯坦福哲学百科',
    sourceUrl: 'https://plato.stanford.edu/',
    title_zh: '“中文屋”思想实验：完全不懂中文的人按规则册回信，算不算“真正理解”？',
    title_en: 'Searle’s Chinese Room: Does Flawless Symbol Matching Equal True Understanding?',
    body_zh:
      '哲学家塞尔假设：把一个不懂汉字的人关在屋里，只发给他一本极详尽的汉字笔画排列转换手册。屋外提问者收到的回信无懈可击，可屋里人从头到尾一个字意都不知道——外表再像理解的统计语法拼贴，和内心真正“搭通因果结构”之间仍隔一条深谷。',
    body_en:
      'Imagine locking a non-Chinese speaker in a room with an exhaustive rulebook mapping incoming squiggles to flawless outgoing replies. Outsiders are convinced the room speaks Chinese, yet inside there is only blind syntax manipulation without semantic grounding.',
    steal_zh: '检验自己是否真懂了一个概念，别看能不能顺口背出漂亮黑话；试着脱离原词换个毫不相干的学科重演一遍。',
    steal_en: 'Test true understanding by re-expressing an idea in an unrelated domain without relying on memorized jargon.',
    fullText_zh:
      '斯坦福哲学百科（SEP）对“中文屋”论证进行了长达四十年的学术综述与反驳梳理。\n\n在生成式模型已经能秒答一切标准话术的今天，这个 1980 年的思想实验反而变得格外锋利：仅仅顺着概率拼对下一串符号（句法），并不自动等同于把符号锚定回物理经验、感官因果与跨界同构图谱（语义）。\n\n这恰恰也是思维工具存在的理由：让你自己动手做“跨界同构对比”，亲手把概念在另一个完全陌生的世界里重新点亮，打破空洞词句模仿的幻觉。',
    fullText_en:
      'The Stanford Encyclopedia of Philosophy traces forty years of debate around Searle’s Chinese Room. In an era of fluent statistical text generation, the thought experiment cuts deeper than ever: flawless syntax does not automatically yield grounded meaning unless concepts connect across physical, causal, and cross-domain anchors.',
    links: {
      origin: {
        targetId: 'ship_of_theseus',
        why_zh: '共同追问本质归属：外在表现一模一样，到底什么才决定主体“仍是原来的那个理解”？',
        why_en: 'Both probe identity and authenticity beyond surface appearances.'
      },
      cross: [
        {
          targetId: 'checker_shadow',
          why_zh: '视觉会因外在对比错觉误判亮度，认知会因流畅套话错觉误判“我已经懂了”。',
          why_en: 'Fluent jargon tricks the mind into thinking it understands, just as contrast tricks the eye.'
        },
        {
          targetId: 'shepard_tone',
          why_zh: '音阶循环让人觉得一直在往上走，空洞专业词循环让人觉得一直在学深知识。',
          why_en: 'Just as Shepard tones fake endless ascent, fluent jargon can fake real learning.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '反面对照：只拿考试刷分或术语覆盖率替代真实认知贯通。',
        why_en: 'Counter-mirror: equating surface vocabulary or test scores with genuine comprehension.'
      }
    }
  },
  global_standard_flatland: {
    id: 'global_standard_flatland',
    cluster: 'perception',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'lit',
    mediaType: 'book',
    region: 'global',
    mechanismTag_zh: '维度盲区 · 升维切片',
    mechanismTag_en: 'Dimensional Horizon & Cross-Section Illusion',
    meta: 'Standard Ebooks · 公版精排书籍 · 《平面国》',
    sourceUrl: 'https://standardebooks.org/',
    title_zh: '《平面国》百年寓言：二维纸片人看到一个球体穿过桌面，只会以为是个“忽大忽小的圆圈”',
    title_en: 'Flatland (1884): How a 2D Square Sees a 3D Sphere as a Magic Shrinking Circle',
    body_zh:
      '维多利亚数学老师艾勃特写过一部绝妙科幻薄册：生活在桌面上的正方形永远没法想象“上下”是什么。当一个三维球体缓缓穿过桌面时，二维平面人按每一帧截面观察，只能看见一个无中生有、先膨胀再缩成黑点消失的神秘圆环。',
    body_en:
      'In Edwin Abbott’s 1884 classic, a 2D Square has no concept of "up." When a 3D Sphere passes straight through his flat plane, the Square only observes a dot mysteriously swelling into a large circle and shrinking back to nothing.',
    steal_zh: '你在单科里看到两个互相矛盾、忽左忽右的怪现象，很可能是某个“更高维统一实体”扫过当前视野留下的不同截面。',
    steal_en: 'Two bafflingly inconsistent slices in one field may just be cross-sections of a single higher-dimensional law.',
    fullText_zh:
      '精排公版名著《平面国》短短百页，却用最清澈的小说语言讲透了跨学科洞察的终极直觉。\n\n在单领域（平面）里看“随机共振、CD 抖动、胶片颗粒”，仿佛一个是生物学水流毛发，一个是 16-bit 采样，一个是银盐显影——完全不相干。\n\n可只要把视角往垂直方向拔高一维，你立刻看见：同一个三维立体球正在穿透三张不同介质的薄纸，在每一张纸上切出大小和颜色各异却共享同一圆心的投影截面。',
    fullText_en:
      'Edwin Abbott’s novella captures the core magic of structural thinking: phenomena that seem bizarre, magical, or unrelated inside a flat plane turn out to be ordinary slices of one coherent higher-dimensional object passing through.',
    links: {
      origin: {
        targetId: 'checker_shadow',
        why_zh: '局限在局部单帧平面里必然产生悖论或幻觉，拉升参照维度立刻看清一体全貌。',
        why_en: 'Flat-plane blindness produces paradoxes that vanish as soon as a higher reference axis opens.'
      },
      cross: [
        {
          targetId: 'shepard_tone',
          why_zh: '二维听觉阶梯与二维几何平面同构：局部永远觉得矛盾无限循环，跳出维度一看清清楚楚。',
          why_en: 'Mirrors the Shepard tone illusion: endless puzzle locally, transparent geometry from above.'
        },
        {
          targetId: 'simpson_paradox',
          why_zh: '忘掉隐藏第三维分组变量，二维统计表就会像平面人看球体一样演出荒诞逆转。',
          why_en: 'Omitting a third confounding axis flips 2D trends just like slicing a sphere onto a plane.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '反面对照：死守平面单一维度的绝对自信，把升维信号骂成无稽之谈。',
        why_en: 'Counter-mirror: mistaking a flat single-metric projection for all of reality.'
      }
    }
  }
  ,
  cn_sanlian_dougong: {
    id: 'cn_sanlian_dougong',
    cluster: 'gravity',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'bird_claw',
    bridgeFormula_zh: '重力下压 × 榫卯摩擦滑移 → 被动抗震自锁',
    bridgeFormula_en: 'Gravity Load × Mortise-Tenon Slip → Passive Seismic Damping',
    inFeed: true,
    paceTier: 'deep',
    domain: 'arch',
    mediaType: 'column',
    region: 'cn',
    mechanismTag_zh: '斗拱耗能 · 重力自稳',
    mechanismTag_en: 'Dougong Friction-Slip Damping',
    meta: '三联中读 · 建筑史专栏 · 应县木塔构造',
    sourceUrl: 'https://www.lifeweek.com.cn/',
    title_zh: '应县木塔千年不倒的物理密码：不用一颗铁钉，屋顶越沉斗拱咬得越死',
    title_en: 'Yingxian Wooden Pagoda: How Heavy Roofs Lock Nail-Free Brackets Against Quakes',
    body_zh:
      '现代钢筋混凝土硬抗地震靠的是刚性死扛，一旦超过屈服极限便脆性断裂。辽代应县木塔把数千吨重檐压在层层悬挑的斗拱之上：日常靠自身重力把榫卯死死压紧自锁；强震袭来时，斗拱构件之间允许发生毫米级摩擦滑移与微幅转动，把破坏性地震波能量直接转化为摩擦热耗散。',
    body_en:
      'Rigid concrete towers resist earthquakes through sheer stiffness until brittle fracture occurs. The 11th-century Yingxian Pagoda stacks thousands of tons of roof load onto interlocking Dougong brackets: vertical gravity locks the joints tight in calm weather, while strong quakes trigger controlled millimeter friction-slip that dissipates seismic energy.',
    steal_zh: '核心架构别做成“宁折不弯的死焊刚体”：用恒定基础负载保持日常锁定，在关键关节留出受控微滑移缓冲带。',
    steal_en: 'Avoid brittle rigid welds: use baseline load for daily lock-in, but allow controlled micro-slip at joints under shock.',
    fullText_zh:
      '矗立在山西朔州近千年的佛宫寺释迦塔（应县木塔）历经四十余次烈度地震仍巍然屹立，其结构力学正是“借力自锁”与“柔性耗能”的巅峰结合。\n\n全塔高达 67.31 米，未使用一枚铁钉，共采用五十四种不同形制的斗拱。沉重的屋盖荷载沿铺作层层下传，在静力状态下使木构件之间产生强大的正压力与静摩擦力，形成稳固的自锁骨架。\n\n而当水平地震加速度冲击塔身时，榫卯节点并非刚性固接，而是像半阻尼铰链一样发生微小错动与复位——既消解了共振峰值，又在震后凭借重力自动归位。',
    fullText_en:
      'Standing 67 meters tall without a single iron nail, the Yingxian Wooden Pagoda has survived over forty strong earthquakes. Its secret lies in Dougong timber brackets compressed beneath massive overhanging eaves: gravity generates high normal friction that locks the tower rigid under normal winds, yet during seismic pulses the mortise-tenon joints slide and rotate by millimeters, dissipating kinetic energy before settling back under gravity.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '同构于鸟爪肌腱与达芬奇木桥：把向下的重力负载直接转化为节点咬合锁紧力。',
        why_en: 'Shares passive gravity locking with bird tendons and Da Vinci’s timber bridge.'
      },
      cross: [
        {
          targetId: 'davinci_bridge',
          why_zh: '达芬奇互承桥与中式斗拱异曲同工：不靠外部紧固件，全凭几何叠压实现自承重。',
          why_en: 'Reciprocal timber geometry locks under downward weight without nails or glue.'
        },
        {
          targetId: 'flying_buttress',
          why_zh: '一个将侧推力导出墙外，一个将水平震动转化为节点滑移摩擦热。',
          why_en: 'Redirects destructive forces through smart structural geometry rather than brute mass.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：零容错刚性死焊结构，表面最硬，一遇强冲击便脆性崩断。',
        why_en: 'Counter-mirror: zero-slip rigid frames that shatter once stress exceeds yield.'
      }
    }
  },
  cn_fanpu_synchrony: {
    id: 'cn_fanpu_synchrony',
    cluster: 'emergence',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'wood_wide_web',
    bridgeFormula_zh: '弱耦合介质 × 脉冲相位微调 → 自发全局同步',
    bridgeFormula_en: 'Weak Shared Substrate × Phase Pulse Adjustment → Spontaneous Synchrony',
    inFeed: true,
    paceTier: 'deep',
    domain: 'physics',
    mediaType: 'column',
    region: 'cn',
    mechanismTag_zh: '脉冲耦合 · 自发同步',
    mechanismTag_en: 'Pulse-Coupled Synchronization',
    meta: '返朴 · 复杂系统与物理专栏',
    sourceUrl: 'https://www.kepuchina.cn/',
    title_zh: '惠更斯挂钟与东南亚萤火虫：没有指挥棒，成千上万个体怎样自发齐步走？',
    title_en: 'Huygens Pendulums & Fireflies: How Thousands Sync Without a Conductor',
    body_zh:
      '1665 年物理学家惠更斯病卧床榻，发现挂在同一根木梁上的两座摆钟，无论起初摆动相差多远，半小时后总会精准地反向同步摆动。东南亚红树林里的数千只萤火虫也是如此：每只虫子只看身边邻居闪光并微调自己的生物钟相位，几分钟内整片树林便开始整齐划一地明灭呼吸。',
    body_en:
      'In 1665 Christiaan Huygens noticed two pendulum clocks hanging from the same wooden beam always drifted into exact anti-phase synchrony. Southeast Asian fireflies run the same math: each insect nudges its internal timer slightly whenever a neighbor flashes, synchronizing thousands across a riverbank with zero leader.',
    steal_zh: '多智能体或多模块协作不需要高频中央广播，只要它们共享一根能传递微弱机械/状态耦合的“公共横梁”。',
    steal_en: 'Distributed modules need no central clock—just a shared substrate carrying weak phase nudges.',
    fullText_zh:
      '从心肌细胞起搏、大脑伽马脑电波同步，到电网交流发电机并网，自然界与工程界反复上演着同一幕“脉冲耦合振子同步”。\n\n惠更斯敏锐地意识到，秘密不在钟表内部齿轮，而在那根共用的木梁——摆锤每次摆动都会给木梁传递极微弱的反冲振动，进而微调另一座钟的相位差，直到两者陷入能量耗散最低的锁相态。\n\n数学家斯托加茨与三浦进一步证明：只要振子之间存在最基础的局部相位提前/延迟响应，全局同步几乎是拓扑必然。',
    fullText_en:
      'From cardiac pacemaker cells to power-grid generators, pulse-coupled oscillators achieve macro synchrony through weak local coupling. Huygens traced his two clocks’ alignment to imperceptible vibrations traveling along their shared wooden beam—each swing nudging the neighbor’s phase until both locked into a stable rhythm.',
    links: {
      origin: {
        targetId: 'wood_wide_web',
        why_zh: '无需中央总司令，仅凭共享底层介质中的微弱局部信号交换便涌现全局秩序。',
        why_en: 'Macro coordination emerges bottom-up via a shared substrate without central control.'
      },
      cross: [
        {
          targetId: 'schelling_point',
          why_zh: '一个是时间维度的相位汇聚，一个是博弈空间里的注意力焦点汇聚。',
          why_en: 'Phase convergence in time mirrors focal-point convergence in strategic space.'
        },
        {
          targetId: 'cn_fanpu_boids',
          why_zh: '鸟群靠局部邻近对齐涌现空间阵型，振子靠局部脉冲耦合涌现时间节拍。',
          why_en: 'Spatial alignment in Boids flocks parallels temporal phase-locking in oscillators.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '反面对照：依赖单一主时钟强行轮询发号施令，主节点一抖动全网失步。',
        why_en: 'Counter-mirror: single-master clock distribution that fails if the central broadcaster lags.'
      }
    }
  },
  cn_dpm_celadon: {
    id: 'cn_dpm_celadon',
    cluster: 'noise',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'crayfish',
    bridgeFormula_zh: '胎釉膨胀微差 × 冷却释放应力 → 审美级自然开片',
    bridgeFormula_en: 'Thermal Expansion Mismatch × Cooling Stress Release → Controlled Crazing',
    inFeed: true,
    paceTier: 'easy',
    domain: 'visual',
    mediaType: 'museum',
    region: 'cn',
    mechanismTag_zh: '可控裂纹 · 应力释放',
    mechanismTag_en: 'Controlled Thermal Crazing',
    meta: '故宫博物院 · 数字文物库 · 宋代汝窑',
    sourceUrl: 'https://digicol.dpm.org.cn/',
    title_zh: '宋代汝窑“冰裂纹”：原本是烧瓷失误的釉面开裂，如何变成传世绝美纹理？',
    title_en: 'Song Ru-Ware Crazing: Turning Thermal Glaze Cracks Into Timeless Texture',
    body_zh:
      '陶瓷烧造中，胎体与釉层的热膨胀系数若不一致，出窑冷却时釉面就会被拉出裂纹。宋代窑工没有强行消除这层物理微差，而是精确把控胎釉收缩比，让应力沿着成千上万条蝉翼般的细微裂隙均匀释放——既消除了整器炸裂的内应力，又生出如冰似玉的立体光泽。',
    body_en:
      'When ceramic clay and glaze shrink at slightly different rates during cooling, tensile stress cracks the glaze. Song Dynasty Ru-ware potters calibrated this thermal mismatch rather than eliminating it, releasing internal tension across delicate overlapping hairline fissures that scatter light like fractured ice.',
    steal_zh: '无法彻底抹平的内部张力，与其强行压制到临界爆裂，不如引导它分散成细密可控的“微裂纹纹理”。',
    steal_en: 'Instead of suppressing unavoidable internal tension until catastrophic failure, vent it through fine controlled micro-fissures.',
    fullText_zh:
      '故宫博物院藏北宋汝窑青瓷洗、弦纹尊上，布满了如蝉翼、如冰裂的细密开片。\n\n从材料物理角度看，这是釉层膨胀系数略大于胎体所致：高温烧成后冷却收缩，釉面受到双向拉应力，遂沿微晶缺陷萌生网状微裂。\n\n高明之处在于“分形应力释放”——无数微米级细裂纹把原本集中在一点的断裂能均匀瓜分，使瓷器既不渗水也不崩口，还因多层裂隙折射光线而呈现深邃的“玛瑙润泽感”。',
    fullText_en:
      'Imperial Song Ru-ware preserved in the Palace Museum turns a classic kiln defect into supreme craft. By tuning the thermal expansion differential between stoneware body and celadon glaze, potters induced dense, overlapping micro-fissures that relieve tensile stress safely while refracting light beneath the surface.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '接纳受控微扰与非均匀颗粒，让系统摆脱脆性死板并焕发质感。',
        why_en: 'Embraces controlled micro-irregularity to prevent brittle uniformity and enrich texture.'
      },
      cross: [
        {
          targetId: 'film_grain',
          why_zh: '胶片颗粒用微观银盐晶粒打散数字平滑断层，汝窑开片用微晶裂隙打散单调釉面。',
          why_en: 'Micro-crystals in glaze scatter light much like silver-halide grain softens digital gradients.'
        },
        {
          targetId: 'kintsugi',
          why_zh: '金缮在器物破碎后用金漆显化裂痕，汝窑在出窑瞬间用物理应力预设冰裂美学。',
          why_en: 'Kintsugi honors post-firing fractures; Ru-ware choreographs micro-fractures during cooling.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '反面对照：追求绝对零瑕疵工业塑料面，结果毫无光影层次与时间生命感。',
        why_en: 'Counter-mirror: sterile, defect-free plastic surfaces lacking depth or organic life.'
      }
    }
  },
  cn_shidianguji_compass: {
    id: 'cn_shidianguji_compass',
    cluster: 'gravity',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'bird_claw',
    bridgeFormula_zh: '单丝悬吊零摩擦 × 重力垂直基准 → 捕获微弱地磁',
    bridgeFormula_en: 'Single-Silk Zero-Friction Suspension × Gravity Plumb → Faint Magnetic Readout',
    inFeed: true,
    paceTier: 'deep',
    domain: 'history',
    mediaType: 'book',
    region: 'cn',
    mechanismTag_zh: '缕悬减阻 · 顺势定向',
    mechanismTag_en: 'Silk-Thread Friction Elimination',
    meta: '识典古籍 · 宋《梦溪笔谈》· 技艺卷',
    sourceUrl: 'https://www.shidianguji.com/',
    title_zh: '沈括《梦溪笔谈》对比四种指南针：为什么“独缕悬法”最灵，水浮与指甲全输了？',
    title_en: 'Shen Kuo’s Four Compass Mounts: Why Single-Silk Suspension Beats Water and Pivot',
    body_zh:
      '北宋科学家沈括在《梦溪笔谈》里系统实验了磁针的四种装法：水浮法易晃荡、置指甲与碗沿摩擦太大转不动；唯有抽一根新蚕丝，用芥子大小的蜡把磁针粘在丝端悬于无风处——几乎消除了全部接触摩擦阻力，连地磁偏角的微弱扭力都清晰可辨。',
    body_en:
      'In Dream Pool Essays (1088), Shen Kuo tested four compass mounts: water floats sloshed, while fingernail and bowl-rim pivots suffered high friction. Suspending the needle from a single raw silk fiber with a mustard-seed dab of wax eliminated pivot drag, revealing even subtle geomagnetic declination.',
    steal_zh: '当核心信号极其微弱时，别急着放大信号功率，先检查支撑底座是不是引入了过大的接触摩擦力。',
    steal_en: 'When a signal is too weak to move the needle, strip away pivot friction before boosting signal power.',
    fullText_zh:
      '《梦溪笔谈·杂志一》记载：“方家以磁石磨针锋，则能指南，然常微偏东，不全南也。水浮多荡摇。指爪及碗唇上皆可为之，运转尤速，但坚滑易坠，不若缕悬为最善。其法取新纩中独茧缕，以芥子许蜡，缀于针腰，无风处悬之，则针常指南。”\n\n这段不足百字的实验记录是精密仪器设计的典范：把面接触（碗沿/指甲）与流体粘滞阻尼（水浮）替换为一维蚕丝的极小扭转刚度，使地磁场微弱力矩得以完整显现。',
    fullText_en:
      'Shen Kuo’s 11th-century comparison of compass mounts demonstrates precision mechanical decoupling: replacing solid-surface friction and fluid sloshing with a single untwisted silk filament drops torsional resistance near zero, allowing Earth’s faint horizontal magnetic field to align the needle cleanly.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '顺应自然力线与低阻力几何支撑，不靠蛮力对抗物理摩擦。',
        why_en: 'Aligns mechanics with natural force lines and minimal-resistance geometry.'
      },
      cross: [
        {
          targetId: 'env_lock',
          why_zh: '把启动与转向阻力降到物理极限，微弱意图或磁场就能顺滑驱动。',
          why_en: 'Eliminating friction taxes allows the smallest nudge to initiate clean movement.'
        },
        {
          targetId: 'cn_bird_quantum_noise',
          why_zh: '古人用蚕丝减阻读取地磁偏角，候鸟用视网膜量子自旋读取地磁倾角。',
          why_en: 'Two ultra-sensitive solutions for reading Earth’s whisper-quiet magnetic field.'
        }
      ],
      counter: {
        targetId: 'streak_anti',
        why_zh: '反面对照：高阻尼粗糙底座上硬推指针，耗尽能量也难以转动一格。',
        why_en: 'Counter-mirror: high-friction mounts that swallow delicate signals whole.'
      }
    }
  },
  cn_chinaxiv_metabolic: {
    id: 'cn_chinaxiv_metabolic',
    cluster: 'resilience',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'slime_mold',
    bridgeFormula_zh: '末端毛细不变性 × 分形树状级联 → 3/4 幂律低耗输运',
    bridgeFormula_en: 'Invariant Terminal Capillaries × Fractal Branching → 3/4 Power-Law Scaling',
    inFeed: true,
    paceTier: 'deep',
    domain: 'math',
    mediaType: 'paper',
    region: 'cn',
    mechanismTag_zh: '分形输运 · 克莱伯幂律',
    mechanismTag_en: 'Fractal Transport & 3/4 Scaling',
    meta: 'ChinaXiv · 复杂网络与城市标度律论文',
    sourceUrl: 'http://www.chinaxiv.org/',
    title_zh: '从蓝鲸血管到百万人口城市管网：为什么大型生命体的能耗只按体重的 3/4 次方增长？',
    title_en: 'From Whale Arteries to City Grids: Why Metabolic Cost Scales at the 3/4 Power',
    body_zh:
      '体重一万倍于小鼠的大象，每日所需热量却不是小鼠的一万倍，而是大约一千倍（M^0.75 标度律）。研究揭示：无论是哺乳动物主动脉向毛细血管逐级分叉，还是高韧性城市水电管网向末梢入户分支，只要遵循“空间填充 + 末端单元尺寸恒定 + 输运阻力最小化”的分形网络拓扑，就能随规模扩大自动省下 25% 线性能耗。',
    body_en:
      'An elephant 10,000 times heavier than a mouse burns only ~1,000 times the calories (Kleiber’s 3/4 power law). Both mammalian vascular trees and resilient urban utility grids achieve this sub-linear economy through space-filling fractal branching with invariant terminal nodes that minimize hydrodynamic drag.',
    steal_zh: '系统扩容十倍时，别把每条通道粗暴加粗十倍；保留标准化的轻量末梢接口，用分级分形主干网络承载流量。',
    steal_en: 'When scaling 10x, keep terminal endpoints standardized and route flow through hierarchical fractal trunks.',
    fullText_zh:
      '克莱伯定律（Kleiber’s Law）与韦斯特-布朗-恩奎斯特（WBE）分形网络模型揭示了自然界与人类基础设施共享的一条底层拓扑定理。\n\n如果输运网络按简单几何比例放大，血管阻力和泵送能耗会随体积线性甚至超线性飙升；而采用自相似分形分支，并保持最末端毛细血管/用户终端尺寸不变，系统在覆盖三维空间的同时把阻抗压到最低，从而涌现出跨越 27 个数量级的 3/4 幂律韧性。',
    fullText_en:
      'Across 27 orders of magnitude from intracellular organelles to whales and metropolitan supply grids, space-filling fractal networks with invariant terminal units minimize transport impedance, yielding sub-linear 3/4 metabolic scaling and high structural resilience.',
    links: {
      origin: {
        targetId: 'slime_mold',
        why_zh: '与黏菌血管网同构：主干粗细分级演化，末端细丝覆盖全空间且阻抗最低。',
        why_en: 'Shares hierarchical trunk-to-capillary optimization with Physarum slime mold networks.'
      },
      cross: [
        {
          targetId: 'tcp_routing',
          why_zh: '主干骨干网与末梢局域网分层解耦，兼顾大规模吞吐与局部容错。',
          why_en: 'Hierarchical backbone-to-edge routing balances macro throughput with local resilience.'
        },
        {
          targetId: 'wood_wide_web',
          why_zh: '森林菌丝网络同样靠分级通道将碳水化合物低耗输送到末梢幼苗。',
          why_en: 'Mycorrhizal webs distribute nutrients efficiently through multi-scale branching.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：无层级扁平广播或单管粗暴放大，规模翻倍即引发拥堵与能耗崩盘。',
        why_en: 'Counter-mirror: flat unbranched scaling where overhead explodes linearly with size.'
      }
    }
  },
  cn_yixi_overtone: {
    id: 'cn_yixi_overtone',
    cluster: 'perception',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'checker_shadow',
    bridgeFormula_zh: '舌尖构筑双共振腔 × 抑制基频 → 孤立泛音哨音',
    bridgeFormula_en: 'Dual Oral Cavities × Fundamental Suppression → Isolated Overtone Whistle',
    inFeed: true,
    paceTier: 'easy',
    domain: 'music',
    mediaType: 'video',
    region: 'cn',
    mechanismTag_zh: '共振滤波 · 泛音凸显',
    mechanismTag_en: 'Formant Cavity Filtering',
    meta: '一席 YiXi · 声学与民族音乐演讲精选',
    sourceUrl: 'https://www.yixi.tv/',
    title_zh: '一个人同时唱出两个声部：呼麦歌手怎样靠舌头把“隐藏泛音”滤成清晰哨音？',
    title_en: 'Throat Singing Physics: Sculpting Oral Cavities to Isolate Hidden Overtones',
    body_zh:
      '声带每次振动发出的从来不是单一音高，而是一整串按整数倍频率排列的泛音列（基频、八度、十二度、双八度……）。呼麦歌手用舌尖抵住上颚把口腔一分为二，精准调谐前后共鸣腔体积，像窄带滤波器一样把第 6 到第 12 泛音单独放大，听众便听到一条漂浮在低沉轰鸣之上的清亮哨音旋律。',
    body_en:
      'Every vocal fold vibration already contains an entire harmonic series. Throat singers press the tongue tip against the palate to split the vocal tract into twin resonant cavities, acting as a narrow bandpass filter that amplifies the 6th–12th harmonics into a crystal-clear whistle floating above a low drone.',
    steal_zh: '很多“新信号”本来就混在你的基础底噪里——不用重新发声，调整共鸣腔的滤波比例就能把隐藏层滤出来。',
    steal_en: 'The higher signal is often already inside your baseline—tune your resonant filter instead of adding new sources.',
    fullText_zh:
      '在声学频谱仪上观察呼麦（Khöömei），你会发现低沉持续的基频（Drone）始终没变，但舌位与唇形的毫米级移动改变着口腔共振峰（Formant）的中心频率。\n\n当某个共振峰恰好对准第 8 泛音或第 9 泛音时，该频率能量被放大十余分贝，其余谐波相对衰减，人耳便感知到仿佛另一个人在吹笛子的独立高音声部。',
    fullText_en:
      'Spectrograms of throat singing reveal a steady low fundamental drone alongside a sharp narrow formant peak steered by subtle tongue and lip shifts. Aligning that acoustic resonance with specific upper harmonics isolates a flute-like melody already latent inside the single voice.',
    links: {
      origin: {
        targetId: 'checker_shadow',
        why_zh: '改变频谱上下文的相对强弱对比，原本被掩蔽的隐藏成分立刻跃升为主角。',
        why_en: 'Shifting relative spectral contrast brings an occluded component straight into focus.'
      },
      cross: [
        {
          targetId: 'shepard_tone',
          why_zh: '同样利用人耳对泛音包络与相对频谱重心的感知错觉制造立体声场。',
          why_en: 'Exploits human auditory sensitivity to spectral envelopes and harmonic prominence.'
        },
        {
          targetId: 'cn_guqin_zoushou',
          why_zh: '古琴泛音轻点徽位抑制基频振动节点，呼麦用口腔共鸣腔滤出高次泛音。',
          why_en: 'Guqin harmonics damp fundamental modes by touch; throat singing filters them by cavity resonance.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '反面对照：只盯着基频单一响度拉满，把所有细腻泛音信息压成一团闷响。',
        why_en: 'Counter-mirror: boosting raw fundamental volume while crushing subtle harmonic detail.'
      }
    }
  },
  cn_zhenbaoguan_fankuan: {
    id: 'cn_zhenbaoguan_fankuan',
    cluster: 'perception',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'checker_shadow',
    bridgeFormula_zh: '高远×深远×平远三焦切换 → 散点透视全景空间',
    bridgeFormula_en: 'High × Deep × Level Sightline Shifts → Multi-Focal Spatial Immersion',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'visual',
    mediaType: 'painting',
    region: 'cn',
    mechanismTag_zh: '三远透视 · 移动视点',
    mechanismTag_en: 'Three-Distances Multi-Focal Optics',
    meta: '中华珍宝馆 · 北宋范宽《溪山行旅图》',
    sourceUrl: 'https://g2.ltfc.net/',
    title_zh: '范宽《溪山行旅图》的“三远法”：为什么一幅画里同时装得下仰视主峰与俯视溪桥？',
    title_en: 'Fan Kuan’s Three Distances: Fitting Upward Peaks and Downward Streams in One Frame',
    body_zh:
      '西方古典焦点透视把观者钉死在单眼固定机位，画高塔必然拍不全脚下街道。北宋山水《溪山行旅图》运用郭熙总结的“高远、深远、平远”三远法：山脚溪桥用平视引导走入，中景密林用深远层层推开，主峰巨碑则突然切换成仰视压迫——观者视线随卷轴游走时，大脑自动把多机位拼接成身临其境的立体宇宙。',
    body_en:
      'Single-point perspective freezes the viewer at one cyclopean pinhole. Fan Kuan’s monumental Song landscape blends Level, Deep, and High Distances in one scroll: eye-level entry at the stream bridge, deep horizontal layering through woods, and towering upward tilt for the main peak—letting the wandering eye assemble a living 3D world.',
    steal_zh: '复杂信息界面不必死守单一固定视角：按用户的浏览路径分段切换局部参照系，大脑会自动无缝缝合。',
    steal_en: 'Complex layouts need not lock into one rigid viewpoint—shift local perspective along the user’s reading path.',
    fullText_zh:
      '现藏的北宋范宽《溪山行旅图》高逾两米，画面下部溪水湍流、驴队行旅比例极小，却提供了真实的地面尺度锚点；中段云雾留白切断粘连，将主峰托举至半空；顶部雨点皴密如枪林，形成排山倒海的“高远”体量感。\n\n现代认知视觉研究证实，人类眼球本就通过连续扫视（Saccade）拼合场景，散点多焦构图恰恰顺应了人脑的动态参照机制。',
    fullText_en:
      'In Fan Kuan’s Travelers Among Mountains and Streams, a tiny mule train at the base calibrates human scale, a band of mist detaches the middle ground, and dense raindrop brushwork lofts the central peak into an overwhelming upward gaze—matching how human saccadic vision integrates shifting local frames.',
    links: {
      origin: {
        targetId: 'checker_shadow',
        why_zh: '人脑不依赖单一全局绝对坐标，而是随局部参照框与留白对比实时重构空间判断。',
        why_en: 'Vision integrates local relative contrast and framing rather than one fixed coordinate grid.'
      },
      cross: [
        {
          targetId: 'ryoanji_stone',
          why_zh: '龙安寺让观者移动脚步解锁遮挡视角，宋画把“移动视点”直接编进同一幅长卷。',
          why_en: 'Ryoan-ji requires walking to shift sightlines; Song scrolls embed shifting sightlines inside one canvas.'
        },
        {
          targetId: 'global_standard_flatland',
          why_zh: '跳出单一固定摄像机平面的限制，用多视角截面还原高维空间张力。',
          why_en: 'Escapes flat single-camera projection by compositing multi-angle cross-sections.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '反面对照：死守单一固定摄像头广角硬拉，边缘严重畸变且主体失去压迫力。',
        why_en: 'Counter-mirror: forcing everything into one rigid wide-angle pinhole until edges distort.'
      }
    }
  },
  cn_jiqizhixin_dropout: {
    id: 'cn_jiqizhixin_dropout',
    cluster: 'noise',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'crayfish',
    bridgeFormula_zh: '训练期随机遮蔽 30% 节点 → 迫使全网长出独立冗余表征',
    bridgeFormula_en: 'Random 30% Node Masking → Independent Distributed Representations',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'eng',
    mediaType: 'website',
    region: 'cn',
    mechanismTag_zh: '随机失活 · 抗过拟合',
    mechanismTag_en: 'Stochastic Dropout Regularization',
    meta: '机器之心 · 深度学习与神经计算原理',
    sourceUrl: 'https://www.jiqizhixin.com/',
    title_zh: '神经网络 Dropout 机制：训练时随机把一半神经元“拔掉电源”，为什么模型反而更聪明？',
    title_en: 'Neural Dropout: Why Randomly Unplugging Half the Neurons Makes AI Generalize Better',
    body_zh:
      '如果让神经网络所有节点每次一起训练，少数“强势神经元”就会偷懒结成死记硬背的脆弱同盟（过拟合），一遇到新考题就全盘崩溃。Dropout 在每轮训练中以 30%–50% 概率随机让部分节点临时断电失活——迫使剩下的每个神经元都必须学会独立扛起特征识别，最终涌现出极强泛化韧性。',
    body_en:
      'When every neuron trains together continuously, fragile co-adaptations memorize training noise and fail on new data. Dropout randomly silences 30–50% of units on each pass, forcing every surviving neuron to learn robust, standalone features instead of leaning on a brittle clique.',
    steal_zh: '团队演练或系统压测时，定期随机“断掉一个依赖项”，才能逼出每个模块的真实独立作战能力。',
    steal_en: 'Periodically unplug a familiar dependency during practice so every module learns true standalone resilience.',
    fullText_zh:
      '欣顿（Geoffrey Hinton）等人提出的 Dropout 灵感部分源于有性生殖中的基因随机重组：物种不押注于一套完美固定的基因组合，而是每次随机混合一半等位基因，防止有害共适应固化。\n\n在深度网络中，随机注入二项伯努利噪声（遮蔽节点）等效于同时训练指数级数量的稀疏子网络并在推理时做集成平均——受控随机性再一次击败了确定性死记硬背。',
    fullText_en:
      'Inspired in part by sexual reproduction’s random gene mixing, Dropout injects Bernoulli noise during training—effectively training an exponential ensemble of thinned subnetworks so no brittle co-dependency can dominate.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '主动向确定性系统注入受控随机扰动，打破局部死锁并激活全局泛化能力。',
        why_en: 'Injects controlled stochastic perturbation to break rigid lock-in and boost generalization.'
      },
      cross: [
        {
          targetId: 'slime_mold',
          why_zh: '剪掉过度依赖的单一捷径，迫使系统在多条备用路径上生长出真正韧性。',
          why_en: 'Prevents reliance on one brittle shortcut by cultivating multi-path redundancy.'
        },
        {
          targetId: 'dither',
          why_zh: '在量化或训练边界引入随机噪声，消除硬锁定带来的失真与僵化。',
          why_en: 'Uses randomized masking at boundaries to cure deterministic distortion.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：温室里零干扰死记硬背的脆弱冠军，一上真实考场立刻崩盘。',
        why_en: 'Counter-mirror: overfitted single-clique pipelines that collapse under real-world shift.'
      }
    }
  },
  cn_instrument_sheng: {
    id: 'cn_instrument_sheng',
    cluster: 'tension',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'bach_dom7',
    bridgeFormula_zh: '按孔闭管耦合簧片 × 双向呼吸持续和声 → 悬留不绝的共鸣张力',
    bridgeFormula_en: 'Finger-Hole Pipe Coupling × Bi-Directional Breath → Sustained Harmonic Tension',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'music',
    mediaType: 'music',
    region: 'cn',
    mechanismTag_zh: '按孔耦合 · 和声悬留',
    mechanismTag_en: 'Coupled-Pipe Harmonic Suspension',
    meta: '中国民族乐器数字博物馆 · 簧管声学 · 笙',
    sourceUrl: 'https://www.chnmusic.org/',
    title_zh: '中国传统“笙”的声学机关：不按指孔反而哑巴，按住指孔才让簧片与竹管咬合共鸣',
    title_en: 'The Chinese Sheng Mouth Organ: Closing Finger Holes to Couple Reed and Pipe',
    body_zh:
      '西洋笛箫松开指孔缩短管长发高音，而拥有三千年历史的“笙”恰恰相反：每根竹管底部嵌着一枚铜质自由簧片，管壁靠近下端开着一个泄气指孔。不按孔时气流直接漏走、簧片静止无声；唯有手指按闭指孔，竹管空气柱才与簧片频率咬合耦合，且吸气吹气皆能持续奏出多音和声张力。',
    body_en:
      'Unlike flutes that shorten air columns by opening holes, the 3,000-year-old Chinese Sheng keeps a vent hole open near each pipe’s base so air escapes silently. Pressing a finger hole seals the column, coupling pipe resonance to the free brass reed on both inhale and exhale for continuous polyphonic tension.',
    steal_zh: '把“默认态”设成安全泄压静默，只有当用户或信号主动闭合关键控制阀时，系统才进入高能共振输出。',
    steal_en: 'Default to an open, silent vent state; engage resonant output only when an intentional finger-hole gate closes.',
    fullText_zh:
      '笙是中国最古老的自由簧和声乐器，其声学构造启发了后来欧洲手风琴与口琴的发明。\n\n普通自由簧片若无共鸣管耦合，音色干涩且难控；笙巧妙地利用“开孔破坏驻波、闭孔建立耦合”的反向门控，使演奏者可以用一只手同时按闭四五根竹管，在呼吸往复之间托起绵延不断的五度、四度悬留和声背景。',
    fullText_en:
      'The Sheng’s coupled free-reed pipes inspired European reed organs and harmonicas. By venting air until a finger seals the lower hole, the player gates acoustic coupling cleanly and sustains rich fourth/fifth harmonic suspensions across both inhalation and exhalation.',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '通过持续不断的多声部悬留音程维持听觉引力，不急于在单拍内切断呼吸。',
        why_en: 'Sustains continuous harmonic intervals that hold auditory pull across breath cycles.'
      },
      cross: [
        {
          targetId: 'lead_spacing',
          why_zh: '有意识地控制“封闭与留空”的边界，才让真正发声的部分拥有饱满共鸣。',
          why_en: 'Intentional gating between open vents and closed chambers shapes crisp resonance.'
        },
        {
          targetId: 'cn_guqin_zoushou',
          why_zh: '民族乐器声学双璧：一个靠弦上微扰延音，一个靠簧管耦合持续和声。',
          why_en: 'Twin acoustic designs: string micro-friction vs. coupled free-reed harmonic sustain.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面对照：没有门控全管齐鸣的刺耳噪音，失去层次与呼吸悬停感。',
        why_en: 'Counter-mirror: ungated all-at-once blaring with zero harmonic phrasing or pause.'
      }
    }
  },
  global_wip_container: {
    id: 'global_wip_container',
    cluster: 'emergence',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'wood_wide_web',
    bridgeFormula_zh: '统一外部接口尺寸 × 内部装载完全自治 → 全球贸易相变',
    bridgeFormula_en: 'Standardized Box Interface × Internal Cargo Autonomy → Global Trade Phase Shift',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'eng',
    mediaType: 'magazine',
    region: 'global',
    mechanismTag_zh: '接口标准 · 生态相变',
    mechanismTag_en: 'Interface Standardization Phase Shift',
    meta: 'Works in Progress (UK) · 工业与系统演化长文',
    sourceUrl: 'https://worksinprogress.co/',
    title_zh: '集装箱如何改写世界经济：不改货船引擎，只统一“扭锁与箱体尺寸”引发的链式涌现',
    title_en: 'The Box That Changed Trade: How Standardizing Twist-Locks Triggered a Global Phase Shift',
    body_zh:
      '1950 年代之前，散装货船一半时间停在码头靠搬运工逐袋扛货，海运成本高到跨国制造无从谈起。马尔科姆·麦克莱恩没有去造更快的船，而是死磕一件事：规定所有货箱统一角件扭锁接口。一旦卡车、火车、吊机和货轮共享同一接口协议，装卸成本暴跌 95%，全球供应链自发重组涌现。',
    body_en:
      'Before the 1950s, cargo ships spent half their lives in port being unloaded sack by sack. Malcom McLean didn’t invent a faster engine—he standardized the corner twist-lock interface. Once trucks, cranes, railcars, and ships shared one plug-and-play boundary, handling costs plunged 95% and global supply chains self-organized.',
    steal_zh: '打通多系统协作最狠的杠杆不是重写每个模块内部，而是死守一个极简、不可篡改的外部连接接口。',
    steal_en: 'The highest-leverage move across messy subsystems is locking down one tiny, invariant external interface.',
    fullText_zh:
      '英国深度长文杂志 Works in Progress 曾深入剖析集装箱标准化的系统经济学：集装箱箱体内部可以装香蕉、精密机床或家具（内部完全黑盒自治），但外部八个角件的开孔尺寸与起重机吊具分毫不差。\n\n这种“内部高度自由 + 边界严格标准”的拓扑架构，直接催生了跨洋准时制生产、港口自动化与现代全球化。',
    fullText_en:
      'As Works in Progress documents, containerization succeeded by separating internal cargo freedom from a rigid external corner-casting standard—allowing ships, cranes, rail, and trucks to interoperate without central micromanagement.',
    links: {
      origin: {
        targetId: 'wood_wide_web',
        why_zh: '不同物种（卡车/轮船/铁路）无需统一内部结构，只要接入同一底层交换接口便涌现全球网络。',
        why_en: 'Heterogeneous agents coordinate globally once plugged into a shared exchange protocol.'
      },
      cross: [
        {
          targetId: 'schelling_point',
          why_zh: '标准接口就是工程世界里的“谢林焦点”：各方无需逐一谈判就能零摩擦对接。',
          why_en: 'A standard interface acts as an engineering Schelling point for zero-friction coordination.'
        },
        {
          targetId: 'tcp_routing',
          why_zh: 'TCP 数据包统一包头格式、不管载荷内容，与集装箱统一角件如出一辙。',
          why_en: 'IP packet headers standardize routing boundaries regardless of payload, just like ISO containers.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '反面对照：试图从上到下统一规定每艘船装什么货、怎么摆的中央调度表。',
        why_en: 'Counter-mirror: top-down central manifests dictating internal cargo instead of standardizing the box.'
      }
    }
  },
  global_nautilus_cephalopod: {
    id: 'global_nautilus_cephalopod',
    cluster: 'emergence',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'wood_wide_web',
    bridgeFormula_zh: '皮肤感光蛋白 × 腕足本地神经节 → 去中心瞬时伪装',
    bridgeFormula_en: 'Dermal Opsins × Local Arm Ganglia → Decentralized Instant Camouflage',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'bio',
    mediaType: 'magazine',
    region: 'global',
    mechanismTag_zh: '分布式感知 · 局部自治',
    mechanismTag_en: 'Distributed Dermal Sensing',
    meta: 'Nautilus Science Magazine (US) · 神经与演化专题',
    sourceUrl: 'https://nautil.us/',
    title_zh: '色盲章鱼怎样 0.3 秒模仿珊瑚花纹？它的八条腕足和皮肤自己长着“分布式小脑”',
    title_en: 'How Colorblind Octopuses Match Coral in 0.3s: Distributed Intelligence in Skin and Arms',
    body_zh:
      '章鱼眼睛其实是色盲，且三分之二的神经元不在大脑里，而分布在八条腕足和皮肤中。研究发现，章鱼皮肤表面分布着与视网膜同源的感光蛋白（Opsin），皮肤细胞能在不请示大脑的情况下直接感应周围光影纹理并拉动色素囊扩张——把“感知-决策-执行”下放到每一平方厘米皮肤。',
    body_en:
      'Octopuses are colorblind, and two-thirds of their neurons live in their arms and skin rather than a central brain. Light-sensitive opsins embedded directly in the skin sense local brightness and texture, triggering chromatophores locally in 300 milliseconds without waiting for central orders.',
    steal_zh: '高频实时响应别全往中央服务器或主大脑塞：把传感器和轻量执行器直接绑在边缘皮肤层。',
    steal_en: 'Never route high-frequency local reactions through a central bottleneck—pair sensors and actuators at the edge.',
    fullText_zh:
      '美国科普杂志 Nautilus 曾深度报道头足类动物的“非中心化神经架构”：切断章鱼腕足与大脑连接后，腕足依然能自主抓取食物并避开有毒刺激。\n\n在毫秒级逃生伪装任务中，若所有像素信息先传回中枢处理再下发指令，延迟足以致命；章鱼演化出的解法是让皮肤自带局部闭环感知，中枢只负责宏观情绪与意图基调。',
    fullText_en:
      'Nautilus highlights how cephalopods bypass central neural latency: dermal opsins and peripheral arm ganglia form local sensorimotor loops capable of rapid camouflage and object handling without central round-trips.',
    links: {
      origin: {
        targetId: 'wood_wide_web',
        why_zh: '去中心化局部闭环驱动全局自适应，无需事事汇报中央指挥部。',
        why_en: 'Local sensorimotor loops drive global adaptation without central micromanagement.'
      },
      cross: [
        {
          targetId: 'slime_mold',
          why_zh: '没有大脑的单细胞黏菌与分布式神经章鱼共同证明：智能可以长在网络边缘。',
          why_en: 'Both slime mold and octopus arms prove adaptive intelligence thrives at the periphery.'
        },
        {
          targetId: 'cn_fanpu_boids',
          why_zh: '每个局部单元只看邻近环境即时响应，整体涌现出惊人的高度协调。',
          why_en: 'Local neighbor-level reactivity produces seamless whole-body coordination.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '反面对照：所有边缘信号必须层层上报中心审批，等指令回来早已错失战机。',
        why_en: 'Counter-mirror: high-latency central command loops that freeze edge responsiveness.'
      }
    }
  },
  global_quanta_fold: {
    id: 'global_quanta_fold',
    cluster: 'gravity',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'bird_claw',
    bridgeFormula_zh: '平行四边形折痕几何 × 自由度耦合 → 零胶水超材料自锁',
    bridgeFormula_en: 'Parallelogram Crease Geometry × Coupled Degrees of Freedom → Metamaterial Lock',
    inFeed: true,
    paceTier: 'deep',
    domain: 'math',
    mediaType: 'magazine',
    region: 'global',
    mechanismTag_zh: '折纸拓扑 · 单自由度联动',
    mechanismTag_en: 'Miura-Ori Single-DOF Kinematics',
    meta: 'Quanta Magazine (Simons Foundation) · 几何与超材料',
    sourceUrl: 'https://www.quantamagazine.org/',
    title_zh: '缪拉折纸的几何魔法：一张薄纸按平行四边形折出折痕，拉一角整张图瞬间同步展开',
    title_en: 'Miura-Ori Origami Math: Pull One Corner and an Entire Sheet Unfolds in Synchrony',
    body_zh:
      '普通地图折叠需要逐行逐列打开，还容易在十字折痕交叉处撕裂。日本天体物理学家三浦公亮发明的“缪拉折纸”让折痕交角略偏离 90 度：整张二维平面瞬间坍缩成只有一个机械自由度（1-DOF）的联动机构——捏住对角轻轻一拉，所有单元同步展开；受压时面内自动横向收缩（负泊松比）形成抗压拱壳。',
    body_en:
      'Standard grid maps tear at four-way intersections and require sequential unfolding. Astrophysicist Koryo Miura tilted the crease angles slightly off 90°, collapsing the entire sheet into a single-degree-of-freedom linkage: pull two opposite corners and every facet unfolds simultaneously, while compression causes auxetic lateral contraction.',
    steal_zh: '把几十个独立开关通过几何结构耦合成“单自由度联动机关”，操作复杂度瞬间从 O(N) 降到 O(1)。',
    steal_en: 'Couple N independent parts into a 1-DOF geometric linkage so one single gesture controls the whole system.',
    fullText_zh:
      '西蒙斯基金会旗下 Quanta Magazine 多次报道刚体折纸拓扑在航天与超材料中的突破：缪拉折纸每一个顶点连接四条折痕，满足山谷折线角度互补条件，从而把整张板的运动约束在一条一维流形上。\n\n航天太阳能帆板借此实现单电机一键展收，而建筑与防撞材料则利用其反向折痕互锁抵御外部重压。',
    fullText_en:
      'Quanta Magazine details how rigid origami mathematics turns flat sheets into programmable metamaterials: tilted four-crease vertices reduce dozens of panels to one coupled degree of freedom for space solar arrays and auxetic impact shells.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '用纯粹几何联动把多关节收放耦合为单一动作，零额外电机与紧固件。',
        why_en: 'Pure geometric coupling coordinates multi-joint locking from one single input.'
      },
      cross: [
        {
          targetId: 'davinci_bridge',
          why_zh: '达芬奇木桥靠梁柱正交互承咬合，缪拉折纸靠倾斜折痕拓扑联动自锁。',
          why_en: 'Timber interlocking in Da Vinci’s bridge parallels crease-angle locking in Miura-ori.'
        },
        {
          targetId: 'global_jstage_origami_stent',
          why_zh: '同一套折纸拓扑在医学工程里变成可经导管微创送入血管的自展开支架。',
          why_en: 'The exact same crease topology powers self-deploying intravascular medical stents.'
        }
      ],
      counter: {
        targetId: 'streak_anti',
        why_zh: '反面对照：上百个互不联动的独立卡扣，每次展开和收起都要逐个手动硬掰。',
        why_en: 'Counter-mirror: uncoupled latches requiring manual effort on every single panel.'
      }
    }
  },
  global_imslp_polyrhythm: {
    id: 'global_imslp_polyrhythm',
    cluster: 'perception',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'checker_shadow',
    bridgeFormula_zh: '3 拍均分 × 2 拍均分叠加 → 听觉双稳态格式塔翻转',
    bridgeFormula_en: '3-Beat Division × 2-Beat Division → Auditory Bistable Gestalt Flip',
    inFeed: true,
    paceTier: 'easy',
    domain: 'music',
    mediaType: 'music',
    region: 'global',
    mechanismTag_zh: '复节奏 · 双稳态切换',
    mechanismTag_en: '3-Against-2 Polyrhythm Bistability',
    meta: 'IMSLP / Musopen · 国际公版乐谱与古典录音库',
    sourceUrl: 'https://imslp.org/',
    title_zh: '“3 对 2”复节奏的听觉魔术：同一段鼓点，为什么换个重音参照系就变成另一首曲子？',
    title_en: '3-Against-2 Polyrhythm: How Shifting Your Metric Anchor Transforms the Exact Same Beats',
    body_zh:
      '把一拍同时均匀切成 3 份和 2 份（公倍数 6 格里的 [1, 3, 5] 与 [1, 4]），物理声波完全不变，但听众只要在脑海里把重音锚定在三连音上，整段音乐就呈圆舞曲摇摆；一旦把重音切到二连音上，同一串音符立刻变成进行曲推进——这是听觉版的“鲁宾花瓶双稳态翻转”。',
    body_en:
      'Superimposing 3 equal beats against 2 (hits at [1, 3, 5] and [1, 4] on a 6-pulse grid) creates an acoustic Rubin vase: without changing a single note, anchoring attention on the triplet yields a waltz lilt, while anchoring on the duplet snaps the exact same audio into a crisp march.',
    steal_zh: '面对两套周期不同的任务流，别强行削足适履对齐，找到它们的最小公倍数节拍并设计清晰的重音切换点。',
    steal_en: 'Don’t force mismatched cycles into one rigid beat—find their least common multiple and design clean accent pivots.',
    fullText_zh:
      '在 IMSLP 国际乐谱库收录的勃拉姆斯《间奏曲》、肖邦《幻想即兴曲》以及西非曼丁鼓乐中，“3 对 2”（Hemiola / Sesquialtera）是制造律动悬念的经典武器。\n\n心理声学实验表明，人类工作记忆无法同时把两套互质节拍都当成主重音，因此听觉皮层会在两种组织框架之间交替翻转，产生迷人的立体摇曳感。',
    fullText_en:
      'From Chopin’s Fantaisie-Impromptu to West African drumming archived in public scores, 3-against-2 polyrhythm exploits auditory Gestalt bistability: the ear flips between duple and triple metric frames over an unchanged acoustic stream.',
    links: {
      origin: {
        targetId: 'checker_shadow',
        why_zh: '客观输入信号一分未改，仅切换大脑选定的参照框架，主观感知就彻底翻转。',
        why_en: 'Identical physical input flips completely when the brain shifts its reference frame.'
      },
      cross: [
        {
          targetId: 'cn_ncpssd_figure_ground',
          why_zh: '视觉里的“图与底互换”在听觉时间轴上就是“三拍子与二拍子重音互换”。',
          why_en: 'Visual figure-ground reversal translated onto the musical time axis.'
        },
        {
          targetId: 'shepard_tone',
          why_zh: '利用多层周期错位欺骗听觉追踪器，在有限小节里制造无限律动张力。',
          why_en: 'Layers offset cycles to create perceptual depth and momentum.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '反面对照：所有声部死死踩在同一个单调四拍重音上，零框架切换余地。',
        why_en: 'Counter-mirror: every voice locked onto one flat, predictable downbeat.'
      }
    }
  },
  global_tnm_byobu: {
    id: 'global_tnm_byobu',
    cluster: 'perception',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'checker_shadow',
    bridgeFormula_zh: '折叠屏风微倾角 × 凹凸金箔漫反射 → 烛光暗室空间倍增',
    bridgeFormula_en: 'Zigzag Folding Angles × Textured Gold Leaf → Candlelit Spatial Amplification',
    inFeed: true,
    paceTier: 'easy',
    domain: 'arch',
    mediaType: 'museum',
    region: 'global',
    mechanismTag_zh: '金箔漫反射 · 暗室光学',
    mechanismTag_en: 'Low-Light Gold-Leaf Optics',
    meta: '东京国立博物馆 e国宝 · 桃山时代金碧屏风',
    sourceUrl: 'https://emuseum.nich.go.jp/',
    title_zh: '日本金碧屏风的暗室光学：没有电灯的年代，为什么要把整面画贴满凹凸金箔并折成折线？',
    title_en: 'Japanese Gold-Leaf Screens: Candlelit Optics Behind Zigzag Folding Panels',
    body_zh:
      '现代美术馆用强射灯照亮金屏风常显得刺眼，但它们原本是为没有电灯的深宅暗室设计的。匠人把金箔贴在略带肌理的和纸上，再把屏风折成锯齿折线立在摇曳烛火旁：不同折角的扇面将微弱烛光向四周柔和漫反射，让金色云霞仿佛在黑暗中自己发光，并把幽闭内室化为开阔天地。',
    body_en:
      'Viewed under harsh museum spotlights, Momoyama gold-leaf screens look dazzling; in their native candlelit interiors, they were optical engines. Zigzag folding angles and textured washi backing scattered faint candlelight across the room, making golden clouds glow from within and dissolving dark walls.',
    steal_zh: '在信息稀缺或弱光场景下，与其盲目堆高源头亮度，不如通过多角度微折面把现有微光高效漫反射出去。',
    steal_en: 'In low-signal environments, multiply ambient light with angled reflective facets instead of brute-force glare.',
    fullText_zh:
      '东京国立博物馆“e国宝”高清数字档案收录的《松林图屏风》《洛中洛外图屏风》展示了传统空间光学的精妙计算。\n\n纯平镜面金属只会把烛光朝单一反射角刺眼地射走，而手工捶打的金箔（厚约万分之一毫米）贴合和纸纤维起伏，配合六曲屏风的折角几何，在低照度下产生温暖、无眩光的全局漫反射照明。',
    fullText_en:
      'High-resolution scans in Japan’s e-Museum archive reveal how hand-beaten gold leaf over fibrous washi paper and six-panel zigzag folds turned a single flickering candle into warm, glare-free ambient illumination.',
    links: {
      origin: {
        targetId: 'checker_shadow',
        why_zh: '重塑背景反光环境与明暗对比参照，让极微弱光源在暗室中产生强烈视觉存在感。',
        why_en: 'Reshapes ambient luminance contrast so faint candlelight reads as luminous depth.'
      },
      cross: [
        {
          targetId: 'ryoanji_stone',
          why_zh: '同样利用建筑角度与观者视线的几何关系，在有限房间里打开无限空间感。',
          why_en: 'Uses architectural angles and sightlines to expand perceived space within tight walls.'
        },
        {
          targetId: 'cn_minghuaji_mountain',
          why_zh: '东亚视觉传统对“虚实衬底”的极致运用：用金色或水墨留白托起主体意境。',
          why_en: 'Mastery of luminous negative ground to elevate the focal subject.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '反面对照：脱离使用暗室语境用惨白强光直射，结果亮瞎细节反失神韵。',
        why_en: 'Counter-mirror: blasting flat white spotlights without respecting ambient context.'
      }
    }
  },
  global_jstage_origami_stent: {
    id: 'global_jstage_origami_stent',
    cluster: 'gravity',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'bird_claw',
    bridgeFormula_zh: '圆筒螺旋折痕记忆合金 × 体温触发 → 血管内自锁支撑',
    bridgeFormula_en: 'Cylindrical Origami Nitinol × Body-Heat Trigger → Self-Locking Vascular Stent',
    inFeed: true,
    paceTier: 'deep',
    domain: 'eng',
    mediaType: 'paper',
    region: 'global',
    mechanismTag_zh: '折纸支架 · 体温自展',
    mechanismTag_en: 'Self-Deploying Origami Stent',
    meta: 'J-STAGE 日本科技论文库 · 生物医学工程',
    sourceUrl: 'https://www.jstage.jst.go.jp/',
    title_zh: '钻进血管的微创“折纸支架”：如何把大口径网管叠成牙签粗细，进血管后靠体温自动撑开锁死？',
    title_en: 'Origami Vascular Stents: Folding Wide Tubes Into Catheters That Self-Lock at Body Heat',
    body_zh:
      '治疗主动脉狭窄需要植入网状支架撑开血管，但开胸手术风险极高。生物医学工程师借鉴折纸圆筒螺旋折痕（Waterbomb / Miura 管状变体），把镍钛形状记忆合金网管折叠压缩进细小导管；送达病变血管撤去外鞘后，37°C 体温触发相变展开，斜向折痕网格相互顶紧牢牢撑住血管壁。',
    body_en:
      'Inserting wide vascular stents without open surgery requires extreme radial compaction. Biomedical engineers patterned Nitinol shape-memory tubes with cylindrical origami creases: compressed inside a thin catheter, the stent expands at 37°C body temperature and locks radially against vessel walls via triangulated fold geometry.',
    steal_zh: '运输态（极度压缩低阻力）与工作态（高刚度自锁支撑）不必二选一，用可折叠几何拓扑一键切换状态。',
    steal_en: 'Bridge compact transport and rigid deployment by encoding both states into one foldable crease topology.',
    fullText_zh:
      '日本科学技术振兴机构（J-STAGE）开放期刊收录的多篇折纸力学论文展示了可展开管状结构（Deployable Cylindrical Origami）的精密数学：通过设计倾斜螺旋折痕角，管体在轴向压缩时同步产生径向收拢，避免传统支架展开时的轴向大幅回缩位移。\n\n到位释放后，三角形小面彼此形成空间桁架互锁，以极薄壁厚承受动脉搏动高压。',
    fullText_en:
      'Open-access papers on J-STAGE detail how helical cylindrical origami creases synchronize axial and radial folding in Nitinol stents—eliminating foreshortening during catheter release and locking into a triangulated truss under arterial pressure.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '无需外部持续供能或螺丝固定，释放后依靠几何拓扑与环境条件自动完成结构锁定。',
        why_en: 'Achieves passive structural locking upon deployment without external fasteners or motors.'
      },
      cross: [
        {
          targetId: 'global_quanta_fold',
          why_zh: '从二维缪拉折纸平面直接卷曲封闭成三维管状超材料，同一套折痕几何。',
          why_en: 'Rolls 2D Miura-ori crease geometry into a 3D self-locking biomedical cylinder.'
        },
        {
          targetId: 'davinci_bridge',
          why_zh: '三角形小面与木梁一样，在外部压力下形成互承互锁的稳固拱壳。',
          why_en: 'Triangulated facets lock against radial pressure just like interlocking bridge beams.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：固定死尺寸的不可折叠硬管，既难送达现场又无法适应弹性脉动。',
        why_en: 'Counter-mirror: rigid fixed-diameter tubes that cannot compact for delivery or flex with pulses.'
      }
    }
  },
  global_gallica_montgolfier: {
    id: 'global_gallica_montgolfier',
    cluster: 'gravity',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'bird_claw',
    bridgeFormula_zh: '下部开口热气囊 × 浮力-重力负反馈 → 无需密封的稳定升空',
    bridgeFormula_en: 'Open-Bottom Hot-Air Envelope × Buoyancy-Gravity Equilibrium → Vent-Safe Flight',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'physics',
    mediaType: 'book',
    region: 'global',
    mechanismTag_zh: '敞口浮力 · 压力自平',
    mechanismTag_en: 'Open-Neck Buoyancy Equilibrium',
    meta: 'Gallica 法国国家图书馆 · 1783 蒙哥尔费航空档案',
    sourceUrl: 'https://gallica.bnf.fr/',
    title_zh: '热气球底部为什么敢开一个大洞？蒙哥尔费兄弟利用“气压自然平衡”的逆向设计',
    title_en: 'Why Hot-Air Balloons Leave a Giant Hole at the Bottom: Montgolfier Pressure Balance',
    body_zh:
      '直觉造飞行器总想把气囊严严实实封死怕漏气。1783 年蒙哥尔费兄弟在凡尔赛宫前升空的丝绸热气球，底部却大方敞开一个大口：因为热空气密度低自然向上顶住球冠，底部敞口内外气压始终自动持平——既不会因高空内外压差撑爆气囊，又方便在下方持续添火调温控制升降。',
    body_en:
      'Intuition says a balloon must be sealed tight so lifting gas cannot escape. Yet the 1783 Montgolfier hot-air balloon left a wide open neck at the bottom: buoyant warm air pools naturally against the crown while the open bottom equalizes internal and external pressure automatically, preventing high-altitude rupture.',
    steal_zh: '顺着势能方向（热气向上）封顶，在低势能底端大方敞开泄压口，系统就永远不会因为内外压差过大而炸裂。',
    steal_en: 'Seal the top where energy pools and leave the bottom vented—pressure equalizes naturally without bursting.',
    fullText_zh:
      '法国国家图书馆 Gallica 数字库保存的 1783 年蒙哥尔费实验版画与手稿记录了人类首次升空的流体力学智慧。\n\n密封氢气球在高空外部气压骤降时极易膨胀爆裂；而敞口热气球凭借密度梯度自动分层，冷重空气被挡在底部开口之外，多余膨胀气体随时从底口平稳溢流，构成了天然被动安全阀。',
    fullText_en:
      'Archival prints in BnF Gallica document how the Montgolfier brothers harnessed density stratification: leaving the bottom neck open let excess heated air spill harmlessly as altitude rose, creating a passive pressure-relief valve.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '顺应重力与浮力的自然梯度完成结构自稳，不与物理压差硬碰硬。',
        why_en: 'Harnesses natural buoyancy and gravity gradients for passive stability.'
      },
      cross: [
        {
          targetId: 'leidenfrost',
          why_zh: '莱顿弗罗斯特水珠靠底部蒸汽垫隔热悬浮，热气球靠顶部热空气囊浮力托举。',
          why_en: 'Thermal density gradients generate passive lift in both boiling droplets and open-neck balloons.'
        },
        {
          targetId: 'cn_instrument_sheng',
          why_zh: '同样利用“敞口泄压”作为系统默认态，避免封闭死腔造成的失控。',
          why_en: 'Uses an intentional open vent to keep system pressure naturally regulated.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：没有泄压阀的完全封闭高压气囊，升得越高越接近爆裂临界点。',
        why_en: 'Counter-mirror: sealed high-pressure envelopes that burst as external pressure drops.'
      }
    }
  },
  global_rijks_vermeer: {
    id: 'global_rijks_vermeer',
    cluster: 'tension',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'bach_dom7',
    bridgeFormula_zh: '前景微散景虚化 × 乳流高光锐焦 → 视线引力漏斗',
    bridgeFormula_en: 'Foreground Optical Softness × Crisp Milk-Stream Focus → Gaze Funnel',
    inFeed: true,
    paceTier: 'easy',
    domain: 'visual',
    mediaType: 'painting',
    region: 'global',
    mechanismTag_zh: '暗箱散景 · 焦点留悬',
    mechanismTag_en: 'Camera-Obscura Bokeh & Focus',
    meta: 'Rijksmuseum 荷兰国立博物馆 · 维米尔《倒牛奶的女仆》',
    sourceUrl: 'https://www.rijksmuseum.nl/en/collection',
    title_zh: '维米尔画里的“光学小光斑”：三百年前他如何用暗箱散景把所有视线锁在那一缕牛奶上？',
    title_en: 'Vermeer’s Optical Circles of Confusion: Guiding Gaze With 17th-Century Camera-Obscura Bokeh',
    body_zh:
      '放大荷兰国立博物馆高清馆藏《倒牛奶的女仆》，你会发现前景柳条篮和面包上的亮斑并不是写实笔触，而是一颗颗略微失焦的珍珠状圆形光晕（弥散圆）；只有女仆倾倒的那缕细细牛奶和陶罐边缘锐利如刀。维米尔用光学虚实落差，让观者目光绕过前景障碍直坠画面最静谧的动作中心。',
    body_en:
      'Zoom into Vermeer’s The Milkmaid at the Rijksmuseum and the highlights on the foreground bread basket dissolve into soft pearly discs—optical circles of confusion from a camera obscura—while the thin stream of milk stays razor-sharp. This deliberate focal gradient funnels attention straight to the quiet action.',
    steal_zh: '不是画面上每个角落都该 100% 高清锐化：主动给次要前景加一点“光学散景虚化”，主焦点才会有呼吸引力。',
    steal_en: 'Never sharpen every pixel equally—soften secondary foreground details so the focal point pulls the eye effortlessly.',
    fullText_zh:
      '艺术史与光学研究者在分析《倒牛奶的女仆》时注意到，维米尔并非机械描摹物体轮廓，而是如实画出了镜头聚焦平面前后的弥散圆（Circle of Confusion）。\n\n当前景面包篮被故意留出轻微失焦的圆润光点时，大脑不会停留在前景数面包颗粒，而是顺着从虚到实的清晰度梯度滑向那股静止却仍在流动的乳白色弧线，产生凝滞时间的悬留张力。',
    fullText_en:
      'Optical analysis of Vermeer’s Milkmaid shows deliberate rendering of out-of-focus specular highlights on the foreground bread basket, creating a focal-plane gradient that suspends time around the pouring stream.',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '通过抑制周边细节的过早闭合，把全部感知张力集中到单一待完成的动作轨迹上。',
        why_en: 'Withholds peripheral sharpness so perceptual tension concentrates on one unfolding arc.'
      },
      cross: [
        {
          targetId: 'hemingway_iceberg',
          why_zh: '海明威删掉多余形容词衬托核心动作，维米尔虚化前景高光衬托那一缕牛奶。',
          why_en: 'Hemingway trims adjectives to sharpen action; Vermeer softens foreground bokeh to sharpen the pour.'
        },
        {
          targetId: 'lead_spacing',
          why_zh: '失焦的柔化区域如同排版里的铅空，用退让撑起主体的结构张力。',
          why_en: 'Out-of-focus margins act like lead slugs, supporting the crisp focal center.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面对照：从前景面包屑到背景墙钉全部锐化到 100% 的平均主义照片，视线无处落脚。',
        why_en: 'Counter-mirror: uniform edge-to-edge hyper-sharpening where every detail screams for attention equally.'
      }
    }
  },
  global_mit_pid_damping: {
    id: 'global_mit_pid_damping',
    cluster: 'tension',
    role: 'cross',
    cardKind: 'expansion',
    anchorLawId: 'bach_dom7',
    bridgeFormula_zh: '比例驱动 × 微分预判阻尼 → 零震荡快速收敛',
    bridgeFormula_en: 'Proportional Drive × Derivative Damping → Fast Non-Oscillating Convergence',
    inFeed: true,
    paceTier: 'deep',
    domain: 'eng',
    mediaType: 'video',
    region: 'global',
    mechanismTag_zh: '微分阻尼 · 悬停制动',
    mechanismTag_en: 'Derivative Braking & Critical Damping',
    meta: 'MIT OpenCourseWare · 控制理论与动态系统公开课',
    sourceUrl: 'https://ocw.mit.edu/',
    title_zh: '自动驾驶与火箭着陆的“微分制动”：为什么快到目标前必须提前反向踩一脚刹车？',
    title_en: 'Derivative Braking in Control Loops: Why Fast Systems Must Brake Before Reaching Target',
    body_zh:
      '如果自动温控或机械臂只看“离目标还差多少”（纯比例控制），离目标越远油门踩得越猛，冲过目标线时惯性最大，结果在目标上下疯狂来回震荡。PID 控制器加入“微分项（D）”监测接近速度：一旦发现冲刺太快，在还没到达终点前就提前反向施加阻尼制动，实现丝滑精准的临界阻尼悬停。',
    body_en:
      'A controller that only looks at remaining distance (Proportional) slams full throttle until the exact instant it overshoots, causing wild oscillation. Adding a Derivative term senses approach velocity and applies counter-braking *before* arrival, achieving crisp critical damping right onto target.',
    steal_zh: '冲刺目标时别只盯着“还差多少”，要盯住“逼近速度”；接近终点前提前释放阻尼制动，才不会因惯性冲过头。',
    steal_en: 'Track approach velocity, not just remaining distance—apply early derivative braking before arrival to prevent overshoot.',
    fullText_zh:
      'MIT 公开课《反馈控制系统》用闭门器与火箭垂直着陆生动演示了阻尼比的哲学：欠阻尼（Underdamped）来回震荡浪费能量；过阻尼（Overdamped）慢吞吞迟迟不到位；唯有临界阻尼（Critically Damped）借微分项提前预判变化率，在最短时间内稳稳停在平衡点。',
    fullText_en:
      'MIT OpenCourseWare’s Feedback Control lectures show how derivative action anticipates rate-of-change—braking early against momentum so systems settle into critical damping without overshoot.',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '在最终闭合前引入可控的悬停制动，让势能平稳过渡而非生硬撞墙。',
        why_en: 'Introduces controlled braking prior to closure so momentum resolves cleanly.'
      },
      cross: [
        {
          targetId: 'hitchcock_bomb',
          why_zh: '控制节奏的艺术：不靠最后一秒急刹车硬撞，而是提前铺设变化率梯度。',
          why_en: 'Pacing through rate-of-change control rather than last-millisecond abrupt stops.'
        },
        {
          targetId: 'global_mit_control_loop',
          why_zh: '反馈闭环的双生支柱：积分消除稳态偏差，微分抑制动态超调。',
          why_en: 'Twin pillars of feedback: integral action eliminates steady error while derivative damps overshoot.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面对照：毫无预判阻尼的蛮力冲刺，要么一步到位撞碎，要么来回震荡失控。',
        why_en: 'Counter-mirror: zero-damping bang-bang control that violently overshoots every target.'
      }
    }
  }
};
