/* ============================================================================
   NOBEL QUEST v4.0 — DUAL-YEAR INTERACTIVE APPLICATION CORE
   Flagship Cosmic Horizon Default · 5 Orthogonal Worlds · 6 Field Skins
   12 Tactile Scientific Instruments (2026 + 2025) + Stage 2 Frontier Challenges
   18 Flagship Deep Reads · 30 Annotated SVG Principle Plates · 60 Clickable Atlas Entries
   Youth Inquiry Postcard PNG Studio + Dual Feishu Bitable / Email Pipeline
   Open Scientific Errata Channel · 72-Term Socratic KB Companion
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
    btnKB: "72词科学词典",
    langToggle: "EN",
    vaultBtn: (n) => `破案解锁皮肤 · ${n}/6`,
    previewBanner: (name, sec) => `正在试穿限定皮肤「${name}」（剩余 ${sec} 秒自动返回）`,
    exitPreview: "立刻返回",

    airyEyebrow: "2026 + 2025 十二大诺奖科学迷雾 · 动手仪器实验台",
    airyH1: "先亲手推演，再揭晓<br/>诺贝尔奖的真相",
    airySub: "这里不背标准答案。12 台涵盖 2026 与 2025 全部诺奖的动手科学仪器——从南极中微子到 2025 物理超导量子穿墙，拖滑块、调仪器、破译后再看完整诺奖档案与原理图解。",
    airyCta: "进入当前实验台",
    airyAltCta: "浏览十年 60 题图谱",

    botEyebrow: "山林静读 · 十二界科学迷雾",
    botH1: "在 AI 秒出答案的时代，留一点时间亲手追问",
    botSub: "轻触任一方青石碑，听见一道真实科学家苦思数十年的问题；慢下来，在 2026 与 2025 仪器实验台上把因果亲手看清。",
    botCta: "走近这座实验台",

    acadEyebrow: "牛津手稿室 · 2026 & 2025 卷宗目录",
    acadH1: "未拆封的科学手稿与实证仪器",
    acadSub: "点击左侧卷宗目录，在暖光书案上检阅迷雾线索，然后走入实验台亲手操作仪器破译。",
    acadCta: "拆封进入实验台",

    cosEyebrow: "光学观测室 · 六重天球星盘 · 12 台动手仪器",
    cosH1: "拨动星盘，锁定你的<br/><strong>下一道科学迷雾</strong>",
    cosSub: "六大学科化作六颗轨道星标。下方已完整开放 2026 迷雾关（6 台）与 2025 热门科学仪器（6 台，含超导量子穿墙），拖滑块、发脉冲，亲手验证诺奖巧思。",
    cosCta: "启动观测实验台",
    cos2025Cta: "直达 2025 诺奖物理：超导穿墙",
    cosAltCta: "探索十年 60 题",

    risoBadge: "豆油墨孔版特辑 · 2026 + 2025 双年仪器卷",
    risoH1: "别让标准答案偷走你的<mark>破案瞬间</mark>",
    risoSub: "把高冷的诺贝尔奖拆成 12 台亲手操盘的科学仪器：从南极冰下 2,450 米到 2025 物理超导芯片，先试错，再惊叹。",
    risoCta: "立刻动手破案",

    statusSealed: "迷雾封印",
    statusSolved: "已破译",
    status2025Open: "2025 实证开放",

    // Tactile Instrument Boss Lab
    labEyebrow: "12 台动手科学仪器 · 2026 迷雾关 (6) + 2025 热门实证 (6)",
    labSecTitle: "拖动仪器、直击画布，亲手复现 2026 与 2025 诺奖破局瞬间",
    labSecSub: "不是枯燥的选择题——在 2026 与 2025 两届诺奖间一键切换：调南极深冰、把超导芯片冻到 0.02 K 触发量子穿墙、定制 MOF 分子旅馆、指挥 FOXP3 免疫维和部队！",
    labYear2026: "2026 迷雾实验关",
    labYear2025: "2025 热门科学仪器",
    labYear2026Tag: "破案解锁皮肤",
    labYear2025Tag: "含物理超导穿墙",
    labPeek2025Show: "边看 2025 原理与档案边做实验",
    labPeek2025Hide: "收起 2025 原理档案（专注实验）",
    labRun: "验证实验结论",
    labHint: "给我一条不剧透线索",
    labReset: "重置仪器",
    labIdleMsg: "动手拖动滑块、调整仪器或点击左侧画布；准备就绪后点击「验证实验结论」。遇到不懂的词随时点右上角打开 72 词词典。",
    labIdleMsg2025: "正在体验 2025 真实诺奖仪器！动手调参复现突破即可点亮徽章；如果想边读原理边做实验，也可直接点上方「边看 2025 原理与档案边做实验」。",
    labSolvedBanner: "迷雾已散！你用真实科学家的思路亲手破译了这道 2026 诺贝尔奖谜题。",
    labSolvedBanner2025: "实验成功！你亲手复现了这道 2025 诺贝尔奖的核心科学机制——下方已完整展开官方核验档案、原理图解与进阶挑战。",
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
    lab2025SolvedToast: (name) => `太棒了！你亲手复现了 2025 诺贝尔${name}奖实验！`,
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
    atlasTitle: "60 道真问题 × 12 台动手仪器 × 18 篇旗舰深读 × 30 幅原理图解",
    atlasSub: "按深度、学科或关键词检索过去十年全部 60 项诺贝尔奖。2026 与 2025 全部 12 项直达动手科学仪器，18 篇旗舰深读含完整图解与接力棒，其余 30 张十年卡也可点开向 72 词伴学助手深挖。",
    filterAll: "全部 60 题",
    filterLab: "动手仪器 (12)",
    filterDeep: "旗舰深读 (18)",
    filterShort: "快读档案 (30)",
    catAll: "全学科",
    searchPlaceholder: "搜关键词：2025、超导、黑洞、量子纠缠、MOF…",
    depthLab: "2026 仪器关",
    depthLab2025: "2025 仪器关",
    depthDeep: "旗舰深读",
    depthShort: "快读档案",
    atlasSealedNote: "2026 迷雾封印中——点此前往仪器实验台亲手破译，解锁得主与完整图解档案。",
    atlasPlay2025: "启动 2025 科学仪器 →",
    atlasReadDeep: "展开深读与图解 →",
    atlasReadQuick: "点开快读与深挖 →",
    atlasShowAll: (rem) => `展开其余 ${rem} 道十年真问题`,
    atlasCollapse: "收起为最新 2026 + 2025（12 题）",
    atlasEmpty: "没有找到匹配的十年谜题，换个关键词或学科试试。",
    deepPuzzle: "01 · 身边谜题",
    deepBottleneck: "02 · 前人卡点",
    deepBreakthrough: "03 · 核心突破",
    deepRelay: "04 · 科学接力棒",
    deepLimits: "诚实的科学边界",
    deepOpenQ: "留给少年的追问",
    deepRelatedKB: "关联 72 词科学词典（点击即查）",
    deepToProposal: "带着这道追问写一页纸提案",
    deepSource: "阅读 NobelPrize.org 官方原文",
    quickBreakthrough: "核心突破摘要",
    quickAskPrompt: "你可以顺着这届诺奖继续追问：这项发现当年最大的前人卡点是什么？如果改变其中一个条件会发生什么？",
    quickAskKB: "向 72 词伴学助手深挖这届诺奖",
    quickPopSource: "官方科普背景",

    // Passport, Proposal Studio & Postcard PNG / Feishu / Email
    passEyebrow: "匿名探索护照 · 零隐私采集",
    passTitle: "你的探索档案、明信片工坊与真问题投递",
    passSub: "无需注册、不收真实姓名或手机号。写好你的真问题后，可一键生成微信可长按保存的 3:4 高清提问明信片，并匿名投递至飞书多维表格与专用学者诊所邮箱。",
    passIdKicker: "匿名探索编号",
    passCopySync: "复制跨设备同步码",
    passStatSolved: "已破译 2026 / 2025 仪器",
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
    phPropTitle: "例如：2025 诺奖超导芯片为什么一定要降到 0.02 K 才能看到量子穿墙？",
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
    schSub: "诺贝尔探索坚持「零 AI 编造、零未成年人隐私采集、开源开放许可与开放同行勘误」。这里完整公开 2026 与 2025 双年 12 项核验总账、儿童保护原则与 15 分钟异步学者提问诊所机制。",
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
    ledgerTitle: "2025 & 2026 诺贝尔奖全部 12 项官方信息与出处核验表",
    ledgerSub: "全站所有 2025 与 2026 获奖人、单位、官方授奖词与新闻稿链接均直接锚定 NobelPrize.org 官方发布，零二手传抄。",
    ledgerSpoilerNotice: "防剧透保护：下方 2025 全部 6 项已直接公开；2026 部分仍受迷雾保护。如果你是教师、家长或学者需要核验 2026 事实出处，可点此一键展开全部 12 项。",
    ledgerRevealBtn: "我是教师 / 学者，一并展开 2026 官方核验行",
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
      "本站原创图文、30 幅科学原理矢量图、12 台双年仪器代码、4×45 分钟教案与 12 张翻转讨论卡遵循 CC BY-NC-SA 4.0 协议开放共享。",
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
    vaultSub: "5 大风格随时免费切换；下面 6 套灵感源自 2026 真实诺奖现场的限定皮肤，每亲手破译一道 2026 仪器关即可永久解锁。未解锁前，也可点「试穿 6 秒」提前体验！",
    vaultEquipped: "正在使用",
    vaultEquip: "换上此皮肤",
    vaultPreview: "试穿 6 秒",
    vaultSolveToUnlock: "去破译解锁",

    // KB Drawer
    kbEyebrow: "72 词核验知识库 · 绝不剧透伴学助手",
    kbTitle: "少年科学词典 & 启发式伴学",
    kbSub: "收录 72 个 11–18 岁听得懂的核心科学概念（全面覆盖 2025 约瑟夫森结/MOF/FOXP3 与 2026 全学科）。查词秒懂，问仪器关只给启发线索！",
    kbInputPh: "搜科学词（如：约瑟夫森结、中微子、MOF、贝尔不等式），或问「给个线索」…",
    kbSend: "提问",
    kbWelcome: "你好！点下方任意学科浏览 72 个核验科学词条，或直接输入看不懂的词（例如「约瑟夫森结」「量子比特」「FOXP3」）。问实验仪器时，我会给启发线索、绝不剧透答案。",
    kbPromptChips: ["约瑟夫森结", "MOF", "FOXP3", "中微子", "贝尔不等式", "给个线索"],
    kbAnalogyPrefix: "生活类比：",

    footStatement: "诺贝尔探索 · 非营利青少年科学公益项目 · CC BY-NC-SA 4.0 · 与诺贝尔基金会无官方隶属关系",
    footEducators: "自由共学与教师共建包",
    footScholars: "2025–2026 事实核验与儿童保护",
    footKB: "打开 72 词科学词典",
    footErrata: "报告科学勘误",

    toastSyncCopied: "跨设备同步码已复制！在另一台设备粘贴即可无账号恢复进度。",
    toastSyncImported: (n) => `进度恢复成功！已同步 ${n} 道破译记录。`,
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
    btnKB: "72-Term Dictionary",
    langToggle: "中文",
    vaultBtn: (n) => `Discovery Skins · ${n}/6`,
    previewBanner: (name, sec) => `Live previewing locked skin "${name}" (${sec}s remaining)`,
    exitPreview: "Return Now",

    airyEyebrow: "2026 + 2025 NOBEL MYSTERIES · 12 TACTILE INSTRUMENTS",
    airyH1: "Operate the Instrument.<br/>Earn the Nobel Truth.",
    airySub: "No textbook memorization here. Twelve real 2026 and 2025 Nobel breakthroughs rebuilt as hands-on instruments—from Antarctic neutrinos to 2025 superconducting quantum tunnelling.",
    airyCta: "Enter Active Instrument",
    airyAltCta: "Browse 60-Question Atlas",

    botEyebrow: "CALM INQUIRY · TWELVE SCIENTIFIC INSTRUMENTS",
    botH1: "When AI answers in one second, take a breath and wonder first.",
    botSub: "Select any stone tablet below to hear a puzzle scientists wrestled with for decades, then step into the 2026 & 2025 tactile labs to test causality with your own hands.",
    botCta: "Step Into This Lab",

    acadEyebrow: "OXFORD ARCHIVE FOLIO · 2026 & 2025 LEDGER",
    acadH1: "Twelve Manuscripts & Live Instruments",
    acadSub: "Choose an entry from the ledger to inspect the mystery under warm lamplight, then enter the instrument desk to experiment firsthand.",
    acadCta: "Unseal & Enter Lab",

    cosEyebrow: "OPTICAL OBSERVATORY · CELESTIAL ASTROLABE · 12 LIVE LABS",
    cosH1: "Align the astrolabe on<br/><strong>your next mystery.</strong>",
    cosSub: "Six Nobel disciplines orbit as selectable star coordinates. Below, operate all 6 sealed 2026 instruments AND all 6 verified 2025 instruments—including superconducting quantum tunnelling!",
    cosCta: "Launch Lab Instrument",
    cos2025Cta: "Try 2025 Physics: Quantum Tunnelling",
    cosAltCta: "Explore 60-Question Atlas",

    risoBadge: "SOY-INK STUDIO EDITION · 2026 + 2025 DUAL-YEAR DECK",
    risoH1: "Don't let spoilers steal the <mark>moment of discovery</mark>.",
    risoSub: "Twelve real 2026 & 2025 breakthroughs reimagined as hands-on detective instruments—from 2,450 m beneath Antarctic ice to a 0.02 K superconducting chip.",
    risoCta: "Crack This Case",

    statusSealed: "Sealed",
    statusSolved: "Solved",
    status2025Open: "2025 Live Lab",

    labEyebrow: "12 TACTILE SCIENTIFIC INSTRUMENTS · 2026 (6) + 2025 (6)",
    labSecTitle: "Drag Sliders. Fire Pulses. Operate Real 2026 & 2025 Nobel Labs.",
    labSecSub: "Switch effortlessly between 2026 Fog-of-War labs and all 6 verified 2025 instruments—cool a Josephson chip to 0.02 K, engineer MOF pores, or balance FOXP3 immune peacekeepers.",
    labYear2026: "2026 Fog-of-War Labs",
    labYear2025: "2025 Featured Labs",
    labYear2026Tag: "Unlocks Field Skins",
    labYear2025Tag: "Includes 2025 Physics",
    labPeek2025Show: "Study 2025 Dossier Alongside Lab",
    labPeek2025Hide: "Hide Dossier (Lab Focus)",
    labRun: "Verify Lab Result",
    labHint: "Spoiler-Free Clue",
    labReset: "Reset Instrument",
    labIdleMsg: "Adjust the live controls or interact directly with the canvas on the left, then click 'Verify Lab Result'. Tap '72-Term Dictionary' anytime for clear science concepts.",
    labIdleMsg2025: "Operating a verified 2025 Nobel instrument! Recreate the breakthrough to earn your badge—or tap 'Study 2025 Dossier Alongside Lab' above to inspect the full diagram and story anytime.",
    labSolvedBanner: "Seal broken! You independently recreated the breakthrough logic behind the 2026 Nobel Prize.",
    labSolvedBanner2025: "Breakthrough recreated! You operated the core mechanism behind this 2025 Nobel Prize—explore the verified dossier, SVG diagram, and Stage 2 challenge below.",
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
    lab2025SolvedToast: (name) => `Brilliant! You recreated the 2025 Nobel Prize in ${name}!`,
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
    atlasTitle: "60 Real Nobel Questions × 12 Tactile Labs × 18 Deep Reads × 30 Plates",
    atlasSub: "Every single card opens: 12 tactile labs (all of 2026 & 2025), 18 Flagship Deep Reads with annotated SVG diagrams, and 30 Quick Dossiers wired into our 72-term guide.",
    filterAll: "All 60",
    filterLab: "Tactile Labs (12)",
    filterDeep: "Deep Reads (18)",
    filterShort: "Quick Cards (30)",
    catAll: "All Fields",
    searchPlaceholder: "Search: 2025, Josephson, black hole, entanglement, MOF...",
    depthLab: "2026 Lab",
    depthLab2025: "2025 Lab",
    depthDeep: "Deep Read",
    depthShort: "Quick Dossier",
    atlasSealedNote: "Sealed in 2026 Fog of War — click to operate the interactive lab and reveal the full dossier.",
    atlasPlay2025: "Launch 2025 Instrument →",
    atlasReadDeep: "Open Deep Read & Diagram →",
    atlasReadQuick: "Open Quick Dossier →",
    atlasShowAll: (rem) => `Show Remaining ${rem} Decade Mysteries`,
    atlasCollapse: "Show Latest 2026 + 2025 (12)",
    atlasEmpty: "No matching decade puzzles found. Try another keyword or field.",
    deepPuzzle: "01 · The Puzzle",
    deepBottleneck: "02 · The Bottleneck",
    deepBreakthrough: "03 · The Breakthrough",
    deepRelay: "04 · Multi-Decade Scientific Relay",
    deepLimits: "Honest Scientific Limits",
    deepOpenQ: "Open Question for Young Explorers",
    deepRelatedKB: "Linked 72-Term Dictionary Entries (Click to Read)",
    deepToProposal: "Draft a Research Proposal From This Question",
    deepSource: "Read Official NobelPrize.org Source",
    quickBreakthrough: "Breakthrough Summary",
    quickAskPrompt: "Push this further: what bottleneck held earlier researchers back, and what single variable would you test next?",
    quickAskKB: "Ask 72-Term Guide About This Prize",
    quickPopSource: "Official Popular Science",

    passEyebrow: "ANONYMOUS EXPLORER PASSPORT · ZERO PII",
    passTitle: "Your Archive, Postcard Studio & Clinic Submission",
    passSub: "No accounts, no real names, no leaderboards. Turn your structured question into a collectible 3:4 PNG postcard and submit anonymously to our Feishu / Email Question Clinic.",
    passIdKicker: "Anonymous Explorer ID",
    passCopySync: "Copy Portable Sync Code",
    passStatSolved: "2026 / 2025 Labs Solved",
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
    phPropTitle: "e.g., Why must a 2025 superconducting Josephson chip be cooled to 0.02 K before macroscopic quantum tunnelling appears?",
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
    schSub: "Nobel Quest enforces zero AI-invented claims, dual-layer zero-PII child safeguarding, primary-source attribution to NobelPrize.org across all 2025 & 2026 dossiers, open CC BY-NC-SA 4.0 licensing, and public errata.",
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
    ledgerTitle: "Verified 2025 & 2026 Nobel Fact-Check & Source Table (12 Prizes)",
    ledgerSub: "Every 2025 and 2026 laureate, institutional affiliation, and official citation links directly to primary press releases on NobelPrize.org.",
    ledgerSpoilerNotice: "Anti-spoiler shield: all 6 verified 2025 prizes are displayed below; 2026 rows stay hidden until you solve them or expand as an educator/scholar.",
    ledgerRevealBtn: "I am a Teacher / Scholar — Also Expand 2026 Ledger Rows",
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
      "Original text, 30 annotated SVG scientific diagrams, 12 dual-year lab instruments, 4×45-min lesson plans, and 12 discussion cards are shared under CC BY-NC-SA 4.0.",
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

    kbEyebrow: "72-TERM VERIFIED KNOWLEDGE BASE · NO-SPOILER COMPANION",
    kbTitle: "Youth Science Dictionary & Socratic Guide",
    kbSub: "72 plain-language science concepts for ages 11–18—including 2025 Josephson junctions, MOFs, FOXP3, and all 2026 concepts—with strict no-spoiler clues.",
    kbInputPh: "Search a term (Josephson junction, MOF, FOXP3, Bell's inequality) or ask for a clue...",
    kbSend: "Ask",
    kbWelcome: "Welcome! Filter any field below to browse all 72 verified science terms, or ask about a concept like Josephson junction, qubit, MOF, or FOXP3. For unsolved labs, I give Socratic clues and never spoil.",
    kbPromptChips: ["Josephson junction", "MOF", "FOXP3", "neutrino", "Bell's inequality", "give me a clue"],
    kbAnalogyPrefix: "Everyday analogy: ",

    footStatement: "Nobel Quest · Non-Profit Youth Science Initiative · CC BY-NC-SA 4.0 · Independent from the Nobel Foundation",
    footEducators: "Open Study Circles & Teacher Kit",
    footScholars: "2025–2026 Fact-Check & Safeguarding",
    footKB: "Open 72-Term Dictionary",
    footErrata: "Report Scientific Errata",

    toastSyncCopied: "Portable sync code copied! Paste it on another device to restore progress with zero login.",
    toastSyncImported: (n) => `Progress restored! Synced ${n} solved mysteries.`,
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

// ============================================================================
// 6 TACTILE 2025 NOBEL LAB INSTRUMENTS + VERIFIED STAGE 2 CHALLENGES (v4.0!)
// ============================================================================
const PEACE_2025_STRATEGIES = [
  { id: "p1", zh: "策略 A · 逐站保留原始纸质计票副本供公开核对", en: "Plan A · Preserve station-by-station paper tally receipts for open review" },
  { id: "p2", zh: "策略 B · 培训全国普通公民观察员做独立交叉复算", en: "Plan B · Train citizen observers to cross-check counts independently" },
  { id: "p3", zh: "策略 C · 坚持跨群体非暴力和平协商公约", en: "Plan C · Commit to a broad non-violent civic transition pact" },
  { id: "p4", zh: "策略 D · 转发未经核实的爆炸性谣言向对手施压", en: "Plan D · Amplify unverified viral rumors to escalate pressure" }
];

const MISSIONS_2025 = [
  {
    id: "physics-2025",
    cat: "physics",
    year: 2025,
    codeZh: "2025 档案 01 · 物理学",
    codeEn: "2025 FILE 01 · PHYSICS",
    domain: { zh: "宏观量子隧穿 · 超导电路", en: "Macroscopic Quantum Tunnelling" },
    fogTitle: { zh: "手掌大小的超导电路，怎么也能像幽灵一样穿过量子墙？", en: "How can a hand-sized electric circuit tunnel straight through a quantum wall?" },
    brief: {
      zh: "你面前是一块约 1 厘米宽的超导芯片（约瑟夫森结）。平时几十亿对库珀对被困在「0 电压」势阱里。拖动稀释制冷机温度、偏置电流与微波频率，看看怎样在不推平势垒的情况下，让整块宏观电路吸收分立微波能量、完成量子穿墙并让电压表瞬间跳变！",
      en: "Before you sits a 1 cm superconducting chip with a Josephson junction. Billions of Cooper pairs are trapped at 0.00 mV. Cool the dilution cryostage, tilt the washboard potential without flattening the wall, tune the microwave pulse to the discrete energy step, and watch the whole circuit tunnel!"
    },
    hint: {
      zh: "三步要领：① 先用稀释制冷机降温到 0.5 K 以下消除热噪音；② 把偏置电流调到 72%–92%（压薄势垒但别超过 94% 变成经典滑坡）；③ 把微波频率对准 E₀→E₁ 量子台阶（约 8.6 GHz）发射脉冲！",
      en: "Three steps: (1) Cool the cryostage below 0.5 K to quiet thermal noise; (2) tilt bias current into 72–92% (don't flatten it past 94%); (3) tune the microwave pulse to the E₀→E₁ step (~8.6 GHz) and fire!"
    },
    defaultCfg: { coolPct: 18, bias: 35, ghz: 4.4, pulsed: false },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("physics-2025", cfg, lang);
      if (ev.win) return null;
      if (!ev.ultraCold) {
        return lang === "zh"
          ? `当前温度 ${formatKelvin(ev.tempK)} 还是太热了！热振动会把脆弱的量子能级震得稀碎——把稀释制冷机继续降温到 0.5 K 以下（甚至 0.02 K）。`
          : `At ${formatKelvin(ev.tempK)}, thermal jiggling swamps quantum effects! Cool the dilution fridge below 0.5 K (toward 0.02 K).`;
      }
      if (ev.classicalSpill) {
        return lang === "zh"
          ? "偏置电流开到 94%+ 直接把搓衣板势垒推平了！球滚下来只是普通经典滑坡，算不上量子穿墙——把偏置电流回调至 72%–92%。"
          : "Bias current above 94% flattens the potential wall completely—that's ordinary classical rolling, not quantum tunnelling! Dial bias back into 72–92%.";
      }
      if (!ev.goodBias) {
        return lang === "zh"
          ? "偏置电流还偏低，势垒墙太厚太高，量子波几乎穿不过去——把偏置电流拉高到 72%–92% 之间试试！"
          : "The potential barrier is still too wide and tall to tunnel through. Tilt bias current up into the 72–92% window!";
      }
      if (!ev.resonantOk) {
        return lang === "zh"
          ? `当前微波 ${ev.ghz.toFixed(1)} GHz 没踩在分立能量台阶上！超导人造原子只吃特定能量包——扫描微波频率寻找 8.0–9.2 GHz 共振峰。`
          : `At ${ev.ghz.toFixed(1)} GHz your microwaves miss the quantized energy rung! Sweep frequency toward the 8.0–9.2 GHz E₀→E₁ step.`;
      }
      return lang === "zh"
        ? "温度、势垒和 8.6 GHz 台阶全对准了！点击「发射微波脉冲」按钮（或直接点击左侧画布），亲眼见证电压表瞬间跳起！"
        : "Temperature, barrier tilt, and 8.6 GHz step are all aligned! Click 'Fire Microwave Pulse' (or click the canvas) to trigger tunnelling!";
    },
    stage2: {
      qZh: "进阶量子芯片追问：为什么现代超导量子计算机都要装在像「黄金吊灯」一样的巨大稀释制冷机里，降到比外太空（2.7 K）还冷 180 倍的 0.015 K？",
      qEn: "Frontier Challenge: Why must modern superconducting quantum computers hang inside giant golden dilution refrigerators cooled to 0.015 K—180× colder than deep space?",
      optZh: ["室温哪怕一丝热微波光子就能把芯片从 E₀ 误踢到 E₁，彻底抹掉脆弱的量子叠加态", "只是为了让金属外壳看起来像科幻电影里的金色吊灯"],
      optEn: ["Even tiny thermal microwave noise would randomly kick the qubit between E₀ and E₁, destroying quantum superposition", "Mainly so the copper plates look futuristic on camera"],
      ans: 0,
      expZh: "答对了！这就是为什么 1984–85 年克拉克、德沃雷和马蒂尼斯拼命打造极低温微波滤波屏蔽腔的原因——也直接奠定了今天超导量子比特（Qubit）的硬件基石。",
      expEn: "Exactly! Filtering out stray thermal microwave photons is what let Clarke, Devoret, and Martinis prove quantized levels—laying the blueprint for today's superconducting qubits."
    }
  },
  {
    id: "chemistry-2025",
    cat: "chemistry",
    year: 2025,
    codeZh: "2025 档案 02 · 化学",
    codeEn: "2025 FILE 02 · CHEMISTRY",
    domain: { zh: "金属有机框架 · 分子海绵", en: "Metal-Organic Frameworks (MOFs)" },
    fogTitle: { zh: "一克晶体内部，怎么藏下一座足球场来捕碳与取水？", en: "How can 1 gram of crystal hide a football pitch of pores to trap CO₂ or desert water?" },
    brief: {
      zh: "选择你想捕捉的目标分子（二氧化碳 CO₂ 或沙漠水蒸气 H₂O），像搭原子脚手架一样调节有机分子杆长度并配置极性吸附钩——让目标气体精准住进 MOF 分子旅馆，同时把普通氮气 N₂ 拒之门外！",
      en: "Pick your target gas (CO₂ or desert H₂O), tune the organic strut length like atomic Lego, and switch on polar binding hooks so your target docks selectively inside the MOF crystal while ordinary N₂ drifts right past!"
    },
    hint: {
      zh: "不同分子体型不同：捕 CO₂ 的黄金孔径在 1.1–1.5 nm，沙漠取水 H₂O 的黄金孔径在 0.7–1.1 nm；调准孔径后别忘了打开「极性吸附钩」！",
      en: "Match pore size to the guest: CO₂ fits best around 1.1–1.5 nm, while H₂O fits around 0.7–1.1 nm—and switch Polar Binding Hooks ON to keep guests anchored!"
    },
    defaultCfg: { target: "co2", strut: 2.1, hooks: "off" },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("chemistry-2025", cfg, lang);
      if (ev.win) return null;
      if (ev.tooTight) {
        return lang === "zh"
          ? `当前孔径 ${ev.strut.toFixed(1)} nm 太窄了，目标分子根本挤不进晶体房间！稍微拉长有机分子杆试试。`
          : `At ${ev.strut.toFixed(1)} nm the pores are too tight—target molecules bounce right off. Lengthen the organic struts!`;
      }
      if (ev.tooLoose) {
        return lang === "zh"
          ? `当前孔径 ${ev.strut.toFixed(1)} nm 太宽松，空气里大量无用氮气（N₂）一起涌进来把房间占满了！把有机分子杆缩短到精准匹配区间。`
          : `At ${ev.strut.toFixed(1)} nm the pores are too wide—ordinary N₂ gas floods every room! Shorten the struts for tighter selectivity.`;
      }
      return lang === "zh"
        ? "孔径尺寸已经精准契合！现在把「极性分子吸附钩」打开，让目标分子稳稳停泊在房间里。"
        : "Your pore size is spot-on! Now flip Polar Binding Hooks ON so the target molecules dock reliably inside.";
    },
    stage2: {
      qZh: "进阶材料追问：为什么沙漠 MOF 空气取水装置不需要插电就能在撒哈拉级别的干燥空气里收集饮用水？",
      qEn: "Frontier Challenge: How can a MOF desert water harvester pull drinking water out of dry air without plugging into a power grid?",
      optZh: ["夜晚低温时 MOF 自动从空气里吸附水分子，白天只靠太阳自然晒热就释放出纯净水蒸气冷凝", "MOF 会自己把石头里的硅原子核聚变成水分子"],
      optEn: ["Cool night air lets the MOF sponge up scarce water vapor, and ordinary daytime sunlight gently heats it to release pure liquid water", "The crystal transmutes desert sand into water through nuclear reactions"],
      ans: 0,
      expZh: "完全正确！利用昼夜温差驱动可逆吸附与释放，正是网格化学面向干旱地区与碳中和最迷人的现实应用之一。",
      expEn: "Spot on! Using simple night-cool / day-sun cycles makes reticular MOF water harvesters work completely off-grid."
    }
  },
  {
    id: "medicine-2025",
    cat: "medicine",
    year: 2025,
    codeZh: "2025 档案 03 · 生理学或医学",
    codeEn: "2025 FILE 03 · MEDICINE",
    domain: { zh: "外周免疫耐受 · Treg 维和部队", en: "Peripheral Immune Tolerance" },
    fogTitle: { zh: "免疫系统战斗力这么猛，为什么平时不攻击我们自己？", en: "Why doesn't our fierce immune army accidentally attack our own healthy organs?" },
    brief: {
      zh: "左侧绿色是自身健康细胞，右侧红色是入侵病菌。试试开关 FOXP3 主控基因、调节 Treg 维和细胞比例：既要防止杀手 T 细胞失控误伤自己人，又不能把刹车踩死让病菌占领全身！",
      en: "Green cells are your healthy self-tissues; red spikes are invading bacteria. Toggle the FOXP3 master gene and tune the regulatory T-cell (Treg) balance so germs are cleared without triggering autoimmune friendly fire!"
    },
    hint: {
      zh: "先打开 FOXP3 主控基因，才能生成真正的 Treg 维和部队；然后把 Treg 比例调到 10%–18% 的黄金平衡区间。",
      en: "Turn the FOXP3 master gene ON first so Tregs can form, then tune the Treg ratio into the 10%–18% golden balance zone."
    },
    defaultCfg: { foxp3: "off", treg: 2 },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("medicine-2025", cfg, lang);
      if (ev.win) return null;
      if (!ev.foxOn) {
        return lang === "zh"
          ? "FOXP3 主控基因处于关闭状态！没有这个开关，免疫系统造不出 Treg 维和部队，杀手细胞正在疯狂误伤健康器官！"
          : "FOXP3 is OFF! Without this master gene, no Treg peacekeepers form and killer T cells attack healthy self-cells!";
      }
      if (ev.treg < 10) {
        return lang === "zh"
          ? `当前 Treg 比例仅 ${ev.treg}%，维和警力太少，健康细胞仍在遭受误伤！把它调高到 10%–18%。`
          : `At ${ev.treg}%, there are too few Treg peacekeepers to calm friendly fire! Raise the Treg ratio to 10%–18%.`;
      }
      return lang === "zh"
        ? `当前 Treg 比例高达 ${ev.treg}%，把免疫刹车踩得太死啦！杀手细胞动弹不得，红色病菌正在大举繁殖——调回 10%–18%。`
        : `At ${ev.treg}%, immune brakes are jammed too hard—bacteria are multiplying unchecked! Dial Tregs back to 10%–18%.`;
    },
    stage2: {
      qZh: "进阶医学关联：把 2018 诺奖（肿瘤免疫刹车）和 2025 诺奖（Treg 维和部队）放一起看，为什么治癌症时有时需要「调低 Treg」，而治自身免疫病和器官移植时却想「增强 Treg」？",
      qEn: "Frontier Challenge: Comparing the 2018 and 2025 Medicine Prizes, why might cancer therapy try to dial Tregs DOWN inside a tumor while autoimmune therapy tries to boost Tregs UP?",
      optZh: ["肿瘤会狡猾招募 Treg 替自己挡住杀手细胞，而自身免疫病恰恰是缺少 Treg 导致误伤自己——同一套开关在不同疾病里需要反向精准微调", "因为 Treg 在癌症里会自动变成细菌"],
      optEn: ["Tumors hijack Tregs to shield themselves from attack, whereas autoimmune diseases lack enough Tregs—the same brake system must be tuned in opposite directions", "Because Tregs turn into bacteria inside tumors"],
      ans: 0,
      expZh: "融会贯通！理解「同一个生物平衡开关在不同情境下的双向调控」，就是一流医学科学家的思维方式。",
      expEn: "Brilliant synthesis! Seeing how one biological balance switch works in opposite directions across cancer and autoimmunity is true systems-biology thinking."
    }
  },
  {
    id: "literature-2025",
    cat: "literature",
    year: 2025,
    codeZh: "2025 档案 04 · 文学",
    codeEn: "2025 FILE 04 · LITERATURE",
    domain: { zh: "绵长句法 · 废墟中的艺术之光", en: "Visionary Syntax & Art's Witness" },
    fogTitle: { zh: "为什么有些震撼人心的长篇小说，几十页都不打一个句号？", en: "Why can an unbroken single sentence hold human dignity steady amid chaos?" },
    brief: {
      zh: "拖动句法流动滑块，对比「碎片化短句」与克拉斯诺霍尔卡伊标志性的「绵长单句旋涡」，再挑选面对荒凉与不安的叙事视角，听见文学如何抵抗浮躁噪音。",
      en: "Slide syntax flow from choppy fragments to Krasznahorkai's unbroken wave and choose the narrative lens to feel how literary rhythm resists noise and reaffirms art."
    },
    hint: {
      zh: "把句流滑块推到 78% 以上进入连绵不绝的单句节奏，并把叙事视角切换为「废墟中的艺术凝视」。",
      en: "Push syntax flow above 78% for an unbroken rhythmic wave and switch the narrative lens to 'Visionary Art Witness'."
    },
    defaultCfg: { flow: 25, lens: "spectacle" },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("literature-2025", cfg, lang);
      if (ev.win) return null;
      if (!ev.unbroken) {
        return lang === "zh"
          ? "句号切得太碎，读起来像冰冷的快讯清单，缺少把读者裹进时间洪流的沉浸呼吸感——把句流滑块拉到 78% 以上试试！"
          : "Too many choppy periods break the spell like headline fragments—push syntax flow above 78%!";
      }
      return lang === "zh"
        ? "句子已经如潮水般流动起来了！再把叙事视角切换为「废墟中的艺术凝视」，感受它在动荡里守住尊严的力量。"
        : "The unbroken wave is flowing! Now switch the lens to 'Visionary Art Witness' to complete the tone.";
    },
    stage2: {
      qZh: "进阶阅读思辨：在满屏 15 秒短视频、人人都追求「三句话总结完一本书」的时代，为什么这种刻意放慢、一口气绵延数页的长句反而更打动读者？",
      qEn: "Frontier Challenge: In an era of 15-second clips and instant AI summaries, why do slow, page-spanning unbroken sentences still move readers so deeply?",
      optZh: ["它逼着我们放下刷屏焦躁，用真实的呼吸节奏去陪伴一段无法被三句话概括的复杂人生", "因为字数越多书就越厚"],
      optEn: ["They ask us to step out of hurried skimming and inhabit the living breath of human complexity that no three-bullet summary can replace", "Simply because longer sentences increase page counts"],
      ans: 0,
      expZh: "非常有深度！文学的价值恰恰在于它拒绝被压缩成冰冷梗概，而是让读者在语言节奏里亲身经历另一种生活。",
      expEn: "Deep insight! Literature resists compression—its rhythm lets you live inside another rhythm of perception."
    }
  },
  {
    id: "peace-2025",
    cat: "peace",
    year: 2025,
    codeZh: "2025 档案 05 · 和平",
    codeEn: "2025 FILE 05 · PEACE",
    domain: { zh: "公民观察 · 逐站公开核验", en: "Verifiable Civic Peacebuilding" },
    fogTitle: { zh: "面对激烈社会分歧，怎样用「人人能验算的公开证据」守住和平？", en: "How can verifiable citizen records anchor peaceful transition without violence?" },
    brief: {
      zh: "勾选构建和平公信力的行动组合：看看哪些基层透明核验手段能让 8 座示例站点全部通过独立验算，而哪一项会瞬间摧毁整场行动的信任基础。",
      en: "Select the civic actions below: watch which transparent verification safeguards bring all 8 sample polling stations to 100% auditability—and which trap destroys public trust."
    },
    hint: {
      zh: "同时勾选「逐站原始纸质计票副本」「培训公民观察员」「跨群体非暴力公约」，并且坚决排除「转发未经核实谣言」！",
      en: "Combine station-by-station paper tallies, trained citizen observers, and the non-violent civic pact—while rejecting unverified rumor amplification!"
    },
    defaultCfg: { picks: ["p4"] },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("peace-2025", cfg, lang);
      if (ev.win) return null;
      if (ev.hasRumor) {
        return lang === "zh"
          ? "检出致命陷阱：转发未经核实的谣言会让对手抓住把柄、瞬间击穿公信力！先把策略 D 取消勾选。"
          : "Critical flaw: amplifying unverified rumors destroys public credibility! Uncheck Plan D first.";
      }
      return lang === "zh"
        ? "还缺少关键支柱！把「逐站纸质票单」「公民观察员」和「非暴力和平公约」三项齐备，才能筑牢经得起检验的和平防线。"
        : "Missing key pillars! Combine paper tally receipts, citizen observers, and the non-violent pact for full auditability and trust.";
    },
    stage2: {
      qZh: "进阶公民思辨：为什么 2025 和平奖特别强调「逐站留存原始纸质计票单供独立核验」，而不只是喊出响亮的口号？",
      qEn: "Frontier Challenge: Why do peaceful civic movements invest so much patient effort into preserving station-by-station paper tallies rather than relying on slogans alone?",
      optZh: ["口号容易陷入各说各话的对立，而公开、可交叉复算的原始记录让全社会与国际观察者能基于共同事实和平对话", "因为纸张比网络更重"],
      optEn: ["Slogans polarize into competing claims, while open, independently auditable records anchor dialogue in shared verifiable facts", "Because paper weighs more than digital files"],
      ans: 0,
      expZh: "抓住了本质！无论是科学实验还是社会治理，「可独立核验的一手证据」都是化解盲目对立的基石。",
      expEn: "Right at the core! In both science and civic peace, independently verifiable primary evidence is what makes shared trust possible."
    }
  },
  {
    id: "economics-2025",
    cat: "economics",
    year: 2025,
    codeZh: "2025 档案 06 · 经济学",
    codeEn: "2025 FILE 06 · ECONOMICS",
    domain: { zh: "技术进步 · 创造性破坏引擎", en: "Sustained Growth & Creative Destruction" },
    fogTitle: { zh: "人类停滞了两千年，为什么最近两百年生活水平突然一飞冲天？", en: "After 2,000 flat years, what finally launched sustained human growth?" },
    brief: {
      zh: "设定「开放科学 × 工匠互喂」与「专利保护 / 公平竞争平衡度」，然后点击「推进下一历史时代」（1800 → 1870 → 1950 → 2025），亲手验证莫基尔、阿吉翁与豪伊特发现的增长引擎！",
      en: "Configure the Science × Craft feedback loop and Patent/Competition balance, then step across four eras (1800 → 1870 → 1950 → 2025) to test Mokyr, Aghion & Howitt's sustained growth engine!"
    },
    hint: {
      zh: "打开「科学 × 工匠双向互喂」，把竞争平衡调到 40%–68%（既保护创新回报，又防止巨头垄断锁死新人），然后推进完 3 个历史跨度！",
      en: "Turn the Science × Craft feedback loop ON, set competition balance to 40–68% (rewarding innovation without incumbent monopoly), and step through all 3 historical eras!"
    },
    defaultCfg: {
      scienceLoop: "off",
      comp: 86,
      eras: [{ yr: 1800, gdp: 1.0, churn: 8, noteZh: "1800 年起点：人类过去两千年人均产出几乎走平。", noteEn: "1800 baseline: living standards stayed nearly flat for two millennia." }]
    },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("economics-2025", cfg, lang);
      if (ev.win) return null;
      if (ev.stepCount < 3) {
        return lang === "zh"
          ? `你目前才推演到 ${ev.last.yr} 年！调整好上方参数后，继续点击「推进下一历史时代」直达 2025 年，看看曲线有没有突破停滞天花板。`
          : `You're only at ${ev.last.yr}! Tune your policy levers and keep clicking 'Advance Next Era' to 2025 to test long-run growth.`;
      }
      if (!ev.sciOn) {
        return lang === "zh"
          ? "两百年曲线没飞起来！因为科学理论与工匠作坊各自孤立——点击「重置仪器」，打开「开放科学 × 工匠互喂」重新推演！"
          : "Growth stayed flat because science and craft workshops stayed separated! Reset, turn Science × Craft ON, and run again.";
      }
      return lang === "zh"
        ? (ev.comp < 40
            ? "曲线动力不足：专利保护过弱导致没人愿做长线研发！点击「重置仪器」，把竞争平衡调到 40%–68% 再推演。"
            : "曲线中途熄火：老巨头垄断把更有创造力的新人锁在门外！点击「重置仪器」，把竞争平衡调回 40%–68% 再推演。")
        : (ev.comp < 40
            ? "Innovation stalled because zero protection discouraged long-term R&D! Reset, tune balance to 40–68%, and rerun."
            : "Incumbent monopolies blocked bolder newcomers! Reset, tune competition balance into 40–68%, and rerun.");
    },
    stage2: {
      qZh: "进阶时代追问：在 AI 工具飞速迭代的今天，怎样用 2025 经济学奖的思路判断一家科技生态是在「健康创造性破坏」，还是在「筑墙垄断扼杀后来者」？",
      qEn: "Frontier Challenge: Applying the 2025 Economics Prize to today's AI wave, what separates healthy creative destruction from growth-killing monopoly?",
      optZh: ["看它是否在奖励原创突破的同时，依然保持开放接口、开源知识与公平准入，让下一个更好的想法有机会接棒", "只要公司规模足够大就一定代表健康增长"],
      optEn: ["Whether it rewards genuine breakthroughs while keeping knowledge open and entry fair so an even better idea can still succeed it", "Whether the largest incumbent controls 100% of the market"],
      ans: 0,
      expZh: "一针见血！持续繁荣靠的不是永远保护昨天的赢家，而是保护「开放探索与良性迭代」的土壤本身。",
      expEn: "Dead on! Lasting prosperity doesn't come from freezing yesterday's winners in place—it comes from keeping open science and fair renewal alive."
    }
  }
];

const ALL_LAB_MISSIONS = [...MISSIONS, ...MISSIONS_2025];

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
const NOBEL_2025_BY_ID = Object.fromEntries(NOBEL_2025.map(item => [item.id, item]));
const DEEP_READS_BY_ID = Object.fromEntries(DEEP_READS_18.map(item => [item.id, item]));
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
    labYear: "2026",
    activeLab2025: "physics-2025",
    passId: randomPassId(),
    solved: [],
    solved2025: [],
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
        if (!["2026", "2025"].includes(merged.labYear)) merged.labYear = "2026";
        if (!MISSIONS_2025.some(m => m.id === merged.activeLab2025)) merged.activeLab2025 = "physics-2025";
        if (!Array.isArray(merged.solved)) merged.solved = [];
        if (!Array.isArray(merged.solved2025)) merged.solved2025 = [];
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
  labCfgs: Object.fromEntries(ALL_LAB_MISSIONS.map(m => [m.id, cloneDefaultCfg(m)])),
  hintStep: Object.fromEntries(ALL_LAB_MISSIONS.map(m => [m.id, 0])),
  peek2025: {},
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
// INLINE CLICKABLE SCIENTIFIC TERM AUTO-LINKER (72-TERM VERIFIED KB)
// ============================================================================
const INLINE_TERMS_ZH = [
  ["约瑟夫森结", "josephson_junction"], ["库珀对", "cooper_pair"], ["量子比特", "qubit"],
  ["稀释制冷机", "dilution_fridge"], ["能量量子化", "energy_quantization"], ["量子隧穿", "quantum_tunneling"],
  ["金属有机框架", "mof"], ["网格化学", "reticular_chemistry"], ["FOXP3", "foxp3_gene"],
  ["调节性 T 细胞", "regulatory_t"], ["外周免疫耐受", "immune_tolerance"], ["创造性破坏", "creative_destruction"],
  ["贝尔不等式", "bell_inequality"], ["量子纠缠", "entanglement"], ["神经网络", "neural_network"],
  ["生物正交", "bioorthogonal_click"], ["量子点", "quantum_dot"], ["点击化学", "click_chemistry"],
  ["中微子", "neutrino"], ["切伦科夫", "cherenkov"], ["缪子", "muon"],
  ["光遗传学", "optogenetics"], ["离子通道", "ion_channel"], ["神经元", "neuron"],
  ["手性", "chirality"], ["自催化", "autocatalysis"], ["纸莎草", "papyrus"],
  ["判例", "precedent"], ["引力波", "gravitational_wave"], ["阿秒", "attosecond"], ["CRISPR", "crispr"]
];
const INLINE_TERMS_EN = [
  ["Josephson junction", "josephson_junction"], ["Cooper pairs", "cooper_pair"], ["Cooper pair", "cooper_pair"],
  ["qubits", "qubit"], ["qubit", "qubit"], ["dilution refrigerator", "dilution_fridge"],
  ["energy quantisation", "energy_quantization"], ["energy quantization", "energy_quantization"],
  ["quantum tunnelling", "quantum_tunneling"], ["quantum tunneling", "quantum_tunneling"],
  ["metal-organic frameworks", "mof"], ["MOF", "mof"], ["reticular chemistry", "reticular_chemistry"],
  ["FOXP3", "foxp3_gene"], ["regulatory T cells", "regulatory_t"], ["peripheral immune tolerance", "immune_tolerance"],
  ["creative destruction", "creative_destruction"], ["Bell's inequality", "bell_inequality"],
  ["quantum entanglement", "entanglement"], ["neural networks", "neural_network"], ["bioorthogonal", "bioorthogonal_click"],
  ["quantum dots", "quantum_dot"], ["click chemistry", "click_chemistry"],
  ["neutrinos", "neutrino"], ["neutrino", "neutrino"], ["Cherenkov", "cherenkov"],
  ["muons", "muon"], ["optogenetics", "optogenetics"], ["ion channel", "ion_channel"],
  ["chirality", "chirality"], ["autocatalysis", "autocatalysis"], ["papyrus", "papyrus"],
  ["precedent", "precedent"], ["expectations", "expectations"], ["attosecond", "attosecond"],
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

function getActiveLabMission() {
  if (state.labYear === "2025") {
    return MISSIONS_2025.find(m => m.id === state.activeLab2025) || MISSIONS_2025[0];
  }
  return getActiveMission();
}

function selectLabYear(year) {
  state.labYear = year === "2025" ? "2025" : "2026";
  saveState();
  renderBossLab();
}

function selectLab2025(labId, scrollToLab = false) {
  if (!MISSIONS_2025.some(m => m.id === labId)) return;
  state.labYear = "2025";
  state.activeLab2025 = labId;
  saveState();
  renderBossLab();
  if (scrollToLab) {
    if (state.view !== "explore") switchView("explore", false);
    const sec = document.getElementById("secLab");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function selectMission(missionId, scrollToLab = false) {
  if (MISSIONS_2025.some(m => m.id === missionId)) {
    selectLab2025(missionId, scrollToLab);
    return;
  }
  if (!MISSIONS.some(m => m.id === missionId)) return;
  state.activeMission = missionId;
  state.labYear = "2026";
  saveState();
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
  const cos2025Btn = document.getElementById("cos2025Cta");
  if (cos2025Btn) cos2025Btn.textContent = copy.cos2025Cta;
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
  const m = getActiveLabMission();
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

  // ===================== 6 VERIFIED 2025 LAB CONTROLS =====================
  if (m.id === "physics-2025") {
    return `
      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "1. 稀释制冷机降温（消除热噪声 · 需 < 0.5 K）" : "1. Dilution Fridge Cooling (Need < 0.5 K)"}</span>
          <span class="slider-readout" id="rdCool">${formatKelvin(ev.tempK)}</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="coolPct" min="0" max="100" step="2" value="${cfg.coolPct}" />
        <div class="slider-scale"><span>300 K (${zh ? "室温" : "Room"})</span><span>4 K</span><span>0.02 K (${zh ? "极低温" : "Ultra-Cold"})</span></div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "2. 超导偏置电流（压薄势垒但别推平 > 94%）" : "2. Bias Current Tilt (Thin Wall, Keep < 94%)"}</span>
          <span class="slider-readout" id="rdBias">${cfg.bias}%</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="bias" min="0" max="96" step="2" value="${cfg.bias}" />
        <div class="slider-scale"><span>0% (${zh ? "平缓" : "Flat"})</span><span>82% (${zh ? "黄金势垒" : "Sweet Spot"})</span><span>96% (${zh ? "经典滑坡" : "Spill"})</span></div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "3. 微波频率扫描（寻找 E₀→E₁ 量子台阶）" : "3. Microwave Frequency Tuner (Find E₀→E₁ Step)"}</span>
          <span class="slider-readout" id="rdGhz">${Number(cfg.ghz).toFixed(1)} GHz</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="ghz" min="2" max="14" step="0.2" value="${cfg.ghz}" />
        <div class="slider-scale"><span>2.0 GHz</span><span>8.6 GHz (${zh ? "共振台阶" : "Resonance"})</span><span>14.0 GHz</span></div>
      </div>

      <div class="ctrl-group">
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.pulsed ? "active" : ""}" id="btnPhysics2025Pulse">
            ${ev.tunnelled
              ? (zh ? "✓ 已触发宏观量子穿墙（电压 +2.40 mV）" : "✓ Quantum Tunnelled (+2.40 mV)")
              : (zh ? "发射微波脉冲（或直接点击左侧画布）" : "Fire Microwave Pulse (or Click Canvas)")}
          </button>
        </div>
      </div>
    `;
  }

  if (m.id === "chemistry-2025") {
    return `
      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "1. 选择 MOF 分子旅馆的捕获任务" : "1. Choose Target Molecule to Capture"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.target === "co2" ? "active" : ""}" data-ctrl-key="target" data-ctrl-val="co2">${zh ? "烟道捕碳 CO₂ (约 1.3 nm)" : "Carbon Capture CO₂ (~1.3 nm)"}</button>
          <button type="button" class="ctrl-btn ${cfg.target === "h2o" ? "active" : ""}" data-ctrl-key="target" data-ctrl-val="h2o">${zh ? "沙漠空气取水 H₂O (约 0.9 nm)" : "Desert Air Water H₂O (~0.9 nm)"}</button>
        </div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "2. 有机分子杆长度（定制晶体房间孔径）" : "2. Organic Linker Strut Length (Pore Size)"}</span>
          <span class="slider-readout" id="rdStrut">${Number(cfg.strut).toFixed(1)} nm</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="strut" min="0.4" max="2.4" step="0.1" value="${cfg.strut}" />
        <div class="slider-scale"><span>0.4 nm (${zh ? "极窄" : "Tight"})</span><span>1.2 nm</span><span>2.4 nm (${zh ? "过宽" : "Wide"})</span></div>
      </div>

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "3. 孔道内壁极性分子吸附钩" : "3. Polar Binding Hooks Inside Pores"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.hooks === "off" ? "active" : ""}" data-ctrl-key="hooks" data-ctrl-val="off">${zh ? "关闭吸附钩" : "Hooks OFF"}</button>
          <button type="button" class="ctrl-btn ${cfg.hooks === "on" ? "active" : ""}" data-ctrl-key="hooks" data-ctrl-val="on">${zh ? "开启极性吸附钩" : "Hooks ON"}</button>
        </div>
      </div>
    `;
  }

  if (m.id === "medicine-2025") {
    return `
      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "1. FOXP3 主控基因开关（生成维和部队的关键）" : "1. FOXP3 Master Gene Switch"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.foxp3 === "off" ? "active" : ""}" data-ctrl-key="foxp3" data-ctrl-val="off">${zh ? "FOXP3 突变关闭 (OFF)" : "FOXP3 Mutated (OFF)"}</button>
          <button type="button" class="ctrl-btn ${cfg.foxp3 === "on" ? "active" : ""}" data-ctrl-key="foxp3" data-ctrl-val="on">${zh ? "激活 FOXP3 正常表达 (ON)" : "FOXP3 Active (ON)"}</button>
        </div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "2. 调节性 T 细胞 (Treg) 维和比例" : "2. Regulatory T-Cell (Treg) Peacekeeper Ratio"}</span>
          <span class="slider-readout" id="rdTreg">${cfg.treg}%</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="treg" min="0" max="30" step="1" value="${cfg.treg}" />
        <div class="slider-scale"><span>0% (${zh ? "自身误伤" : "Autoimmune"})</span><span>14% (${zh ? "平衡" : "Balanced"})</span><span>30% (${zh ? "病菌失控" : "Over-Braked"})</span></div>
      </div>
    `;
  }

  if (m.id === "literature-2025") {
    return `
      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "1. 句法呼吸流（从零碎短句推向绵长单句旋涡）" : "1. Syntax Flow (From Choppy Fragments to Unbroken Wave)"}</span>
          <span class="slider-readout" id="rdFlow">${cfg.flow}%</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="flow" min="0" max="100" step="2" value="${cfg.flow}" />
        <div class="slider-scale"><span>0% (${zh ? "断句切碎" : "Choppy"})</span><span>50%</span><span>100% (${zh ? "绵长不绝" : "Unbroken"})</span></div>
      </div>

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "2. 选择面对不安时代的叙事凝视视角" : "2. Choose Narrative Lens Amid Turbulence"}</span>
        <div class="ctrl-opts">
          ${[
            ["spectacle", zh ? "末世猎奇爽片" : "Disaster Spectacle"],
            ["numb", zh ? "麻木逃避现实" : "Numb Escape"],
            ["art_witness", zh ? "废墟中的艺术凝视" : "Visionary Art Witness"]
          ].map(([v, l]) => `<button type="button" class="ctrl-btn ${cfg.lens === v ? "active" : ""}" data-ctrl-key="lens" data-ctrl-val="${v}">${esc(l)}</button>`).join("")}
        </div>
      </div>
    `;
  }

  if (m.id === "peace-2025") {
    const picks = cfg.picks || [];
    return `
      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "1. 勾选构建和平公信力的行动组合（留住可核验铁证、拒绝谣言）" : "1. Select Civic Safeguards (Keep Verifiable Proof, Reject Rumors)"}</span>
        <div class="evidence-grid">
          ${PEACE_2025_STRATEGIES.map(item => {
            const on = picks.includes(item.id);
            return `<button type="button" class="evidence-item ${on ? "admitted" : ""}" data-toggle-peace25="${item.id}">
              <span class="evidence-tag">${on ? (zh ? "✓ 已纳入方案" : "✓ SELECTED") : (zh ? "○ 未选用" : "○ UNSELECTED")}</span>
              <span style="font-size:12px;line-height:1.45;">${esc(zh ? item.zh : item.en)}</span>
            </button>`;
          }).join("")}
        </div>
      </div>
    `;
  }

  if (m.id === "economics-2025") {
    const last = ev.last;
    return `
      <div class="ticker-box">
        <strong style="color:var(--accent);">${zh ? "历史经济简报：" : "Era Report: "}</strong>
        ${esc(zh ? last.noteZh : last.noteEn)}
      </div>

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "1. 莫基尔飞轮：开放科学 × 工匠作坊是否双向互喂？" : "1. Mokyr Flywheel: Open Science × Craft Workshops?"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.scienceLoop === "off" ? "active" : ""}" data-ctrl-key="scienceLoop" data-ctrl-val="off">${zh ? "彼此隔绝 (OFF)" : "Disconnected (OFF)"}</button>
          <button type="button" class="ctrl-btn ${cfg.scienceLoop === "on" ? "active" : ""}" data-ctrl-key="scienceLoop" data-ctrl-val="on">${zh ? "开放互喂 (ON)" : "Open Feedback (ON)"}</button>
        </div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "2. 阿吉翁-豪伊特平衡：专利保护 vs. 公平竞争准入" : "2. Aghion-Howitt Balance: IP Protection vs. Fair Entry"}</span>
          <span class="slider-readout" id="rdComp">${cfg.comp}%</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="comp" min="0" max="100" step="2" value="${cfg.comp}" />
        <div class="slider-scale"><span>0% (${zh ? "无保护" : "Zero IP"})</span><span>54% (${zh ? "良性竞争" : "Balanced"})</span><span>100% (${zh ? "巨头垄断" : "Monopoly"})</span></div>
      </div>

      <div class="ctrl-group">
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn active" id="btnEcon2025Step" ${ev.stepCount >= 3 ? "disabled" : ""}>
            ${ev.stepCount >= 3
              ? (zh ? "已推演至 2025 年（可验证或重置）" : "Reached 2025 (Verify or Reset)")
              : (zh ? `推进下一历史时代（当前 ${last.yr} 年 · ${ev.stepCount}/3）` : `Advance Next Era (Now ${last.yr} · ${ev.stepCount}/3)`)}
          </button>
        </div>
      </div>
    `;
  }

  // ===================== 6 FOG-OF-WAR 2026 LAB CONTROLS =====================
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
  const is2025 = state.labYear === "2025";
  const deck = is2025 ? MISSIONS_2025 : MISSIONS;
  const m = getActiveLabMission();
  const cfg = runtime.labCfgs[m.id];
  const solved = is2025 ? state.solved2025.includes(m.id) : state.solved.includes(m.id);
  const catKey = m.cat || m.id;
  const totalSolved = state.solved.length + state.solved2025.length;

  document.getElementById("labEyebrow").textContent = copy.labEyebrow;
  document.getElementById("labSecTitle").textContent = copy.labSecTitle;
  document.getElementById("labSecSub").textContent = copy.labSecSub;
  document.getElementById("labSolvedCount").textContent = `${totalSolved} / 12`;

  // Dual-Year Lab Deck Switcher (2026 Fog-of-War [6] | 2025 Featured Instruments [6]) + 2025 Study-Alongside Toggle
  const yearBar = document.getElementById("labYearBar");
  if (yearBar) {
    const peeking = Boolean(runtime.peek2025[m.id]);
    yearBar.innerHTML = `
      <div class="lab-year-pills">
        <button type="button" class="year-deck-btn ${!is2025 ? "active" : ""}" data-lab-year="2026">
          <span>${esc(copy.labYear2026)} (${state.solved.length}/6)</span>
          <span class="year-deck-tag">${esc(copy.labYear2026Tag)}</span>
        </button>
        <button type="button" class="year-deck-btn ${is2025 ? "active" : ""}" data-lab-year="2025">
          <span>${esc(copy.labYear2025)} (${state.solved2025.length}/6)</span>
          <span class="year-deck-tag">${esc(copy.labYear2025Tag)}</span>
        </button>
      </div>
      ${is2025 && !solved ? `
        <button type="button" class="btn-ghost" id="btnTogglePeek2025" style="padding:7px 14px;font-size:12.5px;">
          ${esc(peeking ? copy.labPeek2025Hide : copy.labPeek2025Show)}
        </button>
      ` : ""}
    `;
  }

  document.getElementById("labTabs").innerHTML = deck.map(ms => {
    const isAct = ms.id === m.id;
    const isSolv = is2025 ? state.solved2025.includes(ms.id) : state.solved.includes(ms.id);
    const msCat = ms.cat || ms.id;
    return `<button type="button" class="lab-tab ${isAct ? "active" : ""}" data-lab-tab="${ms.id}">
      ${isSolv ? `<span class="solved-dot"></span>` : ""}
      <span>${is2025 ? "2025 " : ""}${esc(CAT_LABELS[msCat][L])}</span>
    </button>`;
  }).join("");

  document.getElementById("labActiveCode").textContent = `${L === "zh" ? m.codeZh : m.codeEn} · ${m.domain[L]}`;
  const statusEl = document.getElementById("labActiveStatus");
  statusEl.textContent = solved ? copy.statusSolved : (is2025 ? copy.status2025Open : copy.statusSealed);
  statusEl.className = `tile-badge ${solved ? "solved" : ""}`;
  statusEl.style.setProperty("--c", `var(--d${CAT_LABELS[catKey].varIdx})`);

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
    fb.textContent = is2025 ? copy.labSolvedBanner2025 : copy.labSolvedBanner;
  } else {
    fb.className = "lab-feedback";
    fb.textContent = is2025 ? copy.labIdleMsg2025 : copy.labIdleMsg;
  }

  drawActiveBossCanvas();
  renderBossRevealPanel(m, solved || (is2025 && Boolean(runtime.peek2025[m.id])));
}

function renderBossRevealPanel(m, shouldShow) {
  const panel = document.getElementById("labRevealPanel");
  if (!shouldShow) {
    panel.classList.remove("open");
    panel.innerHTML = "";
    return;
  }
  const L = state.lang;
  const copy = t();
  const is2025 = m.year === 2025;
  const catKey = m.cat || m.id;
  const dossier = is2025 ? NOBEL_2025_BY_ID[m.id] : NOBEL_2026_BY_CAT[m.id];
  if (!dossier) {
    panel.classList.remove("open");
    panel.innerHTML = "";
    return;
  }
  const skin = !is2025 ? FIELD_SKINS.find(f => f.mission === m.id) : null;
  const laureateNames = dossier.laureates.map(l => L === "zh" ? `${l.name_zh}（${l.name}）` : l.name).join(" · ");
  const affiliations = dossier.laureates.map(l => L === "zh" ? l.affiliation_zh : l.affiliation).join(" / ");
  const skinName = skin ? (L === "zh" ? skin.zh : skin.en) : "";
  const s2 = m.stage2;
  const s2Picked = state.stage2Solved[m.id];
  const s2Answered = s2Picked !== undefined;
  const yrLabel = is2025 ? "2025" : "2026";

  panel.classList.add("open");
  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:18px;flex-wrap:wrap;">
      <div>
        <span class="eyebrow">${esc(L === "zh" ? `${yrLabel} 诺贝尔${dossier.cat_label.zh}奖 · 官方核验档案` : `${yrLabel} NOBEL PRIZE IN ${dossier.cat_label.en.toUpperCase()} · VERIFIED DOSSIER`)}</span>
        <h3 style="font-family:var(--display-font);font-size:26px;line-height:1.25;margin-top:6px;">${esc(laureateNames)}</h3>
        <p style="font-size:13px;color:var(--ink-dim);margin-top:4px;">${esc(affiliations)} · ${esc(dossier.announcement_date)}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${skin ? `<button type="button" class="btn-primary" data-equip-field="${skin.id}">${esc(copy.labEquipSkin(skinName))}</button>` : ""}
        <button type="button" class="${skin ? "btn-ghost" : "btn-primary"}" data-seed-proposal-cat="${catKey}" data-seed-proposal-q="${esc(dossier.open_question[L])}">${esc(copy.labDraftProposal)}</button>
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
            <button type="button" class="btn-ghost" style="padding:7px 14px;font-size:12px;" data-seed-proposal-cat="${catKey}" data-seed-proposal-q="${esc(L === "zh" ? s2.qZh : s2.qEn)}">${esc(copy.labStage2Cta)} →</button>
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
        <a href="${esc(errataUrlFor(`${yrLabel} ${dossier.cat_label.en}`))}" target="_blank" rel="noopener" style="color:var(--ink-soft);text-decoration:underline;">${esc(copy.errataBtn)}</a>
      </div>
    </div>
  `;
}

function handleRunLab() {
  const m = getActiveLabMission();
  const is2025 = m.year === 2025;
  const cfg = runtime.labCfgs[m.id];
  const fb = document.getElementById("labFeedback");
  const err = m.diagnose(cfg, state.lang);
  if (err) {
    fb.className = "lab-feedback error";
    fb.textContent = err;
    drawActiveBossCanvas();
    return;
  }
  const bucket = is2025 ? state.solved2025 : state.solved;
  const newlySolved = !bucket.includes(m.id);
  if (newlySolved) {
    bucket.push(m.id);
    saveState();
  }
  renderAtmosphereControls();
  renderAllHeroes();
  renderBossLab();
  renderSparksSection();
  renderAtlasSection();
  if (newlySolved) {
    if (is2025) {
      showToast(t().lab2025SolvedToast(CAT_LABELS[m.cat][state.lang]));
    } else {
      const skin = FIELD_SKINS.find(f => f.mission === m.id);
      if (skin) showToast(t().labSkinUnlockedNote(state.lang === "zh" ? skin.zh : skin.en));
    }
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
    const is2025 = item.year === 2025;
    const sealed = is2026 && !state.solved.includes(item.cat);
    const isDeep = item.depth === "deep" && DEEP_READS_BY_ID[item.id];
    const pillLbl = is2026 ? copy.depthLab : (is2025 ? copy.depthLab2025 : (isDeep ? copy.depthDeep : copy.depthShort));
    const clickAttr = is2026
      ? `data-jump-mission="${item.cat}"`
      : (is2025 ? `data-jump-lab2025="${item.id}"` : (isDeep ? `data-open-deep="${item.id}"` : `data-open-quick="${item.id}"`));
    const actionLbl = is2025 ? copy.atlasPlay2025 : (isDeep ? copy.atlasReadDeep : copy.atlasReadQuick);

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
             <span style="color:var(--accent);font-weight:600;white-space:nowrap;">${esc(actionLbl)}</span>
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

// v4.0 Enriched Quick Discovery Modal for the 30 remaining decade cards (Zero Dead Clicks!)
function openQuickAtlasModal(id) {
  const item = ATLAS_BY_ID[id];
  if (!item) return;
  const L = state.lang;
  const copy = t();
  const slug = NOBEL_CAT_SLUGS[item.cat] || "physics";
  const officialUrl = `https://www.nobelprize.org/prizes/${slug}/${item.year}/summary/`;
  const popularUrl = `https://www.nobelprize.org/prizes/${slug}/${item.year}/popular-information/`;
  const directTerms = KB_DATA.filter(k => (k.decade_ids || []).includes(item.id));
  const fallbackTerms = KB_DATA.filter(k => k.cat === item.cat && !directTerms.includes(k));
  const matchingTerms = [...directTerms, ...fallbackTerms].slice(0, 5);
  const askQuery = L === "zh" ? `${item.year}年 ${item.zh}` : `${item.year} ${item.en}`;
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
      <div style="margin-top:12px;">
        <button type="button" class="btn-ghost" style="padding:8px 14px;font-size:12.5px;" data-quick-ask-kb="${esc(askQuery)}">${esc(copy.quickAskKB)} →</button>
      </div>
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
        <a href="${esc(popularUrl)}" target="_blank" rel="noopener" style="color:var(--accent);font-size:13px;font-weight:600;text-decoration:none;">${esc(copy.quickPopSource)} ↗</a>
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
  const payload = { id: state.passId, s: state.solved, s25: state.solved2025, w: state.world, sp: Object.keys(state.sparksDone).length };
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

  const totalSolved = state.solved.length + state.solved2025.length;
  document.getElementById("passStats").innerHTML = `
    <div class="stat-box"><div class="stat-val">${totalSolved}/12</div><div class="stat-lbl">${esc(copy.passStatSolved)}</div></div>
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

  const show2026Ledger = state.ledgerUnlockedManual || state.solved.length === 6;
  const ledgerRows = show2026Ledger ? [...NOBEL_2026, ...NOBEL_2025] : NOBEL_2025;
  const table = document.getElementById("ledgerTable");
  table.innerHTML = `
    <thead><tr>${copy.ledgerCols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
    <tbody>
      ${!show2026Ledger ? `
        <tr><td colspan="5" style="padding:14px 10px;background:var(--accent-soft);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <span style="font-size:13px;color:var(--ink-soft);">${esc(copy.ledgerSpoilerNotice)}</span>
            <button type="button" class="btn-primary" id="btnRevealLedger" style="padding:8px 16px;font-size:12.5px;">${esc(copy.ledgerRevealBtn)}</button>
          </div>
        </td></tr>
      ` : ""}
      ${ledgerRows.map(d => {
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

  const missionId = getActiveLabMission().id;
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

  // Direct Tactile Canvas Clicks (2025 Physics Microwave Pulse + 2026 IceCube DOMs + Sappho Papyrus Gaps)
  document.getElementById("bossCanvas").addEventListener("click", (e) => {
    const m = getActiveLabMission();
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

  // Live Tactile Instrument Sliders (all 12 labs)
  document.addEventListener("input", (e) => {
    const slider = e.target.closest("[data-slider-key]");
    if (slider) {
      const m = getActiveLabMission();
      const cfg = runtime.labCfgs[m.id];
      const key = slider.dataset.sliderKey;
      cfg[key] = Number(slider.value);
      if (m.id === "physics" && (Number(cfg.depth) < 1450 || Number(cfg.angle) > -15)) {
        cfg.lockedNodes = [];
      }
      if (m.id === "physics-2025") {
        cfg.pulsed = false;
      }
      const ev = renderLabHudAndCue(m, cfg);
      // Update readout badges cleanly without losing slider drag focus!
      if (key === "depth") { const el = document.getElementById("rdDepth"); if (el) el.textContent = `-${cfg.depth} m`; }
      if (key === "angle") { const el = document.getElementById("rdAngle"); if (el) el.textContent = `${cfg.angle > 0 ? "+" : ""}${cfg.angle}°`; }
      if (key === "wavelength") { const el = document.getElementById("rdWave"); if (el) el.textContent = `${cfg.wavelength} nm`; }
      if (key === "freq") { const el = document.getElementById("rdFreq"); if (el) el.textContent = cfg.freq === 0 ? (state.lang === "zh" ? "持续照射" : "Continuous") : `${cfg.freq} Hz`; }
      if (key === "rot") { const el = document.getElementById("rdRot"); if (el) el.textContent = `${cfg.rot}°`; }
      if (key === "seed") { const el = document.getElementById("rdSeed"); if (el) el.textContent = `${Number(cfg.seed).toFixed(2)}%`; }
      // 2025 live readouts
      if (key === "coolPct") { const el = document.getElementById("rdCool"); if (el) el.textContent = formatKelvin(coolPctToKelvin(cfg.coolPct)); }
      if (key === "bias") { const el = document.getElementById("rdBias"); if (el) el.textContent = `${cfg.bias}%`; }
      if (key === "ghz") { const el = document.getElementById("rdGhz"); if (el) el.textContent = `${Number(cfg.ghz).toFixed(1)} GHz`; }
      if (key === "strut") { const el = document.getElementById("rdStrut"); if (el) el.textContent = `${Number(cfg.strut).toFixed(1)} nm`; }
      if (key === "treg") { const el = document.getElementById("rdTreg"); if (el) el.textContent = `${cfg.treg}%`; }
      if (key === "flow") { const el = document.getElementById("rdFlow"); if (el) el.textContent = `${cfg.flow}%`; }
      if (key === "comp") { const el = document.getElementById("rdComp"); if (el) el.textContent = `${cfg.comp}%`; }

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
      if (m.id === "physics-2025") {
        const pb = document.getElementById("btnPhysics2025Pulse");
        if (pb) {
          pb.classList.remove("active");
          pb.textContent = state.lang === "zh" ? "发射微波脉冲（或直接点击左侧画布）" : "Fire Microwave Pulse (or Click Canvas)";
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
    const m = getActiveLabMission();
    const fb = document.getElementById("labFeedback");
    fb.className = "lab-feedback";
    fb.textContent = m.hint[state.lang];
  });
  document.getElementById("btnResetLab").addEventListener("click", () => {
    const m = getActiveLabMission();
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
      if (Array.isArray(dec.s25)) {
        const valid25 = MISSIONS_2025.map(x => x.id);
        state.solved2025 = Array.from(new Set(dec.s25.filter(x => valid25.includes(x))));
      }
      if (dec.w && getWorldMeta(dec.w)) state.world = dec.w;
      saveState();
      renderAll();
      showToast(t().toastSyncImported(state.solved.length + state.solved2025.length));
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

    const labYearBtn = e.target.closest("[data-lab-year]");
    if (labYearBtn) { selectLabYear(labYearBtn.dataset.labYear); return; }

    const labTab = e.target.closest("[data-lab-tab]");
    if (labTab) { selectMission(labTab.dataset.labTab, false); return; }

    const jumpBtn = e.target.closest("[data-jump-mission]");
    if (jumpBtn) { closeVaultModal(); selectMission(jumpBtn.dataset.jumpMission, true); return; }

    const jump2025Btn = e.target.closest("[data-jump-lab2025]");
    if (jump2025Btn) { closeVaultModal(); closeDeepReadModal(); selectLab2025(jump2025Btn.dataset.jumpLab2025, true); return; }

    if (e.target.closest(".js-jump-2025-physics")) {
      selectLab2025("physics-2025", true);
      return;
    }

    if (e.target.closest("#btnTogglePeek2025")) {
      const m = getActiveLabMission();
      runtime.peek2025[m.id] = !runtime.peek2025[m.id];
      renderBossLab();
      if (runtime.peek2025[m.id]) {
        const rp = document.getElementById("labRevealPanel");
        if (rp) setTimeout(() => rp.scrollIntoView({ behavior: "smooth", block: "nearest" }), 80);
      }
      return;
    }

    if (e.target.closest(".js-enter-lab")) {
      state.labYear = "2026";
      renderBossLab();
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
      const m = getActiveLabMission();
      runtime.labCfgs[m.id][ctrlBtn.dataset.ctrlKey] = ctrlBtn.dataset.ctrlVal;
      renderBossLab();
      return;
    }

    if (e.target.closest("#btnPhysics2025Pulse")) {
      const cfg = runtime.labCfgs["physics-2025"];
      cfg.pulsed = true;
      renderBossLab();
      const ev = evaluateLabState("physics-2025", cfg, state.lang);
      if (ev.win) handleRunLab();
      return;
    }

    const p25Toggle = e.target.closest("[data-toggle-peace25]");
    if (p25Toggle) {
      const id = p25Toggle.dataset.togglePeace25;
      const picks = runtime.labCfgs["peace-2025"].picks;
      const idx = picks.indexOf(id);
      if (idx >= 0) picks.splice(idx, 1); else picks.push(id);
      renderBossLab();
      return;
    }

    if (e.target.closest("#btnEcon2025Step")) {
      const cfg = runtime.labCfgs["economics-2025"];
      cfg.eras = computeNextEcon2025Era(cfg);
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
      renderBossRevealPanel(getActiveLabMission(), true);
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

    const quickAsk = e.target.closest("[data-quick-ask-kb]");
    if (quickAsk) {
      const q = quickAsk.dataset.quickAskKb;
      closeDeepReadModal();
      openKBDrawer();
      askKBAgent(q);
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
