/* ============================================================================
   NOBEL QUEST v5.0 — FREE-CHOICE DECADE DISCOVERY APPLICATION CORE
   Flagship Cosmic Horizon Default · 5 Orthogonal Worlds · 6 Field Skins
   18 Tactile Scientific Instruments (2026 [6] + 2025 [6] + Iconic Classics [6])
   60 / 60 Full-Depth Nobel Dossiers · 60 Annotated Bilingual SVG Plates
   Interest-First Curiosity Picker + Year Filter + Local Wishlist + Surprise-Me
   24 Intuition Sparks · Youth Inquiry Postcard PNG Studio · 96-Term KB Companion
   ============================================================================ */

const STORAGE_KEY = "nq_v35_state";
const PROPOSAL_KEY = "nq:proposal:v1";

const CAT_ORDER = ["physics", "medicine", "chemistry", "literature", "peace", "economics"];
const ROMAN_NUMS = ["I", "II", "III", "IV", "V", "VI"];
const ATLAS_YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017];

const INTEREST_THEMES = [
  { id: "cosmos",     glyph: "✦", zh: "宇宙与时空",     en: "Cosmos & Spacetime" },
  { id: "quantum",    glyph: "◎", zh: "量子与超强激光", en: "Quantum & Lasers" },
  { id: "ai_tech",    glyph: "◈", zh: "AI、芯片与电池", en: "AI, Chips & Batteries" },
  { id: "life_brain", glyph: "❖", zh: "大脑、基因与人体", en: "Brain, DNA & Body" },
  { id: "molecules",  glyph: "⬡", zh: "神奇材料与分子", en: "Smart Molecules" },
  { id: "society",    glyph: "△", zh: "人类、规则与博弈", en: "Society, Stories & Games" }
];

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
    btnKB: "96词科学词典",
    langToggle: "EN",
    vaultBtn: (n) => `破案解锁皮肤 · ${n}/6`,
    previewBanner: (name, sec) => `正在试穿限定皮肤「${name}」（剩余 ${sec} 秒自动返回）`,
    exitPreview: "立刻返回",

    airyEyebrow: "2017–2026 十年全量深度档案馆 · 18 台动手科学仪器",
    airyH1: "先挑最吸引你的谜题，<br/>亲手验证诺贝尔奖真相",
    airySub: "这里不按枯燥课本排队：18 台涵盖 2026、2025 与经典传奇诺奖的动手仪器 + 60 届全量深度图文档案，先按兴趣自由选、收藏想看清单，再动手调参揭秘！",
    airyCta: "进入当前实验台",
    airyAltCta: "按兴趣选 60 届谜题",

    botEyebrow: "山林静读 · 十年 60 届全深度科学谜题",
    botH1: "在 AI 秒出答案的时代，留一点时间挑一道真正着迷的问题",
    botSub: "轻触任一方青石碑，或在下方按宇宙、量子、大脑、电池等兴趣自由挑选；慢下来，在 18 台科学仪器上把因果亲手看清。",
    botCta: "走近这座实验台",

    acadEyebrow: "牛津手稿室 · 60 届完整卷宗与 18 台仪器",
    acadH1: "十年未拆封的科学手稿与实证仪器",
    acadSub: "点击左侧卷宗目录，或按兴趣主题自由浏览过去十年全部 60 届诺贝尔奖，走进实验台亲手操作仪器验证。",
    acadCta: "拆封进入实验台",

    cosEyebrow: "光学观测室 · 18 台动手仪器 · 60 届全深度图谱",
    cosH1: "拨动星盘，挑一道最让你<br/><strong>心痒的科学迷雾</strong>",
    cosSub: "不用按顺序排队——6 大兴趣主题任你先挑，18 台交互实验仪器（含 2026、2025 超导穿墙、LIGO 引力波、激光光镊、量子纠缠、锂电池与 CRISPR）+ 60 届全图文原理解析全部开放！",
    cosCta: "启动观测实验台",
    cos2025Cta: "直达 2025 诺奖物理：超导穿墙",
    cosAltCta: "按兴趣自由选 60 届",

    risoBadge: "豆油墨孔版特辑 · 18 台科学仪器 + 60 届全深度卷",
    risoH1: "别让标准答案偷走你的<mark>破案瞬间</mark>",
    risoSub: "把十年 60 届诺贝尔奖全部做成高密度动手仪器与图文档案：从黑洞引力波、激光光镊、辣椒热痛到 2025 超导穿墙，挑你最感兴趣的先玩！",
    risoCta: "立刻动手破案",

    // Curiosity Interest Dock
    interestEyebrow: "先选选看你最感兴趣的主题 · 60 届诺奖零空卡全开放",
    interestHint: "点任意兴趣标签直达精选谜题与仪器；每张卡片右上角点 ☆ 就能加入你的「想看清单」",
    interestAll: "全部 60 届",
    interestWishlist: (n) => `★ 我的想看清单 (${n})`,
    interestSurprise: "随机帮我挑一个",
    interestOpenClassic: "直达经典仪器 (6)",

    statusSealed: "迷雾封印",
    statusSolved: "已破译",
    status2025Open: "2025 实证开放",
    statusClassicOpen: "经典仪器开放",

    // Tactile Instrument Boss Lab (18 Labs across 3 Decks!)
    labEyebrow: "18 台动手科学仪器 · 2026 (6) + 2025 (6) + 经典传奇 (6)",
    labSecTitle: "拖滑块、发脉冲、做实验：18 台可亲手操作的诺奖级科学仪器",
    labSecSub: "三套实验盘一键切换：2026 迷雾探案（6 台）、2025 热门实证（6 台，含超导量子穿墙）、经典传奇实验室（LIGO 引力波、激光光镊、量子纠缠、锂电池、CRISPR 基因剪刀、辣椒与触觉离子门）！",
    labYear2026: "2026 迷雾关",
    labYear2025: "2025 热门仪器",
    labYearClassic: "经典传奇仪器",
    labYear2026Tag: "破案解锁皮肤",
    labYear2025Tag: "超导穿墙 / MOF",
    labYearClassicTag: "引力波 / 光镊 / 锂电 / CRISPR",
    labPeek2025Show: "边看原理与档案边做实验",
    labPeek2025Hide: "收起原理档案（专注实验）",
    labRun: "验证实验结论",
    labHint: "给我一条不剧透线索",
    labReset: "重置仪器",
    labIdleMsg: "动手拖动滑块、调整仪器或点击左侧画布；准备就绪后点击「验证实验结论」。遇到不懂的词随时点右上角打开 96 词科学词典。",
    labIdleMsg2025: "正在体验 2025 真实诺奖仪器！动手调参复现突破即可点亮徽章；如果想边读原理边做实验，可直接点上方「边看原理与档案边做实验」。",
    labIdleMsgClassic: "正在操作经典传奇诺奖仪器！亲手调出当年震惊世界的关键实验瞬间；随时可点上方「边看原理与档案边做实验」对照完整原理图解。",
    labSolvedBanner: "迷雾已散！你用真实科学家的思路亲手破译了这道 2026 诺贝尔奖谜题。",
    labSolvedBanner2025: "实验成功！你亲手复现了这道 2025 诺贝尔奖的核心科学机制——下方已完整展开官方核验档案、原理图解与进阶挑战。",
    labSolvedBannerClassic: "经典复现成功！你亲手重演了这项改写科学史的诺奖实验——下方已完整展开深度原理档案、科学接力线与进阶追问。",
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
    labClassicSolvedToast: (name) => `精彩！你亲手复现了经典诺奖实验「${name}」！`,
    errataLabel: "发现科学表述或数值可以更严谨？",
    errataBtn: "提交开放科学勘误 ↗",

    // Sparks (24 Total: 18 Timeless + 6 of 2026)
    sparksEyebrow: "24 道 30 秒直觉反转题 · 零剧透",
    sparksTitle: "三道选项里，哪一个会推翻你的第一直觉？",
    sparksSub: "18 道精选自 2017–2025 的反直觉科学热身题按主题任你挑，绝不剧透 2026 迷雾关；答完每题可直接跳转对应动手仪器或深度档案！",
    sparkModeAll: "全部经典热身 (18)",
    sparkThemeCosmos: "宇宙与量子 (6)",
    sparkThemeLife: "生命与人体 (6)",
    sparkThemeTech: "材料、AI 与博弈 (6)",
    sparkMode2026: (n) => `2026 破案彩蛋 (${n}/6)`,
    sparkCorrect: "直觉精准！",
    sparkWrong: "直觉翻车啦——这正是科学迷人的地方：",
    sparkOpenDeep: "打开深度图文档案",
    sparkOpenLab: "直达对应动手实验台",
    sparkShowAll: (rem) => `展开其余 ${rem} 道反直觉热身题`,
    sparkCollapse: "收起为精选 6 题",
    sparkLockedTitle: "迷雾封印中",
    sparkLockedDesc: "先在上方互动实验台亲手破译对应学科的 2026 谜题，即可解锁这道 2026 直觉彩蛋！",
    sparkGoLab: "去破译这关",

    // 60-Question Decade Atlas (60/60 FULL DEPTH · ZERO STUBS!)
    atlasEyebrow: "十年诺奖自由选单 · 2017–2026（全部 60 届满血开放，零空卡）",
    atlasTitle: "60 届全深度诺奖档案 × 18 台动手仪器 × 60 幅原创原理图解",
    atlasSub: "孩子可以按兴趣主题、年份、学科或关键词随便挑——18 项直达动手科学仪器，其余 42 项全部升级为含「谜题 → 卡点 → 突破 → 科学接力 → 原理图解」的完整深度档案！点右上角 ☆ 还能建自己的想看清单。",
    filterAll: "全部 60 届",
    filterLab: "动手仪器 (18)",
    filterDeep: "深度图文 (42)",
    catAll: "全学科",
    yearAll: "全部年份",
    searchPlaceholder: "搜你好奇的：黑洞、锂电池、光镊、辣椒、恐龙/古DNA、AI…",
    depthLab: "2026 仪器关",
    depthLab2025: "2025 仪器关",
    depthLabClassic: "经典仪器关",
    depthDeep: "深度图文档案",
    atlasSealedNote: "2026 迷雾封印中——点此前往仪器实验台亲手破译，解锁得主与完整图解档案。",
    atlasPlay2025: "启动 2025 科学仪器 →",
    atlasPlayClassic: "启动经典科学仪器 →",
    atlasReadDeep: "展开完整档案与图解 →",
    atlasShowAll: (rem) => `展开其余 ${rem} 届诺奖全量档案`,
    atlasCollapse: "收起为最新 3 年（2026–2024 共 18 届）",
    atlasEmpty: "没有找到匹配的谜题，试试切换主题、年份或清空搜索词。",
    atlasWishlistEmpty: "你的「想看清单」还是空的！点任意卡片右上角的 ☆，先把感兴趣的几道诺奖存进来吧。",
    deepPuzzle: "01 · 身边谜题",
    deepBottleneck: "02 · 前人卡点",
    deepBreakthrough: "03 · 核心突破",
    deepRelay: "04 · 科学接力棒",
    deepLimits: "诚实的科学边界",
    deepOpenQ: "留给少年的追问",
    deepRelatedKB: "关联 96 词科学词典（点击即查）",
    deepToProposal: "带着这道追问写一页纸提案",
    deepSource: "阅读 NobelPrize.org 官方原文",
    deepLaunchLab: "亲手操作这届诺奖科学仪器 →",

    // Passport, Proposal Studio & Postcard PNG / Feishu / Email
    passEyebrow: "匿名探索护照 · 零隐私采集",
    passTitle: "你的探索档案、明信片工坊与真问题投递",
    passSub: "无需注册、不收真实姓名或手机号。写好你的真问题后，可一键生成微信可长按保存的 3:4 高清提问明信片，并匿名投递至飞书多维表格与专用学者诊所邮箱。",
    passIdKicker: "匿名探索编号",
    passCopySync: "复制跨设备同步码",
    passStatSolved: "已破译科学仪器",
    passStatSkins: "已解锁限定皮肤",
    passStatSparks: "已完成直觉热身",
    passPrivacyNote: "严格遵守未成年人零隐私保护：提交前系统会自动扫描并脱敏任何误填的手机号或邮箱；同步码仅记录匿名编号、破译进度与想看收藏。",
    lblSyncImport: "从另一台设备恢复进度（粘贴 NQ3- 或 NQ2- 回执/同步码）",
    syncPlaceholder: "粘贴 NQ3-... 或 NQ2-... 代码",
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

    pcEyebrow: "3:4 高清收藏卡 · 微信内可直接长按保存",
    pcTitle: "你的「少年真问题明信片」已生成",
    pcTip: "手机/微信用户可直接长按下方图片保存或发给老师、家长与朋友；电脑端可点「下载 PNG 图片」。",
    pcDownload: "下载高清明信片 (PNG)",
    pcMailto: "用专用邮件客户端发送至诊所",
    pcCopyText: "复制匿名文字版",
    pcPiiWarn: "隐私保护提示：系统自动检测到并抹除了文本中疑似手机号或邮箱的信息，确保匿名安全。",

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
      "本站原创图文、60 幅科学原理矢量图、18 台诺奖交互仪器、4×45 分钟教案与 12 张翻转讨论卡遵循 CC BY-NC-SA 4.0 协议开放共享。",
      "所有诺贝尔奖官方名称与授奖词仅用于公益教育引用并完整标注 NobelPrize.org 一手出处；本站与诺贝尔基金会无官方隶属关系。",
      "零外部字体阻塞依赖，中国大陆微信内与海外校园均可秒开流畅运行，并公开欢迎学者提交科学勘误。",
      "课程设计对齐 UNESCO 国际可持续发展科学十年（IDSSD）倡导的开放科学素养、证据意识与跨学科探究精神。"
    ],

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

    vaultEyebrow: "游戏化审美奖励 · 破案限定皮肤库",
    vaultTitle: "6 套诺奖现场限定皮肤陈列馆",
    vaultSub: "5 大风格随时免费切换；下面 6 套灵感源自 2026 真实诺奖现场的限定皮肤，每亲手破译一道 2026 仪器关即可永久解锁。未解锁前，也可点「试穿 6 秒」提前体验！",
    vaultEquipped: "正在使用",
    vaultEquip: "换上此皮肤",
    vaultPreview: "试穿 6 秒",
    vaultSolveToUnlock: "去破译解锁",

    kbEyebrow: "96 词核验知识库 · 绝不剧透伴学助手",
    kbTitle: "少年科学词典 & 启发式伴学",
    kbSub: "收录 96 个 11–18 岁听得懂的核心科学概念（覆盖 2017–2026 全部 60 届诺奖：约瑟夫森结、光镊、锂枝晶、TRPV1、HIF、古基因组等）。查词秒懂，问仪器关只给启发线索！",
    kbInputPh: "搜科学词（如：激光光镊、锂枝晶、约瑟夫森结、TRPV1、赢家诅咒），或问「给个线索」…",
    kbSend: "提问",
    kbWelcome: "你好！点下方任意学科浏览 96 个核验科学词条，或直接输入看不懂的词（例如「激光光镊」「锂枝晶」「约瑟夫森结」「TRPV1」）。问实验仪器时，我会给启发线索、绝不剧透答案。",
    kbPromptChips: ["约瑟夫森结", "激光光镊", "锂枝晶", "TRPV1", "MOF", "给个线索"],
    kbAnalogyPrefix: "生活类比：",

    footStatement: "诺贝尔探索 · 非营利青少年科学公益项目 · CC BY-NC-SA 4.0 · 与诺贝尔基金会无官方隶属关系",
    footEducators: "自由共学与教师共建包",
    footScholars: "2025–2026 事实核验与儿童保护",
    footKB: "打开 96 词科学词典",
    footErrata: "报告科学勘误",

    toastSyncCopied: "NQ3 匿名回执/同步码已复制！贴给社团老师可汇总班级进度，或在另一台设备粘贴无账号恢复。",
    toastSyncImported: (n) => `进度恢复成功！已同步 ${n} 道破译记录与观察笔记。`,
    toastSyncInvalid: "回执码格式不对，请确认完整复制了 NQ3- 或 NQ2- 开头的代码。",
    toastMdExported: "已下载你的一页纸研究提案（Markdown 格式）！",
    toastPostcardCopied: "已复制收件邮箱与匿名投稿正文！可直接粘贴发往 2684840998@qq.com 或发给老师。",
    toastClinicSavedRemote: "已通过零隐私防火墙直达飞书多维表格 / 专用诊所邮箱！",
    toastClinicSavedLocal: "已完成零隐私脱敏并存入诊所记录，已为你打开高清明信片与 2684840998@qq.com 邮件发送入口！",
    toastPropEmpty: "先写下提案标题和你的观察现象再生成明信片哦。",
    toastCircleJoined: (c) => `已绑定当前试点批次「${c}」并开启 3 步课堂任务条`,
    toastStarAdded: "已加入你的「★ 想看清单」，随时在自由选单里查看！",
    toastStarRemoved: "已从「想看清单」移出。",
    toastSurprise: (yr, title) => `为你随机抽中 ${yr} 年谜题：「${title}」`,

    // v6.0 School Club & Take-Home Pilot Copy (ZH)
    projectorOff: "投影大屏",
    projectorOn: "退出投影模式",
    interestOpenPilotKit: "社团课纸质单 & 教师台",
    pilotBarTitle: (code) => `校园试点任务 · 批次 ${code}`,
    pilotStep1: "① 调通 1 台实验仪器并记观察",
    pilotStep2: "② 挑战 2 道直觉热身",
    pilotStep3: "③ 写 1 个真问题生成证书",
    pilotDismiss: "收起任务条",

    journalEyebrow: "防“拉绿滑块就走” · 3 格实验观察单（自动保存）",
    journalBringBtn: "一键带入一页纸研究提案 →",
    journalLbl1: "1. 实验前我的猜想",
    journalPh1: "在拖动滑块前，我原本以为调这个参数会发生什么？",
    journalLbl2: "2. 改变量与反常观察",
    journalPh2: "我故意改了哪个参数？画面/数据出现了什么意料之外的变化？",
    journalLbl3: "3. 我最想追问的为什么",
    journalPh3: "看完原理图解后，还有哪一步因果让我特别想问教授？",
    toastJournalBrought: "已把你的 3 格实验观察自动带入「一页纸研究提案」，补充几句就能生成明信片！",

    btnGenCertificate: "生成探索者成长证书 (PNG)",
    certEyebrow: "3:4 博物馆级成长档案 · 微信长按可存 / A4 可打印",
    certTitle: "你的「少年诺贝尔探索者成长证书」已生成",
    certTip: "展示你的 18 台仪器实操矩阵、直觉挑战战绩与主打真问题。可长按发给老师和家长，或连同 NQ3 回执码一起交回社团。",
    certDownload: "下载高清成长证书 (PNG)",
    certCopyReceipt: "复制 NQ3 匿名回执码",
    passCohortPrefix: "试点批次：",
    pcMailtoDirect: (email) => `唤起邮件发至 ${email}`,
    pcCopyEmailBody: "一键复制邮箱 + 投稿正文（微信/网页邮箱防失效）",

    pulseEyebrow: "试点体验 30 秒小纸条 · 帮我们打磨得更好用",
    pulseTitle: "今天玩得过瘾吗？点 3 下告诉我们真实感受",
    pulseQ1: "1. 你最喜欢的环节",
    pulseOpts1: ["动手科学仪器", "60届原理图解", "30秒直觉热身", "换皮肤与天气", "96词科学词典"],
    pulseQ2: "2. 内容难易体感",
    pulseOpts2: ["刚刚好很上头", "稍微偏难一点", "还想更硬核", "个别词看不懂"],
    pulseQ3: "3. 手机/电脑流畅度",
    pulseOpts3: ["非常丝滑", "偶尔有一点卡", "屏幕字偏小"],
    pulseNoteLbl: "一句话建议或最想再加哪台诺奖仪器（选填，勿填姓名电话）",
    pulseNotePh: "例如：想多加一台黑洞模拟仪，或某页字再大一点…",
    pulseMailBtn: (email) => `邮件发给试点团队 (${email})`,
    pulseCopyBtn: "复制小纸条 + 回执码（发微信/飞书）",
    toastPulseCopied: "30 秒试点小纸条与 NQ3 回执码已复制！直接粘贴发给老师或发至 2684840998@qq.com 即可。",

    echoBadge: "示范回信格式 · Sample Reply Template（仅展示 150 字苏格拉底启发结构，非真实教授署名）",

    lblPilotCohort: "1. 班级 / 社团试点代号（纯匿名，如 CLUB-2026-A）",
    lblPilotEntry: "2. 扫码后孩子默认直达哪台仪器 / 主题",
    pilotEntryFree: "自由选台首页（全部 18 台仪器 + 60 届档案）",
    btnPrintStudentHandout: "打印 A4 纸质《学生居家学习任务单》",
    btnPrintSchoolBrief: "打印 A4《校方与家长 1 页纸说明函》",
    btnCopyPilotUrl: "复制课堂直达链接",
    btnDownloadOffline: "下载校园机房离线单文件版 (.html)",
    pilotQrCaption: "微信 / 手机直接扫码\n回家秒开对应实验台",
    toastPilotUrlCopied: "课堂直达链接已复制！也可直接打印右侧 A4 纸质单发给学生带回家扫码。",
    toastPrintReady: "正在呼出浏览器 A4 白底省墨打印/存 PDF 视图…",

    aggEyebrow: "老师端免登录 · 班级试点批量汇总台（100% 本地浏览器计算，零隐私上传）",
    aggTitle: "把全班学生交回的匿名 NQ3 / NQ2 回执码整列粘贴进来，秒出班级热力图",
    aggSub: "无需建账号、无需后台数据库。学生把匿名回执码发进社团微信群/飞书群后，老师整段复制粘入下方框内（夹杂聊天文字也没关系，系统会自动提取所有 NQ3-/NQ2- 代码），立刻统计 18 台仪器通关热度、全班提问清单并一键导出 Excel CSV！",
    aggPh: "在这里粘贴任意多行学生发回的 NQ3-... 或 NQ2-... 匿名回执码（可直接粘贴整段微信群接龙文字）…",
    aggBtnParse: "解析并生成班级试点报告",
    aggBtnDemo: "填入 5 名模拟学生示范数据",
    aggBtnCsv: "一键导出 Excel 表格 (.csv)",
    aggBtnClear: "清空",
    aggEmpty: "还没有粘贴回执码——可以先点「填入 5 名模拟学生示范数据」体验 1 秒汇总效果！",
    aggKpis: ["参与学生（去重）", "人均调通仪器", "人均直觉热身", "已写真问题提案"],
    aggHeatmapTitle: "18 台诺奖仪器班级探索热力图（一眼看清孩子最爱哪台、哪台最容易卡壳）",
    aggTableTitle: "全班匿名探索进度与真问题清单（可挑选最亮眼 3–5 题发往学者问题诊所）",
    aggTableCols: ["匿名编号", "试点批次", "仪器进度", "直觉/笔记", "主打科学真问题与核心卡点"],
    toastCsvExported: "已导出 UTF-8 Excel 兼容表格 (.csv)，直接用 Excel / WPS 打开即可！",
    toastAggParsed: (n) => `已解析 ${n} 位匿名学生的试点回执数据！`
  },

  en: {
    pageTitle: "Nobel Quest — Open Youth Science Mystery Archive",
    brandMain: "Nobel Quest",
    brandSub: "OPEN YOUTH SCIENCE MYSTERY ARCHIVE",
    navExplore: "Explore Mysteries",
    navPassport: "My Passport",
    navScholars: "Scholars & Openness",
    btnKB: "96-Term Dictionary",
    langToggle: "中文",
    vaultBtn: (n) => `Discovery Skins · ${n}/6`,
    previewBanner: (name, sec) => `Live previewing locked skin "${name}" (${sec}s remaining)`,
    exitPreview: "Return Now",

    airyEyebrow: "2017–2026 FULL-DEPTH ARCHIVE · 18 TACTILE INSTRUMENTS",
    airyH1: "Pick What Sparks You.<br/>Operate Real Nobel Science.",
    airySub: "Skip rigid textbook order: explore 60 full-depth Nobel dossiers by interest theme, bookmark your own watchlist, and operate 18 hands-on instruments from 2026, 2025, and iconic classics.",
    airyCta: "Enter Active Instrument",
    airyAltCta: "Pick by Interest (All 60)",

    botEyebrow: "CALM INQUIRY · 60 FULL-DEPTH MYSTERIES & 18 LABS",
    botH1: "When AI answers in one second, choose a puzzle you truly want to explore.",
    botSub: "Tap any stone tablet or filter all 60 prizes by cosmos, quantum lasers, batteries, DNA, or human stories—then test causality firsthand across 18 tactile labs.",
    botCta: "Step Into This Lab",

    acadEyebrow: "OXFORD ARCHIVE FOLIO · 60 FULL DOSSIERS & 18 LABS",
    acadH1: "A Full Decade of Manuscripts & Live Instruments",
    acadSub: "Browse all 60 Nobel breakthroughs by interest theme or year, star your favorites, and step into 18 playable scientific instruments.",
    acadCta: "Unseal & Enter Lab",

    cosEyebrow: "OPTICAL OBSERVATORY · 18 LIVE LABS · 60 FULL DOSSIERS",
    cosH1: "Pick whatever sparks<br/><strong>your curiosity first.</strong>",
    cosSub: "Browse freely across 6 curiosity themes and 10 Nobel years! Every single one of our 60 prizes now opens into full depth—plus 18 playable labs (2026, 2025 Quantum Tunnelling, LIGO, Optical Tweezers, Bell Test, Li-Ion Battery, CRISPR, and Chili/Touch Sensors).",
    cosCta: "Launch Lab Instrument",
    cos2025Cta: "Try 2025 Physics: Quantum Tunnelling",
    cosAltCta: "Pick by Interest (All 60)",

    risoBadge: "SOY-INK EDITION · 18 TACTILE LABS + 60 FULL DOSSIERS",
    risoH1: "Don't let spoilers steal the <mark>moment of discovery</mark>.",
    risoSub: "All 60 Nobel breakthroughs from 2017–2026 rebuilt at full depth—grav waves, laser tweezers, lithium batteries, chili ion gates, and 2025 superconducting tunnelling. Pick your favorite first!",
    risoCta: "Crack This Case",

    interestEyebrow: "START WITH WHAT CATCHES YOUR EYE · 60/60 FULL DEPTH (ZERO STUBS)",
    interestHint: "Tap any curiosity theme to jump straight to matching labs & dossiers, or star ☆ any card to build your personal watchlist.",
    interestAll: "All 60 Prizes",
    interestWishlist: (n) => `★ My Watchlist (${n})`,
    interestSurprise: "Surprise Me!",
    interestOpenClassic: "Iconic Classics Labs (6)",

    statusSealed: "Sealed",
    statusSolved: "Solved",
    status2025Open: "2025 Live Lab",
    statusClassicOpen: "Classic Live Lab",

    labEyebrow: "18 TACTILE SCIENTIFIC INSTRUMENTS · 2026 (6) + 2025 (6) + CLASSICS (6)",
    labSecTitle: "Drag Sliders. Fire Pulses. Operate 18 Real Nobel Instruments.",
    labSecSub: "Switch cleanly between 2026 Fog-of-War labs (6), 2025 Featured Labs (6), and 6 Iconic Classics (LIGO Gravitational Waves, Optical Tweezers, Bell Entanglement, Li-Ion Battery, CRISPR-Cas9, and TRPV1/PIEZO2 Sensory Channels).",
    labYear2026: "2026 Fog-of-War",
    labYear2025: "2025 Featured",
    labYearClassic: "Iconic Classics",
    labYear2026Tag: "Unlocks Field Skins",
    labYear2025Tag: "Quantum Chip / MOF",
    labYearClassicTag: "LIGO / Tweezers / Li-Ion / CRISPR",
    labPeek2025Show: "Study Dossier Alongside Lab",
    labPeek2025Hide: "Hide Dossier (Lab Focus)",
    labRun: "Verify Lab Result",
    labHint: "Spoiler-Free Clue",
    labReset: "Reset Instrument",
    labIdleMsg: "Adjust the live controls or interact directly with the canvas on the left, then click 'Verify Lab Result'. Tap '96-Term Dictionary' anytime for clear science concepts.",
    labIdleMsg2025: "Operating a verified 2025 Nobel instrument! Recreate the breakthrough to earn your badge—or tap 'Study Dossier Alongside Lab' above anytime.",
    labIdleMsgClassic: "Operating an Iconic Classic Nobel instrument! Recreate the landmark experiment firsthand—or toggle 'Study Dossier Alongside Lab' to read the diagram side by side.",
    labSolvedBanner: "Seal broken! You independently recreated the breakthrough logic behind the 2026 Nobel Prize.",
    labSolvedBanner2025: "Breakthrough recreated! You operated the core mechanism behind this 2025 Nobel Prize—explore the verified dossier, SVG diagram, and Stage 2 challenge below.",
    labSolvedBannerClassic: "Classic breakthrough recreated! Explore the full verified dossier, annotated SVG plate, scientific relay, and frontier challenge below.",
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
    labClassicSolvedToast: (name) => `Awesome! You recreated the iconic Nobel experiment: ${name}!`,
    errataLabel: "Spot a scientific detail we can make even sharper?",
    errataBtn: "Report Scientific Errata ↗",

    sparksEyebrow: "24 THIRTY-SECOND INTUITION SPARKS · ZERO SPOILERS",
    sparksTitle: "Which Answer Flips Your First Instinct?",
    sparksSub: "Pick from 18 open intuition teasers across Cosmos & Quantum, Life & Body, and Materials/AI/Game Theory—plus 6 unlockable 2026 bonus sparks. Every spark jumps straight to its lab or full dossier!",
    sparkModeAll: "All Open Sparks (18)",
    sparkThemeCosmos: "Cosmos & Quantum (6)",
    sparkThemeLife: "Life & Body (6)",
    sparkThemeTech: "Materials, AI & Games (6)",
    sparkMode2026: (n) => `2026 Bonus (${n}/6)`,
    sparkCorrect: "Spot on!",
    sparkWrong: "Intuition trap sprung—that's the fun of real science:",
    sparkOpenDeep: "Open Full Dossier & SVG",
    sparkOpenLab: "Launch Playable Lab",
    sparkShowAll: (rem) => `Show Remaining ${rem} Intuition Sparks`,
    sparkCollapse: "Collapse to Featured 6",
    sparkLockedTitle: "Mystery Still Sealed",
    sparkLockedDesc: "Solve this discipline's interactive 2026 instrument above to unlock its bonus spark without spoilers.",
    sparkGoLab: "Go to Lab",

    atlasEyebrow: "FREE-CHOICE DECADE ATLAS · 2017–2026 (60/60 FULL DEPTH · ZERO STUBS)",
    atlasTitle: "60 Full Nobel Dossiers × 18 Playable Labs × 60 Annotated SVG Plates",
    atlasSub: "Filter by curiosity theme, year, discipline, or keyword—every single card now opens into either an interactive scientific lab (18) or a full illustrated deep dossier (42). Star ☆ any card to build your personal watchlist!",
    filterAll: "All 60",
    filterLab: "Tactile Labs (18)",
    filterDeep: "Deep Dossiers (42)",
    catAll: "All Fields",
    yearAll: "All Years",
    searchPlaceholder: "Search: black hole, battery, tweezers, chili, ancient DNA, AI...",
    depthLab: "2026 Lab",
    depthLab2025: "2025 Lab",
    depthLabClassic: "Classic Lab",
    depthDeep: "Full Dossier",
    atlasSealedNote: "Sealed in 2026 Fog of War — click to operate the interactive lab and reveal the full dossier.",
    atlasPlay2025: "Launch 2025 Instrument →",
    atlasPlayClassic: "Launch Classic Lab →",
    atlasReadDeep: "Open Full Dossier & SVG →",
    atlasShowAll: (rem) => `Show Remaining ${rem} Full Decade Dossiers`,
    atlasCollapse: "Show Latest 3 Years (2026–2024 · 18)",
    atlasEmpty: "No matching mysteries found. Try another theme, year, or keyword.",
    atlasWishlistEmpty: "Your Watchlist is empty! Tap ☆ on any card that catches your eye to save it for later.",
    deepPuzzle: "01 · The Puzzle",
    deepBottleneck: "02 · The Bottleneck",
    deepBreakthrough: "03 · The Breakthrough",
    deepRelay: "04 · Multi-Decade Scientific Relay",
    deepLimits: "Honest Scientific Limits",
    deepOpenQ: "Open Question for Young Explorers",
    deepRelatedKB: "Linked 96-Term Dictionary Entries (Click to Read)",
    deepToProposal: "Draft a Research Proposal From This Question",
    deepSource: "Read Official NobelPrize.org Source",
    deepLaunchLab: "Operate This Prize's Interactive Lab →",

    passEyebrow: "ANONYMOUS EXPLORER PASSPORT · ZERO PII",
    passTitle: "Your Archive, Postcard Studio & Clinic Submission",
    passSub: "No accounts, no real names, no leaderboards. Turn your structured question into a collectible 3:4 PNG postcard and submit anonymously to our Feishu / Email Question Clinic.",
    passIdKicker: "Anonymous Explorer ID",
    passCopySync: "Copy Portable Sync Code",
    passStatSolved: "Tactile Labs Solved",
    passStatSkins: "Field Skins Unlocked",
    passStatSparks: "Sparks Completed",
    passPrivacyNote: "Strict Zero-PII Safeguarding: automated front- and back-end filters strip accidental phone numbers or email addresses before any inquiry leaves your browser.",
    lblSyncImport: "Restore Progress From Another Device (Paste NQ3- or NQ2- Code)",
    syncPlaceholder: "Paste NQ3-... or NQ2-... receipt code",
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
    schSub: "Nobel Quest enforces zero AI-invented claims, dual-layer zero-PII child safeguarding, primary-source attribution to NobelPrize.org across all 2017–2026 dossiers, open CC BY-NC-SA 4.0 licensing, and public errata.",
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
      "Original text, 60 annotated SVG scientific diagrams, 18 tactile lab instruments, 4×45-min lesson plans, and 12 discussion cards are shared under CC BY-NC-SA 4.0.",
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

    kbEyebrow: "96-TERM VERIFIED KNOWLEDGE BASE · NO-SPOILER COMPANION",
    kbTitle: "Youth Science Dictionary & Socratic Guide",
    kbSub: "96 plain-language science concepts for ages 11–18 across the full decade (Josephson junctions, optical tweezers, dendrites, TRPV1, HIF, paleogenomics, and all 2026 concepts) with strict no-spoiler clues.",
    kbInputPh: "Search a term (optical tweezers, dendrite, TRPV1, Josephson, MOF) or ask for a clue...",
    kbSend: "Ask",
    kbWelcome: "Welcome! Filter any field below to browse all 96 verified science terms, or ask about optical tweezers, dendrites, TRPV1, Josephson junctions, or MOFs. For unsolved labs, I give Socratic clues and never spoil.",
    kbPromptChips: ["Josephson junction", "optical tweezers", "dendrite", "TRPV1", "MOF", "give me a clue"],
    kbAnalogyPrefix: "Everyday analogy: ",

    footStatement: "Nobel Quest · Non-Profit Youth Science Initiative · CC BY-NC-SA 4.0 · Independent from the Nobel Foundation",
    footEducators: "Open Study Circles & Teacher Kit",
    footScholars: "2025–2026 Fact-Check & Safeguarding",
    footKB: "Open 96-Term Dictionary",
    footErrata: "Report Scientific Errata",

    toastSyncCopied: "NQ3 anonymous receipt/sync code copied! Share with your teacher or paste on another device to restore.",
    toastSyncImported: (n) => `Progress restored! Synced ${n} solved labs & lab notes.`,
    toastSyncInvalid: "Invalid code. Please paste the full NQ3- or NQ2- receipt code.",
    toastMdExported: "Downloaded your One-Page Research Proposal (.md)!",
    toastPostcardCopied: "Copied clinic email & anonymized inquiry text! Paste into any email app or send to 2684840998@qq.com.",
    toastClinicSavedRemote: "Delivered cleanly through Zero-PII firewall to Feishu Bitable / Clinic Email!",
    toastClinicSavedLocal: "Anonymized & saved! Opening your Postcard PNG & direct 2684840998@qq.com email dispatch.",
    toastPropEmpty: "Please enter at least a proposal title and observed phenomenon first.",
    toastCircleJoined: (c) => `Joined pilot cohort "${c}" with 3-step classroom quest bar`,
    toastStarAdded: "Saved to your ★ Watchlist! View anytime in the Decade Atlas.",
    toastStarRemoved: "Removed from your Watchlist.",
    toastSurprise: (yr, title) => `Random pick (${yr}): "${title}"`,

    // v6.0 School Club & Take-Home Pilot Copy (Pure EN - 0 CJK)
    projectorOff: "Projector",
    projectorOn: "Exit Projector",
    interestOpenPilotKit: "Club Handout & Teacher Kit",
    pilotBarTitle: (code) => `School Pilot Quest · Cohort ${code}`,
    pilotStep1: "1. Solve 1 Lab & Log Observation",
    pilotStep2: "2. Try 2 Intuition Sparks",
    pilotStep3: "3. Draft 1 Question & Certificate",
    pilotDismiss: "Hide Bar",

    journalEyebrow: "3-SLOT SCIENTIFIC OBSERVATION LOG (AUTO-SAVED · THINK BEYOND SLIDERS)",
    journalBringBtn: "Send to 1-Page Research Proposal →",
    journalLbl1: "1. Prediction Before Running",
    journalPh1: "Before dragging controls, what did you expect this parameter to do?",
    journalLbl2: "2. Variable Tested & Surprising Result",
    journalPh2: "Which variable did you change, and what unexpected pattern appeared?",
    journalLbl3: "3. Genuine Follow-Up Why",
    journalPh3: "After seeing the diagram, what causal puzzle still makes you curious?",
    toastJournalBrought: "Loaded your 3-slot observation notes into the 1-Page Proposal Workbench!",

    btnGenCertificate: "Explorer Certificate (PNG)",
    certEyebrow: "3:4 COLLECTIBLE ACHIEVEMENT RECORD · PRINTABLE & MOBILE READY",
    certTitle: "Your Young Nobel Explorer Certificate Is Ready",
    certTip: "Showcases your 18-instrument mastery matrix, spark stats, and flagship question. Long-press on mobile or download PNG to share with teachers & parents.",
    certDownload: "Download High-DPI Certificate (PNG)",
    certCopyReceipt: "Copy NQ3 Receipt Code",
    passCohortPrefix: "COHORT: ",
    pcMailtoDirect: (email) => `Email to ${email}`,
    pcCopyEmailBody: "Copy Inbox Address + Full Anonymized Text",

    pulseEyebrow: "30-SECOND PILOT PULSE CHECK · HELP US IMPROVE",
    pulseTitle: "How Did Today's Exploration Feel? Tap 3 Quick Signals",
    pulseQ1: "1. Favorite Part",
    pulseOpts1: ["Tactile Instruments", "60 SVG Dossiers", "30s Intuition Sparks", "Worlds & Weather", "96-Term Dictionary"],
    pulseQ2: "2. Difficulty Level",
    pulseOpts2: ["Just Right & Fun", "Slightly Challenging", "Want Deeper Science", "Some Terms Unclear"],
    pulseQ3: "3. Device Smoothness",
    pulseOpts3: ["Super Smooth", "Minor Lag", "Text Slightly Small"],
    pulseNoteLbl: "One-line suggestion or Nobel instrument you want next (optional, no real names)",
    pulseNotePh: "e.g., Add a black-hole orbit simulator or bigger slider labels...",
    pulseMailBtn: (email) => `Email Pilot Team (${email})`,
    pulseCopyBtn: "Copy Pulse + NQ3 Receipt",
    toastPulseCopied: "30-second Pilot Pulse & NQ3 Receipt copied! Paste into email or send to 2684840998@qq.com.",

    echoBadge: "Sample Socratic Reply Structure (150-Word Format Preview — Not a Real Professor Signature)",

    lblPilotCohort: "1. Club / School Pilot Cohort Code (Anonymous, e.g. CLUB-2026-A)",
    lblPilotEntry: "2. Featured Destination When Students Scan QR at Home",
    pilotEntryFree: "Free-Choice Home (All 18 Labs + 60 Full Dossiers)",
    btnPrintStudentHandout: "Print A4 Student Take-Home Handout",
    btnPrintSchoolBrief: "Print A4 Principal & Parent Brief",
    btnCopyPilotUrl: "Copy Direct Classroom Link",
    btnDownloadOffline: "Download Offline Single-File HTML",
    pilotQrCaption: "Scan With Phone at Home\nOpens Featured Lab Directly",
    toastPilotUrlCopied: "Direct classroom link copied! Print the A4 Student Handout to share the scannable QR code.",
    toastPrintReady: "Opening ink-saving white-paper A4 print / Save-as-PDF sheet...",

    aggEyebrow: "ZERO-LOGIN TEACHER PILOT AGGREGATOR (100% LOCAL IN-BROWSER · ZERO PII UPLOAD)",
    aggTitle: "Paste Student Anonymous NQ3 / NQ2 Receipt Codes for Instant Class Analytics",
    aggSub: "Zero accounts, zero backend servers. Paste a whole batch of anonymous student receipt codes below (even mixed inside chat messages—tokens are extracted automatically) to view an 18-lab completion heatmap, class questions wall, and export Excel CSV.",
    aggPh: "Paste any number of student NQ3-... or NQ2-... receipt codes here (one per line or pasted straight from group chat)...",
    aggBtnParse: "Analyze Class Pilot Receipts",
    aggBtnDemo: "Load 5 Demo Student Receipts",
    aggBtnCsv: "Export Excel CSV (.csv)",
    aggBtnClear: "Clear",
    aggEmpty: "No receipts pasted yet — click 'Load 5 Demo Student Receipts' to preview instant class analytics!",
    aggKpis: ["Unique Students", "Avg Labs Mastered", "Avg Sparks Solved", "Proposals Drafted"],
    aggHeatmapTitle: "18-Instrument Class Mastery Heatmap (Spot Top Favorites & Bottlenecks Instantly)",
    aggTableTitle: "Anonymous Student Progress & Standout Questions (Pick 3–5 for Scholar Clinic)",
    aggTableCols: ["Explorer ID", "Cohort", "Labs", "Sparks / Notes", "Flagship Research Question & Stuck Point"],
    toastCsvExported: "Exported UTF-8 Excel-ready CSV file!",
    toastAggParsed: (n) => `Analyzed anonymous pilot receipts from ${n} students!`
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

// ============================================================================
// 6 ICONIC CLASSICS TACTILE INSTRUMENTS (2017–2022 BLOCKBUSTER NOBEL LABS · v5.0!)
// ============================================================================
const MISSIONS_CLASSIC = [
  {
    id: "physics-2017",
    cat: "physics",
    year: 2017,
    deck: "classic",
    tabZh: "2017 引力波 LIGO",
    tabEn: "2017 LIGO Waves",
    codeZh: "经典档案 01 · 2017 物理学",
    codeEn: "CLASSIC 01 · 2017 PHYSICS",
    domain: { zh: "引力波 · 激光干涉仪", en: "Gravitational Waves · LIGO" },
    fogTitle: { zh: "13 亿光年外双黑洞相撞，怎么听见质子万分之一宽的时空涟漪？", en: "How did LIGO hear two colliding black holes shifting space by 1/10,000th of a proton?" },
    brief: {
      zh: "你正在操控 4 公里长的 LIGO 激光干涉仪！先提高多层主动隔震过滤卡车与海浪噪声，再把两条激光臂的相位差精确调到 180° 形成完全相消暗斑，最后捕捉双黑洞并合前 0.2 秒的「啁啾」波形！",
      en: "Operate LIGO's 4-km laser arms! Raise multi-stage seismic isolation above ground noise, lock the two arms at 180° dark-fringe cancellation, then capture the rising 0.2-second black-hole merger chirp!"
    },
    hint: {
      zh: "三步要领：① 把多层隔震拉到 85% 以上；② 把两臂激光相位差调到 172°–188°（180° 暗斑）；③ 点击画布或「捕捉双黑洞啁啾信号」！",
      en: "Three steps: (1) Raise seismic isolation ≥ 85%; (2) lock arm phase near 180° (172°–188°); (3) click the canvas or 'Capture Black-Hole Chirp'!"
    },
    defaultCfg: { isolation: 25, phaseDeg: 40, captured: false },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("physics-2017", cfg, lang);
      if (ev.win) return null;
      if (!ev.isoOk) return lang === "zh" ? `当前隔震度仅 ${ev.iso}%，附近公路卡车和海浪把 10⁻¹⁸ m 的时空涟漪彻底淹没了——把多层隔震提高到 85% 以上！` : `At ${ev.iso}% isolation, ground vibrations drown out the 10⁻¹⁸ m ripple—raise seismic isolation to ≥ 85%!`;
      if (!ev.phaseOk) return lang === "zh" ? `两臂激光相位差 ${ev.phase}° 还没完全抵消，强光泄漏盖住了微弱波动——微调到 180° 附近（172°–188°）锁死暗斑！` : `At ${ev.phase}°, steady laser light floods the photodiode—tune arm phase near 180° (172°–188°) for a pitch-black baseline!`;
      return lang === "zh" ? "背景已经静如深空！点击左侧示波器画布或「捕捉双黑洞啁啾信号」锁定 GW150914！" : "Ultra-quiet dark fringe locked! Click the canvas or 'Capture Black-Hole Chirp' to record GW150914!";
    },
    stage2: {
      qZh: "进阶宇宙侦探追问：为什么 LIGO 要特意在相距 3,002 公里的汉福德和利文斯顿建两台一模一样的探测站？",
      qEn: "Frontier Challenge: Why did physicists build two identical LIGO detectors 3,002 km apart across the United States?",
      optZh: ["只有相隔 3,002 公里的两地以光速时间差（约 7 毫秒）同时录到一模一样的啁啾波，才能排除本地卡车地震并三角定位宇宙方向", "因为一台仪器长度不够 4 公里"],
      optEn: ["Matching the exact chirp 7 ms apart (at light speed) across 3,002 km rules out local tremors and triangulates the sky direction", "Because one detector alone couldn't fit a laser"],
      ans: 0,
      expZh: "精准！双站（后来还加入了欧洲 Virgo 与日本 KAGRA）联手交叉印证，彻底堵死了本地假警报，还能给望远镜指明黑洞/中子星碰撞的方位。",
      expEn: "Spot on! Coincident light-speed detections across continents rule out local noise and pinpoint cosmic mergers on the sky."
    }
  },
  {
    id: "physics-2018",
    cat: "physics",
    year: 2018,
    deck: "classic",
    tabZh: "2018 激光光镊",
    tabEn: "2018 Optical Tweezers",
    codeZh: "经典档案 02 · 2018 物理学",
    codeEn: "CLASSIC 02 · 2018 PHYSICS",
    domain: { zh: "激光光镊 · 飞秒光学", en: "Optical Tweezers · CPA Lasers" },
    fogTitle: { zh: "科幻里的「牵引光束」成真了：怎样用激光凭空夹住活细胞却不烫伤它？", en: "Real-life sci-fi tractor beam: how do you trap a living cell in laser light without cooking it?" },
    brief: {
      zh: "阿瑟·阿什金发现：只要把透镜聚焦调得足够陡峭（高数值孔径 NA），向内的光学梯度力就会反超向前推力！调好聚焦角与温和红外功率，无损悬浮夹住正在飘动的活细胞。",
      en: "Arthur Ashkin proved a steeply focused laser generates an inward gradient force stronger than forward push! Tune lens focusing (NA) and gentle infrared power to trap the drifting live cell safely."
    },
    hint: {
      zh: "把透镜数值孔径 NA 调到 1.15 以上让向内梯度力占优，把红外功率控制在温和的 18–55 mW（既抓稳又不把细胞烤熟），然后点画布或「无损捕获活细胞」！",
      en: "Raise lens NA ≥ 1.15 so gradient pull beats forward push, keep infrared power in the gentle 18–55 mW zone (zero heat damage), then lock the cell!"
    },
    defaultCfg: { na: 0.45, powerMw: 95, trapped: false },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("physics-2018", cfg, lang);
      if (ev.win) return null;
      if (ev.tooHot) return lang === "zh" ? `激光功率 ${ev.power} mW 太猛了（细胞温度飙到 ${ev.cellTempC}°C）！快降到温和的 18–55 mW 保护活细胞！` : `At ${ev.power} mW the living cell overheats (${ev.cellTempC}°C)! Drop laser power into the safe 18–55 mW band.`;
      if (!ev.naOk) return lang === "zh" ? `透镜 NA = ${ev.na.toFixed(2)} 聚焦太浅，光压只会把细胞一路往下推跑！把数值孔径调高到 1.15 以上让向内梯度力赢过推力。` : `At NA ${ev.na.toFixed(2)}, forward push blows the cell away! Raise NA ≥ 1.15 so the inward gradient trap wins.`;
      if (ev.tooWeak) return lang === "zh" ? `功率仅 ${ev.power} mW 太微弱，压不住水分子的热布朗运动！稍微提高到 18–55 mW。` : `At ${ev.power} mW, Brownian water jiggling shakes the cell free—raise power into 18–55 mW.`;
      return lang === "zh" ? "三维光阱已就绪！点击左侧画布中央或「无损捕获活细胞」稳稳夹住它！" : "3D optical trap ready! Click the canvas center or 'Trap Living Cell' to levitate it safely!";
    },
    stage2: {
      qZh: "进阶光学挑战：2018 物理学奖的另一半颁给了穆鲁与斯特里克兰发明的 CPA 超强激光。为什么不能直接把飞秒脉冲塞进放大器硬放？",
      qEn: "Frontier Challenge: The other half of 2018 Physics honored Mourou & Strickland's CPA laser. Why couldn't engineers amplify an ultra-short pulse directly?",
      optZh: ["瞬间峰值能量太高会直接把玻璃放大器炸碎，所以必须先拉长变温和、安全放大、最后再压缩回飞秒", "因为放大器只认识红色激光"],
      optEn: ["Extreme peak intensity shatters the amplifier glass—so you stretch the pulse first, boost energy safely, then re-compress it", "Because amplifiers only work with red pointers"],
      ans: 0,
      expZh: "透彻！CPA「拉长 → 放大 → 压缩」三步巧思把激光峰值功率推高了百万倍，后来也成为 2023 阿秒激光与精密近视手术的基石。",
      expEn: "Exactly! CPA's stretch–boost–compress trick lifted peak power a millionfold, powering laser eye surgery and attosecond physics."
    }
  },
  {
    id: "physics-2022",
    cat: "physics",
    year: 2022,
    deck: "classic",
    tabZh: "2022 量子纠缠",
    tabEn: "2022 Bell Test",
    codeZh: "经典档案 03 · 2022 物理学",
    codeEn: "CLASSIC 03 · 2022 PHYSICS",
    domain: { zh: "量子纠缠 · 贝尔不等式", en: "Quantum Entanglement · Bell Test" },
    fogTitle: { zh: "爱因斯坦输掉的一场世纪赌局：亲手用纠缠光子打破贝尔上限 S = 2.00！", en: "Break Bell's classical ceiling S = 2.00 yourself and settle Einstein's famous debate!" },
    brief: {
      zh: "如果光子只是提前装盒的「左右手套」，无论怎么转偏振片，CHSH 关联统计值 S 绝不可能超过 2.00。切换量子纠缠晶体、调准最优测试角（约 22.5°），发射纠缠光子对打破经典红线！",
      en: "If paired photons merely carried preset 'left/right gloves,' the CHSH score S could never exceed 2.00. Switch to the entangled crystal, align Bob's polarizer near 22.5°, and fire photon batches past the classical wall!"
    },
    hint: {
      zh: "三步要领：① 切换到「量子纠缠光子源（BBO）」；② 把 Bob 偏振片夹角调到最优违背角 22.5° 附近（18°–27°）；③ 发射至少 2 批（200 对）光子，看 S 冲破 2.00 逼近 2.83！",
      en: "Three steps: (1) Select Entangled Photon Source; (2) set Bob's angle near 22.5° (18°–27°); (3) fire at least 2 batches (200 pairs) to smash past S = 2.00 toward 2.83!"
    },
    defaultCfg: { source: "classical", angleDeg: 0, batches: 0 },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("physics-2022", cfg, lang);
      if (ev.win) return null;
      if (!ev.isEnt) return lang === "zh" ? "当前是「经典预装手套」光源！爱因斯坦的隐变量模型永远被死死压在 S ≤ 2.00 以内——切换到「量子纠缠光子晶体 (BBO)」试试！" : "You're firing classical pre-boxed gloves—they can NEVER exceed S = 2.00! Switch to the Entangled Photon Source!";
      if (ev.theoreticalS <= 2.40) return lang === "zh" ? `当前夹角 ${ev.ang}° 测不出最强量子违背！把 Bob 偏振角旋到 22.5° 附近（18°–27°），那是量子与经典分歧最大的黄金角度！` : `At ${ev.ang}°, classical and quantum predictions barely separate! Turn Bob's polarizer toward the golden 22.5° test angle (18°–27°).`;
      return lang === "zh" ? `角度和光源全对准了！再点一次「发射 100 对光子」（或点画布）累积至少 200 对统计，亲眼见证 S = ${ev.theoreticalS.toFixed(2)} 击穿 2.00！` : `Aligned! Fire at least 200 photon pairs (click canvas or button) to lock in S = ${ev.theoreticalS.toFixed(2)} > 2.00!`;
    },
    stage2: {
      qZh: "进阶量子思辨：既然隔着几十公里的纠缠光子能瞬间展现出突破经典上限的关联，人类能不能靠量子纠缠发明「超光速无线电」发微信？",
      qEn: "Frontier Challenge: Since distant entangled photons break Bell's limit instantly, can we use entanglement to build a faster-than-light telephone?",
      optZh: ["不能！单看自己手里的测量结果依然完全随机（50/50），只有事后用常规光速信道比对双方记录，神奇的纠缠关联才会浮现", "可以，立刻能实现零延迟星际通话"],
      optEn: ["No! Each side sees purely random 50/50 outcomes locally—the correlation only appears after comparing notes via ordinary light-speed signals", "Yes, it instantly transmits text faster than light"],
      ans: 0,
      expZh: "无比清晰！量子纠缠虽然神奇，却严格遵守相对论的「禁止超光速通信定理」——不过它能用来造绝对防窃听的「量子密钥分发」加密通信！",
      expEn: "Crystal clear! Entanglement respects relativity's no-signaling limit, yet powers unbreakable quantum cryptography and computing!"
    }
  },
  {
    id: "chemistry-2019",
    cat: "chemistry",
    year: 2019,
    deck: "classic",
    tabZh: "2019 锂离子电池",
    tabEn: "2019 Li-Ion Battery",
    codeZh: "经典档案 04 · 2019 化学",
    codeEn: "CLASSIC 04 · 2019 CHEMISTRY",
    domain: { zh: "锂离子电池 · 层状嵌入", en: "Lithium-Ion Battery Intercalation" },
    fogTitle: { zh: "手机天天反复充电却不起火，三代化学家怎么驯服了最暴躁的锂？", en: "How did three chemists tame explosive lithium so phones recharge safely 1,000+ times?" },
    brief: {
      zh: "配置电池负极、正极与充电速率，跑完 3 轮充放电循环！避开会长出锋利金属刺刺穿隔膜的纯金属锂负极，组合 4.0 V 钴酸锂正极与层状石墨碳负极，打造现代无线世界的心脏！",
      en: "Choose anode, cathode, and charge rate across 3 charge–discharge cycles! Avoid spiky lithium-metal dendrites, pair Goodenough's 4.0 V LiCoO₂ cathode with Yoshino's layered graphite anode, and run 3 safe cycles!"
    },
    hint: {
      zh: "选「层状石墨碳负极（吉野彰）」+「4.0V 钴酸锂正极（古迪纳夫）」+「安全平稳充电」，再连点 3 次「执行 +1 轮充放电循环」！",
      en: "Select Layered Graphite Anode + 4.0V LiCoO₂ Cathode + Safe Charge Rate, then run 3 clean charge–discharge cycles!"
    },
    defaultCfg: { anode: "metal", cathode: "tis2", rate: "fast", cycles: 0 },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("chemistry-2019", cfg, lang);
      if (ev.win) return null;
      if (!ev.safeAnode) return lang === "zh" ? "危险！纯金属锂负极在充电时长出了锋利「锂枝晶」金属针，瞬间刺穿隔膜引发短路起火！把负极换成吉野彰的「层状石墨碳负极」并重置。" : "Fire hazard! Pure metallic lithium grew sharp dendrites across the separator! Switch to Yoshino's Layered Graphite Anode.";
      if (!ev.highCath) return lang === "zh" ? "二硫化钛原型正极电压只有 2.1 V，带不动现代手机与电动车！升级到古迪纳夫的「4.0 V 钴酸锂（LiCoO₂）正极」试试！" : "TiS₂ only delivers 2.1 V—upgrade to Goodenough's 4.0 V LiCoO₂ layered cathode!";
      if (!ev.safeRate) return lang === "zh" ? "超极限猛充会让锂离子在石墨门口堵车析出金属枝晶（风险 28%）！切回「安全平稳嵌入充电」保护电池寿命。" : "Extreme over-current piles lithium up at the graphite door (28% dendrite risk)—switch to Safe Intercalation Charge!";
      return lang === "zh" ? `材料与电流完美搭配！当前安全循环 ${ev.cycles}/3 轮，继续点「执行 +1 轮充放电循环」验证摇椅稳定性！` : `Safe architecture locked! Currently at ${ev.cycles}/3 cycles—click 'Run +1 Charge/Discharge Cycle' to finish the endurance test!`;
    },
    stage2: {
      qZh: "进阶材料追问：为什么冬天户外零下十几度时，手机和电动车电池掉电特别快？",
      qEn: "Frontier Challenge: Why do smartphone and EV lithium-ion batteries lose range so quickly in freezing winter weather?",
      optZh: ["低温下液态电解质变黏稠、锂离子穿过石墨层间走廊的速度大幅变慢，内阻飙升", "因为电池里的锂原子在零下温度消失了"],
      optEn: ["Cold thickens the liquid electrolyte and slows Li⁺ ions gliding into graphite layers, spiking internal resistance", "Because lithium atoms vanish below 0°C"],
      ans: 0,
      expZh: "答得太准了！低温并没有把锂变没，而是减慢了离子嵌入迁移速度——这也正是科学家全力研发新型固态电解质与热管理系统的原因。",
      expEn: "Spot on! Freezing weather slows ion mobility inside the electrolyte and layered electrodes—driving today's solid-state battery research."
    }
  },
  {
    id: "chemistry-2020",
    cat: "chemistry",
    year: 2020,
    deck: "classic",
    tabZh: "2020 CRISPR 剪刀",
    tabEn: "2020 CRISPR-Cas9",
    codeZh: "经典档案 05 · 2020 化学",
    codeEn: "CLASSIC 05 · 2020 CHEMISTRY",
    domain: { zh: "CRISPR-Cas9 · 基因剪刀", en: "CRISPR-Cas9 Gene Scissors" },
    fogTitle: { zh: "30 亿个 DNA 字母里，怎么像 Word 查找替换一样零脱靶只剪指定那一处？", en: "Across 3 billion DNA letters, how does CRISPR-Cas9 slice ONE exact mutation with zero off-target hits?" },
    brief: {
      zh: "先沿着 DNA 链滑动 Cas9 扫描器（或直接点击画布上的 4 个位点），找到带绿色 NGG（PAM 路标）的目标致病位点 #3，再装上完全互补的 20nt 向导 RNA，触发精准双链剪切！",
      en: "Slide Cas9 along the DNA strand (or click any of the 4 sites on canvas) to locate the target mutation (#3) beside a glowing NGG PAM anchor, load the exact complementary guide RNA, and trigger a clean cut!"
    },
    hint: {
      zh: "① 把扫描位点移到 #3（TAC·GGA，旁有 PAM: TGG 满足 NGG 路标）；② 选择精准互补向导 RNA「AUG·CCU」；③ 点「触发 Cas9 精准剪切」！",
      en: "(1) Move Cas9 to Site #3 (TAC·GGA with valid NGG PAM 'TGG'); (2) pick matching Guide RNA 'AUG·CCU'; (3) click 'Trigger Cas9 Cut'!"
    },
    defaultCfg: { pos: 1, guide: "g_wrong", cutDone: false },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("chemistry-2020", cfg, lang);
      if (ev.win) return null;
      if (!ev.pamOk) return lang === "zh" ? `位点 #${ev.pos} 旁边的路标是 ${ev.site.pam}（不符合 NGG），Cas9 根本不会停下来解开 DNA 双链！先找到带绿色 NGG 路标的目标位点。` : `Site #${ev.pos} lacks an NGG PAM anchor (reads ${ev.site.pam})—Cas9 won't even unzip DNA there! Scan for a valid NGG site.`;
      if (!ev.site.isTarget) return lang === "zh" ? "位点 #2 虽然有 AGG 路标，但它是正常健康基因（诱饵位点），千万别乱剪！滑到标有 ★ 的致病突变位点 #3。" : "Site #2 has an AGG PAM, yet it's a healthy decoy gene—don't cut it! Slide Cas9 to the ★ target mutation at Site #3.";
      if (!ev.exactGuide) return lang === "zh" ? "停对位点 #3 了，但向导 RNA 序列不匹配目标 TAC·GGA，强行下刀会脱靶！切换成精准互补向导 RNA（AUG·CCU）。" : "Right spot (#3), wrong guide RNA! Switch to the exact matching guide RNA (AUG·CCU) so every base zips cleanly.";
      return lang === "zh" ? "NGG 路标和 20nt 向导 RNA 100% 锁定！点击「触发 Cas9 精准剪切」完成零脱靶编辑！" : "NGG PAM and 20nt guide RNA matched 100%! Click 'Trigger Cas9 Precision Cut'!";
    },
    stage2: {
      qZh: "进阶生命伦理与科学追问：传统 Cas9 会把 DNA 两条链全剪断再等细胞修补，而新一代「碱基编辑 / 先导编辑」为什么像铅笔橡皮一样更温和安全？",
      qEn: "Frontier Challenge: Classic Cas9 cuts both DNA strands; why are newer 'base editors' and 'prime editors' compared to a pencil-and-eraser?",
      optZh: ["它们无需完全剪断双链，就能直接把单个出错字母温和改写，大幅减少大片段意外重排风险", "因为它们完全不需要向导 RNA 定位"],
      optEn: ["They rewrite single DNA letters without breaking both strands apart, sharply reducing unintended rearrangements", "Because they work without any guide RNA"],
      ans: 0,
      expZh: "洞察力一流！科学工具总是层层演进：2020 诺奖 CRISPR 剪刀奠定了可编程定位底座，新一代碱基与先导编辑正站在它肩膀上把医疗安全推向新高度。",
      expEn: "Brilliant! Modern base and prime editors build directly on CRISPR's programmable GPS to edit single letters even more gently."
    }
  },
  {
    id: "medicine-2021",
    cat: "medicine",
    year: 2021,
    deck: "classic",
    tabZh: "2021 辣椒与触觉",
    tabEn: "2021 Heat & Touch",
    codeZh: "经典档案 06 · 2021 医学",
    codeEn: "CLASSIC 06 · 2021 MEDICINE",
    domain: { zh: "TRPV1 热痛 · PIEZO2 触觉", en: "TRPV1 Heat & PIEZO2 Touch" },
    fogTitle: { zh: "常温辣椒怎么「骗」大脑觉得着火？皮肤又是怎么把轻按变成电信号的？", en: "How does a cool chili pepper trick your brain into feeling fire—and how does skin sense touch?" },
    brief: {
      zh: "左右两侧分别是感觉神经细胞膜上的两扇诺奖离子门！① 保持安全常温（≤37°C），滴加「辣椒素」亲眼看它如何骗开 TRPV1 热警报门；② 调节机械按压力（35–80 mN），把弯曲的 PIEZO2 弹簧伞压平弹开触觉通道！",
      en: "Two Nobel ion gates sit on the nerve membrane! (1) Keep temperature cool (≤37°C) and add Capsaicin to trick TRPV1's 43°C heat alarm open; (2) press gently (35–80 mN) to flatten the PIEZO2 dome and fire touch spikes!"
    },
    hint: {
      zh: "① 保持温度滑块在常温（≤37°C），点「滴加辣椒素（ON）」验证常温欺骗热通道；② 把机械按压力拖到 35–80 mN 区间安全撑开 PIEZO2 触觉门！",
      en: "(1) Keep temp cool (≤37°C) and toggle Capsaicin ON to trick TRPV1; (2) slide mechanical touch force into 35–80 mN to pop PIEZO2 open!"
    },
    defaultCfg: { tempC: 25, chili: "off", forceMn: 10 },
    diagnose(cfg, lang) {
      const ev = evaluateLabState("medicine-2021", cfg, lang);
      if (ev.win) return null;
      if (!ev.chiliOn) return lang === "zh" ? "还没验证朱利叶斯的经典发现呢！把「辣椒素滴管」切到 ON，看看为什么不加热也能打开 43°C 的 TRPV1 热警报门。" : "Test David Julius's breakthrough! Switch Capsaicin Drops ON to see how chili tricks TRPV1 open without real heat.";
      if (!ev.coolRoom) return lang === "zh" ? `当前温度已经飙到 ${ev.tempC}°C（真的在烫伤了）！把温度降回安全常温（≤37°C），才能证明是「辣椒素」而不是高温打开了 TRPV1！` : `At ${ev.tempC}°C it's actually scalding hot! Lower temp to ≤37°C to prove Capsaicin—not real heat—opened TRPV1!`;
      if (ev.tooHard) return lang === "zh" ? `按压力 ${ev.force} mN 太重快按出淤青啦！退回到温和精准的 35–80 mN 区间感受健康触觉。` : `At ${ev.force} mN you're bruising the membrane! Ease back to a gentle 35–80 mN touch.`;
      return lang === "zh" ? `TRPV1 辣椒素魔术已成功！再把右侧机械按压力调高到 35–80 mN，亲手撑开帕塔普蒂安发现的 PIEZO2 触觉通道！` : `Capsaicin trick confirmed! Now raise touch force to 35–80 mN to flatten and open Patapoutian's PIEZO2 channel!`;
    },
    stage2: {
      qZh: "进阶神经科学追问：帕塔普蒂安发现的 PIEZO2 通道不光管手指触觉，还管「本体感觉」（闭上眼睛也知道自己手指举在哪儿）。如果一个人天生缺少功能正常的 PIEZO2，会出现什么神奇现象？",
      qEn: "Frontier Challenge: PIEZO2 also powers 'proprioception'—knowing where your arms and legs are with eyes closed. What happens if someone's PIEZO2 channel doesn't work?",
      optZh: ["睁眼看路时能靠视觉代偿行走，但一闭上眼睛或走进暗房就会立刻找不到四肢位置、难以站稳", "会彻底丧失分辨颜色的能力"],
      optEn: ["They walk fine while watching their feet, yet lose track of limb positions the moment they close their eyes", "They lose color vision completely"],
      ans: 0,
      expZh: "完全正确！真实临床发现极少数 PIEZO2 基因缺失者正是如此——闭眼后立刻失去四肢空间感，这彻底证明了触觉机械力通道也是我们身体内置的「3D 姿势陀螺仪」！",
      expEn: "Spot on! Real clinical cases confirmed PIEZO2 acts as the body's internal 3D posture gyroscope alongside gentle touch."
    }
  }
];

const ALL_LAB_MISSIONS = [...MISSIONS, ...MISSIONS_2025, ...MISSIONS_CLASSIC];

const DEMO_CLINIC_SEEDS = [
  {
    id: "seed-1", cat: "physics", author: "NQ-ICE-2091", isSeed: true,
    titleZh: "南极古冰里的远古火山灰尘埃层，怎么避免让中微子方向算偏？",
    titleEn: "How do IceCube teams keep ancient volcanic dust layers in Antarctic ice from throwing off neutrino directions?",
    obsZh: "在冰立方实验台里，深层古冰比浅层气泡冰透明得多；但查资料时我发现 2,000 米左右其实有一层古火山灰冰层。",
    obsEn: "Deep clear ice avoids surface bubbles, yet reading further I learned there is an ancient volcanic dust band around 2,000 m deep.",
    stuckZh: "如果蓝光光子撞到灰尘散射拐了弯，算法怎么分清这颗光子是直线飞来的，还是散射绕路后才撞上光电球的？",
    stuckEn: "When Cherenkov photons scatter off dust particles, how does reconstruction separate direct photons from delayed scattered hits?",
    echoZh: "你一眼盯住了 IceCube 最核心的标定难题！思路分两步：① 直线飞来的「首达光子」永远比散射绕路的光子早几十纳秒到达，算法会给最早亮起的信号更高权重；② 团队还会主动用探头里的校准 LED 往冰层打闪光，提前绘出一张 3D 尘埃透明度地图。你可以接着追问：如果两颗中微子同时撞进尘埃层，时间差还能分清吗？",
    echoEn: "You spotted one of IceCube's real calibration headaches! Two clues: (1) Unscattered 'first-arrival' photons always reach sensors tens of nanoseconds earlier than scattered detours, so reconstruction weights early hits heavily; (2) Teams fire built-in calibration LEDs inside the ice to map the 3D dust layer first. Next question to try: how accurate does the clock on each sensor need to be?"
  },
  {
    id: "seed-2", cat: "medicine", author: "NQ-OPT-4418", isSeed: true,
    titleZh: "给大脑深处装上蓝光开关时，怎么减少光纤对旁边健康脑组织的伤害？",
    titleEn: "When delivering blue light deep into a brain, how do researchers minimize tissue damage from optical fibers?",
    obsZh: "光遗传学用 470 nm 蓝光精准控制单类神经元，但在生活里蓝光穿透皮肤的能力很弱，红光才更容易穿透手指。",
    obsEn: "Optogenetics famously uses 470 nm blue light, yet red wavelengths penetrate tissue far deeper than blue light does.",
    stuckZh: "科学家能不能改造出「吃红光或红外光」的绿藻通道蛋白，让人将来不用插很深的光纤也能做研究？",
    stuckEn: "Can channelrhodopsins be tuned to respond to red or near-infrared light so deep circuits can be studied less invasively?",
    echoZh: "你的直觉和前沿神经工程完全同频！科学家确实已经通过定向进化改出了对红光敏感的通道蛋白（如 Chrimson、Jaws），甚至用「上转换纳米粒子」把穿透力更强的近红外光在深处转成蓝光。下一步很值得查查：红光穿透深了，但它的空间聚焦精度会不会反而变糊？",
    echoEn: "Your intuition matches active neuroscience engineering! Researchers have indeed engineered red-shifted opsins (like Chrimson and Jaws) and upconversion nanoparticles that turn deep-penetrating near-infrared light into local blue light. Great follow-up check: as wavelengths get longer and penetrate deeper, what trade-off happens to spatial sharpness?"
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
const DEEP_READS_BY_ID = Object.fromEntries(DEEP_READS_48.map(item => [item.id, item]));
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
    activeLabClassic: "physics-2017",
    passId: randomPassId(),
    solved: [],
    solved2025: [],
    solvedClassic: [],
    starred: [],
    stage2Solved: {},
    sparksDone: {},
    labNotes: {},
    pilotPulse: { fav: "", level: "", device: "", note: "" },
    pilotModeActive: false,
    projectorMode: false,
    circleCode: "CLUB-2026",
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
        if (!["2026", "2025", "classic"].includes(merged.labYear)) merged.labYear = "2026";
        if (!MISSIONS_2025.some(m => m.id === merged.activeLab2025)) merged.activeLab2025 = "physics-2025";
        if (!MISSIONS_CLASSIC.some(m => m.id === merged.activeLabClassic)) merged.activeLabClassic = "physics-2017";
        if (!Array.isArray(merged.solved)) merged.solved = [];
        if (!Array.isArray(merged.solved2025)) merged.solved2025 = [];
        if (!Array.isArray(merged.solvedClassic)) merged.solvedClassic = [];
        if (!Array.isArray(merged.starred)) merged.starred = [];
        if (!merged.stage2Solved || typeof merged.stage2Solved !== "object") merged.stage2Solved = {};
        if (!merged.sparksDone || typeof merged.sparksDone !== "object") merged.sparksDone = {};
        if (!merged.labNotes || typeof merged.labNotes !== "object") merged.labNotes = {};
        if (!merged.pilotPulse || typeof merged.pilotPulse !== "object") merged.pilotPulse = { fav: "", level: "", device: "", note: "" };
        merged.pilotModeActive = Boolean(merged.pilotModeActive);
        merged.projectorMode = Boolean(merged.projectorMode);
        if (!Array.isArray(merged.localInquiries)) merged.localInquiries = [];
        if (DEFAULT_LANG === "en") merged.ledgerUnlockedManual = true;
        return merged;
      }
    }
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
  sparkTab: "all",
  sparksExpanded: false,
  atlasTheme: "all",
  atlasYear: "all",
  atlasStarOnly: false,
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
  lastPostcardPng: "",
  pilotFeaturedEntry: "physics-2025",
  aggregatorRaw: "",
  aggregatorResult: null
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
// INLINE CLICKABLE SCIENTIFIC TERM AUTO-LINKER (96-TERM VERIFIED KB)
// ============================================================================
const INLINE_TERMS_ZH = [
  ["约瑟夫森结", "josephson_junction"], ["库珀对", "cooper_pair"], ["量子比特", "qubit"],
  ["稀释制冷机", "dilution_fridge"], ["能量量子化", "energy_quantization"], ["量子隧穿", "quantum_tunneling"],
  ["金属有机框架", "mof"], ["网格化学", "reticular_chemistry"], ["FOXP3", "foxp3_gene"],
  ["调节性 T 细胞", "regulatory_t"], ["外周免疫耐受", "immune_tolerance"], ["创造性破坏", "creative_destruction"],
  ["激光光镊", "optical_tweezers"], ["光镊", "optical_tweezers"], ["啁啾脉冲放大", "chirped_pulse"],
  ["锂枝晶", "dendrite"], ["离子嵌入", "intercalation"], ["锂离子电池", "lithium_battery"],
  ["TRPV1", "trpv1_capsaicin"], ["PIEZO2", "piezo_mechanosensor"], ["PIEZO1", "piezo_mechanosensor"],
  ["HIF-1α", "hypoxia_hif"], ["microRNA", "microrna"], ["尼安德特人", "neanderthal_genome"],
  ["丹尼索瓦人", "neanderthal_genome"], ["冷冻电镜", "cryo_em"], ["玻璃态冰", "vitrification"],
  ["定向进化", "directed_evolution"], ["噬菌体展示", "phage_display"], ["有机催化", "organocatalysis"],
  ["自旋玻璃", "spin_glass"], ["赢家诅咒", "winners_curse"], ["心理账户", "mental_accounting"],
  ["存款保险", "deposit_insurance"], ["碳定价", "carbon_pricing"], ["自然实验", "natural_experiment"],
  ["贝尔不等式", "bell_inequality"], ["量子纠缠", "entanglement"], ["神经网络", "neural_network"],
  ["生物正交", "bioorthogonal_click"], ["量子点", "quantum_dot"], ["点击化学", "click_chemistry"],
  ["中微子", "neutrino"], ["切伦科夫", "cherenkov"], ["缪子", "muon"],
  ["光遗传学", "optogenetics"], ["离子通道", "ion_channel"], ["神经元", "neuron"],
  ["手性", "chirality"], ["自催化", "autocatalysis"], ["纸莎草", "papyrus"],
  ["判例", "precedent"], ["引力波", "gravitational_wave"], ["阿秒", "attosecond"], ["CRISPR", "crispr"],
  ["生物钟", "circadian_clock"]
];
const INLINE_TERMS_EN = [
  ["Josephson junction", "josephson_junction"], ["Cooper pairs", "cooper_pair"], ["Cooper pair", "cooper_pair"],
  ["qubits", "qubit"], ["qubit", "qubit"], ["dilution refrigerator", "dilution_fridge"],
  ["energy quantisation", "energy_quantization"], ["energy quantization", "energy_quantization"],
  ["quantum tunnelling", "quantum_tunneling"], ["quantum tunneling", "quantum_tunneling"],
  ["metal-organic frameworks", "mof"], ["MOF", "mof"], ["reticular chemistry", "reticular_chemistry"],
  ["FOXP3", "foxp3_gene"], ["regulatory T cells", "regulatory_t"], ["peripheral immune tolerance", "immune_tolerance"],
  ["creative destruction", "creative_destruction"], ["optical tweezers", "optical_tweezers"],
  ["Chirped Pulse Amplification", "chirped_pulse"], ["dendrites", "dendrite"], ["dendrite", "dendrite"],
  ["intercalation", "intercalation"], ["TRPV1", "trpv1_capsaicin"], ["PIEZO2", "piezo_mechanosensor"],
  ["PIEZO1", "piezo_mechanosensor"], ["HIF-1α", "hypoxia_hif"], ["microRNA", "microrna"],
  ["Neanderthal", "neanderthal_genome"], ["Denisovans", "neanderthal_genome"], ["Cryo-EM", "cryo_em"],
  ["vitrification", "vitrification"], ["directed evolution", "directed_evolution"], ["phage display", "phage_display"],
  ["organocatalysis", "organocatalysis"], ["spin glasses", "spin_glass"], ["winner's curse", "winners_curse"],
  ["mental accounting", "mental_accounting"], ["deposit insurance", "deposit_insurance"],
  ["carbon pricing", "carbon_pricing"], ["natural experiments", "natural_experiment"],
  ["Bell's inequality", "bell_inequality"], ["quantum entanglement", "entanglement"],
  ["neural networks", "neural_network"], ["bioorthogonal", "bioorthogonal_click"],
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
  if (state.labYear === "classic") {
    return MISSIONS_CLASSIC.find(m => m.id === state.activeLabClassic) || MISSIONS_CLASSIC[0];
  }
  return getActiveMission();
}

function selectLabYear(year) {
  state.labYear = ["2025", "classic"].includes(year) ? year : "2026";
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

function selectLabClassic(labId, scrollToLab = false) {
  if (!MISSIONS_CLASSIC.some(m => m.id === labId)) return;
  state.labYear = "classic";
  state.activeLabClassic = labId;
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
  if (MISSIONS_CLASSIC.some(m => m.id === missionId)) {
    selectLabClassic(missionId, scrollToLab);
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

function renderPilotQuestBar() {
  const bar = document.getElementById("pilotQuestBar");
  if (!bar) return;
  if (!state.pilotModeActive) {
    bar.classList.remove("show");
    bar.innerHTML = "";
    return;
  }
  const copy = t();
  const totalSolved = state.solved.length + state.solved2025.length + state.solvedClassic.length;
  const noteCount = Object.values(state.labNotes || {}).filter(n => n && (n.guess || n.obs || n.why)).length;
  const s1Done = totalSolved >= 1 || noteCount >= 1;
  const s2Done = Object.keys(state.sparksDone || {}).length >= 2;
  const s3Done = Boolean((proposal.title || "").trim().length >= 6);

  bar.classList.add("show");
  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
      <span class="demo-badge">${esc(copy.pilotBarTitle(state.circleCode || "CLUB-2026"))}</span>
      <div class="pilot-steps">
        <button type="button" class="pilot-step-pill ${s1Done ? "done" : ""}" data-pilot-jump="secLab">${s1Done ? "✓ " : ""}${esc(copy.pilotStep1)}</button>
        <button type="button" class="pilot-step-pill ${s2Done ? "done" : ""}" data-pilot-jump="secSparks">${s2Done ? "✓ " : ""}${esc(copy.pilotStep2)}</button>
        <button type="button" class="pilot-step-pill ${s3Done ? "done" : ""}" data-pilot-jump="passport">${s3Done ? "✓ " : ""}${esc(copy.pilotStep3)}</button>
      </div>
    </div>
    <button type="button" class="btn-ghost" id="btnDismissPilotBar" style="padding:5px 11px;font-size:11.5px;">${esc(copy.pilotDismiss)}</button>
  `;
}

// ============================================================================
// CURIOSITY INTEREST DOCK, WATCHLIST STAR & SURPRISE-ME ROULETTE (v5.0 + v6.0)
// ============================================================================
function renderInterestDock() {
  const host = document.getElementById("interestDock");
  if (!host) return;
  const L = state.lang;
  const copy = t();
  const themeCounts = Object.fromEntries(
    INTEREST_THEMES.map(th => [th.id, ATLAS_60.filter(x => (x.themes || []).includes(th.id)).length])
  );
  host.innerHTML = `
    <div class="interest-dock-head">
      <div>
        <span class="eyebrow">${esc(copy.interestEyebrow)}</span>
        <div style="font-size:12.5px;color:var(--ink-soft);margin-top:3px;">${esc(copy.interestHint)}</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="interest-pill" data-open-educators="1">
          <span>▤</span><span>${esc(copy.interestOpenPilotKit)}</span>
        </button>
        <button type="button" class="interest-pill ${runtime.atlasStarOnly ? "active" : ""}" data-dock-wishlist="1">
          <span>${esc(copy.interestWishlist(state.starred.length))}</span>
        </button>
        <button type="button" class="surprise-btn js-surprise-pick">
          <span>✦</span><span>${esc(copy.interestSurprise)}</span>
        </button>
      </div>
    </div>
    <div class="interest-dock-pills">
      ${INTEREST_THEMES.map(th => `
        <button type="button" class="interest-pill ${!runtime.atlasStarOnly && runtime.atlasTheme === th.id ? "active" : ""}" data-dock-theme="${th.id}">
          <span style="color:var(--accent);">${th.glyph}</span>
          <span>${esc(L === "zh" ? th.zh : th.en)}</span>
          <span class="interest-pill-count">${themeCounts[th.id]}</span>
        </button>
      `).join("")}
      <button type="button" class="interest-pill" data-jump-classic="physics-2017">
        <span>◈</span><span>${esc(copy.interestOpenClassic)}</span>
      </button>
    </div>
  `;
}

function toggleStarAtlas(atlasId) {
  if (!ATLAS_BY_ID[atlasId]) return;
  const idx = state.starred.indexOf(atlasId);
  if (idx >= 0) {
    state.starred.splice(idx, 1);
    showToast(t().toastStarRemoved);
  } else {
    state.starred.push(atlasId);
    showToast(t().toastStarAdded);
  }
  saveState();
  renderInterestDock();
  renderAtlasSection();
}

function launchSurpriseDiscovery() {
  const L = state.lang;
  // Prefer open 2025/Classic labs & 2017-2024 deep dossiers (avoid jumping straight onto sealed 2026 spoilers)
  const pool = ATLAS_60.filter(item => item.year <= 2025);
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (!pick) return;
  const label = L === "zh" ? pick.zh : pick.en;
  showToast(t().toastSurprise(pick.year, label.slice(0, 34)));
  if (pick.lab_deck === "2025") {
    selectLab2025(pick.id, true);
  } else if (pick.lab_deck === "classic") {
    selectLabClassic(pick.id, true);
  } else {
    openDeepReadModal(pick.id);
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

  // ===================== 6 ICONIC CLASSICS LAB CONTROLS =====================
  if (m.id === "physics-2017") {
    return `
      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "1. 四级主动悬挂隔震（滤除地面卡车与海浪噪声 · 需 ≥ 85%）" : "1. Multi-Stage Seismic Isolation (Need ≥ 85%)"}</span>
          <span class="slider-readout" id="rdIso">${cfg.isolation}%</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="isolation" min="0" max="100" step="5" value="${cfg.isolation}" />
        <div class="slider-scale"><span>0% (${zh ? "剧烈抖动" : "Noisy"})</span><span>85%</span><span>100% (${zh ? "静如深空" : "Quiet"})</span></div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "2. 两臂激光相位差（调至 180° 抵消背景强光锁死暗斑）" : "2. Interferometer Arm Phase (Lock 180° Dark Fringe)"}</span>
          <span class="slider-readout" id="rdPhase">${cfg.phaseDeg}°</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="phaseDeg" min="0" max="220" step="2" value="${cfg.phaseDeg}" />
        <div class="slider-scale"><span>0° (${zh ? "亮光泄漏" : "Bright"})</span><span>180° (${zh ? "暗斑锁死" : "Dark Fringe"})</span><span>220°</span></div>
      </div>

      <div class="ctrl-group">
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.captured ? "active" : ""}" id="btnLigoCapture">
            ${ev.win
              ? (zh ? "✓ 已捕捉 GW150914 双黑洞啁啾信号" : "✓ GW150914 Black-Hole Chirp Captured")
              : (zh ? "捕捉双黑洞并合啁啾波（或直接点画布）" : "Capture Black-Hole Chirp (or Click Canvas)")}
          </button>
        </div>
      </div>
    `;
  }

  if (m.id === "physics-2018") {
    return `
      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "1. 高倍物镜数值孔径 NA（焦点越陡，向内梯度力越强 · 需 ≥ 1.15）" : "1. Objective Lens Focusing NA (Need ≥ 1.15)"}</span>
          <span class="slider-readout" id="rdNa">${Number(cfg.na).toFixed(2)} NA</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="na" min="0.30" max="1.40" step="0.05" value="${cfg.na}" />
        <div class="slider-scale"><span>0.30 (${zh ? "推跑" : "Push"})</span><span>1.15 (${zh ? "强光阱" : "Trap"})</span><span>1.40</span></div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "2. 红外激光功率（18–55 mW 温和捕获 · >55 mW 会烫伤活细胞）" : "2. Infrared Laser Power (18–55 mW Safe · >55 mW Overheats)"}</span>
          <span class="slider-readout" id="rdPower">${cfg.powerMw} mW</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="powerMw" min="5" max="120" step="5" value="${cfg.powerMw}" />
        <div class="slider-scale"><span>5 mW (${zh ? "太弱" : "Weak"})</span><span>35 mW (${zh ? "温和" : "Gentle"})</span><span>120 mW (${zh ? "过热!" : "Hot!"})</span></div>
      </div>

      <div class="ctrl-group">
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.trapped ? "active" : ""}" id="btnTweezerTrap">
            ${ev.win
              ? (zh ? "✓ 活细胞已无损悬浮锁定在焦点中央" : "✓ Living Cell Levitated Safely in Focus")
              : (zh ? "启动三维光阱夹住活细胞（或点画布）" : "Lock Drifting Cell in Trap (or Click Canvas)")}
          </button>
        </div>
      </div>
    `;
  }

  if (m.id === "physics-2022") {
    return `
      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "1. 选择光子对发射源（对比经典隐变量手套 vs. 量子纠缠晶体）" : "1. Choose Photon-Pair Source"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.source === "classical" ? "active" : ""}" data-ctrl-key="source" data-ctrl-val="classical">${zh ? "经典预装手套对 (S 永≤2)" : "Classical Gloves (S ≤ 2)"}</button>
          <button type="button" class="ctrl-btn ${cfg.source === "entangled" ? "active" : ""}" data-ctrl-key="source" data-ctrl-val="entangled">${zh ? "量子纠缠 BBO 晶体" : "Entangled BBO Crystal"}</button>
        </div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "2. Bob 偏振探测器夹角 θ（寻找量子违背峰值 22.5°）" : "2. Bob's Polarizer Angle θ (Peak Violation at 22.5°)"}</span>
          <span class="slider-readout" id="rdBellAng">${cfg.angleDeg}°</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="angleDeg" min="0" max="90" step="2.5" value="${cfg.angleDeg}" />
        <div class="slider-scale"><span>0°</span><span>22.5° (${zh ? "最大违背" : "Peak"})</span><span>45°</span><span>90°</span></div>
      </div>

      <div class="ctrl-group">
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn active" id="btnBellFire" ${ev.batches >= 4 ? "disabled" : ""}>
            ${ev.batches >= 4
              ? (zh ? "已完成 400 对光子统计" : "400 Photon Pairs Counted")
              : (zh ? `发射 +100 对光子统计 S 值（已测 ${ev.batches * 100} 对）` : `Fire +100 Photon Pairs (${ev.batches * 100} Counted)`)}
          </button>
        </div>
      </div>
    `;
  }

  if (m.id === "chemistry-2019") {
    return `
      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "1. 选择电池负极材料（防止充放电长出锂枝晶短路）" : "1. Select Battery Anode (Stop Dendrite Shorts)"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.anode === "metal" ? "active" : ""}" data-ctrl-key="anode" data-ctrl-val="metal">${zh ? "纯金属锂块 (易长尖刺)" : "Pure Lithium Metal"}</button>
          <button type="button" class="ctrl-btn ${cfg.anode === "graphite" ? "active" : ""}" data-ctrl-key="anode" data-ctrl-val="graphite">${zh ? "层状石墨碳负极 (吉野彰)" : "Layered Graphite (Yoshino)"}</button>
        </div>
      </div>

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "2. 选择正极材料（提升手机与电动车输出电压）" : "2. Select Cathode Material (Boost Voltage)"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.cathode === "tis2" ? "active" : ""}" data-ctrl-key="cathode" data-ctrl-val="tis2">${zh ? "二硫化钛 TiS₂ (2.1 V)" : "TiS₂ Prototype (2.1 V)"}</button>
          <button type="button" class="ctrl-btn ${cfg.cathode === "licoo2" ? "active" : ""}" data-ctrl-key="cathode" data-ctrl-val="licoo2">${zh ? "钴酸锂 LiCoO₂ (4.0 V · 古迪纳夫)" : "LiCoO₂ (4.0 V · Goodenough)"}</button>
        </div>
      </div>

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "3. 充电电流管理与循环耐力验证" : "3. Charge Rate & Cycle Endurance"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.rate === "fast" ? "active" : ""}" data-ctrl-key="rate" data-ctrl-val="fast">${zh ? "超极限过载猛充" : "Unsafe Overload"}</button>
          <button type="button" class="ctrl-btn ${cfg.rate === "safe" ? "active" : ""}" data-ctrl-key="rate" data-ctrl-val="safe">${zh ? "安全平稳嵌入充电" : "Safe Intercalation"}</button>
        </div>
      </div>

      <div class="ctrl-group">
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn active" id="btnBatCycle" ${ev.cycles >= 3 ? "disabled" : ""}>
            ${ev.cycles >= 3
              ? (zh ? "已完成 3 轮充放电耐力测试" : "3 Charge/Discharge Cycles Done")
              : (zh ? `执行 +1 轮充放电循环（当前 ${ev.cycles}/3 轮）` : `Run +1 Charge/Discharge Cycle (${ev.cycles}/3)`)}
          </button>
        </div>
      </div>
    `;
  }

  if (m.id === "chemistry-2020") {
    return `
      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "1. 沿 DNA 滑动 Cas9 扫描位点（也可直接点画布上的 DNA 位点）" : "1. Slide Cas9 Scanner Along DNA (or Click DNA Site on Canvas)"}</span>
        <div class="ctrl-opts">
          ${CRISPR_DNA_SITES.map(s => `
            <button type="button" class="ctrl-btn ${Number(cfg.pos) === s.pos ? "active" : ""}" data-ctrl-key="pos" data-ctrl-val="${s.pos}">
              #${s.pos} ${s.seq} (${s.pam})
            </button>
          `).join("")}
        </div>
      </div>

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "2. 装载 20nt 向导 RNA（A↔U · C↔G 精准互补配对目标 TAC·GGA）" : "2. Load 20nt Guide RNA (Match Target TAC·GGA)"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.guide === "g_wrong" ? "active" : ""}" data-ctrl-key="guide" data-ctrl-val="g_wrong">${zh ? "错配 RNA: CGG·AAA" : "Mismatched: CGG·AAA"}</button>
          <button type="button" class="ctrl-btn ${cfg.guide === "g_exact" ? "active" : ""}" data-ctrl-key="guide" data-ctrl-val="g_exact">${zh ? "精准互补 RNA: AUG·CCU" : "Exact Match: AUG·CCU"}</button>
        </div>
      </div>

      <div class="ctrl-group">
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.cutDone ? "active" : ""}" id="btnCrisprCut">
            ${ev.win
              ? (zh ? "✓ 零脱靶精准双链剪切完成" : "✓ Zero Off-Target Double-Strand Cut Complete")
              : (zh ? "触发 Cas9 基因剪刀精准剪切" : "Trigger Cas9 Precision Cut")}
          </button>
        </div>
      </div>
    `;
  }

  if (m.id === "medicine-2021") {
    return `
      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "1. 环境温度（超过 43°C 热开；保持常温 ≤37°C 测辣椒素魔术！）" : "1. Temperature (>43°C Opens by Heat · Keep ≤37°C for Chili Trick!)"}</span>
          <span class="slider-readout" id="rdTempC">${cfg.tempC}°C</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="tempC" min="20" max="55" step="1" value="${cfg.tempC}" />
        <div class="slider-scale"><span>20°C (${zh ? "常温" : "Cool"})</span><span>43°C (${zh ? "烫伤线" : "Scald"})</span><span>55°C</span></div>
      </div>

      <div class="ctrl-group">
        <span class="ctrl-label">${zh ? "2. 滴加辣椒素（看看能否在常温下骗开 TRPV1 热警报门）" : "2. Add Chili Capsaicin Drops (Trick TRPV1 Open?)"}</span>
        <div class="ctrl-opts">
          <button type="button" class="ctrl-btn ${cfg.chili === "off" ? "active" : ""}" data-ctrl-key="chili" data-ctrl-val="off">${zh ? "纯清水对照 (OFF)" : "Plain Water (OFF)"}</button>
          <button type="button" class="ctrl-btn ${cfg.chili === "on" ? "active" : ""}" data-ctrl-key="chili" data-ctrl-val="on">${zh ? "滴加辣椒素 (ON)" : "Add Capsaicin (ON)"}</button>
        </div>
      </div>

      <div class="slider-row">
        <div class="slider-head">
          <span class="ctrl-label">${zh ? "3. 指尖机械按压力（35–80 mN 温和压平 PIEZO2 弹簧伞）" : "3. Mechanical Touch Pressure (35–80 mN Opens PIEZO2)"}</span>
          <span class="slider-readout" id="rdForce">${cfg.forceMn} mN</span>
        </div>
        <input type="range" class="nq-slider" data-slider-key="forceMn" min="0" max="100" step="5" value="${cfg.forceMn}" />
        <div class="slider-scale"><span>0 mN</span><span>50 mN (${zh ? "触觉最佳" : "Touch"})</span><span>100 mN (${zh ? "过重!" : "Too Hard!"})</span></div>
      </div>
    `;
  }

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
  const isClassic = state.labYear === "classic";
  const isOpenDeck = is2025 || isClassic;
  const deck = is2025 ? MISSIONS_2025 : (isClassic ? MISSIONS_CLASSIC : MISSIONS);
  const m = getActiveLabMission();
  const cfg = runtime.labCfgs[m.id];
  const solved = is2025
    ? state.solved2025.includes(m.id)
    : (isClassic ? state.solvedClassic.includes(m.id) : state.solved.includes(m.id));
  const catKey = m.cat || m.id;
  const totalSolved = state.solved.length + state.solved2025.length + state.solvedClassic.length;

  document.getElementById("labEyebrow").textContent = copy.labEyebrow;
  document.getElementById("labSecTitle").textContent = copy.labSecTitle;
  document.getElementById("labSecSub").textContent = copy.labSecSub;
  document.getElementById("labSolvedCount").textContent = `${totalSolved} / 18`;

  // 3-Deck Lab Switcher (2026 Fog-of-War [6] | 2025 Featured [6] | Iconic Classics [6]) + Study-Alongside Toggle
  const yearBar = document.getElementById("labYearBar");
  if (yearBar) {
    const peeking = Boolean(runtime.peek2025[m.id]);
    yearBar.innerHTML = `
      <div class="lab-year-pills">
        <button type="button" class="year-deck-btn ${state.labYear === "2026" ? "active" : ""}" data-lab-year="2026">
          <span>${esc(copy.labYear2026)} (${state.solved.length}/6)</span>
          <span class="year-deck-tag">${esc(copy.labYear2026Tag)}</span>
        </button>
        <button type="button" class="year-deck-btn ${is2025 ? "active" : ""}" data-lab-year="2025">
          <span>${esc(copy.labYear2025)} (${state.solved2025.length}/6)</span>
          <span class="year-deck-tag">${esc(copy.labYear2025Tag)}</span>
        </button>
        <button type="button" class="year-deck-btn ${isClassic ? "active" : ""}" data-lab-year="classic">
          <span>${esc(copy.labYearClassic)} (${state.solvedClassic.length}/6)</span>
          <span class="year-deck-tag">${esc(copy.labYearClassicTag)}</span>
        </button>
      </div>
      ${isOpenDeck && !solved ? `
        <button type="button" class="btn-ghost" id="btnTogglePeek2025" style="padding:7px 14px;font-size:12.5px;">
          ${esc(peeking ? copy.labPeek2025Hide : copy.labPeek2025Show)}
        </button>
      ` : ""}
    `;
  }

  document.getElementById("labTabs").innerHTML = deck.map(ms => {
    const isAct = ms.id === m.id;
    const isSolv = is2025
      ? state.solved2025.includes(ms.id)
      : (isClassic ? state.solvedClassic.includes(ms.id) : state.solved.includes(ms.id));
    const msCat = ms.cat || ms.id;
    const lbl = isClassic ? (L === "zh" ? ms.tabZh : ms.tabEn) : `${is2025 ? "2025 " : ""}${CAT_LABELS[msCat][L]}`;
    return `<button type="button" class="lab-tab ${isAct ? "active" : ""}" data-lab-tab="${ms.id}">
      ${isSolv ? `<span class="solved-dot"></span>` : ""}
      <span>${esc(lbl)}</span>
    </button>`;
  }).join("");

  document.getElementById("labActiveCode").textContent = `${L === "zh" ? m.codeZh : m.codeEn} · ${m.domain[L]}`;
  const statusEl = document.getElementById("labActiveStatus");
  statusEl.textContent = solved ? copy.statusSolved : (is2025 ? copy.status2025Open : (isClassic ? copy.statusClassicOpen : copy.statusSealed));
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
    fb.textContent = is2025 ? copy.labSolvedBanner2025 : (isClassic ? copy.labSolvedBannerClassic : copy.labSolvedBanner);
  } else {
    fb.className = "lab-feedback";
    fb.textContent = is2025 ? copy.labIdleMsg2025 : (isClassic ? copy.labIdleMsgClassic : copy.labIdleMsg);
  }

  drawActiveBossCanvas();
  renderLabJournal(m);
  renderBossRevealPanel(m, solved || (isOpenDeck && Boolean(runtime.peek2025[m.id])));
  renderPilotQuestBar();
}

function renderLabJournal(m) {
  const host = document.getElementById("labJournalHost");
  if (!host) return;
  const copy = t();
  const note = (state.labNotes && state.labNotes[m.id]) || { guess: "", obs: "", why: "" };
  host.innerHTML = `
    <div class="lab-journal-head">
      <span class="eyebrow">${esc(copy.journalEyebrow)}</span>
      <button type="button" class="btn-ghost" style="padding:6px 13px;font-size:12px;" data-journal-to-proposal="${m.id}">${esc(copy.journalBringBtn)}</button>
    </div>
    <div class="lab-journal-grid">
      <div class="journal-slot">
        <label for="jnGuess_${m.id}">${esc(copy.journalLbl1)}</label>
        <textarea id="jnGuess_${m.id}" data-journal-lab="${m.id}" data-journal-field="guess" placeholder="${esc(copy.journalPh1)}">${esc(note.guess || "")}</textarea>
      </div>
      <div class="journal-slot">
        <label for="jnObs_${m.id}">${esc(copy.journalLbl2)}</label>
        <textarea id="jnObs_${m.id}" data-journal-lab="${m.id}" data-journal-field="obs" placeholder="${esc(copy.journalPh2)}">${esc(note.obs || "")}</textarea>
      </div>
      <div class="journal-slot">
        <label for="jnWhy_${m.id}">${esc(copy.journalLbl3)}</label>
        <textarea id="jnWhy_${m.id}" data-journal-lab="${m.id}" data-journal-field="why" placeholder="${esc(copy.journalPh3)}">${esc(note.why || "")}</textarea>
      </div>
    </div>
  `;
}

function bringJournalToProposal(labId) {
  const m = ALL_LAB_MISSIONS.find(x => x.id === labId) || getActiveLabMission();
  const L = state.lang;
  const note = (state.labNotes && state.labNotes[m.id]) || {};
  proposal.cat = m.cat || m.id;
  if (note.why && note.why.trim()) {
    proposal.title = note.why.trim().slice(0, 120);
  } else if (!proposal.title.trim()) {
    proposal.title = m.fogTitle[L];
  }
  if (note.obs && note.obs.trim()) proposal.phenomenon = note.obs.trim();
  if (note.guess && note.guess.trim()) proposal.prior = note.guess.trim();
  if (note.why && note.why.trim()) proposal.stuck = note.why.trim();
  saveProposal();
  switchView("passport");
  showToast(t().toastJournalBrought);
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
  const isClassic = m.deck === "classic";
  const catKey = m.cat || m.id;
  const s2 = m.stage2;
  const s2Picked = state.stage2Solved[m.id];
  const s2Answered = s2Picked !== undefined;

  if (isClassic) {
    const deep = DEEP_READS_BY_ID[m.id];
    if (!deep) {
      panel.classList.remove("open");
      panel.innerHTML = "";
      return;
    }
    const laureateStr = L === "zh" ? `${deep.laureates_zh}（${deep.laureates}）` : deep.laureates;
    const relatedChips = (deep.related_kb || []).filter(k => KB_BY_ID[k]).map(k => {
      const term = KB_BY_ID[k];
      return `<button type="button" class="kb-chip" data-kb-term="${k}">${esc(L === "zh" ? term.term_zh : term.term_en)}</button>`;
    }).join("");
    const slug = NOBEL_CAT_SLUGS[deep.cat] || "physics";
    const summaryUrl = `https://www.nobelprize.org/prizes/${slug}/${deep.year}/summary/`;
    panel.classList.add("open");
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:18px;flex-wrap:wrap;">
        <div>
          <span class="eyebrow">${esc(L === "zh" ? `${deep.year} 诺贝尔${CAT_LABELS[deep.cat].zh}奖 · 经典核验档案` : `${deep.year} NOBEL PRIZE IN ${CAT_LABELS[deep.cat].en.toUpperCase()} · VERIFIED DOSSIER`)}</span>
          <h3 style="font-family:var(--display-font);font-size:25px;line-height:1.25;margin-top:6px;">${esc(laureateStr)}</h3>
          <p style="font-size:13.5px;color:var(--ink-soft);margin-top:4px;">${esc(L === "zh" ? deep.title_zh : deep.title_en)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-primary" data-seed-proposal-cat="${catKey}" data-seed-proposal-q="${esc(L === "zh" ? deep.open_question_zh : deep.open_question_en)}">${esc(copy.labDraftProposal)}</button>
        </div>
      </div>

      <div>
        <span class="eyebrow">${esc(copy.labDiagramTitle)}</span>
        <div style="margin-top:10px;">${getPrincipleDiagramSvg(m.id, L)}</div>
      </div>

      <div class="reveal-steps">
        <article class="step-card">
          <span class="eyebrow">${esc(copy.deepPuzzle)}</span>
          <p style="margin-top:6px;">${linkScienceTerms(L === "zh" ? deep.puzzle_zh : deep.puzzle_en, false)}</p>
        </article>
        <article class="step-card">
          <span class="eyebrow">${esc(copy.deepBottleneck)}</span>
          <p style="margin-top:6px;">${linkScienceTerms(L === "zh" ? deep.bottleneck_zh : deep.bottleneck_en, false)}</p>
        </article>
        <article class="step-card">
          <span class="eyebrow">${esc(copy.deepBreakthrough)}</span>
          <p style="margin-top:6px;">${linkScienceTerms(L === "zh" ? deep.breakthrough_zh : deep.breakthrough_en, false)}</p>
        </article>
      </div>

      <div>
        <span class="eyebrow">${esc(copy.labRelayTitle)}</span>
        <div class="relay-strip" style="margin-top:12px;">
          ${deep.relay.map(r => `
            <div class="relay-node">
              <div class="relay-year">${esc(r.year)}</div>
              <div class="relay-what" style="margin-top:4px;">${esc(L === "zh" ? r.zh : r.en)}</div>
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
          <p style="margin-top:8px;">${esc(L === "zh" ? deep.limits_zh : deep.limits_en)}</p>
        </div>
        <div class="step-card">
          <span class="eyebrow">${esc(copy.labOpenQTitle)}</span>
          <p style="margin-top:8px;color:var(--ink);font-weight:500;">${esc(L === "zh" ? deep.open_question_zh : deep.open_question_en)}</p>
        </div>
      </div>

      ${relatedChips ? `<div><span class="eyebrow">${esc(copy.deepRelatedKB)}</span><div class="kb-chip-row">${relatedChips}</div></div>` : ""}

      <div class="errata-bar">
        <span>${esc(copy.errataLabel)}</span>
        <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
          <a href="${esc(summaryUrl)}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;text-decoration:none;">${esc(copy.labOfficialPress)} ↗</a>
          <a href="${esc(deep.source_url)}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;text-decoration:none;">${esc(copy.labOfficialPop)} ↗</a>
          <a href="${esc(errataUrlFor(`${deep.year} ${deep.cat}`))}" target="_blank" rel="noopener" style="color:var(--ink-soft);text-decoration:underline;">${esc(copy.errataBtn)}</a>
        </div>
      </div>
    `;
    return;
  }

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
  const isClassic = m.deck === "classic";
  const cfg = runtime.labCfgs[m.id];
  const fb = document.getElementById("labFeedback");
  const err = m.diagnose(cfg, state.lang);
  if (err) {
    fb.className = "lab-feedback error";
    fb.textContent = err;
    drawActiveBossCanvas();
    return;
  }
  const bucket = is2025 ? state.solved2025 : (isClassic ? state.solvedClassic : state.solved);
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
    } else if (isClassic) {
      showToast(t().labClassicSolvedToast(state.lang === "zh" ? m.tabZh : m.tabEn));
    } else {
      const skin = FIELD_SKINS.find(f => f.mission === m.id);
      if (skin) showToast(t().labSkinUnlockedNote(state.lang === "zh" ? skin.zh : skin.en));
    }
  }
  const rp = document.getElementById("labRevealPanel");
  if (rp) setTimeout(() => rp.scrollIntoView({ behavior: "smooth", block: "nearest" }), 120);
}

// ============================================================================
// 24 THIRTY-SECOND CURIOSITY SPARKS (18 OPEN THEMED + 6 OF 2026)
// ============================================================================
function renderSparksSection() {
  const L = state.lang;
  const copy = t();
  document.getElementById("sparksEyebrow").textContent = copy.sparksEyebrow;
  document.getElementById("sparksTitle").textContent = copy.sparksTitle;
  document.getElementById("sparksSub").textContent = copy.sparksSub;

  const tabs = [
    ["all", copy.sparkModeAll],
    ["cosmos_quantum", copy.sparkThemeCosmos],
    ["life_medicine", copy.sparkThemeLife],
    ["tech_society", copy.sparkThemeTech],
    ["2026", copy.sparkMode2026(state.solved.length)]
  ];
  document.getElementById("sparksModeRow").innerHTML = tabs.map(([k, lbl]) =>
    `<button type="button" class="filter-chip ${runtime.sparkTab === k ? "active" : ""}" data-spark-tab="${k}">${esc(lbl)}</button>`
  ).join("");

  const grid = document.getElementById("sparksGrid");
  const moreWrap = document.getElementById("sparksMoreWrap");

  if (runtime.sparkTab === "2026") {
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
    if (moreWrap) moreWrap.innerHTML = "";
    return;
  }

  const list = runtime.sparkTab === "all"
    ? SPARKS_TIMELESS
    : SPARKS_TIMELESS.filter(sp => sp.theme === runtime.sparkTab);
  const shouldCap = runtime.sparkTab === "all" && !runtime.sparksExpanded && list.length > 6;
  const visible = shouldCap ? list.slice(0, 6) : list;

  grid.innerHTML = visible.map(sp => renderSparkCard(sp, false)).join("");
  if (moreWrap) {
    if (shouldCap) {
      moreWrap.innerHTML = `<button type="button" class="btn-ghost" id="btnSparksToggleMore">${esc(copy.sparkShowAll(list.length - 6))}</button>`;
    } else if (runtime.sparkTab === "all" && list.length > 6) {
      moreWrap.innerHTML = `<button type="button" class="btn-ghost" id="btnSparksToggleMore">${esc(copy.sparkCollapse)}</button>`;
    } else {
      moreWrap.innerHTML = "";
    }
  }
}

function renderSparkCard(sp, is2026) {
  const L = state.lang;
  const copy = t();
  const pickedIdx = state.sparksDone[sp.id];
  const answered = pickedIdx !== undefined;
  const correctIdx = sp.options.findIndex(o => o.correct);
  const atlasItem = sp.atlas_id ? ATLAS_BY_ID[sp.atlas_id] : null;
  const is2025Lab = atlasItem && atlasItem.lab_deck === "2025";
  const isClassicLab = atlasItem && atlasItem.lab_deck === "classic";
  const deepItem = sp.atlas_id ? DEEP_READS_BY_ID[sp.atlas_id] : null;

  let actionBtn = "";
  if (is2025Lab) {
    actionBtn = `<div style="margin-top:8px;"><button type="button" class="foot-link-btn" data-jump-lab2025="${atlasItem.id}">${esc(copy.sparkOpenLab)} →</button></div>`;
  } else if (isClassicLab) {
    actionBtn = `<div style="margin-top:8px;"><button type="button" class="foot-link-btn" data-jump-classic="${atlasItem.id}">${esc(copy.sparkOpenLab)} →</button></div>`;
  } else if (deepItem) {
    actionBtn = `<div style="margin-top:8px;"><button type="button" class="foot-link-btn" data-open-deep="${deepItem.id}">${esc(copy.sparkOpenDeep)} →</button></div>`;
  }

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
      ${actionBtn}
    </div>
  </article>`;
}

// ============================================================================
// 60-QUESTION DECADE ATLAS (60/60 FULL DEPTH · INTEREST THEMES · YEARS · WISHLIST)
// ============================================================================
function renderAtlasSection() {
  const L = state.lang;
  const copy = t();
  document.getElementById("atlasEyebrow").textContent = copy.atlasEyebrow;
  document.getElementById("atlasTitle").textContent = copy.atlasTitle;
  document.getElementById("atlasSub").textContent = copy.atlasSub;

  const hdrActions = document.getElementById("atlasHeaderActions");
  if (hdrActions) {
    hdrActions.innerHTML = `<button type="button" class="surprise-btn js-surprise-pick"><span>✦</span><span>${esc(copy.interestSurprise)}</span></button>`;
  }

  // Row 1: Interest Theme Trails + ★ My Watchlist
  const themeBar = document.getElementById("atlasThemeBar");
  if (themeBar) {
    themeBar.innerHTML = `
      <button type="button" class="interest-pill ${!runtime.atlasStarOnly && runtime.atlasTheme === "all" ? "active" : ""}" data-atlas-theme="all">${esc(copy.interestAll)}</button>
      ${INTEREST_THEMES.map(th => `
        <button type="button" class="interest-pill ${!runtime.atlasStarOnly && runtime.atlasTheme === th.id ? "active" : ""}" data-atlas-theme="${th.id}">
          <span>${th.glyph}</span><span>${esc(L === "zh" ? th.zh : th.en)}</span>
        </button>
      `).join("")}
      <button type="button" class="interest-pill ${runtime.atlasStarOnly ? "active" : ""}" data-atlas-wishlist="1">${esc(copy.interestWishlist(state.starred.length))}</button>
    `;
  }

  // Row 2: 10-Year Filter Strip (All Years | 2026 .. 2017)
  const yearBar = document.getElementById("atlasYearBar");
  if (yearBar) {
    yearBar.innerHTML = `
      <button type="button" class="year-pill ${runtime.atlasYear === "all" ? "active" : ""}" data-atlas-year="all">${esc(copy.yearAll)}</button>
      ${ATLAS_YEARS.map(yr => `<button type="button" class="year-pill ${String(runtime.atlasYear) === String(yr) ? "active" : ""}" data-atlas-year="${yr}">${yr}</button>`).join("")}
    `;
  }

  // Row 3: Depth (All / 18 Labs / 42 Full Dossiers) + 6 Fields + Search
  const depths = [
    ["all", copy.filterAll],
    ["lab", copy.filterLab],
    ["deep", copy.filterDeep]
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
    if (runtime.atlasStarOnly && !state.starred.includes(item.id)) return false;
    if (!runtime.atlasStarOnly && runtime.atlasTheme !== "all" && !(item.themes || []).includes(runtime.atlasTheme)) return false;
    if (runtime.atlasYear !== "all" && String(item.year) !== String(runtime.atlasYear)) return false;
    if (runtime.atlasDepth !== "all" && item.depth !== runtime.atlasDepth) return false;
    if (runtime.atlasCat !== "all" && item.cat !== runtime.atlasCat) return false;
    if (q) {
      const sealed = item.year === 2026 && !state.solved.includes(item.cat);
      const deep = DEEP_READS_BY_ID[item.id];
      const hay = [
        String(item.year), CAT_LABELS[item.cat].zh, CAT_LABELS[item.cat].en,
        item.zh, item.en,
        sealed ? "" : item.hook_zh,
        sealed ? "" : item.hook_en,
        sealed ? "" : item.laureates,
        (!sealed && deep) ? `${deep.laureates_zh} ${deep.title_zh} ${deep.title_en}` : ""
      ].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const grid = document.getElementById("atlasGrid");
  const moreWrap = document.getElementById("atlasMoreWrap");
  if (!filtered.length) {
    const emptyMsg = runtime.atlasStarOnly ? copy.atlasWishlistEmpty : copy.atlasEmpty;
    grid.innerHTML = `<div class="surface-card" style="grid-column:1/-1;text-align:center;color:var(--ink-soft);">${esc(emptyMsg)}</div>`;
    moreWrap.innerHTML = "";
    return;
  }

  const isUnfiltered = !runtime.atlasStarOnly && runtime.atlasTheme === "all" && runtime.atlasYear === "all" && runtime.atlasDepth === "all" && runtime.atlasCat === "all" && !q;
  const shouldCap = isUnfiltered && !runtime.atlasExpanded && filtered.length > 18;
  const visible = shouldCap ? filtered.slice(0, 18) : filtered;

  grid.innerHTML = visible.map(item => {
    const is2026 = item.lab_deck === "2026";
    const is2025 = item.lab_deck === "2025";
    const isClassic = item.lab_deck === "classic";
    const isAnyLab = is2026 || is2025 || isClassic;
    const sealed = is2026 && !state.solved.includes(item.cat);
    const starred = state.starred.includes(item.id);
    const pillLbl = is2026 ? copy.depthLab : (is2025 ? copy.depthLab2025 : (isClassic ? copy.depthLabClassic : copy.depthDeep));
    const clickAttr = is2026
      ? `data-jump-mission="${item.cat}"`
      : (is2025 ? `data-jump-lab2025="${item.id}"` : (isClassic ? `data-jump-classic="${item.id}"` : `data-open-deep="${item.id}"`));
    const actionLbl = is2025 ? copy.atlasPlay2025 : (isClassic ? copy.atlasPlayClassic : copy.atlasReadDeep);

    return `<article class="atlas-item clickable" ${clickAttr}>
      <div class="atlas-item-meta">
        <span>${item.year} · ${esc(CAT_LABELS[item.cat][L])}</span>
        <span class="atlas-meta-right">
          <span class="depth-pill ${isAnyLab ? "is-lab" : ""}">${esc(pillLbl)}</span>
          <button type="button" class="star-btn ${starred ? "starred" : ""}" data-toggle-star="${item.id}" aria-label="${starred ? "Remove from watchlist" : "Save to watchlist"}" title="${starred ? (L === "zh" ? "移出想看清单" : "Remove from watchlist") : (L === "zh" ? "加入想看清单" : "Save to watchlist")}">${starred ? "★" : "☆"}</button>
        </span>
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
    moreWrap.innerHTML = `<button type="button" class="btn-ghost" id="btnAtlasToggleMore">${esc(copy.atlasShowAll(filtered.length - 18))}</button>`;
  } else if (isUnfiltered && filtered.length > 18) {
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
  const atlasRec = ATLAS_BY_ID[item.id];
  const isClassic = atlasRec && atlasRec.lab_deck === "classic";

  body.innerHTML = `
    <div class="modal-head">
      <div>
        <span class="eyebrow">${item.year} · ${esc(CAT_LABELS[item.cat][L])} · ${esc(copy.depthDeep)}</span>
        <h3 id="deepModalTitle" style="font-family:var(--display-font);font-size:24px;line-height:1.28;margin-top:6px;">${esc(L === "zh" ? item.title_zh : item.title_en)}</h3>
        <p style="font-size:13px;color:var(--ink-dim);margin-top:4px;">${esc(laureateStr)}</p>
      </div>
      <button type="button" class="modal-close" id="btnCloseDeep" aria-label="Close">×</button>
    </div>

    ${isClassic ? `<div><button type="button" class="btn-primary" data-jump-classic="${item.id}">${esc(copy.deepLaunchLab)}</button></div>` : ""}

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

function openQuickAtlasModal(id) {
  openDeepReadModal(id);
}

function closeDeepReadModal() {
  document.getElementById("deepModal").classList.remove("open");
}

// ============================================================================
// VIEW 2: EXPLORER PASSPORT, NQ3 RECEIPT, CERTIFICATE PNG, PULSE & EMAIL DISPATCH
// ============================================================================
function encodeSyncCode() {
  const noteCount = Object.values(state.labNotes || {}).filter(n => n && (n.guess || n.obs || n.why)).length;
  const payload = {
    id: state.passId,
    c: state.circleCode || "CLUB-2026",
    s: state.solved,
    s25: state.solved2025,
    sc: state.solvedClassic,
    st: state.starred,
    spIds: Object.keys(state.sparksDone || {}),
    ln: noteCount,
    pt: detectAndScrubPII(proposal.title || "").clean.trim().slice(0, 90),
    pc: proposal.cat || "physics",
    ps: detectAndScrubPII(proposal.stuck || "").clean.trim().slice(0, 120),
    w: state.world
  };
  const json = JSON.stringify(payload);
  const b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `NQ3-${b64}`;
}

function decodeSyncCode(code) {
  const clean = String(code || "").trim();
  const isV3 = clean.startsWith("NQ3-");
  const isV2 = clean.startsWith("NQ2-");
  if (!isV3 && !isV2) return null;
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
  const cohortBadge = document.getElementById("passCohortBadge");
  if (cohortBadge) cohortBadge.textContent = `${copy.passCohortPrefix}${state.circleCode || "CLUB-2026"}`;
  const certBtn = document.getElementById("btnGenCertificate");
  if (certBtn) certBtn.textContent = copy.btnGenCertificate;
  document.getElementById("btnCopySync").textContent = copy.passCopySync;
  document.getElementById("passPrivacyNote").textContent = copy.passPrivacyNote;
  const codeBox = document.getElementById("syncCodePreviewBox");
  if (codeBox) codeBox.textContent = encodeSyncCode();
  document.getElementById("lblSyncImport").textContent = copy.lblSyncImport;
  document.getElementById("syncCodeInput").placeholder = copy.syncPlaceholder;
  document.getElementById("btnImportSync").textContent = copy.btnImportSync;

  const totalSolved = state.solved.length + state.solved2025.length + state.solvedClassic.length;
  document.getElementById("passStats").innerHTML = `
    <div class="stat-box"><div class="stat-val">${totalSolved}/18</div><div class="stat-lbl">${esc(copy.passStatSolved)}</div></div>
    <div class="stat-box"><div class="stat-val">${state.solved.length}/6</div><div class="stat-lbl">${esc(copy.passStatSkins)}</div></div>
    <div class="stat-box"><div class="stat-val">${Object.keys(state.sparksDone).length}/24</div><div class="stat-lbl">${esc(copy.passStatSparks)}</div></div>
  `;

  renderPilotPulseCard();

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

function renderPilotPulseCard() {
  const host = document.getElementById("pilotPulseCard");
  if (!host) return;
  const copy = t();
  const pulse = state.pilotPulse || { fav: "", level: "", device: "", note: "" };
  const email = (window.NOBEL_QUEST_CONFIG || {}).clinicEmail || "2684840998@qq.com";
  const mailHref = buildPilotPulseMailtoHref(pulse, state, encodeSyncCode(), email, state.lang);

  host.innerHTML = `
    <span class="eyebrow">${esc(copy.pulseEyebrow)}</span>
    <h3 style="font-family:var(--display-font);font-size:19px;margin:4px 0 12px;">${esc(copy.pulseTitle)}</h3>

    <span class="field-label">${esc(copy.pulseQ1)}</span>
    <div class="pulse-grid">
      ${copy.pulseOpts1.map(o => `<button type="button" class="pulse-chip ${pulse.fav === o ? "active" : ""}" data-pulse-key="fav" data-pulse-val="${esc(o)}">${esc(o)}</button>`).join("")}
    </div>

    <span class="field-label">${esc(copy.pulseQ2)}</span>
    <div class="pulse-grid">
      ${copy.pulseOpts2.map(o => `<button type="button" class="pulse-chip ${pulse.level === o ? "active" : ""}" data-pulse-key="level" data-pulse-val="${esc(o)}">${esc(o)}</button>`).join("")}
    </div>

    <span class="field-label">${esc(copy.pulseQ3)}</span>
    <div class="pulse-grid">
      ${copy.pulseOpts3.map(o => `<button type="button" class="pulse-chip ${pulse.device === o ? "active" : ""}" data-pulse-key="device" data-pulse-val="${esc(o)}">${esc(o)}</button>`).join("")}
    </div>

    <label class="field-label" for="pilotPulseNoteInput">${esc(copy.pulseNoteLbl)}</label>
    <input type="text" class="input-ctrl" id="pilotPulseNoteInput" value="${esc(pulse.note || "")}" placeholder="${esc(copy.pulseNotePh)}" />

    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <a class="btn-primary" id="btnPulseMail" href="${esc(mailHref)}" style="text-decoration:none;padding:9px 15px;font-size:12.5px;">${esc(copy.pulseMailBtn(email))}</a>
      <button type="button" class="btn-ghost" id="btnPulseCopy" style="padding:9px 14px;font-size:12.5px;">${esc(copy.pulseCopyBtn)}</button>
    </div>
  `;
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
      `- 试点批次代号：${state.circleCode || "CLUB-2026"}`,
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
      detectAndScrubPII(proposal.limit).clean || "（待补充）",
      ``,
      `## 6. 匿名学习回执码（供社团老师批量汇总）`,
      encodeSyncCode()
    ].join("\n");
  }
  return [
    `# One-Page Youth Research Proposal: ${detectAndScrubPII(proposal.title).clean || "Untitled Inquiry"}`,
    `- Anonymous Explorer ID: ${state.passId}`,
    `- Pilot Cohort: ${state.circleCode || "CLUB-2026"}`,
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
    detectAndScrubPII(proposal.limit).clean || "(To be completed)",
    ``,
    `## 6. Anonymous Receipt Code (For Teacher Aggregator)`,
    encodeSyncCode()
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
  const clinicEmail = (window.NOBEL_QUEST_CONFIG || {}).clinicEmail || "2684840998@qq.com";
  const syncCode = encodeSyncCode();

  const cleanPayload = {
    passId: state.passId,
    cohort: state.circleCode || "CLUB-2026",
    cat: proposal.cat,
    title: detectAndScrubPII(proposal.title).clean.trim(),
    phenomenon: detectAndScrubPII(proposal.phenomenon).clean.trim(),
    prior: detectAndScrubPII(proposal.prior).clean.trim(),
    stuck: detectAndScrubPII(proposal.stuck).clean.trim(),
    test: detectAndScrubPII(proposal.test).clean.trim(),
    limit: detectAndScrubPII(proposal.limit).clean.trim()
  };
  const mailHref = buildClinicMailtoHref(cleanPayload, clinicEmail, state.lang, syncCode);
  runtime.lastClinicCopyText = buildClinicEmailCopyText(cleanPayload, clinicEmail, state.lang, syncCode);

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
        <a class="btn-ghost" style="text-decoration:none;" href="${esc(mailHref)}">${esc(copy.pcMailtoDirect(clinicEmail))}</a>
        <button type="button" class="btn-ghost" id="btnCopyPostcardText">${esc(copy.pcCopyEmailBody)}</button>
      </div>
    </div>
  `;

  document.getElementById("postcardModal").classList.add("open");
}

function openCertificateModal() {
  const copy = t();
  const dataUrl = renderExplorerCertificatePngDataUrl(state, proposal, state.lang, state.world);
  const syncCode = encodeSyncCode();

  document.getElementById("postcardModalBody").innerHTML = `
    <div class="modal-head">
      <div>
        <span class="eyebrow">${esc(copy.certEyebrow)}</span>
        <h3 id="postcardModalTitle" style="font-family:var(--display-font);font-size:22px;margin-top:4px;">${esc(copy.certTitle)}</h3>
        <p style="font-size:13px;color:var(--ink-soft);margin-top:4px;">${esc(copy.certTip)}</p>
      </div>
      <button type="button" class="modal-close" id="btnClosePostcard" aria-label="Close">×</button>
    </div>

    <div class="postcard-preview-wrap">
      <img class="postcard-preview-img" id="certificatePreviewImg" src="${dataUrl}" alt="${esc(copy.certTitle)}" />
      <code class="code-copy-box" style="max-width:560px;text-align:left;">${esc(syncCode)}</code>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <a class="btn-primary" style="text-decoration:none;" href="${dataUrl}" download="nobel-quest-certificate-${esc(state.passId.toLowerCase())}.png">${esc(copy.certDownload)}</a>
        <button type="button" class="btn-ghost" id="btnCopyCertReceipt">${esc(copy.certCopyReceipt)}</button>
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
      ${item.echoZh ? `
        <div class="scholar-echo-box">
          <div style="font-family:var(--label-font);font-size:10px;font-weight:700;color:var(--accent);margin-bottom:4px;">${esc(copy.echoBadge)}</div>
          <div>${esc(L === "zh" ? item.echoZh : item.echoEn)}</div>
        </div>
      ` : ""}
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
// VIEW 4: CLUB PILOT QR HANDOUT STUDIO, ZERO-LOGIN AGGREGATOR & TEACHER PACK
// ============================================================================
function getPilotFeaturedMeta(val, L) {
  if (!val || val === "none") return { lab: "none", label: t().pilotEntryFree };
  const lab = ALL_LAB_MISSIONS.find(x => x.id === val);
  if (lab) {
    const lbl = lab.deck === "classic"
      ? (L === "zh" ? `${lab.tabZh} · ${lab.fogTitle.zh}` : `${lab.tabEn} · ${lab.fogTitle.en}`)
      : (lab.year === 2025
        ? `${L === "zh" ? "2025 " : "2025 "}${CAT_LABELS[lab.cat][L]} · ${lab.fogTitle[L]}`
        : `2026 ${CAT_LABELS[lab.id][L]} · ${lab.fogTitle[L]}`);
    return { lab: lab.id, label: lbl };
  }
  return { lab: "none", label: t().pilotEntryFree };
}

function updatePilotQrStudio() {
  const L = state.lang;
  const copy = t();
  const cohort = ((document.getElementById("circleCodeInput") || {}).value || state.circleCode || "CLUB-2026").trim().toUpperCase().slice(0, 18) || "CLUB-2026";
  const selEl = document.getElementById("pilotLabSelect");
  const entryVal = selEl ? selEl.value : runtime.pilotFeaturedEntry;
  runtime.pilotFeaturedEntry = entryVal;
  const meta = getPilotFeaturedMeta(entryVal, L);
  const shareUrl = buildPilotShareUrl({ lang: L, pilot: cohort, lab: meta.lab });
  const prevEl = document.getElementById("pilotUrlPreview");
  if (prevEl) prevEl.textContent = shareUrl;
  const qrSlot = document.getElementById("pilotQrSlot");
  if (qrSlot) qrSlot.innerHTML = generateQrSvg(shareUrl, 176, "#0f172a", "#ffffff");
  const cap = document.getElementById("pilotQrCaption");
  if (cap) cap.textContent = copy.pilotQrCaption;
  return { cohort, shareUrl, featuredLabel: meta.label };
}

function printDedicatedA4Sheet(kind) {
  const info = updatePilotQrStudio();
  const clinicEmail = (window.NOBEL_QUEST_CONFIG || {}).clinicEmail || "2684840998@qq.com";
  const mount = document.getElementById("printSheetMount");
  if (!mount) return;
  mount.innerHTML = kind === "brief"
    ? buildA4SchoolBriefHtml({ lang: state.lang, pilot: info.cohort, shareUrl: info.shareUrl, clinicEmail })
    : buildA4StudentHandoutHtml({ lang: state.lang, pilot: info.cohort, shareUrl: info.shareUrl, featuredLabel: info.featuredLabel, clinicEmail });
  document.body.classList.add("printing-a4-sheet");
  showToast(t().toastPrintReady);
  setTimeout(() => {
    window.print();
    setTimeout(() => document.body.classList.remove("printing-a4-sheet"), 400);
  }, 120);
}

function buildDemoPilotReceiptsText() {
  const mk = (obj) => {
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(obj)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return `NQ3-${b64}`;
  };
  const zh = state.lang === "zh";
  const cohort = state.circleCode || "CLUB-2026";
  const samples = [
    { id: "NQ-ICE-3102", c: cohort, s: ["physics", "medicine"], s25: ["physics-2025", "chemistry-2025"], sc: ["physics-2017", "chemistry-2019"], st: ["physics-2025", "chemistry-2019"], spIds: ["s1", "s2", "s3", "s4"], ln: 3, pt: zh ? "如果把锂电池石墨负极换成硅碳复合层，锂枝晶还会长出来吗？" : "If we switch graphite anodes to silicon-carbon layers, do lithium dendrites still grow?", ps: zh ? "硅容量高但充放电会膨胀碎裂，怎么兼顾安全和续航？" : "Silicon swells during cycling—how do engineers balance capacity and stability?" },
    { id: "NQ-OPT-5821", c: cohort, s: ["physics"], s25: ["physics-2025", "medicine-2025"], sc: ["physics-2018", "chemistry-2020", "medicine-2021"], st: ["chemistry-2020", "medicine-2021"], spIds: ["s1", "s2", "s3"], ln: 2, pt: zh ? "为什么常温辣椒素能骗开 TRPV1，但薄荷醇却让人觉得冰凉？" : "Why does capsaicin trick TRPV1 into feeling hot while menthol feels icy cold?", ps: zh ? "人体里是不是还有一套专门管冷觉的离子门（比如 TRPM8）？" : "Does skin use a separate cold-sensing ion channel like TRPM8?" },
    { id: "NQ-CHI-7490", c: cohort, s: ["chemistry"], s25: ["physics-2025"], sc: ["physics-2022", "chemistry-2019"], st: ["physics-2022"], spIds: ["s1", "s2", "s5", "s6", "s7"], ln: 2, pt: zh ? "2025 超导量子芯片如果从 0.02 K 升到 0.8 K，量子穿墙信号是瞬间消失还是慢慢变糊？" : "If a 2025 Josephson chip warms from 0.02 K to 0.8 K, does quantum tunnelling vanish suddenly or fade?", ps: zh ? "热噪声翻墙和量子穿墙在电压曲线上怎么区分？" : "How do physicists tell thermal hopping apart from true quantum tunnelling?" },
    { id: "NQ-MAC-1944", c: cohort, s: ["economics"], s25: ["economics-2025", "chemistry-2025"], sc: ["physics-2017"], st: ["economics-2025", "chemistry-2025"], spIds: ["s1", "s2"], ln: 1, pt: zh ? "沙漠 MOF 空气取水装置如果在湿度低于 10% 的戈壁还能工作吗？" : "Can desert MOF water harvesters still pull drinking water below 10% relative humidity?", ps: zh ? "夜间吸水和白天太阳脱附的能量消耗怎么算？" : "How much solar heat is required to release trapped water molecules?" },
    { id: "NQ-LAW-6638", c: cohort, s: [], s25: ["physics-2025"], sc: ["chemistry-2020"], st: ["chemistry-2020", "medicine-2017"], spIds: ["s1", "s3", "s4"], ln: 2, pt: zh ? "CRISPR 剪切 DNA 时如果细胞里有两段很像的序列，为什么有时仍会脱靶？" : "When two DNA regions look nearly identical, why can CRISPR-Cas9 still make an off-target cut?", ps: zh ? "20 个碱基里前几个错配和后几个错配的影响一样大吗？" : "Do mismatches near the PAM sequence matter more than distant mismatches?" }
  ];
  return samples.map(s => mk(s)).join("\n");
}

function renderPilotAggregatorCard() {
  const host = document.getElementById("pilotAggregatorCard");
  if (!host) return;
  const L = state.lang;
  const copy = t();
  const agg = runtime.aggregatorResult;

  const labLabels = ALL_LAB_MISSIONS.map(m => ({
    id: m.id,
    short: m.deck === "classic"
      ? (L === "zh" ? m.tabZh : m.tabEn)
      : (m.year === 2025
        ? `2025 ${CAT_LABELS[m.cat][L]}`
        : `2026 ${CAT_LABELS[m.id][L]}`)
  }));

  host.innerHTML = `
    <span class="eyebrow">${esc(copy.aggEyebrow)}</span>
    <h3 style="font-family:var(--display-font);font-size:21px;margin:4px 0 6px;">${esc(copy.aggTitle)}</h3>
    <p style="font-size:13px;color:var(--ink-soft);margin-bottom:12px;">${esc(copy.aggSub)}</p>

    <textarea class="textarea-ctrl" id="aggInputArea" style="min-height:92px;font-family:var(--font-cos-mono);font-size:11.5px;" placeholder="${esc(copy.aggPh)}">${esc(runtime.aggregatorRaw || "")}</textarea>

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
      <button type="button" class="btn-primary" id="btnAggParse" style="padding:9px 16px;font-size:12.5px;">${esc(copy.aggBtnParse)}</button>
      <button type="button" class="btn-ghost" id="btnAggDemo" style="padding:9px 14px;font-size:12.5px;">${esc(copy.aggBtnDemo)}</button>
      ${agg && agg.studentCount ? `<button type="button" class="btn-ghost" id="btnAggCsv" style="padding:9px 14px;font-size:12.5px;">${esc(copy.aggBtnCsv)}</button>` : ""}
      ${runtime.aggregatorRaw ? `<button type="button" class="btn-ghost" id="btnAggClear" style="padding:9px 12px;font-size:12.5px;">${esc(copy.aggBtnClear)}</button>` : ""}
    </div>

    ${!agg || !agg.studentCount ? `<div style="font-size:12.5px;color:var(--ink-dim);padding:10px 12px;border:1px dashed var(--border-hair);border-radius:10px;">${esc(copy.aggEmpty)}</div>` : `
      <div class="stat-strip" style="grid-template-columns:repeat(4,1fr);">
        <div class="stat-box"><div class="stat-val">${agg.studentCount}</div><div class="stat-lbl">${esc(copy.aggKpis[0])}</div></div>
        <div class="stat-box"><div class="stat-val">${agg.avgLabs}/18</div><div class="stat-lbl">${esc(copy.aggKpis[1])}</div></div>
        <div class="stat-box"><div class="stat-val">${agg.avgSparks}/24</div><div class="stat-lbl">${esc(copy.aggKpis[2])}</div></div>
        <div class="stat-box"><div class="stat-val">${agg.proposalCount}</div><div class="stat-lbl">${esc(copy.aggKpis[3])}</div></div>
      </div>

      <span class="eyebrow" style="margin-top:6px;">${esc(copy.aggHeatmapTitle)}</span>
      <div class="agg-heatmap">
        ${labLabels.map(lb => {
          const cnt = agg.labCounts[lb.id] || 0;
          const pct = Math.round((cnt / agg.studentCount) * 100);
          return `<div class="heat-cell ${cnt > 0 ? "hot" : ""}">
            <span style="color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(lb.short)}</span>
            <span class="heat-val">${cnt}/${agg.studentCount} <small style="font-weight:500;opacity:0.75;">(${pct}%)</small></span>
          </div>`;
        }).join("")}
      </div>

      <span class="eyebrow" style="margin-top:10px;">${esc(copy.aggTableTitle)}</span>
      <div class="ledger-table-wrap">
        <table class="ledger-table">
          <thead><tr>${copy.aggTableCols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
          <tbody>
            ${agg.students.map(st => `
              <tr>
                <td style="font-family:var(--font-cos-mono);font-weight:600;white-space:nowrap;">${esc(st.id)}</td>
                <td style="white-space:nowrap;"><span class="demo-badge">${esc(st.cohort)}</span></td>
                <td style="white-space:nowrap;font-weight:600;color:var(--accent);">${st.totalLabs} / 18</td>
                <td style="white-space:nowrap;color:var(--ink-soft);">${st.sparksCount} / ${st.notesCount}</td>
                <td>
                  <div style="font-weight:600;color:var(--ink);">${esc(st.proposalTitle || "—")}</div>
                  ${st.proposalStuck ? `<div style="font-size:12px;color:var(--ink-soft);margin-top:3px;">${esc(st.proposalStuck)}</div>` : ""}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `}
  `;
}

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
  document.getElementById("lblPilotCohort").textContent = copy.lblPilotCohort;
  document.getElementById("lblPilotEntry").textContent = copy.lblPilotEntry;
  document.getElementById("circleCodeInput").placeholder = copy.circlePh;
  document.getElementById("circleCodeInput").value = state.circleCode;
  document.getElementById("btnJoinCircle").textContent = copy.circleJoin;
  document.getElementById("btnPrintStudentHandout").textContent = copy.btnPrintStudentHandout;
  document.getElementById("btnPrintSchoolBrief").textContent = copy.btnPrintSchoolBrief;
  document.getElementById("btnCopyPilotUrl").textContent = copy.btnCopyPilotUrl;
  const dlOff = document.getElementById("btnDownloadOffline");
  if (dlOff) dlOff.textContent = copy.btnDownloadOffline;

  const sel = document.getElementById("pilotLabSelect");
  if (sel) {
    const opts = [
      { v: "none", lbl: copy.pilotEntryFree },
      ...MISSIONS_2025.map(m => ({ v: m.id, lbl: `2025 ${CAT_LABELS[m.cat][L]} · ${m.fogTitle[L].slice(0, 32)}` })),
      ...MISSIONS_CLASSIC.map(m => ({ v: m.id, lbl: `${L === "zh" ? m.tabZh : m.tabEn} · ${m.fogTitle[L].slice(0, 32)}` })),
      ...MISSIONS.map(m => ({ v: m.id, lbl: `2026 ${CAT_LABELS[m.id][L]} · ${m.fogTitle[L].slice(0, 32)}` }))
    ];
    sel.innerHTML = opts.map(o => `<option value="${o.v}" ${runtime.pilotFeaturedEntry === o.v ? "selected" : ""}>${esc(o.lbl)}</option>`).join("");
  }
  updatePilotQrStudio();
  renderPilotAggregatorCard();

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
          <div style="display:grid;grid-template-columns:72px 1fr;gap:10px;font-size:12.5px;">
            <span style="font-family:var(--label-font);color:var(--accent);font-weight:600;">${esc(typeof f.min === "object" ? f.min[L] : f.min)}</span>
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
  document.body.classList.toggle("projector-mode", Boolean(state.projectorMode));
  document.getElementById("brandLogoSlot").innerHTML = LOCKED_Q1_SVG;
  document.getElementById("brandMainTitle").textContent = copy.brandMain;
  document.getElementById("brandSubTitle").textContent = copy.brandSub;
  document.getElementById("navExplore").textContent = copy.navExplore;
  document.getElementById("navPassport").textContent = copy.navPassport;
  document.getElementById("navScholars").textContent = copy.navScholars;
  document.getElementById("lblBtnKB").textContent = copy.btnKB;
  document.getElementById("btnLangToggle").textContent = copy.langToggle;
  const projBtn = document.getElementById("btnProjectorMode");
  const projLbl = document.getElementById("lblProjectorBtn");
  if (projBtn) projBtn.setAttribute("aria-pressed", state.projectorMode ? "true" : "false");
  if (projLbl) projLbl.textContent = state.projectorMode ? copy.projectorOn : copy.projectorOff;
  document.getElementById("footStatement").textContent = copy.footStatement;
  document.getElementById("btnFootEducators").textContent = copy.footEducators;
  document.getElementById("btnFootScholars").textContent = copy.footScholars;
  document.getElementById("btnFootKB").textContent = copy.footKB;
  document.getElementById("footErrataLink").textContent = copy.footErrata;
}

function renderAll() {
  applyWorldAndWeather();
  renderChrome();
  renderPilotQuestBar();
  renderAllHeroes();
  renderInterestDock();
  renderBossLab();
  renderSparksSection();
  renderAtlasSection();
  if (state.view === "passport") renderPassportView();
  if (state.view === "scholars") renderScholarsView();
  if (state.view === "educators") renderEducatorsView();
  if (runtime.drawerOpen) renderKBDrawer();
}

// ============================================================================
// GLOBAL DELEGATED EVENTS (SLIDERS, DIRECT CANVAS CLICKS, POSTCARD & PILOT)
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

  const projBtn = document.getElementById("btnProjectorMode");
  if (projBtn) {
    projBtn.addEventListener("click", () => {
      state.projectorMode = !state.projectorMode;
      saveState();
      renderChrome();
    });
  }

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

  // Direct Tactile Canvas Clicks (2026 + 2025 + Iconic Classics)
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

  // Live Tactile Instrument Sliders (all 18 labs)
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
      if (m.id === "physics-2025") cfg.pulsed = false;
      if (m.id === "physics-2017") cfg.captured = false;
      if (m.id === "physics-2018") cfg.trapped = false;

      const ev = renderLabHudAndCue(m, cfg);
      // 2026 live readouts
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
      // Iconic Classics live readouts
      if (key === "isolation") { const el = document.getElementById("rdIso"); if (el) el.textContent = `${cfg.isolation}%`; }
      if (key === "phaseDeg") { const el = document.getElementById("rdPhase"); if (el) el.textContent = `${cfg.phaseDeg}°`; }
      if (key === "na") { const el = document.getElementById("rdNa"); if (el) el.textContent = `${Number(cfg.na).toFixed(2)} NA`; }
      if (key === "powerMw") { const el = document.getElementById("rdPower"); if (el) el.textContent = `${cfg.powerMw} mW`; }
      if (key === "angleDeg") { const el = document.getElementById("rdBellAng"); if (el) el.textContent = `${cfg.angleDeg}°`; }
      if (key === "tempC") { const el = document.getElementById("rdTempC"); if (el) el.textContent = `${cfg.tempC}°C`; }
      if (key === "forceMn") { const el = document.getElementById("rdForce"); if (el) el.textContent = `${cfg.forceMn} mN`; }

      // Update action buttons live when sliders move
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

    const jnEl = e.target.closest("[data-journal-lab]");
    if (jnEl) {
      const labId = jnEl.dataset.journalLab;
      const fld = jnEl.dataset.journalField;
      if (!state.labNotes[labId]) state.labNotes[labId] = { guess: "", obs: "", why: "" };
      state.labNotes[labId][fld] = jnEl.value;
      saveState();
      renderPilotQuestBar();
      return;
    }

    if (e.target && e.target.id === "pilotPulseNoteInput") {
      if (!state.pilotPulse) state.pilotPulse = { fav: "", level: "", device: "", note: "" };
      state.pilotPulse.note = e.target.value;
      saveState();
      const mailBtn = document.getElementById("btnPulseMail");
      if (mailBtn) {
        const email = (window.NOBEL_QUEST_CONFIG || {}).clinicEmail || "2684840998@qq.com";
        mailBtn.href = buildPilotPulseMailtoHref(state.pilotPulse, state, encodeSyncCode(), email, state.lang);
      }
      return;
    }

    if (e.target && e.target.id === "aggInputArea") {
      runtime.aggregatorRaw = e.target.value;
      return;
    }

    if (e.target && e.target.id === "circleCodeInput") {
      updatePilotQrStudio();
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

  document.addEventListener("change", (e) => {
    if (e.target && e.target.id === "pilotLabSelect") {
      updatePilotQrStudio();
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
  document.getElementById("btnPrintTeacherPack").addEventListener("click", () => {
    document.body.classList.remove("printing-a4-sheet");
    window.print();
  });
  document.getElementById("btnPassOpenVault").addEventListener("click", openVaultModal);

  const btnCert = document.getElementById("btnGenCertificate");
  if (btnCert) btnCert.addEventListener("click", openCertificateModal);

  // Sync Code (NQ3 / NQ2) & Club Pilot QR Studio
  document.getElementById("btnCopySync").addEventListener("click", async () => {
    await copyTextSafe(encodeSyncCode());
    showToast(t().toastSyncCopied);
  });

  document.getElementById("btnImportSync").addEventListener("click", () => {
    try {
      const dec = decodeSyncCode(document.getElementById("syncCodeInput").value);
      if (!dec) { showToast(t().toastSyncInvalid); return; }
      state.passId = dec.id;
      if (typeof dec.c === "string" && dec.c.trim()) state.circleCode = dec.c.trim().slice(0, 18);
      state.solved = Array.from(new Set(dec.s.filter(x => CAT_ORDER.includes(x))));
      if (Array.isArray(dec.s25)) {
        const valid25 = MISSIONS_2025.map(x => x.id);
        state.solved2025 = Array.from(new Set(dec.s25.filter(x => valid25.includes(x))));
      }
      if (Array.isArray(dec.sc)) {
        const validCl = MISSIONS_CLASSIC.map(x => x.id);
        state.solvedClassic = Array.from(new Set(dec.sc.filter(x => validCl.includes(x))));
      }
      if (Array.isArray(dec.st)) {
        state.starred = Array.from(new Set(dec.st.filter(x => Boolean(ATLAS_BY_ID[x]))));
      }
      if (Array.isArray(dec.spIds)) {
        dec.spIds.forEach(sid => { if (state.sparksDone[sid] === undefined) state.sparksDone[sid] = 0; });
      }
      if (typeof dec.pt === "string" && dec.pt.trim() && !proposal.title.trim()) {
        proposal.title = dec.pt.trim();
        if (dec.pc && CAT_ORDER.includes(dec.pc)) proposal.cat = dec.pc;
        if (typeof dec.ps === "string" && dec.ps.trim()) proposal.stuck = dec.ps.trim();
        saveProposal();
      }
      if (dec.w && getWorldMeta(dec.w)) state.world = dec.w;
      saveState();
      renderAll();
      showToast(t().toastSyncImported(state.solved.length + state.solved2025.length + state.solvedClassic.length));
    } catch (e) {
      showToast(t().toastSyncInvalid);
    }
  });

  document.getElementById("btnJoinCircle").addEventListener("click", () => {
    const v = (document.getElementById("circleCodeInput").value || "").trim().toUpperCase() || "CLUB-2026";
    state.circleCode = v.slice(0, 18);
    state.pilotModeActive = true;
    saveState();
    renderEducatorsView();
    renderPilotQuestBar();
    showToast(t().toastCircleJoined(state.circleCode));
  });

  document.getElementById("btnCopyPilotUrl").addEventListener("click", async () => {
    const info = updatePilotQrStudio();
    await copyTextSafe(info.shareUrl);
    showToast(t().toastPilotUrlCopied);
  });

  document.getElementById("btnPrintStudentHandout").addEventListener("click", () => printDedicatedA4Sheet("student"));
  document.getElementById("btnPrintSchoolBrief").addEventListener("click", () => printDedicatedA4Sheet("brief"));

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
      const box = document.getElementById("syncCodePreviewBox");
      if (box) box.textContent = encodeSyncCode();
      renderPilotQuestBar();
    });
  }

  document.getElementById("btnGenPostcard").addEventListener("click", () => {
    const piiCheck = detectAndScrubPII([proposal.title, proposal.phenomenon, proposal.prior, proposal.stuck, proposal.test, proposal.limit].join(" "));
    openPostcardModal(piiCheck.hadPii);
  });

  document.getElementById("btnExportMd").addEventListener("click", async () => {
    if (!proposal.title.trim() && !proposal.phenomenon.trim()) { showToast(t().toastPropEmpty); return; }
    const md = buildProposalMarkdown();
    try {
      const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `nobel-quest-proposal-${state.passId.toLowerCase()}.md`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) {}
    await copyTextSafe(md);
    showToast(t().toastMdExported);
  });

  document.getElementById("btnSubmitClinic").addEventListener("click", async () => {
    if (!proposal.title.trim() || !proposal.phenomenon.trim()) { showToast(t().toastPropEmpty); return; }
    const res = await dispatchInquiryToClinic(proposal, state.passId, state.lang, state.circleCode);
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
    // Handle Wishlist Star button FIRST so clicking ☆ on an Atlas card does not trigger card open!
    const starBtn = e.target.closest("[data-toggle-star]");
    if (starBtn) {
      e.stopPropagation();
      toggleStarAtlas(starBtn.dataset.toggleStar);
      return;
    }

    const dockTheme = e.target.closest("[data-dock-theme]");
    if (dockTheme) {
      runtime.atlasStarOnly = false;
      runtime.atlasTheme = dockTheme.dataset.dockTheme;
      runtime.atlasYear = "all";
      runtime.atlasDepth = "all";
      runtime.atlasCat = "all";
      renderInterestDock();
      renderAtlasSection();
      const sec = document.getElementById("secAtlas");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (e.target.closest("[data-dock-wishlist]")) {
      runtime.atlasStarOnly = true;
      runtime.atlasTheme = "all";
      runtime.atlasYear = "all";
      runtime.atlasDepth = "all";
      runtime.atlasCat = "all";
      renderInterestDock();
      renderAtlasSection();
      const sec = document.getElementById("secAtlas");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (e.target.closest(".js-surprise-pick")) {
      launchSurpriseDiscovery();
      return;
    }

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

    const jumpClassicBtn = e.target.closest("[data-jump-classic]");
    if (jumpClassicBtn) { closeVaultModal(); closeDeepReadModal(); selectLabClassic(jumpClassicBtn.dataset.jumpClassic, true); return; }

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
      const k = ctrlBtn.dataset.ctrlKey;
      const v = ctrlBtn.dataset.ctrlVal;
      runtime.labCfgs[m.id][k] = k === "pos" ? Number(v) : v;
      if (m.id === "chemistry-2020") runtime.labCfgs[m.id].cutDone = false;
      if (m.id === "chemistry-2019") runtime.labCfgs[m.id].cycles = 0;
      if (m.id === "physics-2022") runtime.labCfgs[m.id].batches = 0;
      renderBossLab();
      return;
    }

    // Iconic Classics Lab Action Buttons
    if (e.target.closest("#btnLigoCapture")) {
      const cfg = runtime.labCfgs["physics-2017"];
      cfg.captured = true;
      renderBossLab();
      if (evaluateLabState("physics-2017", cfg, state.lang).win) handleRunLab();
      return;
    }
    if (e.target.closest("#btnTweezerTrap")) {
      const cfg = runtime.labCfgs["physics-2018"];
      cfg.trapped = true;
      renderBossLab();
      if (evaluateLabState("physics-2018", cfg, state.lang).win) handleRunLab();
      return;
    }
    if (e.target.closest("#btnBellFire")) {
      const cfg = runtime.labCfgs["physics-2022"];
      cfg.batches = Math.min(4, Number(cfg.batches || 0) + 1);
      renderBossLab();
      if (evaluateLabState("physics-2022", cfg, state.lang).win) handleRunLab();
      return;
    }
    if (e.target.closest("#btnBatCycle")) {
      const cfg = runtime.labCfgs["chemistry-2019"];
      cfg.cycles = Math.min(3, Number(cfg.cycles || 0) + 1);
      renderBossLab();
      if (evaluateLabState("chemistry-2019", cfg, state.lang).win) handleRunLab();
      return;
    }
    if (e.target.closest("#btnCrisprCut")) {
      const cfg = runtime.labCfgs["chemistry-2020"];
      cfg.cutDone = true;
      renderBossLab();
      if (evaluateLabState("chemistry-2020", cfg, state.lang).win) handleRunLab();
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

    if (e.target.closest("#btnSparksToggleMore")) {
      runtime.sparksExpanded = !runtime.sparksExpanded;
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

    const atlasTheme = e.target.closest("[data-atlas-theme]");
    if (atlasTheme) {
      runtime.atlasStarOnly = false;
      runtime.atlasTheme = atlasTheme.dataset.atlasTheme;
      renderInterestDock();
      renderAtlasSection();
      return;
    }

    if (e.target.closest("[data-atlas-wishlist]")) {
      runtime.atlasStarOnly = !runtime.atlasStarOnly;
      renderInterestDock();
      renderAtlasSection();
      return;
    }

    const atlasYear = e.target.closest("[data-atlas-year]");
    if (atlasYear) { runtime.atlasYear = atlasYear.dataset.atlasYear; renderAtlasSection(); return; }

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
      await copyTextSafe(runtime.lastClinicCopyText || buildProposalMarkdown());
      showToast(t().toastPostcardCopied);
      return;
    }

    if (e.target.closest("#btnCopyCertReceipt")) {
      await copyTextSafe(encodeSyncCode());
      showToast(t().toastSyncCopied);
      return;
    }

    if (e.target.closest("[data-open-educators]")) {
      switchView("educators");
      return;
    }

    const pilotJump = e.target.closest("[data-pilot-jump]");
    if (pilotJump) {
      const target = pilotJump.dataset.pilotJump;
      if (target === "passport") {
        switchView("passport");
      } else {
        if (state.view !== "explore") switchView("explore", false);
        const sec = document.getElementById(target);
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    if (e.target.closest("#btnDismissPilotBar")) {
      state.pilotModeActive = false;
      saveState();
      renderPilotQuestBar();
      return;
    }

    const bringJn = e.target.closest("[data-journal-to-proposal]");
    if (bringJn) {
      bringJournalToProposal(bringJn.dataset.journalToProposal);
      return;
    }

    const pulseChip = e.target.closest("[data-pulse-key]");
    if (pulseChip) {
      if (!state.pilotPulse) state.pilotPulse = { fav: "", level: "", device: "", note: "" };
      state.pilotPulse[pulseChip.dataset.pulseKey] = pulseChip.dataset.pulseVal;
      saveState();
      renderPilotPulseCard();
      return;
    }

    if (e.target.closest("#btnPulseCopy")) {
      const email = (window.NOBEL_QUEST_CONFIG || {}).clinicEmail || "2684840998@qq.com";
      const txt = buildPilotPulseText(state.pilotPulse || {}, state, encodeSyncCode(), email, state.lang);
      await copyTextSafe(txt);
      showToast(t().toastPulseCopied);
      return;
    }

    if (e.target.closest("#btnAggDemo")) {
      runtime.aggregatorRaw = buildDemoPilotReceiptsText();
      runtime.aggregatorResult = aggregatePilotReceipts(runtime.aggregatorRaw);
      renderPilotAggregatorCard();
      showToast(t().toastAggParsed(runtime.aggregatorResult.studentCount));
      return;
    }

    if (e.target.closest("#btnAggParse")) {
      const inp = document.getElementById("aggInputArea");
      runtime.aggregatorRaw = inp ? inp.value : runtime.aggregatorRaw;
      runtime.aggregatorResult = aggregatePilotReceipts(runtime.aggregatorRaw);
      renderPilotAggregatorCard();
      showToast(t().toastAggParsed(runtime.aggregatorResult.studentCount));
      return;
    }

    if (e.target.closest("#btnAggClear")) {
      runtime.aggregatorRaw = "";
      runtime.aggregatorResult = null;
      renderPilotAggregatorCard();
      return;
    }

    if (e.target.closest("#btnAggCsv")) {
      if (!runtime.aggregatorResult || !runtime.aggregatorResult.studentCount) return;
      const csv = buildPilotAggregatorCsv(runtime.aggregatorResult, state.lang);
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `nobel-quest-pilot-${(state.circleCode || "club").toLowerCase()}.csv`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(t().toastCsvExported);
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
// URL DEEP-LINKING FOR CLASSROOM QR CODES (?pilot= & ?lab= & ?theme= & ?projector=1)
// ============================================================================
function applyUrlPilotParams() {
  try {
    const params = new URLSearchParams(window.location.search || "");
    if (!params.toString()) return;

    const pilot = params.get("pilot");
    if (pilot && pilot.trim()) {
      state.circleCode = pilot.trim().toUpperCase().slice(0, 18);
      state.pilotModeActive = true;
    }
    if (params.get("projector") === "1") {
      state.projectorMode = true;
    }
    const deck = params.get("deck");
    if (deck && ["2026", "2025", "classic"].includes(deck)) {
      state.labYear = deck;
    }
    const lab = params.get("lab");
    let scrollTarget = "";
    if (lab) {
      if (MISSIONS_2025.some(m => m.id === lab)) {
        state.labYear = "2025";
        state.activeLab2025 = lab;
        scrollTarget = "secLab";
      } else if (MISSIONS_CLASSIC.some(m => m.id === lab)) {
        state.labYear = "classic";
        state.activeLabClassic = lab;
        scrollTarget = "secLab";
      } else if (MISSIONS.some(m => m.id === lab)) {
        state.labYear = "2026";
        state.activeMission = lab;
        scrollTarget = "secLab";
      }
    }
    const theme = params.get("theme");
    if (theme && INTEREST_THEMES.some(th => th.id === theme)) {
      runtime.atlasTheme = theme;
      runtime.atlasStarOnly = false;
      if (!scrollTarget) scrollTarget = "secAtlas";
    }
    const view = params.get("view");
    if (view && ["explore", "passport", "scholars", "educators"].includes(view)) {
      state.view = view;
    }
    saveState();

    if (scrollTarget && state.view === "explore") {
      setTimeout(() => {
        const el = document.getElementById(scrollTarget);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 220);
    }
  } catch (e) {}
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
applyUrlPilotParams();
createAtmosphereController(() => ({
  world: state.world,
  weather: state.weather,
  drawerOpen: runtime.drawerOpen
}));
bindEvents();
if (state.view && state.view !== "explore") {
  switchView(state.view, false);
}
renderAll();
