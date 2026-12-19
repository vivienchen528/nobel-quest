/* ============================================================================
   NOBEL QUEST v3.0 — APPLICATION CORE
   5 Orthogonal Youth Worlds · 6 Unlockable Nobel Field Skins · Micro-Weather
   6 Interactive 2026 Fog-of-War Boss Labs + Full 2026 Dossiers
   30s Sparks · 60-Question Decade Atlas & 12 Deep Reads
   Explorer Passport & One-Page Proposal Workbench · Scholars/UNESCO Hub
   Open Study Circles & 4x45-Min Teacher Pack · 60-Term Socratic KB Agent
   ============================================================================ */

const STORAGE_KEY = "nq_v3_state";
const PROPOSAL_KEY = "nq:proposal:v1";

const CAT_ORDER = ["physics", "medicine", "chemistry", "literature", "peace", "economics"];
const ROMAN_NUMS = ["I", "II", "III", "IV", "V", "VI"];

const CAT_LABELS = {
  physics:    { zh: "物理学",   en: "Physics",    shortZh: "物理", shortEn: "Physics",    varIdx: 0 },
  medicine:   { zh: "生理/医学", en: "Medicine",   shortZh: "医学", shortEn: "Medicine",   varIdx: 1 },
  chemistry:  { zh: "化学",     en: "Chemistry",  shortZh: "化学", shortEn: "Chemistry",  varIdx: 2 },
  literature: { zh: "文学",     en: "Literature", shortZh: "文学", shortEn: "Literature", varIdx: 3 },
  peace:      { zh: "和平",     en: "Peace",      shortZh: "和平", shortEn: "Peace",      varIdx: 4 },
  economics:  { zh: "经济学",   en: "Economics",  shortZh: "经济", shortEn: "Economics",  varIdx: 5 }
};

const WEATHER_MODES = [
  { id: "calm", zh: "静谧", en: "Calm" },
  { id: "snow", zh: "冬雪", en: "Snow" },
  { id: "rain", zh: "微雨", en: "Rain" },
  { id: "mist", zh: "流云", en: "Mist" }
];

// ============================================================================
// 100% PURE MONOLINGUAL 12+ COPY DICTIONARY (ZERO TRANSLATIONESE, ZERO CJK IN EN)
// ============================================================================
const I18N = {
  zh: {
    pageTitle: "诺贝尔探索 — 少年科学迷雾档案馆",
    brandMain: "诺贝尔探索",
    brandSub: "NOBEL QUEST · 少年科学迷雾档案馆",
    navExplore: "探索迷雾",
    navPassport: "我的档案",
    navScholars: "学者与共建",
    btnKB: "60词科学词典",
    langToggle: "EN",
    vaultBtn: (n) => `破案解锁皮肤 · ${n}/6`,
    previewBanner: (name, sec) => `正在试穿限定皮肤「${name}」（剩余 ${sec} 秒自动返回）`,
    exitPreview: "立刻返回",

    // Five Distinct Hero Copy Sets
    airyEyebrow: "2026 六大诺奖真实科学迷雾 · 无剧透实验台",
    airyH1: "先亲手推演，再揭晓<br/>诺贝尔奖的真相",
    airySub: "这里不背标准答案。六道刚刚改写人类认知的 2026 年真实谜题被锁在迷雾里——像科学家一样调参数、踩坑、修正思路，破译后再翻开完整诺奖档案。",
    airyCta: "进入当前实验台",
    airyAltCta: "浏览十年 60 题图谱",

    botEyebrow: "山林静读 · 六界科学迷雾",
    botH1: "在 AI 秒出答案的时代，留一点时间亲手追问",
    botSub: "轻触任一方青石碑，听见一道真实科学家苦思数十年的问题；慢下来，在实验台上把因果看清。",
    botCta: "走近这座实验台",

    acadEyebrow: "牛津手稿室 · 2026 卷宗目录",
    acadH1: "六份未拆封的科学手稿",
    acadSub: "点击左侧卷宗目录，在暖光书案上检阅迷雾线索，然后走入实验台亲手破译。",
    acadCta: "拆封进入实验台",

    cosEyebrow: "光学观测室 · 六重天球星盘",
    cosH1: "拨动星盘，锁定你的<br/><strong>下一道科学迷雾</strong>",
    cosSub: "六大学科化作六颗轨道星标。选中任意一颗，在下方互动实验台里亲自操控变量，揭开 2026 诺奖背后的惊人巧思。",
    cosCta: "启动观测实验台",
    cosAltCta: "探索十年 60 题",

    risoBadge: "豆油墨孔版特辑 · 2026 迷雾卷",
    risoH1: "别让标准答案偷走你的<mark>破案瞬间</mark>",
    risoSub: "把高冷的诺贝尔奖拆成 6 场亲手操盘的科学推理：从南极冰下 2,450 米到古希腊残缺诗页，先试错，再惊叹。",
    risoCta: "立刻动手破案",

    statusSealed: "迷雾封印",
    statusSolved: "已破译",
    heroHintLabel: "核心谜题",

    // Boss Lab
    labEyebrow: "互动实验台 · 迷雾试错机制",
    labSecTitle: "亲手调参数，复现诺奖级破局瞬间",
    labSecSub: "每道题都有前人踩过的真实坑点——大胆试错，看懂为什么常规做法会失灵，再找出那一步绝妙的逆向巧思。",
    labRun: "运行实验诊断",
    labHint: "给我一条不剧透线索",
    labReset: "重置参数",
    labIdleMsg: "调好上方实验变量后，点击「运行实验诊断」观察画面变化；遇到看不懂的科学词，随时点右上角打开 60 词科学词典。",
    labSolvedBanner: "迷雾已散！你亲手复现了 2026 诺贝尔奖的核心破局思路。",
    labEquipSkin: (name) => `立刻换上限定皮肤「${name}」`,
    labDraftProposal: "基于这道谜题写一页纸研究提案",
    labOfficialPress: "查阅诺贝尔官网新闻稿",
    labOfficialPop: "阅读官方科普长文",
    labRelayTitle: "跨越数十年的科学接力（打破「孤胆天才」神话）",
    labLimitsTitle: "诚实的科学边界（目前还没解决什么）",
    labOpenQTitle: "留给你的下一道追问",
    labSkinUnlockedNote: (name) => `已解锁限定皮肤「${name}」与档案藏品！`,

    // Sparks
    sparksEyebrow: "30 秒直觉热身 · 零剧透",
    sparksTitle: "三道选项里，哪一个会推翻你的第一直觉？",
    sparksSub: "热身题全部精选自 2017–2024 经典诺奖发现，绝不剧透 2026 迷雾关；每破译一道 2026 实验关，还会解锁对应的 2026 直觉彩蛋卡。",
    sparkModeTimeless: "经典直觉热身（6 题开放）",
    sparkMode2026: (n) => `2026 破案彩蛋（已解锁 ${n}/6）`,
    sparkCorrect: "直觉精准！",
    sparkWrong: "直觉翻车啦——这正是科学迷人的地方：",
    sparkOpenDeep: "打开旗舰深读档案",
    sparkLockedTitle: "迷雾封印中",
    sparkLockedDesc: "先在上方互动实验台亲手破译对应学科的 2026 谜题，即可解锁这道 2026 直觉彩蛋！",
    sparkGoLab: "去破译这关",

    // 60-Question Atlas & 12 Deep Reads
    atlasEyebrow: "十年科学猜想图谱 · 2017–2026",
    atlasTitle: "60 道真问题 × 12 篇旗舰深读档案",
    atlasSub: "按深度、学科或关键词检索过去十年全部 60 项诺贝尔奖背后的真实谜题。标有「旗舰深读」的 12 篇可点开阅读完整故事、科学接力与前沿边界。",
    filterAll: "全部 60 题",
    filterLab: "2026 实验关 (6)",
    filterDeep: "旗舰深读 (12)",
    filterShort: "灵感卡片 (42)",
    catAll: "全学科",
    searchPlaceholder: "搜关键词：黑洞、剪刀、记忆、2023…",
    depthLab: "2026 实验关",
    depthDeep: "旗舰深读",
    depthShort: "十年灵感卡",
    atlasSealedNote: "2026 迷雾封印中——点此前往实验台亲手破译，解锁得主与完整档案。",
    atlasReadDeep: "点击展开旗舰深读 →",
    atlasEmpty: "没有找到匹配的十年谜题，换个关键词或学科试试。",
    deepPuzzle: "01 · 身边谜题",
    deepBottleneck: "02 · 前人卡点",
    deepBreakthrough: "03 · 核心突破",
    deepRelay: "04 · 科学接力棒",
    deepLimits: "诚实的科学边界",
    deepOpenQ: "留给少年的追问",
    deepRelatedKB: "关联 60 词科学词典（点击即查）",
    deepToProposal: "带着这道追问写一页纸提案",
    deepSource: "阅读 NobelPrize.org 官方科普原文",

    // Passport & Proposal Studio
    passEyebrow: "匿名探索护照 · 零隐私采集",
    passTitle: "你的探索档案与一页纸研究提案工坊",
    passSub: "无需手机号、不填真实姓名、没有排名榜。你的破译进度、限定皮肤与研究提案全部存在本地浏览器，可随时生成同步码换设备带走。",
    passIdKicker: "匿名探索编号",
    passCopySync: "复制跨设备同步码",
    passStatSolved: "已破译 2026 迷雾",
    passStatSkins: "已解锁限定皮肤",
    passStatSparks: "已完成直觉热身",
    passPrivacyNote: "严格遵守未成年人零隐私采集原则：本网站不收集姓名、手机号或学校信息；同步码仅编码你的匿名编号与破译进度。",
    lblSyncImport: "从另一台设备恢复进度（粘贴 NQ2- 同步码）",
    syncPlaceholder: "粘贴 NQ2-... 同步码",
    btnImportSync: "恢复进度",
    relicKicker: "档案藏品与限定皮肤",
    relicTitle: "破案收集的 6 件科学见证物",
    btnPassOpenVault: "打开皮肤陈列馆",
    relicLocked: "破译对应 2026 迷雾后解锁",

    propEyebrow: "反 AI 敷衍 · 真问题训练台",
    propTitle: "一页纸少年研究提案工坊",
    propSub: "不问「AI 三秒就能背完的百科题」——用 5 步写清你观察到的真实困惑、查过的线索、卡在哪一步、准备怎么对照检验，以及结论的边界。",
    lblPropTitle: "提案标题（写成一个让你真正好奇的问题）",
    phPropTitle: "例如：南极古冰里的远古火山灰，会不会让中微子轨迹测偏？",
    lblPropCat: "所属探索领域",
    lblPropPhenomenon: "1. 我观察到的具体现象或困惑",
    phPropPhenomenon: "具体写下你在实验台、深读或生活里看到的反直觉细节…",
    lblPropPrior: "2. 我自己已经查过哪些资料或试过哪些变量",
    phPropPrior: "写清你已经排除掉的常识解释，避免问百度一秒能搜到的百科题…",
    lblPropStuck: "3. 我真正卡住的地方（真问题所在）",
    phPropStuck: "两个看似合理的解释在哪里打架了？哪一步因果还不清楚？",
    lblPropTest: "4. 如果给我一个小型对照实验 / 资料核查方案，我打算怎么测",
    phPropTest: "写下你想改变哪一个变量、准备和什么对照组比较…",
    lblPropLimit: "5. 边界意识（这个猜想暂时不能证明什么）",
    phPropLimit: "诚实标出模型简化或样本限制…",
    btnExportMd: "导出 Markdown 提案 (.md)",
    btnCopyPostcard: "复制匿名提问明信片",
    btnSubmitClinic: "放入学者诊所本地草稿池",
    rubricSelfKicker: "四维无排名自评量规（参考标准）",
    coachTitle: "好问题教练实时体检",
    coachReady: "结构非常扎实！已经具备向大学教授发问的清晰度与证据意识。",
    coachNeed: "再补齐下面几项，就能把「百科问句」打磨成让科学家眼前一亮的「真问题」：",
    coachItems: ["具体现象", "已查线索", "真实卡点", "对照检验法", "边界意识"],

    // Scholars & UNESCO Hub
    schEyebrow: "学者共建 · 事实核验 · 国际公益透明度",
    schTitle: "写给大学教授、诺奖学者与国际公益伙伴",
    schSub: "诺贝尔探索坚持「零 AI 编造、零未成年人隐私采集、开源开放许可」。这里完整公开 2026 核验总账、儿童保护原则与 15 分钟异步学者提问诊所机制。",
    btnGoEducators: "进入自由共学与 4×45 分钟教师共建包 →",
    clinicEyebrow: "15 分钟异步学者问题诊所（透明示范）",
    clinicTitle: "什么样的少年提问，值得科学家花 15 分钟认真回复？",
    clinicSub: "所有提问均先经过「一页纸研究提案工坊」去伪存真与匿名脱敏，学者无需实时直播或露脸，每季度只需用 15 分钟挑 2–3 个好问题录一段文字或音频启发。以下 4 条为透明标注的示范种子提问。",
    btnWriteFromClinic: "去写我的提问明信片",
    demoSeedTag: "示范种子提问 · Demo Seed",
    localDraftTag: "你的本地提问草稿",
    clinicStatusSeed: "状态：示范样题（展示「现象 → 已查线索 → 卡点」提问规范，绝不伪造教授回复）",
    clinicStatusLocal: "状态：已保存在你的本地浏览器（可导出明信片经老师/家长同意后投递季度百问池）",
    ledgerEyebrow: "第一手出处核验总账 · Single Source of Truth",
    ledgerTitle: "2026 诺贝尔奖全部 6 项官方信息与授权核验表",
    ledgerSub: "全站所有 2026 获奖人、单位、官方授奖词与新闻稿链接均直接锚定 NobelPrize.org 官方发布，零二手传抄。",
    ledgerSpoilerNotice: "防剧透保护：你还有未破译的 2026 迷雾关。如果你是教师、家长或学者需要核验全站事实出处，可点击下方按钮展开总账。",
    ledgerRevealBtn: "我是教师 / 学者，展开 2026 官方核验总账",
    ledgerCols: ["公告日期", "学科", "获奖人及机构", "官方授奖词", "第一手来源"],

    policySafeTitle: "未成年人保护与零隐私采集承诺",
    policySafeEyebrow: "CHILD SAFEGUARDING & ZERO-PII",
    policySafeItems: [
      "零强制注册、零手机号、零真实姓名、零人脸或学校定位收集；探索编号（NQ-XXXX）完全匿名生成于本地浏览器。",
      "全站无任何公开排行榜、无打卡焦虑、无商业广告与诱导付费弹窗，彻底守护 12+ 青少年纯粹的求知心流。",
      "学者诊所严格实行「双向匿名 + 异步文字/音频启发」，杜绝任何私信或一对一未经审核的直接联系。",
      "未成年人向季度公开百问池投稿，须由本人导出脱敏明信片，并经监护人或指导教师审核同意后方可提交。"
    ],
    policyOpenTitle: "开放教育资源许可与 UNESCO 科学十年对齐",
    policyOpenEyebrow: "OPEN EDUCATIONAL RESOURCE · CC BY-NC-SA 4.0",
    policyOpenItems: [
      "本站原创图文、互动实验台代码、4×45 分钟教案与 12 张课堂讨论卡遵循 CC BY-NC-SA 4.0 协议开放共享，欢迎学校与公益组织免费复用。",
      "所有诺贝尔奖官方名称与授奖词仅用于公益教育引用并完整标注 NobelPrize.org 一手出处；本站与诺贝尔基金会无官方隶属关系。",
      "全站以单文件零依赖静态网页构建，在校园低网速机房与普通平板上均可秒开流畅运行。",
      "课程设计对齐 UNESCO 国际可持续发展科学十年（IDSSD）倡导的开放科学素养、证据意识与跨学科探究精神。"
    ],

    // Educators & Open Study Circles
    eduEyebrow: "自由共学圆桌 · 开放教师共建包",
    eduTitle: "自由共学与 4×45 分钟开箱即用课堂套件",
    eduSub: "没有监控、没有排名榜。这里为科学老师、社团指导者与自发共学的同学们准备了 4 节完整探究课教案、12 张可翻转讨论卡与无排名自评量规。",
    btnPrintPack: "打印 / 另存为 PDF 课堂讲义",
    btnBackExplore: "返回探索迷雾",
    circleEyebrow: "匿名自由共学圆桌（无姓名 · 无排名）",
    circleTitle: "输入共学暗号，一起讨论「大家最容易踩的科学直觉坑」",
    circleSub: "同一暗号只用来对齐今晚或这节课讨论哪几道迷雾题，不收集成员姓名，也不比较谁通关更快。",
    circlePh: "如 LAB-2026",
    circleJoin: "切换共学桌",
    circleActiveLabel: (code) => `当前共学暗号：${code} · 6 道典型直觉误区讨论引子`,
    lessonsEyebrow: "4 × 45 分钟完整教案",
    lessonsTitle: "可直接带进初高中探究课的四节慢读课",
    cardsEyebrow: "12 张双向互动讨论卡",
    cardsTitle: "点击任意卡片翻转：正面抛出思辨题，背面查看引导提示",
    cardsSub: "覆盖 2026 六大诺奖议题，每一张都没有死板标准答案，专治课堂冷场。",
    cardFrontTag: "课堂抛出题 · 点击翻转",
    cardBackTag: "引导提示 · 点击翻回",
    eduRubricEyebrow: "4 维无排名成长量规",
    eduRubricTitle: "只看思考深度，不给孩子贴分数标签",
    rubricCols: ["探究维度", "起步观察", "具象聚焦", "因果推演", "边界与迁移"],

    // Vault Modal
    vaultEyebrow: "游戏化审美奖励 · 破案限定皮肤库",
    vaultTitle: "6 套诺奖现场限定皮肤陈列馆",
    vaultSub: "5 大风格随时免费切换；下面 6 套灵感源自 2026 真实诺奖现场的限定皮肤，每亲手破译一道迷雾关即可永久解锁。未解锁前，也可点「试穿 6 秒」提前体验！",
    vaultEquipped: "正在使用",
    vaultEquip: "换上此皮肤",
    vaultPreview: "试穿 6 秒",
    vaultSolveToUnlock: "去破译解锁",

    // KB Drawer
    kbEyebrow: "60 词核验知识库 · 绝不剧透伴学助手",
    kbTitle: "少年科学词典 & 启发式伴学",
    kbSub: "收录 60 个初高中听得懂的核心科学概念。查词即秒懂，问实验关只给启发线索、死守不剧透底线！",
    kbInputPh: "搜科学词（如：中微子、阿秒、CRISPR），或问「给个线索」…",
    kbSend: "提问",
    kbWelcome: "你好！点下方任意学科浏览 60 个核验科学词条，或直接输入看不懂的词。问当前实验关时，我会用苏格拉底式线索启发你，绝不剧透答案。",
    kbPromptChips: ["中微子", "手性", "阿秒", "CRISPR", "给个线索"],
    kbAnalogyPrefix: "生活类比：",
    kbRelatedPrefix: "延伸关联词：",

    // Footer
    footStatement: "诺贝尔探索 · 非营利青少年科学公益项目 · CC BY-NC-SA 4.0 · 与诺贝尔基金会无官方隶属关系",
    footEducators: "自由共学与教师共建包",
    footScholars: "2026 事实核验与儿童保护",
    footKB: "打开 60 词科学词典",

    // Toasts
    toastSyncCopied: "跨设备同步码已复制！在另一台设备粘贴即可无账号恢复进度。",
    toastSyncImported: (n) => `进度恢复成功！已同步 ${n}/6 道破译记录。`,
    toastSyncInvalid: "同步码格式不对，请确认完整复制了 NQ2- 开头的同步码。",
    toastMdExported: "已下载你的一页纸研究提案（Markdown 格式）！",
    toastPostcardCopied: "匿名提问明信片已复制到剪贴板！",
    toastClinicSaved: "已加入学者诊所本地草稿池！切换到「学者与共建」即可查看。",
    toastPropEmpty: "先写下提案标题和你的困惑现象再导出哦。",
    toastCircleJoined: (c) => `已切换至匿名共学桌「${c}」`
  },

  en: {
    pageTitle: "Nobel Quest — Open Youth Science Mystery Archive",
    brandMain: "Nobel Quest",
    brandSub: "OPEN YOUTH SCIENCE MYSTERY ARCHIVE",
    navExplore: "Explore Mysteries",
    navPassport: "My Passport",
    navScholars: "Scholars & Openness",
    btnKB: "60-Term Dictionary",
    langToggle: "中文",
    vaultBtn: (n) => `Discovery Skins · ${n}/6`,
    previewBanner: (name, sec) => `Live previewing locked skin "${name}" (${sec}s remaining)`,
    exitPreview: "Return Now",

    airyEyebrow: "2026 NOBEL MYSTERIES · ZERO-SPOILER LABS",
    airyH1: "Reason First. Reveal the Nobel Truth After.",
    airySub: "No textbook memorization here. Six real 2026 Nobel breakthroughs are sealed inside interactive puzzles—tune variables, hit real scientific dead ends, and unlock the full verified dossier by cracking each mystery yourself.",
    airyCta: "Enter Active Lab",
    airyAltCta: "Browse 60-Question Atlas",

    botEyebrow: "CALM INQUIRY · SIX SCIENTIFIC REALMS",
    botH1: "When AI answers in one second, take a breath and wonder first.",
    botSub: "Select any stone tablet below to hear a puzzle scientists wrestled with for decades, then step into the lab to test causality with your own hands.",
    botCta: "Step Into This Lab",

    acadEyebrow: "OXFORD ARCHIVE FOLIO · 2026 LEDGER",
    acadH1: "Six Sealed Manuscripts of Discovery",
    acadSub: "Choose an entry from the ledger to inspect the mystery under warm lamplight, then enter the workbench to break the seal.",
    acadCta: "Unseal & Enter Lab",

    cosEyebrow: "OPTICAL OBSERVATORY · CELESTIAL ASTROLABE",
    cosH1: "Align the astrolabe on your <strong>next frontier mystery</strong>.",
    cosSub: "Six Nobel disciplines orbit as selectable star coordinates. Lock onto any realm, then manipulate real experimental variables below to uncover the 2026 breakthrough.",
    cosCta: "Launch Lab Instrument",
    cosAltCta: "Explore 60-Question Atlas",

    risoBadge: "SOY-INK STUDIO EDITION · 2026 ARCHIVE",
    risoH1: "Don't let spoilers steal the <mark>moment of discovery</mark>.",
    risoSub: "Six real 2026 breakthroughs reimagined as tactile detective labs—from 2,450 m beneath Antarctic ice to torn Greek papyrus. Fail first, think sideways, earn the reveal.",
    risoCta: "Crack This Case",

    statusSealed: "Sealed",
    statusSolved: "Solved",
    heroHintLabel: "Core Mystery",

    labEyebrow: "INTERACTIVE BOSS LAB · FOG OF WAR",
    labSecTitle: "Control Real Variables. Feel Why Naive Fixes Fail.",
    labSecSub: "Every lab reproduces the genuine bottleneck scientists faced. Experiment freely, read the live diagnostic, and find the sideways insight that breaks the seal.",
    labRun: "Run Experiment Check",
    labHint: "Spoiler-Free Clue",
    labReset: "Reset Controls",
    labIdleMsg: "Adjust the experimental controls above and click 'Run Experiment Check' to test your setup. Tap '60-Term Dictionary' anytime for plain-language science terms.",
    labSolvedBanner: "Seal broken! You independently recreated the breakthrough logic behind the 2026 Nobel Prize.",
    labEquipSkin: (name) => `Equip Unlocked Skin "${name}"`,
    labDraftProposal: "Write a One-Page Proposal From This Case",
    labOfficialPress: "Official NobelPrize.org Press Release",
    labOfficialPop: "Official Popular Science Background",
    labRelayTitle: "The Multi-Decade Scientific Relay (Beyond the Lone-Genius Myth)",
    labLimitsTitle: "Honest Scientific Limits (What Remains Unsolved)",
    labOpenQTitle: "An Open Question for You",
    labSkinUnlockedNote: (name) => `Unlocked Field Skin "${name}" and Archive Relic!`,

    sparksEyebrow: "30-SECOND INTUITION SPARKS · ZERO SPOILERS",
    sparksTitle: "Which Answer Flips Your First Instinct?",
    sparksSub: "Warm-up sparks draw from verified 2017–2024 discoveries so nothing spoils the 2026 Fog-of-War labs. Solving each 2026 lab unlocks its matching 2026 bonus spark.",
    sparkModeTimeless: "Timeless Warm-Ups (6 Open)",
    sparkMode2026: (n) => `2026 Bonus Sparks (${n}/6 Unlocked)`,
    sparkCorrect: "Spot on!",
    sparkWrong: "Intuition trap sprung—that's the fun of real science:",
    sparkOpenDeep: "Open Flagship Deep Read",
    sparkLockedTitle: "Mystery Still Sealed",
    sparkLockedDesc: "Solve this discipline's interactive 2026 lab above to unlock its bonus spark without spoilers.",
    sparkGoLab: "Go to Lab",

    atlasEyebrow: "DECADE QUESTION ATLAS · 2017–2026",
    atlasTitle: "60 Real Nobel Questions × 12 Flagship Deep Reads",
    atlasSub: "Filter ten years of verified Nobel breakthroughs by depth, field, or keyword. Click any of the 12 Flagship Deep Reads for the full puzzle, bottleneck, scientific relay, and honest limits.",
    filterAll: "All 60",
    filterLab: "2026 Labs (6)",
    filterDeep: "Deep Reads (12)",
    filterShort: "Quick Sparks (42)",
    catAll: "All Fields",
    searchPlaceholder: "Search: black hole, CRISPR, attosecond, 2023...",
    depthLab: "2026 Lab",
    depthDeep: "Deep Read",
    depthShort: "Decade Card",
    atlasSealedNote: "Sealed in 2026 Fog of War — click to solve the interactive lab and reveal the laureate dossier.",
    atlasReadDeep: "Open Flagship Deep Read →",
    atlasEmpty: "No matching decade puzzles found. Try another keyword or field.",
    deepPuzzle: "01 · The Puzzle",
    deepBottleneck: "02 · The Bottleneck",
    deepBreakthrough: "03 · The Breakthrough",
    deepRelay: "04 · Multi-Decade Scientific Relay",
    deepLimits: "Honest Scientific Limits",
    deepOpenQ: "Open Question for Young Explorers",
    deepRelatedKB: "Linked 60-Term Dictionary Entries (Click to Read)",
    deepToProposal: "Draft a Research Proposal From This Question",
    deepSource: "Read Official NobelPrize.org Popular Science",

    passEyebrow: "ANONYMOUS EXPLORER PASSPORT · ZERO PII",
    passTitle: "Your Archive Progress & One-Page Proposal Studio",
    passSub: "No accounts, no real names, no leaderboards. Everything saves privately in your browser, with a portable sync code to carry progress across devices.",
    passIdKicker: "Anonymous Explorer ID",
    passCopySync: "Copy Portable Sync Code",
    passStatSolved: "2026 Mysteries Solved",
    passStatSkins: "Field Skins Unlocked",
    passStatSparks: "Sparks Completed",
    passPrivacyNote: "Strict Zero-PII Youth Safeguarding: we never collect names, emails, phones, or school IDs. Sync codes encode only your anonymous pass ID and solved puzzles.",
    lblSyncImport: "Restore Progress From Another Device (Paste NQ2- Code)",
    syncPlaceholder: "Paste NQ2-... sync code",
    btnImportSync: "Restore Progress",
    relicKicker: "ARCHIVE RELICS & FIELD SKINS",
    relicTitle: "Six Scientific Artifacts Earned Through Reasoning",
    btnPassOpenVault: "Open Skin Vault",
    relicLocked: "Solve the matching 2026 lab to earn this artifact",

    propEyebrow: "ANTI-AI INQUIRY COACH · REAL QUESTIONS",
    propTitle: "One-Page Youth Research Proposal Workbench",
    propSub: "Move beyond one-line prompts AI answers in seconds. Outline a concrete observation, what you already checked, where your understanding gets stuck, a testable comparison, and honest limits.",
    lblPropTitle: "Proposal Title (Phrase as a genuine question)",
    phPropTitle: "e.g., How do IceCube physicists separate cosmic neutrino tracks from volcanic ash dust layers in Antarctic ice?",
    lblPropCat: "Scientific Field",
    lblPropPhenomenon: "1. Concrete Phenomenon or Puzzle Observed",
    phPropPhenomenon: "Describe the specific observation from a lab, deep read, or daily life that surprised you...",
    lblPropPrior: "2. Clues & Variables Already Checked",
    phPropPrior: "List what you already looked up or tested so your question starts past textbook basics...",
    lblPropStuck: "3. Exact Stuck Point (Where the Real Question Lives)",
    phPropStuck: "Where do two plausible explanations clash, or which causal link is still missing?",
    lblPropTest: "4. Simple Controlled Check or Evidence Plan",
    phPropTest: "Which single variable would you vary, and what baseline would you compare it against?",
    lblPropLimit: "5. Honest Boundaries (What This Check Cannot Prove Yet)",
    phPropLimit: "Note model simplifications or real-world complexities left outside your test...",
    btnExportMd: "Export Proposal (.md)",
    btnCopyPostcard: "Copy Anonymized Postcard",
    btnSubmitClinic: "Save to Local Clinic Pool",
    rubricSelfKicker: "4-DIMENSION NON-RANKING SELF-CHECK RUBRIC",
    coachTitle: "Real-Time Inquiry Coach",
    coachReady: "Sharp, disciplined inquiry! Clear enough to earn a thoughtful 15-minute note from a university researcher.",
    coachNeed: "Strengthen the remaining checks below to lift this from a quick search prompt into a genuine research question:",
    coachItems: ["Observation", "Prior Check", "Stuck Point", "Testable Plan", "Honest Limits"],

    schEyebrow: "SCHOLARS · VERIFICATION · UNESCO OPEN SCIENCE",
    schTitle: "Built for Youth Curiosity—Rigorous Enough for Professors & UNESCO",
    schSub: "Nobel Quest enforces zero AI-invented claims, zero child PII collection, primary-source attribution to NobelPrize.org, and open CC BY-NC-SA 4.0 educational licensing.",
    btnGoEducators: "Open Study Circles & 4×45-Min Teacher Kit →",
    clinicEyebrow: "15-MINUTE ASYNC SCHOLAR QUESTION CLINIC",
    clinicTitle: "Low-Friction Co-Creation for Busy University Professors & Laureates",
    clinicSub: "Student inquiries pass through our structured One-Page Proposal Coach and anonymization check first. Volunteer scholars need no livestreams—just 15 minutes per quarter to leave a brief written or audio spark on 2–3 standout youth questions. The 4 items below are transparently labeled Demo Seed Examples.",
    btnWriteFromClinic: "Draft My Question Postcard",
    demoSeedTag: "Demo Seed Example",
    localDraftTag: "Your Local Draft",
    clinicStatusSeed: "Status: Transparent demo seed illustrating our Observation → Prior Check → Stuck Point format (zero fabricated professor replies).",
    clinicStatusLocal: "Status: Saved locally in your browser. Export your anonymized postcard for guardian/teacher review before submitting to a quarterly cohort.",
    ledgerEyebrow: "PRIMARY-SOURCE ATTRIBUTION LEDGER",
    ledgerTitle: "Verified 2026 Nobel Fact-Check & Source Table",
    ledgerSub: "Every 2026 laureate, institutional affiliation, and official citation links directly to primary press releases on NobelPrize.org.",
    ledgerSpoilerNotice: "Anti-spoiler shield active: you still have unsolved 2026 labs. Teachers, parents, and scholars may expand the verified primary-source ledger below.",
    ledgerRevealBtn: "I am a Teacher / Scholar — Expand 2026 Attribution Ledger",
    ledgerCols: ["Date", "Field", "Laureates & Affiliations", "Official Citation", "Primary Source"],

    policySafeTitle: "Child Safeguarding & Zero-PII Architecture",
    policySafeEyebrow: "CHILD SAFEGUARDING & ZERO-PII",
    policySafeItems: [
      "Zero mandatory sign-up, zero real names, zero emails, phone numbers, or school geolocation. Anonymous IDs (NQ-XXXX) stay strictly in local browser storage.",
      "Zero public leaderboards, zero streak anxiety, zero advertisements, and zero paywalls—protecting intrinsic scientific curiosity for ages 12+.",
      "Scholar Question Clinics operate strictly asynchronously via anonymized text/audio sparks—never direct unmoderated 1-on-1 messaging with minors.",
      "Any submission to a public quarterly inquiry cohort requires an exported anonymized postcard reviewed by a guardian or supervising educator."
    ],
    policyOpenTitle: "Open Educational Resource & UNESCO IDSSD Alignment",
    policyOpenEyebrow: "OPEN LICENSE · CC BY-NC-SA 4.0",
    policyOpenItems: [
      "Original text, interactive Canvas labs, 4×45-minute lesson plans, and 12 bilingual discussion cards are shared under CC BY-NC-SA 4.0 for free school and NGO adoption.",
      "Official Nobel laureate names and citations are referenced strictly for non-profit education with direct NobelPrize.org links. Independent initiative—no official affiliation with the Nobel Foundation.",
      "Compiled as a zero-dependency single-file static bundle that runs smoothly on school Chromebooks, tablets, and low-bandwidth networks.",
      "Pedagogy aligns with the UNESCO International Decade of Sciences for Sustainable Development (IDSSD): open science literacy, evidence discipline, and interdisciplinary thinking."
    ],

    eduEyebrow: "OPEN STUDY CIRCLES · TEACHER CO-CREATION PACK",
    eduTitle: "Democratic Study Circles & 4×45-Minute Classroom Kit",
    eduSub: "Zero surveillance, zero rankings. Ready-to-run middle & high school inquiry lessons, 12 flippable bilingual discussion cards, and a 4-dimension non-ranking rubric.",
    btnPrintPack: "Print / Save Classroom Handout PDF",
    btnBackExplore: "Back to Mysteries",
    circleEyebrow: "ANONYMOUS OPEN STUDY CIRCLE (ZERO NAMES · ZERO RANKING)",
    circleTitle: "Join a Shared Circle Code to Debate Common Intuition Traps",
    circleSub: "Circle codes simply align which mysteries a study group or class is exploring together—never tracking individual identities or speeds.",
    circlePh: "e.g. LAB-2026",
    circleJoin: "Switch Circle",
    circleActiveLabel: (code) => `Active Circle: ${code} · 6 Collective Misconception Discussion Prompts`,
    lessonsEyebrow: "4 × 45-MINUTE READY-TO-TEACH LESSONS",
    lessonsTitle: "Four Inquiry Periods Built for Real Classrooms",
    cardsEyebrow: "12 FLIPPABLE DISCUSSION CARDS",
    cardsTitle: "Click Any Card to Flip Between Student Prompt & Facilitator Cue",
    cardsSub: "Spanning all six 2026 Nobel fields—open-ended questions designed to ignite lively peer debate.",
    cardFrontTag: "Discussion Prompt · Click to Flip",
    cardBackTag: "Facilitator Cue · Click to Return",
    eduRubricEyebrow: "4-DIMENSION NON-RANKING INQUIRY RUBRIC",
    eduRubricTitle: "Measure Depth of Reasoning—Never Label Students With Ranks",
    rubricCols: ["Dimension", "Starting Out", "Focused Inquiry", "Causal Reasoning", "Limits & Transfer"],

    vaultEyebrow: "DISCOVERY REWARDS · UNLOCKABLE NOBEL FIELD SKINS",
    vaultTitle: "Six Unlockable Nobel Field Skins",
    vaultSub: "All 5 core aesthetic worlds are free anytime. Solve each 2026 Boss Lab to permanently unlock its signature Field Skin—or tap '6s Preview' to try any locked skin live right now.",
    vaultEquipped: "Active",
    vaultEquip: "Equip Skin",
    vaultPreview: "6s Preview",
    vaultSolveToUnlock: "Solve Lab to Unlock",

    kbEyebrow: "60-TERM VERIFIED KNOWLEDGE BASE · NO-SPOILER COMPANION",
    kbTitle: "Youth Science Dictionary & Socratic Guide",
    kbSub: "60 plain-language science concepts for ages 12+. Instant definitions—and strict zero-spoiler clues whenever you ask about an active 2026 lab.",
    kbInputPh: "Search a term (neutrino, chirality, CRISPR) or ask for a clue...",
    kbSend: "Ask",
    kbWelcome: "Welcome! Filter any field below to browse all 60 verified science terms, or ask about a word that tripped you up. For unsolved 2026 labs, I give Socratic nudges and never spoil the answer.",
    kbPromptChips: ["neutrino", "chirality", "attosecond", "CRISPR", "give me a clue"],
    kbAnalogyPrefix: "Everyday analogy: ",
    kbRelatedPrefix: "Related terms: ",

    footStatement: "Nobel Quest · Non-Profit Youth Science Initiative · CC BY-NC-SA 4.0 · Independent from the Nobel Foundation",
    footEducators: "Open Study Circles & Teacher Kit",
    footScholars: "2026 Fact-Check & Safeguarding",
    footKB: "Open 60-Term Dictionary",

    toastSyncCopied: "Portable sync code copied! Paste it on another device to restore progress with zero login.",
    toastSyncImported: (n) => `Progress restored! Synced ${n}/6 solved mysteries.`,
    toastSyncInvalid: "Invalid sync code. Please paste the full NQ2- code.",
    toastMdExported: "Downloaded your One-Page Research Proposal (.md)!",
    toastPostcardCopied: "Anonymized question postcard copied to clipboard!",
    toastClinicSaved: "Saved to your local Clinic pool! View it in Scholars & Openness.",
    toastPropEmpty: "Please enter at least a proposal title and observed phenomenon first.",
    toastCircleJoined: (c) => `Switched to anonymous study circle "${c}"`
  }
};

// ============================================================================
// 6 INTERACTIVE 2026 BOSS MISSIONS (EXACT FOG-OF-WAR PUZZLE ENGINE)
// ============================================================================
const MISSIONS = [
  {
    id: "physics", codeZh: "档案 01", codeEn: "CASE 01",
    domain: { zh: "物理学迷雾", en: "Physics Mystery" },
    fogTitle: { zh: "南极冰下 2,450 米的幽灵信号", en: "The Ghost Signal Under Antarctic Ice" },
    fogHook: {
      zh: "每秒钟有 100 万个杂散粒子从头顶砸下来，真正的宇宙信使 10 天才闪现一次——怎么把它揪出来？",
      en: "A million noisy particles pour down from the sky every second while one deep-space messenger shows up every ten days. How do you catch it?"
    },
    brief: {
      zh: "<strong>摆在你面前的难题：</strong>来自遥远宇宙的中微子几乎不会撞到任何东西，需要 1 立方公里极纯净的南极冰才能偶尔抓到一束蓝光闪痕。但地面和浅层冰里到处都是头顶大气掉下来的缪子噪声。试试调整<strong>深度、观测方向和判定方式</strong>，把真正的宇宙信号揪出来。",
      en: "<strong>The puzzle:</strong> Deep-space neutrinos almost never hit anything—you need a cubic kilometer of crystal-clear ice just to catch a faint blue flash. Worse, noisy sky muons drown the surface a million to one. Tune <strong>depth, viewing direction, and trigger rules</strong> to catch the real cosmic track."
    },
    controls: [
      { key: "depth", label: { zh: "1. 探测器放多深", en: "1. Sensor Depth" }, options: [{ val: "shallow", zh: "冰面浅层（100 米）", en: "Near Surface (100m)" }, { val: "deep", zh: "深层古冰（2,450 米）", en: "Deep Clear Ice (2,450m)" }] },
      { key: "dir", label: { zh: "2. 望远镜朝哪边看", en: "2. Where to Look" }, options: [{ val: "up", zh: "朝上看天空", en: "Look Up at the Sky" }, { val: "earth", zh: "朝下看穿整颗地球", en: "Look Down Through Earth" }] },
      { key: "trig", label: { zh: "3. 怎么算抓到真信号", en: "3. How to Confirm a Hit" }, options: [{ val: "single", zh: "一颗光球亮了就算", en: "Any Single Sensor Flash" }, { val: "track", zh: "多颗光球连成一条直线蓝光", en: "Sensors Lighting Up in a Straight Line" }] }
    ],
    defaultCfg: { depth: "shallow", dir: "up", trig: "single" },
    solution: { depth: "deep", dir: "earth", trig: "track" },
    diagnose(cfg, lang) {
      if (cfg.depth !== "deep") return lang === "zh" ? "还没成功：浅层冰里有太多小气泡，还挡不住头顶的强光和杂散干扰。先往 2,450 米深层洁净古冰里潜！" : "Not yet! Shallow ice is full of air bubbles and surface glare. Drop the array down into ultra-clear deep ice.";
      if (cfg.dir !== "earth") return lang === "zh" ? "画面全被红线淹没了！哪怕在冰下 2,450 米，头顶落下的大气缪子还是比宇宙中微子多 100 万倍。换个逆向思路：宇宙里什么庞然大物能挡住缪子，却挡不住中微子？" : "Flooded by sky noise! Even 2,450m down, sky muons outnumber cosmic neutrinos a million to one. Think sideways: what giant shield stops muons cold while letting neutrinos sail right through?";
      if (cfg.trig !== "track") return lang === "zh" ? "就差最后一步！整颗地球已经帮你挡住了头顶的噪音，但单颗光球偶尔自己也会闪错。试试要求多颗光球按顺序连成一条直线！" : "So close! Earth just blocked the sky noise for you, but one lone sensor can still glitch. Require multiple sensors to light up in a clean straight line.";
      return null;
    },
    hint: {
      zh: "小提示：中微子几乎不撞任何物质，能直接穿过 12,742 公里厚的整颗地球；而头顶的大气缪子一撞岩石就会被彻底吸收。试试「把整颗地球当滤网」。",
      en: "Clue: Neutrinos fly straight through 12,742 km of solid Earth without blinking, while sky muons get stopped by rock. Try looking DOWN through the planet."
    },
    artifactTitle: { zh: "南极冰立方光电探测球剖面", en: "IceCube Deep-Ice Optical Sphere" },
    demoMisconception: { zh: "多数探索者第一反应都是把望远镜朝天看，没想到可以把整颗地球当成 12,742 公里厚的天然岩石滤网。", en: "Most explorers point the telescope at the sky first before realizing Earth itself acts as a 12,742 km rock shield." }
  },
  {
    id: "medicine", codeZh: "档案 02", codeEn: "CASE 02",
    domain: { zh: "医学迷雾", en: "Medicine Mystery" },
    fogTitle: { zh: "千分之一秒内，只唤醒一颗指定脑细胞", en: "Wake Up One Exact Brain Cell in 1 Millisecond" },
    fogHook: {
      zh: "大脑里有 860 亿个神经元挤在一起：用电极会电到一片，吃药又要等好几十分钟——怎么单独精准开关？",
      en: "86 billion brain cells sit elbow-to-elbow: electrodes shock the whole neighborhood and pills take minutes. How do you flip just ONE cell type on beat?"
    },
    brief: {
      zh: "<strong>摆在你面前的难题：</strong>科学家想知道大脑里哪一群神经元负责某种想法或动作，就必须做到「只开它、不碰旁边的邻居、而且开关速度达到千分之一秒」。试试选出合适的<strong>控制办法</strong>和<strong>触发方式</strong>。",
      en: "<strong>The puzzle:</strong> To prove which neurons control a movement or memory, you must switch ONE chosen cell type on and off in a millisecond—without touching its neighbors. Pick your <strong>tool</strong> and <strong>signal</strong>."
    },
    controls: [
      { key: "tool", label: { zh: "1. 用什么控制指定脑细胞", en: "1. How to Control the Cell" }, options: [{ val: "electrode", zh: "插一根极细金属电极", en: "Tiny Metal Electrode" }, { val: "drug", zh: "注射化学药物", en: "Chemical Medicine" }, { val: "chr2", zh: "装上池塘绿藻的蓝光小开关", en: "Algae Blue-Light Switch" }] },
      { key: "pulse", label: { zh: "2. 怎么给它发信号", en: "2. How to Fire the Signal" }, options: [{ val: "continuous", zh: "一直开着高强度刺激", en: "Keep It Blasting Non-Stop" }, { val: "blue470", zh: "按千分之一秒节奏闪蓝光", en: "Sharp Millisecond Blue Flashes" }] }
    ],
    defaultCfg: { tool: "electrode", pulse: "continuous" },
    solution: { tool: "chr2", pulse: "blue470" },
    diagnose(cfg, lang) {
      if (cfg.tool === "electrode") return lang === "zh" ? "误伤邻居了！电流会往四周扩散，屏幕下方显示旁边的无辜脑细胞全被一起电醒，根本分不清谁在起作用。" : "Too messy! Electric current spills sideways, shocking innocent neighboring cells all at once.";
      if (cfg.tool === "drug") return lang === "zh" ? "太慢了！药物扩散要好几分钟，而大脑神经元千分之一秒就传完一次信号，完全跟不上节奏。" : "Way too slow! Medicine takes minutes to spread while brain cells fire in a single millisecond.";
      if (cfg.pulse !== "blue470") return lang === "zh" ? "工具选对了！但一直拿强光猛照会让小开关疲劳关闭——试试按千分之一秒的节奏闪蓝光！" : "Right switch, wrong rhythm! Non-stop light wears the gate out. Try crisp millisecond blue flashes.";
      return null;
    },
    hint: {
      zh: "小提示：科学家当年只是好奇「池塘里的绿藻怎么知道朝太阳游」，结果意外发现了一种见蓝光就会瞬间开门的蛋白开关。",
      en: "Clue: A scientist spent years simply wondering how pond algae swim toward sunlight—and found a tiny gate that snaps open under blue light in one millisecond."
    },
    artifactTitle: { zh: "池塘绿藻蓝光开关结构图", en: "Pond-Algae Blue-Light Gate Diagram" },
    demoMisconception: { zh: "许多同学先试电极或药物，亲身感受到速度与精度顾此失彼，才惊叹基础好奇心跨界带来的灵感。", en: "Many test electrodes or medicine first, feeling the speed-vs-precision trap before appreciating cross-field algae biology." }
  },
  {
    id: "chemistry", codeZh: "档案 03", codeEn: "CASE 03",
    domain: { zh: "化学迷雾", en: "Chemistry Mystery" },
    fogTitle: { zh: "只多出 0.1% 的微小优势，怎么滚雪球变成 99%", en: "How a 0.1% Head Start Snowballs to 99% Purity" },
    fogHook: {
      zh: "橘子皮和松针的香味分子原子完全相同，只是左右镜像。普通烧瓶里天生五五开，微小失衡怎么越滚越大？",
      en: "Orange peel and pine needles share identical atoms—just mirror-image twins. Ordinary flasks always split 50/50. How can a tiny 0.1% edge take over?"
    },
    brief: {
      zh: "<strong>摆在你面前的难题：</strong>生命里的分子几乎清一色只用「左手」，现代制药也必须精准挑出单一镜像分子。如果一开始左手只比右手多出微不足道的 0.1%，选什么办法才能让它自己滚雪球放大到 99% 以上？",
      en: "<strong>The puzzle:</strong> Living cells build almost everything out of one mirror-image handedness. Starting with just a microscopic 0.1% head start, test how to make handedness snowball past 99%."
    },
    controls: [
      { key: "mech", label: { zh: "1. 挑选反应帮手（催化剂）", en: "1. Choose the Helper Strategy" }, options: [{ val: "achiral", zh: "普通对称帮手", en: "Plain Symmetric Helper" }, { val: "linear", zh: "按比例一对一复制", en: "Straight 1-to-1 Copying" }, { val: "autocat", zh: "让产物自己当帮手，左右混搭就卡死", en: "Let Products Copy Themselves Like a Snowball" }] },
      { key: "cycles", label: { zh: "2. 反应循环几轮", en: "2. How Many Rounds" }, options: [{ val: "1", zh: "只跑 1 轮", en: "Just 1 Round" }, { val: "5", zh: "连续级联跑 5 轮", en: "Chain 5 Rounds Together" }] }
    ],
    defaultCfg: { mech: "achiral", cycles: "1" },
    solution: { mech: "autocat", cycles: "5" },
    diagnose(cfg, lang) {
      if (cfg.mech === "achiral") return lang === "zh" ? "原地踏步！普通帮手对左手右手一视同仁，结果永远卡在 50 比 50。" : "Stuck at 50/50! A symmetric helper treats left and right identically, wiping out the tiny edge.";
      if (cfg.mech === "linear") return lang === "zh" ? "还是放不大！过去教科书默认「帮手有多纯，产物最多就多纯」——0.1% 按比例传下去依然不到 0.2%，根本滚不起雪球。" : "Still flat! Classic straight-line copying caps your purity right near the starting 0.1%—no snowball effect.";
      if (cfg.cycles !== "5") return lang === "zh" ? "机制找对了！产物已经开始自己复制自己、把 0.1% 放大到了 4.8%——现在多连跑几轮，看曲线直接冲上 99%！" : "You found the secret! One round already jumped 0.1% to 4.8%—now chain 5 rounds together and watch it soar!";
      return null;
    },
    hint: {
      zh: "小提示：如果新造出来的「左手分子」能直接变成下一轮的帮手，而且一左一右碰到一起就会互相卡死，连跑 5 轮会发生什么？",
      en: "Clue: What happens if the new left-handed product recruits more left-handed copies in the next round while mismatched pairs cancel out?"
    },
    artifactTitle: { zh: "1995 年自催化雪崩曲线手稿", en: "1995 Snowball Amplification Curve" },
    demoMisconception: { zh: "很多人习惯用直线比例思考，以为催化剂纯度就是产物上限，直到看见非线性放大曲线跃升。", en: "Linear intuition predicts catalyst purity caps product purity—until watching autocatalytic feedback take off." }
  },
  {
    id: "literature", codeZh: "档案 04", codeEn: "CASE 04",
    domain: { zh: "文学迷雾", en: "Literature Mystery" },
    fogTitle: { zh: "两千六百年前的残诗，空白处该怎么写", en: "A 2,600-Year Poem Is Torn—What Belongs in the Gaps?" },
    fogHook: {
      zh: "一张古希腊纸莎草诗稿残缺了一半：让 AI 丝滑补全，还是让缺失本身替时间说话？",
      en: "An ancient Greek poem survived only in torn papyrus scraps. Should AI smoothly fill the missing lines, or should the empty space speak for itself?"
    },
    brief: {
      zh: "<strong>摆在你面前的难题：</strong>古希腊女诗人萨福的纸莎草诗稿经过两千多年只剩残片。AI 一秒就能帮你补成顺口的现代文，枯燥注释又能把每个词考证得明明白白——但哪种做法，才真的能把两千年前的心跳带到今天？",
      en: "<strong>The puzzle:</strong> Sappho's ancient papyrus poems reached us full of holes. AI can patch every gap into smooth modern prose, while textbooks freeze it in dry notes. Which choice brings ancient emotion back to life?"
    },
    controls: [
      { key: "method", label: { zh: "1. 纸莎草缺字的地方怎么处理", en: "1. What to Do With Missing Words" }, options: [{ val: "ai_fill", zh: "让 AI 自动补全成流畅通顺的白话", en: "Let AI Smoothly Fill Every Gap" }, { val: "footnote", zh: "只写枯燥的字词考证注释", en: "Turn It Into Dry Textbook Notes" }, { val: "brackets", zh: "老实留出方括号 [   ]，让沉默呼吸", en: "Keep Honest Brackets [   ] for Silence" }] },
      { key: "form", label: { zh: "2. 怎么用现代方式写出来", en: "2. How to Shape the Form" }, options: [{ val: "rigid", zh: "按老规矩写成标准论文", en: "Keep It a Strict Academic Essay" }, { val: "hybrid", zh: "打破文体边界，把诗、随笔和机智对话融在一起", en: "Mix Poetry, Essay, and Sharp Modern Dialogue" }] }
    ],
    defaultCfg: { method: "ai_fill", form: "rigid" },
    solution: { method: "brackets", form: "hybrid" },
    diagnose(cfg, lang) {
      if (cfg.method === "ai_fill") return lang === "zh" ? "味道全没了！AI 补得越顺口，岁月留下的裂痕和悬念就越被抹平，读起来像千篇一律的模板作文。" : "The magic vanished! Smooth AI filler erases two thousand years of fragility and turns rare poetry into generic prose.";
      if (cfg.method === "footnote") return lang === "zh" ? "太冰冷了！字词考证虽准，却把活生生的情感锁进了玻璃柜里，读不出呼吸感。" : "Too cold! Technically right, yet the living human voice is locked behind glass.";
      if (cfg.form !== "hybrid") return lang === "zh" ? "已经很动人了！方括号 [   ] 让纸页上的沉默活了起来——再试着打破死板的文体条框，让古人和现代人直接对话！" : "Almost there! Those honest brackets let silence breathe—now break free of stiff essay rules so past and present spark together.";
      return null;
    },
    hint: {
      zh: "小提示：在 AI 恨不得把所有空白都填满的年代，恰恰是「留出方括号里的沉默」再打破诗歌和随笔的围墙，才创造出了全新的文学力量。",
      en: "Clue: In an era where AI rushes to fill every silence, keeping honest empty brackets [   ] and blending poetry with playful modern form makes ancient lines electric."
    },
    artifactTitle: { zh: "萨福残片方括号排版页", en: "Sappho Bracketed Papyrus Page" },
    demoMisconception: { zh: "超过一半的读者第一反应想帮古人补全缺字，对比体验后才真切感到「留白本身就是声音」。", en: "Over half want to patch the missing lines first—until experiencing how empty brackets invite imagination." }
  },
  {
    id: "peace", codeZh: "档案 05", codeEn: "CASE 05",
    domain: { zh: "和平迷雾", en: "Peace Mystery" },
    fogTitle: { zh: "怎么把「没人管的罪行」写进全人类法律", en: "Turning Ignored Crimes Into Global Law" },
    fogHook: {
      zh: "旧条文里存在盲区，受害者又不敢站出来作证——怎么让正义不只停在口号上？",
      en: "Old treaties had blind spots and witnesses were terrified to speak up. How do you build lasting justice instead of empty speeches?"
    },
    brief: {
      zh: "<strong>摆在你面前的难题：</strong>面对战乱中长期被忽视的暴行，光喊口号很快会被遗忘，不讲证据直接判又会被推翻。组合你的<strong>正义路径</strong>和<strong>证人保护方式</strong>，试试铸成全人类往后必须遵守的国际法判例。",
      en: "<strong>The puzzle:</strong> Angry speeches fade fast, while rushed rulings without proof collapse on appeal. Combine your <strong>justice path</strong> and <strong>witness safety</strong> to set a lasting legal precedent."
    },
    controls: [
      { key: "path", label: { zh: "1. 用什么办法推动改变", en: "1. How to Drive Accountability" }, options: [{ val: "statement", zh: "只发声明谴责，呼吁大家注意", en: "Publish Angry Statements Only" }, { val: "shortcut", zh: "跳过核查证据，先快速下判决", en: "Rush a Verdict Without Solid Proof" }, { val: "precedent", zh: "在独立国际法庭靠铁证确立新判例", en: "Build a Bulletproof Court Precedent" }] },
      { key: "witness", label: { zh: "2. 怎样对待敢开口的证人", en: "2. How to Treat Brave Witnesses" }, options: [{ val: "open", zh: "要求证人无保护公开露面", en: "Public Testimony With No Protection" }, { val: "protect", zh: "严密保护证人安全 + 仔细核对证据链", en: "Protect Witnesses + Verify Every Fact" }] }
    ],
    defaultCfg: { path: "statement", witness: "open" },
    solution: { path: "precedent", witness: "protect" },
    diagnose(cfg, lang) {
      if (cfg.path === "statement") return lang === "zh" ? "力度不够！没有写进法律的正式判例，口头谴责过几天就会被新热点盖过去。" : "Too weak! Without binding court law, angry statements vanish from the news in a week.";
      if (cfg.path === "shortcut") return lang === "zh" ? "判决被推翻了！如果为了图快跳过严谨取证，上诉法庭会直接判它无效，反而伤了法治的公信力。" : "Overturned on appeal! Cutting corners on evidence destroys trust in the court itself.";
      if (cfg.witness !== "protect") return lang === "zh" ? "卡在最关键的一步！如果没有严密的证人安全保护，受伤最深的人根本不敢走上法庭开口。" : "Blocked at the key step! Without real safety protection, survivors cannot risk testifying.";
      return null;
    },
    hint: {
      zh: "小提示：真正经得起历史考验的正义，既要保护脆弱的证人敢于说出真相，也要用无懈可击的证据在法庭上立下新判例。",
      en: "Clue: Durable justice protects brave witnesses first and pairs their voices with bulletproof evidence in court."
    },
    artifactTitle: { zh: "国际刑事法庭里程碑判例摘录", en: "International Tribunal Precedent Record" },
    demoMisconception: { zh: "讨论中常有人低估「证人安全与严谨证据链」对判例生命力的决定作用，这是极佳的法治思辨切入口。", en: "Discussions often underestimate how witness safety and airtight proof make international rulings endure." }
  },
  {
    id: "economics", codeZh: "档案 06", codeEn: "CASE 06",
    domain: { zh: "经济学迷雾", en: "Economics Mystery" },
    fogTitle: { zh: "物价突然乱跳时，为什么「把规则说清楚」最管用", en: "When Prices Spike, Why Clear Rules Beat Surprise Shocks" },
    fogHook: {
      zh: "如果千千万万家庭都猜明天东西还要涨价，大家一起抢购反而把物价推得更高——怎么把曲线拉回平稳？",
      en: "When millions of families fear prices will jump tomorrow, panic buying pushes prices even higher. How do you steady the whole economy?"
    },
    brief: {
      zh: "<strong>摆在你面前的难题：</strong>一场能源涨价冲击打乱了物价。老办法把普通人当成只会听指挥的齿轮，忘了大家会看新闻、会猜明天、会提前做打算。试试调整<strong>应对办法</strong>和<strong>沟通方式</strong>，看看怎样稳住大家对明天的信心。",
      en: "<strong>The puzzle:</strong> An energy shock jolts prices. Old textbooks treated people like mindless gears, forgetting that families act on their future expectations. Test your <strong>policy plan</strong> and <strong>communication</strong> to steady the curve."
    },
    controls: [
      { key: "rule", label: { zh: "1. 采取什么稳物价办法", en: "1. How to Steady Prices" }, options: [{ val: "passive", zh: "完全不管，等市场自己好", en: "Do Nothing and Wait" }, { val: "erratic", zh: "毫无征兆地突然猛加利息", en: "Sudden Surprise Rate Hikes" }, { val: "micro_rule", zh: "尊重普通家庭预期的稳定规则", en: "Follow a Steady, Trustworthy Rule" }] },
      { key: "comm", label: { zh: "2. 要不要提前告诉大家规则", en: "2. Should You Explain the Plan?" }, options: [{ val: "secret", zh: "保密操作，让市场自己猜", en: "Keep It Secret" }, { val: "anchor", zh: "公开讲清楚规则，稳住大家对明天的预期", en: "Explain Clearly to Calm Expectations" }] }
    ],
    defaultCfg: { rule: "passive", comm: "secret" },
    solution: { rule: "micro_rule", comm: "anchor" },
    diagnose(cfg, lang) {
      if (cfg.rule === "passive") return lang === "zh" ? "物价失控了！大家都担心下个月更贵，纷纷提前囤货，曲线一路往上冲！" : "Runaway prices! Fearing higher costs next month, everyone hoards today and sends the curve soaring.";
      if (cfg.rule === "erratic") return lang === "zh" ? "来回剧烈震荡！毫无规律的突袭加息砸伤了工厂和工作机会，而且大家摸不透下次怎么变，心里还是发慌。" : "Wild roller coaster! Surprise hikes hurt jobs while keeping families nervous and guessing.";
      if (cfg.comm !== "anchor") return lang === "zh" ? "差一点就稳住了！你的规则本身很合理，但如果不公开说清楚，大家心里依然没底。试试把规则透明讲出来！" : "Almost calm! Your rule is sound, but keeping it secret leaves people guessing. Share the plan clearly!";
      return null;
    },
    hint: {
      zh: "小提示：普通人今天花多少钱，不只看口袋里有多少钱，更看对明天的信任。「靠谱的规则 + 提前公开说明」能用最小代价稳住人心。",
      en: "Clue: People spend based on trust in tomorrow, not just cash today. Pair a steady rule with clear, honest communication."
    },
    artifactTitle: { zh: "预期锚定稳定曲线图", en: "Expectations Stability Diagram" },
    demoMisconception: { zh: "许多同学先选「突然猛加利息」，看见曲线剧烈震荡后才明白：在真实社会里，「可信预期」本身就是稳定器。", en: "Many pick surprise rate hikes first until seeing expectation swings destabilize the entire curve." }
  }
];

const DEMO_CLINIC_SEEDS = [
  {
    id: "seed-1", cat: "physics", author: "NQ-ICE-2091", isSeed: true,
    titleZh: "南极古冰里的远古火山灰尘埃层，怎么避免让中微子方向算偏？",
    titleEn: "How do IceCube teams keep ancient volcanic dust layers in Antarctic ice from throwing off neutrino directions?",
    obsZh: "在冰立方实验台里，深层古冰比浅层气泡冰透明得多；但查资料时我发现 2,000 米左右其实有一层古火山灰冰层。",
    obsEn: "Deep clear ice avoids surface bubbles, yet reading further I learned there is an ancient volcanic dust band around 2,000 m deep.",
    stuckZh: "如果蓝光光子撞到灰尘散射拐了弯，算法怎么分清这颗光子是直线飞来的，还是散射绕路后才撞上光电球的？",
    stuckEn: "When Cherenkov photons scatter off dust particles, how does reconstruction separate direct photons from delayed scattered hits?"
  },
  {
    id: "seed-2", cat: "medicine", author: "NQ-OPT-4418", isSeed: true,
    titleZh: "给大脑深处装上蓝光开关时，怎么减少光纤对旁边健康脑组织的伤害？",
    titleEn: "When delivering blue light deep into a brain, how do researchers minimize tissue damage from optical fibers?",
    obsZh: "光遗传学用 470 nm 蓝光精准控制单类神经元，但在生活里蓝光穿透皮肤的能力很弱，红光才更容易穿透手指。",
    obsEn: "Optogenetics famously uses 470 nm blue light, yet red wavelengths penetrate tissue far deeper than blue light does.",
    stuckZh: "科学家能不能改造出「吃红光或红外光」的绿藻通道蛋白，让人将来不用插很深的光纤也能做研究？",
    stuckEn: "Can channelrhodopsins be tuned to respond to red or near-infrared light so deep circuits can be studied less invasively?"
  },
  {
    id: "seed-3", cat: "literature", author: "NQ-SAP-7730", isSeed: true,
    titleZh: "如果一首古诗被虫蛀掉了关键动词，保留方括号会不会让不同读者读出完全相反的情感？",
    titleEn: "When wormholes erase a poem's main verb, do empty brackets risk making two readers imagine opposite meanings?",
    obsZh: "对比 AI 补全和安妮·卡森的 [   ] 留白排版，留白确实更有呼吸感，但我也在想读者会不会过度脑补。",
    obsEn: "Keeping empty [   ] brackets feels far more alive than smooth AI filler, yet I wonder if readers project modern feelings onto ancient lines.",
    stuckZh: "翻译家怎么在「对古人诚实」和「把空白交给当代读者想象」之间拿捏分寸？",
    stuckEn: "How does a translator balance historical fidelity to an ancient poet against leaving creative room for modern readers?"
  },
  {
    id: "seed-4", cat: "economics", author: "NQ-MAC-5104", isSeed: true,
    titleZh: "当手机短视频几分钟就能放大「要涨价」的传言，央行清晰的规则沟通还跑得过情绪传播吗？",
    titleEn: "When short-video feeds spread inflation rumors in minutes, can transparent central bank rules still anchor household expectations?",
    obsZh: "实验台里「公开稳定规则」能把物价曲线拉平，前提是家庭真的看到、听懂并且相信这条规则。",
    obsEn: "In the lab, clear rules calm the curve—assuming households actually notice, understand, and trust the announcement.",
    stuckZh: "在信息碎片化的今天，经济学家怎么衡量普通家庭到底是在看官方规则，还是被社交媒体情绪带着走？",
    stuckEn: "In a fragmented media landscape, how do economists measure whether households anchor on official policy rules or viral rumor cycles?"
  }
];

// ============================================================================
// LOOKUP MAPS & AGENT INIT
// ============================================================================
const NOBEL_2026_BY_CAT = Object.fromEntries(NOBEL_2026.map(item => [item.category, item]));
const DEEP_READS_BY_ID = Object.fromEntries(DEEP_READS_12.map(item => [item.id, item]));
const KB_BY_ID = Object.fromEntries(KB_DATA.map(item => [item.id, item]));
const kbAgent = new NobelQuestAgent(KB_DATA, ATLAS_60);

// ============================================================================
// PERSISTENT STATE + BACKWARD-COMPATIBLE MIGRATION
// ============================================================================
function randomPassId() {
  const prefixes = ["ICE", "OPT", "CHI", "SAP", "LAW", "MAC"];
  return `NQ-${prefixes[Math.floor(Math.random() * prefixes.length)]}-${1000 + Math.floor(Math.random() * 9000)}`;
}

function loadState() {
  const base = {
    lang: DEFAULT_LANG === "en" ? "en" : "zh",
    world: "airy",
    weather: "calm",
    view: "explore",
    activeMission: "physics",
    passId: randomPassId(),
    solved: [],
    sparksDone: {},
    circleCode: "LAB-2026",
    localInquiries: [],
    ledgerUnlockedManual: DEFAULT_LANG === "en"
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("nobel_quest_v23_state") || localStorage.getItem("nobel_quest_v22_state");
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === "object") {
        const merged = { ...base, ...p };
        // Respect URL entry language (/en/ vs /zh/) on first arrival if user opened explicit lang path
        merged.lang = DEFAULT_LANG === "en" ? "en" : (p.lang === "en" ? "en" : "zh");
        if (!getWorldMeta(merged.world)) merged.world = "airy";
        if (!WEATHER_MODES.some(w => w.id === merged.weather)) merged.weather = "calm";
        if (!Array.isArray(merged.solved)) merged.solved = [];
        if (!merged.sparksDone || typeof merged.sparksDone !== "object") merged.sparksDone = {};
        if (!Array.isArray(merged.localInquiries)) merged.localInquiries = [];
        if (DEFAULT_LANG === "en") merged.ledgerUnlockedManual = true;
        return merged;
      }
    }
  } catch (e) {}
  return base;
}

function loadProposal() {
  const empty = { title: "", cat: "physics", phenomenon: "", prior: "", stuck: "", test: "", limit: "" };
  try {
    const raw = localStorage.getItem(PROPOSAL_KEY);
    if (raw) return { ...empty, ...JSON.parse(raw) };
  } catch (e) {}
  return empty;
}

const state = loadState();
const proposal = loadProposal();

const runtime = {
  labCfgs: Object.fromEntries(MISSIONS.map(m => [m.id, { ...m.defaultCfg }])),
  hintStep: Object.fromEntries(MISSIONS.map(m => [m.id, 0])),
  sparkTab: "timeless",
  atlasDepth: "all",
  atlasCat: "all",
  atlasQuery: "",
  kbCat: "all",
  kbMessages: [],
  drawerOpen: false,
  previewTimer: null,
  previewTick: null,
  previewReturnWorld: null,
  previewSkinName: "",
  previewRemain: 0,
  canvasTick: 0
};

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}
function saveProposal() {
  try { localStorage.setItem(PROPOSAL_KEY, JSON.stringify(proposal)); } catch (e) {}
}

function t() { return I18N[state.lang] || I18N.zh; }
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

// ============================================================================
// INLINE CLICKABLE SCIENTIFIC TERM AUTO-LINKER (LINKS INTO 60-TERM KB)
// ============================================================================
const INLINE_TERMS_ZH = [
  ["中微子", "neutrino"], ["切伦科夫", "cherenkov_light"], ["缪子", "atmospheric_muon"],
  ["光遗传学", "optogenetics"], ["离子通道", "ion_channel"], ["神经元", "neuron"],
  ["手性", "chirality"], ["自催化", "autocatalysis"], ["非线性效应", "nonlinear_effect"],
  ["纸莎草", "papyrus"], ["判例", "legal_precedent"], ["引力波", "gravitational_wave"],
  ["阿秒", "attosecond"], ["CRISPR", "crispr"]
];
const INLINE_TERMS_EN = [
  ["neutrinos", "neutrino"], ["neutrino", "neutrino"], ["Cherenkov", "cherenkov_light"],
  ["muons", "atmospheric_muon"], ["optogenetics", "optogenetics"], ["channelrhodopsin", "channelrhodopsin"],
  ["chirality", "chirality"], ["autocatalysis", "autocatalysis"], ["papyrus", "papyrus"],
  ["precedent", "legal_precedent"], ["expectations", "expectations_anchor"], ["attosecond", "attosecond"],
  ["CRISPR", "crispr"]
];

function linkScienceTerms(htmlOrText, isRawHtml = false) {
  let out = isRawHtml ? String(htmlOrText || "") : esc(htmlOrText || "");
  const pairs = state.lang === "zh" ? INLINE_TERMS_ZH : INLINE_TERMS_EN;
  const used = new Set();
  for (const [word, id] of pairs) {
    if (used.has(id) || !KB_BY_ID[id]) continue;
    const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(?![^<]*>)(${escapedWord})`, state.lang === "zh" ? "" : "i");
    if (re.test(out)) {
      used.add(id);
      out = out.replace(re, `<button type="button" class="term-link" data-kb-term="${id}">$1</button>`);
    }
  }
  return out;
}

// ============================================================================
// WORLD, LAYOUT & WEATHER ENGINE
// ============================================================================
function applyWorldAndWeather() {
  const meta = getWorldMeta(state.world);
  document.body.dataset.world = meta.id;
  document.body.dataset.layout = meta.layout;
  document.body.dataset.weather = state.weather;
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = t().pageTitle;
  renderAtmosphereControls();
}

function setWorld(worldId, isPreview = false) {
  if (!isPreview) clearPreview(false);
  state.world = worldId;
  if (!isPreview) saveState();
  applyWorldAndWeather();
  renderAllHeroes();
  drawActiveBossCanvas();
}

function setWeather(weatherId) {
  state.weather = weatherId;
  saveState();
  applyWorldAndWeather();
}

function startSkinPreview(skin) {
  clearPreview(false);
  runtime.previewReturnWorld = state.world;
  runtime.previewSkinName = state.lang === "zh" ? skin.zh : skin.en;
  runtime.previewRemain = 6;
  setWorld(skin.id, true);
  closeVaultModal();
  updatePreviewBanner();
  runtime.previewTick = setInterval(() => {
    runtime.previewRemain -= 1;
    if (runtime.previewRemain <= 0) {
      clearPreview(true);
    } else {
      updatePreviewBanner();
    }
  }, 1000);
}

function updatePreviewBanner() {
  const banner = document.getElementById("previewBanner");
  const txt = document.getElementById("previewBannerText");
  const btn = document.getElementById("btnExitPreview");
  if (!banner) return;
  if (runtime.previewReturnWorld) {
    txt.textContent = t().previewBanner(runtime.previewSkinName, runtime.previewRemain);
    btn.textContent = t().exitPreview;
    banner.classList.add("show");
  } else {
    banner.classList.remove("show");
  }
}

function clearPreview(restore = true) {
  clearInterval(runtime.previewTick);
  runtime.previewTick = null;
  const prev = runtime.previewReturnWorld;
  runtime.previewReturnWorld = null;
  updatePreviewBanner();
  if (restore && prev) {
    state.world = prev;
    applyWorldAndWeather();
    renderAllHeroes();
    drawActiveBossCanvas();
  }
}

function renderAtmosphereControls() {
  const L = state.lang;
  const wp = document.getElementById("worldPills");
  const wx = document.getElementById("weatherPills");
  const vb = document.getElementById("lblVaultBtn");

  wp.innerHTML = STARTER_WORLDS.map(w => {
    const active = state.world === w.id;
    return `<button type="button" class="pole-btn ${active ? "active" : ""}" data-set-world="${w.id}" title="${esc(L === "zh" ? w.moodZh : w.moodEn)}">
      <span class="pole-dot" style="background:${w.dot}"></span>
      <span>${esc(L === "zh" ? w.zh : w.en)}</span>
    </button>`;
  }).join("");

  wx.innerHTML = WEATHER_MODES.map(w => {
    const active = state.weather === w.id;
    return `<button type="button" class="wx-btn ${active ? "active" : ""}" data-set-weather="${w.id}">${esc(L === "zh" ? w.zh : w.en)}</button>`;
  }).join("");

  const activeField = FIELD_SKINS.find(f => f.id === state.world);
  if (activeField) {
    vb.textContent = `${L === "zh" ? activeField.zh : activeField.en} · ${state.solved.length}/6`;
  } else {
    vb.textContent = t().vaultBtn(state.solved.length);
  }
}

// ============================================================================
// VIEW NAVIGATION (STRICTLY 3 DEMOCRATIC TABS + SECONDARY EDUCATOR VIEW)
// ============================================================================
function switchView(viewName, scrollTop = true) {
  const valid = ["explore", "passport", "scholars", "educators"];
  state.view = valid.includes(viewName) ? viewName : "explore";
  document.querySelectorAll(".page-view").forEach(el => {
    el.classList.toggle("active", el.id === `view-${state.view}`);
  });
  document.querySelectorAll(".nav-tab").forEach(btn => {
    const isCurrent = btn.dataset.view === state.view || (state.view === "educators" && btn.dataset.view === "scholars");
    btn.classList.toggle("active", isCurrent);
  });
  if (state.view === "passport") renderPassportView();
  if (state.view === "scholars") renderScholarsView();
  if (state.view === "educators") renderEducatorsView();
  if (scrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================================================================
// FIVE DISTINCT HERO ARCHITECTURES (100% SYNCED WITH ACTIVE MISSION)
// ============================================================================
function getActiveMission() {
  return MISSIONS.find(m => m.id === state.activeMission) || MISSIONS[0];
}

function selectMission(missionId, scrollToLab = false) {
  if (!MISSIONS.some(m => m.id === missionId)) return;
  state.activeMission = missionId;
  renderAllHeroes();
  renderBossLab();
  if (scrollToLab) {
    if (state.view !== "explore") switchView("explore", false);
    const sec = document.getElementById("secLab");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderAllHeroes() {
  const L = state.lang;
  const copy = t();
  const active = getActiveMission();
  const isSolved = state.solved.includes(active.id);
  const badgeText = (id) => state.solved.includes(id) ? copy.statusSolved : copy.statusSealed;

  // --- 1. AIRY DAYLIGHT HERO ---
  document.getElementById("airyEyebrow").textContent = copy.airyEyebrow;
  document.getElementById("airyH1").innerHTML = copy.airyH1;
  document.getElementById("airySub").textContent = copy.airySub;
  document.getElementById("airyCta").textContent = copy.airyCta;
  document.getElementById("airyAltCta").textContent = copy.airyAltCta;
  document.getElementById("airyPreview").innerHTML = `
    <div class="airy-preview-meta">
      <span>${esc(L === "zh" ? active.codeZh : active.codeEn)} · ${esc(active.domain[L])}</span>
      <span class="tile-badge ${isSolved ? "solved" : ""}" style="--c:var(--d${CAT_LABELS[active.id].varIdx})">${esc(badgeText(active.id))}</span>
    </div>
    <div class="airy-preview-title">${esc(active.fogTitle[L])}</div>
    <div class="airy-preview-hook">${esc(active.fogHook[L])}</div>
  `;
  document.getElementById("airyGrid").innerHTML = MISSIONS.map((m, idx) => {
    const solved = state.solved.includes(m.id);
    return `<button type="button" class="airy-tile ${m.id === active.id ? "active" : ""}" style="--c:var(--d${idx})" data-pick-mission="${m.id}">
      <div class="airy-tile-head">
        <div class="airy-icon-box">${ENGRAVINGS[m.id]}</div>
        <span class="tile-badge ${solved ? "solved" : ""}">${esc(badgeText(m.id))}</span>
      </div>
      <div style="font-family:var(--label-font);font-size:10.5px;color:var(--ink-dim);letter-spacing:0.08em;">${esc(m.domain[L])}</div>
      <div class="airy-tile-title">${esc(m.fogTitle[L])}</div>
      <div class="airy-tile-hook">${esc(m.fogHook[L])}</div>
    </button>`;
  }).join("");

  // --- 2. BOTANICAL CELADON HERO ---
  document.getElementById("botEyebrow").textContent = copy.botEyebrow;
  document.getElementById("botH1").textContent = copy.botH1;
  document.getElementById("botSub").textContent = copy.botSub;
  document.getElementById("botStones").innerHTML = MISSIONS.map((m, idx) => {
    const solved = state.solved.includes(m.id);
    return `<button type="button" class="bot-stone ${m.id === active.id ? "active" : ""}" style="--c:var(--d${idx})" data-pick-mission="${m.id}">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="bot-stone-code">${ROMAN_NUMS[idx]}</span>
        <span class="tile-badge ${solved ? "solved" : ""}">${esc(badgeText(m.id))}</span>
      </div>
      <div class="bot-stone-art">${ENGRAVINGS[m.id]}</div>
      <div class="bot-stone-sub">${esc(m.domain[L])}</div>
      <div class="bot-stone-title">${esc(m.fogTitle[L])}</div>
    </button>`;
  }).join("");
  document.getElementById("botWhisper").innerHTML = `
    <div>
      <div class="bot-whisper-meta">${esc(L === "zh" ? active.codeZh : active.codeEn)} · ${esc(active.domain[L])}</div>
      <div class="bot-whisper-title">${esc(active.fogTitle[L])}</div>
      <div class="bot-whisper-hook">${esc(active.fogHook[L])}</div>
    </div>
    <button type="button" class="btn-primary js-enter-lab">${esc(copy.botCta)}</button>
  `;

  // --- 3. NOCTURNE ACADEMIA HERO ---
  document.getElementById("acadEyebrow").textContent = copy.acadEyebrow;
  document.getElementById("acadH1").textContent = copy.acadH1;
  document.getElementById("acadSub").textContent = copy.acadSub;
  document.getElementById("acadIndex").innerHTML = MISSIONS.map((m, idx) => `
    <button type="button" class="acad-row ${m.id === active.id ? "active" : ""}" data-pick-mission="${m.id}">
      <span class="acad-roman">${ROMAN_NUMS[idx]}</span>
      <span class="acad-domain">${esc(CAT_LABELS[m.id][L])}</span>
      <span class="acad-short">${esc(m.fogTitle[L])}</span>
      <span class="acad-status">${esc(badgeText(m.id))}</span>
    </button>
  `).join("");
  document.getElementById("acadFolio").innerHTML = `
    <div class="acad-folio-head">
      <span>FOLIO ${ROMAN_NUMS[CAT_ORDER.indexOf(active.id)]} · ${esc(active.domain[L])}</span>
      <span>${esc(badgeText(active.id))}</span>
    </div>
    <div class="acad-folio-art">${ENGRAVINGS[active.id]}</div>
    <div class="acad-folio-body">
      <div class="acad-folio-title">${esc(active.fogTitle[L])}</div>
      <div class="acad-folio-hook">${esc(active.fogHook[L])}</div>
    </div>
    <div class="acad-folio-foot">
      <span style="font-family:var(--font-acad-display);font-style:italic;font-size:12.5px;color:var(--ink-dim);">${esc(L === "zh" ? active.codeZh : active.codeEn)} · 2026</span>
      <button type="button" class="btn-primary js-enter-lab">${esc(copy.acadCta)}</button>
    </div>
  `;

  // --- 4. COSMIC HORIZON HERO (OPEN FLOATING ASTROLABE SVG) ---
  document.getElementById("cosEyebrow").textContent = copy.cosEyebrow;
  document.getElementById("cosH1").innerHTML = copy.cosH1;
  document.getElementById("cosSub").textContent = copy.cosSub;
  document.getElementById("cosCta").textContent = copy.cosCta;
  document.getElementById("cosAltCta").textContent = copy.cosAltCta;
  document.getElementById("cosReadout").innerHTML = `
    <div class="cos-readout-meta">
      <span>${esc(L === "zh" ? active.codeZh : active.codeEn)} · ${esc(active.domain[L])}</span>
      <span>${esc(badgeText(active.id))}</span>
    </div>
    <div class="cos-readout-title">${esc(active.fogTitle[L])}</div>
    <div class="cos-readout-hook">${esc(active.fogHook[L])}</div>
  `;
  renderCosmicAstrolabe(active);

  // --- 5. STUDIO RISO HERO ---
  document.getElementById("risoBadge").textContent = copy.risoBadge;
  document.getElementById("risoH1").innerHTML = copy.risoH1;
  document.getElementById("risoSub").textContent = copy.risoSub;
  document.getElementById("risoPoster").innerHTML = `
    <div class="riso-plate-box">
      <div class="riso-art-layer">
        <div class="riso-art-ghost">${ENGRAVINGS[active.id]}</div>
        <div class="riso-art-main">${ENGRAVINGS[active.id]}</div>
      </div>
    </div>
    <div class="riso-poster-body">
      <div class="riso-poster-meta">${esc(L === "zh" ? active.codeZh : active.codeEn)} · ${esc(active.domain[L])} · ${esc(badgeText(active.id))}</div>
      <div class="riso-poster-title">${esc(active.fogTitle[L])}</div>
      <div class="riso-poster-hook">${esc(active.fogHook[L])}</div>
      <div style="margin-top:6px;">
        <button type="button" class="btn-primary js-enter-lab">${esc(copy.risoCta)}</button>
      </div>
    </div>
  `;
  document.getElementById("risoGrid").innerHTML = MISSIONS.map((m, idx) => `
    <button type="button" class="riso-card ${m.id === active.id ? "active" : ""}" style="--c:var(--d${idx})" data-pick-mission="${m.id}">
      <div class="riso-card-head">
        <span>${esc(L === "zh" ? m.codeZh : m.codeEn)}</span>
        <span>${esc(badgeText(m.id))}</span>
      </div>
      <div class="riso-card-domain">${esc(m.domain[L])}</div>
      <div class="riso-card-title">${esc(m.fogTitle[L])}</div>
    </button>
  `).join("");
}

function renderCosmicAstrolabe(active) {
  const svg = document.getElementById("cosAstroSvg");
  if (!svg) return;
  const L = state.lang;
  const cx = 280, cy = 270, R = 192;
  const activeIdx = CAT_ORDER.indexOf(active.id);
  const aAng = (-90 + activeIdx * 60) * Math.PI / 180;
  const rx = cx + Math.cos(aAng) * R;
  const ry = cy + Math.sin(aAng) * R;

  // Degree tick marks
  let ticks = "";
  for (let d = 0; d < 360; d += 10) {
    const rad = d * Math.PI / 180;
    const len = d % 30 === 0 ? 10 : 5;
    const x1 = cx + Math.cos(rad) * (R + 24), y1 = cy + Math.sin(rad) * (R + 24);
    const x2 = cx + Math.cos(rad) * (R + 24 - len), y2 = cy + Math.sin(rad) * (R + 24 - len);
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--accent)" stroke-opacity="${d % 30 === 0 ? "0.42" : "0.18"}" stroke-width="1"/>`;
  }

  const nodes = MISSIONS.map((m, idx) => {
    const ang = (-90 + idx * 60) * Math.PI / 180;
    const nx = cx + Math.cos(ang) * R;
    const ny = cy + Math.sin(ang) * R;
    const lx = cx + Math.cos(ang) * (R + 52);
    const ly = cy + Math.sin(ang) * (R + 44);
    const solved = state.solved.includes(m.id);
    const isAct = m.id === active.id;
    const anchor = Math.abs(Math.cos(ang)) < 0.2 ? "middle" : (Math.cos(ang) > 0 ? "start" : "end");
    const labelName = L === "zh" ? CAT_LABELS[m.id].shortZh : CAT_LABELS[m.id].shortEn;
    return `
      <g class="star-node" data-pick-mission="${m.id}">
        <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="var(--d${idx})" stroke-opacity="${isAct ? "0.42" : "0.12"}" stroke-dasharray="3 5"/>
        <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${isAct ? 22 : 16}" fill="transparent"/>
        <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${isAct ? 10 : 6.5}" fill="var(--d${idx})" fill-opacity="${isAct ? "0.24" : "0.14"}" stroke="var(--d${idx})" stroke-width="${isAct ? 1.8 : 1.1}"/>
        <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${solved ? 4.2 : 3}" fill="${solved ? "#ffffff" : `var(--d${idx})`}"/>
        <text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="${anchor}" class="star-label-zh">${esc(labelName)}</text>
        <text x="${lx.toFixed(1)}" y="${(ly + 12).toFixed(1)}" text-anchor="${anchor}" class="star-label-code">${esc(solved ? "SOLVED" : `0${idx + 1}`)}</text>
      </g>
    `;
  }).join("");

  // Extract inner elements of active engraving to place at astrolabe center
  const innerArt = ENGRAVINGS[active.id]
    .replace(/^<svg[^>]*>/, "")
    .replace(/<\/svg>$/, "");

  svg.innerHTML = `
    <g class="spin-cw">
      <circle cx="${cx}" cy="${cy}" r="${R + 24}" fill="none" stroke="var(--accent)" stroke-opacity="0.22" stroke-width="1"/>
      ${ticks}
    </g>
    <g class="spin-ccw">
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--accent-2)" stroke-opacity="0.28" stroke-dasharray="4 6" stroke-width="1"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${R - 22}" ry="${R * 0.42}" fill="none" stroke="var(--accent)" stroke-opacity="0.16" stroke-width="1"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${R * 0.42}" ry="${R - 22}" fill="none" stroke="var(--accent-2)" stroke-opacity="0.14" stroke-width="1"/>
    </g>
    <circle cx="${cx}" cy="${cy}" r="88" fill="var(--bg-elev)" fill-opacity="0.72" stroke="var(--border-card)" stroke-width="1"/>
    <g transform="translate(${cx - 56}, ${cy - 56}) scale(0.933)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="color:var(--d${activeIdx})">${innerArt}</g>
    ${nodes}
    <g id="cosReticle" style="transform:translate(${rx.toFixed(1)}px, ${ry.toFixed(1)}px)">
      <circle cx="0" cy="0" r="18" fill="none" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="4 3"/>
      <line x1="-24" y1="0" x2="-15" y2="0" stroke="var(--accent)" stroke-width="1.2"/>
      <line x1="15" y1="0" x2="24" y2="0" stroke="var(--accent)" stroke-width="1.2"/>
      <line x1="0" y1="-24" x2="0" y2="-15" stroke="var(--accent)" stroke-width="1.2"/>
      <line x1="0" y1="15" x2="0" y2="24" stroke="var(--accent)" stroke-width="1.2"/>
    </g>
  `;
}

// ============================================================================
// INTERACTIVE 2026 BOSS LAB WORKBENCH & FULL POST-VICTORY DOSSIER
// ============================================================================
function drawActiveBossCanvas() {
  const canvas = document.getElementById("bossCanvas");
  if (!canvas || state.view !== "explore") return;
  const m = getActiveMission();
  drawBossLabCanvas(canvas, m, runtime.labCfgs[m.id], state.lang, state.world, runtime.canvasTick);
}

window.__tickLabCanvas = function () {
  runtime.canvasTick += 0.85;
  drawActiveBossCanvas();
};

function renderBossLab() {
  const L = state.lang;
  const copy = t();
  const m = getActiveMission();
  const cfg = runtime.labCfgs[m.id];
  const solved = state.solved.includes(m.id);

  document.getElementById("labEyebrow").textContent = copy.labEyebrow;
  document.getElementById("labSecTitle").textContent = copy.labSecTitle;
  document.getElementById("labSecSub").textContent = copy.labSecSub;
  document.getElementById("labSolvedCount").textContent = `${state.solved.length} / 6`;

  document.getElementById("labTabs").innerHTML = MISSIONS.map(ms => {
    const isAct = ms.id === m.id;
    const isSolv = state.solved.includes(ms.id);
    return `<button type="button" class="lab-tab ${isAct ? "active" : ""}" data-lab-tab="${ms.id}">
      ${isSolv ? `<span class="solved-dot"></span>` : ""}
      <span>${esc(CAT_LABELS[ms.id][L])}</span>
    </button>`;
  }).join("");

  document.getElementById("labActiveCode").textContent = `${L === "zh" ? m.codeZh : m.codeEn} · ${m.domain[L]}`;
  const statusEl = document.getElementById("labActiveStatus");
  statusEl.textContent = solved ? copy.statusSolved : copy.statusSealed;
  statusEl.className = `tile-badge ${solved ? "solved" : ""}`;
  statusEl.style.setProperty("--c", `var(--d${CAT_LABELS[m.id].varIdx})`);

  document.getElementById("labActiveTitle").textContent = m.fogTitle[L];
  document.getElementById("labBrief").innerHTML = linkScienceTerms(m.brief[L], true);

  document.getElementById("labControlsHost").innerHTML = m.controls.map(ctrl => `
    <div class="ctrl-group">
      <span class="ctrl-label">${esc(ctrl.label[L])}</span>
      <div class="ctrl-opts">
        ${ctrl.options.map(opt => `
          <button type="button" class="ctrl-btn ${cfg[ctrl.key] === opt.val ? "active" : ""}" data-ctrl-key="${ctrl.key}" data-ctrl-val="${opt.val}">
            ${esc(opt[L])}
          </button>
        `).join("")}
      </div>
    </div>
  `).join("");

  document.getElementById("btnRunLab").textContent = copy.labRun;
  document.getElementById("btnHintLab").textContent = copy.labHint;
  document.getElementById("btnResetLab").textContent = copy.labReset;

  const fb = document.getElementById("labFeedback");
  if (solved) {
    fb.className = "lab-feedback success";
    fb.textContent = copy.labSolvedBanner;
  } else {
    fb.className = "lab-feedback";
    fb.textContent = copy.labIdleMsg;
  }

  drawActiveBossCanvas();
  renderBossRevealPanel(m, solved);
}

function renderBossRevealPanel(m, solved) {
  const panel = document.getElementById("labRevealPanel");
  if (!solved) {
    panel.classList.remove("open");
    panel.innerHTML = "";
    return;
  }
  const L = state.lang;
  const copy = t();
  const dossier = NOBEL_2026_BY_CAT[m.id];
  const skin = FIELD_SKINS.find(f => f.mission === m.id);
  const laureateNames = dossier.laureates.map(l => L === "zh" ? `${l.name_zh}（${l.name}）` : l.name).join(" · ");
  const affiliations = dossier.laureates.map(l => L === "zh" ? l.affiliation_zh : l.affiliation).join(" / ");
  const skinName = L === "zh" ? skin.zh : skin.en;

  panel.classList.add("open");
  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:18px;flex-wrap:wrap;">
      <div>
        <span class="eyebrow">${esc(L === "zh" ? `2026 诺贝尔${dossier.cat_label.zh}奖 · 官方核验档案` : `2026 NOBEL PRIZE IN ${dossier.cat_label.en.toUpperCase()} · VERIFIED DOSSIER`)}</span>
        <h3 style="font-family:var(--display-font);font-size:26px;line-height:1.25;margin-top:6px;">${esc(laureateNames)}</h3>
        <p style="font-size:13px;color:var(--ink-dim);margin-top:4px;">${esc(affiliations)} · ${esc(dossier.announcement_date)}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn-primary" data-equip-field="${skin.id}">${esc(copy.labEquipSkin(skinName))}</button>
        <button type="button" class="btn-ghost" data-seed-proposal-cat="${m.id}" data-seed-proposal-q="${esc(dossier.open_question[L])}">${esc(copy.labDraftProposal)}</button>
      </div>
    </div>

    <div class="lab-feedback success" style="font-size:14px;">
      <strong>${esc(L === "zh" ? "官方授奖词：" : "Official Citation: ")}</strong>${esc(dossier.citation[L])}
    </div>

    <div class="reveal-steps">
      ${dossier.steps.map(st => `
        <article class="step-card">
          <span class="eyebrow">${esc(st.kicker[L])}</span>
          <h4>${esc(st.heading[L])}</h4>
          <p>${linkScienceTerms(st.body[L], false)}</p>
        </article>
      `).join("")}
    </div>

    <div>
      <span class="eyebrow">${esc(copy.labRelayTitle)}</span>
      <div class="relay-strip" style="margin-top:12px;">
        ${dossier.relay.map(r => `
          <div class="relay-node">
            <div class="relay-year">${esc(r.year)}</div>
            <div class="relay-who">${esc(r.who[L])}</div>
            <div class="relay-what">${esc(r.what[L])}</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="two-col" style="gap:16px;">
      <div class="step-card">
        <span class="eyebrow">${esc(copy.labLimitsTitle)}</span>
        <p style="margin-top:8px;">${esc(dossier.limits[L])}</p>
      </div>
      <div class="step-card">
        <span class="eyebrow">${esc(copy.labOpenQTitle)}</span>
        <p style="margin-top:8px;color:var(--ink);font-weight:500;">${esc(dossier.open_question[L])}</p>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:12px;border-top:1px solid var(--border-hair);font-size:12.5px;">
      <span style="color:var(--ink-dim);">${esc(L === "zh" ? `档案藏品已入库：${m.artifactTitle.zh}` : `Archive Relic Collected: ${m.artifactTitle.en}`)}</span>
      <div style="display:flex;gap:14px;flex-wrap:wrap;">
        <a href="${esc(dossier.source_url)}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;text-decoration:none;">${esc(copy.labOfficialPress)} ↗</a>
        <a href="${esc(dossier.popular_url)}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;text-decoration:none;">${esc(copy.labOfficialPop)} ↗</a>
      </div>
    </div>
  `;
}

function handleRunLab() {
  const m = getActiveMission();
  const cfg = runtime.labCfgs[m.id];
  const fb = document.getElementById("labFeedback");
  const err = m.diagnose(cfg, state.lang);
  if (err) {
    fb.className = "lab-feedback error";
    fb.textContent = err;
    drawActiveBossCanvas();
    return;
  }
  const newlySolved = !state.solved.includes(m.id);
  if (newlySolved) {
    state.solved.push(m.id);
    saveState();
  }
  renderAtmosphereControls();
  renderAllHeroes();
  renderBossLab();
  renderSparksSection();
  renderAtlasSection();
  if (newlySolved) {
    const skin = FIELD_SKINS.find(f => f.mission === m.id);
    showToast(t().labSkinUnlockedNote(state.lang === "zh" ? skin.zh : skin.en));
  }
  const rp = document.getElementById("labRevealPanel");
  if (rp) setTimeout(() => rp.scrollIntoView({ behavior: "smooth", block: "nearest" }), 120);
}

// ============================================================================
// 30-SECOND CURIOSITY SPARKS (TIMELESS ZERO-SPOILER + UNLOCKABLE 2026 BONUS)
// ============================================================================
function renderSparksSection() {
  const L = state.lang;
  const copy = t();
  document.getElementById("sparksEyebrow").textContent = copy.sparksEyebrow;
  document.getElementById("sparksTitle").textContent = copy.sparksTitle;
  document.getElementById("sparksSub").textContent = copy.sparksSub;

  document.getElementById("sparksModeRow").innerHTML = `
    <button type="button" class="filter-chip ${runtime.sparkTab === "timeless" ? "active" : ""}" data-spark-tab="timeless">${esc(copy.sparkModeTimeless)}</button>
    <button type="button" class="filter-chip ${runtime.sparkTab === "2026" ? "active" : ""}" data-spark-tab="2026">${esc(copy.sparkMode2026(state.solved.length))}</button>
  `;

  const grid = document.getElementById("sparksGrid");
  if (runtime.sparkTab === "timeless") {
    grid.innerHTML = SPARKS_TIMELESS.map(sp => renderSparkCard(sp, false)).join("");
  } else {
    grid.innerHTML = SPARKS_TEACHERS.sparks.map(sp => {
      const unlocked = state.solved.includes(sp.cat);
      if (!unlocked) {
        return `<article class="spark-card" style="justify-content:space-between;">
          <div>
            <span class="eyebrow">${esc(L === "zh" ? sp.cat_zh : sp.cat_en)} · 2026</span>
            <h4 class="spark-q" style="margin-top:8px;">${esc(copy.sparkLockedTitle)}</h4>
            <p style="font-size:13px;color:var(--ink-soft);margin-top:8px;">${esc(copy.sparkLockedDesc)}</p>
          </div>
          <div>
            <button type="button" class="btn-ghost" data-jump-mission="${sp.cat}" style="font-size:12px;">${esc(copy.sparkGoLab)}</button>
          </div>
        </article>`;
      }
      return renderSparkCard(sp, true);
    }).join("");
  }
}

function renderSparkCard(sp, is2026) {
  const L = state.lang;
  const copy = t();
  const pickedIdx = state.sparksDone[sp.id];
  const answered = pickedIdx !== undefined;
  const correctIdx = sp.options.findIndex(o => o.correct);
  const deepItem = sp.atlas_id ? DEEP_READS_BY_ID[sp.atlas_id] : null;

  return `<article class="spark-card">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span class="eyebrow">${esc(L === "zh" ? sp.cat_zh : sp.cat_en)}</span>
      <span class="tile-badge">${is2026 ? "2026" : esc(sp.atlas_id ? sp.atlas_id.split("-")[1] : "")}</span>
    </div>
    <h4 class="spark-q">${esc(L === "zh" ? sp.q_zh : sp.q_en)}</h4>
    <div class="spark-opts">
      ${sp.options.map((o, idx) => {
        let cls = "";
        if (answered) {
          if (o.correct) cls = "correct";
          else if (idx === pickedIdx) cls = "wrong";
        }
        return `<button type="button" class="spark-opt ${cls}" data-spark-id="${sp.id}" data-spark-opt="${idx}">${esc(o[L])}</button>`;
      }).join("")}
    </div>
    <div class="spark-exp ${answered ? "show" : ""}">
      <strong style="color:var(--ink);">${esc(pickedIdx === correctIdx ? copy.sparkCorrect : copy.sparkWrong)}</strong>
      ${esc(L === "zh" ? sp.explain_zh : sp.explain_en)}
      ${deepItem ? `<div style="margin-top:8px;"><button type="button" class="foot-link-btn" data-open-deep="${deepItem.id}">${esc(copy.sparkOpenDeep)} →</button></div>` : ""}
    </div>
  </article>`;
}

// ============================================================================
// 60-QUESTION DECADE ATLAS (2017–2026) & 12 FLAGSHIP DEEP-READ MODAL
// ============================================================================
function renderAtlasSection() {
  const L = state.lang;
  const copy = t();
  document.getElementById("atlasEyebrow").textContent = copy.atlasEyebrow;
  document.getElementById("atlasTitle").textContent = copy.atlasTitle;
  document.getElementById("atlasSub").textContent = copy.atlasSub;

  const depths = [
    ["all", copy.filterAll],
    ["lab", copy.filterLab],
    ["deep", copy.filterDeep],
    ["short", copy.filterShort]
  ];
  const cats = [["all", copy.catAll], ...CAT_ORDER.map(c => [c, CAT_LABELS[c][L]])];

  document.getElementById("atlasFilters").innerHTML = `
    ${depths.map(([k, lbl]) => `<button type="button" class="filter-chip ${runtime.atlasDepth === k ? "active" : ""}" data-atlas-depth="${k}">${esc(lbl)}</button>`).join("")}
    <span style="width:1px;height:18px;background:var(--border-hair);margin:0 4px;"></span>
    ${cats.map(([k, lbl]) => `<button type="button" class="filter-chip ${runtime.atlasCat === k ? "active" : ""}" data-atlas-cat="${k}">${esc(lbl)}</button>`).join("")}
    <input type="search" class="atlas-search" id="atlasSearchInput" value="${esc(runtime.atlasQuery)}" placeholder="${esc(copy.searchPlaceholder)}" />
  `;

  const q = runtime.atlasQuery.trim().toLowerCase();
  const filtered = ATLAS_60.filter(item => {
    if (runtime.atlasDepth !== "all" && item.depth !== runtime.atlasDepth) return false;
    if (runtime.atlasCat !== "all" && item.cat !== runtime.atlasCat) return false;
    if (q) {
      const sealed = item.year === 2026 && !state.solved.includes(item.cat);
      const hay = [
        String(item.year), CAT_LABELS[item.cat].zh, CAT_LABELS[item.cat].en,
        item.zh, item.en,
        sealed ? "" : item.hook_zh,
        sealed ? "" : item.hook_en,
        sealed ? "" : item.laureates
      ].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const grid = document.getElementById("atlasGrid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="surface-card" style="grid-column:1/-1;text-align:center;color:var(--ink-soft);">${esc(copy.atlasEmpty)}</div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const is2026 = item.year === 2026;
    const sealed = is2026 && !state.solved.includes(item.cat);
    const isDeep = item.depth === "deep" && DEEP_READS_BY_ID[item.id];
    const pillLbl = is2026 ? copy.depthLab : (isDeep ? copy.depthDeep : copy.depthShort);
    const clickAttr = is2026
      ? `data-jump-mission="${item.cat}"`
      : (isDeep ? `data-open-deep="${item.id}"` : "");

    return `<article class="atlas-item ${clickAttr ? "clickable" : ""}" ${clickAttr}>
      <div class="atlas-item-meta">
        <span>${item.year} · ${esc(CAT_LABELS[item.cat][L])}</span>
        <span class="depth-pill">${esc(pillLbl)}</span>
      </div>
      <h4>${esc(L === "zh" ? item.zh : item.en)}</h4>
      ${sealed
        ? `<p style="color:var(--accent);font-weight:500;">${esc(copy.atlasSealedNote)}</p>`
        : `<p>${esc(L === "zh" ? item.hook_zh : item.hook_en)}</p>
           <div style="margin-top:auto;padding-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;color:var(--ink-dim);">
             <span>${esc(item.laureates)}</span>
             ${isDeep ? `<span style="color:var(--accent);font-weight:600;white-space:nowrap;">${esc(copy.atlasReadDeep)}</span>` : ""}
           </div>`
      }
    </article>`;
  }).join("");
}

function openDeepReadModal(id) {
  const item = DEEP_READS_BY_ID[id];
  if (!item) return;
  const L = state.lang;
  const copy = t();
  const body = document.getElementById("deepModalBody");
  const laureateStr = L === "zh" ? `${item.laureates_zh}（${item.laureates}）` : item.laureates;
  const relatedChips = (item.related_kb || []).filter(k => KB_BY_ID[k]).map(k => {
    const term = KB_BY_ID[k];
    return `<button type="button" class="kb-chip" data-kb-term="${k}">${esc(L === "zh" ? term.term_zh : term.term_en)}</button>`;
  }).join("");

  body.innerHTML = `
    <div class="modal-head">
      <div>
        <span class="eyebrow">${item.year} · ${esc(CAT_LABELS[item.cat][L])} · ${esc(copy.depthDeep)}</span>
        <h3 id="deepModalTitle" style="font-family:var(--display-font);font-size:24px;line-height:1.28;margin-top:6px;">${esc(L === "zh" ? item.title_zh : item.title_en)}</h3>
        <p style="font-size:13px;color:var(--ink-dim);margin-top:4px;">${esc(laureateStr)}</p>
      </div>
      <button type="button" class="modal-close" id="btnCloseDeep" aria-label="Close">×</button>
    </div>

    <div class="reveal-steps" style="grid-template-columns:1fr;">
      <div class="step-card">
        <span class="eyebrow">${esc(copy.deepPuzzle)}</span>
        <p style="margin-top:6px;">${linkScienceTerms(L === "zh" ? item.puzzle_zh : item.puzzle_en, false)}</p>
      </div>
      <div class="step-card">
        <span class="eyebrow">${esc(copy.deepBottleneck)}</span>
        <p style="margin-top:6px;">${linkScienceTerms(L === "zh" ? item.bottleneck_zh : item.bottleneck_en, false)}</p>
      </div>
      <div class="step-card">
        <span class="eyebrow">${esc(copy.deepBreakthrough)}</span>
        <p style="margin-top:6px;">${linkScienceTerms(L === "zh" ? item.breakthrough_zh : item.breakthrough_en, false)}</p>
      </div>
    </div>

    <div>
      <span class="eyebrow">${esc(copy.deepRelay)}</span>
      <div class="relay-strip" style="grid-template-columns:repeat(3,1fr);margin-top:10px;">
        ${item.relay.map(r => `
          <div class="relay-node">
            <div class="relay-year">${esc(r.year)}</div>
            <div class="relay-what" style="margin-top:4px;">${esc(L === "zh" ? r.zh : r.en)}</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="two-col" style="gap:14px;">
      <div class="step-card">
        <span class="eyebrow">${esc(copy.deepLimits)}</span>
        <p style="margin-top:6px;">${esc(L === "zh" ? item.limits_zh : item.limits_en)}</p>
      </div>
      <div class="step-card">
        <span class="eyebrow">${esc(copy.deepOpenQ)}</span>
        <p style="margin-top:6px;color:var(--ink);font-weight:500;">${esc(L === "zh" ? item.open_question_zh : item.open_question_en)}</p>
      </div>
    </div>

    ${relatedChips ? `
      <div>
        <span class="eyebrow">${esc(copy.deepRelatedKB)}</span>
        <div class="kb-chip-row">${relatedChips}</div>
      </div>
    ` : ""}

    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--border-hair);">
      <button type="button" class="btn-primary" data-seed-proposal-cat="${item.cat}" data-seed-proposal-q="${esc(L === "zh" ? item.open_question_zh : item.open_question_en)}">${esc(copy.deepToProposal)}</button>
      <a href="${esc(item.source_url)}" target="_blank" rel="noopener" style="color:var(--accent);font-size:13px;font-weight:600;text-decoration:none;">${esc(copy.deepSource)} ↗</a>
    </div>
  `;

  document.getElementById("deepModal").classList.add("open");
}

function closeDeepReadModal() {
  document.getElementById("deepModal").classList.remove("open");
}

// ============================================================================
// VIEW 2: EXPLORER PASSPORT & ONE-PAGE PROPOSAL WORKBENCH
// ============================================================================
function encodeSyncCode() {
  const payload = { id: state.passId, s: state.solved, w: state.world, sp: Object.keys(state.sparksDone).length };
  const json = JSON.stringify(payload);
  const b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `NQ2-${b64}`;
}

function decodeSyncCode(code) {
  const clean = String(code || "").trim();
  if (!clean.startsWith("NQ2-")) return null;
  let b64 = clean.slice(4).replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4) b64 += "=";
  const json = decodeURIComponent(escape(atob(b64)));
  const obj = JSON.parse(json);
  if (!obj || typeof obj.id !== "string" || !Array.isArray(obj.s)) return null;
  return obj;
}

function renderPassportView() {
  const L = state.lang;
  const copy = t();

  document.getElementById("passEyebrow").textContent = copy.passEyebrow;
  document.getElementById("passTitle").textContent = copy.passTitle;
  document.getElementById("passSub").textContent = copy.passSub;
  document.getElementById("passIdKicker").textContent = copy.passIdKicker;
  document.getElementById("passIdDisplay").textContent = state.passId;
  document.getElementById("btnCopySync").textContent = copy.passCopySync;
  document.getElementById("passPrivacyNote").textContent = copy.passPrivacyNote;
  document.getElementById("lblSyncImport").textContent = copy.lblSyncImport;
  document.getElementById("syncCodeInput").placeholder = copy.syncPlaceholder;
  document.getElementById("btnImportSync").textContent = copy.btnImportSync;

  document.getElementById("passStats").innerHTML = `
    <div class="stat-box"><div class="stat-val">${state.solved.length}/6</div><div class="stat-lbl">${esc(copy.passStatSolved)}</div></div>
    <div class="stat-box"><div class="stat-val">${state.solved.length}/6</div><div class="stat-lbl">${esc(copy.passStatSkins)}</div></div>
    <div class="stat-box"><div class="stat-val">${Object.keys(state.sparksDone).length}</div><div class="stat-lbl">${esc(copy.passStatSparks)}</div></div>
  `;

  document.getElementById("relicKicker").textContent = copy.relicKicker;
  document.getElementById("relicTitle").textContent = copy.relicTitle;
  document.getElementById("btnPassOpenVault").textContent = copy.btnPassOpenVault;
  document.getElementById("relicGrid").innerHTML = MISSIONS.map((m, idx) => {
    const unlocked = state.solved.includes(m.id);
    const skin = FIELD_SKINS.find(f => f.mission === m.id);
    return `<div class="relic-card ${unlocked ? "" : "locked"}">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="relic-art" style="color:var(--d${idx})">${ENGRAVINGS[m.id]}</div>
        <span class="tile-badge ${unlocked ? "solved" : ""}" style="--c:var(--d${idx})">${esc(unlocked ? copy.statusSolved : copy.statusSealed)}</span>
      </div>
      <div style="font-size:13.5px;font-weight:600;margin-top:4px;">${esc(unlocked ? m.artifactTitle[L] : `${CAT_LABELS[m.id][L]} · ${copy.statusSealed}`)}</div>
      <div style="font-size:12px;color:var(--ink-soft);">
        ${unlocked
          ? `<button type="button" class="foot-link-btn" data-equip-field="${skin.id}">${esc(copy.labEquipSkin(L === "zh" ? skin.zh : skin.en))}</button>`
          : esc(copy.relicLocked)}
      </div>
    </div>`;
  }).join("");

  // Proposal Workbench
  document.getElementById("propEyebrow").textContent = copy.propEyebrow;
  document.getElementById("propTitle").textContent = copy.propTitle;
  document.getElementById("propSub").textContent = copy.propSub;
  document.getElementById("lblPropTitle").textContent = copy.lblPropTitle;
  document.getElementById("propFieldTitle").placeholder = copy.phPropTitle;
  document.getElementById("propFieldTitle").value = proposal.title;

  document.getElementById("lblPropCat").textContent = copy.lblPropCat;
  document.getElementById("propFieldCat").innerHTML = CAT_ORDER.map(c =>
    `<option value="${c}" ${proposal.cat === c ? "selected" : ""}>${esc(CAT_LABELS[c][L])}</option>`
  ).join("");

  document.getElementById("lblPropPhenomenon").textContent = copy.lblPropPhenomenon;
  document.getElementById("propFieldPhenomenon").placeholder = copy.phPropPhenomenon;
  document.getElementById("propFieldPhenomenon").value = proposal.phenomenon;

  document.getElementById("lblPropPrior").textContent = copy.lblPropPrior;
  document.getElementById("propFieldPrior").placeholder = copy.phPropPrior;
  document.getElementById("propFieldPrior").value = proposal.prior;

  document.getElementById("lblPropStuck").textContent = copy.lblPropStuck;
  document.getElementById("propFieldStuck").placeholder = copy.phPropStuck;
  document.getElementById("propFieldStuck").value = proposal.stuck;

  document.getElementById("lblPropTest").textContent = copy.lblPropTest;
  document.getElementById("propFieldTest").placeholder = copy.phPropTest;
  document.getElementById("propFieldTest").value = proposal.test;

  document.getElementById("lblPropLimit").textContent = copy.lblPropLimit;
  document.getElementById("propFieldLimit").placeholder = copy.phPropLimit;
  document.getElementById("propFieldLimit").value = proposal.limit;

  document.getElementById("btnExportMd").textContent = copy.btnExportMd;
  document.getElementById("btnCopyPostcard").textContent = copy.btnCopyPostcard;
  document.getElementById("btnSubmitClinic").textContent = copy.btnSubmitClinic;
  document.getElementById("rubricSelfKicker").textContent = copy.rubricSelfKicker;

  document.getElementById("passRubricGrid").innerHTML = SPARKS_TEACHERS.teacher_pack.rubric.map(r => `
    <div class="rubric-box">
      <strong>${esc(L === "zh" ? r.dim_zh : r.dim_en)}</strong>
      <span>${esc(L === "zh" ? r.l4 : r.l4_en)}</span>
    </div>
  `).join("");

  updateProposalCoach();
}

function updateProposalCoach() {
  const copy = t();
  const checks = [
    proposal.phenomenon.trim().length >= 12,
    proposal.prior.trim().length >= 12,
    proposal.stuck.trim().length >= 12,
    proposal.test.trim().length >= 12,
    proposal.limit.trim().length >= 8
  ];
  const score = checks.filter(Boolean).length;
  const host = document.getElementById("coachMeter");
  if (!host) return;
  host.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;font-weight:600;color:var(--ink);">
      <span>${esc(copy.coachTitle)}</span>
      <span style="color:var(--accent);">${score} / 5</span>
    </div>
    <div style="margin-top:4px;">${esc(score >= 4 ? copy.coachReady : copy.coachNeed)}</div>
    <div class="coach-checks">
      ${copy.coachItems.map((lbl, i) => `<span class="coach-pill ${checks[i] ? "ok" : ""}">${checks[i] ? "✓ " : ""}${esc(lbl)}</span>`).join("")}
    </div>
  `;
}

function buildProposalMarkdown() {
  const L = state.lang;
  const catName = CAT_LABELS[proposal.cat][L];
  if (L === "zh") {
    return [
      `# 一页纸少年研究提案：${proposal.title || "未命名探索"}`,
      `- 匿名探索编号：${state.passId}`,
      `- 探索领域：${catName}`,
      `- 生成平台：诺贝尔探索 (Nobel Quest · CC BY-NC-SA 4.0)`,
      ``,
      `## 1. 观察到的具体现象`,
      proposal.phenomenon || "（待补充）",
      ``,
      `## 2. 已查阅线索与试过的变量`,
      proposal.prior || "（待补充）",
      ``,
      `## 3. 真正卡住的地方（核心真问题）`,
      proposal.stuck || "（待补充）",
      ``,
      `## 4. 我的小型对照检验设想`,
      proposal.test || "（待补充）",
      ``,
      `## 5. 诚实的结论边界`,
      proposal.limit || "（待补充）"
    ].join("\n");
  }
  return [
    `# One-Page Youth Research Proposal: ${proposal.title || "Untitled Inquiry"}`,
    `- Anonymous Explorer ID: ${state.passId}`,
    `- Field: ${catName}`,
    `- Created on: Nobel Quest (CC BY-NC-SA 4.0)`,
    ``,
    `## 1. Concrete Phenomenon Observed`,
    proposal.phenomenon || "(To be completed)",
    ``,
    `## 2. Prior Clues & Variables Checked`,
    proposal.prior || "(To be completed)",
    ``,
    `## 3. Exact Stuck Point (Core Question)`,
    proposal.stuck || "(To be completed)",
    ``,
    `## 4. Simple Controlled Check or Evidence Plan`,
    proposal.test || "(To be completed)",
    ``,
    `## 5. Honest Boundaries & Limits`,
    proposal.limit || "(To be completed)"
  ].join("\n");
}

// ============================================================================
// VIEW 3: SCHOLARS, VERIFIED 2026 FACT-CHECK LEDGER & UNESCO CREDIBILITY
// ============================================================================
function renderScholarsView() {
  const L = state.lang;
  const copy = t();

  document.getElementById("schEyebrow").textContent = copy.schEyebrow;
  document.getElementById("schTitle").textContent = copy.schTitle;
  document.getElementById("schSub").textContent = copy.schSub;
  document.getElementById("btnGoEducatorsFromScholars").textContent = copy.btnGoEducators;

  document.getElementById("clinicEyebrow").textContent = copy.clinicEyebrow;
  document.getElementById("clinicTitle").textContent = copy.clinicTitle;
  document.getElementById("clinicSub").textContent = copy.clinicSub;
  document.getElementById("btnWriteFromClinic").textContent = copy.btnWriteFromClinic;

  const allInquiries = [...state.localInquiries, ...DEMO_CLINIC_SEEDS];
  document.getElementById("clinicGrid").innerHTML = allInquiries.map(item => `
    <article class="clinic-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="eyebrow">${esc(CAT_LABELS[item.cat][L])} · ${esc(item.author)}</span>
        <span class="demo-badge">${esc(item.isSeed ? copy.demoSeedTag : copy.localDraftTag)}</span>
      </div>
      <h4 style="font-family:var(--display-font);font-size:16.5px;line-height:1.4;">${esc(item.isSeed ? (L === "zh" ? item.titleZh : item.titleEn) : item.title)}</h4>
      <p style="font-size:13px;color:var(--ink-soft);"><strong>${esc(L === "zh" ? "观察：" : "Observation: ")}</strong>${esc(item.isSeed ? (L === "zh" ? item.obsZh : item.obsEn) : item.phenomenon)}</p>
      <p style="font-size:13px;color:var(--ink);"><strong>${esc(L === "zh" ? "卡点：" : "Stuck Point: ")}</strong>${esc(item.isSeed ? (L === "zh" ? item.stuckZh : item.stuckEn) : item.stuck)}</p>
      <div style="margin-top:auto;padding-top:8px;border-top:1px solid var(--border-hair);font-size:11.5px;color:var(--ink-dim);">
        ${esc(item.isSeed ? copy.clinicStatusSeed : copy.clinicStatusLocal)}
      </div>
    </article>
  `).join("");

  // Verified 2026 Fact-Check Ledger
  document.getElementById("ledgerEyebrow").textContent = copy.ledgerEyebrow;
  document.getElementById("ledgerTitle").textContent = copy.ledgerTitle;
  document.getElementById("ledgerSub").textContent = copy.ledgerSub;

  const showFullLedger = state.ledgerUnlockedManual || state.solved.length === 6;
  const table = document.getElementById("ledgerTable");
  if (!showFullLedger) {
    table.innerHTML = `<tbody><tr><td style="padding:20px 8px;">
      <p style="font-size:13.5px;color:var(--ink-soft);margin-bottom:12px;">${esc(copy.ledgerSpoilerNotice)}</p>
      <button type="button" class="btn-primary" id="btnRevealLedger">${esc(copy.ledgerRevealBtn)}</button>
    </td></tr></tbody>`;
  } else {
    table.innerHTML = `
      <thead>
        <tr>${copy.ledgerCols.map(c => `<th>${esc(c)}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${NOBEL_2026.map(d => {
          const names = d.laureates.map(l => L === "zh" ? `${l.name_zh}（${l.affiliation_zh}）` : `${l.name} (${l.affiliation})`).join("; ");
          return `<tr>
            <td style="white-space:nowrap;font-family:var(--label-font);font-size:12px;">${esc(d.announcement_date)}</td>
            <td style="white-space:nowrap;font-weight:600;">${esc(d.cat_label[L])}</td>
            <td>${esc(names)}</td>
            <td style="color:var(--ink-soft);">${esc(d.citation[L])}</td>
            <td style="white-space:nowrap;">
              <a href="${esc(d.source_url)}" target="_blank" rel="noopener">NobelPrize.org ↗</a>
            </td>
          </tr>`;
        }).join("")}
      </tbody>
    `;
  }

  document.getElementById("policyGrid").innerHTML = `
    <article class="surface-card">
      <span class="eyebrow">${esc(copy.policySafeEyebrow)}</span>
      <h3 style="font-family:var(--display-font);font-size:20px;margin-top:6px;">${esc(copy.policySafeTitle)}</h3>
      <ul class="policy-list">${copy.policySafeItems.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    </article>
    <article class="surface-card">
      <span class="eyebrow">${esc(copy.policyOpenEyebrow)}</span>
      <h3 style="font-family:var(--display-font);font-size:20px;margin-top:6px;">${esc(copy.policyOpenTitle)}</h3>
      <ul class="policy-list">${copy.policyOpenItems.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    </article>
  `;
}

// ============================================================================
// VIEW 4: OPEN STUDY CIRCLES & 4x45-MIN TEACHER CO-CREATION KIT
// ============================================================================
function renderEducatorsView() {
  const L = state.lang;
  const copy = t();

  document.getElementById("eduEyebrow").textContent = copy.eduEyebrow;
  document.getElementById("eduTitle").textContent = copy.eduTitle;
  document.getElementById("eduSub").textContent = copy.eduSub;
  document.getElementById("btnPrintTeacherPack").textContent = copy.btnPrintPack;
  document.getElementById("btnBackToExplore").textContent = copy.btnBackExplore;

  document.getElementById("circleEyebrow").textContent = copy.circleEyebrow;
  document.getElementById("circleTitle").textContent = copy.circleTitle;
  document.getElementById("circleSub").textContent = copy.circleSub;
  document.getElementById("circleCodeInput").placeholder = copy.circlePh;
  document.getElementById("circleCodeInput").value = state.circleCode;
  document.getElementById("btnJoinCircle").textContent = copy.circleJoin;

  document.getElementById("circlePromptsGrid").innerHTML = `
    <div style="grid-column:1/-1;font-family:var(--label-font);font-size:12px;color:var(--accent);font-weight:600;">${esc(copy.circleActiveLabel(state.circleCode))}</div>
    ${MISSIONS.map(m => `
      <div class="step-card">
        <span class="eyebrow">${esc(CAT_LABELS[m.id][L])}</span>
        <h4 style="font-size:15px;margin-top:6px;">${esc(m.fogTitle[L])}</h4>
        <p style="margin-top:4px;">${esc(m.demoMisconception[L])}</p>
      </div>
    `).join("")}
  `;

  document.getElementById("lessonsEyebrow").textContent = copy.lessonsEyebrow;
  document.getElementById("lessonsTitle").textContent = copy.lessonsTitle;
  document.getElementById("lessonGrid").innerHTML = SPARKS_TEACHERS.teacher_pack.lessons.map(les => `
    <article class="surface-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="eyebrow">LESSON ${esc(les.num)}</span>
        <span class="tile-badge">${esc(les.duration[L])}</span>
      </div>
      <h4 style="font-family:var(--display-font);font-size:18.5px;margin:8px 0 6px;">${esc(les.title[L])}</h4>
      <p style="font-size:13px;color:var(--ink-soft);margin-bottom:12px;">${esc(les.goal[L])}</p>
      <div style="display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--border-hair);padding-top:12px;">
        ${les.flow.map(f => `
          <div style="display:grid;grid-template-columns:56px 1fr;gap:10px;font-size:12.5px;">
            <span style="font-family:var(--label-font);color:var(--accent);font-weight:600;">${esc(f.min)}</span>
            <span style="color:var(--ink-soft);">${esc(f[L])}</span>
          </div>
        `).join("")}
      </div>
    </article>
  `).join("");

  document.getElementById("cardsEyebrow").textContent = copy.cardsEyebrow;
  document.getElementById("cardsTitle").textContent = copy.cardsTitle;
  document.getElementById("cardsSub").textContent = copy.cardsSub;
  document.getElementById("flipGrid").innerHTML = SPARKS_TEACHERS.teacher_pack.cards.map((c, idx) => `
    <button type="button" class="flip-card" data-flip-idx="${idx}" style="text-align:left;color:var(--ink);">
      <div style="display:flex;justify-content:space-between;align-items:center;width:100%;">
        <span class="eyebrow">${esc(CAT_LABELS[c.cat][L])}</span>
        <span class="tile-badge" data-flip-badge>${esc(copy.cardFrontTag)}</span>
      </div>
      <div style="font-size:14px;line-height:1.62;font-weight:500;" data-flip-text>${esc(L === "zh" ? c.front_zh : c.front_en)}</div>
    </button>
  `).join("");

  document.getElementById("eduRubricEyebrow").textContent = copy.eduRubricEyebrow;
  document.getElementById("eduRubricTitle").textContent = copy.eduRubricTitle;
  document.getElementById("eduRubricTable").innerHTML = `
    <thead><tr>${copy.rubricCols.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>
      ${SPARKS_TEACHERS.teacher_pack.rubric.map(r => `
        <tr>
          <td style="font-weight:600;white-space:nowrap;">${esc(L === "zh" ? r.dim_zh : r.dim_en)}</td>
          <td>${esc(L === "zh" ? r.l1 : r.l1_en)}</td>
          <td>${esc(L === "zh" ? r.l2 : r.l2_en)}</td>
          <td>${esc(L === "zh" ? r.l3 : r.l3_en)}</td>
          <td style="color:var(--ink);font-weight:500;">${esc(L === "zh" ? r.l4 : r.l4_en)}</td>
        </tr>
      `).join("")}
    </tbody>
  `;
}

// ============================================================================
// UNLOCKABLE NOBEL FIELD SKINS VAULT MODAL
// ============================================================================
function openVaultModal() {
  renderVaultModal();
  document.getElementById("vaultModal").classList.add("open");
}
function closeVaultModal() {
  document.getElementById("vaultModal").classList.remove("open");
}
function renderVaultModal() {
  const L = state.lang;
  const copy = t();
  document.getElementById("vaultEyebrow").textContent = copy.vaultEyebrow;
  document.getElementById("vaultTitle").textContent = copy.vaultTitle;
  document.getElementById("vaultSub").textContent = copy.vaultSub;

  document.getElementById("vaultGrid").innerHTML = FIELD_SKINS.map(skin => {
    const unlocked = state.solved.includes(skin.mission);
    const equipped = state.world === skin.id;
    return `<div class="vault-slot ${unlocked ? "unlocked" : ""}">
      <div class="vault-swatch" style="background:${skin.swatch}">
        <span>${unlocked ? "UNLOCKED" : "SEALED"}</span>
      </div>
      <div style="font-family:var(--display-font);font-size:15.5px;font-weight:600;">${esc(L === "zh" ? skin.zh : skin.en)}</div>
      <div style="font-size:12px;color:var(--ink-soft);flex:1;">${esc(L === "zh" ? skin.unlockZh : skin.unlockEn)}</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
        ${unlocked
          ? `<button type="button" class="btn-primary" style="padding:7px 13px;font-size:12px;" data-equip-field="${skin.id}">${esc(equipped ? copy.vaultEquipped : copy.vaultEquip)}</button>`
          : `<button type="button" class="btn-ghost" style="padding:6px 11px;font-size:11.5px;" data-preview-field="${skin.id}">${esc(copy.vaultPreview)}</button>
             <button type="button" class="btn-ghost" style="padding:6px 11px;font-size:11.5px;" data-jump-mission="${skin.mission}">${esc(copy.vaultSolveToUnlock)}</button>`
        }
      </div>
    </div>`;
  }).join("");
}

// ============================================================================
// 60-TERM SCIENCE DICTIONARY & NO-SPOILER SOCRATIC COMPANION DRAWER
// ============================================================================
function openKBDrawer(focusTermId = null) {
  runtime.drawerOpen = true;
  document.getElementById("kbBackdrop").classList.add("open");
  renderKBDrawer();
  if (focusTermId && KB_BY_ID[focusTermId]) {
    const term = KB_BY_ID[focusTermId];
    askKBAgent(state.lang === "zh" ? term.term_zh : term.term_en);
  }
}
function closeKBDrawer() {
  runtime.drawerOpen = false;
  document.getElementById("kbBackdrop").classList.remove("open");
}

function renderKBDrawer() {
  const L = state.lang;
  const copy = t();
  document.getElementById("kbEyebrow").textContent = copy.kbEyebrow;
  document.getElementById("kbDrawerTitle").textContent = copy.kbTitle;
  document.getElementById("kbDrawerSub").textContent = copy.kbSub;
  document.getElementById("kbInput").placeholder = copy.kbInputPh;
  document.getElementById("kbSendBtn").textContent = copy.kbSend;

  const cats = [["all", `${copy.catAll} (${KB_DATA.length})`], ...CAT_ORDER.map(c => [c, CAT_LABELS[c][L]])];
  document.getElementById("kbCatFilters").innerHTML = cats.map(([k, lbl]) =>
    `<button type="button" class="filter-chip ${runtime.kbCat === k ? "active" : ""}" style="padding:4px 10px;font-size:11px;" data-kb-cat="${k}">${esc(lbl)}</button>`
  ).join("");

  const msgHost = document.getElementById("kbMessages");
  if (!runtime.kbMessages.length) {
    msgHost.innerHTML = `
      <div class="kb-msg">
        <div>${esc(copy.kbWelcome)}</div>
        <div class="kb-chip-row" style="margin-top:10px;">
          ${copy.kbPromptChips.map(q => `<button type="button" class="kb-chip" data-kb-ask="${esc(q)}">${esc(q)}</button>`).join("")}
        </div>
      </div>
    `;
  } else {
    msgHost.innerHTML = runtime.kbMessages.map(m => `
      <div class="kb-msg ${m.role === "user" ? "user" : ""}">
        <div style="white-space:pre-line;">${esc(m.text)}</div>
        ${m.related && m.related.length ? `
          <div class="kb-chip-row" style="margin-top:8px;">
            ${m.related.map(r => `<button type="button" class="kb-chip" data-kb-term="${r.id}">${esc(r.term)}</button>`).join("")}
          </div>
        ` : ""}
      </div>
    `).join("");
  }

  const terms = runtime.kbCat === "all" ? KB_DATA : KB_DATA.filter(x => x.cat === runtime.kbCat);
  document.getElementById("kbTermsList").innerHTML = terms.map(item => `
    <article class="step-card" style="padding:14px 16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <strong style="font-size:14px;color:var(--ink);">${esc(L === "zh" ? item.term_zh : item.term_en)}</strong>
        <span class="tile-badge">${esc(CAT_LABELS[item.cat][L])}</span>
      </div>
      <p style="margin-top:6px;font-size:12.5px;">${esc(L === "zh" ? item.plain_zh : item.plain_en)}</p>
      <p style="margin-top:5px;font-size:12px;color:var(--accent);">${esc(copy.kbAnalogyPrefix)}${esc(L === "zh" ? item.analogy_zh : item.analogy_en)}</p>
    </article>
  `).join("");
}

async function askKBAgent(queryText) {
  const q = String(queryText || "").trim();
  if (!q) return;
  runtime.kbMessages.push({ role: "user", text: q });
  renderKBDrawer();

  const missionId = state.activeMission;
  let resp = null;
  if (typeof window.NOBEL_QUEST_AGENT_API === "string" && window.NOBEL_QUEST_AGENT_API) {
    try {
      const r = await fetch(window.NOBEL_QUEST_AGENT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, lang: state.lang, missionId, solvedMissions: state.solved, hintStep: runtime.hintStep[missionId] || 0 })
      });
      if (r.ok) resp = await r.json();
    } catch (e) {}
  }
  if (!resp) {
    resp = kbAgent.answer({
      query: q,
      lang: state.lang,
      missionId,
      solvedMissions: state.solved,
      hintStep: runtime.hintStep[missionId] || 0
    });
  }
  if (resp.intent === "SOCRATIC_HINT") {
    runtime.hintStep[missionId] = Math.min(1, (runtime.hintStep[missionId] || 0) + 1);
  }
  runtime.kbMessages.push({ role: "agent", text: resp.answer, related: resp.relatedTerms || [] });
  renderKBDrawer();
  const body = document.getElementById("kbDrawerBody");
  if (body) body.scrollTop = 0;
}

// ============================================================================
// CHROME & FULL-SITE RENDER
// ============================================================================
function renderChrome() {
  const copy = t();
  document.getElementById("brandLogoSlot").innerHTML = LOCKED_Q1_SVG;
  document.getElementById("brandMainTitle").textContent = copy.brandMain;
  document.getElementById("brandSubTitle").textContent = copy.brandSub;
  document.getElementById("navExplore").textContent = copy.navExplore;
  document.getElementById("navPassport").textContent = copy.navPassport;
  document.getElementById("navScholars").textContent = copy.navScholars;
  document.getElementById("lblBtnKB").textContent = copy.btnKB;
  document.getElementById("btnLangToggle").textContent = copy.langToggle;
  document.getElementById("footStatement").textContent = copy.footStatement;
  document.getElementById("btnFootEducators").textContent = copy.footEducators;
  document.getElementById("btnFootScholars").textContent = copy.footScholars;
  document.getElementById("btnFootKB").textContent = copy.footKB;
}

function renderAll() {
  applyWorldAndWeather();
  renderChrome();
  renderAllHeroes();
  renderBossLab();
  renderSparksSection();
  renderAtlasSection();
  if (state.view === "passport") renderPassportView();
  if (state.view === "scholars") renderScholarsView();
  if (state.view === "educators") renderEducatorsView();
  if (runtime.drawerOpen) renderKBDrawer();
}

// ============================================================================
// GLOBAL DELEGATED EVENTS
// ============================================================================
function bindEvents() {
  document.getElementById("brandHome").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("explore");
  });

  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("btnLangToggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    runtime.kbMessages = [];
    saveState();
    renderAll();
  });

  document.getElementById("btnOpenKB").addEventListener("click", () => openKBDrawer());
  document.getElementById("btnCloseKB").addEventListener("click", closeKBDrawer);
  document.getElementById("kbBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "kbBackdrop") closeKBDrawer();
  });

  document.getElementById("btnOpenVault").addEventListener("click", openVaultModal);
  document.getElementById("btnCloseVault").addEventListener("click", closeVaultModal);
  document.getElementById("vaultModal").addEventListener("click", (e) => {
    if (e.target.id === "vaultModal") closeVaultModal();
  });
  document.getElementById("deepModal").addEventListener("click", (e) => {
    if (e.target.id === "deepModal") closeDeepReadModal();
  });

  document.getElementById("btnExitPreview").addEventListener("click", () => clearPreview(true));

  // Lab Action Buttons
  document.getElementById("btnRunLab").addEventListener("click", handleRunLab);
  document.getElementById("btnHintLab").addEventListener("click", () => {
    const m = getActiveMission();
    const fb = document.getElementById("labFeedback");
    fb.className = "lab-feedback";
    fb.textContent = m.hint[state.lang];
  });
  document.getElementById("btnResetLab").addEventListener("click", () => {
    const m = getActiveMission();
    runtime.labCfgs[m.id] = { ...m.defaultCfg };
    renderBossLab();
  });

  // Footer & Cross-View Buttons
  document.getElementById("btnFootEducators").addEventListener("click", () => switchView("educators"));
  document.getElementById("btnFootScholars").addEventListener("click", () => switchView("scholars"));
  document.getElementById("btnFootKB").addEventListener("click", () => openKBDrawer());
  document.getElementById("btnGoEducatorsFromScholars").addEventListener("click", () => switchView("educators"));
  document.getElementById("btnWriteFromClinic").addEventListener("click", () => switchView("passport"));
  document.getElementById("btnBackToExplore").addEventListener("click", () => switchView("explore"));
  document.getElementById("btnPrintTeacherPack").addEventListener("click", () => window.print());
  document.getElementById("btnPassOpenVault").addEventListener("click", openVaultModal);

  // Sync Code & Circle Controls
  document.getElementById("btnCopySync").addEventListener("click", async () => {
    const code = encodeSyncCode();
    try { await navigator.clipboard.writeText(code); } catch (e) {}
    showToast(t().toastSyncCopied);
  });

  document.getElementById("btnImportSync").addEventListener("click", () => {
    const val = document.getElementById("syncCodeInput").value;
    try {
      const dec = decodeSyncCode(val);
      if (!dec) { showToast(t().toastSyncInvalid); return; }
      state.passId = dec.id;
      state.solved = Array.from(new Set(dec.s.filter(x => CAT_ORDER.includes(x))));
      if (dec.w && getWorldMeta(dec.w)) state.world = dec.w;
      saveState();
      renderAll();
      showToast(t().toastSyncImported(state.solved.length));
    } catch (e) {
      showToast(t().toastSyncInvalid);
    }
  });

  document.getElementById("btnJoinCircle").addEventListener("click", () => {
    const v = (document.getElementById("circleCodeInput").value || "").trim().toUpperCase() || "LAB-2026";
    state.circleCode = v.slice(0, 16);
    saveState();
    renderEducatorsView();
    showToast(t().toastCircleJoined(state.circleCode));
  });

  // Proposal Workbench Inputs
  const propMap = [
    ["propFieldTitle", "title"], ["propFieldCat", "cat"], ["propFieldPhenomenon", "phenomenon"],
    ["propFieldPrior", "prior"], ["propFieldStuck", "stuck"], ["propFieldTest", "test"], ["propFieldLimit", "limit"]
  ];
  for (const [id, key] of propMap) {
    const el = document.getElementById(id);
    if (!el) continue;
    el.addEventListener("input", () => {
      proposal[key] = el.value;
      saveProposal();
      updateProposalCoach();
    });
  }

  document.getElementById("btnExportMd").addEventListener("click", () => {
    if (!proposal.title.trim() && !proposal.phenomenon.trim()) { showToast(t().toastPropEmpty); return; }
    const blob = new Blob([buildProposalMarkdown()], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nobel-quest-proposal-${state.passId.toLowerCase()}.md`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t().toastMdExported);
  });

  document.getElementById("btnCopyPostcard").addEventListener("click", async () => {
    if (!proposal.title.trim() && !proposal.phenomenon.trim()) { showToast(t().toastPropEmpty); return; }
    try { await navigator.clipboard.writeText(buildProposalMarkdown()); } catch (e) {}
    showToast(t().toastPostcardCopied);
  });

  document.getElementById("btnSubmitClinic").addEventListener("click", () => {
    if (!proposal.title.trim() || !proposal.phenomenon.trim()) { showToast(t().toastPropEmpty); return; }
    state.localInquiries.unshift({
      id: `local-${Date.now()}`,
      cat: proposal.cat,
      author: state.passId,
      isSeed: false,
      title: proposal.title.trim(),
      phenomenon: proposal.phenomenon.trim(),
      stuck: proposal.stuck.trim() || proposal.prior.trim() || "—"
    });
    saveState();
    showToast(t().toastClinicSaved);
  });

  // KB Form Submit
  document.getElementById("kbForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.getElementById("kbInput");
    const q = inp.value;
    inp.value = "";
    askKBAgent(q);
  });

  // Document-level Click Delegation
  document.addEventListener("click", (e) => {
    const worldBtn = e.target.closest("[data-set-world]");
    if (worldBtn) { setWorld(worldBtn.dataset.setWorld); return; }

    const wxBtn = e.target.closest("[data-set-weather]");
    if (wxBtn) { setWeather(wxBtn.dataset.setWeather); return; }

    const pickBtn = e.target.closest("[data-pick-mission]");
    if (pickBtn) { selectMission(pickBtn.dataset.pickMission, false); return; }

    const labTab = e.target.closest("[data-lab-tab]");
    if (labTab) { selectMission(labTab.dataset.labTab, false); return; }

    const jumpBtn = e.target.closest("[data-jump-mission]");
    if (jumpBtn) {
      closeVaultModal();
      selectMission(jumpBtn.dataset.jumpMission, true);
      return;
    }

    if (e.target.closest(".js-enter-lab")) {
      const sec = document.getElementById("secLab");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (e.target.closest(".js-scroll-atlas")) {
      const sec = document.getElementById("secAtlas");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const ctrlBtn = e.target.closest("[data-ctrl-key]");
    if (ctrlBtn) {
      const m = getActiveMission();
      runtime.labCfgs[m.id][ctrlBtn.dataset.ctrlKey] = ctrlBtn.dataset.ctrlVal;
      renderBossLab();
      return;
    }

    const equipBtn = e.target.closest("[data-equip-field]");
    if (equipBtn) {
      setWorld(equipBtn.dataset.equipField);
      closeVaultModal();
      return;
    }

    const prevBtn = e.target.closest("[data-preview-field]");
    if (prevBtn) {
      const skin = FIELD_SKINS.find(f => f.id === prevBtn.dataset.previewField);
      if (skin) startSkinPreview(skin);
      return;
    }

    const sparkTab = e.target.closest("[data-spark-tab]");
    if (sparkTab) {
      runtime.sparkTab = sparkTab.dataset.sparkTab;
      renderSparksSection();
      return;
    }

    const sparkOpt = e.target.closest("[data-spark-id]");
    if (sparkOpt) {
      state.sparksDone[sparkOpt.dataset.sparkId] = Number(sparkOpt.dataset.sparkOpt);
      saveState();
      renderSparksSection();
      return;
    }

    const atlasDepth = e.target.closest("[data-atlas-depth]");
    if (atlasDepth) { runtime.atlasDepth = atlasDepth.dataset.atlasDepth; renderAtlasSection(); return; }

    const atlasCat = e.target.closest("[data-atlas-cat]");
    if (atlasCat) { runtime.atlasCat = atlasCat.dataset.atlasCat; renderAtlasSection(); return; }

    const openDeep = e.target.closest("[data-open-deep]");
    if (openDeep) { openDeepReadModal(openDeep.dataset.openDeep); return; }

    if (e.target.closest("#btnCloseDeep")) { closeDeepReadModal(); return; }

    const seedProp = e.target.closest("[data-seed-proposal-cat]");
    if (seedProp) {
      proposal.cat = seedProp.dataset.seedProposalCat;
      proposal.title = seedProp.dataset.seedProposalQ || "";
      saveProposal();
      closeDeepReadModal();
      switchView("passport");
      return;
    }

    if (e.target.closest("#btnRevealLedger")) {
      state.ledgerUnlockedManual = true;
      renderScholarsView();
      return;
    }

    const flipBtn = e.target.closest("[data-flip-idx]");
    if (flipBtn) {
      const idx = Number(flipBtn.dataset.flipIdx);
      const card = SPARKS_TEACHERS.teacher_pack.cards[idx];
      if (!card) return;
      const flipped = flipBtn.classList.toggle("flipped");
      const L = state.lang;
      const copy = t();
      flipBtn.querySelector("[data-flip-badge]").textContent = flipped ? copy.cardBackTag : copy.cardFrontTag;
      flipBtn.querySelector("[data-flip-text]").textContent = flipped
        ? (L === "zh" ? card.back_zh : card.back_en)
        : (L === "zh" ? card.front_zh : card.front_en);
      return;
    }

    const kbTerm = e.target.closest("[data-kb-term]");
    if (kbTerm) { openKBDrawer(kbTerm.dataset.kbTerm); return; }

    const kbCat = e.target.closest("[data-kb-cat]");
    if (kbCat) { runtime.kbCat = kbCat.dataset.kbCat; renderKBDrawer(); return; }

    const kbAsk = e.target.closest("[data-kb-ask]");
    if (kbAsk) { askKBAgent(kbAsk.dataset.kbAsk); return; }
  });

  document.addEventListener("input", (e) => {
    if (e.target && e.target.id === "atlasSearchInput") {
      runtime.atlasQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderAtlasSection();
      const el = document.getElementById("atlasSearchInput");
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeVaultModal();
      closeDeepReadModal();
      closeKBDrawer();
    }
  });
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
createAtmosphereController(() => ({
  world: state.world,
  weather: state.weather,
  drawerOpen: runtime.drawerOpen
}));
bindEvents();
renderAll();
