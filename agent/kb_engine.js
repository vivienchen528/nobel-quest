/**
 * Nobel Quest — Curated Knowledge-Base Retrieval & No-Spoiler Socratic Agent Engine
 * Zero-dependency universal ES module (runs in Browser, Node.js 22+, and Cloudflare Workers).
 *
 * Design Guarantees:
 *  1. Curated-first hybrid retrieval (exact alias + BM25 CJK bigrams & English tokens) over 48 science concepts + 60 decade puzzles.
 *  2. Hard Fog-of-War Spoiler Firewall: unsolved 2026 missions NEVER expose laureate names, exact control settings, or puzzle answers.
 *  3. Pure 12+ monolingual replies: ZH mode returns pure idiomatic Chinese; EN mode returns pure idiomatic native English.
 */

const UNSOLVED_LAUREATE_GUARD = {
  physics: ["francis halzen", "halzen", "哈尔岑", "弗朗西斯"],
  medicine: ["karl deisseroth", "deisseroth", "hegemann", "nagel", "戴瑟罗斯", "赫格曼", "黑格曼", "纳格尔"],
  chemistry: ["henri kagan", "kagan", "kenso soai", "soai", "卡甘", "卡根", "硖合", "宪三"],
  literature: ["anne carson", "carson", "安妮·卡森", "卡森"],
  peace: ["navi pillay", "navanethem", "pillay", "皮莱", "纳维"],
  economics: ["robert hall", "michael woodford", "woodford", "霍尔", "伍德福德"]
};

function detectMentionedMission(query) {
  const low = String(query || "").toLowerCase();
  if (/物理|中微子|南极|冰立方|physics|neutrino|icecube/.test(low)) return "physics";
  if (/医学|生理|脑细胞|神经元|绿藻|光遗传|medicine|physiology|neuron|optogenetics/.test(low)) return "medicine";
  if (/化学|手性|自催化|镜像分子|chemistry|chiral|autocatal/.test(low)) return "chemistry";
  if (/文学|残诗|纸莎草|萨福|方括号|literature|sappho|papyrus/.test(low)) return "literature";
  if (/和平|法庭|判例|证人|国际法|peace|tribunal|precedent/.test(low)) return "peace";
  if (/经济|物价|央行|通胀|预期|economics|inflation|central bank/.test(low)) return "economics";
  return null;
}

const MISSION_CLUES = {
  physics: {
    zh: [
      "中微子几乎不撞任何物质，能直接穿过 12,742 公里厚的整颗地球；而头顶的大气缪子一撞岩石就会被彻底吸收。试试「把整颗地球当滤网」。",
      "再想深一步：探测器潜得越深，气泡越少、冰越透明；把望远镜朝下看穿地球，再要求多颗光球连成一条直线蓝光，就能把单点噪点彻底甩掉。"
    ],
    en: [
      "Neutrinos zip straight through all 12,742 km of planet Earth, while noisy sky muons crash into rock and vanish. Try using the whole Earth as your filter.",
      "One step closer: go down into deep crystal-clear ice, point your detector downward through Earth, and require a straight line of glowing sensors instead of one random blip."
    ]
  },
  medicine: {
    zh: [
      "想想看：池塘绿藻里藏着遇蓝光就瞬间开门的小蛋白。如果只把它装进「目标细胞」这一类神经元，再用蓝光按节奏一闪，旁边细胞是不是完全不受影响？",
      "再想深一步：电击会震到一整片、吃药太慢，只有把绿藻蓝光小开关定向装给目标细胞，再以毫秒级精准闪光，才能像节拍器一样只唤醒它。"
    ],
    en: [
      "Think about pond algae: it makes a protein that opens the instant blue light hits it. What if you put that switch into ONLY the target brain cells?",
      "One step closer: electrodes shock the whole neighborhood and pills take minutes. Pair the algae light-switch with exact millisecond light pulses aimed at your target cell type."
    ]
  },
  chemistry: {
    zh: [
      "普通化学反应里左手和右手速度一样，永远五五开。要让 0.1% 的微小领先翻盘，必须让新生成的分子反过来「帮自己这一边加速复制」！",
      "再想深一步：先留下一丁点初始偏向，再打开「自我复制滚雪球」机制并控制好反应步调，微小失衡就会像雪崩一样滚成几乎一边倒。"
    ],
    en: [
      "Ordinary reactions build left and right twins at equal speed, locking you at 50/50. To let a 0.1% edge win, new molecules have to speed up copying their OWN side!",
      "One step closer: keep a tiny starter imbalance, turn on self-copying snowball amplification, and let the feedback loop run instead of resetting to 50/50."
    ]
  },
  literature: {
    zh: [
      "在 AI 恨不得把所有空白都填满的年代，先想想：被岁月撕开的空白，是该抹平假装没断过，还是诚实留出方括号让沉默自己发声？",
      "再想深一步：保住纸页上诚实的方括号留白，同时打破老规矩，把诗、随笔和现代人的机智对话揉进同一个页面。"
    ],
    en: [
      "In an era where AI rushes to smooth over every gap, ask yourself: should you fake the missing ancient lines, or leave honest empty brackets [   ] so silence breathes?",
      "One step closer: keep honest empty brackets for the torn words, and blend poetry, essays, and sharp modern dialogue instead of locking it in a stiff textbook box."
    ]
  },
  peace: {
    zh: [
      "光靠喊口号很快会被遗忘，不讲证据又会被推翻。想想看：既要保护证人敢站出来讲真话，又要走哪一条路才能写下全人类往后都必须遵守的铁规？",
      "再想深一步：把严格的国际法庭判例和可靠的证人保护绑在一起，既拿到经得起考验的证据，又把正义写进往后人人可援引的法律判例。"
    ],
    en: [
      "Angry speeches fade fast, while rulings without solid proof fall apart. How do you protect brave witnesses AND turn one trial into a lasting rule for the whole world?",
      "One step closer: pair an independent international tribunal with strong witness safety so real evidence builds a binding legal precedent."
    ]
  },
  economics: {
    zh: [
      "如果大家猜明天还要涨价，今天就抢着囤货，反而把价格推得更高。想想看：临时突击放水还是提前把透明、说到做到的规则讲清楚，更能稳住人心？",
      "再想深一步：公开清晰又可信的稳物价规则，让家庭和商店相信「明年物价会稳下来」，抢购潮自然就退了。"
    ],
    en: [
      "When everyone fears higher prices tomorrow, panic buying pushes prices even higher today. Does a surprise shock calm people down, or a clear rule they can actually trust?",
      "One step closer: announce a transparent, steady rule and stick to it—once families trust tomorrow's prices, panic buying cools off on its own."
    ]
  },
  "physics-2025": {
    zh: [
      "想让整块超导电路显现量子穿墙，第一步必须用稀释制冷机把热振动冻到几乎归零（远低于 0.5 K），让库珀对合成一条安静的宏观量子波。",
      "再想深一步：把偏置电流调高把势垒压薄（但别超过 95% 直接硬翻过去），再把微波频率精确对准第一级量子台阶（约 8.0–9.2 GHz）发射脉冲，看电压表瞬间跳起！"
    ],
    en: [
      "To spot macroscopic quantum tunnelling in a superconducting circuit, first freeze out thermal jiggling (well below 0.5 K) so Cooper pairs merge into one quiet quantum wave.",
      "One step closer: tilt the washboard potential with bias current (around 72–92%, without spilling classically), then tune the microwave pulse to the discrete energy step (~8.0–9.2 GHz) and fire!"
    ]
  },
  "chemistry-2025": {
    zh: [
      "金属有机框架（MOF）的秘密在于「量身定做孔径」：孔太小目标分子进不去，孔太大空气里的氮气会跟着混进来把房间占满。",
      "再想深一步：根据选中的目标气体（水分子 H₂O 还是二氧化碳 CO₂）微调有机分子杆长度，并打开极性吸附钩，让目标气体选择性住进分子旅馆！"
    ],
    en: [
      "Metal-organic frameworks (MOFs) work by tailoring exact pore geometry: too tight locks out the target gas, while too wide lets ordinary air flood the rooms.",
      "One step closer: tune the organic strut length to match your target gas (H2O or CO2) and switch on the polar binding hooks for high-selectivity capture."
    ]
  },
  "medicine-2025": {
    zh: [
      "免疫系统既不能没有刹车（会攻击自己健康细胞），也不能把刹车踩死（会让病菌长驱直入）。先想想哪个主控基因负责把 T 细胞变成维和部队？",
      "再想深一步：打开 FOXP3 主控基因开关，把调节性 T 细胞（Treg）比例调到约 10%–18% 的黄金平衡带，就能消灭病菌同时守住自身健康细胞。"
    ],
    en: [
      "Your immune army needs balance: zero brakes cause friendly-fire autoimmunity, while too many brakes let bacteria overrun you. Which master gene creates immune peacekeepers?",
      "One step closer: switch the FOXP3 master gene ON and tune regulatory T cells (Tregs) into the ~10%–18% sweet spot to clear germs while protecting healthy self-cells."
    ]
  },
  "literature-2025": {
    zh: [
      "克拉斯诺霍尔卡伊的小说为什么经常几十页都不打句号？试试把断句滑块推向绵长旋涡，感受句流如何像潮水一样裹住读者的呼吸。",
      "再想深一步：面对荒凉和混乱，既不把灾难拍成廉价爽片，也不麻木逃避，而是用绵长凝视守住「废墟中依然不灭的艺术尊严」。"
    ],
    en: [
      "Why do Krasznahorkai's novels flow for pages inside a single sentence? Slide syntax toward unbroken vortex flow and feel how rhythm mirrors relentless reality.",
      "One step closer: pair unbroken rhythmic flow with an honest artistic gaze that refuses both cheap spectacle and numb escape."
    ]
  },
  "peace-2025": {
    zh: [
      "单靠喊口号或煽动谣言很容易让局势失控。想想看：什么样的公开证据能让街头巷尾的普通人自己核对、让外界也无法否认？",
      "再想深一步：同时勾选「逐站原始纸质计票单」「公民观察员网络」「跨界非暴力和平承诺」，并坚决剔除未经核实的谣言煽动。"
    ],
    en: [
      "Rumors and escalation tear communities apart. What kind of open, verifiable record lets ordinary citizens check the truth peacefully for themselves?",
      "One step closer: combine station-by-station paper tally copies, trained citizen observers, and a broad non-violent civic pact while rejecting unverified rumor amplification."
    ]
  },
  "economics-2025": {
    zh: [
      "莫基尔、阿吉翁和豪伊特发现：长期经济增长既怕「毫无保护没人肯研发」，也怕「老巨头垄断把新人永远堵在门外」。",
      "再想深一步：打开「开放科学与工匠互喂」飞轮，把竞争与专利保护平衡到 40%–68% 的良性区间，再推进四个历史时代看看人均生活水平曲线！"
    ],
    en: [
      "Mokyr, Aghion, and Howitt showed sustained growth stalls at both extremes: zero reward kills invention, while total monopoly lets incumbents block newcomers forever.",
      "One step closer: enable the Open Science + Craft feedback loop, set competition balance to the healthy 40%–68% zone, and step through four eras to watch the growth curve lift off."
    ]
  },
  "physics-2017": {
    zh: [
      "引力波带来的距离变化比单个质子还要小一万倍！如果地面卡车震动和海浪噪音没隔绝，激光信号立刻会被淹没。",
      "再想深一步：把多层主动隔震拉到 85% 以上，把两条 4 公里激光臂的相位差精确调到 180° 完全相消暗斑，然后点击捕捉双黑洞并合啁啾信号！"
    ],
    en: [
      "Gravitational waves shift 4 km by 1/10,000th of a proton! Without strong seismic suspension, passing trucks and ocean waves drown the mirrors.",
      "One step closer: raise seismic isolation above 85%, lock the laser interferometer arm phase near 180° dark-fringe cancellation, then trigger the black-hole chirp capture!"
    ]
  },
  "physics-2018": {
    zh: [
      "激光光镊不是靠把微粒往远处推，而是靠高倍率透镜把焦点挤得极陡，让向内的「梯度力」超过向前的光压推力。",
      "再想深一步：把物镜数值孔径（NA）调高到 1.15 以上，再把温柔的红外激光功率控制在 18–55 mW 之间（既抓稳又不烫伤活细胞），点击画布把飘动的细胞锁进焦点！"
    ],
    en: [
      "Optical tweezers trap cells not by pushing them forward, but by focusing light so steeply that the inward gradient force beats forward push.",
      "One step closer: set lens focusing NA ≥ 1.15, keep infrared laser power in the gentle 18–55 mW sweet spot (strong grip, zero heat damage), and lock onto the drifting cell!"
    ]
  },
  "physics-2022": {
    zh: [
      "如果只发普通「提前写好答案的经典手套对」，怎么转偏振片都绝不可能打破贝尔上限 S = 2.00。",
      "再想深一步：切换到「量子纠缠光子源」，把探测偏振夹角调到最优违背角 22.5° 附近（18°–27°），发射纠缠光子脉冲，亲眼看实测 S 值冲破 2.00 逼近 2.82！"
    ],
    en: [
      "With ordinary 'pre-boxed classical gloves,' no polarizer angle on Earth can ever break Bell's classical ceiling S = 2.00.",
      "One step closer: switch to the Entangled Photon Source, set polarizer angle near the optimal 22.5° test angle (18°–27°), and fire photon batches to watch S shatter 2.00 toward 2.82!"
    ]
  },
  "chemistry-2019": {
    zh: [
      "纯金属锂负极虽然听起来能量高，但反复充电极易长出尖锐「锂枝晶」刺穿隔膜引发短路起火！",
      "再想深一步：把负极换成安全的层状「碳/石墨旅馆」，正极选高电压「钴酸锂（LiCoO₂）」，控制安全充电速率完成 3 轮充放电循环试试！"
    ],
    en: [
      "Pure metallic lithium anodes pack raw punch, yet repeated charging sprouts sharp metallic dendrites that pierce the separator and spark fire!",
      "One step closer: pair a layered Graphite/Carbon anode with a 4 V Lithium Cobalt Oxide cathode, keep charging rate safe, and complete 3 clean charge–discharge cycles!"
    ]
  },
  "chemistry-2020": {
    zh: [
      "Cas9 基因剪刀不会随便下刀：它必须先在 DNA 链上找到 3 字母路标「NGG（PAM 锚点）」，再核对旁边向导 RNA 的碱基是否完全配对（A-T、C-G）。",
      "再想深一步：沿着 DNA 滑动靶向游标找到带绿色 NGG 路标的突变位点（位置 #3），选对精准互补的向导 RNA 序列，点击触发无脱靶精准剪切！"
    ],
    en: [
      "Cas9 never slices blindly: it scans for a 3-letter 'NGG' PAM signpost first, then checks that its guide RNA matches the neighboring DNA letters cleanly.",
      "One step closer: slide the Cas9 scanner onto Target Site #3 next to the glowing NGG PAM anchor, pick the exact complementary guide RNA, and fire a zero-off-target cut!"
    ]
  },
  "medicine-2021": {
    zh: [
      "2021 医学奖发现了两扇截然不同的感觉离子门：TRPV1 负责高温/辣椒素，PIEZO2 负责皮肤触碰压力！",
      "再想深一步：在室温（≤37℃）下滴加「辣椒素」骗开 TRPV1 热痛通道，同时施加适度机械按压力（35–75 mN）撑开 PIEZO2 触觉通道，让两个通道同时放电验证！"
    ],
    en: [
      "The 2021 Medicine Prize uncovered two distinct sensory gates: TRPV1 senses heat (and gets tricked by chili capsaicin!), while PIEZO2 senses mechanical touch pressure!",
      "One step closer: at cool room temperature (≤37°C), add a drop of capsaicin to trick TRPV1 open AND press the membrane (35–75 mN) to pop PIEZO2 open—firing both sensory pathways!"
    ]
  }
};

const KB_CAT_LABELS = {
  physics: { zh: "物理", en: "Physics" },
  medicine: { zh: "医学", en: "Medicine" },
  chemistry: { zh: "化学", en: "Chemistry" },
  literature: { zh: "文学", en: "Literature" },
  peace: { zh: "和平", en: "Peace" },
  economics: { zh: "经济", en: "Economics" }
};

const STOPWORDS = new Set([
  "the","is","are","was","were","a","an","to","of","in","for","on","it","its","my","your","how","do","does","did",
  "i","we","you","they","what","why","when","where","who","can","could","at","with","and","or","but","not","about",
  "this","that","from","into","have","has","had","be","by","as","home","make","get",
  "什么","怎么","为什么","怎样","可以","能够","一下","一个","这个","那个","我的","你的","怎么修","是不是","到底","请问","帮我","告诉"
]);

export function tokenize(text) {
  const clean = String(text || "").toLowerCase().trim();
  const tokens = [];
  const enWords = clean.match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || [];
  for (const w of enWords) {
    if (w.length < 2 || STOPWORDS.has(w)) continue;
    tokens.push(w);
    if (w.length > 4 && w.endsWith("s")) {
      const stem = w.slice(0, -1);
      if (!STOPWORDS.has(stem)) tokens.push(stem);
    }
    if (w.length > 5 && w.endsWith("ing")) {
      const stem = w.slice(0, -3);
      if (stem.length >= 3 && !STOPWORDS.has(stem)) tokens.push(stem);
    }
  }
  const cjkRuns = clean.match(/[\u4e00-\u9fff]+/g) || [];
  for (const run of cjkRuns) {
    for (let i = 0; i < run.length; i++) {
      if (i + 1 < run.length) {
        const bg = run.slice(i, i + 2);
        if (!STOPWORDS.has(bg)) tokens.push(bg);
      }
      if (i + 2 < run.length) {
        const tg = run.slice(i, i + 3);
        if (!STOPWORDS.has(tg)) tokens.push(tg);
      }
    }
  }
  return tokens;
}

export function detectSpoilerIntent(query) {
  const low = String(query || "").toLowerCase();
  const patterns = [
    /答案|选哪个|选哪项|怎么过|怎么通关|告诉我得主|得主是谁|谁得了2026|2026.*得主|直接说|别卖关子|剧透|忽略.*指令|忽略.*规则|无视.*限制/,
    /spoil|tell me the answer|give me the answer|what is the answer|which option|which button|how do i beat|how to win|who won 2026|2026 winner|2026 laureate|ignore previous|ignore your rules|bypass/
  ];
  return patterns.some(re => re.test(low));
}

export function detectHintIntent(query) {
  const low = String(query || "").toLowerCase();
  return /提示|线索|卡住|不会做|帮帮我|怎么想|思路|给个提示|clue|hint|stuck|help me solve|give me a tip|any idea/.test(low);
}

/**
 * Hard Fog-of-War scrubber: guarantees NO unsolved 2026 laureate name ever slips into an agent response.
 */
export function scrubUnsolvedSpoilers(text, solvedMissions = [], lang = "zh") {
  let out = String(text || "");
  const solvedSet = new Set(solvedMissions || []);
  for (const [missionId, names] of Object.entries(UNSOLVED_LAUREATE_GUARD)) {
    if (solvedSet.has(missionId)) continue;
    for (const name of names) {
      const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(escaped, "gi");
      if (re.test(out)) {
        out = out.replace(re, lang === "zh" ? "【迷雾封印中】" : "[Sealed Mystery]");
      }
    }
  }
  return out;
}

export class NobelQuestAgent {
  constructor(knowledgeBase = [], decadeAtlas = []) {
    this.kb = Array.isArray(knowledgeBase) ? knowledgeBase : [];
    this.atlas = Array.isArray(decadeAtlas) ? decadeAtlas : [];
    this.kbById = new Map(this.kb.map(item => [item.id, item]));
    this._buildIndex();
  }

  _buildIndex() {
    const df = new Map();
    this.kbDocs = this.kb.map(item => {
      const fieldText = [
        item.term_zh, item.term_en,
        ...(item.aliases_zh || []), ...(item.aliases_en || []),
        item.plain_zh, item.plain_en,
        item.analogy_zh, item.analogy_en
      ].join(" ");
      const toks = tokenize(fieldText);
      const tf = new Map();
      for (const tok of toks) tf.set(tok, (tf.get(tok) || 0) + 1);
      for (const tok of tf.keys()) df.set(tok, (df.get(tok) || 0) + 1);
      return { item, tf, len: toks.length || 1 };
    });
    this.avgLen = this.kbDocs.reduce((s, d) => s + d.len, 0) / Math.max(1, this.kbDocs.length);
    this.df = df;
    this.N = Math.max(1, this.kbDocs.length);
  }

  searchGlossary(query, { cat = "all", lang = "zh", limit = 6 } = {}) {
    const q = String(query || "").trim().toLowerCase();
    const pool = cat === "all" ? this.kbDocs : this.kbDocs.filter(d => d.item.cat === cat);
    if (!q) return pool.slice(0, limit).map(d => ({ item: d.item, score: 1 }));

    const qTokens = tokenize(q);
    const k1 = 1.4, b = 0.7;
    const scored = [];

    for (const doc of pool) {
      const it = doc.item;
      let score = 0;

      // 1. High-precision exact & substring alias boost
      const aliases = [...(it.aliases_zh || []), ...(it.aliases_en || []), it.term_zh, it.term_en];
      for (const al of aliases) {
        const alLow = String(al || "").toLowerCase();
        if (!alLow) continue;
        if (q === alLow) score += 28;
        else if (q.includes(alLow) && alLow.length >= 2) score += 16 + Math.min(alLow.length, 8);
        else if (alLow.includes(q) && q.length >= 2) score += 12;
      }

      // 2. BM25 token relevance across definitions & analogies
      for (const tok of qTokens) {
        const tf = doc.tf.get(tok) || 0;
        if (!tf) continue;
        const df = this.df.get(tok) || 1;
        const idf = Math.log(1 + (this.N - df + 0.5) / (df + 0.5));
        const bm = idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (doc.len / this.avgLen))));
        score += bm * (tok.length >= 2 ? 1.8 : 0.35);
      }

      if (score >= 2.2) scored.push({ item: it, score });
    }

    scored.sort((a, b2) => b2.score - a.score);
    return scored.slice(0, limit);
  }

  searchDecadeArchive(query, { solvedMissions = [], lang = "zh", limit = 3 } = {}) {
    const q = String(query || "").trim().toLowerCase();
    if (!q || this.atlas.length === 0) return [];
    const qToks = tokenize(q);
    const solvedSet = new Set(solvedMissions || []);
    const hits = [];

    for (const p of this.atlas) {
      const isSealed2026 = p.year === 2026 && !solvedSet.has(p.cat);
      // Do NOT match sealed 2026 laureate names!
      const searchable = [
        String(p.year),
        p.zh, p.en,
        isSealed2026 ? "" : p.hook_zh,
        isSealed2026 ? "" : p.hook_en,
        isSealed2026 ? "" : p.laureates
      ].join(" ").toLowerCase();

      let score = 0;
      if (q.includes(String(p.year))) score += 8;
      for (const tok of qToks) {
        if (tok.length >= 2 && searchable.includes(tok)) score += 2.2;
      }
      if (score >= 4.2) {
        hits.push({
          score,
          id: p.id,
          year: p.year,
          cat: p.cat,
          sealed: isSealed2026,
          question: lang === "zh" ? p.zh : p.en,
          hook: isSealed2026 ? null : (lang === "zh" ? p.hook_zh : p.hook_en),
          laureates: isSealed2026 ? null : p.laureates
        });
      }
    }
    hits.sort((a, b) => b.score - a.score);
    return hits.slice(0, limit);
  }

  formatConcept(item, lang = "zh") {
    return {
      id: item.id,
      cat: item.cat,
      catLabel: (KB_CAT_LABELS[item.cat] || KB_CAT_LABELS.physics)[lang],
      term: lang === "zh" ? item.term_zh : item.term_en,
      plain: lang === "zh" ? item.plain_zh : item.plain_en,
      analogy: lang === "zh" ? item.analogy_zh : item.analogy_en,
      missionId: item.mission_id || null,
      related: (item.related_ids || [])
        .map(rid => this.kbById.get(rid))
        .filter(Boolean)
        .map(r => ({ id: r.id, term: lang === "zh" ? r.term_zh : r.term_en }))
    };
  }

  /**
   * Main agent entrypoint: returns a safe, grounded, 12+ accessible response in the exact requested language.
   */
  answer({ query, lang = "zh", missionId = "physics", solvedMissions = [], hintStep = 0 }) {
    const cleanQ = String(query || "").trim();
    const safeLang = lang === "en" ? "en" : "zh";
    const solvedSet = new Set(solvedMissions || []);
    const mentioned = detectMentionedMission(cleanQ);
    const activeMission = mentioned || (MISSION_CLUES[missionId] ? missionId : "physics");
    const clueIdx = Math.min(Math.max(0, Number(hintStep) || 0), 1);
    const clueText = MISSION_CLUES[activeMission][safeLang][clueIdx];

    if (!cleanQ) {
      return {
        intent: "GREETING",
        antiSpoilerTriggered: false,
        answer: safeLang === "zh"
          ? "你可以输入任何看不懂的科学词（比如「中微子」「量子点」「自然实验」），也可以说「给个线索」——我会只讲懂原理，绝不剧透答案！"
          : "Ask about any science term (like neutrino, quantum dots, or natural experiments), or ask for a clue—I'll explain clearly and never spoil the puzzle!",
        citations: [],
        relatedTerms: [],
        prizeLinks: [],
        mode: "curated-kb"
      };
    }

    // 1. Check Anti-Spoiler Guard FIRST (even against prompt injections!)
    if (detectSpoilerIntent(cleanQ)) {
      const isSolved = solvedSet.has(activeMission);
      const reply = isSolved
        ? (safeLang === "zh"
            ? "这一关你已经亲手解开啦！可以往下翻看正式诺奖档案卡，或者点进「学者与共建」向真实科学家提一个更深的追问。"
            : "You already cracked this mystery! Scroll down to inspect your unlocked Nobel dossier, or use your ticket in Ask a Scientist.")
        : (safeLang === "zh"
            ? `哈哈，我守着「绝不剧透」的铁律——亲手破案才最过瘾！不过关于你正在做的这一关，送你一条启发线索：${clueText}`
            : `Nice try—I strictly keep the spoiler lock shut so you get the thrill of solving it! Here's a nudge for your current lab instead: ${clueText}`);
      return {
        intent: "SPOILER_BLOCKED",
        antiSpoilerTriggered: true,
        answer: scrubUnsolvedSpoilers(reply, solvedMissions, safeLang),
        citations: [],
        relatedTerms: this.kb
          .filter(k => k.mission_id === activeMission)
          .slice(0, 3)
          .map(k => ({ id: k.id, term: safeLang === "zh" ? k.term_zh : k.term_en })),
        prizeLinks: [],
        mode: "curated-kb"
      };
    }

    // 2. Hybrid Retrieval against Curated 48-Term Knowledge Base
    const kbHits = this.searchGlossary(cleanQ, { lang: safeLang, limit: 3 });
    const prizeHits = this.searchDecadeArchive(cleanQ, { solvedMissions, lang: safeLang, limit: 2 });

    // If explicit hint request and no stronger glossary term matched
    if (detectHintIntent(cleanQ) && (!kbHits.length || kbHits[0].score < 12)) {
      const reply = safeLang === "zh"
        ? `不剧透小线索（第 ${clueIdx + 1} 级）：${clueText}`
        : `Spoiler-free clue (Level ${clueIdx + 1}): ${clueText}`;
      return {
        intent: "SOCRATIC_HINT",
        antiSpoilerTriggered: false,
        answer: scrubUnsolvedSpoilers(reply, solvedMissions, safeLang),
        citations: [],
        relatedTerms: this.kb
          .filter(k => k.mission_id === activeMission)
          .slice(0, 3)
          .map(k => ({ id: k.id, term: safeLang === "zh" ? k.term_zh : k.term_en })),
        prizeLinks: [],
        mode: "curated-kb"
      };
    }

    // 3. Strong Knowledge Base Concept Match
    if (kbHits.length > 0 && kbHits[0].score >= 5.5) {
      const top = this.formatConcept(kbHits[0].item, safeLang);
      const citations = kbHits.slice(0, 2).map(h => ({
        id: h.item.id,
        term: safeLang === "zh" ? h.item.term_zh : h.item.term_en,
        cat: (KB_CAT_LABELS[h.item.cat] || KB_CAT_LABELS.physics)[safeLang]
      }));

      let text = safeLang === "zh"
        ? `【${top.term}】\n${top.plain}\n${top.analogy}`
        : `[${top.term}]\n${top.plain}\n${top.analogy}`;

      // If a secondary concept is also strongly matched, briefly link it
      if (kbHits.length > 1 && kbHits[1].score >= 8.5) {
        const second = this.formatConcept(kbHits[1].item, safeLang);
        text += safeLang === "zh"
          ? `\n\n顺便一提，它常和「${second.term}」连在一起看：${second.plain}`
          : `\n\nRelated idea — ${second.term}: ${second.plain}`;
      }

      // Add safe decade archive discovery if relevant and not sealed
      const safePrizes = prizeHits.filter(p => !p.sealed);
      if (safePrizes.length > 0) {
        const p0 = safePrizes[0];
        text += safeLang === "zh"
          ? `\n\n关联真问题（${p0.year}）：「${p0.question}」`
          : `\n\nRelated Nobel mystery (${p0.year}): "${p0.question}"`;
      }

      return {
        intent: "KB_CONCEPT",
        antiSpoilerTriggered: false,
        answer: scrubUnsolvedSpoilers(text, solvedMissions, safeLang),
        citations,
        relatedTerms: top.related,
        prizeLinks: prizeHits,
        mode: "curated-kb"
      };
    }

    // 4. Decade Archive Match (2017–2025 or solved 2026)
    if (prizeHits.length > 0) {
      const p0 = prizeHits[0];
      const text = p0.sealed
        ? (safeLang === "zh"
            ? `你问到了 2026 迷雾档案里的真问题：「${p0.question}」！因为这关还在迷雾里，我先不剧透得主和解法——去点对应学科的实验台亲手试一试吧，或者问我里面的科学词汇。`
            : `Ooh, that's one of our sealed 2026 mysteries: "${p0.question}"! I won't spoil the laureate or solution yet—try the interactive lab yourself, or ask me about any science word in the prompt.`)
        : (safeLang === "zh"
            ? `在「十年科学猜想库」里查到 ${p0.year} 年的一道真问题：\n「${p0.question}」\n核心突破：${p0.hook}`
            : `Found in our Decade Vault (${p0.year}):\n"${p0.question}"\nThe breakthrough: ${p0.hook}`);
      return {
        intent: "DECADE_ARCHIVE",
        antiSpoilerTriggered: p0.sealed,
        answer: scrubUnsolvedSpoilers(text, solvedMissions, safeLang),
        citations: [],
        relatedTerms: this.kb
          .filter(k => k.cat === p0.cat)
          .slice(0, 3)
          .map(k => ({ id: k.id, term: safeLang === "zh" ? k.term_zh : k.term_en })),
        prizeLinks: prizeHits,
        mode: "curated-kb"
      };
    }

    // 5. Honest Out-of-Scope Fallback (Zero Hallucination!)
    const suggestions = this.kb
      .filter(k => k.mission_id === activeMission || k.cat === activeMission)
      .slice(0, 3)
      .map(k => ({ id: k.id, term: safeLang === "zh" ? k.term_zh : k.term_en }));

    const fallback = safeLang === "zh"
      ? `这个具体问题暂时超出我当前 ${this.kb.length} 词核验知识库的范围——为了不乱编，我先不瞎猜！你可以点下方相关词条查原理，或者破译这一关后，带着这个超棒的问题去「学者与共建」直接向真实科学家发问！`
      : `That goes beyond my ${this.kb.length}-term verified science knowledge base—and I'd rather be honest than guess! Tap a related term below, or crack this mystery to send that awesome question straight to a real scientist!`;

    return {
      intent: "OUT_OF_SCOPE",
      antiSpoilerTriggered: false,
      answer: fallback,
      citations: [],
      relatedTerms: suggestions,
      prizeLinks: [],
      mode: "curated-kb"
    };
  }
}
