/* ============================================================================
   NOBEL QUEST v4.0 — 30 ORIGINAL ANNOTATED SVG SCIENTIFIC PRINCIPLE PLATES
   6 Plates for 2026 Nobel Dossiers + 6 Plates for 2025 Nobel Dossiers + 18 Plates for 2017–2024 Flagship Deep Reads
   Quanta-Magazine inspired analytical SVG diagrams using live world CSS tokens.
   Zero AI raster slop; 100% crisp bilingual ZH/EN scientific labels.
   ============================================================================ */

function getPrincipleDiagramSvg(key, lang) {
  const zh = lang === "zh";
  const wrap = (inner, capZh, capEn) => `
    <div class="diagram-frame">
      <svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="color:var(--ink);">
        <rect x="0.5" y="0.5" width="639" height="204" rx="10" fill="var(--bg-solid)" fill-opacity="0.55" stroke="var(--border-hair)"/>
        ${inner}
      </svg>
      <div class="diagram-caption">${zh ? capZh : capEn}</div>
    </div>
  `;

  const plates = {
    // ================= 6 VERIFIED 2026 NOBEL PRINCIPLE PLATES =================
    "physics": () => wrap(`
      <circle cx="145" cy="108" r="70" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
      <text x="145" y="106" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12" font-weight="600">${zh ? "整颗地球" : "Earth"}</text>
      <text x="145" y="122" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="10">12,742 km</text>
      <line x1="20" y1="74" x2="82" y2="90" stroke="#e06666" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="20" y="64" fill="#e06666" stroke="none" font-size="10.5" font-weight="600">${zh ? "大气缪子（撞岩石停下）" : "Sky Muons (Stopped)"}</text>
      <line x1="30" y1="146" x2="368" y2="96" stroke="var(--accent)" stroke-width="2.2"/>
      <polygon points="370,96 359,91 361,102" fill="var(--accent)" stroke="none"/>
      <text x="24" y="170" fill="var(--accent)" stroke="none" font-size="10.5" font-weight="600">${zh ? "宇宙中微子笔直穿地" : "Cosmic Neutrino Passes Through"}</text>
      <rect x="380" y="34" width="236" height="138" rx="8" fill="var(--accent-soft)" stroke="var(--border-strong)" stroke-width="1.2"/>
      <text x="498" y="54" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11" font-weight="600">${zh ? "南极深冰 IceCube (-2,450m)" : "Antarctic IceCube (-2,450m)"}</text>
      <path d="M405 112 L548 80 L548 144 Z" fill="var(--accent)" fill-opacity="0.16" stroke="var(--accent)" stroke-width="1.3"/>
      <circle cx="445" cy="108" r="5" fill="var(--accent)"/><circle cx="495" cy="106" r="5" fill="var(--accent)"/><circle cx="545" cy="104" r="5" fill="var(--accent)"/>
      <text x="498" y="160" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "纳秒级蓝光锥反推宇宙方向" : "Nanosecond Cherenkov Cone Tracking"}</text>
    `, "图解：把 12,742 公里厚的地球当天然岩石滤网，只在南极深冰中捕捉穿透地球的宇宙中微子", "Diagram: Earth blocks noisy muons while deep Antarctic ice captures Cherenkov cones from cosmic neutrinos"),

    "medicine": () => wrap(`
      <rect x="28" y="88" width="276" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--border-strong)" stroke-width="1.2"/>
      <text x="166" y="107" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "神经元细胞膜（绝缘边界）" : "Neuron Cell Membrane"}</text>
      <rect x="142" y="72" width="48" height="62" rx="10" fill="var(--bg-solid)" stroke="var(--accent)" stroke-width="2"/>
      <line x1="166" y1="22" x2="166" y2="68" stroke="#38bdf8" stroke-width="3"/>
      <polygon points="166,70 160,59 172,59" fill="#38bdf8" stroke="none"/>
      <text x="166" y="18" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="11" font-weight="600">${zh ? "470 nm 毫秒蓝光" : "470 nm Blue Flash"}</text>
      <text x="166" y="107" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="10.5" font-weight="700">ChR2</text>
      <line x1="166" y1="138" x2="166" y2="178" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 3"/>
      <text x="166" y="192" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="10.5" font-weight="600">${zh ? "Na⁺ / Ca²⁺ 阳离子涌入" : "Cations Flow In (1 ms)"}</text>
      <path d="M350 144 L405 144 L420 56 L438 156 L454 144 L515 144 L530 56 L548 156 L566 144 L612 144" stroke="var(--accent)" stroke-width="2.4"/>
      <text x="480" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="600">${zh ? "毫秒级精准动作电位（邻居细胞 0 误伤）" : "Millisecond Action Potentials (Zero Neighbor Spill)"}</text>
      <line x1="350" y1="176" x2="612" y2="176" stroke="var(--ink-dim)" stroke-width="1.2" stroke-dasharray="4 4"/>
      <text x="480" y="192" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="10">${zh ? "未装开关的邻居神经元保持静默" : "Untargeted Neighbor Neurons Stay Silent"}</text>
    `, "图解：源自池塘绿藻的 ChR2 蛋白遇 470nm 蓝光瞬间打开离子通道，实现单类神经元毫秒级精准开关", "Diagram: Algal ChR2 opens its ion pore under 470 nm blue light to trigger millisecond spikes only in targeted neurons"),

    "chemistry": () => wrap(`
      <rect x="26" y="38" width="166" height="130" rx="10" fill="var(--accent-soft)" stroke="var(--border-card)"/>
      <text x="109" y="60" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11" font-weight="600">${zh ? "1. 卡根非线性锁定" : "1. Kagan Lock-Out"}</text>
      <circle cx="74" cy="108" r="18" stroke="var(--accent)" stroke-width="1.8"/><text x="74" y="112" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11" font-weight="700">L</text>
      <circle cx="114" cy="108" r="18" stroke="#e06666" stroke-width="1.8" stroke-dasharray="3 3"/><text x="114" y="112" text-anchor="middle" fill="#e06666" stroke="none" font-size="11" font-weight="700">R</text>
      <text x="109" y="148" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "L+R 异手抱团失活" : "Mixed L+R Pairs Lock Out"}</text>
      <path d="M204 102 L248 102" stroke="var(--accent)" stroke-width="2"/><polygon points="252,102 242,96 242,108" fill="var(--accent)" stroke="none"/>
      <rect x="260" y="38" width="160" height="130" rx="10" fill="var(--accent-soft)" stroke="var(--border-strong)"/>
      <text x="340" y="60" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11" font-weight="600">${zh ? "2. 硖合宪三自催化" : "2. Soai Autocatalysis"}</text>
      <circle cx="340" cy="106" r="28" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="340" y="110" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12" font-weight="700">L → L⁺</text>
      <text x="340" y="150" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "产物自己当催化剂复制" : "Product Catalyzes Itself"}</text>
      <path d="M432 102 L468 102" stroke="var(--accent)" stroke-width="2"/><polygon points="472,102 462,96 462,108" fill="var(--accent)" stroke="none"/>
      <path d="M484 162 C522 160 546 132 562 84 C572 52 590 46 614 44" stroke="var(--accent)" stroke-width="2.8"/>
      <text x="548" y="34" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11" font-weight="700">0.1% → 99.5%</text>
      <text x="548" y="182" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "级联雪崩至单一手性" : "Exponential Homochirality"}</text>
    `, "图解：异手配对失活（卡根）叠加上产物自我催化复制（硖合宪三），让 0.1% 初始倾斜滚雪球至 99.5%", "Diagram: Mismatched pair lock-out (Kagan) plus self-catalyzing replication (Soai) turns a 0.1% tilt into 99.5% purity"),

    "literature": () => wrap(`
      <rect x="28" y="28" width="174" height="148" rx="8" fill="var(--surface)" stroke="var(--border-hair)"/>
      <text x="115" y="52" text-anchor="middle" fill="#e06666" stroke="none" font-size="11" font-weight="600">${zh ? "AI 丝滑填满" : "Smooth AI Fill"}</text>
      <line x1="46" y1="78" x2="182" y2="78" stroke="var(--ink-dim)" stroke-width="4"/>
      <line x1="46" y1="100" x2="182" y2="100" stroke="var(--ink-dim)" stroke-width="4"/>
      <line x1="46" y1="122" x2="168" y2="122" stroke="var(--ink-dim)" stroke-width="4"/>
      <text x="115" y="156" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="10">${zh ? "抹平时间裂痕，变成模板文" : "Erases time into generic prose"}</text>

      <rect x="232" y="28" width="174" height="148" rx="8" fill="var(--surface)" stroke="var(--border-hair)"/>
      <text x="319" y="52" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11" font-weight="600">${zh ? "纯字词考证" : "Dry Footnotes"}</text>
      <line x1="250" y1="78" x2="360" y2="78" stroke="var(--ink-dim)" stroke-width="1.5" stroke-dasharray="3 3"/>
      <line x1="250" y1="100" x2="380" y2="100" stroke="var(--ink-dim)" stroke-width="1.5" stroke-dasharray="3 3"/>
      <line x1="250" y1="122" x2="340" y2="122" stroke="var(--ink-dim)" stroke-width="1.5" stroke-dasharray="3 3"/>
      <text x="319" y="156" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="10">${zh ? "准确却锁在玻璃柜里" : "Accurate, yet lacks pulse"}</text>

      <rect x="436" y="28" width="176" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="524" y="52" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11" font-weight="700">${zh ? "安妮·卡森：[   ] 留白" : "Anne Carson: [   ]"}</text>
      <text x="456" y="84" fill="var(--accent)" stroke="none" font-size="13" font-family="monospace">[    ]</text>
      <line x1="510" y1="80" x2="592" y2="80" stroke="var(--ink)" stroke-width="2.2"/>
      <line x1="456" y1="106" x2="528" y2="106" stroke="var(--ink)" stroke-width="2.2"/>
      <text x="536" y="110" fill="var(--accent)" stroke="none" font-size="13" font-family="monospace">[   ]</text>
      <text x="524" y="156" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="10" font-weight="600">${zh ? "沉默本身成为邀请想象的门" : "Silence becomes a living doorway"}</text>
    `, "图解：在 AI 急于填满一切空白的时代，诚实保留方括号留白与跨文体对话创造出新的文学力量", "Diagram: Honest brackets [   ] turn torn historical gaps into spaces for reader imagination"),

    "peace": () => wrap(`
      <rect x="28" y="48" width="150" height="110" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="103" y="86" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12" font-weight="700">${zh ? "1. 保护证人" : "1. Protect"}</text>
      <text x="103" y="112" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "隐秘身份 · 安全出庭" : "Safe Testimony"}</text>
      <path d="M186 102 L226 102" stroke="var(--accent)" stroke-width="2"/><polygon points="230,102 220,96 220,108" fill="var(--accent)" stroke="none"/>
      <rect x="238" y="48" width="164" height="110" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="320" y="86" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12" font-weight="700">${zh ? "2. 交叉铁证链" : "2. Airtight Proof"}</text>
      <text x="320" y="112" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "排除传闻 · 经得起上诉" : "Primary Records Only"}</text>
      <path d="M410 102 L450 102" stroke="var(--accent)" stroke-width="2"/><polygon points="454,102 444,96 444,108" fill="var(--accent)" stroke="none"/>
      <rect x="462" y="48" width="150" height="110" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="537" y="86" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12" font-weight="700">${zh ? "3. 全球法理判例" : "3. Global Law"}</text>
      <text x="537" y="112" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "补齐历史盲区 · 长期约束" : "Enduring Precedent"}</text>
    `, "图解：从证人安全保护、严格交叉取证到经得起上诉检验的国际法里程碑判例", "Diagram: Durable international justice links witness protection, verified primary proof, and appeal-proof legal precedent"),

    "economics": () => wrap(`
      <rect x="28" y="62" width="162" height="82" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="109" y="96" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="700">${zh ? "央行透明稳健规则" : "Clear Credible Rule"}</text>
      <text x="109" y="118" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "公开承诺 · 说到做到" : "Transparent Guidance"}</text>
      <path d="M198 103 L244 103" stroke="var(--accent)" stroke-width="2"/><polygon points="248,103 238,97 238,109" fill="var(--accent)" stroke="none"/>
      <rect x="256" y="62" width="164" height="82" rx="10" fill="var(--accent-soft)" stroke="var(--border-strong)"/>
      <text x="338" y="96" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="700">${zh ? "家庭前瞻预期锚定" : "Household Expectations"}</text>
      <text x="338" y="118" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "相信明年不乱涨 · 理性消费" : "No Panic Stockpiling"}</text>
      <path d="M428 103 L474 103" stroke="var(--accent)" stroke-width="2"/><polygon points="478,103 468,97 468,109" fill="var(--accent)" stroke="none"/>
      <path d="M488 64 Q514 142 544 96 T614 104" stroke="var(--accent)" stroke-width="2.6"/>
      <line x1="488" y1="104" x2="614" y2="104" stroke="var(--ink-dim)" stroke-dasharray="4 3"/>
      <text x="550" y="164" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="10.5" font-weight="600">${zh ? "物价丝滑回归 2% 目标" : "Inflation Glides to 2%"}</text>
    `, "图解：霍尔与伍德福德把「前瞻性的普通家庭」放回宏观模型，证明可信规则沟通本身就是稳定器", "Diagram: Forward-looking households calm panic spending when central banks commit to clear, credible policy rules"),

    // ================= 12 FLAGSHIP DEEP-READ PRINCIPLE PLATES =================
    "physics-2023": () => wrap(`
      <path d="M36 62 Q66 28 96 62 T156 62 T216 62" stroke="var(--ink-dim)" stroke-width="1.4"/>
      <path d="M36 102 Q51 74 66 102 T96 102 T126 102 T156 102 T186 102 T216 102" stroke="var(--accent-2)" stroke-width="1.4"/>
      <path d="M36 142 Q46 118 56 142 T76 142 T96 142 T116 142 T136 142 T156 142 T176 142 T196 142 T216 142" stroke="var(--accent)" stroke-width="1.4"/>
      <text x="126" y="178" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "不同频率的高次谐波叠合" : "Stacked Laser Overtones"}</text>
      <path d="M236 102 L292 102" stroke="var(--accent)" stroke-width="2"/><polygon points="296,102 286,96 286,108" fill="var(--accent)" stroke="none"/>
      <path d="M316 128 L420 128 L434 34 L448 128 L596 128" stroke="var(--accent)" stroke-width="2.8"/>
      <text x="456" y="162" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12" font-weight="700">${zh ? "单束阿秒闪光（10⁻¹⁸ 秒）" : "Single Attosecond Flash (10⁻¹⁸ s)"}</text>
      <text x="456" y="182" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "快到足以定格绕核跳跃的电子" : "Fast enough to freeze-frame moving electrons"}</text>
    `, "图解：把红外激光射入稀有气体激发的多重倍频光波精准对齐叠加，压缩出阿秒级极短光脉冲", "Diagram: Stacking phase-aligned optical overtones compresses laser light into a sharp attosecond snapshot"),

    "physics-2017": () => wrap(`
      <circle cx="95" cy="96" r="22" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <circle cx="132" cy="108" r="14" fill="var(--accent-soft)" stroke="var(--accent-2)" stroke-width="1.8"/>
      <circle cx="114" cy="102" r="46" stroke="var(--accent)" stroke-opacity="0.45" stroke-dasharray="4 4"/>
      <circle cx="114" cy="102" r="68" stroke="var(--accent)" stroke-opacity="0.24" stroke-dasharray="4 4"/>
      <text x="114" y="184" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "13 亿光年外双黑洞合并" : "Merging Black Holes (1.3B ly)"}</text>
      <line x1="296" y1="154" x2="296" y2="38" stroke="var(--accent)" stroke-width="2.4"/>
      <line x1="296" y1="154" x2="438" y2="154" stroke="var(--accent)" stroke-width="2.4"/>
      <rect x="282" y="28" width="28" height="10" fill="var(--ink)"/><rect x="438" y="140" width="10" height="28" fill="var(--ink)"/>
      <text x="366" y="176" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">LIGO · 4 km × 4 km</text>
      <path d="M476 112 Q492 88 504 112 T530 112 Q540 72 550 112 T572 112 Q579 52 586 112 T606 112" stroke="var(--accent)" stroke-width="2.4"/>
      <text x="542" y="160" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="10.5" font-weight="600">${zh ? "引力波啁啾信号" : "GW150914 Chirp"}</text>
    `, "图解：LIGO 4 公里 L 型激光干涉仪以小于质子千分之一的精度测出空间涟漪拉伸", "Diagram: LIGO's 4-km L-shaped laser arms detect sub-proton space stretching from distant black-hole mergers"),

    "chemistry-2024": () => wrap(`
      <path d="M36 106 Q72 78 108 106 T180 106" stroke="var(--ink-soft)" stroke-width="2.6"/>
      <circle cx="48" cy="96" r="5" fill="var(--accent)"/><circle cx="96" cy="98" r="5" fill="#e06666"/><circle cx="144" cy="112" r="5" fill="#4ade80"/><circle cx="176" cy="106" r="5" fill="#facc15"/>
      <text x="108" y="148" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "1D 氨基酸序列长链" : "1D Amino-Acid Chain"}</text>
      <path d="M210 104 L268 104" stroke="var(--accent)" stroke-width="2"/><polygon points="272,104 262,98 262,110" fill="var(--accent)" stroke="none"/>
      <text x="240" y="90" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="10" font-weight="700">AlphaFold2</text>
      <path d="M312 132 C312 52 380 44 396 98 C412 152 462 146 472 76 C482 44 532 58 532 118 C532 152 576 146 594 84" stroke="var(--accent)" stroke-width="3.2"/>
      <circle cx="396" cy="98" r="34" stroke="var(--accent-2)" stroke-opacity="0.35" stroke-dasharray="4 4"/>
      <text x="454" y="176" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11" font-weight="600">${zh ? "原子级 3D 折叠结构预测 & 从零设计新蛋白" : "Atomic 3D Fold Prediction & De Novo Protein Design"}</text>
    `, "图解：AI 从进化同源序列读懂三维几何约束，同时科学家能反向从零设计自然界从未存在的蛋白机器", "Diagram: Predicting 3D folds from amino-acid chains (AlphaFold2) and designing brand-new proteins from scratch"),

    "chemistry-2020": () => wrap(`
      <path d="M36 86 Q116 58 196 86 T356 86 T516 86 T604 86" stroke="var(--ink-soft)" stroke-width="2.2"/>
      <path d="M36 120 Q116 148 196 120 T356 120 T516 120 T604 120" stroke="var(--ink-soft)" stroke-width="2.2"/>
      <rect x="242" y="50" width="154" height="108" rx="18" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <line x1="274" y1="104" x2="364" y2="104" stroke="#4ade80" stroke-width="3"/>
      <text x="319" y="74" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11.5" font-weight="700">Cas9 + Guide RNA</text>
      <line x1="319" y1="84" x2="319" y2="146" stroke="#e06666" stroke-width="2.2" stroke-dasharray="4 3"/>
      <text x="319" y="182" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "只需改写 20 个字母的导航 RNA，即可在数十亿 DNA 碱基中精准定位切口" : "Rewrite 20 letters of guide RNA to direct Cas9 scissors to an exact DNA site"}</text>
    `, "图解：源自细菌抗病毒防御的 CRISPR-Cas9，用可编程向导 RNA 精准定位并剪开指定 DNA 序列", "Diagram: Bacterial CRISPR-Cas9 uses a programmable 20-letter RNA guide to locate and cleave exact DNA targets"),

    "medicine-2023": () => wrap(`
      <rect x="34" y="42" width="240" height="118" rx="10" fill="var(--surface)" stroke="#e06666" stroke-dasharray="4 3"/>
      <text x="154" y="70" text-anchor="middle" fill="#e06666" stroke="none" font-size="11.5" font-weight="600">${zh ? "普通体外合成 mRNA" : "Unmodified Lab mRNA"}</text>
      <text x="154" y="108" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "触发免疫警报 → 剧烈发炎被销毁" : "Triggers Immune Alarm → Destroyed"}</text>
      <path d="M286 102 L344 102" stroke="var(--accent)" stroke-width="2"/><polygon points="348,102 338,96 338,108" fill="var(--accent)" stroke="none"/>
      <rect x="358" y="42" width="248" height="118" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="482" y="70" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11.5" font-weight="700">${zh ? "替换 1 个核苷碱基（假尿苷）" : "1 Modified Nucleoside (Ψ)"}</text>
      <text x="482" y="108" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "安稳通过警卫 → 顺利翻译出抗原蛋白" : "Passes Quietly → Builds Protective Protein"}</text>
    `, "图解：卡里科与韦斯曼用假尿苷修饰 mRNA，消除过度炎症反应，为现代 mRNA 疫苗铺平道路", "Diagram: Swapping one chemical base (pseudouridine) lets synthetic mRNA slip past immune alarms safely"),

    "medicine-2018": () => wrap(`
      <circle cx="164" cy="102" r="48" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="164" y="106" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12" font-weight="700">${zh ? "免疫 T 细胞" : "Immune T Cell"}</text>
      <rect x="228" y="88" width="94" height="28" rx="6" fill="var(--bg-solid)" stroke="#e06666" stroke-width="1.8"/>
      <text x="275" y="106" text-anchor="middle" fill="#e06666" stroke="none" font-size="10.5" font-weight="700">PD-1 / CTLA-4</text>
      <line x1="275" y1="36" x2="275" y2="82" stroke="var(--accent)" stroke-width="2.4"/>
      <text x="275" y="28" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11" font-weight="700">${zh ? "抗体松开「安全刹车」" : "Antibody Blocks the Brake"}</text>
      <path d="M336 102 L426 102" stroke="var(--accent)" stroke-width="2.6"/><polygon points="432,102 420,95 420,109" fill="var(--accent)" stroke="none"/>
      <circle cx="504" cy="102" r="44" fill="var(--surface)" stroke="var(--ink-dim)" stroke-dasharray="5 4"/>
      <text x="504" y="106" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11.5">${zh ? "癌细胞被重新识别" : "Tumor Targeted"}</text>
    `, "图解：免疫检查点疗法不是直接毒杀肿瘤，而是挡住癌细胞劫持的 T 细胞安全刹车，唤醒自身免疫反击", "Diagram: Checkpoint blockade stops tumors from pressing T-cell brakes, unleashing the body's own defense"),

    // ================= 6 VERIFIED 2025 NOBEL PRINCIPLE PLATES =================
    "physics-2025": () => wrap(`
      <rect x="24" y="54" width="66" height="84" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <rect x="92" y="50" width="16" height="92" rx="3" fill="#e6b462" fill-opacity="0.35" stroke="#e6b462" stroke-width="1.6"/>
      <rect x="110" y="54" width="66" height="84" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="57" y="100" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11" font-weight="700">S</text>
      <text x="100" y="100" text-anchor="middle" fill="#e6b462" stroke="none" font-size="10.5" font-weight="700">I</text>
      <text x="143" y="100" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11" font-weight="700">S</text>
      <text x="100" y="164" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "约瑟夫森超导三明治结 (0.02 K)" : "Josephson Sandwich (0.02 K)"}</text>
      <path d="M188 96 L220 96" stroke="var(--accent)" stroke-width="2"/><polygon points="224,96 214,90 214,102" fill="var(--accent)" stroke="none"/>
      <path d="M236 62 C258 144 294 148 320 94 C344 50 374 52 396 108 C416 156 446 168 476 172" stroke="var(--accent)" stroke-width="2.4"/>
      <line x1="258" y1="126" x2="306" y2="126" stroke="#4ae8c6" stroke-width="1.8"/>
      <line x1="258" y1="104" x2="310" y2="104" stroke="#e6b462" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="234" y="129" text-anchor="end" fill="#4ae8c6" stroke="none" font-size="10" font-weight="700">E₀</text>
      <text x="234" y="107" text-anchor="end" fill="#e6b462" stroke="none" font-size="10" font-weight="700">E₁</text>
      <line x1="308" y1="104" x2="404" y2="104" stroke="#4ae8c6" stroke-width="2.2" stroke-dasharray="5 3"/>
      <polygon points="408,104 398,98 398,110" fill="#4ae8c6" stroke="none"/>
      <text x="358" y="42" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="10.5" font-weight="700">${zh ? "微波共振 E₀→E₁ · 宏观量子穿墙" : "Microwave E₀→E₁ · Macroscopic Tunnelling"}</text>
      <rect x="492" y="54" width="126" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="555" y="88" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="14" font-weight="700">+2.4 mV</text>
      <text x="555" y="114" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "电压跳变 · 超导量子比特" : "Voltage Jump · Qubit"}</text>
    `, "图解：1984–85 年克拉克、德沃雷与马蒂尼斯在 0.02 K 超导电路中证明亿万库珀对可像单颗人造原子般吸收分立微波能量并宏观穿墙", "Diagram: Clarke, Devoret & Martinis proved a cooled superconducting Josephson circuit absorbs quantized microwave steps and tunnels straight through a potential wall"),

    "chemistry-2025": () => wrap(`
      <circle cx="90" cy="64" r="10" fill="#e6b462" stroke="var(--ink)"/><circle cx="190" cy="64" r="10" fill="#e6b462" stroke="var(--ink)"/>
      <circle cx="90" cy="144" r="10" fill="#e6b462" stroke="var(--ink)"/><circle cx="190" cy="144" r="10" fill="#e6b462" stroke="var(--ink)"/>
      <line x1="100" y1="64" x2="180" y2="64" stroke="var(--accent)" stroke-width="3"/><line x1="100" y1="144" x2="180" y2="144" stroke="var(--accent)" stroke-width="3"/>
      <line x1="90" y1="74" x2="90" y2="134" stroke="var(--accent)" stroke-width="3"/><line x1="190" y1="74" x2="190" y2="134" stroke="var(--accent)" stroke-width="3"/>
      <circle cx="140" cy="104" r="24" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="2"/>
      <text x="140" y="108" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="9.5" font-weight="700">CO₂/H₂O</text>
      <text x="140" y="182" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "金属节点 + 有机钢梁 = 定制孔径" : "Metal Cornerstones + Organic Struts"}</text>
      <path d="M222 104 L276 104" stroke="var(--accent)" stroke-width="2"/><polygon points="280,104 270,98 270,110" fill="var(--accent)" stroke="none"/>
      <rect x="294" y="42" width="318" height="122" rx="10" fill="var(--accent-soft)" stroke="var(--border-strong)"/>
      <text x="453" y="74" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12" font-weight="700">${zh ? "1 克 MOF 内部表面积 ≈ 一座足球场" : "1 Gram of MOF ≈ A Full Football Pitch Inside"}</text>
      <text x="453" y="104" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "· 沙漠夜间空气取水   · 工厂烟囱精准捕碳" : "• Desert air water harvest  • Selective CO₂ capture"}</text>
      <text x="453" y="132" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "· 清洁氢能安全低压储存   · 滤除水体永久污染物" : "• Safe H₂ gas storage       • Filtering PFAS pollutants"}</text>
    `, "图解：北川进、罗布森与亚吉开创金属有机框架（MOF），像拼装原子脚手架一样定制分子旅馆，精准捕捉水蒸气或二氧化碳", "Diagram: Kitagawa, Robson & Yaghi built Metal-Organic Frameworks with atomic-precision pores to capture water, CO₂, or clean hydrogen"),

    "medicine-2025": () => wrap(`
      <rect x="28" y="64" width="136" height="76" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="96" y="96" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12" font-weight="700">FOXP3 ${zh ? "基因" : "Gene"}</text>
      <text x="96" y="118" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "维和总开关 ON" : "Master Switch ON"}</text>
      <path d="M172 102 L214 102" stroke="var(--accent)" stroke-width="2"/><polygon points="218,102 208,96 208,108" fill="var(--accent)" stroke="none"/>
      <circle cx="282" cy="102" r="46" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="2.2"/>
      <text x="282" y="98" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">Treg</text>
      <text x="282" y="116" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "调节性 T 细胞" : "Peacekeeper Cell"}</text>
      <path d="M338 82 L414 58" stroke="#4ae8c6" stroke-width="2"/>
      <rect x="422" y="32" width="192" height="54" rx="8" fill="var(--surface)" stroke="#4ae8c6"/>
      <text x="518" y="56" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "护住健康自身细胞" : "Shields Healthy Self-Cells"}</text>
      <text x="518" y="74" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "叫停自身免疫误伤" : "Prevents Autoimmune Attack"}</text>
      <path d="M338 122 L414 146" stroke="#e6b462" stroke-width="2"/>
      <rect x="422" y="116" width="192" height="54" rx="8" fill="var(--surface)" stroke="#e6b462"/>
      <text x="518" y="140" text-anchor="middle" fill="#e6b462" stroke="none" font-size="11" font-weight="700">${zh ? "放行杀手 T 细胞灭菌" : "Lets Killer T Cells Clear Germs"}</text>
      <text x="518" y="158" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "保持 10–18% 黄金免疫平衡" : "Maintains Healthy Balance"}</text>
    `, "图解：坂口志文发现调节性 T 细胞（Treg），布伦科与拉姆斯代尔锁定 FOXP3 主控基因，共同揭示人体「外周免疫耐受」的精准刹车系统", "Diagram: FOXP3 governs peacekeeping regulatory T cells (Tregs), balancing healthy self-protection with active germ defense"),

    "literature-2025": () => wrap(`
      <path d="M36 102 C82 42 138 162 192 102 C246 42 302 162 356 102 C410 42 466 162 520 102 C554 64 586 84 606 102" stroke="var(--accent)" stroke-width="3"/>
      <circle cx="192" cy="102" r="5" fill="var(--accent)"/><circle cx="356" cy="102" r="5" fill="var(--accent)"/><circle cx="520" cy="102" r="5" fill="var(--accent)"/>
      <text x="320" y="42" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12" font-weight="700">${zh ? "绵长不绝的单句呼吸流 · 抵抗碎片化噪音" : "Unbroken Single-Sentence Flow · Resisting Fragmented Noise"}</text>
      <text x="320" y="176" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11" font-weight="600">${zh ? "在动荡与荒凉的凝视中，重新确认艺术安顿人心的力量" : "Amid apocalyptic unease, visionary syntax reaffirms the enduring power of art"}</text>
    `, "图解：克拉斯诺霍尔卡伊以连绵如音乐旋涡的长句与冷静凝视，在不安时代守住人类艺术的尊严与清醒", "Diagram: Krasznahorkai's hypnotic, unbroken prose rhythm confronts turbulence while reaffirming the dignity of art"),

    "peace-2025": () => wrap(`
      <rect x="28" y="48" width="154" height="106" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="105" y="88" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11.5" font-weight="700">${zh ? "1. 逐站原始票单" : "1. Station Tallies"}</text>
      <text x="105" y="112" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "基层纸质副本留证" : "Primary Paper Proof"}</text>
      <path d="M190 101 L230 101" stroke="var(--accent)" stroke-width="2"/><polygon points="234,101 224,95 224,107" fill="var(--accent)" stroke="none"/>
      <rect x="242" y="48" width="156" height="106" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="320" y="88" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11.5" font-weight="700">${zh ? "2. 公民公开核验" : "2. Citizen Audit"}</text>
      <text x="320" y="112" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "人人可独立复算" : "Open Verification"}</text>
      <path d="M406 101 L446 101" stroke="var(--accent)" stroke-width="2"/><polygon points="450,101 440,95 440,107" fill="var(--accent)" stroke="none"/>
      <rect x="458" y="48" width="154" height="106" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="2"/>
      <text x="535" y="88" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">${zh ? "3. 非暴力和平过渡" : "3. Peaceful Path"}</text>
      <text x="535" y="112" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "用公开证据替代冲突" : "Evidence Over Violence"}</text>
    `, "图解：通过基层公民观察、逐站可核验票单与跨群体非暴力公约，把社会分歧拉回透明和平的轨道", "Diagram: Station-by-station verifiable tallies and trained citizen observers anchor peaceful democratic transition"),

    "economics-2025": () => wrap(`
      <rect x="24" y="44" width="184" height="114" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="116" y="76" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11" font-weight="700">${zh ? "莫基尔：科学 × 工匠互喂" : "Mokyr: Science × Craft"}</text>
      <text x="116" y="104" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "「懂原理」与「会造物」双向反馈" : "Knowing 'Why' Feeds 'How'"}</text>
      <text x="116" y="130" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="9.5">${zh ? "开放社会鼓励持续试错" : "Open Culture of Inquiry"}</text>
      <path d="M218 101 L250 101" stroke="var(--accent)" stroke-width="2"/><polygon points="254,101 244,95 244,107" fill="var(--accent)" stroke="none"/>
      <rect x="260" y="44" width="174" height="114" rx="10" fill="var(--accent-soft)" stroke="#e6b462"/>
      <text x="347" y="76" text-anchor="middle" fill="#e6b462" stroke="none" font-size="11" font-weight="700">${zh ? "阿吉翁-豪伊特：创造性破坏" : "Aghion-Howitt Engine"}</text>
      <text x="347" y="104" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "新技术接棒旧技术" : "Better Ideas Replace Old"}</text>
      <text x="347" y="130" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="9.5">${zh ? "保护专利但防止垄断锁死" : "Reward R&D, Keep Entry Open"}</text>
      <path d="M444 101 L472 101" stroke="var(--accent)" stroke-width="2"/><polygon points="476,101 466,95 466,107" fill="var(--accent)" stroke="none"/>
      <path d="M484 156 L532 152 Q564 146 582 106 T614 42" stroke="#4ae8c6" stroke-width="3"/>
      <text x="548" y="178" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="10.5" font-weight="700">${zh ? "打破两千年停滞" : "Sustained Growth"}</text>
    `, "图解：莫基尔解释了科学与工艺互喂如何点燃近代增长，阿吉翁与豪伊特建模了良性竞争下的「创造性破坏」引擎", "Diagram: Mokyr's science-craft feedback loop plus Aghion & Howitt's creative destruction explain two centuries of sustained growth"),

    // ================= 6 NEW FLAGSHIP DEEP-READ PRINCIPLE PLATES (v4.0) =================
    "physics-2024": () => wrap(`
      <path d="M34 52 C88 52 104 154 162 154 C220 154 242 74 300 74 C358 74 378 158 438 158 C498 158 524 66 604 66" stroke="var(--accent)" stroke-width="2.6"/>
      <circle cx="108" cy="96" r="7" fill="#e6b462"/>
      <path d="M116 104 Q134 134 154 148" stroke="#e6b462" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="162" cy="146" r="8" fill="#4ae8c6"/>
      <text x="104" y="42" text-anchor="middle" fill="#e6b462" stroke="none" font-size="10.5" font-weight="600">${zh ? "模糊残缺输入" : "Noisy Input"}</text>
      <text x="162" y="182" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="10.5" font-weight="700">${zh ? "霍普菲尔德最低能量记忆谷" : "Hopfield Memory Valley"}</text>
      <circle cx="438" cy="150" r="8" fill="var(--accent)"/>
      <text x="438" y="182" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="10.5" font-weight="700">${zh ? "玻尔兹曼机概率特征学习" : "Boltzmann Pattern Learning"}</text>
    `, "图解：霍普菲尔德与辛顿借用统计物理中的自旋能量地形，让人工神经网络自动滚向最低能量谷并还原/学习数据规律", "Diagram: Hopfield & Hinton borrowed statistical physics energy landscapes so neural networks roll noisy inputs into stored memories and learn patterns"),

    "physics-2022": () => wrap(`
      <circle cx="320" cy="102" r="34" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="320" y="106" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="10" font-weight="700">${zh ? "纠缠光子源" : "Entangled"}</text>
      <line x1="282" y1="102" x2="112" y2="102" stroke="#4ae8c6" stroke-width="2.4" stroke-dasharray="6 4"/>
      <line x1="358" y1="102" x2="528" y2="102" stroke="#4ae8c6" stroke-width="2.4" stroke-dasharray="6 4"/>
      <rect x="34" y="64" width="76" height="76" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="72" y="98" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5" font-weight="700">${zh ? "探测器 A" : "Detector A"}</text>
      <text x="72" y="118" text-anchor="middle" fill="#e6b462" stroke="none" font-size="9">${zh ? "飞行中随机切角" : "Mid-Flight Switch"}</text>
      <rect x="530" y="64" width="76" height="76" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="568" y="98" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5" font-weight="700">${zh ? "探测器 B" : "Detector B"}</text>
      <text x="568" y="118" text-anchor="middle" fill="#e6b462" stroke="none" font-size="9">${zh ? "飞行中随机切角" : "Mid-Flight Switch"}</text>
      <text x="320" y="176" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "实测关联度 S ≈ 2.7 > 贝尔经典上限 2.0 → 击碎「隐藏小纸条」假说" : "Measured Correlation S ≈ 2.7 > Bell Limit 2.0 → Rules Out Hidden Variables"}</text>
    `, "图解：阿斯佩、克劳泽与塞林格在光子飞行途中毫秒切换偏振角，实测打破贝尔不等式上限，证实量子纠缠非定域关联", "Diagram: Switching detector angles while entangled photons are mid-flight violates Bell's classical limit (S > 2), proving quantum entanglement"),

    "physics-2020": () => wrap(`
      <ellipse cx="290" cy="102" rx="188" ry="64" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="5 4"/>
      <circle cx="176" cy="102" r="24" fill="#050811" stroke="#e6b462" stroke-width="2.6"/>
      <text x="176" y="144" text-anchor="middle" fill="#e6b462" stroke="none" font-size="10.5" font-weight="700">${zh ? "银心黑洞 Sgr A* (400万倍太阳质量)" : "Sagittarius A* (4M Solar Masses)"}</text>
      <circle cx="468" cy="84" r="7" fill="#4ae8c6"/>
      <text x="488" y="76" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "恒星 S2" : "Star S2"}</text>
      <text x="488" y="94" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "16年绕行一圈 · 7,650 km/s" : "16-yr orbit · 7,650 km/s"}</text>
      <text x="320" y="30" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11" font-weight="600">${zh ? "彭罗斯广义相对论奇点证明 + 根泽尔/盖兹 30 年红外观测" : "Penrose Relativity Proof + Genzel & Ghez 30-Year Infrared Tracking"}</text>
    `, "图解：黑洞本身不发光，但通过红外自适应光学追踪 30 年发现恒星 S2 绕着一团 400 万倍太阳质量的黑暗焦点高速甩尾", "Diagram: Though a black hole emits no light, 30 years of infrared tracking caught Star S2 whipping around a 4-million-solar-mass dark center"),

    "physics-2019": () => wrap(`
      <circle cx="164" cy="102" r="30" fill="#e6b462" fill-opacity="0.28" stroke="#e6b462" stroke-width="2"/>
      <circle cx="164" cy="102" r="44" stroke="#e6b462" stroke-opacity="0.45" stroke-dasharray="3 3"/>
      <circle cx="242" cy="76" r="8" fill="var(--accent)"/>
      <text x="164" y="168" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "行星引力拉扯恒星微小晃动" : "Orbiting Planet Tugs Star"}</text>
      <path d="M274 102 L320 102" stroke="var(--accent)" stroke-width="2"/><polygon points="324,102 314,96 314,108" fill="var(--accent)" stroke="none"/>
      <path d="M346 102 Q364 62 382 102 T418 102" stroke="#38bdf8" stroke-width="2.6"/>
      <path d="M418 102 Q454 142 490 102 T562 102" stroke="#f87171" stroke-width="2.6"/>
      <text x="384" y="54" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="10" font-weight="700">${zh ? "朝我们靠近 · 蓝移" : "Toward Us · Blueshift"}</text>
      <text x="492" y="156" text-anchor="middle" fill="#f87171" stroke="none" font-size="10" font-weight="700">${zh ? "远离我们 · 红移" : "Away · Redshift"}</text>
      <text x="454" y="184" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "飞马座 51b：人类首次发现类太阳系外行星" : "51 Pegasi b: First Exoplanet Around a Sun-Like Star"}</text>
    `, "图解：系外行星太暗看不见，但马约尔与奎洛兹靠捕捉恒星光波的微弱周期性蓝移/红移晃动，首次发现飞马座 51b", "Diagram: Mayor & Queloz discovered exoplanet 51 Pegasi b by measuring the tiny rhythmic blue/red Doppler wobble of its host star"),

    "chemistry-2023": () => wrap(`
      <circle cx="110" cy="96" r="34" fill="#f87171" fill-opacity="0.24" stroke="#f87171" stroke-width="2.2"/>
      <text x="110" y="100" text-anchor="middle" fill="#f87171" stroke="none" font-size="11.5" font-weight="700">6 nm</text>
      <text x="110" y="154" text-anchor="middle" fill="#f87171" stroke="none" font-size="10.5" font-weight="600">${zh ? "大颗粒 · 红光" : "Larger · Red"}</text>
      <circle cx="316" cy="96" r="22" fill="#4ade80" fill-opacity="0.24" stroke="#4ade80" stroke-width="2.2"/>
      <text x="316" y="100" text-anchor="middle" fill="#4ade80" stroke="none" font-size="11" font-weight="700">4 nm</text>
      <text x="316" y="154" text-anchor="middle" fill="#4ade80" stroke="none" font-size="10.5" font-weight="600">${zh ? "中颗粒 · 绿光" : "Medium · Green"}</text>
      <circle cx="516" cy="96" r="12" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="516" y="128" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="11" font-weight="700">2 nm</text>
      <text x="516" y="154" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="10.5" font-weight="600">${zh ? "极小量子点 · 蓝光" : "Tiny Dot · Blue"}</text>
      <text x="320" y="34" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="600">${zh ? "完全相同的材料，只靠缩小纳米尺寸挤压电子波就能改写发光颜色" : "Same Crystal Material — Shrinking Nanoscale Size Squeezes Electron Waves to Shift Color"}</text>
    `, "图解：当纳米晶体缩到几纳米大时，电子波被「关进小房间」产生量子限域效应，仅凭颗粒尺寸就能调出红绿蓝纯色光", "Diagram: Shrinking a nanocrystal to a few nanometers squeezes electron waves via quantum confinement, shifting color from red to blue"),

    "chemistry-2022": () => wrap(`
      <circle cx="142" cy="102" r="54" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="142" y="106" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="700">${zh ? "活体细胞" : "Living Cell"}</text>
      <path d="M196 102 L252 102" stroke="#4ae8c6" stroke-width="3"/>
      <rect x="252" y="88" width="42" height="28" rx="6" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="2"/>
      <text x="273" y="106" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="10" font-weight="700">N₃</text>
      <text x="334" y="96" text-anchor="middle" fill="#e6b462" stroke="none" font-size="12" font-weight="700">${zh ? "咔哒!" : "CLICK!"}</text>
      <text x="334" y="114" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="9">${zh ? "零铜无毒" : "Zero Copper"}</text>
      <polygon points="376,102 396,86 420,92 420,112 396,118" fill="var(--bg-solid)" stroke="#e6b462" stroke-width="2"/>
      <path d="M420 102 L476 102" stroke="#e6b462" stroke-width="3"/>
      <circle cx="518" cy="102" r="34" fill="#4ade80" fill-opacity="0.22" stroke="#4ade80" stroke-width="2.2"/>
      <text x="518" y="106" text-anchor="middle" fill="#4ade80" stroke="none" font-size="11" font-weight="700">${zh ? "荧光探针" : "Glow Tag"}</text>
      <text x="320" y="182" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "生物正交点击化学：像带弹簧的分子安全带扣，在活细胞里精准对接且不打扰正常代谢" : "Bioorthogonal Click Chemistry: Spring-loaded molecular snap tags living cells silently with zero toxic metal"}</text>
    `, "图解：夏普莱斯、梅尔达尔开创高效「点击化学」，贝尔托齐用环张力实现无铜「生物正交点击」，让活细胞实时发光显影", "Diagram: Sharpless, Meldal & Bertozzi created copper-free bioorthogonal click reactions that snap fluorescent probes onto living cells")
  };

  // Clean general museum-plate fallback generator for remaining 6 Humanities / Economics Deep Reads
  const humanitiesPlate = (leftZh, leftEn, midZh, midEn, rightZh, rightEn, capZh, capEn) => wrap(`
    <rect x="28" y="48" width="160" height="106" rx="10" fill="var(--surface)" stroke="var(--border-card)"/>
    <text x="108" y="96" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="600">${zh ? leftZh : leftEn}</text>
    <path d="M198 101 L234 101" stroke="var(--accent)" stroke-width="2"/><polygon points="238,101 228,95 228,107" fill="var(--accent)" stroke="none"/>
    <rect x="246" y="48" width="160" height="106" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
    <text x="326" y="96" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11.5" font-weight="700">${zh ? midZh : midEn}</text>
    <path d="M416 101 L452 101" stroke="var(--accent)" stroke-width="2"/><polygon points="456,101 446,95 446,107" fill="var(--accent)" stroke="none"/>
    <rect x="464" y="48" width="148" height="106" rx="10" fill="var(--surface)" stroke="var(--border-strong)"/>
    <text x="538" y="96" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="600">${zh ? rightZh : rightEn}</text>
  `, capZh, capEn);

  const extra = {
    "literature-2024": () => humanitiesPlate("历史创伤与静默", "Historical Silence", "诗意微距凝视", "Poetic Close Witness", "直抵人心的共情记忆", "Shared Human Memory", "图解：韩江以克制而锋利的诗意叙事，将沉默的历史伤口转化为人类共同记忆", "Diagram: Han Kang pairs stark poetic restraint with close sensory witness to confront historical trauma"),
    "literature-2017": () => humanitiesPlate("礼貌体面的叙述者", "Polite Narrator", "微小改口与回避", "Subtle Self-Edits", "读者自主看穿遗憾", "Reader Sees Hidden Grief", "图解：石黑一雄的「不可靠叙述」让读者在字缝间自己发现主角不愿面对的真相", "Diagram: Ishiguro's unreliable narration lets readers uncover unspoken sorrow between polite lines"),
    "peace-2024": () => humanitiesPlate("冷冰冰的武器数字", "Abstract Weapon Counts", "七十年幸存者亲口见证", "70 Years of Testimony", "约束全人类的「核禁忌」", "Global 'Nuclear Taboo'", "图解：Nihon Hidankyo 证明即便没有军队，持续真实的人类证言也能筑起全球规范", "Diagram: Firsthand survivor witness builds a durable moral norm—the nuclear taboo—restraining power"),
    "peace-2021": () => humanitiesPlate("海量失真信息洪流", "Viral Disinformation", "独立记者交叉核查", "Independent Fact-Check", "社会公共信任底座", "Informed Public Trust", "图解：独立、可核查的新闻调查是现代社会辨别真伪与维系和平的基石", "Diagram: Independent, fact-checked reporting protects civic trust against viral manipulation"),
    "economics-2023": () => humanitiesPlate("散落两百年的旧档案", "200 Years of Archives", "重构女性就业 U 型曲线", "U-Shaped History Curve", "揭示制度与时间结构成因", "Structural Policy Insight", "图解：戈尔丁从百年人口普查档案中发现女性劳动参与并非直线上升，而是受经济结构塑造的 U 型曲线", "Diagram: Claudia Goldin uncovered a 200-year U-shaped curve showing how economic structure shapes women's work"),
    "economics-2019": () => humanitiesPlate("大而空的减贫口号", "Broad Slogans", "随机对照田野实验 (RCT)", "Randomized Field Trial", "用真实证据验证最有效办法", "Evidence-Backed Impact", "图解：把临床医学的「随机对照实验」搬进乡村教室与诊所，用真数据检验哪项公益真正有效", "Diagram: Field RCTs compare real treatment and control groups so aid focuses on what demonstrably works")
  };

  if (plates[key]) return plates[key]();
  if (extra[key]) return extra[key]();
  return "";
}
