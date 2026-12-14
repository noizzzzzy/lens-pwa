import type { LensCard } from '../types/lens';

export const SEED_CARDS: Record<string, LensCard> = {
  crayfish: {
    id: 'crayfish',
    cluster: 'noise',
    role: 'origin',
    inFeed: true,
    paceTier: 'easy',
    domain: 'bio',
    diagram: 'crayfish',
    meta: '生物物理 · 随机共振',
    title_zh: '小龙虾的“随机共振”：加一点噪点反而听得更清',
    title_en: 'Crayfish Stochastic Resonance: Noise Sharpens Faint Signals',
    body_zh:
      '直觉总认为噪声是干扰。但生物物理实验发现：在彻底静止的水里，小龙虾感觉不到天敌游来的微弱水流；加入恰到好处的随机微扰后，微弱信号被噪声“托举”过了神经元触发门槛，小龙虾瞬间捕到了危险。',
    body_en:
      'Intuition says noise always hurts. Yet biophysicists found crayfish miss faint predator ripples in still water—optimal background turbulence lifts sub-threshold ripples above the neural firing line.',
    steal_zh: '别追求“100% 绝对无杂质的死静”，恰当的微弱背景波动能把隐藏的弱信号托出水面。',
    steal_en: 'Stop chasing 100% sterile silence—optimal micro-turbulence lifts weak signals into perception.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '这就是机制源头：信号太弱时，适度随机波动能跨过感知阈值。',
        why_en: 'Root mechanism: optimal random noise boosts sub-threshold signals.'
      },
      cross: [
        {
          targetId: 'dither',
          why_zh: '录音师把同一招用在 CD 上：主动往纯净录音混入微弱白噪声，消灭金属失真。',
          why_en: 'Audio engineers use the exact same trick on CDs: mixing tiny noise removes metallic distortion.'
        },
        {
          targetId: 'film_grain',
          why_zh: '视觉设计师也在做同一件事：叠 1% 胶片颗粒，干干净净消灭渐变色阶断层。',
          why_en: 'Visual designers apply the same trick: 1% film grain melts ugly gradient banding.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '反面对照：把一切微小抖动清零的 100% 机械量化鼓点，一秒听出死板。',
        why_en: 'Opposite: 100% quantized MIDI drums with zero micro-jitter sound robotic immediately.'
      }
    }
  },
  dither: {
    id: 'dither',
    cluster: 'noise',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'audio',
    audioDemo: 'dither',
    meta: '音频工程 · 抖动噪声 (Dithering)',
    title_zh: 'CD 母带的反常识绝招：主动加一层白噪声去失真',
    title_en: 'CD Mastering Dither: Adding White Noise to Cure Distortion',
    body_zh:
      '把 24-bit 高清音频压成 16-bit CD 时，直接砍掉多余小数会让弱音尾部产生刺耳的锯齿金属失真。录音师在截断前混入一层极轻的随机噪声——刺耳失真当场消失，人耳听见的弱音细节反而更深。',
    body_en:
      'Truncating 24-bit audio straight to 16-bit creates harsh staircase buzz on quiet tails. Mixing in tiny random dither noise before rounding destroys metallic buzz and preserves quiet detail.',
    steal_zh: '面对“硬截断带来的生硬断层”，在边界层加一点随机扰动往往比硬对齐更顺滑。',
    steal_en: 'When hard rounding creates ugly edges, a pinch of randomness beats rigid truncation.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '物理原理和小龙虾尾毛一模一样：随机扰动跨过了量化门限，把死角打活。',
        why_en: 'Identical physics to crayfish receptors: randomness defeats hard thresholds.'
      },
      cross: [
        {
          targetId: 'film_grain',
          why_zh: '在下面渐变画布上直接划一划：音频 Dither 在画面上就是消除断层的微颗粒。',
          why_en: 'Drag across the canvas twin: audio dithering is literally micro-grain eliminating banding.'
        },
        {
          targetId: 'crayfish',
          why_zh: '跨回生物学：自然界早就用同一招捕捉极微弱的猎物信号。',
          why_en: 'Back to biology: nature evolved this exact trick for faint signals.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '反面试听：当节奏或音色零误差、零抖动时，人脑为什么立刻觉得“假”。',
        why_en: 'Listen opposite: why zero-jitter quantized timing immediately feels lifeless.'
      }
    }
  },
  film_grain: {
    id: 'film_grain',
    cluster: 'noise',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'visual',
    canvasDemo: 'grain',
    meta: '视觉工艺 · 色阶抖动',
    title_zh: '1% 胶片颗粒：为什么加了“脏点”画面反而更细腻？',
    title_en: '1% Film Grain: Why Tiny Noise Makes Gradients Look Cleaner',
    body_zh:
      '屏幕显示颜色是有阶梯级数的，纯数字平滑渐变常出现一圈圈“色阶断层”。直接在下面渐变图上左右划动，往里掺入 0.8%–2% 的微颗粒，生硬台阶立刻自动融化顺滑。',
    body_en:
      'Digital displays quantize tones into discrete steps, causing banding stripes. Drag horizontally right across the gradient below to inject 0.8%–2% micro-grain and watch the harsh steps melt into silk.',
    steal_zh: '数字质感发飘或发塑料时，加极克制的随机纹理（纸纹/颗粒/人声气口），比加复杂特效管用十倍。',
    steal_en: 'When digital surfaces look plastic, 1% organic noise beats heavy visual polish.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '底层共享同一规律：微弱随机噪声打破离散台阶的锁死。',
        why_en: 'Same core law: subtle randomness breaks discrete threshold lock.'
      },
      cross: [
        {
          targetId: 'dither',
          why_zh: '听觉上的孪生兄弟：CD 音频也靠混入极微弱白噪声来抹平量化台阶。',
          why_en: 'Acoustic twin: CD mastering injects tiny noise to flatten quantization steps.'
        },
        {
          targetId: 'crayfish',
          why_zh: '生物学原版：小龙虾靠水波微噪听清弱信号。',
          why_en: 'Biological original: crayfish detect weak ripples through background noise.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '反面对照：零毛孔磨皮 AI 脸与 100% 死对齐鼓点，全死在“太干净”。',
        why_en: 'Counter-mirror: poreless AI skin and zero-jitter MIDI fail from sterile perfection.'
      }
    }
  },
  midi_anti: {
    id: 'midi_anti',
    cluster: 'noise',
    role: 'counter',
    inFeed: false,
    paceTier: 'easy',
    domain: 'audio',
    audioDemo: 'midi',
    meta: '反面照镜 · 零误差幻觉',
    title_zh: '100% 死板量化鼓点：零误差为什么反而像假人？',
    title_en: '100% Quantized Drums: Why Zero Error Feels Lifeless',
    body_zh:
      '把每一拍时间误差压到 0.00 毫秒、力度锁死成同一个数字，波形最工整，耳朵一听却像闹钟。人类觉得“稳而活”的律动，永远自带 ±10 毫秒左右的微小呼吸偏移。',
    body_en:
      'Locking every hit to 0.00ms and identical velocity looks neat on a grid but sounds like a kitchen timer. Living groove relies on subtle ±10ms micro-drift.',
    steal_zh: '检查你的作品是不是“太工整以至于失去生命力”——主动放回一点自然微差。',
    steal_en: 'Audit your work for sterile perfection—put back a touch of human micro-variation.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '回到随机共振：没有微小波动托举，系统会失去感知弹性。',
        why_en: 'Back to stochastic resonance: without micro-variation, systems go rigid.'
      },
      cross: [
        {
          targetId: 'dither',
          why_zh: '试试听 Dither：微弱噪声怎么把干硬锯齿声变顺滑。',
          why_en: 'Hear Dither: how subtle noise smooths rigid digital edges.'
        },
        {
          targetId: 'film_grain',
          why_zh: '划一下 1% 颗粒画布：亲眼看出“绝对平滑”与“自然细腻”的差别。',
          why_en: 'Swipe the grain canvas: compare sterile steps vs organic smoothness.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '当前已是反面镜子。',
        why_en: 'Already viewing counter-mirror.'
      }
    }
  },

  bird_claw: {
    id: 'bird_claw',
    cluster: 'gravity',
    role: 'origin',
    inFeed: true,
    paceTier: 'easy',
    domain: 'bio',
    diagram: 'bird_claw',
    meta: '生物力学 · 被动自锁',
    title_zh: '鸟站在树枝上睡着了，为什么不会掉下来？',
    title_en: 'Why Sleeping Birds Never Fall Off Branches',
    body_zh:
      '人抓栏杆全靠肌肉持续发力，一睡着手就松。但鸟腿里的屈肌肌腱绕过脚踝连在爪子上：往树枝上一蹲，自身体重往下压会自动拉紧肌腱把脚趾扣死——睡得越沉，抓得越牢，零耗能。',
    body_en:
      'Humans burn constant muscle energy gripping a bar. A bird’s flexor tendon wraps behind its ankle: squatting lowers body weight, pulling the tendon taut and clamping toes tighter the deeper it sleeps.',
    steal_zh: '别用持续意志力硬扛，把“系统向下的重力/习惯惯性”直接改造成锁扣的动力源。',
    steal_en: 'Stop burning willpower; wire downward gravity or inertia to lock the mechanism automatically.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '自然界最优雅的零耗能自锁结构。',
        why_en: 'Nature’s cleanest zero-energy passive locking geometry.'
      },
      cross: [
        {
          targetId: 'davinci_bridge',
          why_zh: '达芬奇把完全一样的几何思想画进了木桥：不靠一根钉子，压得越重咬合越紧。',
          why_en: 'Da Vinci drew the same geometry into a bridge: zero nails, heavier loads lock beams tighter.'
        },
        {
          targetId: 'env_lock',
          why_zh: '用在个人抗拖延和工具设计上：把启动变成顺手借势，而不是手抓栏杆硬撑。',
          why_en: 'Applied to habits and tools: design inertia so starting takes zero willpower.'
        }
      ],
      counter: {
        targetId: 'streak_anti',
        why_zh: '反面对照：靠焦虑提醒和连续打卡硬逼自己使劲的工具，早晚松手放弃。',
        why_en: 'Opposite: guilt-streak apps demanding constant grip until you burn out.'
      }
    }
  },
  davinci_bridge: {
    id: 'davinci_bridge',
    cluster: 'gravity',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'arch',
    bridgeDemo: true,
    meta: '互承结构 · 达芬奇木桥',
    title_zh: '达芬奇无钉木桥：越压越结实，撤掉重压反而散架',
    title_en: 'Da Vinci’s Self-Supporting Bridge: Weight Is the Glue',
    body_zh:
      '不用一颗铁钉、一滴胶水，只把木梁按正交错位互相搭压。在木桥上向下按划增压看看：桥面承受的向下重力越大，每根木头越死死咬住邻居。',
    body_en:
      'Zero nails, zero glue—just interlocking timber beams. Drag downward on the bridge below: heavier downward pressure forces every beam to bite tighter into its neighbor.',
    steal_zh: '好的结构不是靠外部胶水强行粘住，而是让模块互相成为对方的支撑条件。',
    steal_en: 'Great architecture needs no external glue when every part’s load stabilizes its neighbor.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '鸟爪肌腱早就演出了同一个物理脚本：压力越大，锁得越紧。',
        why_en: 'Bird tendons run the exact same physics: more downward load equals tighter grip.'
      },
      cross: [
        {
          targetId: 'env_lock',
          why_zh: '跨去工作流设计：如何把“不得不做的步骤”变成互相咬合的顺水推舟。',
          why_en: 'Cross over to workflows: make one completed step naturally trigger the next.'
        },
        {
          targetId: 'bird_claw',
          why_zh: '生物学原型：零耗能自锁。',
          why_en: 'Biological prototype: zero-energy locking.'
        }
      ],
      counter: {
        targetId: 'streak_anti',
        why_zh: '反面照镜：全靠外部打卡奖惩“硬粘”起来的习惯，一断电就散。',
        why_en: 'Opposite: habits glued together only by external streak badges.'
      }
    }
  },
  env_lock: {
    id: 'env_lock',
    cluster: 'gravity',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'cognition',
    meta: '认知设计 · 顺势启动',
    title_zh: '抗拖延的环境自锁：把吉他架在桌边，而不是锁进琴盒',
    title_en: 'Effortless Friction Lock: Leave the Guitar on the Stand',
    body_zh:
      '吉他拉上拉链锁进琴盒，每次想练琴都要先消耗一轮决策力；把它敞开架在桌边，路过顺手就会摸两下。真正顺手的工具也是——打开直接落在上次没写完的那行。',
    body_en:
      'Zipping a guitar in its case adds a willpower tax before every note. Leaving it on a stand lets passing inertia pull you into playing.',
    steal_zh: '少写劝自己努力的鸡汤，把“开始动作”改造成路径上的最低洼地。',
    steal_en: 'Skip motivational pep talks—make starting the lowest-energy valley in your path.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '从鸟爪借来的哲学：利用自然倾向自锁，不靠意志力硬握。',
        why_en: 'Borrowed from bird claws: lock via natural tendency instead of active strain.'
      },
      cross: [
        {
          targetId: 'davinci_bridge',
          why_zh: '力学世界里的同一招：达芬奇互承木桥借重力咬合。',
          why_en: 'Structural twin: Da Vinci’s bridge locks purely through downward load.'
        },
        {
          targetId: 'bird_claw',
          why_zh: '看生物原型：鸟在树枝上零耗能稳稳睡着。',
          why_en: 'See the biological original: sleeping securely at zero energy.'
        }
      ],
      counter: {
        targetId: 'streak_anti',
        why_zh: '反面照镜：用红点、焦虑倒计时和惩罚机制硬拽用户的软件。',
        why_en: 'Opposite: red notification badges and guilt timers.'
      }
    }
  },
  streak_anti: {
    id: 'streak_anti',
    cluster: 'gravity',
    role: 'counter',
    inFeed: false,
    paceTier: 'easy',
    domain: 'cognition',
    meta: '反面照镜 · 耗能硬扛',
    title_zh: '“手抓栏杆式”打卡软件：早晚累到松手',
    title_en: '“Grip-the-Bar” Streak Apps: Willpower Always Fails',
    body_zh:
      '依靠连击天数恐吓、弹窗催促和繁琐填表维持运转的系统，本质上是逼你用肌肉死死抓住栏杆。前三天看着很励志，第七天一定因为疲惫彻底松手。',
    body_en:
      'Systems built on guilt streaks, nagging popups, and mandatory forms force you to grip a bar by sheer muscle. Inspiring on day 1, abandoned by day 7.',
    steal_zh: '凡是靠“用户特别自律、特别勤快”才能维持好看的产品设计，一定不可持续。',
    steal_en: 'Any workflow that only survives when the user has infinite willpower is broken.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '看看鸟类怎么解决同一个问题：零耗能自锁。',
        why_en: 'See how birds solve the exact same problem with zero energy.'
      },
      cross: [
        {
          targetId: 'env_lock',
          why_zh: '正确解法：不靠打卡鞭策，而是设计环境自锁。',
          why_en: 'Better solution: design effortless inertia instead of guilt streaks.'
        },
        {
          targetId: 'davinci_bridge',
          why_zh: '力学上的互承咬合也是同一道理。',
          why_en: 'Reciprocal structural interlocking follows the same rule.'
        }
      ],
      counter: {
        targetId: 'streak_anti',
        why_zh: '当前已是反面镜子。',
        why_en: 'Already viewing counter-mirror.'
      }
    }
  },

  bach_dom7: {
    id: 'bach_dom7',
    cluster: 'tension',
    role: 'origin',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'music',
    audioDemo: 'dom7',
    meta: '和声动力学 · 属七悬留',
    title_zh: '巴赫的“吊胃口”绝招：属七和弦悬在半空不落音',
    title_en: 'Bach’s Dominant-7th Trick: Hanging Before Coming Home',
    body_zh:
      '听音乐时为什么有的段落抓着你心口不放？因为属七和弦里藏着不安分的三全音，像把皮筋拉到最满悬在半空。先听左边的“不落音”，你能感到耳朵真的在等最后那一下落地。',
    body_en:
      'Why does certain music pull you forward physically? A dominant 7th chord packs an unstable tritone pulling desperately toward home. Hear the unresolved version—your ear literally waits for landing.',
    steal_zh: '别在第一秒就把结论全部交底——先拉起一个明确未解决的张力缺口，再决定何时兑现。',
    steal_en: 'Don’t hand out the answer in second one—establish a clear unresolved pull first.',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '时间艺术里最直接的张力引擎：悬留与延迟解决。',
        why_en: 'Music’s purest tension engine: suspended expectation and delayed resolution.'
      },
      cross: [
        {
          targetId: 'hitchcock_bomb',
          why_zh: '希区柯克在电影里用同一招：让观众先看见桌下的定时炸弹，却迟迟不让它炸。',
          why_en: 'Hitchcock ran the same trick on screen: show the ticking bomb early, delay the bang.'
        },
        {
          targetId: 'ryoanji_stone',
          why_zh: '龙安寺把这股悬而未决的张力冻进了石头里：无论站哪看总少一块。',
          why_en: 'Ryoan-ji froze that same unresolved pull in stone: one stone always stays hidden.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面照镜：第一秒就把所有结论和装饰一次性摊完的平铺直叙。',
        why_en: 'Opposite: dumping every conclusion and badge on frame 1.'
      }
    }
  },
  hitchcock_bomb: {
    id: 'hitchcock_bomb',
    cluster: 'tension',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'film',
    diagram: 'hitchcock_bomb',
    meta: '叙事结构 · 悬念 vs 惊吓',
    title_zh: '希区柯克“桌下定时炸弹”：惊吓只有 15 秒，悬念能吊 15 分钟',
    title_en: 'Hitchcock’s Bomb Under the Table: 15 Seconds vs 15 Minutes',
    body_zh:
      '两个人聊棒球突然“砰”一声炸了，观众只被吓 15 秒。但如果先让观众看见桌下有颗正在倒计时的炸弹，再听他们漫不经心聊 15 分钟天气——每一句闲聊瞬间充满窒息感。',
    body_en:
      'Two people chat about baseball, then boom—15 seconds of surprise. Show the ticking bomb under the table first, then let them chat calmly for 15 minutes—every mundane word turns electric.',
    steal_zh: '讲复杂问题或做展示时，先亮出核心矛盾（那颗炸弹），哪怕后面慢慢铺垫也绝不闷。',
    steal_en: 'When explaining anything complex, place the core tension on the table in minute one.',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '和巴赫属七和弦同构：不是突然吓你，而是让你清楚知道“大事将至却还没落地”。',
        why_en: 'Same as Bach’s dominant 7th: not shock, but clear anticipation awaiting release.'
      },
      cross: [
        {
          targetId: 'ryoanji_stone',
          why_zh: '空间版的“桌下炸弹”：永远差那 1 块看不全的石头。',
          why_en: 'Spatial twin: always leaving one stone just out of sight.'
        },
        {
          targetId: 'bach_dom7',
          why_zh: '听听音乐版怎么用 4 秒制造这种悬空感。',
          why_en: 'Hear the 4-second musical version of hanging suspense.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面对照：开场第一句就把全部结果剧透光的说明书式平铺。',
        why_en: 'Opposite: flat manual-style writing that kills every question upfront.'
      }
    }
  },
  ryoanji_stone: {
    id: 'ryoanji_stone',
    cluster: 'tension',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'arch',
    diagram: 'ryoanji_stone',
    meta: '空间悬念 · 龙安寺石庭',
    title_zh: '龙安寺枯山水：故意让你永远看少一块石头',
    title_en: 'Ryoan-ji Garden: One Stone Forever Out of Reach',
    body_zh:
      '十五块石头散落在白砂里，但不管你沿走廊走到哪个位置，总有一块刚好躲在另一块后面。造园者把“还差一块没看全”的悬念永久冻在了空间里，让人五百年后还在走来走去。',
    body_en:
      'Fifteen stones sit in raked gravel, yet from every spot along the veranda one stays hidden behind another. The designer froze permanent curiosity directly into stone geometry.',
    steal_zh: '把“留一个缺口让观者自己去补完”当成空间结构，比把画面塞满更耐看十倍。',
    steal_en: 'An intentional gap the viewer must complete outlasts a fully explained canvas by centuries.',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '音乐里叫“不完全终止”，园林里叫“遮挡留白”，本质都是拒绝廉价的满格闭合。',
        why_en: 'Deceptive cadence in music, occlusion in gardens—both refuse cheap closure.'
      },
      cross: [
        {
          targetId: 'hitchcock_bomb',
          why_zh: '换成电影就是希区柯克悬念：信息差制造持续引力。',
          why_en: 'In cinema it becomes suspense: an open gap pulls attention forward.'
        },
        {
          targetId: 'bach_dom7',
          why_zh: '听觉版对比：听属七和弦悬在半空的感觉。',
          why_en: 'Audio twin: hear the dominant 7th hang in mid-air.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面照镜：一览无余、不留任何想象余地的堆砌。',
        why_en: 'Opposite: zero mystery, everything dumped symmetrically at once.'
      }
    }
  },
  spoiler_anti: {
    id: 'spoiler_anti',
    cluster: 'tension',
    role: 'counter',
    inFeed: false,
    paceTier: 'easy',
    domain: 'film',
    meta: '反面照镜 · 零张力平铺',
    title_zh: '第一秒把所有底牌摊光的平铺直叙',
    title_en: 'Zero-Tension Front-Loading: Everything Dumped on Frame 1',
    body_zh:
      '没有提问、没有悬停、把所有结论和装饰要素第一屏同时端上来。看起来“效率最高”，实际上大脑在 2 秒内完成闭合，既没有好奇心也没有记忆点。',
    body_en:
      'No question raised, no pause held—every conclusion served on frame 1. Looks informative, yet the brain closes the tab in two seconds.',
    steal_zh: '别让“一眼看穿”变成“一眼看完就忘”。',
    steal_en: 'Don’t confuse “easy to scan” with “nothing left to discover.”',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '听听巴赫怎么用一秒钟的悬留吊住耳朵。',
        why_en: 'Hear how Bach hooks the ear in one suspended chord.'
      },
      cross: [
        {
          targetId: 'hitchcock_bomb',
          why_zh: '电影大师怎么用同一个信息差撑住十五分钟。',
          why_en: 'How Hitchcock holds 15 minutes with a single unresolved gap.'
        },
        {
          targetId: 'ryoanji_stone',
          why_zh: '建筑里怎么靠少露一块石头让人看了五百年。',
          why_en: 'How hiding a single stone holds attention for 500 years.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '当前已是反面镜子。',
        why_en: 'Already viewing counter-mirror.'
      }
    }
  },

  slime_mold: {
    id: 'slime_mold',
    cluster: 'resilience',
    role: 'origin',
    inFeed: true,
    paceTier: 'deep',
    domain: 'bio',
    slimeDemo: true,
    meta: '生物网络 · 多头绒泡菌',
    title_zh: '没有大脑的黏菌，用 26 小时画出东京铁路网',
    title_en: 'Brainless Slime Mold Redesigned Tokyo’s Rail Network in 26 Hours',
    body_zh:
      '按东京周边城市位置放上燕麦片，再放一团单细胞黏菌。点击下方三阶段看它怎么演化：先广撒试探丝网，流量大的管子自动加粗，没用的细丝剪枝退化，最后留下容错率极高的最优网络。',
    body_en:
      'Place oat flakes like Tokyo stations and drop in slime mold. Click the 3 stages below: expand a wide exploratory web, reinforce busy tubes, and prune idle ones into a fault-tolerant network.',
    steal_zh: '别指望一开始就画对完美蓝图：先低成本广撒试探，让真实使用流量帮你自动剪枝。',
    steal_en: 'Don’t design the final tree upfront: grow cheap exploratory paths and let real flow prune them.',
    links: {
      origin: {
        targetId: 'slime_mold',
        why_zh: '自下而上的韧性优化源头：先发散试探，再按流量剪枝。',
        why_en: 'Bottom-up resilience: explore wide first, prune by real usage flow.'
      },
      cross: [
        {
          targetId: 'tcp_routing',
          why_zh: '互联网底层 TCP/IP 也是黏菌思路：不修脆弱专线，靠多路径冗余绕开断掉的节点。',
          why_en: 'TCP/IP uses the same logic: packetize and reroute dynamically around dead nodes.'
        },
        {
          targetId: 'flying_buttress',
          why_zh: '哥特大教堂用外部飞扶壁分担侧推力，让核心墙面解放成轻盈玻璃窗。',
          why_en: 'Gothic cathedrals offload lateral thrust externally via flying buttresses so main walls stay airy.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面对照：为了省成本砍光所有备用路径的单点脆弱流水线。',
        why_en: 'Opposite: hyper-optimized single-line pipelines that collapse on one small shock.'
      }
    }
  },
  tcp_routing: {
    id: 'tcp_routing',
    cluster: 'resilience',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'eng',
    diagram: 'tcp_routing',
    meta: '网络架构 · 断路自愈',
    title_zh: '互联网为什么炸不断？把完整消息切碎绕路走',
    title_en: 'Why the Internet Survives Outages: Split & Reroute',
    body_zh:
      '电话网时代是拉一条物理专线，中间被挖断一厘米整通电话就断了。TCP/IP 把数据切碎成独立包裹，哪怕某个中转站瘫痪，包裹自动从旁边还有空隙的冗余节点绕过去重拼。',
    body_en:
      'Old circuit networks broke if one inch of wire snapped. TCP/IP chops data into packets that dynamically detour around dead routers through neighboring redundant paths.',
    steal_zh: '做知识库或项目结构时，把大文件切小解耦、保留几条备用通路，比追求“完美单线”抗造得多。',
    steal_en: 'Small decoupled units with alternate paths outlast rigid, monolithic single-track plans.',
    links: {
      origin: {
        targetId: 'slime_mold',
        why_zh: '大自然里的黏菌早就靠多路径环路防止单一管道被切断。',
        why_en: 'Slime mold already grows redundant loops to survive severing.'
      },
      cross: [
        {
          targetId: 'flying_buttress',
          why_zh: '建筑史上的卸力分流：飞扶壁把屋顶往外推的力引出主墙之外。',
          why_en: 'Architectural load splitting: flying buttresses channel thrust out of main walls.'
        },
        {
          targetId: 'slime_mold',
          why_zh: '看看无脑生物怎么 26 小时算出最优绕行网络。',
          why_en: 'See how a brainless organism computes optimal detours.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面照镜：砍光所有缓冲与备胎的“极限效率单行道”。',
        why_en: 'Opposite: zero-buffer single-point-of-failure efficiency.'
      }
    }
  },
  flying_buttress: {
    id: 'flying_buttress',
    cluster: 'resilience',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'arch',
    diagram: 'flying_buttress',
    meta: '建筑力学 · 外部卸力',
    title_zh: '哥特教堂的“飞扶壁”：把笨重支撑搬到外面，内部才能透光',
    title_en: 'Flying Buttresses: Move Structural Muscle Outside So Walls Can Glow',
    body_zh:
      '罗马教堂想盖高就只能把墙越砌越厚，结果屋里黑漆漆。哥特工匠在墙外面架几根斜石肋，专门接住屋顶往外撑的力导进地面——主墙瞬间解放出来，凿空镶满彩色玻璃。',
    body_en:
      'Romanesque churches needed thick dark fortress walls to hold high roofs. Gothic builders put diagonal stone ribs outside to catch outward thrust—freeing main walls to open into airy glass.',
    steal_zh: '想让核心界面或正文保持轻盈透亮，就把笨重的支撑结构抽到外部辅助层，别全堆在主角身上。',
    steal_en: 'To keep your primary surface airy and bright, offload heavy structural muscle to an outer frame.',
    links: {
      origin: {
        targetId: 'slime_mold',
        why_zh: '和黏菌主干—外围网络同构：分工卸力，而不是让一根柱子死扛。',
        why_en: 'Like slime mold’s network: distribute forces instead of overloading one wall.'
      },
      cross: [
        {
          targetId: 'tcp_routing',
          why_zh: '工程世界里的分流绕行：把压力分散到多条外围通路。',
          why_en: 'Engineering twin: distribute traffic across outer bypass routes.'
        },
        {
          targetId: 'slime_mold',
          why_zh: '回到生物原型：多路径自适应演化。',
          why_en: 'Back to the bio prototype: adaptive multi-path distribution.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面照镜：把所有重担全压在一条主线上导致厚重僵化。',
        why_en: 'Opposite: piling every load onto one rigid central chain.'
      }
    }
  },
  fragile_anti: {
    id: 'fragile_anti',
    cluster: 'resilience',
    role: 'counter',
    inFeed: false,
    paceTier: 'easy',
    domain: 'eng',
    meta: '反面照镜 · 脆弱效率',
    title_zh: '砍光冗余的单线流水线：纸面最优，一碰就碎',
    title_en: 'Zero-Slack Pipeline: Optimal on Paper, Shatters on Impact',
    body_zh:
      '为了账面效率最大化，把所有备份、缓冲时间和替代路径砍成零。平时风平浪静数据最好看，只要随便一个上游环节迟到 5 分钟，整条链条当场全盘停摆。',
    body_en:
      'Every backup, slack buffer, and alternate path stripped out for peak paper efficiency. Looks fastest in calm weather—until one minor delay halts the entire system.',
    steal_zh: '别为了“看着极简”把容错冗余删光；有用的留白和缓冲不是浪费，是抗震层。',
    steal_en: 'Never confuse fragile minimalism with healthy slack; buffers are shock absorbers, not waste.',
    links: {
      origin: {
        targetId: 'slime_mold',
        why_zh: '看看黏菌怎么靠局部冗余换取全局抗断能力。',
        why_en: 'See how slime mold trades slight redundancy for unbreakable resilience.'
      },
      cross: [
        {
          targetId: 'tcp_routing',
          why_zh: '互联网数据包绕行：为什么容错通路比单条快线更值钱。',
          why_en: 'TCP rerouting: why redundant detours beat fragile express lanes.'
        },
        {
          targetId: 'flying_buttress',
          why_zh: '建筑怎么靠外部分流卸力保持主空间轻盈。',
          why_en: 'How external buttresses offload stress cleanly.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '当前已是反面镜子。',
        why_en: 'Already viewing counter-mirror.'
      }
    }
  },

  wood_wide_web: {
    id: 'wood_wide_web',
    cluster: 'emergence',
    role: 'origin',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'bio',
    meta: '森林生态 · 地下菌丝网络',
    title_zh: '木维网：高大老树借地下真菌给树苗输碳，不靠指挥部',
    title_en: 'Wood Wide Web: How Forests Trade Carbon Without a Boss',
    body_zh:
      '森林表面各自争抢阳光，地下菌根真菌却把不同树种的根连成交换网。遮阴处缺糖分的幼苗发出的化学信号会顺着梯度吸引邻近强壮母树把多余碳水化合物顺着菌丝渗过去——整片森林的自组织协调没有一个总司令。',
    body_en:
      'Above ground, trees compete for sunlight; underground, mycorrhizal fungi link different species into an exchange web. Shaded seedlings pull excess carbon from thriving neighbors along chemical gradients—forest-wide coordination with zero central commander.',
    steal_zh: '多个独立模块不用硬耦合成一棵大树，把共享信号沉到公共土壤里靠梯度按需渗透。',
    steal_en: 'Keep modules independent on top; let shared nutrients diffuse through a quiet common substrate below.',
    links: {
      origin: {
        targetId: 'wood_wide_web',
        why_zh: '去中心化涌现的生态原型：局部交换长出全局秩序。',
        why_en: 'Ecological origin of emergence: local exchanges build global order.'
      },
      cross: [
        {
          targetId: 'schelling_point',
          why_zh: '博弈论里的同一招：没有群聊协调，陌生人也能靠隐含焦点不约而同碰面。',
          why_en: 'Game theory twin: strangers coordinate at a focal point without talking.'
        },
        {
          targetId: 'braess_paradox',
          why_zh: '反直觉的涌现警示：个体理性的局部最优，汇成整体却可能堵死。',
          why_en: 'Emergent warning: locally greedy shortcuts can jam the whole network.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '反面照镜：事无巨细都靠中央调度表硬管，一遇到意外现场就失灵。',
        why_en: 'Opposite: brittle top-down central command tables that choke on local surprises.'
      }
    }
  },
  braess_paradox: {
    id: 'braess_paradox',
    cluster: 'emergence',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'math',
    meta: '博弈网络 · 布雷斯悖论',
    title_zh: '布雷斯悖论：多修一条快速近道，整座城市的路反而更堵',
    title_en: 'Braess’s Paradox: Adding a Shortcut Makes Everyone Slower',
    body_zh:
      '数学家证实：在一个车流平衡的城际路网中间加一条零通行时间的超级捷径，所有理性司机会一窝蜂抢这条捷径，把两头原本顺畅的主干道全拖入死堵——拆掉那条捷径后，每个人的平均耗时反而下降。',
    body_en:
      'Adding a super-fast shortcut to a congested network tempts every rational driver onto the same bottleneck segments, raising total commute time for everyone. Closing the shortcut speeds up every single traveler.',
    steal_zh: '评价“新增一个快捷功能”时，别只看单点省了多少秒，要算它把流量集中后会不会拖垮共享通道。',
    steal_en: 'Before adding a “fast shortcut,” check whether herding everyone through it slows the whole system.',
    links: {
      origin: {
        targetId: 'wood_wide_web',
        why_zh: '对照森林菌丝网：健康网络靠负反馈与容量平衡分流，防止所有流量挤垮一条路。',
        why_en: 'Contrast with fungal webs: healthy networks balance flow via negative feedback.'
      },
      cross: [
        {
          targetId: 'schelling_point',
          why_zh: '人群如何在缺乏指令时自发聚到同一个点上。',
          why_en: 'How independent agents converge on the same point without talking.'
        },
        {
          targetId: 'slime_mold',
          why_zh: '黏菌如何靠局部阻尼自动退化掉过载或低效路径。',
          why_en: 'How slime mold dynamically prunes and rebalances congested loops.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '反面警示：直觉以为“加法永远更好 / 控制越多越快”往往导致系统锁死。',
        why_en: 'Opposite: naive “more lanes / tighter central control always wins” thinking.'
      }
    }
  },
  schelling_point: {
    id: 'schelling_point',
    cluster: 'emergence',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'philosophy',
    meta: '博弈哲学 · 谢林焦点',
    title_zh: '谢林焦点：明天在纽约见但没约地点和时间，为什么大家会去中央车站 12 点',
    title_en: 'Schelling Point: How Strangers Meet Without Agreeing Where',
    body_zh:
      '两个互不认识的人各自收到一条规则：“明天在纽约某处见面，不许提前联系，见到了算赢。”诺贝尔奖得主谢林发现大多数人都会选正午十二点的中央车站钟下——不因为最好，而因为它在文化与空间结构里最凸出、最不容误解。',
    body_en:
      'Tell two strangers to meet tomorrow in New York without communicating; most show up at Grand Central Terminal at noon. Thomas Schelling proved mutual alignment emerges around salience, not centralized rules.',
    steal_zh: '跨团队或无文档协作时，与其堆满文字规定，不如设计一个人人一眼就能认出的“默认焦点”。',
    steal_en: 'When you cannot over-coordinate, design an unmistakable focal landmark everyone converges on naturally.',
    links: {
      origin: {
        targetId: 'wood_wide_web',
        why_zh: '无需中心指令的自发协同：植物和人都在借助环境里最显著的梯度。',
        why_en: 'Coordination without a boss: aligning around shared natural salience.'
      },
      cross: [
        {
          targetId: 'braess_paradox',
          why_zh: '博弈论的另一面：同一套自发汇聚如果踩在瓶颈上就会变成拥堵。',
          why_en: 'Flip side of uncoordinated convergence: herding onto a narrow bottleneck.'
        },
        {
          targetId: 'ship_of_theseus',
          why_zh: '哲学追问：是什么决定“我们认为它是同一个事物”。',
          why_en: 'Philosophical cousin: what holds identity steady across change.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '反面照镜：离开详尽审批表和口令就一步也迈不开的僵化流程。',
        why_en: 'Opposite: systems paralyzed unless a central manual spells out every step.'
      }
    }
  },
  central_plan_anti: {
    id: 'central_plan_anti',
    cluster: 'emergence',
    role: 'counter',
    inFeed: false,
    paceTier: 'easy',
    domain: 'eng',
    meta: '反面照镜 · 巨细靡遗控制狂',
    title_zh: '事无巨细的中央总控表：越精确，在真实世界越脆弱',
    title_en: 'Micromanaged Central Schedule: Fragile Under Real Noise',
    body_zh:
      '以为只要在白板上提前写死 300 条规则和每分钟排期，复杂项目就不会出错。结果真实世界随便冒出一个不在表格里的小意外，下层既不敢绕行也不知道怎么补位，整套大表当场瘫痪。',
    body_en:
      'Mapping 300 rigid steps upfront feels safe on a whiteboard. The instant real life throws one unscripted surprise, frozen workers cannot adapt and the grand plan stalls.',
    steal_zh: '制定原则和边界，别代替现场做每一次微决策；把局部应变权留给离信号最近的节点。',
    steal_en: 'Specify boundaries and invariants, not micro-steps; leave adaptation close to live signals.',
    links: {
      origin: {
        targetId: 'wood_wide_web',
        why_zh: '看看森林怎么不用总司令运行千年。',
        why_en: 'See how forests coordinate for centuries without a headquarters.'
      },
      cross: [
        {
          targetId: 'schelling_point',
          why_zh: '用清晰焦点代替繁琐硬指令。',
          why_en: 'Replace brittle scripts with clear focal landmarks.'
        },
        {
          targetId: 'braess_paradox',
          why_zh: '为什么强行拍脑袋规划出来的“最优捷径”常适得其反。',
          why_en: 'Why top-down “shortcuts” can worsen global congestion.'
        }
      ],
      counter: {
        targetId: 'central_plan_anti',
        why_zh: '当前已是反面镜子。',
        why_en: 'Already viewing counter-mirror.'
      }
    }
  },

  checker_shadow: {
    id: 'checker_shadow',
    cluster: 'perception',
    role: 'origin',
    inFeed: true,
    paceTier: 'easy',
    domain: 'visual',
    meta: '视知觉 · 棋盘阴影错觉',
    title_zh: '阿德尔森棋盘错觉：A 格和 B 格的灰度像素其实一模一样',
    title_en: 'Checker Shadow Illusion: Identical Grays Look Black and White',
    body_zh:
      '绿色圆柱在黑白棋盘上投下一片影子。看起来亮白色的“阴影里的浅格 B”与暗灰色的“亮处深格 A”，用吸管取色发现 RGB 数值竟然完全相同。眼睛从不测量绝对亮度，大脑只根据周围阴影语境实时反推“它应该是什么颜色”。',
    body_en:
      'In Edward Adelson’s checker-shadow illusion, dark square A and shadowed white square B emit the exact same RGB gray. Your visual cortex never measures raw pixels—it infers surface truth relative to surrounding shadow cues.',
    steal_zh: '没有脱离语境的孤立元素：想改变一个物体的冷暖、大小或重要性，改它周围的衬底比硬改它自己更有效。',
    steal_en: 'Nothing reads in isolation—shift the surrounding context to transform how the exact same center piece feels.',
    links: {
      origin: {
        targetId: 'checker_shadow',
        why_zh: '感知不是绝对测量仪，而是相对关系解码器。',
        why_en: 'Perception is relative inference, never an absolute light meter.'
      },
      cross: [
        {
          targetId: 'shepard_tone',
          why_zh: '听觉世界里的同款错觉：永远在升调却永远没到顶的谢泼德音阶。',
          why_en: 'Auditory twin: Shepard tones sound endlessly rising yet loop in place.'
        },
        {
          targetId: 'ship_of_theseus',
          why_zh: '哲学版追踪：如果一切都在流动参照中，是什么让你觉得“它还是它”。',
          why_en: 'Philosophical twin: when every piece shifts, what preserves identity.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '反面照镜：死盯单一绝对数值打分，彻底忽略上下文和体验对比。',
        why_en: 'Opposite: obsessing over isolated absolute metrics while ignoring context.'
      }
    }
  },
  shepard_tone: {
    id: 'shepard_tone',
    cluster: 'perception',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'music',
    meta: '声学幻觉 · 谢泼德音阶',
    title_zh: '谢泼德音阶：像理发店旋转灯柱，听起来永远在往高处爬',
    title_en: 'Shepard Tone: The Sonic Barber Pole That Climbs Forever',
    body_zh:
      '心理声学家把几组相差八度的正弦波叠在一起同时往上滑，高音到顶前悄悄淡出、底部同时悄然补入低八度。耳朵追踪的是“相对音高爬升的方向”而不是绝对频率，于是《敦刻尔克》配乐能用它把紧迫感无限拉升而不破音。',
    body_en:
      'Layer octave-spaced sine waves rising together while fading out at the top and fading in at the bottom. Your ear tracks local upward step differences rather than absolute pitch—creating infinite sonic tension in scores like Dunkirk.',
    steal_zh: '当资源或空间上限锁死时，用多层级错峰淡入淡出，能做出绵延不断的递进感。',
    steal_en: 'When an upper ceiling blocks you, staggered octave handoffs create endless perceived progression.',
    links: {
      origin: {
        targetId: 'checker_shadow',
        why_zh: '同样利用人脑“只追踪局部相对差、忽略全局绝对值”的机制。',
        why_en: 'Exploits the exact same rule: brains read local relative gradients, not absolutes.'
      },
      cross: [
        {
          targetId: 'bach_dom7',
          why_zh: '与属七和弦的联系：如何持续制造让人屏息的听觉爬坡。',
          why_en: 'Compare with harmonic suspension: building endless forward pull.'
        },
        {
          targetId: 'ship_of_theseus',
          why_zh: '旧波退出、新波接替，旋律还是“那一道爬升”吗？',
          why_en: 'Old voices fade out as new octaves enter—yet the rising line endures.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '反面照镜：以为把音量数字和频率拉满就能制造震撼，结果只剩刺耳。',
        why_en: 'Opposite: maxing raw decibels instead of crafting perceptual movement.'
      }
    }
  },
  ship_of_theseus: {
    id: 'ship_of_theseus',
    cluster: 'perception',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'philosophy',
    meta: '本体哲学 · 忒修斯之船',
    title_zh: '忒修斯之船：木板一块块全换新了，什么留下来让它还是那艘船？',
    title_en: 'Ship of Theseus: Replace Every Plank—What Stays the Same?',
    body_zh:
      '古希腊哲人普鲁塔克发问：一艘航船十年间把腐朽木板逐块全换完，它还是原来的船吗？答案不在木头材质里，而在“连接拓扑与航行轨迹的连续性”——就像人全身细胞七年更新一轮，真正定义身份的不是原子清单，而是结构关系。',
    body_en:
      'Plutarch asked whether a ship whose rotting planks are replaced one by one remains the same ship. Identity lives in topological continuity and relationship patterns rather than the static inventory of raw parts.',
    steal_zh: '做长期演化的作品或系统，守住不可断的关系骨架，表面材料就可以放心迭代换新。',
    steal_en: 'In any evolving work, protect the core structural relations and let surface materials renew freely.',
    links: {
      origin: {
        targetId: 'checker_shadow',
        why_zh: '“同一性”和色彩一样，都是由整体结构关系而非孤立零件定义的。',
        why_en: 'Like perceived brightness, identity lives in global relations, not isolated bits.'
      },
      cross: [
        {
          targetId: 'kintsugi',
          why_zh: '东方工艺的回应：金缮不仅替换或修复裂痕，还把历史接缝变成新身份。',
          why_en: 'Japanese craft answer: Kintsugi turns repair seams into visible continuity.'
        },
        {
          targetId: 'shepard_tone',
          why_zh: '听觉版忒修斯之船：所有音高组件都在流转替换，爬升的听感却始终连续。',
          why_en: 'Auditory Ship of Theseus: rotating tones sustaining one continuous motion.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '反面照镜：只盘点静态零件列表，看不见动态关系与历史脉络。',
        why_en: 'Opposite: mistaking a static parts checklist for a living whole.'
      }
    }
  },
  metric_tunnel_anti: {
    id: 'metric_tunnel_anti',
    cluster: 'perception',
    role: 'counter',
    inFeed: false,
    paceTier: 'easy',
    domain: 'cognition',
    meta: '反面照镜 · 唯指标隧道视野',
    title_zh: '脱离语境的数字迷信：指标全绿，体感却一团糟',
    title_en: 'Metric Tunnel Vision: All Green Numbers, Broken Experience',
    body_zh:
      '用单点打分表衡量复杂体验——像素对比度算达标了、页面加载少 20ms 了、日活涨了——却忘了人对好坏的感知永远是上下文比较出来的，为了刷漂亮数字把留白、呼吸和余味全砍光。',
    body_en:
      'Optimizing isolated dashboard scores—raw contrast ratios, click counts, milliseconds—while forgetting that humans perceive meaning through contrast, pacing, and surrounding silence.',
    steal_zh: '当测试数字漂亮但真实体感别扭时，相信眼睛和直觉，去查“上下文比例”出了什么问题。',
    steal_en: 'When metrics read green yet intuition feels off, inspect context and proportion, not another KPI.',
    links: {
      origin: {
        targetId: 'checker_shadow',
        why_zh: '回到棋盘错觉：人眼从来不读孤立数字，只读周围语境对比。',
        why_en: 'Back to Checker Shadow: perception reads contrast, never isolated numbers.'
      },
      cross: [
        {
          targetId: 'simpson_paradox',
          why_zh: '统计学里的同款陷阱：分组全跌，合并总量却看起来在涨。',
          why_en: 'Statistical twin: Simpson’s paradox flips trends when context groups merge.'
        },
        {
          targetId: 'shepard_tone',
          why_zh: '为什么错峰的相对变化比单纯把参数调最大更打动人。',
          why_en: 'Why relative movement beats brute-force amplitude.'
        }
      ],
      counter: {
        targetId: 'metric_tunnel_anti',
        why_zh: '当前已是反面镜子。',
        why_en: 'Already viewing counter-mirror.'
      }
    }
  },

  leidenfrost: {
    id: 'leidenfrost',
    cluster: 'gravity',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'physics',
    meta: '热力学 · 莱顿弗罗斯特效应',
    title_zh: '铁锅滚烫时滴一滴水：水珠反而悬浮打滑、久久不蒸发',
    title_en: 'Leidenfrost Effect: Superhot Skillets Make Water Hover & Glide',
    body_zh:
      '温热铁锅滴水立刻嘶嘶蒸发；但如果锅温远高于沸点，水滴底部接触面瞬间汽化出一层高压蒸汽垫，把自身整颗托举起来彻底隔热，水珠反而顺滑地在滚烫锅面上滚来滚去。极高温度倒过来变成了自生的保护气垫。',
    body_en:
      'Water boils off quickly on a warm pan. On a scorching pan far past boiling, the droplet’s bottom flashes into a cushion of vapor that suspends and insulates the rest—making it glide effortlessly across blazing metal.',
    steal_zh: '系统面对巨大外部高压时，有时与其硬碰硬筑厚墙，不如借表层瞬时牺牲生成一道隔离气垫。',
    steal_en: 'Under extreme external pressure, let a thin outer boundary absorb impact into a protective buffer layer.',
    links: {
      origin: {
        targetId: 'bird_claw',
        why_zh: '同一条物理学智慧：把向下的重力或热冲击转化为系统内部的支撑力。',
        why_en: 'Same physics trick: convert threatening external force into self-suspension.'
      },
      cross: [
        {
          targetId: 'davinci_bridge',
          why_zh: '结构世界里把重压变成锁定力，热力学里把高温变成悬浮气垫。',
          why_en: 'Mechanical loads lock Da Vinci’s bridge; thermal shock levitates water droplets.'
        },
        {
          targetId: 'flying_buttress',
          why_zh: '两者都在界面表层制造“隔离缓冲”，保住核心不被烧穿压垮。',
          why_en: 'Both build an external sacrificial cushion to keep the core intact.'
        }
      ],
      counter: {
        targetId: 'streak_anti',
        why_zh: '反面对比：不建任何缓冲直接硬贴锅底扛着，一秒消耗殆尽。',
        why_en: 'Opposite: pressing bare skin straight onto friction with zero buffer.'
      }
    }
  },
  kintsugi: {
    id: 'kintsugi',
    cluster: 'resilience',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'history',
    meta: '日本工艺史 · 金缮哲学',
    title_zh: '金缮：碎瓷不用胶水藏丑，直接用金漆高调勾出每一道裂纹',
    title_en: 'Kintsugi: Repair Broken Ceramics With Gold Instead of Hiding Scars',
    body_zh:
      '室町时代起日本茶器碎了不用透明胶勉强掩饰“跟新的一样”，工匠改用生漆粘合后再在接缝撒上金粉。原本意味着贬值报废的裂缝，变成了整只茶碗最独特、不可复制的金色纹理——把损伤变成新身份的锚点。',
    body_en:
      'Instead of disguising cracks to look “brand new,” Japanese Kintsugi joins broken tea bowls with lacquer dusted in gold. The fracture stops being a shameful flaw and becomes the vessel’s most prized signature.',
    steal_zh: '产品改版、项目踩坑或创作废稿别急着遮盖删除，显性标出“哪里裂过又如何修通”，反而长出最深的壁垒。',
    steal_en: 'Do not hide scars and failed turns—highlighting where things broke and healed builds real character.',
    links: {
      origin: {
        targetId: 'slime_mold',
        why_zh: '韧性系统的核心共性：破坏不是终点，而是重新布线与生长出更强接缝的起点。',
        why_en: 'Shared resilience law: rupture initiates structural reinforcement, not the end.'
      },
      cross: [
        {
          targetId: 'ship_of_theseus',
          why_zh: '哲学的对话：正是这些修补接缝，证明这只碗跨过时间依然是它自己。',
          why_en: 'Philosophical dialogue: visible seams prove continuous identity across time.'
        },
        {
          targetId: 'tcp_routing',
          why_zh: '网络面对断裂是绕路重拼，茶器面对断裂是用金漆接缝重生。',
          why_en: 'Packets reroute around breaks; ceramics rebuild right along the fault line.'
        }
      ],
      counter: {
        targetId: 'fragile_anti',
        why_zh: '反面照镜：稍微磕出一点瑕疵就只能整件丢掉的一次性脆弱完美主义。',
        why_en: 'Opposite: brittle disposable perfection that trashes the whole on one tiny chip.'
      }
    }
  },
  lead_spacing: {
    id: 'lead_spacing',
    cluster: 'tension',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'history',
    meta: '活字排版史 · 铅空哲学',
    title_zh: '活字印刷的“实心铅块”：页面上的空白，其实是实体铁铅顶出来的',
    title_en: 'Letterpress Slugs: Whitespace Is Built From Heavy Solid Lead',
    body_zh:
      '在金属活字年代，版面之所以能留出呼吸感和对齐张力，靠的不是“什么都不放”，而是排版工拿一块块比字略矮的实心铅块（Furniture）硬生生把铅字顶住。没有那块沉甸甸的隐形铅空，一整版文字上机印刷瞬间全散架。',
    body_en:
      'In metal movable type, crisp whitespace was never empty air—typesetters packed solid blocks of lower-height lead ("furniture") between letter blocks to lock the page tight inside the press. Without heavy invisible lead, type scattered on impact.',
    steal_zh: '界面或思考里的“克制与留白”不能靠偷懒空着，它背后必须有明确拒绝对齐什么、拒绝放什么的硬约束顶住。',
    steal_en: 'Clean negative space is never accidental laziness—it requires solid invisible constraints holding borders firm.',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '跟音乐休止符完全同构：静默和留白本身承担着实实在在的结构压力。',
        why_en: 'Exact twin of musical rests: silence carries real structural tension.'
      },
      cross: [
        {
          targetId: 'ryoanji_stone',
          why_zh: '东亚园林白砂与西方金属铅空：双方都靠有重量的负空间撑住全场。',
          why_en: 'Raked gravel in Kyoto and lead slugs in Europe: heavyweight negative space.'
        },
        {
          targetId: 'hemingway_iceberg',
          why_zh: '文学版铅空：水下不写出来的八分之七，才是顶住水上八分之一重量的实体。',
          why_en: 'Literary twin: the unprinted 7/8ths of the iceberg supports every visible line.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面对比：生怕屏幕角落留一点空、把所有地方塞满按钮与文字的焦虑排版。',
        why_en: 'Opposite: anxious layouts filling every square pixel with widgets.'
      }
    }
  },
  hemingway_iceberg: {
    id: 'hemingway_iceberg',
    cluster: 'tension',
    role: 'cross',
    inFeed: true,
    paceTier: 'easy',
    domain: 'lit',
    meta: '文学理论 · 海明威冰山原则',
    title_zh: '海明威冰山原则：真写出来的只有 1/8，没写出来的 7/8 在水下撑住气场',
    title_en: 'Hemingway’s Iceberg Theory: Omit What You Know—Keep the Weight',
    body_zh:
      '海明威认为：作者对背景越吃透、删除得越狠，读者在冰山露出的八分之一上面反而能直接感受到水下八分之七的重量。删掉所有心理独白只写对话，人物的挣扎反而更令人窒息——前提是那八分之七你真的在草稿里想穿过。',
    body_en:
      'Hemingway noted that an iceberg’s dignity comes from seven-eighths staying underwater. If a writer omits emotions and backstories they truly know, the reader feels every hidden ton beneath a plain dialogue line.',
    steal_zh: '简洁不等于单薄：先做深 10 倍的推演再删掉 90% 废话，删完留下的那句话才带压迫感。',
    steal_en: 'Brevity is not shallowness: think through 100%, then print only the dense 10% tip.',
    links: {
      origin: {
        targetId: 'bach_dom7',
        why_zh: '主动省略闭合与解释，把补全空间交给接收者自己完成张力闭环。',
        why_en: 'Deliberately withhold full explanation so the listener completes the arc.'
      },
      cross: [
        {
          targetId: 'hitchcock_bomb',
          why_zh: '电影少说台词只给画面线索，小说少写形容词只给动作细节。',
          why_en: 'Cinema trims dialogue for visual clues; prose trims adjectives for physical detail.'
        },
        {
          targetId: 'lead_spacing',
          why_zh: '物理版“未印出却顶住版面”的重量：铅字台里的实心铅空。',
          why_en: 'Physical cousin: invisible lead slugs holding printed words taut.'
        }
      ],
      counter: {
        targetId: 'spoiler_anti',
        why_zh: '反面照镜：生怕读者看不懂，把所有前因后果和内心感悟全塞进第一段。',
        why_en: 'Opposite: spelling out every motive and moral upfront in heavy prose.'
      }
    }
  },
  simpson_paradox: {
    id: 'simpson_paradox',
    cluster: 'noise',
    role: 'cross',
    inFeed: true,
    paceTier: 'deep',
    domain: 'math',
    meta: '概率统计 · 辛普森悖论',
    title_zh: '辛普森悖论：男女两组录取率都更高，合并总榜单反而更低',
    title_en: 'Simpson’s Paradox: Winning Every Subgroup, Losing the Combined Score',
    body_zh:
      '1973 年伯克利招生数据震撼众人：汇总表显示男性总录取率远高于女性；可拆开每个院系单独看，多数院系的女性录取率反而比男性更高！原因是女性大量扎堆报考原本就竞争最惨烈的冷酷热门系。强行合并不同底层的样本，信号直接反转说谎。',
    body_en:
      'In 1973 UC Berkeley admissions data, men had a higher overall acceptance rate—yet within almost every individual department, women had equal or higher acceptance! Women simply applied disproportionately to ultra-selective majors. Merging uneven groups flips the truth upside down.',
    steal_zh: '看到“整体平均值”得出反常识结论时，第一反应别急着归因——先按背后隐藏维度把数据切开重看。',
    steal_en: 'Whenever a combined average shocks you, slice the pool by hidden confounders before believing the trend.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '同样关于信号解码：扁平均值会淹没真相，切分层级结构才看得见真实梯度。',
        why_en: 'Same signal principle: naive averaging buries truth; stratified structure reveals it.'
      },
      cross: [
        {
          targetId: 'metric_tunnel_anti',
          why_zh: '单一总分指标如何欺骗决策者的数学证明。',
          why_en: 'Mathematical proof of how single aggregate KPIs deceive teams.'
        },
        {
          targetId: 'braess_paradox',
          why_zh: '系统数学的同宗惊奇：局部规律相加后，整体呈现出完全相反的方向。',
          why_en: 'Mathematical sibling: local trends reversing at the system level.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '反面对比：把一切差异压平归零成单一机械数字的粗暴简化。',
        why_en: 'Opposite: flattening rich subgroup nuance into one sterile grid number.'
      }
    }
  },
  tacoma_resonance: {
    id: 'tacoma_resonance',
    cluster: 'noise',
    role: 'cross',
    inFeed: true,
    paceTier: 'stretch',
    domain: 'physics',
    meta: '流体力学 · 卡门涡街共振',
    title_zh: '微风吹垮塔科马大桥：微弱气动颤振和结构自振咬合时的破坏力',
    title_en: 'Tacoma Narrows: How Gentle Wind Aeroelastic Flutter Tore Steel Apart',
    body_zh:
      '1940 年塔科马海峡大桥不是被狂风正面吹断的——当时只有 60 多公里/小时的中等大风，但风绕过扁平桥面脱落出规律性涡旋（卡门涡街），每次微小扭转反过来放大下一轮风旋吸力，最终把整座钢桥像丝带一样撕碎。微扰如果同频叠加，威力会指数放大。',
    body_en:
      'The 1940 Tacoma Narrows Bridge was not snapped by a hurricane—steady moderate wind triggered aeroelastic flutter where each tiny twist fed the next vortex cycle, tearing steel apart like ribbon. Tiny perturbations become colossal when locked in phase.',
    steal_zh: '随机噪声（如小龙虾和胶片颗粒）安全是因为频率打散；一旦微小扰动形成同频正反馈，立刻就会拆毁系统。',
    steal_en: 'Incoherent noise stabilizes systems; phase-locked micro-feedback amplifies into catastrophic resonance.',
    links: {
      origin: {
        targetId: 'crayfish',
        why_zh: '小龙虾演示了“无序微噪的有益托举”，而大桥展示了“同频正反馈共振的毁灭另一面”。',
        why_en: 'Crayfish use broadband noise safely; Tacoma shows what happens when perturbation phase-locks.'
      },
      cross: [
        {
          targetId: 'dither',
          why_zh: '为什么工业设计要刻意打散周期规律性，用白噪声替代固定频率震荡。',
          why_en: 'Why engineering breaks up periodic cycles using randomized dither.'
        },
        {
          targetId: 'leidenfrost',
          why_zh: '流体相变与物理边界：风、热和结构在临界点附近表现出的戏剧性跃迁。',
          why_en: 'Fluid dynamics crossing critical instability thresholds.'
        }
      ],
      counter: {
        targetId: 'midi_anti',
        why_zh: '死板零误差和失控同频共振是硬币两面——健康的波动永远带着适度阻尼和随机相位。',
        why_en: 'Rigid locking and runaway resonance are twin extremes—healthy systems keep damped randomness.'
      }
    }
  }
};
