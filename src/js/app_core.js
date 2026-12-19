/* ============================================================================
   NOBEL QUEST v3.5 — PUBLIC BETA APPLICATION CORE
   Flagship Cosmic Horizon Default · 5 Orthogonal Worlds · 6 Field Skins
   6 Tactile Scientific Instruments + Stage 2 Frontier Challenges
   18 Annotated SVG Scientific Principle Plates · 60 Clickable Atlas Entries
   Youth Inquiry Postcard PNG Studio + Dual Feishu Bitable / Email Pipeline
   Open Scientific Errata Channel · 60-Term Socratic KB Companion
   ============================================================================ */

const STORAGE_KEY = "nq_v35_state";
const PROPOSAL_KEY = "nq:proposal:v1";

const CAT_ORDER = ["physics", "medicine", "chemistry", "literature", "peace", "economics"];
const ROMAN_NUMS = ["I", "II", "III", "IV", "V", "VI"];

const NOBEL_CAT_SLUGS = {
  physics: "physics",
  medicine: "medicine",
  chemistry: "chemistry",
  literature: "literature",
  peace: "peace",
  economics: "economic-sciences"
};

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
// 100% PURE MONOLINGUAL 11+ COPY DICTIONARY (ZERO TRANSLATIONESE, ZERO CJK IN EN)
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

    airyEyebrow: "2026 六大诺奖真实科学迷雾 · 动手仪器实验台",
    airyH1: "先亲手推演，再揭晓<br/>诺贝尔奖的真相",
    airySub: "这里不背标准答案。六道改写人类认知的 2026 年真实谜题被锁在迷雾里——像科学家一样拖滑块、调仪器、踩坑修正，破译后再翻开完整诺奖档案与进阶挑战。",
    airyCta: "进入当前实验台",
    airyAltCta: "浏览十年 60 题图谱",

    botEyebrow: "山林静读 · 六界科学迷雾",
    botH1: "在 AI 秒出答案的时代，留一点时间亲手追问",
    botSub: "轻触任一方青石碑，听见一道真实科学家苦思数十年的问题；慢下来，在仪器实验台上把因果亲手看清。",
    botCta: "走近这座实验台",

    acadEyebrow: "牛津手稿室 · 2026 卷宗目录",
    acadH1: "六份未拆封的科学手稿",
    acadSub: "点击左侧卷宗目录，在暖光书案上检阅迷雾线索，然后走入实验台亲手操作仪器破译。",
    acadCta: "拆封进入实验台",

    cosEyebrow: "光学观测室 · 六重天球星盘",
    cosH1: "拨动星盘，锁定你的<br/><strong>下一道科学迷雾</strong>",
    cosSub: "六大学科化作六颗轨道星标。选中任意一颗，在下方可拖动、可点击的科学仪器里亲手控制变量，揭开 2026 诺奖背后的惊人巧思。",
    cosCta: "启动观测实验台",
    cosAltCta: "探索十年 60 题",

    risoBadge: "豆油墨孔版特辑 · 2026 迷雾卷",
    risoH1: "别让标准答案偷走你的<mark>破案瞬间</mark>",
    risoSub: "把高冷的诺贝尔奖拆成 6 台亲手操盘的科学仪器：从南极冰下 2,450 米到古希腊残缺诗页，先试错，再惊叹。",
    risoCta: "立刻动手破案",

    statusSealed: "迷雾封印",
    statusSolved: "已破译",

    // Tactile Instrument Boss Lab
    labEyebrow: "动手科学仪器 · 迷雾试错 + 进阶科研挑战",
    labSecTitle: "拖动仪器、直击画布，亲手复现诺奖级破局瞬间",
    labSecSub: "不是枯燥的选择题——调深度、扫光谱、转 3D 镜像分子、在纸莎草上标留白，实时观察物理与数据读数怎么变化。",
    labRun: "验证实验结论",
    labHint: "给我一条不剧透线索",
    labReset: "重置仪器",
    labIdleMsg: "动手拖动滑块、调整仪器或点击左侧画布；准备就绪后点击「验证实验结论」。遇到不懂的词随时点右上角打开 60 词词典。",
    labSolvedBanner: "迷雾已散！你用真实科学家的思路亲手破译了这道 2026 诺贝尔奖谜题。",
    labEquipSkin: (name) => `立刻换上限定皮肤「${name}」`,
    labDraftProposal: "基于这道谜题写一页纸研究提案",
    labOfficialPress: "查阅诺贝尔官网新闻稿",
    labOfficialPop: "阅读官方科普长文",
    labDiagramTitle: "核心科学原理图解",
    labRelayTitle: "跨越数十年的科学接力（打破「孤胆天才」神话）",
    labLimitsTitle: "诚实的科学边界（目前还没解决什么）",
    labOpenQTitle: "留给你的下一道追问",
    labStage2Eyebrow: "STAGE 2 · 科学家进阶挑战（可选）",
    labStage2Cta: "带着这个进阶难题去写提案",
    labSkinUnlockedNote: (name) => `已解锁限定皮肤「${name}」与科学见证藏品！`,
    errataLabel: "发现科学表述或数值可以更严谨？",
    errataBtn: "提交开放科学勘误 ↗",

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

    // 60-Question Atlas (ALL 60 CLICKABLE!)
    atlasEyebrow: "十年科学猜想图谱 · 2017–2026（全部 60 题可点开）",
    atlasTitle: "60 道真问题 × 12 篇旗舰深读 × 18 幅原理图解",
    atlasSub: "按深度、学科或关键词检索过去十年全部 60 项诺贝尔奖。6 道 2026 直达仪器实验台，12 篇旗舰深读含完整图解与接力棒，42 张十年卡也可点开查看官方出处与关联词典。",
    filterAll: "全部 60 题",
    filterLab: "2026 仪器关 (6)",
    filterDeep: "旗舰深读 (12)",
    filterShort: "十年快读卡 (42)",
    catAll: "全学科",
    searchPlaceholder: "搜关键词：黑洞、剪刀、阿秒、2025…",
    depthLab: "2026 仪器关",
    depthDeep: "旗舰深读",
    depthShort: "快读档案",
    atlasSealedNote: "2026 迷雾封印中——点此前往仪器实验台亲手破译，解锁得主与完整图解档案。",
    atlasReadDeep: "展开深读与图解 →",
    atlasReadQuick: "点开快读与出处 →",
    atlasShowAll: (rem) => `展开其余 ${rem} 道十年真问题`,
    atlasCollapse: "收起为精选 12 题",
    atlasEmpty: "没有找到匹配的十年谜题，换个关键词或学科试试。",
    deepPuzzle: "01 · 身边谜题",
    deepBottleneck: "02 · 前人卡点",
    deepBreakthrough: "03 · 核心突破",
    deepRelay: "04 · 科学接力棒",
    deepLimits: "诚实的科学边界",
    deepOpenQ: "留给少年的追问",
    deepRelatedKB: "关联 60 词科学词典（点击即查）",
    deepToProposal: "带着这道追问写一页纸提案",
    deepSource: "阅读 NobelPrize.org 官方原文",
    quickBreakthrough: "核心突破摘要",
    quickAskPrompt: "你可以顺着这届诺奖继续追问：这项发现当年最大的前人卡点是什么？如果改变其中一个条件会发生什么？",

    // Passport, Proposal Studio & Postcard PNG / Feishu / Email
    passEyebrow: "匿名探索护照 · 零隐私采集",
    passTitle: "你的探索档案、明信片工坊与真问题投递",
    passSub: "无需注册、不收真实姓名或手机号。写好你的真问题后，可一键生成微信可长按保存的 3:4 高清提问明信片，并匿名投递至飞书多维表格与专用学者诊所邮箱。",
    passIdKicker: "匿名探索编号",
    passCopySync: "复制跨设备同步码",
    passStatSolved: "已破译 2026 仪器关",
    passStatSkins: "已解锁限定皮肤",
    passStatSparks: "已完成直觉热身",
    passPrivacyNote: "严格遵守未成年人零隐私保护：提交前系统会自动扫描并脱敏任何误填的手机号或邮箱；同步码仅记录匿名编号与破译进度。",
    lblSyncImport: "从另一台设备恢复进度（粘贴 NQ2- 同步码）",
    syncPlaceholder: "粘贴 NQ2-... 同步码",
    btnImportSync: "恢复进度",
    relicKicker: "档案藏品与限定皮肤",
    relicTitle: "破案收集的 6 件科学见证物",
    btnPassOpenVault: "打开皮肤陈列馆",
    relicLocked: "破译对应 2026 仪器关后解锁",

    propEyebrow: "反 AI 敷衍 · 真问题训练台",
    propTitle: "一页纸少年研究提案工坊",
    propSub: "不问「AI 三秒背完的百科题」——用 5 步写清你观察到的现象、自己查过的线索、卡在哪一步、想怎么对照检验，以及边界意识。",
    lblPropTitle: "提案标题（写成一个让你真正好奇的问题）",
    phPropTitle: "例如：南极古冰里的远古火山灰，会不会让中微子轨迹测偏？",
    lblPropCat: "所属探索领域",
    lblPropPhenomenon: "1. 我观察到的具体现象或困惑",
    phPropPhenomenon: "具体写下你在实验仪器、深读或生活里看到的反直觉细节…",
    lblPropPrior: "2. 我自己已经查过哪些资料或试过哪些变量",
    phPropPrior: "写清你已经排除掉的常识解释，避免问一秒能搜到的百科定义…",
    lblPropStuck: "3. 我真正卡住的地方（真问题所在）",
    phPropStuck: "两个看似合理的解释在哪里打架了？哪一步因果还不清楚？",
    lblPropTest: "4. 如果给我一个小型对照实验 / 资料核查方案，我打算怎么测",
    phPropTest: "写下你想改变哪一个变量、准备和什么对照组比较…",
    lblPropLimit: "5. 边界意识（这个猜想暂时不能证明什么）",
    phPropLimit: "诚实标出模型简化或样本限制…",
    btnGenPostcard: "生成少年提问明信片 (PNG)",
    btnSubmitClinic: "匿名投递至飞书/邮箱百问池",
    btnExportMd: "导出 Markdown (.md)",
    rubricSelfKicker: "四维无排名自评量规（参考标准）",
    coachTitle: "好问题教练实时体检",
    coachReady: "非常扎实！已经具备向一线科学家和大学教授发问的清晰度与证据意识。",
    coachNeed: "再补齐下面几项，就能把普通问句打磨成让科学家眼前一亮的「真问题」：",
    coachItems: ["具体现象", "已查线索", "真实卡点", "对照检验法", "边界意识"],
    submitNoteDefault: "支持双通道投递：接入 Cloudflare Worker 后自动直达飞书多维表格与专用接收邮箱；当前也可一键生成明信片 PNG 并在微信里长按保存或通过邮件发出。",

    // Postcard Modal
    pcEyebrow: "3:4 高清收藏卡 · 微信内可直接长按保存",
    pcTitle: "你的「少年真问题明信片」已生成",
    pcTip: "手机/微信用户可直接长按下方图片保存或发给老师、家长与朋友；电脑端可点「下载 PNG 图片」。",
    pcDownload: "下载高清明信片 (PNG)",
    pcMailto: "用专用邮件客户端发送至诊所",
    pcCopyText: "复制匿名文字版",
    pcPiiWarn: "隐私保护提示：系统自动检测到并抹除了文本中疑似手机号或邮箱的信息，确保匿名安全。",

    // Scholars & UNESCO Hub
    schEyebrow: "学者共建 · 事实核验 · 国际公益透明度",
    schTitle: "写给大学教授、诺奖学者与国际公益伙伴",
    schSub: "诺贝尔探索坚持「零 AI 编造、零未成年人隐私采集、开源开放许可与开放同行勘误」。这里完整公开 2026 核验总账、儿童保护原则与 15 分钟异步学者提问诊所机制。",
    btnGoEducators: "进入自由共学与 4×45 分钟教师共建包 →",
    clinicEyebrow: "15 分钟异步学者问题诊所（透明示范 + 你的真实投递）",
    clinicTitle: "什么样的少年提问，值得科学家花 15 分钟认真回复？",
    clinicSub: "所有提问先经过「一页纸提案教练」与双重匿名脱敏，再进入飞书多维表格与专用邮箱筛选；学者无需直播露脸，每季度只需 15 分钟挑 1–2 个好问题写一段启发。下方带「示范种子」标签的 4 条为透明示例，绝不伪造教授回复。",
    btnWriteFromClinic: "去写我的提问明信片",
    demoSeedTag: "示范种子提问 · Demo Seed",
    localDraftTag: "已脱敏投递记录",
    clinicStatusSeed: "状态：示范样题（展示「现象 → 已查线索 → 卡点」提问规范，绝不伪造教授回复）",
    clinicStatusLocal: "状态：已完成零隐私脱敏并保存在本地诊所队列（可生成明信片或同步飞书/邮箱）",
    ledgerEyebrow: "第一手出处核验总账 · Single Source of Truth",
    ledgerTitle: "2026 诺贝尔奖全部 6 项官方信息与授权核验表",
    ledgerSub: "全站所有 2026 获奖人、单位、官方授奖词与新闻稿链接均直接锚定 NobelPrize.org 官方发布，零二手传抄。",
    ledgerSpoilerNotice: "防剧透保护：你还有未破译的 2026 仪器关。如果你是教师、家长或学者需要核验全站事实出处，可点击下方按钮展开总账。",
    ledgerRevealBtn: "我是教师 / 学者，展开 2026 官方核验总账",
    ledgerCols: ["公告日期", "学科", "获奖人及机构", "官方授奖词", "第一手来源"],

    policySafeTitle: "未成年人保护与零隐私采集承诺",
    policySafeEyebrow: "CHILD SAFEGUARDING & ZERO-PII",
    policySafeItems: [
      "零强制注册、零手机号、零真实姓名、零人脸或学校定位收集；探索编号（NQ-XXXX）完全匿名生成于本地浏览器。",
      "前后端双重零隐私防火墙：投递少年提问时，系统自动识别并抹除误填的手机号与邮箱地址。",
      "全站无任何公开排行榜、无打卡焦虑、无商业广告与诱导付费弹窗，彻底守护青少年纯粹求知心流。",
      "学者诊所严格实行「双向匿名 + 异步文字/语音启发」，杜绝任何私信或未经监护人同意的一对一联络。"
    ],
    policyOpenTitle: "开放教育资源许可与 UNESCO 科学十年对齐",
    policyOpenEyebrow: "OPEN EDUCATIONAL RESOURCE · CC BY-NC-SA 4.0",
    policyOpenItems: [
      "本站原创图文、18 幅科学原理矢量图、6 台仪器代码、4×45 分钟教案与 12 张翻转讨论卡遵循 CC BY-NC-SA 4.0 协议开放共享。",
      "所有诺贝尔奖官方名称与授奖词仅用于公益教育引用并完整标注 NobelPrize.org 一手出处；本站与诺贝尔基金会无官方隶属关系。",
      "零外部字体阻塞依赖，中国大陆微信内与海外校园均可秒开流畅运行，并公开欢迎学者提交科学勘误。",
      "课程设计对齐 UNESCO 国际可持续发展科学十年（IDSSD）倡导的开放科学素养、证据意识与跨学科探究精神。"
    ],

    // Educators & Open Study Circles
    eduEyebrow: "自由共学圆桌 · 开放教师共建包",
    eduTitle: "自由共学与 4×45 分钟开箱即用课堂套件",
    eduSub: "没有监控、没有排名榜。为科学老师、社团指导者与自发共学的同学们准备了 4 节完整探究课教案、12 张翻转讨论卡与无排名自评量规。",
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
    vaultSub: "5 大风格随时免费切换；下面 6 套灵感源自 2026 真实诺奖现场的限定皮肤，每亲手破译一道仪器关即可永久解锁。未解锁前，也可点「试穿 6 秒」提前体验！",
    vaultEquipped: "正在使用",
    vaultEquip: "换上此皮肤",
    vaultPreview: "试穿 6 秒",
    vaultSolveToUnlock: "去破译解锁",

    // KB Drawer
    kbEyebrow: "60 词核验知识库 · 绝不剧透伴学助手",
    kbTitle: "少年科学词典 & 启发式伴学",
    kbSub: "收录 60 个 11–18 岁听得懂的核心科学概念。查词秒懂，问仪器关只给启发线索、死守不剧透底线！",
    kbInputPh: "搜科学词（如：中微子、阿秒、CRISPR），或问「给个线索」…",
    kbSend: "提问",
    kbWelcome: "你好！点下方任意学科浏览 60 个核验科学词条，或直接输入看不懂的词。问当前实验仪器时，我会用苏格拉底式线索启发你，绝不剧透答案。",
    kbPromptChips: ["中微子", "手性", "阿秒", "CRISPR", "给个线索"],
    kbAnalogyPrefix: "生活类比：",

    footStatement: "诺贝尔探索 · 非营利青少年科学公益项目 · CC BY-NC-SA 4.0 · 与诺贝尔基金会无官方隶属关系",
    footEducators: "自由共学与教师共建包",
    footScholars: "2026 事实核验与儿童保护",
    footKB: "打开 60 词科学词典",
    footErrata: "报告科学勘误",

    toastSyncCopied: "跨设备同步码已复制！在另一台设备粘贴即可无账号恢复进度。",
    toastSyncImported: (n) => `进度恢复成功！已同步 ${n}/6 道破译记录。`,
    toastSyncInvalid: "同步码格式不对，请确认完整复制了 NQ2- 开头的同步码。",
    toastMdExported: "已下载你的一页纸研究提案（Markdown 格式）！",
    toastPostcardCopied: "匿名提问文字版已复制到剪贴板！",
    toastClinicSavedRemote: "已通过零隐私防火墙直达飞书多维表格 / 专用诊所邮箱！",
    toastClinicSavedLocal: "已完成零隐私脱敏并存入诊所记录，同时为你打开了高清明信片与邮件发送入口！",
    toastPropEmpty: "先写下提案标题和你的观察现象再生成明信片哦。",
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

    airyEyebrow: "2026 NOBEL MYSTERIES · TACTILE SCIENTIFIC INSTRUMENTS",
    airyH1: "Operate the Instrument.<br/>Earn the Nobel Truth.",
    airySub: "No textbook memorization here. Six real 2026 Nobel breakthroughs are rebuilt as hands-on instruments—drag real depth and spectrum sliders, click live sensors, and unlock full verified dossiers plus frontier challenges.",
    airyCta: "Enter Active Instrument",
    airyAltCta: "Browse 60-Question Atlas",

    botEyebrow: "CALM INQUIRY · SIX SCIENTIFIC REALMS",
    botH1: "When AI answers in one second, take a breath and wonder first.",
    botSub: "Select any stone tablet below to hear a puzzle scientists wrestled with for decades, then step into the tactile lab to test causality with your own hands.",
    botCta: "Step Into This Lab",

    acadEyebrow: "OXFORD ARCHIVE FOLIO · 2026 LEDGER",
    acadH1: "Six Sealed Manuscripts of Discovery",
    acadSub: "Choose an entry from the ledger to inspect the mystery under warm lamplight, then enter the instrument desk to break the seal.",
    acadCta: "Unseal & Enter Lab",

    cosEyebrow: "OPTICAL OBSERVATORY · CELESTIAL ASTROLABE",
    cosH1: "Align the astrolabe on<br/><strong>your next mystery.</strong>",
    cosSub: "Six Nobel disciplines orbit as selectable star coordinates. Lock onto any realm, then operate real interactive scientific instruments below to uncover the 2026 breakthrough.",
    cosCta: "Launch Lab Instrument",
    cosAltCta: "Explore 60-Question Atlas",

    risoBadge: "SOY-INK STUDIO EDITION · 2026 ARCHIVE",
    risoH1: "Don't let spoilers steal the <mark>moment of discovery</mark>.",
    risoSub: "Six real 2026 breakthroughs reimagined as hands-on detective instruments—from 2,450 m beneath Antarctic ice to torn Greek papyrus. Experiment first, think sideways, earn the reveal.",
    risoCta: "Crack This Case",

    statusSealed: "Sealed",
    statusSolved: "Solved",

    labEyebrow: "TACTILE SCIENTIFIC INSTRUMENTS · FOG OF WAR + STAGE 2 FRONTIER",
    labSecTitle: "Drag Sliders. Click Live Sensors. Feel Real Science Work.",
    labSecSub: "Not passive multiple choice—sweep ice depth and laser wavelengths, rotate 3D chiral twins, mark torn papyrus, and watch real telemetry shift live.",
    labRun: "Verify Lab Result",
    labHint: "Spoiler-Free Clue",
    labReset: "Reset Instrument",
    labIdleMsg: "Adjust the live controls or interact directly with the canvas on the left, then click 'Verify Lab Result'. Tap '60-Term Dictionary' anytime for clear science concepts.",
    labSolvedBanner: "Seal broken! You independently recreated the breakthrough logic behind the 2026 Nobel Prize.",
    labEquipSkin: (name) => `Equip Unlocked Skin "${name}"`,
    labDraftProposal: "Write a One-Page Proposal From This Case",
    labOfficialPress: "Official NobelPrize.org Press Release",
    labOfficialPop: "Official Popular Science Background",
    labDiagramTitle: "Annotated Scientific Principle Diagram",
    labRelayTitle: "The Multi-Decade Scientific Relay (Beyond the Lone-Genius Myth)",
    labLimitsTitle: "Honest Scientific Limits (What Remains Unsolved)",
    labOpenQTitle: "An Open Question for You",
    labStage2Eyebrow: "STAGE 2 · OPTIONAL FRONTIER CHALLENGE",
    labStage2Cta: "Draft a Research Proposal From This Frontier",
    labSkinUnlockedNote: (name) => `Unlocked Field Skin "${name}" and Archive Relic!`,
    errataLabel: "Spot a scientific detail we can make even sharper?",
    errataBtn: "Report Scientific Errata ↗",

    sparksEyebrow: "30-SECOND INTUITION SPARKS · ZERO SPOILERS",
    sparksTitle: "Which Answer Flips Your First Instinct?",
    sparksSub: "Warm-up sparks draw from verified 2017–2024 discoveries so nothing spoils the 2026 Fog-of-War labs. Solving each 2026 lab unlocks its matching 2026 bonus spark.",
    sparkModeTimeless: "Timeless Warm-Ups (6 Open)",
    sparkMode2026: (n) => `2026 Bonus Sparks (${n}/6 Unlocked)`,
    sparkCorrect: "Spot on!",
    sparkWrong: "Intuition trap sprung—that's the fun of real science:",
    sparkOpenDeep: "Open Flagship Deep Read",
    sparkLockedTitle: "Mystery Still Sealed",
    sparkLockedDesc: "Solve this discipline's interactive 2026 instrument above to unlock its bonus spark without spoilers.",
    sparkGoLab: "Go to Lab",

    atlasEyebrow: "DECADE QUESTION ATLAS · 2017–2026 (ALL 60 CLICKABLE)",
    atlasTitle: "60 Real Nobel Questions × 12 Deep Reads × 18 Principle Plates",
    atlasSub: "Every single card opens: 6 tactile 2026 labs, 12 Flagship Deep Reads with annotated SVG diagrams, and 42 Quick Discovery Dossiers linked straight to NobelPrize.org.",
    filterAll: "All 60",
    filterLab: "2026 Labs (6)",
    filterDeep: "Deep Reads (12)",
    filterShort: "Quick Cards (42)",
    catAll: "All Fields",
    searchPlaceholder: "Search: black hole, CRISPR, attosecond, 2025...",
    depthLab: "2026 Lab",
    depthDeep: "Deep Read",
    depthShort: "Quick Dossier",
    atlasSealedNote: "Sealed in 2026 Fog of War — click to operate the interactive lab and reveal the full dossier.",
    atlasReadDeep: "Open Deep Read & Diagram →",
    atlasReadQuick: "Open Quick Dossier →",
    atlasShowAll: (rem) => `Show Remaining ${rem} Decade Mysteries`,
    atlasCollapse: "Show Curated 12",
    atlasEmpty: "No matching decade puzzles found. Try another keyword or field.",
    deepPuzzle: "01 · The Puzzle",
    deepBottleneck: "02 · The Bottleneck",
    deepBreakthrough: "03 · The Breakthrough",
    deepRelay: "04 · Multi-Decade Scientific Relay",
    deepLimits: "Honest Scientific Limits",
    deepOpenQ: "Open Question for Young Explorers",
    deepRelatedKB: "Linked 60-Term Dictionary Entries (Click to Read)",
    deepToProposal: "Draft a Research Proposal From This Question",
    deepSource: "Read Official NobelPrize.org Source",
    quickBreakthrough: "Breakthrough Summary",
    quickAskPrompt: "Push this further: what bottleneck held earlier researchers back, and what single variable would you test next?",

    passEyebrow: "ANONYMOUS EXPLORER PASSPORT · ZERO PII",
    passTitle: "Your Archive, Postcard Studio & Clinic Submission",
    passSub: "No accounts, no real names, no leaderboards. Turn your structured question into a collectible 3:4 PNG postcard and submit anonymously to our Feishu / Email Question Clinic.",
    passIdKicker: "Anonymous Explorer ID",
    passCopySync: "Copy Portable Sync Code",
    passStatSolved: "2026 Instruments Solved",
    passStatSkins: "Field Skins Unlocked",
    passStatSparks: "Sparks Completed",
    passPrivacyNote: "Strict Zero-PII Safeguarding: automated front- and back-end filters strip accidental phone numbers or email addresses before any inquiry leaves your browser.",
    lblSyncImport: "Restore Progress From Another Device (Paste NQ2- Code)",
    syncPlaceholder: "Paste NQ2-... sync code",
    btnImportSync: "Restore Progress",
    relicKicker: "ARCHIVE RELICS & FIELD SKINS",
    relicTitle: "Six Scientific Artifacts Earned Through Reasoning",
    btnPassOpenVault: "Open Skin Vault",
    relicLocked: "Solve the matching 2026 lab to earn this artifact",

    propEyebrow: "ANTI-AI INQUIRY COACH · REAL QUESTIONS",
    propTitle: "One-Page Youth Research Proposal Workbench",
    propSub: "Move beyond one-line prompts AI answers in seconds. Outline your observation, prior checks, exact stuck point, testable comparison, and honest limits.",
    lblPropTitle: "Proposal Title (Phrase as a genuine question)",
    phPropTitle: "e.g., How do IceCube physicists separate cosmic neutrino tracks from volcanic ash dust layers in Antarctic ice?",
    lblPropCat: "Scientific Field",
    lblPropPhenomenon: "1. Concrete Phenomenon or Puzzle Observed",
    phPropPhenomenon: "Describe the specific observation from an instrument, deep read, or daily life that surprised you...",
    lblPropPrior: "2. Clues & Variables Already Checked",
    phPropPrior: "List what you already looked up or tested so your question starts past textbook basics...",
    lblPropStuck: "3. Exact Stuck Point (Where the Real Question Lives)",
    phPropStuck: "Where do two plausible explanations clash, or which causal link is still missing?",
    lblPropTest: "4. Simple Controlled Check or Evidence Plan",
    phPropTest: "Which single variable would you vary, and what baseline would you compare it against?",
    lblPropLimit: "5. Honest Boundaries (What This Check Cannot Prove Yet)",
    phPropLimit: "Note model simplifications or real-world complexities left outside your test...",
    btnGenPostcard: "Generate Inquiry Postcard (PNG)",
    btnSubmitClinic: "Submit Anonymously to Clinic",
    btnExportMd: "Export Proposal (.md)",
    rubricSelfKicker: "4-DIMENSION NON-RANKING SELF-CHECK RUBRIC",
    coachTitle: "Real-Time Inquiry Coach",
    coachReady: "Sharp, disciplined inquiry! Clear enough to earn a thoughtful 15-minute note from a university researcher.",
    coachNeed: "Strengthen the remaining checks below to lift this from a quick search prompt into a genuine research question:",
    coachItems: ["Observation", "Prior Check", "Stuck Point", "Testable Plan", "Honest Limits"],
    submitNoteDefault: "Dual-channel delivery: forwards automatically to our Feishu Bitable & dedicated Clinic inbox when Cloudflare Worker secrets are bound, and always generates a shareable PNG postcard + pre-filled email dispatch.",

    pcEyebrow: "3:4 COLLECTIBLE POSTCARD · LONG-PRESS TO SAVE ON MOBILE",
    pcTitle: "Your Youth Inquiry Postcard Is Ready",
    pcTip: "On mobile or WeChat, long-press the card below to save or share with teachers and parents. On desktop, click Download PNG.",
    pcDownload: "Download High-DPI PNG",
    pcMailto: "Send via Dedicated Email Client",
    pcCopyText: "Copy Anonymized Text",
    pcPiiWarn: "Privacy shield: suspected phone number or email text was automatically redacted to protect minor privacy.",

    schEyebrow: "SCHOLARS · VERIFICATION · UNESCO OPEN SCIENCE",
    schTitle: "Built for Youth Curiosity—Rigorous Enough for Professors & UNESCO",
    schSub: "Nobel Quest enforces zero AI-invented claims, dual-layer zero-PII child safeguarding, primary-source attribution to NobelPrize.org, open CC BY-NC-SA 4.0 licensing, and public scientific errata.",
    btnGoEducators: "Open Study Circles & 4×45-Min Teacher Kit →",
    clinicEyebrow: "15-MINUTE ASYNC SCHOLAR QUESTION CLINIC",
    clinicTitle: "Low-Friction Co-Creation for Busy University Professors & Laureates",
    clinicSub: "Student inquiries pass through our structured One-Page Proposal Coach and automatic PII scrubber before entering our Feishu/Email triage queue. Volunteer scholars need no livestreams—just 15 minutes per quarter to leave a brief spark on 1–2 standout youth questions. The 4 cards badged below are transparent Demo Seed Examples.",
    btnWriteFromClinic: "Draft My Question Postcard",
    demoSeedTag: "Demo Seed Example",
    localDraftTag: "Anonymized Submission",
    clinicStatusSeed: "Status: Transparent demo seed illustrating our Observation → Prior Check → Stuck Point format (zero fabricated professor replies).",
    clinicStatusLocal: "Status: Anonymized and saved in your Clinic queue. Export PNG postcard or relay via Feishu/Email.",
    ledgerEyebrow: "PRIMARY-SOURCE ATTRIBUTION LEDGER",
    ledgerTitle: "Verified 2026 Nobel Fact-Check & Source Table",
    ledgerSub: "Every 2026 laureate, institutional affiliation, and official citation links directly to primary press releases on NobelPrize.org.",
    ledgerSpoilerNotice: "Anti-spoiler shield active: you still have unsolved 2026 labs. Teachers, parents, and scholars may expand the verified primary-source ledger below.",
    ledgerRevealBtn: "I am a Teacher / Scholar — Expand 2026 Attribution Ledger",
    ledgerCols: ["Date", "Field", "Laureates & Affiliations", "Official Citation", "Primary Source"],

    policySafeTitle: "Child Safeguarding & Dual-Layer Zero-PII Architecture",
    policySafeEyebrow: "CHILD SAFEGUARDING & ZERO-PII",
    policySafeItems: [
      "Zero mandatory sign-up, zero real names, zero emails, phone numbers, or school geolocation. Anonymous IDs (NQ-XXXX) stay strictly local.",
      "Automated front- and back-end PII scrubbers strip accidental phone numbers or email addresses from student text before delivery.",
      "Zero public leaderboards, zero streak anxiety, zero advertisements, and zero paywalls—protecting intrinsic curiosity for ages 11–18.",
      "Scholar Question Clinics operate strictly asynchronously via anonymized text/audio sparks—never direct unmoderated 1-on-1 adult–minor messaging."
    ],
    policyOpenTitle: "Open Educational Resource & UNESCO IDSSD Alignment",
    policyOpenEyebrow: "OPEN LICENSE · CC BY-NC-SA 4.0",
    policyOpenItems: [
      "Original text, 18 annotated SVG scientific diagrams, 6 tactile lab instruments, 4×45-min lesson plans, and 12 discussion cards are shared under CC BY-NC-SA 4.0.",
      "Official Nobel laureate names and citations are referenced strictly for non-profit education with direct NobelPrize.org links. Independent from the Nobel Foundation.",
      "Zero external render-blocking font dependencies—instant load across low-bandwidth school networks worldwide, with a public scientific errata channel.",
      "Pedagogy aligns with the UNESCO International Decade of Sciences for Sustainable Development (IDSSD): open science literacy, evidence discipline, and interdisciplinary inquiry."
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
    vaultSub: "All 5 core aesthetic worlds are free anytime. Solve each 2026 instrument lab to permanently unlock its signature Field Skin—or tap '6s Preview' to try any locked skin live.",
    vaultEquipped: "Active",
    vaultEquip: "Equip Skin",
    vaultPreview: "6s Preview",
    vaultSolveToUnlock: "Solve Lab to Unlock",

    kbEyebrow: "60-TERM VERIFIED KNOWLEDGE BASE · NO-SPOILER COMPANION",
    kbTitle: "Youth Science Dictionary & Socratic Guide",
    kbSub: "60 plain-language science concepts for ages 11–18. Instant definitions—and strict zero-spoiler clues whenever you ask about an active 2026 lab.",
    kbInputPh: "Search a term (neutrino, chirality, CRISPR) or ask for a clue...",
    kbSend: "Ask",
    kbWelcome: "Welcome! Filter any field below to browse all 60 verified science terms, or ask about a word that tripped you up. For unsolved 2026 labs, I give Socratic nudges and never spoil the answer.",
    kbPromptChips: ["neutrino", "chirality", "attosecond", "CRISPR", "give me a clue"],
    kbAnalogyPrefix: "Everyday analogy: ",

    footStatement: "Nobel Quest · Non-Profit Youth Science Initiative · CC BY-NC-SA 4.0 · Independent from the Nobel Foundation",
    footEducators: "Open Study Circles & Teacher Kit",
    footScholars: "2026 Fact-Check & Safeguarding",
    footKB: "Open 60-Term Dictionary",
    footErrata: "Report Scientific Errata",

    toastSyncCopied: "Portable sync code copied! Paste it on another device to restore progress with zero login.",
    toastSyncImported: (n) => `Progress restored! Synced ${n}/6 solved mysteries.`,
    toastSyncInvalid: "Invalid sync code. Please paste the full NQ2- code.",
    toastMdExported: "Downloaded your One-Page Research Proposal (.md)!",
    toastPostcardCopied: "Anonymized inquiry text copied to clipboard!",
    toastClinicSavedRemote: "Delivered cleanly through Zero-PII firewall to Feishu Bitable / Clinic Email!",
    toastClinicSavedLocal: "Anonymized & saved! Opening your Postcard PNG & Email dispatch modal.",
    toastPropEmpty: "Please enter at least a proposal title and observed phenomenon first.",
    toastCircleJoined: (c) => `Switched to anonymous study circle "${c}"`
  }
};

// ============================================================================
// 6 TACTILE 2026 LAB MISSIONS + STAGE 2 FRONTIER CHALLENGES
// ============================================================================
const PEACE_EVIDENCE_ITEMS = [
  { id: "e1", zh: "证物 A · 经保护机制核验的幸存者宣誓证言", en: "Item A · Sworn survivor testimony under witness protection", tagZh: "一手证言", tagEn: "Primary" },
  { id: "e2", zh: "证物 B · 未经核实的匿名传闻与二手转述", en: "Item B · Unverified anonymous rumor passed secondhand", tagZh: "待辨别", tagEn: "Check" },
  { id: "e3", zh: "证物 C · 经交叉比对的广播煽动原始录音存档", en: "Item C · Cross-verified original broadcast incitement archive", tagZh: "客观物证", tagEn: "Primary" },
  { id: "e4", zh: "证物 D · 仅凭情绪推测动机的未经佐证评论", en: "Item D · Emotional opinion guessing motive without proof", tagZh: "待辨别", tagEn: "Check" }
];

const MISSIONS = [
  {
    id: "physics", codeZh: "档案 01", codeEn: "CASE 01",
    domain: { zh: "物理学迷雾", en: "Physics Mystery" },
    fogTitle: { zh: "南极冰下 2,450 米的幽灵信号", en: "The Ghost Signal Under Antarctic Ice" },
    fogHook: {
      zh: "每秒钟有 100 万个杂散粒子从头顶砸下来，真正的宇宙信使 10 天才闪现一次——拖动深度和仰角，把它揪出来！",
      en: "A million noisy sky particles pour down every second while one deep-space messenger arrives every ten days. Tune depth and aiming angle to catch it!"
    },
    brief: {
      zh: "<strong>仪器任务：</strong>先拖动<strong>冰层深度</strong>潜入极清澈的深层古冰，再转动<strong>望远镜仰角</strong>避开每秒百万计的头顶缪子雨；最后<strong>直接点击冰下依次亮起的 3 颗蓝光球</strong>连成一条直线轨迹！",
      en: "<strong>Instrument Goal:</strong> Drag <strong>depth</strong> down into crystal-clear ancient ice, tilt the <strong>aiming angle</strong> to block a million sky muons per second, then <strong>click the 3 glowing Cherenkov spheres</strong> directly on the ice canvas in nanosecond order!"
    },
    defaultCfg: { depth: 200, angle: 60, lockedNodes: [] },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("physics", cfg, lang);
      if (Number(cfg.depth) < 1450) return lang === "zh" ? `深度 ${cfg.depth} 米还是浅层气泡冰（清晰度仅 ${ev.clarity}%）！先往 1,450 米以下深层洁净古冰下潜。` : `At ${cfg.depth}m, trapped bubbles blur light (clarity only ${ev.clarity}%). Drop below 1,450m into ultra-clear glacial ice.`;
      if (Number(cfg.angle) > -15) return lang === "zh" ? `仰角 ${cfg.angle}° 仍被每秒 ${ev.muonNoise.toLocaleString()} 个头顶大气缪子淹没！试试把镜头彻底向下压过地平线（≤ -15°），把整颗地球当天然岩石滤网！` : `At ${cfg.angle}°, ${ev.muonNoise.toLocaleString()} sky muons/s flood the sensors! Tilt BELOW the horizon (≤ -15°) to use solid Planet Earth as a filter.`;
      if ((cfg.lockedNodes || []).length < 3) return lang === "zh" ? `漂亮！地球已经帮你把噪音降到 0/s，宇宙中微子正在从脚下穿上来！请在左侧冰层画面里按顺序点击 #1 → #2 → #3 发光蓝球（或点下方快捷锁定键）重建轨迹！` : `Earth just dropped sky noise to 0/s! Now click glowing spheres #1 → #2 → #3 directly on the ice canvas (or tap Lock Next Sensor) to reconstruct the neutrino track!`;
      return null;
    },
    hint: {
      zh: "小提示：把深度拖到 1,450–2,450 米清澈古冰，把仰角转到负数（比如 -45° 朝下看穿地球），然后依次点击画面上亮起的 #1、#2、#3 蓝光球。",
      en: "Clue: Slide depth past 1,450m, tilt aiming angle negative (e.g., -45° downward through Earth), then click glowing sensors #1, #2, and #3 in order."
    },
    stage2: {
      qZh: "进阶科研追问：南极冰下约 2,000 米其实夹着一层远古火山灰尘埃层。当一颗蓝光光子撞到灰尘绕弯晚到了 40 纳秒，物理学家怎么不让它把宇宙方向算偏？",
      qEn: "Frontier Challenge: Around 2,000m deep sits an ancient volcanic dust band. When a Cherenkov photon scatters off dust and arrives 40 ns late, how do physicists keep it from distorting the cosmic sky angle?",
      optZh: ["只相信最先准时到达的「未散射直射光子」，并对冰层尘埃地图逐层建模修正", "把所有晚到光子直接加倍放大"],
      optEn: ["Weight earliest direct (unscattered) photons heavily and calibrate against a layer-by-layer Antarctic dust map", "Amplify delayed scattered photons twice as strongly"],
      ans: 0,
      expZh: "精准！IceCube 团队用 LED 闪光器先花数年测绘整片南极冰层的尘埃散射地图，再在轨迹重建里给「最早抵达的直射光子」最高权重。",
      expEn: "Spot on! IceCube teams mapped Antarctic ice dust layers using built-in LED flashers and rely primarily on earliest direct photons to reconstruct sharp sky angles."
    },
    artifactTitle: { zh: "南极冰立方光电探测球剖面", en: "IceCube Deep-Ice Optical Sphere" },
    demoMisconception: { zh: "多数探索者第一反应都把望远镜朝天看，亲手把仰角压过地平线看到噪音骤降为 0 时才豁然开朗。", en: "Most tilt the telescope upward first—and gasp when crossing below Earth's horizon drops sky noise from 1,000,000/s to 0/s." }
  },
  {
    id: "medicine", codeZh: "档案 02", codeEn: "CASE 02",
    domain: { zh: "医学迷雾", en: "Medicine Mystery" },
    fogTitle: { zh: "千分之一秒内，只唤醒一颗指定脑细胞", en: "Wake Up One Exact Brain Cell in 1 Millisecond" },
    fogHook: {
      zh: "860 亿个神经元挤在一起：拖动光谱激光与毫秒脉冲频率，看看怎样做到精准唤醒且 0 误伤邻居！",
      en: "86 billion neurons sit elbow-to-elbow: sweep laser wavelength and pulse frequency to fire ONE cell type with zero neighbor spillover!"
    },
    brief: {
      zh: "<strong>仪器任务：</strong>选对能定向装入目标细胞的<strong>生物开关</strong>，拖动<strong>可见光光谱滑块（400–650 nm）</strong>找到它最敏感的波长峰值，再调出既不疲劳过载、又能毫秒节拍放电的<strong>闪光频率（Hz）</strong>！",
      en: "<strong>Instrument Goal:</strong> Choose a cell-specific <strong>control tool</strong>, sweep the <strong>laser wavelength (400–650 nm)</strong> to hit the ion-gate resonance peak, and tune <strong>pulse frequency (Hz)</strong> for crisp spikes without channel fatigue!"
    },
    defaultCfg: { tool: "electrode", wavelength: 620, freq: 0 },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("medicine", cfg, lang);
      if (cfg.tool === "electrode") return lang === "zh" ? "误伤邻居了！通道 2 显示旁边的无辜脑细胞全被金属电极漏电一起电醒，分不清因果。" : "Neighbor spillover! Channel 2 shows electric current jolting innocent neighboring neurons too.";
      if (cfg.tool === "drug") return lang === "zh" ? "扩散太慢了！化学药物需要好几分钟才起效，根本追不上神经元千分之一秒的电信号节奏。" : "Way too slow! Drugs diffuse over minutes while neurons fire in single milliseconds.";
      if (ev.spectralMatch < 80) return lang === "zh" ? `工具选对了，但 ${cfg.wavelength} nm 光波打不开绿藻 ChR2 通道（当前响应仅 ${ev.spectralMatch}%）！往 470 nm 蓝光波段滑动试试。` : `Right switch, wrong color! At ${cfg.wavelength} nm, ChR2 barely responds (${ev.spectralMatch}%). Sweep toward 470 nm blue light!`;
      if (!ev.rhythmOk) return lang === "zh" ? (Number(cfg.freq) === 0 ? "一直持续猛照（0 Hz）会让蛋白光门迅速疲劳失活！把频率调到 10–25 Hz 毫秒脉冲节拍试试。" : `${cfg.freq} Hz 闪得太快超过离子通道复位极限了！回落到 10–25 Hz 试试。`) : (Number(cfg.freq) === 0 ? "Continuous glare (0 Hz) fatigues and closes the gate! Tune to crisp 10–25 Hz pulses." : `${cfg.freq} Hz overdrives the channel's recovery speed—ease back into 10–25 Hz.`);
      return null;
    },
    hint: {
      zh: "小提示：选择「绿藻 ChR2 蓝光开关」，把光谱滑到 470 nm 蓝光附近，再把闪光节拍设在 10–25 Hz 之间。",
      en: "Clue: Select the Pond-Algae ChR2 switch, sweep the spectrum slider near 470 nm blue, and set pulse rhythm between 10 and 25 Hz."
    },
    stage2: {
      qZh: "进阶科研追问：470 nm 蓝光穿透生物组织不到 1 毫米就被散射吸收，而 630 nm 红光穿透深得多。想少插深光纤控制大脑深处神经元，科学家正在攻克什么方向？",
      qEn: "Frontier Challenge: 470 nm blue light scatters within 1 mm of brain tissue, whereas 630 nm red light penetrates much deeper. How are scientists tackling deep-brain optical control?",
      optZh: ["改造蛋白质结构，研发对红光/近红外光敏感的新一代红移通道蛋白（如 Chrimson）", "直接把蓝光功率调高一万倍硬穿过去"],
      optEn: ["Protein-engineering red-shifted opsins (like Chrimson) that open under deeper-penetrating red/near-IR light", "Cranking blue laser wattage 10,000× higher despite heat damage"],
      ans: 0,
      expZh: "答对了！硬提功率会烫伤脑组织；通过蛋白工程把感光波段往红光/近红外移动，正是光遗传学最活跃的前沿方向之一。",
      expEn: "Exactly! High wattage overheats living tissue—engineering red-shifted light-gated proteins is a major active frontier in modern optogenetics."
    },
    artifactTitle: { zh: "池塘绿藻蓝光开关结构图", en: "Pond-Algae Blue-Light Gate Diagram" },
    demoMisconception: { zh: "亲手拖着红光滑向 470nm 蓝光、看着通道 1 突然弹出精准锋利尖峰，而通道 2 纹丝不动，最直观地打破了「大水漫灌式控制」误区。", en: "Sweeping from 620 nm red into 470 nm blue and watching Channel 1 snap to life while Channel 2 stays flat makes targeted causality unforgettable." }
  },
  {
    id: "chemistry", codeZh: "档案 03", codeEn: "CASE 03",
    domain: { zh: "化学迷雾", en: "Chemistry Mystery" },
    fogTitle: { zh: "只多出 0.1% 的微小优势，怎么滚雪球变成 99%", en: "How a 0.1% Head Start Snowballs to 99% Purity" },
    fogHook: {
      zh: "先动手旋转 3D 镜像分子验证为什么左右手永远叠不上，再一轮轮推进反应釜，亲眼见证 0.1% 滚雪球冲破 99%！",
      en: "Rotate a 3D mirror molecule to prove left never overlaps right—then step the reactor round by round to watch 0.1% explode past 99%!"
    },
    brief: {
      zh: "<strong>仪器任务：</strong>拖动左侧<strong>3D 旋转滑块</strong>验证镜像分子无法重合；接着选定反应机制、给烧瓶放一丁点<strong>初始微小倾斜（如 50.05%）</strong>，连续点击<strong>「推进下一轮反应 (+1 轮)」</strong>，看曲线怎么冲破 95%！",
      en: "<strong>Instrument Goal:</strong> Drag the <strong>3D rotation dial</strong> to test mirror overlap, then pick a catalyst strategy, seed a microscopic <strong>initial tilt (e.g., 50.05%)</strong>, and step through <strong>reaction rounds (+1 Round)</strong> to surpass 95% purity!"
    },
    defaultCfg: { rot: 25, mech: "achiral", seed: 50.00, rounds: 0 },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("chemistry", cfg, lang);
      if (ev.ee0 <= 0.001) return lang === "zh" ? "初始烧瓶严格 50.00% 对称（零偏差）！哪怕打开自催化也找不到往哪边倒的起点。先把初始左手比例微调到 50.05%（仅多 0.1% 偏差）！" : "Your flask starts at exact 50.00% symmetry—zero seed! Nudge initial Left-hand % slightly above 50.00% (even 50.05% works!).";
      if (cfg.mech === "achiral") return lang === "zh" ? "普通对称催化剂对左右手一视同仁，每跑一轮反而把微小优势稀释掉了！" : "A symmetric catalyst treats left and right equally, diluting your tiny head start away!";
      if (cfg.mech === "linear") return lang === "zh" ? "经典线性一对一复制根本放不大！纯度一直死死卡在起点附近，滚不起雪球。" : "Straight 1-to-1 copying stays nearly flat near the starting seed—no exponential takeoff!";
      if (Number(cfg.rounds) < 4 || ev.finalEe < 95) return lang === "zh" ? `机制选对了！当前跑了 ${cfg.rounds} 轮，纯度已涨到 ${ev.finalEe}%——再多点几次「推进下一轮反应 (+1 轮)」看它冲破 95%！` : `Right mechanism! After ${cfg.rounds} round(s), purity reached ${ev.finalEe}%—click 'Run +1 Round' to watch the snowball soar past 95%!`;
      return null;
    },
    hint: {
      zh: "小提示：选择「Soai 自催化 + 异手锁定」，把初始左手比例微调到 50.05% 以上，然后连点 5 次「推进下一轮反应」。",
      en: "Clue: Choose Soai Autocatalysis, nudge the seed slider to at least 50.05%, and step through 4–5 rounds."
    },
    stage2: {
      qZh: "进阶科研追问：如果火星探测器在一块岩石样本里测出氨基酸几乎 100% 偏向单一手性（而非 50:50），这能立刻 100% 证明火星上一定有生命吗？",
      qEn: "Frontier Challenge: If a Mars rover detects amino acids with near-100% single-handedness in a rock sample, does that automatically prove life existed on Mars?",
      optZh: ["是极强线索，但不能单独 100% 拍板——因为 Soai 反应已经证明纯无机化学在手性矿物触发下也能自发放大单手性", "只要出现单手性就 100% 一定是外星生物"],
      optEn: ["A compelling biosignature clue, yet not solo proof—since Soai autocatalysis proved non-living chemistry can also amplify chirality", "Single-handedness is 100% guaranteed proof of biology alone"],
      ans: 0,
      expZh: "极佳的科学边界感！正因为 2026 化学奖证明了「无生命试管也能自发放大单一手性」，天体生物学家找地外生命必须结合多重独立证据！",
      expEn: "Brilliant scientific rigor! Because the 2026 Chemistry Prize showed abiotic flasks can amplify homochirality, astrobiologists always require multiple independent lines of evidence."
    },
    artifactTitle: { zh: "1995 年自催化雪崩曲线手稿", en: "1995 Snowball Amplification Curve" },
    demoMisconception: { zh: "亲手把种子留在 50.00% 跑不动、只要轻轻一推到 50.05% 就瞬间雪崩到 99%+，比背十页化学公式都震撼。", en: "Seeing 50.00% stay dead flat while a whisper of 50.05% explodes past 99% beats memorizing ten textbook pages." }
  },
  {
    id: "literature", codeZh: "档案 04", codeEn: "CASE 04",
    domain: { zh: "文学迷雾", en: "Literature Mystery" },
    fogTitle: { zh: "两千六百年前的残诗，空白处该怎么写", en: "A 2,600-Year Poem Is Torn—What Belongs in the Gaps?" },
    fogHook: {
      zh: "对比 AI 补全与冷冰冰脚注，再亲手点击古希腊纸莎草上 3 处被虫蛀出的缺口，感受沉默怎么替时间说话。",
      en: "Compare smooth AI filler against dry notes—then click the 3 worm-eaten holes directly on Sappho's papyrus to feel how silence speaks."
    },
    brief: {
      zh: "<strong>编辑台任务：</strong>切换<strong>残片处理方式</strong>对比 AI 补全与诚实留白；选中「诚实方括号留白」后，<strong>直接在左侧纸莎草上点击全部 3 处虚线残缺处</strong>放上方括号 `[   ]`，并尝试突破传统论文文体！",
      en: "<strong>Editorial Goal:</strong> Compare smooth AI filler, dry footnotes, and honest brackets; then <strong>click all 3 dashed gaps directly on the papyrus canvas</strong> to place `[   ]` and unlock modern hybrid literary form!"
    },
    defaultCfg: { method: "ai_fill", form: "rigid", gaps: [] },
    diagnose(cfg, lang) {
      if (cfg.method === "ai_fill") return lang === "zh" ? "AI 模板塑料感高达 94%！补得越工整顺口，两千六百年的岁月裂痕就越被抹平。" : "94% AI cliché score! Smooth filler erases two and a half millennia of fragile human silence.";
      if (cfg.method === "footnote") return lang === "zh" ? "考证虽严谨，却把一首活生生的古诗关进了冰冷的玻璃说明书里（呼吸感仅 28%）。" : "Technically right, yet locking a living poem inside dry glosses drops poetic breath to 28%.";
      if ((cfg.gaps || []).length < 3) return lang === "zh" ? `已经在纸莎草上标记了 ${(cfg.gaps || []).length}/3 处方括号！请直接点击画布上剩下的虚线缺口（或点下方快捷标记键）把 3 处留白标完整。` : `Placed ${(cfg.gaps || []).length}/3 honest brackets—click the remaining dashed holes on the papyrus canvas (or tap Mark Next Gap)!`;
      if (cfg.form !== "hybrid") return lang === "zh" ? "3 处方括号让沉默活过来了！最后一步：把右侧文体从死板论文切到「诗×随笔×机锋跨文体」看看！" : "All 3 brackets breathe! Final step: switch from strict academic essay to Hybrid Poetry + Essay + Dialogue.";
      return null;
    },
    hint: {
      zh: "小提示：选「诚实方括号留白 [   ]」，点击左侧纸莎草上的 3 个虚线缺口，再把文体切换成「打破边界的跨文体」。",
      en: "Clue: Select Honest Brackets [   ], click all 3 dashed gaps on the papyrus canvas, and pick Modern Hybrid Form."
    },
    stage2: {
      qZh: "进阶思辨挑战：AI 擅长用统计概率把任何句子补得极其顺畅，那么人类作家特意「不写满、留下缺口」的创造力，到底不可替代在哪里？",
      qEn: "Frontier Challenge: AI excels at statistically smooth completion—what makes a human writer's deliberate silence and broken form impossible to automate?",
      optZh: ["它不是为了讨好概率顺滑，而是用真实生命经验与克制，把思考和共情的空间交还给读者", "因为 AI 打字速度还不够快"],
      optEn: ["Restraint rooted in lived experience hands imaginative space back to the reader instead of smoothing away tension", "Because AI cannot generate words fast enough"],
      ans: 0,
      expZh: "透彻！卡森让全世界看见：在内容无限过剩的 AI 时代，懂得克制、诚实面对断裂与未知，反而是最稀缺的文学勇气。",
      expEn: "Spot on! In an age of infinite generated text, Carson shows that restraint and honesty about loss create deeper resonance than seamless filler."
    },
    artifactTitle: { zh: "萨福残片方括号排版页", en: "Sappho Bracketed Papyrus Page" },
    demoMisconception: { zh: "亲手点击纸莎草缺口放上 [   ]、看着塑料感从 94% 掉到 4%，瞬间让孩子体会到「留白」不是没写完，而是高级表达。", en: "Clicking each torn gap and watching the AI cliché meter drop from 94% to 4% lets teens feel why restraint is craft." }
  },
  {
    id: "peace", codeZh: "档案 05", codeEn: "CASE 05",
    domain: { zh: "和平迷雾", en: "Peace Mystery" },
    fogTitle: { zh: "怎么把「没人管的罪行」写进全人类法律", en: "Turning Ignored Crimes Into Global Law" },
    fogHook: {
      zh: "你面前摆着 4 份真假混杂的庭审材料：挑出经得起上诉庭拷问的铁证、剔除传闻并护住证人，铸成历史判例！",
      en: "Four mixed courtroom files sit on your desk: admit solid primary proof, reject hearsay, protect witnesses, and survive the Appeal Stress Test!"
    },
    brief: {
      zh: "<strong>法庭证据台任务：</strong>点击右侧 4 份卷宗，<strong>只采信经得起交叉核验的一手铁证、排除传闻与情绪推测</strong>，并启动<strong>证人安全保护机制</strong>，通过上诉法庭的严格检验！",
      en: "<strong>Tribunal Desk Goal:</strong> Review the 4 files on the right—<strong>admit verified primary proof, exclude rumor/hearsay</strong>, and activate <strong>Witness Protection</strong> so your landmark precedent survives appeal!"
    },
    defaultCfg: { admitted: ["e2"], witness: "open" },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("peace", cfg, lang);
      if (ev.hasHearsay) return lang === "zh" ? "上诉庭驳回了判决！证据包里混入了未经核实的匿名传闻（证物 B）或情绪推测（证物 D），辩方一眼就打穿了证据链——请点掉传闻卷宗！" : "Overturned on appeal! Unverified rumor (Item B) or motive speculation (Item D) poisoned your dossier—click to exclude them!";
      if (!ev.hasPrimary1 || !ev.hasPrimary2) return lang === "zh" ? "证据链还不够厚实！必须把经核验的幸存者宣誓证言（证物 A）与原始广播物证存档（证物 C）同时采信形成交叉铁证。" : "Not airtight yet! You need BOTH sworn survivor testimony (Item A) and verified broadcast archive logs (Item C) corroborating each other.";
      if (!ev.protectedW) return lang === "zh" ? "铁证已齐，但证人安全防线仅 18%！如果不开启严密的证人身份保护，核心亲历者根本不敢出庭作证。" : "Strong files, but witness safety is only 18%! Activate Witness Protection so brave survivors can testify safely.";
      return null;
    },
    hint: {
      zh: "小提示：只选中「证物 A（一手宣誓证言）」和「证物 C（原始广播物证）」，取消勾选 B 和 D，再打开「严密证人安全保护」。",
      en: "Clue: Admit ONLY Item A (sworn testimony) and Item C (verified broadcast archive), exclude Items B & D, and turn ON Witness Protection."
    },
    stage2: {
      qZh: "进阶法理思辨：国际法庭没有自己的警察部队，有时判决执行也并不完美。那为什么一代代法学家仍要花几十年把这些判例写进国际法？",
      qEn: "Frontier Challenge: International courts have no standing police force and enforcement is imperfect—why do jurists spend decades building legal precedents anyway?",
      optZh: ["判例为全人类立下不可抵赖的事实与底线标尺，让未来几十年各国法院与公约都能直接援引追责", "因为判决书只写给当年新闻头条看"],
      optEn: ["Precedents lock verified facts and legal standards into global law that future courts and treaties can cite for generations", "Because rulings only matter for that week's news"],
      ans: 0,
      expZh: "深刻！正如挪威诺贝尔委员会所指出的：一个有不完美规则的世界，依然远远胜过只靠强权弱肉强食的无规则世界。",
      expEn: "Deep insight! As the Nobel Committee noted, an imperfect rules-based order still builds real protection against raw impunity."
    },
    artifactTitle: { zh: "国际刑事法庭里程碑判例摘录", en: "International Tribunal Precedent Record" },
    demoMisconception: { zh: "亲手做 4 选 2 证据分拣，让孩子第一次切身理解「正义感」必须靠「程序正义与铁证链」才能真正落地。", en: "Sorting real proof from rumor teaches young minds why moral outrage only becomes lasting justice through strict evidence." }
  },
  {
    id: "economics", codeZh: "档案 06", codeEn: "CASE 06",
    domain: { zh: "经济学迷雾", en: "Economics Mystery" },
    fogTitle: { zh: "物价突然乱跳时，为什么「把规则说清楚」最管用", en: "When Prices Spike, Why Clear Rules Beat Surprise Shocks" },
    fogHook: {
      zh: "能源冲击让物价飙到 7.8%！逐季度制定利率规则并决定要不要向家庭公开说明，看能不能把曲线稳回 2% 且不砸伤就业！",
      en: "An energy shock spikes inflation to 7.8%! Steer policy quarter by quarter and watch real-time household headlines react to your credibility!"
    },
    brief: {
      zh: "<strong>宏观舱任务：</strong>设定本季度的<strong>利率规则</strong>与<strong>公开沟通方式</strong>，连续点击<strong>「推进下一季度 (+3 个月)」</strong>跑完 3–4 轮（Q3→Q12），让通胀稳回 <code>2.0%</code> 绿色目标带，同时守住 93% 以上就业稳健度！",
      en: "<strong>Macro Cabin Goal:</strong> Pick your <strong>rate rule</strong> and <strong>public communication</strong>, then step through <strong>3–4 quarters (Q3→Q12)</strong> to guide inflation back near <code>2.0%</code> while keeping employment ≥ 93%!"
    },
    defaultCfg: {
      rule: "passive",
      comm: "secret",
      history: [{ q: 0, inf: 7.8, jobs: 96, noteZh: "Q0 突发事件：国际能源大涨，物价一下跳到 7.8%，超市开始出现囤货议论！", noteEn: "Q0 Shock: Energy prices spike—inflation jumps to 7.8% and families worry about next month's grocery bills!" }]
    },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("economics", cfg, lang);
      if (ev.stepCount < 3) return lang === "zh" ? `目前只推演了 ${ev.stepCount} 个周期（Q${ev.stepCount * 3}）！调好政策后，点「推进下一季度 (+3 个月)」观察至少 3 轮的预期传导结果。` : `Only ${ev.stepCount} quarter step(s) simulated so far! Click 'Advance +1 Quarter' at least 3 times to see expectations play out.`;
      if (ev.last.jobs < 93) return lang === "zh" ? `就业稳健度掉到了 ${ev.last.jobs}%！突袭猛加息虽然压下了部分物价，却砸伤了工厂与普通家庭的饭碗。点「重置仪器」换更稳健透明的规则试试！` : `Employment fell to ${ev.last.jobs}%! Erratic shock hikes hurt factories and jobs. Reset and try a steady, transparent rule!`;
      if (Math.abs(ev.last.inf - 2.0) > 0.7) return lang === "zh" ? `第 Q${ev.stepCount * 3} 季度通胀仍停在 ${ev.last.inf.toFixed(1)}%（偏离 2% 目标带）！如果只靠保密或不管，家庭预期稳不住。点「重置仪器」，试试「稳健规则 + 公开透明说明」！` : `Inflation sits at ${ev.last.inf.toFixed(1)}% (off the 2% target)! Without clear credible rules, household expectations stay unanchored. Reset and combine Steady Rule + Clear Communication!`;
      return null;
    },
    hint: {
      zh: "小提示：选「尊重预期的稳健规则」+「提前公开讲清楚规则」，点「重置仪器」后连按 3–4 次「推进下一季度」，看通胀如何丝滑滑回 2%！",
      en: "Clue: Choose Steady Rule + Clear Transparent Communication, reset if needed, and advance 3–4 quarters to watch inflation glide calmly to 2%."
    },
    stage2: {
      qZh: "进阶经济思辨：如果手机短视频 5 分钟就能把「下周日用品要涨价」的传言传遍全城，央行靠清晰规则稳住预期面临什么全新挑战？",
      qEn: "Frontier Challenge: When viral short-video rumors can trigger price-hike panic in five minutes, what new challenge does central bank communication face?",
      optZh: ["不仅要规则透明，还要用普通人听得懂的语言长期说到做到，让公众对规则的信任强过短期情绪噪声", "把所有经济数据全部保密不公开"],
      optEn: ["Pairing plain-language transparency with a consistent track record so long-term trust outweighs viral rumor spikes", "Hiding all economic statistics from the public"],
      ans: 0,
      expZh: "洞察很尖锐！把宏观经济学带回「真实的普通人如何接收信息、形成预期」，正是 2026 诺贝尔经济学奖留给这个时代最鲜活的命题。",
      expEn: "Sharp insight! Grounding macro policy in how real households read signals and form expectations is the living core of the 2026 Economics Prize."
    },
    artifactTitle: { zh: "预期锚定稳定曲线图", en: "Expectations Stability Diagram" },
    demoMisconception: { zh: "逐季度看到「超市囤货新闻头条」跟着自己的政策实时变化，孩子们立刻明白为什么「言而有信」本身就是强大的经济力量。", en: "Watching household grocery headlines shift quarter-by-quarter makes policy credibility tangibly real." }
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
const ATLAS_BY_ID = Object.fromEntries(ATLAS_60.map(item => [item.id, item]));
const KB_BY_ID = Object.fromEntries(KB_DATA.map(item => [item.id, item]));
const kbAgent = new NobelQuestAgent(KB_DATA, ATLAS_60);

// ============================================================================
// PERSISTENT STATE (DEFAULT WORLD = COSMIC HORIZON! MIGRATES OLD PROGRESS!)
// ============================================================================
function randomPassId() {
  const prefixes = ["ICE", "OPT", "CHI", "SAP", "LAW", "MAC"];
  return `NQ-${prefixes[Math.floor(Math.random() * prefixes.length)]}-${1000 + Math.floor(Math.random() * 9000)}`;
}

function loadState() {
  const base = {
    lang: DEFAULT_LANG === "en" ? "en" : "zh",
    world: "cosmic",
    weather: "calm",
    view: "explore",
    activeMission: "physics",
    passId: randomPassId(),
    solved: [],
    stage2Solved: {},
    sparksDone: {},
    circleCode: "LAB-2026",
    localInquiries: [],
    ledgerUnlockedManual: DEFAULT_LANG === "en"
  };
  try {
    const raw35 = localStorage.getItem(STORAGE_KEY);
    if (raw35) {
      const p = JSON.parse(raw35);
      if (p && typeof p === "object") {
        const merged = { ...base, ...p };
        merged.lang = DEFAULT_LANG === "en" ? "en" : (p.lang === "en" ? "en" : "zh");
        if (!getWorldMeta(merged.world)) merged.world = "cosmic";
        if (!WEATHER_MODES.some(w => w.id === merged.weather)) merged.weather = "calm";
        if (!Array.isArray(merged.solved)) merged.solved = [];
        if (!merged.stage2Solved || typeof merged.stage2Solved !== "object") merged.stage2Solved = {};
        if (!merged.sparksDone || typeof merged.sparksDone !== "object") merged.sparksDone = {};
        if (!Array.isArray(merged.localInquiries)) merged.localInquiries = [];
        if (DEFAULT_LANG === "en") merged.ledgerUnlockedManual = true;
        return merged;
      }
    }
    // Migrate solved progress & inquiries from v3.0/v2.3 while promoting world to flagship Cosmic Horizon!
    const legacyRaw = localStorage.getItem("nq_v3_state") || localStorage.getItem("nobel_quest_v23_state");
    if (legacyRaw) {
      const old = JSON.parse(legacyRaw);
      if (old && typeof old === "object") {
        return {
          ...base,
          passId: old.passId || base.passId,
          solved: Array.isArray(old.solved) ? old.solved : [],
          sparksDone: old.sparksDone && typeof old.sparksDone === "object" ? old.sparksDone : {},
          localInquiries: Array.isArray(old.localInquiries) ? old.localInquiries : [],
          world: "cosmic"
        };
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

function cloneDefaultCfg(m) {
  return JSON.parse(JSON.stringify(m.defaultCfg));
}

const state = loadState();
const proposal = loadProposal();

const runtime = {
  labCfgs: Object.fromEntries(MISSIONS.map(m => [m.id, cloneDefaultCfg(m)])),
  hintStep: Object.fromEntries(MISSIONS.map(m => [m.id, 0])),
  sparkTab: "timeless",
  atlasDepth: "all",
  atlasCat: "all",
  atlasQuery: "",
  atlasExpanded: false,
  kbCat: "all",
  kbMessages: [],
  drawerOpen: false,
  previewTick: null,
  previewReturnWorld: null,
  previewSkinName: "",
  previewRemain: 0,
  canvasTick: 0,
  lastPostcardPng: ""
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

function errataUrlFor(contextTitle) {
  const base = (window.NOBEL_QUEST_CONFIG && window.NOBEL_QUEST_CONFIG.errataRepoUrl) || "https://github.com/vivienchen528/nobel-quest/issues/new?labels=scientific-errata";
  return `${base}&title=${encodeURIComponent(`[Scientific Errata] ${contextTitle}`)}`;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3400);
}

// ============================================================================
// INLINE CLICKABLE SCIENTIFIC TERM AUTO-LINKER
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
    if (runtime.previewRemain <= 0) clearPreview(true);
    else updatePreviewBanner();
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
  document.getElementById("worldPills").innerHTML = STARTER_WORLDS.map(w => {
    const active = state.world === w.id;
    return `<button type="button" class="pole-btn ${active ? "active" : ""}" data-set-world="${w.id}" title="${esc(L === "zh" ? w.moodZh : w.moodEn)}">
      <span class="pole-dot" style="background:${w.dot}"></span>
      <span>${esc(L === "zh" ? w.zh : w.en)}</span>
    </button>`;
  }).join("");

  document.getElementById("weatherPills").innerHTML = WEATHER_MODES.map(w => {
    const active = state.weather === w.id;
    return `<button type="button" class="wx-btn ${active ? "active" : ""}" data-set-weather="${w.id}">${esc(L === "zh" ? w.zh : w.en)}</button>`;
  }).join("");

  const vb = document.getElementById("lblVaultBtn");
  const activeField = FIELD_SKINS.find(f => f.id === state.world);
  vb.textContent = activeField
    ? `${L === "zh" ? activeField.zh : activeField.en} · ${state.solved.length}/6`
    : t().vaultBtn(state.solved.length);
}

// ============================================================================
// VIEW NAVIGATION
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
// FIVE DISTINCT HERO ARCHITECTURES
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

  // 1. Airy Daylight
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

  // 2. Botanical Celadon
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

  // 3. Nocturne Academia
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

  // 4. Cosmic Horizon (Flagship Default!)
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

  // 5. Studio Riso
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

  const innerArt = ENGRAVINGS[active.id].replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");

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
// TACTILE INSTRUMENT BOSS LABS (SLIDERS, DIRECT CANVAS CLICKS & STAGE 2)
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

function renderLabHudAndCue(m, cfg) {
  const ev = evaluateLabState(m.id, cfg, state.lang);
  document.getElementById("labHud").innerHTML = ev.hud.map(c => `
    <div class="hud-cell">
      <span class="hud-lbl">${esc(c.lbl)}</span>
      <span class="hud-val ${c.cls}">${esc(c.val)}</span>
    </div>
  `).join("");
  const wrap = document.getElementById("labCanvasWrap");
  const cue = document.getElementById("labCanvasCue");
  if (ev.cue) {
    wrap.classList.add("interactive");
    cue.textContent = ev.cue;
    cue.style.display = "block";
  } else {
    wrap.classList.remove("interactive");
    cue.style.display = "none";
  }
  return ev;
}

function renderLabControlsMarkup(m, cfg, ev) {
  const zh = state.lang === "zh";
  if (m.id === "physics") {
    return `
      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "1. 下潜深度（避开浅冰气泡）" : "1. Sensor Array Depth (Clear Ice)"}</span>
          <span class="slider-readout" id="rdDepth">-${cfg.depth} m</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="depth" min="100" max="2500" step="50" value="${cfg.depth}" />
        <div class="slider-scale"><span>-100m</span><span>-1,450m</span><span>-2,500m</span></div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "2. 望远镜观测仰角（+天空 / -穿地球）" : "2. Telescope Aiming Angle (+Sky / -Earth)"}</span>
          <span class="slider-readout" id="rdAngle">${Number(cfg.angle) > 0 ? "+" : ""}${cfg.angle}°</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="angle" min="-90" max="90" step="5" value="${cfg.angle}" />
        <div class="slider-scale"><span>-90° (${zh ? "正下方地球" : "Through Earth"})</span><span>0°</span><span>+90° (${zh ? "头顶天空" : "Sky"})</span></div>
      </div>

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "3. 捕捉直线切伦科夫蓝光轨迹" : "3. Reconstruct Cherenkov Blue Track"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${ev.readyToTrack ? "active" : ""}" id="btnPhysicsLockNext" ${!ev.readyToTrack || ev.lockedCount >= 3 ? "disabled" : ""}>
            ${ev.lockedCount >= 3
              ? (zh ? "已锁定全部 3 颗蓝光球 ✓" : "All 3 Sensors Locked ✓")
              : (ev.readyToTrack
                  ? (zh ? `快捷锁定第 #${ev.lockedCount + 1} 颗蓝光球（或直接点左侧冰层）` : `Lock Sensor #${ev.lockedCount + 1} (or Click Canvas)`)
                  : (zh ? "先调深层古冰 + 朝下穿地后解锁轨迹" : "Drop Deep + Aim Through Earth First"))}
          </button>
        </div>
      </div>
    `;
  }

  if (m.id === "medicine") {
    return `
      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "1. 选择神经控制方式" : "1. Select Neural Control Tool"}</span>
        <div class="ctrl-opts">
          ${[
            ["electrode", zh ? "金属微电极" : "Metal Electrode"],
            ["drug", zh ? "化学药物" : "Chemical Drug"],
            ["chr2", zh ? "池塘绿藻 ChR2 光开关" : "Pond-Algae ChR2 Gate"]
          ].map(([v, l]) => `<button type="button" class="ctrl-btn ${cfg.tool === v ? "active" : ""}" data-ctrl-key="tool" data-ctrl-val="${v}">${esc(l)}</button>`).join("")}
        </div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "2. 可见光激光波长（扫光谱找峰值）" : "2. Laser Wavelength Spectrum"}</span>
          <span class="slider-readout" id="rdWave">${cfg.wavelength} nm</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="wavelength" min="400" max="650" step="5" value="${cfg.wavelength}" />
        <div class="spectrum-bar"></div>
        <div class="slider-scale"><span>400nm</span><span>470nm (${zh ? "蓝" : "Blue"})</span><span>550nm</span><span>650nm</span></div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "3. 激光闪光脉冲频率（0 Hz = 持续猛照）" : "3. Optical Pulse Frequency (0 Hz = Continuous)"}</span>
          <span class="slider-readout" id="rdFreq">${Number(cfg.freq) === 0 ? (zh ? "持续照射" : "Continuous") : `${cfg.freq} Hz`}</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="freq" min="0" max="60" step="2" value="${cfg.freq}" />
        <div class="slider-scale"><span>0 Hz</span><span>16 Hz</span><span>60 Hz</span></div>
      </div>
    `;
  }

  if (m.id === "chemistry") {
    return `
      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "1. 旋转左侧 3D 左手分子（试试能不能跟右手重合）" : "1. Rotate 3D Left-Hand Molecule"}</span>
          <span class="slider-readout" id="rdRot">${cfg.rot}°</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="rot" min="0" max="360" step="10" value="${cfg.rot}" />
      </div>

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "2. 选择反应催化机制" : "2. Choose Catalytic Mechanism"}</span>
        <div class="ctrl-opts">
          ${[
            ["achiral", zh ? "普通对称催化" : "Symmetric"],
            ["linear", zh ? "线性一对一复制" : "Linear 1:1"],
            ["autocat", zh ? "Soai 自催化 + 异手锁定" : "Soai Autocatalysis"]
          ].map(([v, l]) => `<button type="button" class="ctrl-btn ${cfg.mech === v ? "active" : ""}" data-ctrl-key="mech" data-ctrl-val="${v}">${esc(l)}</button>`).join("")}
        </div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "3. 初始左手微弱偏差种子（50.00% = 完全对称）" : "3. Initial Left-Hand Seed Imbalance"}</span>
          <span class="slider-readout" id="rdSeed">${Number(cfg.seed).toFixed(2)}%</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="seed" min="50" max="50.5" step="0.05" value="${cfg.seed}" />
        <div class="slider-scale"><span>50.00% (${zh ? "零种子" : "None"})</span><span>50.05%</span><span>50.50%</span></div>
      </div>

      <div class="ctrl-group">
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn active" id="btnChemStep" ${Number(cfg.rounds) >= 5 ? "disabled" : ""}>
            ${Number(cfg.rounds) >= 5
              ? (zh ? "已完成 5 轮级联反应" : "5 Cascade Rounds Complete")
              : (zh ? `推进下一轮反应 (+1 轮 · 当前第 ${cfg.rounds}/5 轮)` : `Run +1 Reaction Round (${cfg.rounds}/5)`)}
          </button>
        </div>
      </div>
    `;
  }

  if (m.id === "literature") {
    const gaps = cfg.gaps || [];
    return `
      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "1. 古希腊纸莎草缺字处怎么处理" : "1. How to Handle Torn Papyrus Gaps"}</span>
        <div class="ctrl-opts">
          ${[
            ["ai_fill", zh ? "AI 丝滑补全" : "Smooth AI Fill"],
            ["footnote", zh ? "纯字词脚注" : "Dry Footnotes"],
            ["brackets", zh ? "诚实方括号留白 [   ]" : "Honest Brackets [   ]"]
          ].map(([v, l]) => `<button type="button" class="ctrl-btn ${cfg.method === v ? "active" : ""}" data-ctrl-key="method" data-ctrl-val="${v}">${esc(l)}</button>`).join("")}
        </div>
      </div>

      ${cfg.method === "brackets" ? `
        <div class="ctrl-group">
          <span class="ctrl-label">${zh ? "2. 在左侧残片标出 3 处诚实留白" : "2. Mark All 3 Torn Gaps on Papyrus"}</span>
          <div class="ctrl-opts">
            <button type="button" class="ctrl-btn active" id="btnLitMarkGap" ${gaps.length >= 3 ? "disabled" : ""}>
              ${gaps.length >= 3
                ? (zh ? "3 处方括号留白已全部标出 ✓" : "All 3 Brackets Placed ✓")
                : (zh ? `快捷标记第 #${gaps.length + 1} 处空白（或直接点左侧纸莎草）` : `Mark Gap #${gaps.length + 1} (or Click Papyrus)`)}
            </button>
          </div>
        </div>
      ` : ""}

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "3. 选择当代呈现文体" : "3. Choose Literary Form"}</span>
        <div class="ctrl-opts">
          ${[
            ["rigid", zh ? "按老规矩写标准论文" : "Strict Academic Essay"],
            ["hybrid", zh ? "打破边界：诗 × 随笔 × 机锋对话" : "Hybrid: Poetry × Essay × Dialogue"]
          ].map(([v, l]) => `<button type="button" class="ctrl-btn ${cfg.form === v ? "active" : ""}" data-ctrl-key="form" data-ctrl-val="${v}">${esc(l)}</button>`).join("")}
        </div>
      </div>
    `;
  }

  if (m.id === "peace") {
    const adm = cfg.admitted || [];
    return `
      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "1. 点击分拣 4 份庭审材料（只采信一手铁证、排除传闻）" : "1. Triage 4 Courtroom Files (Admit Primary Proof, Exclude Hearsay)"}</span>
        <div class="evidence-grid">
          ${PEACE_EVIDENCE_ITEMS.map(item => {
            const on = adm.includes(item.id);
            return `<button type="button" class="evidence-item ${on ? "admitted" : ""}" data-toggle-evidence="${item.id}">
              <span class="evidence-tag">${on ? (zh ? "✓ 已采信入卷" : "✓ ADMITTED") : (zh ? "○ 已排除" : "○ EXCLUDED")}</span>
              <span style="font-size:12px;line-height:1.45;">${esc(zh ? item.zh : item.en)}</span>
            </button>`;
          }).join("")}
        </div>
      </div>

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "2. 证人出庭安全保护协议" : "2. Witness Safety Protocol"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.witness === "open" ? "active" : ""}" data-ctrl-key="witness" data-ctrl-val="open">${zh ? "无保护公开露面" : "Unprotected Public Hearing"}</button>
          <button type="button" class="ctrl-btn ${cfg.witness === "protect" ? "active" : ""}" data-ctrl-key="witness" data-ctrl-val="protect">${zh ? "启动严密证人安全保护" : "Activate Strict Witness Protection"}</button>
        </div>
      </div>
    `;
  }

  // economics
  const last = ev.last;
  return `
    <div class="ticker-box">
      <strong style="color:var(--accent);">${zh ? "家庭新闻头条：" : "Household Ticker: "}</strong>
      ${esc(zh ? last.noteZh : last.noteEn)}
    </div>

    <div class="ctrl-group">
      <span class="ctrl-label">${zh ? "1. 设定本季度稳物价利率规则" : "1. Choose Quarterly Rate Stance"}</span>
      <div class="ctrl-opts">
        ${[
          ["passive", zh ? "按兵不动不管" : "Do Nothing"],
          ["erratic", zh ? "毫无征兆暴加息" : "Surprise Shock Hike"],
          ["micro_rule", zh ? "尊重预期的稳健规则" : "Steady Credible Rule"]
        ].map(([v, l]) => `<button type="button" class="ctrl-btn ${cfg.rule === v ? "active" : ""}" data-ctrl-key="rule" data-ctrl-val="${v}">${esc(l)}</button>`).join("")}
      </div>
    </div>

    <div class="ctrl-group">
      <span class="ctrl-label">${zh ? "2. 政策沟通透明度" : "2. Policy Communication"}</span>
      <div class="ctrl-opts">
        <button type="button" class="ctrl-btn ${cfg.comm === "secret" ? "active" : ""}" data-ctrl-key="comm" data-ctrl-val="secret">${zh ? "暗箱保密操作" : "Keep Secret"}</button>
        <button type="button" class="ctrl-btn ${cfg.comm === "anchor" ? "active" : ""}" data-ctrl-key="comm" data-ctrl-val="anchor">${zh ? "提前公开讲清楚规则" : "Explain Transparently"}</button>
      </div>
    </div>

    <div class="ctrl-group">
      <div class="ctrl-opts">
        <button type="button" class="ctrl-btn active" id="btnEconStep" ${ev.stepCount >= 4 ? "disabled" : ""}>
          ${ev.stepCount >= 4
            ? (zh ? "已完成 12 季度推演（可验证或重置）" : "12 Quarters Complete (Verify or Reset)")
            : (zh ? `推进下一季度 (+3 个月 · 当前 Q${ev.stepCount * 3})` : `Advance +1 Quarter (Currently Q${ev.stepCount * 3})`)}
        </button>
      </div>
    </div>
  `;
}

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

  const ev = renderLabHudAndCue(m, cfg);
  document.getElementById("labControlsHost").innerHTML = renderLabControlsMarkup(m, cfg, ev);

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
  const s2 = m.stage2;
  const s2Picked = state.stage2Solved[m.id];
  const s2Answered = s2Picked !== undefined;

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

    <div>
      <span class="eyebrow">${esc(copy.labDiagramTitle)}</span>
      <div style="margin-top:10px;">${getPrincipleDiagramSvg(m.id, L)}</div>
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

    <div class="stage2-box">
      <span class="eyebrow">${esc(copy.labStage2Eyebrow)}</span>
      <div style="font-family:var(--display-font);font-size:16.5px;font-weight:600;color:var(--ink);">${esc(L === "zh" ? s2.qZh : s2.qEn)}</div>
      <div class="spark-opts">
        ${(L === "zh" ? s2.optZh : s2.optEn).map((optTxt, idx) => {
          let cls = "";
          if (s2Answered) cls = idx === s2.ans ? "correct" : (idx === s2Picked ? "wrong" : "");
          return `<button type="button" class="spark-opt ${cls}" data-stage2-mission="${m.id}" data-stage2-opt="${idx}">${esc(optTxt)}</button>`;
        }).join("")}
      </div>
      ${s2Answered ? `
        <div style="font-size:13px;line-height:1.68;color:var(--ink);padding-top:6px;">
          ${esc(L === "zh" ? s2.expZh : s2.expEn)}
          <div style="margin-top:8px;">
            <button type="button" class="btn-ghost" style="padding:7px 14px;font-size:12px;" data-seed-proposal-cat="${m.id}" data-seed-proposal-q="${esc(L === "zh" ? s2.qZh : s2.qEn)}">${esc(copy.labStage2Cta)} →</button>
          </div>
        </div>
      ` : ""}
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

    <div class="errata-bar">
      <span>${esc(copy.errataLabel)}</span>
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
        <a href="${esc(dossier.source_url)}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;text-decoration:none;">${esc(copy.labOfficialPress)} ↗</a>
        <a href="${esc(dossier.popular_url)}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;text-decoration:none;">${esc(copy.labOfficialPop)} ↗</a>
        <a href="${esc(errataUrlFor(`2026 ${dossier.cat_label.en}`))}" target="_blank" rel="noopener" style="color:var(--ink-soft);text-decoration:underline;">${esc(copy.errataBtn)}</a>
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
// 30-SECOND CURIOSITY SPARKS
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
// 60-QUESTION DECADE ATLAS (ALL 60 CLICKABLE + BREATHABLE 12-ITEM DEFAULT!)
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
  const moreWrap = document.getElementById("atlasMoreWrap");
  if (!filtered.length) {
    grid.innerHTML = `<div class="surface-card" style="grid-column:1/-1;text-align:center;color:var(--ink-soft);">${esc(copy.atlasEmpty)}</div>`;
    moreWrap.innerHTML = "";
    return;
  }

  // Keep landing page sculptural: show 12 items by default when unfiltered, with 1-click Show All 60!
  const shouldCap = runtime.atlasDepth === "all" && runtime.atlasCat === "all" && !q && !runtime.atlasExpanded && filtered.length > 12;
  const visible = shouldCap ? filtered.slice(0, 12) : filtered;

  grid.innerHTML = visible.map(item => {
    const is2026 = item.year === 2026;
    const sealed = is2026 && !state.solved.includes(item.cat);
    const isDeep = item.depth === "deep" && DEEP_READS_BY_ID[item.id];
    const pillLbl = is2026 ? copy.depthLab : (isDeep ? copy.depthDeep : copy.depthShort);
    const clickAttr = is2026
      ? `data-jump-mission="${item.cat}"`
      : (isDeep ? `data-open-deep="${item.id}"` : `data-open-quick="${item.id}"`);

    return `<article class="atlas-item clickable" ${clickAttr}>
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
             <span style="color:var(--accent);font-weight:600;white-space:nowrap;">${esc(isDeep ? copy.atlasReadDeep : copy.atlasReadQuick)}</span>
           </div>`
      }
    </article>`;
  }).join("");

  if (shouldCap) {
    moreWrap.innerHTML = `<button type="button" class="btn-ghost" id="btnAtlasToggleMore">${esc(copy.atlasShowAll(filtered.length - 12))}</button>`;
  } else if (runtime.atlasDepth === "all" && runtime.atlasCat === "all" && !q && filtered.length > 12) {
    moreWrap.innerHTML = `<button type="button" class="btn-ghost" id="btnAtlasToggleMore">${esc(copy.atlasCollapse)}</button>`;
  } else {
    moreWrap.innerHTML = "";
  }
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
  const diagramHtml = getPrincipleDiagramSvg(item.id, L);

  body.innerHTML = `
    <div class="modal-head">
      <div>
        <span class="eyebrow">${item.year} · ${esc(CAT_LABELS[item.cat][L])} · ${esc(copy.depthDeep)}</span>
        <h3 id="deepModalTitle" style="font-family:var(--display-font);font-size:24px;line-height:1.28;margin-top:6px;">${esc(L === "zh" ? item.title_zh : item.title_en)}</h3>
        <p style="font-size:13px;color:var(--ink-dim);margin-top:4px;">${esc(laureateStr)}</p>
      </div>
      <button type="button" class="modal-close" id="btnCloseDeep" aria-label="Close">×</button>
    </div>

    ${diagramHtml}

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

    <div class="errata-bar">
      <button type="button" class="btn-primary" data-seed-proposal-cat="${item.cat}" data-seed-proposal-q="${esc(L === "zh" ? item.open_question_zh : item.open_question_en)}">${esc(copy.deepToProposal)}</button>
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
        <a href="${esc(item.source_url)}" target="_blank" rel="noopener" style="color:var(--accent);font-size:13px;font-weight:600;text-decoration:none;">${esc(copy.deepSource)} ↗</a>
        <a href="${esc(errataUrlFor(`${item.year} ${item.cat}`))}" target="_blank" rel="noopener" style="color:var(--ink-soft);text-decoration:underline;">${esc(copy.errataBtn)}</a>
      </div>
    </div>
  `;

  document.getElementById("deepModal").classList.add("open");
}

// NEW v3.5: Zero Dead Clicks! All 42 Short Decade Cards open a rich Quick Discovery Modal
function openQuickAtlasModal(id) {
  const item = ATLAS_BY_ID[id];
  if (!item) return;
  const L = state.lang;
  const copy = t();
  const slug = NOBEL_CAT_SLUGS[item.cat] || "physics";
  const officialUrl = `https://www.nobelprize.org/prizes/${slug}/${item.year}/summary/`;
  const matchingTerms = KB_DATA.filter(k => k.cat === item.cat).slice(0, 4);
  const body = document.getElementById("deepModalBody");

  body.innerHTML = `
    <div class="modal-head">
      <div>
        <span class="eyebrow">${item.year} · ${esc(CAT_LABELS[item.cat][L])} · ${esc(copy.depthShort)}</span>
        <h3 id="deepModalTitle" style="font-family:var(--display-font);font-size:23px;line-height:1.3;margin-top:6px;">${esc(L === "zh" ? item.zh : item.en)}</h3>
        <p style="font-size:13px;color:var(--ink-dim);margin-top:4px;">${esc(item.laureates)}</p>
      </div>
      <button type="button" class="modal-close" id="btnCloseDeep" aria-label="Close">×</button>
    </div>

    <div class="step-card">
      <span class="eyebrow">${esc(copy.quickBreakthrough)}</span>
      <p style="margin-top:8px;font-size:14.5px;color:var(--ink);">${linkScienceTerms(L === "zh" ? item.hook_zh : item.hook_en, false)}</p>
      <p style="margin-top:10px;font-size:13px;color:var(--ink-soft);">${esc(copy.quickAskPrompt)}</p>
    </div>

    <div>
      <span class="eyebrow">${esc(copy.deepRelatedKB)}</span>
      <div class="kb-chip-row">
        ${matchingTerms.map(term => `<button type="button" class="kb-chip" data-kb-term="${term.id}">${esc(L === "zh" ? term.term_zh : term.term_en)}</button>`).join("")}
      </div>
    </div>

    <div class="errata-bar">
      <button type="button" class="btn-primary" data-seed-proposal-cat="${item.cat}" data-seed-proposal-q="${esc(L === "zh" ? item.zh : item.en)}">${esc(copy.deepToProposal)}</button>
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
        <a href="${esc(officialUrl)}" target="_blank" rel="noopener" style="color:var(--accent);font-size:13px;font-weight:600;text-decoration:none;">${esc(copy.deepSource)} ↗</a>
        <a href="${esc(errataUrlFor(`${item.year} ${item.cat}`))}" target="_blank" rel="noopener" style="color:var(--ink-soft);text-decoration:underline;">${esc(copy.errataBtn)}</a>
      </div>
    </div>
  `;

  document.getElementById("deepModal").classList.add("open");
}

function closeDeepReadModal() {
  document.getElementById("deepModal").classList.remove("open");
}

// ============================================================================
// VIEW 2: EXPLORER PASSPORT, POSTCARD PNG STUDIO & FEISHU/EMAIL DISPATCH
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

  document.getElementById("btnGenPostcard").textContent = copy.btnGenPostcard;
  document.getElementById("btnSubmitClinic").textContent = copy.btnSubmitClinic;
  document.getElementById("btnExportMd").textContent = copy.btnExportMd;
  document.getElementById("submitStatusNote").textContent = copy.submitNoteDefault;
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
      `# 一页纸少年研究提案：${detectAndScrubPII(proposal.title).clean || "未命名探索"}`,
      `- 匿名探索编号：${state.passId}`,
      `- 探索领域：${catName}`,
      `- 生成平台：诺贝尔探索 (Nobel Quest · CC BY-NC-SA 4.0)`,
      ``,
      `## 1. 观察到的具体现象`,
      detectAndScrubPII(proposal.phenomenon).clean || "（待补充）",
      ``,
      `## 2. 已查阅线索与试过的变量`,
      detectAndScrubPII(proposal.prior).clean || "（待补充）",
      ``,
      `## 3. 真正卡住的地方（核心真问题）`,
      detectAndScrubPII(proposal.stuck).clean || "（待补充）",
      ``,
      `## 4. 我的小型对照检验设想`,
      detectAndScrubPII(proposal.test).clean || "（待补充）",
      ``,
      `## 5. 诚实的结论边界`,
      detectAndScrubPII(proposal.limit).clean || "（待补充）"
    ].join("\n");
  }
  return [
    `# One-Page Youth Research Proposal: ${detectAndScrubPII(proposal.title).clean || "Untitled Inquiry"}`,
    `- Anonymous Explorer ID: ${state.passId}`,
    `- Field: ${catName}`,
    `- Created on: Nobel Quest (CC BY-NC-SA 4.0)`,
    ``,
    `## 1. Concrete Phenomenon Observed`,
    detectAndScrubPII(proposal.phenomenon).clean || "(To be completed)",
    ``,
    `## 2. Prior Clues & Variables Checked`,
    detectAndScrubPII(proposal.prior).clean || "(To be completed)",
    ``,
    `## 3. Exact Stuck Point (Core Question)`,
    detectAndScrubPII(proposal.stuck).clean || "(To be completed)",
    ``,
    `## 4. Simple Controlled Check or Evidence Plan`,
    detectAndScrubPII(proposal.test).clean || "(To be completed)",
    ``,
    `## 5. Honest Boundaries & Limits`,
    detectAndScrubPII(proposal.limit).clean || "(To be completed)"
  ].join("\n");
}

function openPostcardModal(hadPii = false) {
  if (!proposal.title.trim() && !proposal.phenomenon.trim()) {
    showToast(t().toastPropEmpty);
    return;
  }
  const copy = t();
  const dataUrl = renderYouthPostcardPngDataUrl(proposal, state.passId, state.lang, state.world);
  runtime.lastPostcardPng = dataUrl;

  const cleanPayload = {
    passId: state.passId,
    cat: proposal.cat,
    title: detectAndScrubPII(proposal.title).clean.trim(),
    phenomenon: detectAndScrubPII(proposal.phenomenon).clean.trim(),
    prior: detectAndScrubPII(proposal.prior).clean.trim(),
    stuck: detectAndScrubPII(proposal.stuck).clean.trim(),
    test: detectAndScrubPII(proposal.test).clean.trim(),
    limit: detectAndScrubPII(proposal.limit).clean.trim()
  };
  const mailHref = buildClinicMailtoHref(cleanPayload, (window.NOBEL_QUEST_CONFIG || {}).clinicEmail || "", state.lang);

  document.getElementById("postcardModalBody").innerHTML = `
    <div class="modal-head">
      <div>
        <span class="eyebrow">${esc(copy.pcEyebrow)}</span>
        <h3 id="postcardModalTitle" style="font-family:var(--display-font);font-size:22px;margin-top:4px;">${esc(copy.pcTitle)}</h3>
        <p style="font-size:13px;color:var(--ink-soft);margin-top:4px;">${esc(copy.pcTip)}</p>
      </div>
      <button type="button" class="modal-close" id="btnClosePostcard" aria-label="Close">×</button>
    </div>

    ${hadPii ? `<div class="lab-feedback error">${esc(copy.pcPiiWarn)}</div>` : ""}

    <div class="postcard-preview-wrap">
      <img class="postcard-preview-img" id="postcardPreviewImg" src="${dataUrl}" alt="${esc(copy.pcTitle)}" />
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <a class="btn-primary" style="text-decoration:none;" href="${dataUrl}" download="nobel-quest-postcard-${esc(state.passId.toLowerCase())}.png">${esc(copy.pcDownload)}</a>
        <a class="btn-ghost" style="text-decoration:none;" href="${esc(mailHref)}">${esc(copy.pcMailto)}</a>
        <button type="button" class="btn-ghost" id="btnCopyPostcardText">${esc(copy.pcCopyText)}</button>
      </div>
    </div>
  `;

  document.getElementById("postcardModal").classList.add("open");
}

function closePostcardModal() {
  document.getElementById("postcardModal").classList.remove("open");
}

// ============================================================================
// VIEW 3: SCHOLARS, VERIFIED 2026 LEDGER & UNESCO CREDIBILITY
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
      <thead><tr>${copy.ledgerCols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
      <tbody>
        ${NOBEL_2026.map(d => {
          const names = d.laureates.map(l => L === "zh" ? `${l.name_zh}（${l.affiliation_zh}）` : `${l.name} (${l.affiliation})`).join("; ");
          return `<tr>
            <td style="white-space:nowrap;font-family:var(--label-font);font-size:12px;">${esc(d.announcement_date)}</td>
            <td style="white-space:nowrap;font-weight:600;">${esc(d.cat_label[L])}</td>
            <td>${esc(names)}</td>
            <td style="color:var(--ink-soft);">${esc(d.citation[L])}</td>
            <td style="white-space:nowrap;"><a href="${esc(d.source_url)}" target="_blank" rel="noopener">NobelPrize.org ↗</a></td>
          </tr>`;
        }).join("")}
      </tbody>
    `;
  }

  document.getElementById("ledgerErrataBar").innerHTML = `
    <span>${esc(copy.errataLabel)}</span>
    <a href="${esc(errataUrlFor("2026 Fact-Check Ledger"))}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;text-decoration:none;">${esc(copy.errataBtn)}</a>
  `;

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
// VIEW 4: OPEN STUDY CIRCLES & TEACHER PACK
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
// VAULT MODAL & 60-TERM KB DRAWER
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
  const apiUrl = (window.NOBEL_QUEST_CONFIG && window.NOBEL_QUEST_CONFIG.agentApi) || window.NOBEL_QUEST_AGENT_API || "";
  let resp = null;
  if (apiUrl) {
    try {
      const r = await fetch(apiUrl, {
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
  document.getElementById("footErrataLink").textContent = copy.footErrata;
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
// GLOBAL DELEGATED EVENTS (SLIDERS, DIRECT CANVAS CLICKS, POSTCARD & FEISHU)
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
  document.getElementById("postcardModal").addEventListener("click", (e) => {
    if (e.target.id === "postcardModal") closePostcardModal();
  });

  document.getElementById("btnExitPreview").addEventListener("click", () => clearPreview(true));

  // Direct Tactile Canvas Clicks (IceCube Cherenkov Spheres + Sappho Papyrus Gaps)
  document.getElementById("bossCanvas").addEventListener("click", (e) => {
    const m = getActiveMission();
    const cfg = runtime.labCfgs[m.id];
    const res = handleBossCanvasClick(e.currentTarget, m.id, cfg, e.clientX, e.clientY);
    if (res.changed) {
      renderBossLab();
      if (res.autoCheck) handleRunLab();
    } else if (res.wrongOrder) {
      const fb = document.getElementById("labFeedback");
      fb.className = "lab-feedback error";
      fb.textContent = state.lang === "zh"
        ? `请按时间先后顺序点击亮起的蓝球：先点 #${(cfg.lockedNodes || []).length + 1} 号球！`
        : `Click sensors in ascending nanosecond order: click #${(cfg.lockedNodes || []).length + 1} next!`;
    }
  });

  // Live Tactile Instrument Sliders
  document.addEventListener("input", (e) => {
    const slider = e.target.closest("[data-slider-key]");
    if (slider) {
      const m = getActiveMission();
      const cfg = runtime.labCfgs[m.id];
      const key = slider.dataset.sliderKey;
      cfg[key] = Number(slider.value);
      if (m.id === "physics" && (Number(cfg.depth) < 1450 || Number(cfg.angle) > -15)) {
        cfg.lockedNodes = [];
      }
      const ev = renderLabHudAndCue(m, cfg);
      // Update readout badges cleanly without losing slider drag focus!
      if (key === "depth") { const el = document.getElementById("rdDepth"); if (el) el.textContent = `-${cfg.depth} m`; }
      if (key === "angle") { const el = document.getElementById("rdAngle"); if (el) el.textContent = `${cfg.angle > 0 ? "+" : ""}${cfg.angle}°`; }
      if (key === "wavelength") { const el = document.getElementById("rdWave"); if (el) el.textContent = `${cfg.wavelength} nm`; }
      if (key === "freq") { const el = document.getElementById("rdFreq"); if (el) el.textContent = cfg.freq === 0 ? (state.lang === "zh" ? "持续照射" : "Continuous") : `${cfg.freq} Hz`; }
      if (key === "rot") { const el = document.getElementById("rdRot"); if (el) el.textContent = `${cfg.rot}°`; }
      if (key === "seed") { const el = document.getElementById("rdSeed"); if (el) el.textContent = `${Number(cfg.seed).toFixed(2)}%`; }
      // Update physics lock button availability live
      if (m.id === "physics") {
        const lb = document.getElementById("btnPhysicsLockNext");
        if (lb) {
          lb.disabled = !ev.readyToTrack || ev.lockedCount >= 3;
          lb.classList.toggle("active", ev.readyToTrack);
          lb.textContent = ev.readyToTrack
            ? (state.lang === "zh" ? `快捷锁定第 #${ev.lockedCount + 1} 颗蓝光球（或直接点左侧冰层）` : `Lock Sensor #${ev.lockedCount + 1} (or Click Canvas)`)
            : (state.lang === "zh" ? "先调深层古冰 + 朝下穿地后解锁轨迹" : "Drop Deep + Aim Through Earth First");
        }
      }
      drawActiveBossCanvas();
      return;
    }

    if (e.target && e.target.id === "atlasSearchInput") {
      runtime.atlasQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderAtlasSection();
      const el = document.getElementById("atlasSearchInput");
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    }
  });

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
    runtime.labCfgs[m.id] = cloneDefaultCfg(m);
    renderBossLab();
  });

  // Cross-view & Utility Buttons
  document.getElementById("btnFootEducators").addEventListener("click", () => switchView("educators"));
  document.getElementById("btnFootScholars").addEventListener("click", () => switchView("scholars"));
  document.getElementById("btnFootKB").addEventListener("click", () => openKBDrawer());
  document.getElementById("btnGoEducatorsFromScholars").addEventListener("click", () => switchView("educators"));
  document.getElementById("btnWriteFromClinic").addEventListener("click", () => switchView("passport"));
  document.getElementById("btnBackToExplore").addEventListener("click", () => switchView("explore"));
  document.getElementById("btnPrintTeacherPack").addEventListener("click", () => window.print());
  document.getElementById("btnPassOpenVault").addEventListener("click", openVaultModal);

  // Sync Code & Study Circle
  document.getElementById("btnCopySync").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(encodeSyncCode()); } catch (e) {}
    showToast(t().toastSyncCopied);
  });

  document.getElementById("btnImportSync").addEventListener("click", () => {
    try {
      const dec = decodeSyncCode(document.getElementById("syncCodeInput").value);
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

  document.getElementById("btnGenPostcard").addEventListener("click", () => {
    const piiCheck = detectAndScrubPII([proposal.title, proposal.phenomenon, proposal.prior, proposal.stuck, proposal.test, proposal.limit].join(" "));
    openPostcardModal(piiCheck.hadPii);
  });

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

  document.getElementById("btnSubmitClinic").addEventListener("click", async () => {
    if (!proposal.title.trim() || !proposal.phenomenon.trim()) { showToast(t().toastPropEmpty); return; }
    const res = await dispatchInquiryToClinic(proposal, state.passId, state.lang);
    state.localInquiries.unshift({
      id: `local-${Date.now()}`,
      cat: res.payload.cat,
      author: state.passId,
      isSeed: false,
      title: res.payload.title,
      phenomenon: res.payload.phenomenon,
      stuck: res.payload.stuck || res.payload.prior || "—"
    });
    saveState();
    if (res.remoteResult.ok) {
      showToast(t().toastClinicSavedRemote);
    } else {
      showToast(t().toastClinicSavedLocal);
      openPostcardModal(res.hadPii);
    }
  });

  document.getElementById("kbForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.getElementById("kbInput");
    const q = inp.value;
    inp.value = "";
    askKBAgent(q);
  });

  // Document-level Click Delegation
  document.addEventListener("click", async (e) => {
    const worldBtn = e.target.closest("[data-set-world]");
    if (worldBtn) { setWorld(worldBtn.dataset.setWorld); return; }

    const wxBtn = e.target.closest("[data-set-weather]");
    if (wxBtn) { setWeather(wxBtn.dataset.setWeather); return; }

    const pickBtn = e.target.closest("[data-pick-mission]");
    if (pickBtn) { selectMission(pickBtn.dataset.pickMission, false); return; }

    const labTab = e.target.closest("[data-lab-tab]");
    if (labTab) { selectMission(labTab.dataset.labTab, false); return; }

    const jumpBtn = e.target.closest("[data-jump-mission]");
    if (jumpBtn) { closeVaultModal(); selectMission(jumpBtn.dataset.jumpMission, true); return; }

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

    if (e.target.closest("#btnPhysicsLockNext")) {
      const cfg = runtime.labCfgs.physics;
      const ev = evaluateLabState("physics", cfg, state.lang);
      if (ev.readyToTrack && cfg.lockedNodes.length < 3) {
        cfg.lockedNodes.push(cfg.lockedNodes.length + 1);
        renderBossLab();
        if (cfg.lockedNodes.length === 3) handleRunLab();
      }
      return;
    }

    if (e.target.closest("#btnChemStep")) {
      const cfg = runtime.labCfgs.chemistry;
      if (Number(cfg.rounds) < 5) {
        cfg.rounds = Number(cfg.rounds) + 1;
        renderBossLab();
      }
      return;
    }

    if (e.target.closest("#btnLitMarkGap")) {
      const cfg = runtime.labCfgs.literature;
      for (const box of LIT_GAP_BOXES) {
        if (!cfg.gaps.includes(box.id)) { cfg.gaps.push(box.id); break; }
      }
      renderBossLab();
      return;
    }

    const evToggle = e.target.closest("[data-toggle-evidence]");
    if (evToggle) {
      const id = evToggle.dataset.toggleEvidence;
      const adm = runtime.labCfgs.peace.admitted;
      const idx = adm.indexOf(id);
      if (idx >= 0) adm.splice(idx, 1); else adm.push(id);
      renderBossLab();
      return;
    }

    if (e.target.closest("#btnEconStep")) {
      const cfg = runtime.labCfgs.economics;
      cfg.history = computeNextEconQuarter(cfg);
      renderBossLab();
      return;
    }

    const s2Btn = e.target.closest("[data-stage2-mission]");
    if (s2Btn) {
      state.stage2Solved[s2Btn.dataset.stage2Mission] = Number(s2Btn.dataset.stage2Opt);
      saveState();
      renderBossRevealPanel(getActiveMission(), true);
      return;
    }

    const equipBtn = e.target.closest("[data-equip-field]");
    if (equipBtn) { setWorld(equipBtn.dataset.equipField); closeVaultModal(); return; }

    const prevBtn = e.target.closest("[data-preview-field]");
    if (prevBtn) {
      const skin = FIELD_SKINS.find(f => f.id === prevBtn.dataset.previewField);
      if (skin) startSkinPreview(skin);
      return;
    }

    const sparkTab = e.target.closest("[data-spark-tab]");
    if (sparkTab) { runtime.sparkTab = sparkTab.dataset.sparkTab; renderSparksSection(); return; }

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

    if (e.target.closest("#btnAtlasToggleMore")) {
      runtime.atlasExpanded = !runtime.atlasExpanded;
      renderAtlasSection();
      return;
    }

    const openDeep = e.target.closest("[data-open-deep]");
    if (openDeep) { openDeepReadModal(openDeep.dataset.openDeep); return; }

    const openQuick = e.target.closest("[data-open-quick]");
    if (openQuick) { openQuickAtlasModal(openQuick.dataset.openQuick); return; }

    if (e.target.closest("#btnCloseDeep")) { closeDeepReadModal(); return; }
    if (e.target.closest("#btnClosePostcard")) { closePostcardModal(); return; }

    if (e.target.closest("#btnCopyPostcardText")) {
      try { await navigator.clipboard.writeText(buildProposalMarkdown()); } catch (err) {}
      showToast(t().toastPostcardCopied);
      return;
    }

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

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeVaultModal();
      closeDeepReadModal();
      closePostcardModal();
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
