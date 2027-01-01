/* ============================================================================
   NOBEL QUEST v7.0 — 60 CLEAR, KID-FRIENDLY SCIENTIFIC PRINCIPLE PLATES
   - Upgraded 680x268 canvas with larger, clean typography & Step 1->2->3 logic
   - All 10 Physics diagrams (2017–2026) + flagship Chemistry & Medicine plates
     redrawn as vivid visual storyboards a 12-year-old understands at a glance
   - Plain everyday Chinese + simple Grade 6–7 English (keeping real science terms)
   ============================================================================ */

function getPrincipleDiagramSvg(key, lang) {
  const zh = lang === "zh";

  const wrap = (inner, capZh, capEn, h = 268) => `
    <div class="diagram-frame">
      <svg viewBox="0 0 680 ${h}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="color:var(--ink);">
        <rect x="0.5" y="0.5" width="679" height="${h - 1}" rx="12" fill="var(--bg-solid)" fill-opacity="0.62" stroke="var(--border-hair)"/>
        ${inner}
      </svg>
      <div class="diagram-caption">${zh ? capZh : capEn}</div>
    </div>
  `;

  // Helper badge for numbered steps (1, 2, 3)
  const stepPill = (x, y, num, label, color = "var(--accent)") => `
    <circle cx="${x}" cy="${y}" r="10" fill="${color}" fill-opacity="0.2" stroke="${color}" stroke-width="1.5"/>
    <text x="${x}" y="${y + 4}" text-anchor="middle" fill="${color}" stroke="none" font-size="11" font-weight="700">${num}</text>
    <text x="${x + 16}" y="${y + 4}" text-anchor="start" fill="${color}" stroke="none" font-size="11.5" font-weight="700">${label}</text>
  `;

  const plates = {
    // =========================================================================
    // ALL 10 PHYSICS PRINCIPLE PLATES (2017–2026) — VISUAL STORYBOARD EDITION
    // =========================================================================

    "physics": () => wrap(`
      <!-- Step 1 & 2: Earth as a giant rock shield -->
      ${stepPill(28, 28, "1", zh ? "地球岩石挡掉干扰" : "Earth blocks sky noise", "#f87171")}
      ${stepPill(242, 28, "2", zh ? "中微子笔直穿地球" : "Neutrino flies right through", "#38bdf8")}
      ${stepPill(458, 28, "3", zh ? "南极冰下亮出蓝光锥" : "Blue light cone in deep ice", "#4ae8c6")}

      <!-- Earth sphere -->
      <circle cx="152" cy="146" r="76" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <circle cx="152" cy="146" r="64" stroke="var(--border-card)" stroke-dasharray="4 4"/>
      <circle cx="152" cy="146" r="24" fill="#f0b956" fill-opacity="0.16" stroke="#f0b956" stroke-opacity="0.5"/>
      <text x="152" y="143" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5" font-weight="700">${zh ? "整颗地球" : "Earth"}</text>
      <text x="152" y="160" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="10.5">12,742 km</text>

      <!-- Cosmic ray / sky muons blocked at surface -->
      <path d="M22 86 L82 108" stroke="#f87171" stroke-width="2.4" stroke-dasharray="5 3"/>
      <path d="M22 110 L76 122" stroke="#f87171" stroke-width="2.4" stroke-dasharray="5 3"/>
      <text x="86" y="114" fill="#f87171" stroke="none" font-size="15" font-weight="700">✕</text>
      <text x="18" y="72" fill="#f87171" stroke="none" font-size="11" font-weight="700">${zh ? "普通宇宙杂讯" : "Sky muons"}</text>
      <text x="18" y="138" fill="#f87171" stroke="none" font-size="10">${zh ? "撞岩石就停" : "Stopped by rock"}</text>

      <!-- Neutrino piercing straight through Earth -->
      <line x1="22" y1="208" x2="394" y2="148" stroke="#38bdf8" stroke-width="2.8"/>
      <polygon points="398,147 385,143 387,155" fill="#38bdf8" stroke="none"/>
      <text x="20" y="232" fill="#38bdf8" stroke="none" font-size="11.5" font-weight="700">${zh ? "中微子：几乎不撞任何原子" : "Neutrino: passes straight through"}</text>

      <!-- Deep Antarctic IceCube cutaway -->
      <rect x="404" y="54" width="256" height="178" rx="10" fill="#38bdf8" fill-opacity="0.08" stroke="var(--border-strong)" stroke-width="1.4"/>
      <line x1="404" y1="78" x2="660" y2="78" stroke="var(--ink-dim)" stroke-dasharray="4 3"/>
      <text x="532" y="71" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "南极冰面 · 冰下 1.5~2.5 公里" : "South Pole ice · 1.5–2.5 km deep"}</text>

      <!-- Cherenkov wake cone -->
      <path d="M432 146 L622 98 L622 194 Z" fill="#4ae8c6" fill-opacity="0.16" stroke="#4ae8c6" stroke-width="1.8"/>
      <line x1="432" y1="146" x2="636" y2="146" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="5 3"/>

      <!-- 3 stacked light-sensor strings -->
      <line x1="482" y1="86" x2="482" y2="206" stroke="var(--ink-dim)" stroke-width="1"/>
      <line x1="542" y1="86" x2="542" y2="206" stroke="var(--ink-dim)" stroke-width="1"/>
      <line x1="602" y1="86" x2="602" y2="206" stroke="var(--ink-dim)" stroke-width="1"/>

      <circle cx="482" cy="146" r="7.5" fill="#4ae8c6" stroke="#071122" stroke-width="1.2"/>
      <circle cx="542" cy="136" r="7.5" fill="#4ae8c6" stroke="#071122" stroke-width="1.2"/>
      <circle cx="602" cy="126" r="7.5" fill="#4ae8c6" stroke="#071122" stroke-width="1.2"/>

      <text x="482" y="168" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="10.5" font-weight="700">t₁</text>
      <text x="542" y="168" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="10.5" font-weight="700">t₂</text>
      <text x="602" y="168" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="10.5" font-weight="700">t₃</text>

      <text x="532" y="218" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11" font-weight="600">${zh ? "像快艇水波：按亮灯顺序倒推星系方向" : "Like a boat wake: timing tracks the source star"}</text>
    `,
    "图解：把整颗地球当成 1.2 万公里厚的岩石滤网挡掉杂讯，只留穿地而来的中微子在南极深冰里撞出蓝光锥",
    "Diagram: Earth blocks noisy sky particles so deep South Pole ice catches only neutrinos, using their blue light wake to trace where they came from"),

    "physics-2025": () => wrap(`
      <!-- Panel 1: Classical ball stuck behind hill -->
      <rect x="18" y="18" width="192" height="232" rx="10" fill="var(--surface)" stroke="var(--border-card)"/>
      ${stepPill(36, 40, "1", zh ? "平时：翻不过山" : "Normal: Stuck", "#f87171")}
      <path d="M32 162 C52 204 82 204 102 146 C122 86 146 86 164 152 C176 196 190 202 198 204" stroke="var(--ink-soft)" stroke-width="2.2"/>
      <circle cx="68" cy="182" r="10" fill="#f87171"/>
      <path d="M78 176 Q92 160 98 148" stroke="#f87171" stroke-width="2" stroke-dasharray="3 3"/>
      <text x="108" y="138" fill="#f87171" stroke="none" font-size="15" font-weight="700">✕</text>
      <text x="114" y="226" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "能量不够，小球爬不过山坡" : "Too little energy to climb"}</text>

      <!-- Panel 2: Cooled 0.02K quantum circuit tunnelling -->
      <rect x="224" y="18" width="246" height="232" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      ${stepPill(242, 40, "2", zh ? "极寒 0.02 K：整队穿墙！" : "At 0.02 K: Ghosts through!", "#4ae8c6")}

      <!-- Potential barrier curve with translucent hill fill -->
      <path d="M240 120 C264 206 304 206 328 144 C350 86 382 86 404 152 C422 200 444 214 458 216" stroke="var(--accent)" stroke-width="2.6"/>
      <path d="M328 144 C350 86 382 86 404 152 Z" fill="var(--accent)" fill-opacity="0.14" stroke="none"/>

      <!-- Quantized levels E0 & E1 -->
      <line x1="258" y1="178" x2="312" y2="178" stroke="#38bdf8" stroke-width="2.4"/>
      <text x="249" y="182" text-anchor="end" fill="#38bdf8" stroke="none" font-size="10.5" font-weight="700">E₀</text>
      <line x1="256" y1="142" x2="322" y2="142" stroke="#f0b956" stroke-width="2.4"/>
      <text x="245" y="146" text-anchor="end" fill="#f0b956" stroke="none" font-size="10.5" font-weight="700">E₁</text>

      <!-- Microwave jump arrow E0 -> E1 -->
      <path d="M288 174 L288 148" stroke="#f0b956" stroke-width="2.4"/>
      <polygon points="288,144 283,153 293,153" fill="#f0b956" stroke="none"/>
      <text x="288" y="133" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10" font-weight="700">${zh ? "微波推一级 ↑" : "Microwave ↑"}</text>

      <!-- Wave ghosting straight through wall -->
      <path d="M322 142 Q336 132 350 142 T378 142 T406 142" stroke="#4ae8c6" stroke-width="2.8" stroke-dasharray="5 3"/>
      <polygon points="416,142 404,135 404,149" fill="#4ae8c6" stroke="none"/>
      <circle cx="430" cy="176" r="9" fill="#4ae8c6"/>
      <text x="347" y="76" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "亿万电子合成 1 团波直穿山墙" : "Billions of electrons act as 1 wave"}</text>
      <text x="347" y="232" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "不用翻山，直接「穿隧道」逃出" : "Goes straight through the barrier"}</text>

      <!-- Panel 3: Real chip & voltage jump -->
      <rect x="484" y="18" width="178" height="232" rx="10" fill="var(--surface)" stroke="#4ae8c6" stroke-width="1.6"/>
      ${stepPill(502, 40, "3", zh ? "芯片真测到了" : "Chip proves it", "#f0b956")}

      <!-- Josephson sandwich -->
      <rect x="510" y="68" width="44" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
      <rect x="559" y="64" width="28" height="52" rx="4" fill="#f0b956" fill-opacity="0.32" stroke="#f0b956" stroke-width="1.6"/>
      <rect x="592" y="68" width="44" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
      <text x="532" y="94" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5" font-weight="700">${zh ? "超导" : "Super"}</text>
      <text x="573" y="94" text-anchor="middle" fill="#f0b956" stroke="none" font-size="9.5" font-weight="700">${zh ? "墙" : "Wall"}</text>
      <text x="614" y="94" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5" font-weight="700">${zh ? "超导" : "Super"}</text>
      <text x="573" y="132" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "手掌大的约瑟夫森芯片" : "Palm-sized Josephson chip"}</text>

      <!-- Voltage meter jump -->
      <rect x="504" y="148" width="138" height="62" rx="8" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="573" y="172" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="10">0 mV  →</text>
      <text x="573" y="196" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="16" font-weight="700">+2.4 mV!</text>
      <text x="573" y="232" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "超导量子计算机底座" : "Basis of quantum chips"}</text>
    `,
    "图解：把超导芯片冻到接近绝对零度，亿万电子步调一致合成一团波——像单颗原子一样按台阶吃微波、直接穿墙，让电压表突然跳字",
    "Diagram: Cooled near absolute zero, billions of electrons in a circuit act like one giant atom—jumping exact microwave steps and tunnelling straight through an energy wall"),

    "physics-2024": () => wrap(`
      <!-- Left: Hopfield energy valley -->
      <rect x="18" y="18" width="318" height="232" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
      ${stepPill(36, 40, "1", zh ? "霍普菲尔德：像滚弹珠一样找记忆" : "Hopfield: Roll into memory", "#4ae8c6")}

      <!-- Energy curve -->
      <path d="M36 96 C78 96 96 200 156 200 C216 200 232 116 276 116 C296 116 310 132 320 150" stroke="var(--accent)" stroke-width="2.6"/>

      <!-- Fuzzy 3x3 grid at hilltop -->
      <rect x="52" y="60" width="34" height="34" rx="4" fill="var(--bg-solid)" stroke="#f0b956" stroke-width="1.5"/>
      <rect x="57" y="65" width="7" height="7" fill="#f0b956"/><rect x="65" y="65" width="7" height="7" fill="#f0b956" fill-opacity="0.3"/><rect x="74" y="65" width="7" height="7" fill="#f0b956"/>
      <rect x="65" y="74" width="7" height="7" fill="#f0b956"/><rect x="74" y="83" width="7" height="7" fill="#f0b956"/>
      <text x="100" y="74" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "残缺画面" : "Fuzzy input"}</text>

      <!-- Rolling path & marble -->
      <path d="M90 106 Q116 156 144 186" stroke="#f0b956" stroke-width="2.2" stroke-dasharray="4 3"/>
      <polygon points="148,190 137,187 144,178" fill="#f0b956" stroke="none"/>
      <circle cx="156" cy="192" r="9" fill="#4ae8c6"/>

      <!-- Clean memory card at valley bottom -->
      <rect x="178" y="164" width="136" height="44" rx="8" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.6"/>
      <text x="246" y="183" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">${zh ? "最低能量记忆谷" : "Lowest-energy valley"}</text>
      <text x="246" y="200" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "自动补全完整图案！" : "Snaps to clean pattern!"}</text>
      <text x="177" y="234" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "借用磁铁自动找最低能量的物理定律" : "Uses the physics rule that systems roll downhill"}</text>

      <!-- Right: Hinton Boltzmann / Neural links -->
      <rect x="352" y="18" width="310" height="232" rx="10" fill="var(--accent-soft)" stroke="#f0b956" stroke-width="1.6"/>
      ${stepPill(370, 40, "2", zh ? "辛顿：自己学会挑规律" : "Hinton: Learn hidden clues", "#f0b956")}

      <!-- Simple 3-layer network with thick/thin weighted lines -->
      <line x1="406" y1="96" x2="506" y2="96" stroke="#4ae8c6" stroke-width="3.6"/>
      <line x1="406" y1="96" x2="506" y2="152" stroke="var(--ink-dim)" stroke-width="1.1"/>
      <line x1="406" y1="152" x2="506" y2="96" stroke="var(--ink-dim)" stroke-width="1.1"/>
      <line x1="406" y1="152" x2="506" y2="152" stroke="#f0b956" stroke-width="3.4"/>
      <line x1="406" y1="196" x2="506" y2="152" stroke="#4ae8c6" stroke-width="2.6"/>

      <line x1="506" y1="96" x2="606" y2="124" stroke="#4ae8c6" stroke-width="3.6"/>
      <line x1="506" y1="152" x2="606" y2="124" stroke="#f0b956" stroke-width="3.2"/>
      <line x1="506" y1="152" x2="606" y2="180" stroke="var(--ink-dim)" stroke-width="1"/>

      <!-- Nodes -->
      <circle cx="406" cy="96" r="11" fill="var(--bg-solid)" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="406" cy="152" r="11" fill="var(--bg-solid)" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="406" cy="196" r="11" fill="var(--bg-solid)" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="506" cy="96" r="13" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="2.2"/>
      <circle cx="506" cy="152" r="13" fill="var(--bg-solid)" stroke="#f0b956" stroke-width="2.2"/>
      <circle cx="606" cy="124" r="14" fill="#4ae8c6" fill-opacity="0.22" stroke="#4ae8c6" stroke-width="2.4"/>
      <circle cx="606" cy="180" r="12" fill="var(--bg-solid)" stroke="var(--ink-dim)" stroke-width="1.5"/>

      <text x="406" y="74" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "看到像素" : "Input"}</text>
      <text x="506" y="74" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10.5" font-weight="700">${zh ? "调粗有用连线" : "Tune link weights"}</text>
      <text x="606" y="98" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "认出猫！" : "Cat!"}</text>
      <text x="507" y="234" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "不用人写死规则，机器自己总结特征" : "Finds patterns on its own—sparking modern AI"}</text>
    `,
    "图解：霍普菲尔德把记忆变成「最低能量山谷」，模糊输入像弹珠一样自动滚出清晰答案；辛顿进一步让网络自己调连线粗细学会认物",
    "Diagram: Hopfield stored memories as low-energy valleys where fuzzy pictures roll clean; Hinton added hidden layers that learn patterns on their own"),

    "physics-2023": () => wrap(`
      <!-- Panel 1: Normal flash is too slow -->
      <rect x="18" y="18" width="184" height="232" rx="10" fill="var(--surface)" stroke="var(--border-card)"/>
      ${stepPill(34, 40, "1", zh ? "普通快门：全拍糊" : "Normal flash: Blur", "#f87171")}
      <circle cx="110" cy="130" r="44" stroke="var(--ink-dim)" stroke-dasharray="4 4"/>
      <circle cx="110" cy="130" r="10" fill="#f0b956"/>
      <path d="M74 106 A44 44 0 0 1 152 122" stroke="#f87171" stroke-width="9" stroke-opacity="0.38"/>
      <path d="M84 100 A44 44 0 0 1 144 114" stroke="#f87171" stroke-width="3"/>
      <text x="110" y="206" text-anchor="middle" fill="#f87171" stroke="none" font-size="11" font-weight="700">${zh ? "电子跑太快" : "Electrons zip too fast"}</text>
      <text x="110" y="226" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "眨一次眼它绕核亿万圈" : "Millions of laps per blink"}</text>

      <!-- Panel 2: Align wave peaks -->
      <rect x="216" y="18" width="222" height="232" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
      ${stepPill(232, 40, "2", zh ? "让多束光波峰对齐" : "Line up wave peaks", "#38bdf8")}
      <line x1="326" y1="62" x2="326" y2="196" stroke="#4ae8c6" stroke-width="1.8" stroke-dasharray="4 3"/>
      <path d="M236 90 Q281 58 326 90 T416 90" stroke="var(--ink-soft)" stroke-width="2"/>
      <path d="M236 130 Q258 102 281 130 T326 130 T371 130 T416 130" stroke="#38bdf8" stroke-width="2"/>
      <path d="M236 170 Q251 146 266 170 T296 170 T326 170 T356 170 T386 170 T416 170" stroke="#4ae8c6" stroke-width="2.2"/>
      <circle cx="326" cy="74" r="4" fill="#f0b956"/>
      <circle cx="326" cy="116" r="4" fill="#f0b956"/>
      <circle cx="326" cy="158" r="4" fill="#f0b956"/>
      <text x="327" y="214" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "只在对齐瞬间叠加冲天" : "Peaks add up at ONE spot"}</text>
      <text x="327" y="232" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "其余地方波峰撞波谷抵消" : "Everywhere else cancels out"}</text>

      <!-- Panel 3: Razor-thin attosecond flash freezes electron -->
      <rect x="452" y="18" width="210" height="232" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.8"/>
      ${stepPill(468, 40, "3", zh ? "10⁻¹⁸ 秒定格电子！" : "Freeze the electron!", "#4ae8c6")}
      <path d="M470 156 L544 156 L557 68 L570 156 L644 156" stroke="#4ae8c6" stroke-width="3"/>
      <circle cx="557" cy="68" r="5" fill="#f0b956"/>
      <circle cx="557" cy="126" r="7" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
      <text x="557" y="186" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="13" font-weight="700">${zh ? "阿秒闪光 (10⁻¹⁸ 秒)" : "Attosecond Flash"}</text>
      <text x="557" y="208" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "把 1 秒切成 100 亿亿份" : "10⁻¹⁸ s = quintillionth of 1 s"}</text>
      <text x="557" y="228" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "拍清电子跳离原子的瞬间" : "Catches electrons mid-leap!"}</text>
    `,
    "图解：激光穿过气体产生许多不同频率的光波，把它们的波峰精准对齐叠加，就能合成 10⁻¹⁸ 秒极短闪光，像超高速相机一样定格电子",
    "Diagram: Lining up the peaks of stacked laser waves makes one razor-thin 10⁻¹⁸-second flash—fast enough to photograph a jumping electron"),

    "physics-2022": () => wrap(`
      <!-- Left: Pre-packed gloves (Classical hidden-variable guess) -->
      <rect x="18" y="18" width="308" height="232" rx="10" fill="var(--surface)" stroke="#f87171" stroke-width="1.6"/>
      ${stepPill(36, 40, "1", zh ? "如果提前写好答案（经典猜想）" : "Guess A: Preset answers", "#f87171")}

      <rect x="46" y="68" width="94" height="58" rx="8" fill="var(--bg-solid)" stroke="#f87171"/>
      <text x="93" y="94" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12" font-weight="700">${zh ? "盒 A：左手套" : "Box A: Left"}</text>
      <text x="93" y="113" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="10">${zh ? "出门前就定死" : "Fixed early"}</text>

      <rect x="196" y="68" width="94" height="58" rx="8" fill="var(--bg-solid)" stroke="#f87171"/>
      <text x="243" y="94" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12" font-weight="700">${zh ? "盒 B：右手套" : "Box B: Right"}</text>
      <text x="243" y="113" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="10">${zh ? "出门前就定死" : "Fixed early"}</text>

      <!-- Score bar capped at 2.0 -->
      <text x="46" y="156" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "默契总分 S（贝尔红线 = 2.0）" : "Match score S (Bell wall = 2.0)"}</text>
      <rect x="46" y="166" width="244" height="22" rx="6" fill="var(--bg-solid)" stroke="var(--border-card)"/>
      <rect x="46" y="166" width="154" height="22" rx="6" fill="#f87171" fill-opacity="0.35"/>
      <line x1="200" y1="158" x2="200" y2="196" stroke="#f87171" stroke-width="2.4" stroke-dasharray="4 2"/>
      <text x="122" y="182" text-anchor="middle" fill="#f87171" stroke="none" font-size="12" font-weight="700">≤ 2.0</text>
      <text x="172" y="220" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "不管纸条怎么提前约定，得分绝超不过 2.0" : "No hidden cheat sheet can ever beat 2.0"}</text>

      <!-- Right: Real quantum entanglement breaking 2.0 -->
      <rect x="344" y="18" width="318" height="232" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.8"/>
      ${stepPill(362, 40, "2", zh ? "真实实验：飞行途中改题目！" : "Real Lab: Twist mid-flight!", "#4ae8c6")}

      <circle cx="503" cy="96" r="24" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="2"/>
      <text x="503" y="100" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="10.5" font-weight="700">${zh ? "双胞胎光" : "Twins"}</text>

      <line x1="477" y1="96" x2="416" y2="96" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="5 3"/>
      <line x1="529" y1="96" x2="590" y2="96" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="5 3"/>

      <!-- Tilted polarizer wheels -->
      <circle cx="390" cy="96" r="22" fill="var(--bg-solid)" stroke="#f0b956" stroke-width="2"/>
      <line x1="378" y1="108" x2="402" y2="84" stroke="#f0b956" stroke-width="2.6"/>
      <text x="390" y="132" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10" font-weight="700">${zh ? "临时转角 A" : "Twist A"}</text>

      <circle cx="616" cy="96" r="22" fill="var(--bg-solid)" stroke="#f0b956" stroke-width="2"/>
      <line x1="608" y1="80" x2="624" y2="112" stroke="#f0b956" stroke-width="2.6"/>
      <text x="616" y="132" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10" font-weight="700">${zh ? "临时转角 B" : "Twist B"}</text>

      <!-- Score bar smashing through 2.0 to 2.83 -->
      <text x="366" y="156" fill="var(--ink)" stroke="none" font-size="11" font-weight="700">${zh ? "实测默契分直接冲破红线！" : "Real test smashes past 2.0!"}</text>
      <rect x="366" y="166" width="274" height="22" rx="6" fill="var(--bg-solid)" stroke="var(--border-card)"/>
      <rect x="366" y="166" width="246" height="22" rx="6" fill="#4ae8c6" fill-opacity="0.38"/>
      <line x1="528" y1="158" x2="528" y2="196" stroke="#f87171" stroke-width="2.4" stroke-dasharray="4 2"/>
      <text x="444" y="182" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12" font-weight="700">S ≈ 2.83 &gt; 2.0 !</text>
      <text x="503" y="220" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "证明量子纠缠是真的，不是提前藏好的小纸条" : "Proves entanglement is real—no preset cheat sheet!"}</text>
    `,
    "图解：如果光子像提前装盒的左右手套，实验默契分绝不会超过 2.0；但科学家在光子飞行途中随机转角，实测直冲 2.83，彻底证明量子纠缠",
    "Diagram: Pre-packed gloves can never score above Bell's limit of 2.0, yet twisting detectors mid-flight pushes entangled photons to 2.83"),

    "physics-2021": () => wrap(`
      <!-- Left: Earth's CO2 blanket -->
      <rect x="18" y="18" width="356" height="232" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
      ${stepPill(36, 40, "1", zh ? "为什么地面变暖、高空反而变冷？" : "Warm surface + cool upper air = CO₂", "#38bdf8")}

      <!-- Layers -->
      <rect x="34" y="60" width="324" height="44" rx="6" fill="#38bdf8" fill-opacity="0.14" stroke="#38bdf8"/>
      <text x="206" y="86" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="11.5" font-weight="700">${zh ? "高空平流层：散热少 → 变冷 ↓" : "Upper air gets less heat → Cools ↓"}</text>

      <rect x="34" y="112" width="324" height="32" rx="6" fill="#f0b956" fill-opacity="0.18" stroke="#f0b956" stroke-dasharray="5 3"/>
      <text x="206" y="132" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "CO₂ 温室毯：放阳光进来，拦住热量出去" : "CO₂ blanket: lets sunlight in, traps heat back"}</text>

      <rect x="34" y="152" width="324" height="48" rx="6" fill="#f87171" fill-opacity="0.16" stroke="#f87171"/>
      <text x="206" y="180" text-anchor="middle" fill="#f87171" stroke="none" font-size="11.5" font-weight="700">${zh ? "地表对流层：热量被弹回 → 升温 ↑" : "Surface layer traps bounced heat → Warms ↑"}</text>

      <!-- Sunlight in & IR bounce -->
      <path d="M62 54 L62 186" stroke="#f0b956" stroke-width="2.6"/>
      <polygon points="62,190 57,180 67,180" fill="#f0b956" stroke="none"/>
      <path d="M88 186 L88 134 L106 176" stroke="#f87171" stroke-width="2.4"/>
      <polygon points="108,180 99,174 109,170" fill="#f87171" stroke="none"/>

      <text x="196" y="228" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "太阳变亮会让上下一起热——「下暖上冷」是 CO₂ 独有指纹" : "A brighter Sun warms both layers—this split proves CO₂"}</text>

      <!-- Right: Parisi frustrated triangle -->
      <rect x="390" y="18" width="272" height="232" rx="10" fill="var(--accent-soft)" stroke="#f0b956" stroke-width="1.6"/>
      ${stepPill(408, 40, "2", zh ? "三块小磁铁怎么摆都纠结" : "3 magnets stuck in a tie", "#f0b956")}

      <line x1="466" y1="112" x2="586" y2="112" stroke="#4ae8c6" stroke-width="2.2"/>
      <line x1="466" y1="112" x2="526" y2="178" stroke="#f87171" stroke-width="2.2" stroke-dasharray="4 3"/>
      <line x1="586" y1="112" x2="526" y2="178" stroke="#f87171" stroke-width="2.2" stroke-dasharray="4 3"/>

      <circle cx="466" cy="112" r="20" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="2.2"/>
      <text x="466" y="118" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="16" font-weight="700">↑</text>

      <circle cx="586" cy="112" r="20" fill="var(--bg-solid)" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="586" y="118" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="16" font-weight="700">↓</text>

      <circle cx="526" cy="178" r="22" fill="var(--bg-solid)" stroke="#f87171" stroke-width="2.4"/>
      <text x="526" y="184" text-anchor="middle" fill="#f87171" stroke="none" font-size="16" font-weight="700">?</text>

      <text x="526" y="80" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "规则：每对邻居都要反向" : "Rule: Neighbors must point opposite"}</text>
      <text x="526" y="218" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "第 3 块向上向下都会撞车！" : "3rd magnet clashes either way!"}</text>
      <text x="526" y="236" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "帕里西算出了这类复杂系统的隐藏秩序" : "Parisi found the hidden math behind chaos"}</text>
    `,
    "图解：左为 CO₂ 像棉被一样把热量拦在低空、导致「下暖上冷」的气候铁证；右为 3 块互相唱反调的受挫磁铁，帕里西解开了其中隐藏的秩序",
    "Diagram: Left — CO₂ warms the ground while cooling upper air; Right — three magnets that cannot all disagree show the hidden rules inside complex systems"),

    "physics-2020": () => wrap(`
      <!-- Left: Infrared sees past dust -->
      <rect x="18" y="18" width="186" height="232" rx="10" fill="var(--surface)" stroke="var(--border-card)"/>
      ${stepPill(34, 40, "1", zh ? "穿透银河尘埃" : "See through dust", "#f0b956")}

      <ellipse cx="110" cy="126" rx="46" ry="52" fill="var(--ink-dim)" fill-opacity="0.22" stroke="var(--ink-dim)" stroke-dasharray="4 3"/>
      <text x="110" y="120" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11" font-weight="700">${zh ? "厚尘埃云" : "Dust cloud"}</text>

      <line x1="30" y1="98" x2="72" y2="98" stroke="#f87171" stroke-width="2.4"/>
      <text x="76" y="103" fill="#f87171" stroke="none" font-size="14" font-weight="700">✕</text>
      <text x="30" y="88" fill="#f87171" stroke="none" font-size="10">${zh ? "普通光被挡" : "Normal light"}</text>

      <line x1="30" y1="154" x2="184" y2="154" stroke="#f0b956" stroke-width="2.8"/>
      <polygon points="188,154 176,148 176,160" fill="#f0b956" stroke="none"/>
      <text x="110" y="176" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10.5" font-weight="700">${zh ? "红外线笔直穿透 ✓" : "Infrared passes ✓"}</text>
      <text x="110" y="226" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "连拍 30 年看清银心" : "30 years of clear shots"}</text>

      <!-- Right: Invisible slingshot orbit of Star S2 -->
      <rect x="218" y="18" width="444" height="232" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
      ${stepPill(236, 40, "2", zh ? "看恒星怎么被「看不见的引力」甩着跑" : "Weigh an invisible monster by watching a star whip past", "#4ae8c6")}

      <!-- Elliptical orbit -->
      <ellipse cx="468" cy="138" rx="164" ry="62" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4"/>
      <!-- Black hole at focus -->
      <circle cx="348" cy="138" r="26" fill="#050811" stroke="#f0b956" stroke-width="3"/>
      <circle cx="348" cy="138" r="35" stroke="#f0b956" stroke-opacity="0.35" stroke-dasharray="3 3"/>
      <text x="348" y="190" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11.5" font-weight="700">${zh ? "黑洞 Sgr A*" : "Black hole Sgr A*"}</text>
      <text x="348" y="207" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "不发光 · 却重达 400 万个太阳！" : "Pitch dark · weighs 4 million Suns!"}</text>

      <!-- Star S2 positions along slingshot -->
      <circle cx="622" cy="118" r="6" fill="#4ae8c6" fill-opacity="0.5"/>
      <circle cx="514" cy="79" r="7" fill="#4ae8c6" fill-opacity="0.75"/>
      <circle cx="312" cy="118" r="9.5" fill="#4ae8c6" stroke="#fff" stroke-width="1.5"/>
      <path d="M326 92 Q302 106 306 144" stroke="#4ae8c6" stroke-width="2.6"/>
      <polygon points="307,150 301,139 313,140" fill="#4ae8c6" stroke="none"/>

      <text x="536" y="128" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12" font-weight="700">${zh ? "恒星 S2 绕一圈只要 16 年" : "Star S2 orbits every 16 years"}</text>
      <text x="536" y="148" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "最近时狂飙 7,650 公里/秒！" : "Hits 7,650 km/s at closest pass!"}</text>
      <text x="440" y="234" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "像甩绳子：看不见手，但绳子转得越快，中心拉得越重" : "Like a spinning stone: fast swings prove a huge invisible pull"}</text>
    `,
    "图解：黑洞自己不发光，但红外望远镜穿透尘埃拍了 30 年，看到恒星 S2 像弹弓一样绕着一团 400 万倍太阳质量的黑暗中心高速甩过",
    "Diagram: Infrared telescopes pierced galactic dust for 30 years and watched Star S2 whip at 7,650 km/s around an invisible 4-million-Sun center"),

    "physics-2019": () => wrap(`
      <!-- Left: Star & Planet waltz around shared balance point -->
      <rect x="18" y="18" width="254" height="232" rx="10" fill="var(--surface)" stroke="var(--border-card)"/>
      ${stepPill(36, 40, "1", zh ? "行星拉着恒星轻轻晃" : "Planet tugs star into a wobble", "#f0b956")}

      <circle cx="132" cy="136" r="64" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4"/>
      <circle cx="132" cy="136" r="18" stroke="#f0b956" stroke-width="1.5" stroke-dasharray="3 3"/>
      <!-- Balance cross -->
      <line x1="128" y1="136" x2="136" y2="136" stroke="#4ae8c6" stroke-width="2"/>
      <line x1="132" y1="132" x2="132" y2="140" stroke="#4ae8c6" stroke-width="2"/>

      <circle cx="150" cy="136" r="24" fill="#f0b956" fill-opacity="0.28" stroke="#f0b956" stroke-width="2.2"/>
      <text x="157" y="140" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10.5" font-weight="700">${zh ? "恒星" : "Star"}</text>

      <circle cx="72" cy="116" r="9" fill="#38bdf8" stroke="#fff" stroke-width="1.2"/>
      <text x="66" y="96" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="10.5" font-weight="700">${zh ? "暗行星" : "Planet"}</text>

      <text x="145" y="218" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "像大人牵着小孩转圈：大人也会微晃" : "Like swinging a kid: both wobble!"}</text>
      <text x="145" y="236" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "行星太暗看不见，但能盯住恒星" : "Too dim to see, so watch the star"}</text>

      <!-- Right: Doppler waves to Earth -->
      <rect x="288" y="18" width="374" height="232" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
      ${stepPill(306, 40, "2", zh ? "恒星靠近变蓝，远离变红" : "Closer = blue wave, away = red wave", "#38bdf8")}

      <!-- Top row: Toward Earth -> compressed blue -->
      <circle cx="326" cy="96" r="14" fill="#f0b956" stroke="#f0b956"/>
      <path d="M342 96 L358 96" stroke="#38bdf8" stroke-width="2.4"/><polygon points="362,96 354,91 354,101" fill="#38bdf8" stroke="none"/>
      <path d="M372 96 Q380 74 388 96 T404 96 T420 96 T436 96 T452 96 T468 96 T484 96 T500 96 T516 96 T532 96" stroke="#38bdf8" stroke-width="2.6"/>
      <text x="454" y="72" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="11.5" font-weight="700">${zh ? "朝地球靠近 → 光波挤短（蓝移）" : "Moves toward us → squished blue"}</text>

      <!-- Bottom row: Away from Earth -> stretched red -->
      <circle cx="326" cy="166" r="14" fill="#f0b956" stroke="#f0b956"/>
      <path d="M308 166 L296 166" stroke="#f87171" stroke-width="2.4"/><polygon points="292,166 300,161 300,171" fill="#f87171" stroke="none"/>
      <path d="M352 166 Q374 142 396 166 T440 166 T484 166 T528 166" stroke="#f87171" stroke-width="2.6"/>
      <text x="444" y="142" text-anchor="middle" fill="#f87171" stroke="none" font-size="11.5" font-weight="700">${zh ? "离地球远去 → 光波拉长（红移）" : "Moves away → stretched red"}</text>

      <!-- Earth telescope on right -->
      <rect x="556" y="78" width="88" height="106" rx="10" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="1.8"/>
      <circle cx="600" cy="116" r="18" fill="#38bdf8" fill-opacity="0.22" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="600" y="120" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "地球" : "Earth"}</text>
      <text x="600" y="152" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5" font-weight="600">${zh ? "测出 4.2 天" : "4.2-day"}</text>
      <text x="600" y="168" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "周期晃动！" : "wobble!"}</text>

      <text x="475" y="218" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "就像救护车鸣笛：开过来变尖，开走变低！" : "Just like an ambulance siren rising and falling!"}</text>
      <text x="475" y="236" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "人类借此发现第一颗太阳系外类太阳行星 51 Pegasi b" : "Found 51 Pegasi b—first planet around a Sun-like star"}</text>
    `,
    "图解：系外行星太暗看不见，但它的引力会拽着恒星轻轻晃动；靠近时星光挤短变蓝、远离时拉长变红，像听救护车鸣笛一样算出隐藏行星",
    "Diagram: An unseen planet tugs its star back and forth—squishing its light bluer toward us and stretching it redder away, just like a passing siren"),

    "physics-2018": () => wrap(`
      <!-- Left: WHY light pulls instead of just pushing! -->
      <rect x="18" y="18" width="346" height="232" rx="10" fill="var(--surface)" stroke="#4ae8c6" stroke-width="1.6"/>
      ${stepPill(36, 40, "1", zh ? "光镊：光为什么能把细胞「拉回中心」？" : "Optical Tweezers: How light PULLS a cell", "#4ae8c6")}

      <!-- Focused laser cone center axis -->
      <text x="156" y="66" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="10.5" font-weight="700">${zh ? "激光中心（最亮）" : "Brightest beam center"}</text>
      <line x1="156" y1="74" x2="156" y2="210" stroke="#4ae8c6" stroke-opacity="0.35" stroke-dasharray="4 4"/>

      <!-- Round cell offset slightly to the right -->
      <circle cx="196" cy="134" r="34" fill="#f0b956" fill-opacity="0.22" stroke="#f0b956" stroke-width="2.2"/>

      <!-- Strong ray A (passes left side, closer to center, bends right -> pulls cell LEFT!) -->
      <path d="M168 76 L172 112 L192 162 L214 202" stroke="#4ae8c6" stroke-width="4.2"/>
      <polygon points="216,206 207,199 217,194" fill="#4ae8c6" stroke="none"/>
      <text x="108" y="96" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="10.5" font-weight="700">${zh ? "强光束 A" : "Bright ray A"}</text>

      <!-- Weak ray B (passes right edge, bends left slightly) -->
      <path d="M224 76 L222 112 L206 162 L192 202" stroke="#38bdf8" stroke-width="1.6" stroke-opacity="0.7"/>
      <text x="272" y="96" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="10">${zh ? "弱光束 B" : "Dim ray B"}</text>

      <!-- Cell label pill rendered cleanly above the refracted rays -->
      <rect x="174" y="123" width="44" height="20" rx="6" fill="var(--bg-solid)" fill-opacity="0.90" stroke="none"/>
      <text x="196" y="137" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11" font-weight="700">${zh ? "活细胞" : "Cell"}</text>

      <!-- Net inward pull arrow -->
      <path d="M158 134 L104 134" stroke="#f0b956" stroke-width="3.4"/>
      <polygon points="98,134 111,127 111,141" fill="#f0b956" stroke="none"/>
      <text x="86" y="156" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "反作用力" : "Net pull"}</text>
      <text x="86" y="172" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "拽回中心！" : "back IN!"}</text>

      <text x="191" y="232" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "细胞偏右 → 强光被折向右 → 反作用力稳稳拉回光心" : "Bright ray bends right → opposite reaction pulls cell back to center"}</text>

      <!-- Right: CPA 3-step super laser -->
      <rect x="380" y="18" width="282" height="232" rx="10" fill="var(--accent-soft)" stroke="#f0b956" stroke-width="1.6"/>
      ${stepPill(398, 40, "2", zh ? "CPA 超强激光：不炸镜片三步法" : "CPA Laser: 3 safe steps", "#f0b956")}

      <!-- Step A: Stretch -->
      <rect x="400" y="64" width="242" height="44" rx="8" fill="var(--bg-solid)" stroke="var(--accent)"/>
      <path d="M416 86 Q430 74 444 86 T472 86 T500 86 T528 86" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="586" y="90" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="11" font-weight="700">${zh ? "① 先拉长变温和" : "1. Stretch gently"}</text>

      <!-- Step B: Amplify -->
      <rect x="400" y="120" width="242" height="44" rx="8" fill="var(--bg-solid)" stroke="#f0b956"/>
      <path d="M416 142 Q430 122 444 142 T472 142 T500 142 T528 142" stroke="#f0b956" stroke-width="3"/>
      <text x="586" y="146" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "② 安全放大能量" : "2. Boost safely"}</text>

      <!-- Step C: Compress -->
      <rect x="400" y="176" width="242" height="48" rx="8" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="2"/>
      <path d="M416 212 L462 212 L472 182 L482 212 L528 212" stroke="#4ae8c6" stroke-width="3.2"/>
      <text x="586" y="204" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">${zh ? "③ 压回超强一瞬!" : "3. Squeeze! ⚡"}</text>

      <text x="521" y="241" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "今天用来做近视激光手术与超精密加工" : "Powers laser eye surgery & precision tools"}</text>
    `,
    "图解：左图展示激光穿过圆细胞发生折射时的反作用力——哪边亮就往哪边拉，形成无损「光镊」；右图为先拉长、再放大、最后压紧的 CPA 超强激光",
    "Diagram: Left — bending brighter laser rays pulls a living cell straight back into the beam center; Right — stretch, boost, and squeeze makes ultra-sharp lasers without melting lenses"),

    "physics-2017": () => wrap(`
      <!-- Panel 1: 4km L-shaped Laser Splitter -->
      <rect x="18" y="18" width="194" height="232" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
      ${stepPill(34, 40, "1", zh ? "一束光分成两路" : "Split laser in two", "#38bdf8")}

      <!-- L arms -->
      <line x1="94" y1="176" x2="94" y2="74" stroke="#38bdf8" stroke-width="3"/>
      <line x1="94" y1="176" x2="188" y2="176" stroke="#38bdf8" stroke-width="3"/>
      <rect x="78" y="64" width="32" height="10" rx="2" fill="var(--ink)"/>
      <rect x="188" y="160" width="10" height="32" rx="2" fill="var(--ink)"/>
      <!-- 45 deg splitter -->
      <line x1="82" y1="188" x2="106" y2="164" stroke="#f0b956" stroke-width="3"/>
      <text x="48" y="178" fill="#f0b956" stroke="none" font-size="10.5" font-weight="700">${zh ? "激光" : "Laser"}</text>
      <line x1="68" y1="176" x2="90" y2="176" stroke="#f0b956" stroke-width="2.4"/>
      <text x="116" y="114" fill="var(--ink-soft)" stroke="none" font-size="10.5" font-weight="700">4 km</text>
      <text x="142" y="166" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5" font-weight="700">4 km</text>
      <text x="115" y="216" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "两根 4 公里真空管道" : "Two 4-km mirror arms"}</text>
      <text x="115" y="234" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "照到尽头镜子再折返" : "Beams bounce back together"}</text>

      <!-- Panel 2: Quiet day -> waves cancel to pitch black -->
      <rect x="226" y="18" width="206" height="232" rx="10" fill="var(--surface)" stroke="var(--border-card)"/>
      ${stepPill(242, 40, "2", zh ? "平时：刚好抵消变黑" : "Quiet day: Pitch dark", "var(--ink)")}

      <path d="M244 86 Q264 62 284 86 T324 86 T364 86 T404 86" stroke="#38bdf8" stroke-width="2.2"/>
      <path d="M244 138 Q264 162 284 138 T324 138 T364 138 T404 138" stroke="#f0b956" stroke-width="2.2"/>
      <text x="329" y="116" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "波峰对波谷 (反相 180°)" : "Peak meets trough"}</text>

      <line x1="254" y1="176" x2="344" y2="176" stroke="var(--ink-dim)" stroke-width="2.4"/>
      <circle cx="378" cy="176" r="18" fill="#070c16" stroke="var(--ink-dim)" stroke-width="2"/>
      <text x="378" y="180" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5" font-weight="700">${zh ? "全黑" : "Dark"}</text>

      <text x="329" y="218" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "两臂一样长 → 光波抵消" : "Equal arms = waves cancel"}</text>
      <text x="329" y="236" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "探测器里一丝光都没有" : "Zero light hits sensor"}</text>

      <!-- Panel 3: Black-hole ripple stretches one arm -> chirp flash! -->
      <rect x="446" y="18" width="216" height="232" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.8"/>
      ${stepPill(462, 40, "3", zh ? "引力波扫过：亮起信号！" : "Ripple hits: Flash!", "#4ae8c6")}

      <!-- Stretched vs squeezed arms mini-icon -->
      <line x1="484" y1="118" x2="484" y2="68" stroke="#4ae8c6" stroke-width="3"/>
      <text x="502" y="88" fill="#4ae8c6" stroke="none" font-size="10.5" font-weight="700">${zh ? "拉长 +ΔL" : "Stretch"}</text>
      <line x1="484" y1="118" x2="546" y2="118" stroke="#f87171" stroke-width="3"/>
      <text x="556" y="122" fill="#f87171" stroke="none" font-size="10.5" font-weight="700">${zh ? "挤短 -ΔL" : "Squeeze"}</text>

      <!-- Chirp waveform -->
      <path d="M466 176 Q482 156 496 176 T524 176 Q534 142 544 176 T564 176 Q571 124 578 176 T596 176 L642 176" stroke="#4ae8c6" stroke-width="2.8"/>
      <text x="554" y="212" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">${zh ? "波峰错位 → 闪出黑洞「啁啾声」" : "Waves slip → bright chirp!"}</text>
      <text x="554" y="232" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10">${zh ? "测出比质子还小一万倍的空间拉伸" : "Spots 1/10,000 of a proton shift"}</text>
    `,
    "图解：LIGO 把一束激光分进两根 4 公里长臂，平时折返刚好抵消变黑；当 13 亿光年外双黑洞掀起的引力波扫过时，一臂拉长一臂挤短，光波错位闪出「啁啾」信号",
    "Diagram: LIGO splits a laser down two 4-km arms so returning waves cancel to black; a passing black-hole ripple stretches one arm and squeezes the other, flashing a chirp"),

    // =========================================================================
    // FLAGSHIP CHEMISTRY & MEDICINE VISUAL UPGRADES (680x268)
    // =========================================================================

    "chemistry-2023": () => wrap(`
      <text x="340" y="34" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5" font-weight="700">${zh ? "同一块纳米材料：就像吉他弦，房间越小 → 电子波越挤 → 发出越蓝的光！" : "Same crystal, different sizes: like a guitar string, smaller box = tighter wave = bluer light!"}</text>

      <!-- 6 nm Red box with long wave inside -->
      <circle cx="122" cy="134" r="56" fill="#f87171" fill-opacity="0.16" stroke="#f87171" stroke-width="2.6"/>
      <path d="M72 134 Q97 96 122 134 T172 134" stroke="#f87171" stroke-width="3.2"/>
      <text x="122" y="214" text-anchor="middle" fill="#f87171" stroke="none" font-size="12.5" font-weight="700">6 nm · ${zh ? "宽房间 → 红光" : "Wide → Red"}</text>
      <text x="122" y="234" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "电子波舒展 · 能量低" : "Long relaxed wave"}</text>

      <!-- 4 nm Green box with medium wave inside -->
      <circle cx="340" cy="134" r="38" fill="#4ade80" fill-opacity="0.18" stroke="#4ade80" stroke-width="2.6"/>
      <path d="M306 134 Q323 106 340 134 T374 134" stroke="#4ade80" stroke-width="3.2"/>
      <text x="340" y="214" text-anchor="middle" fill="#4ade80" stroke="none" font-size="12.5" font-weight="700">4 nm · ${zh ? "中房间 → 绿光" : "Medium → Green"}</text>
      <text x="340" y="234" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "电子波变紧 · 能量居中" : "Medium wave"}</text>

      <!-- 2 nm Blue box with tight wave inside -->
      <circle cx="556" cy="134" r="22" fill="#38bdf8" fill-opacity="0.24" stroke="#38bdf8" stroke-width="2.6"/>
      <path d="M538 134 Q547 114 556 134 T574 134" stroke="#38bdf8" stroke-width="3"/>
      <text x="556" y="214" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="12.5" font-weight="700">2 nm · ${zh ? "小房间 → 蓝光" : "Tiny → Blue"}</text>
      <text x="556" y="234" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "电子波挤紧 · 能量最高" : "Tight high-energy wave"}</text>

      <!-- Arrows showing shrinking size -->
      <path d="M196 134 L276 134" stroke="var(--ink-dim)" stroke-width="1.8" stroke-dasharray="4 3"/>
      <polygon points="280,134 270,129 270,139" fill="var(--ink-dim)" stroke="none"/>
      <path d="M398 134 L510 134" stroke="var(--ink-dim)" stroke-width="1.8" stroke-dasharray="4 3"/>
      <polygon points="514,134 504,129 504,139" fill="var(--ink-dim)" stroke="none"/>
    `,
    "图解：当纳米晶体缩到几纳米时，电子波像被关进小房间（量子限域效应）——不用换材料，只改颗粒大小就能精准调出红、绿、蓝纯色光",
    "Diagram: Shrinking a tiny crystal squeezes its electron wave—just like shortening a guitar string—changing the color from red to green to blue"),

    "chemistry-2025": () => wrap(`
      <!-- Left: 3D-feel MOF molecular hotel cage -->
      <rect x="18" y="18" width="286" height="232" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
      ${stepPill(36, 40, "1", zh ? "像搭乐高一样拼出「分子旅馆」" : "Build a Lego-like crystal cage", "#f0b956")}

      <!-- Back frame -->
      <line x1="120" y1="74" x2="226" y2="74" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="2.2"/>
      <line x1="120" y1="168" x2="226" y2="168" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="2.2"/>
      <line x1="120" y1="74" x2="120" y2="168" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="2.2"/>
      <line x1="226" y1="74" x2="226" y2="168" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="2.2"/>
      <!-- Depth struts -->
      <line x1="88" y1="98" x2="120" y2="74" stroke="var(--accent)" stroke-width="2"/>
      <line x1="194" y1="98" x2="226" y2="74" stroke="var(--accent)" stroke-width="2"/>
      <line x1="88" y1="192" x2="120" y2="168" stroke="var(--accent)" stroke-width="2"/>
      <line x1="194" y1="192" x2="226" y2="168" stroke="var(--accent)" stroke-width="2"/>
      <!-- Front frame -->
      <line x1="88" y1="98" x2="194" y2="98" stroke="#4ae8c6" stroke-width="3.2"/>
      <line x1="88" y1="192" x2="194" y2="192" stroke="#4ae8c6" stroke-width="3.2"/>
      <line x1="88" y1="98" x2="88" y2="192" stroke="#4ae8c6" stroke-width="3.2"/>
      <line x1="194" y1="98" x2="194" y2="192" stroke="#4ae8c6" stroke-width="3.2"/>
      <!-- Metal corner nodes -->
      <circle cx="88" cy="98" r="9" fill="#f0b956" stroke="#071122" stroke-width="1.2"/>
      <circle cx="194" cy="98" r="9" fill="#f0b956" stroke="#071122" stroke-width="1.2"/>
      <circle cx="88" cy="192" r="9" fill="#f0b956" stroke="#071122" stroke-width="1.2"/>
      <circle cx="194" cy="192" r="9" fill="#f0b956" stroke="#071122" stroke-width="1.2"/>
      <circle cx="120" cy="74" r="6" fill="#f0b956" fill-opacity="0.7"/>
      <circle cx="226" cy="74" r="6" fill="#f0b956" fill-opacity="0.7"/>
      <circle cx="226" cy="168" r="6" fill="#f0b956" fill-opacity="0.7"/>

      <!-- Guest molecule docking inside -->
      <circle cx="144" cy="144" r="24" fill="#38bdf8" fill-opacity="0.22" stroke="#38bdf8" stroke-width="2"/>
      <text x="144" y="148" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="11" font-weight="700">H₂O / CO₂</text>
      <text x="161" y="232" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "金属当角铁 + 有机分子当横梁 = 定制门洞" : "Metal corners + organic rods = custom doors"}</text>

      <!-- Right: Football-pitch scale & real uses -->
      <rect x="322" y="18" width="340" height="232" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.8"/>
      ${stepPill(340, 40, "2", zh ? "1 克粉末里的「房间」≈ 一座足球场！" : "1 gram inside ≈ a full soccer field!", "#4ae8c6")}

      <rect x="346" y="64" width="292" height="62" rx="8" fill="var(--bg-solid)" stroke="#4ae8c6"/>
      <text x="492" y="90" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="13" font-weight="700">${zh ? "像超级海绵，只装你指定的那种气体" : "Super sponge tuned to ONE gas"}</text>
      <text x="492" y="112" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "换根横梁就能换门洞大小" : "Swap the rods to change the pore size"}</text>

      <rect x="346" y="140" width="140" height="92" rx="8" fill="var(--surface)" stroke="var(--border-card)"/>
      <text x="416" y="168" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="11.5" font-weight="700">${zh ? "沙漠夜里取水" : "Desert water"}</text>
      <text x="416" y="190" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "晚上吸干空气水汽" : "Pulls moisture at night"}</text>
      <text x="416" y="210" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "白天晒太阳放出清水" : "Sun releases clean water"}</text>

      <rect x="498" y="140" width="140" height="92" rx="8" fill="var(--surface)" stroke="var(--border-card)"/>
      <text x="568" y="168" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11.5" font-weight="700">${zh ? "捕碳与存氢" : "Capture CO₂ & H₂"}</text>
      <text x="568" y="190" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "烟囱里精准抓 CO₂" : "Traps smokestack CO₂"}</text>
      <text x="568" y="210" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "低压安全储存清洁氢能" : "Stores clean H₂ safely"}</text>
    `,
    "图解：金属有机框架（MOF）用金属角铁和有机分子横梁搭出满是微孔的晶体旅馆——1 克粉末内部面积抵得上一座足球场，可专门抓水汽或二氧化碳",
    "Diagram: Metal-Organic Frameworks (MOFs) snap metal corners and organic rods into porous crystal hotels—1 gram hides a soccer field of space to trap water or CO₂"),

    "chemistry-2019": () => wrap(`
      <!-- Left: Why old lithium metal caught fire -->
      <rect x="18" y="18" width="218" height="232" rx="10" fill="var(--surface)" stroke="#f87171" stroke-width="1.6"/>
      ${stepPill(34, 40, "1", zh ? "旧电池：长针短路" : "Old battery: Spikes!", "#f87171")}

      <rect x="38" y="76" width="38" height="114" rx="5" fill="#f87171" fill-opacity="0.22" stroke="#f87171" stroke-width="1.8"/>
      <text x="57" y="138" text-anchor="middle" fill="#f87171" stroke="none" font-size="11" font-weight="700">Li</text>
      <!-- Jagged dendrite piercing separator -->
      <path d="M76 112 L106 102 L126 118 L166 104" stroke="#f87171" stroke-width="2.8"/>
      <path d="M106 102 L130 88" stroke="#f87171" stroke-width="2.2"/>
      <line x1="142" y1="68" x2="142" y2="196" stroke="var(--ink-dim)" stroke-width="2" stroke-dasharray="5 4"/>
      <circle cx="166" cy="104" r="10" fill="#f0b956" fill-opacity="0.35" stroke="#f0b956" stroke-width="2"/>
      <text x="166" y="108" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">⚡</text>
      <text x="127" y="216" text-anchor="middle" fill="#f87171" stroke="none" font-size="11" font-weight="700">${zh ? "纯锂长出尖刺（枝晶）" : "Metal spikes (dendrites)"}</text>
      <text x="127" y="234" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "扎穿隔膜就短路起火" : "Pierce barrier → short circuit"}</text>

      <!-- Right: Modern layered graphite + LiCoO2 rocking-chair battery -->
      <rect x="252" y="18" width="410" height="232" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.8"/>
      ${stepPill(270, 40, "2", zh ? "现代锂电池：建两座「多层停车楼」" : "Modern Li-Ion: Two safe parking garages", "#4ae8c6")}

      <!-- Graphite layers -->
      <rect x="276" y="70" width="116" height="118" rx="8" fill="var(--bg-solid)" stroke="var(--accent)" stroke-width="1.8"/>
      <line x1="292" y1="98" x2="376" y2="98" stroke="var(--accent)" stroke-width="4"/>
      <line x1="292" y1="128" x2="376" y2="128" stroke="var(--accent)" stroke-width="4"/>
      <line x1="292" y1="158" x2="376" y2="158" stroke="var(--accent)" stroke-width="4"/>
      <text x="334" y="208" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11" font-weight="700">${zh ? "层状石墨负极" : "Graphite layers"}</text>

      <!-- Separator -->
      <line x1="458" y1="68" x2="458" y2="192" stroke="var(--ink-dim)" stroke-width="2" stroke-dasharray="6 4"/>
      <!-- Li+ shuttle arrows -->
      <path d="M402 108 L512 108" stroke="#4ae8c6" stroke-width="2.6"/><polygon points="516,108 505,102 505,114" fill="#4ae8c6" stroke="none"/>
      <path d="M514 148 L404 148" stroke="#f0b956" stroke-width="2.6"/><polygon points="400,148 411,142 411,154" fill="#f0b956" stroke="none"/>
      <circle cx="446" cy="108" r="13" fill="#4ae8c6"/><text x="446" y="112" text-anchor="middle" fill="#071122" stroke="none" font-size="10" font-weight="700">Li⁺</text>
      <circle cx="472" cy="148" r="13" fill="#f0b956"/><text x="472" y="152" text-anchor="middle" fill="#071122" stroke="none" font-size="10" font-weight="700">Li⁺</text>
      <text x="458" y="88" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="10" font-weight="700">${zh ? "放电 →" : "Use →"}</text>
      <text x="458" y="176" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10" font-weight="700">${zh ? "← 充电" : "← Charge"}</text>

      <!-- Cathode layers -->
      <rect x="524" y="70" width="116" height="118" rx="8" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="1.8"/>
      <line x1="540" y1="98" x2="624" y2="98" stroke="#4ae8c6" stroke-width="4"/>
      <line x1="540" y1="128" x2="624" y2="128" stroke="#4ae8c6" stroke-width="4"/>
      <line x1="540" y1="158" x2="624" y2="158" stroke="#4ae8c6" stroke-width="4"/>
      <text x="582" y="208" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "4V 钴酸锂正极" : "4V LiCoO₂ layers"}</text>

      <text x="457" y="236" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "锂离子轻进轻出、不长针，手机电车都能安全充放上千次！" : "Li⁺ glides in and out with zero spikes—1,000+ safe charges!"}</text>
    `,
    "图解：旧电池用纯金属锂容易长出尖刺扎穿隔膜起火；现代锂电池把两头都换成层状「停车楼」，锂离子安稳来回进出，彻底告别起火隐患",
    "Diagram: Old pure-lithium batteries grew sharp spikes that caused fires; modern Li-ion batteries park ions safely between layered shelves for 1,000+ charges"),

    "chemistry-2020": () => wrap(`
      ${stepPill(28, 30, "1", zh ? "先找门牌号 PAM" : "Find PAM tag", "#f0b956")}
      ${stepPill(236, 30, "2", zh ? "对齐 20 个字母地址" : "Match 20-letter guide", "#4ae8c6")}
      ${stepPill(472, 30, "3", zh ? "Cas9 剪刀精准下剪" : "Cas9 snips DNA", "#f87171")}

      <!-- DNA double strand unzipped in middle -->
      <path d="M26 122 L198 122 C232 122 246 86 286 86 L422 86 C456 86 472 122 508 122 L654 122" stroke="var(--ink-soft)" stroke-width="2.6"/>
      <path d="M26 164 L198 164 C232 164 246 198 286 198 L422 198 C456 198 472 164 508 164 L654 164" stroke="var(--ink-soft)" stroke-width="2.6"/>

      <!-- Cas9 enzyme shell -->
      <rect x="210" y="56" width="286" height="168" rx="34" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="276" y="76" fill="var(--accent)" stroke="none" font-size="11.5" font-weight="700">Cas9</text>

      <!-- PAM anchor badge -->
      <rect x="440" y="106" width="46" height="24" rx="5" fill="#f0b956" fill-opacity="0.26" stroke="#f0b956" stroke-width="1.8"/>
      <text x="463" y="122" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10.5" font-weight="700">NGG</text>

      <!-- 20-letter guide RNA matching lower strand -->
      <line x1="274" y1="168" x2="430" y2="168" stroke="#4ae8c6" stroke-width="4"/>
      <line x1="292" y1="170" x2="292" y2="196" stroke="#4ae8c6" stroke-width="1.6"/>
      <line x1="316" y1="170" x2="316" y2="196" stroke="#4ae8c6" stroke-width="1.6"/>
      <line x1="340" y1="170" x2="340" y2="196" stroke="#4ae8c6" stroke-width="1.6"/>
      <line x1="364" y1="170" x2="364" y2="196" stroke="#4ae8c6" stroke-width="1.6"/>
      <line x1="388" y1="170" x2="388" y2="196" stroke="#4ae8c6" stroke-width="1.6"/>
      <line x1="412" y1="170" x2="412" y2="196" stroke="#4ae8c6" stroke-width="1.6"/>
      <text x="352" y="156" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "20 字母导航 RNA（可自由改写）" : "20-letter guide RNA (easy to edit)"}</text>

      <!-- Scissors cut line -->
      <line x1="398" y1="74" x2="398" y2="212" stroke="#f87171" stroke-width="2.6" stroke-dasharray="5 3"/>
      <text x="398" y="114" text-anchor="middle" fill="#f87171" stroke="none" font-size="16" font-weight="700">✂</text>

      <text x="340" y="246" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "把细菌防病毒的工具改造成「文字搜索 + 精准剪刀」，只需改 20 个字母就能换目标" : "Turns a bacterial defense tool into find-and-cut DNA scissors—just swap 20 letters to aim anywhere"}</text>
    `,
    "图解：CRISPR-Cas9 先认出 DNA 上的 NGG 门牌号，再用 20 个字母的导航 RNA 逐字核对地址，完全对上后才精准下剪",
    "Diagram: CRISPR-Cas9 checks the NGG landmark, zips up a 20-letter guide RNA to confirm the exact DNA address, then snips cleanly"),

    "medicine-2021": () => wrap(`
      <!-- Left: TRPV1 Heat & Chili key -->
      <rect x="18" y="18" width="314" height="232" rx="10" fill="var(--surface)" stroke="#f0b956" stroke-width="1.6"/>
      ${stepPill(36, 40, "1", zh ? "吃辣椒为什么觉得「烫」？" : "Why chili feels HOT", "#f0b956")}

      <!-- Cell membrane -->
      <rect x="34" y="124" width="282" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--border-card)"/>
      <!-- TRPV1 channel walls -->
      <rect x="128" y="96" width="30" height="82" rx="8" fill="var(--accent)"/>
      <rect x="192" y="96" width="30" height="82" rx="8" fill="var(--accent)"/>
      <!-- Chili key -->
      <circle cx="106" cy="96" r="18" fill="#f87171" fill-opacity="0.24" stroke="#f87171" stroke-width="2"/>
      <text x="106" y="100" text-anchor="middle" fill="#f87171" stroke="none" font-size="10.5" font-weight="700">${zh ? "辣椒" : "Chili"}</text>
      <!-- Ions rushing through -->
      <path d="M175 74 L175 194" stroke="#f0b956" stroke-width="3" stroke-dasharray="5 3"/>
      <polygon points="175,200 169,188 181,188" fill="#f0b956" stroke="none"/>
      <text x="175" y="70" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">TRPV1 (&gt;43°C)</text>
      <text x="175" y="220" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "辣椒素当「假钥匙」撬开热警报门" : "Chili is a spare key to the heat gate"}</text>
      <text x="175" y="238" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "不烫也能骗大脑喊热！" : "Tricks your brain into feeling heat!"}</text>

      <!-- Right: PIEZO2 Mechanical Touch Umbrella -->
      <rect x="348" y="18" width="314" height="232" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.6"/>
      ${stepPill(366, 40, "2", zh ? "指尖轻轻一碰怎么变成电？" : "How a light touch makes a spark", "#4ae8c6")}

      <rect x="364" y="124" width="282" height="26" rx="5" fill="var(--bg-solid)" stroke="var(--border-card)"/>
      <!-- Push arrow from fingertip -->
      <path d="M505 64 L505 104" stroke="#f0b956" stroke-width="3.2"/>
      <polygon points="505,110 498,98 512,98" fill="#f0b956" stroke="none"/>
      <text x="562" y="88" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "指尖一压 ↓" : "Finger push ↓"}</text>

      <!-- Flattening umbrella blades -->
      <path d="M428 118 Q464 142 486 132" stroke="#4ae8c6" stroke-width="7"/>
      <path d="M582 118 Q546 142 524 132" stroke="#4ae8c6" stroke-width="7"/>
      <path d="M505 138 L505 194" stroke="#4ae8c6" stroke-width="3" stroke-dasharray="5 3"/>
      <polygon points="505,200 499,188 511,188" fill="#4ae8c6" stroke="none"/>

      <text x="505" y="220" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "PIEZO2 纳米小伞被压平 → 弹开离子孔" : "PIEZO2 nano-dome flattens → pore opens"}</text>
      <text x="505" y="238" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "正电荷涌入，瞬间给大脑发触觉电报" : "Ions rush in and fire a touch signal!"}</text>
    `,
    "图解：左为热痛离子门 TRPV1——超过 43°C 或遇到辣椒素都会开门报「烫」；右为触觉纳米小伞 PIEZO2——一按变平就弹开小孔发触觉电信号",
    "Diagram: Left — TRPV1 opens for both real heat (>43°C) and chili; Right — pressing skin flattens the PIEZO2 dome to let touch ions rush in"),

    "medicine-2025": () => wrap(`
      ${stepPill(28, 30, "1", zh ? "基因总开关启动" : "Master switch ON", "var(--accent)")}
      ${stepPill(236, 30, "2", zh ? "派出免疫「维和队员」" : "Treg peacekeeper cell", "#4ae8c6")}
      ${stepPill(458, 30, "3", zh ? "分清敌我，绝不误伤" : "Protects you, fights germs", "#f0b956")}

      <rect x="26" y="76" width="144" height="106" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="98" y="118" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="14" font-weight="700">FOXP3</text>
      <text x="98" y="142" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "主控基因打开" : "Control gene ON"}</text>
      <text x="98" y="162" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "缺它就失去刹车" : "Missing = no brake"}</text>

      <path d="M178 128 L220 128" stroke="var(--accent)" stroke-width="2.4"/><polygon points="224,128 213,122 213,134" fill="var(--accent)" stroke="none"/>

      <circle cx="294" cy="128" r="58" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="2.4"/>
      <text x="294" y="122" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="14" font-weight="700">Treg</text>
      <text x="294" y="144" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "调节性 T 细胞" : "Peacekeeper"}</text>
      <text x="294" y="162" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="9.5">${zh ? "随身巡逻喊停" : "Calms friendly fire"}</text>

      <path d="M356 106 L432 82" stroke="#4ae8c6" stroke-width="2.4"/><polygon points="436,80 424,78 428,89" fill="#4ae8c6" stroke="none"/>
      <rect x="442" y="54" width="214" height="66" rx="10" fill="var(--surface)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="549" y="82" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12" font-weight="700">${zh ? "护住自己的健康器官" : "Protects your own organs"}</text>
      <text x="549" y="104" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "叫停「自己打自己」的误伤" : "Stops immune friendly fire"}</text>

      <path d="M356 150 L432 174" stroke="#f0b956" stroke-width="2.4"/><polygon points="436,176 428,167 424,178" fill="#f0b956" stroke="none"/>
      <rect x="442" y="140" width="214" height="66" rx="10" fill="var(--surface)" stroke="#f0b956" stroke-width="1.8"/>
      <text x="549" y="168" text-anchor="middle" fill="#f0b956" stroke="none" font-size="12" font-weight="700">${zh ? "放行免疫军团清病菌" : "Lets fighters clear germs"}</text>
      <text x="549" y="190" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "不多不少，刚好守住平衡" : "Keeps defense right in balance"}</text>

      <text x="340" y="242" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "揭开人体不攻击自己器官的秘密，助力 1 型糖尿病与器官移植新疗法" : "Explains why our immune system spares our own body—helping treat autoimmune illness"}</text>
    `,
    "图解：FOXP3 基因指挥生成「调节性 T 细胞（Treg）」，像免疫系统里的维和队员，既拦住误伤自己人，又放行消灭外来病菌",
    "Diagram: The FOXP3 gene turns on peacekeeping Treg cells that stop friendly fire on your own organs while still letting germs be cleared"),

    "medicine-2023": () => wrap(`
      <!-- Left: Unmodified mRNA triggers alarm -->
      <rect x="24" y="34" width="276" height="172" rx="10" fill="var(--surface)" stroke="#f87171" stroke-width="1.8" stroke-dasharray="5 3"/>
      ${stepPill(44, 58, "1", zh ? "普通人造 mRNA" : "Plain lab mRNA", "#f87171")}
      <path d="M56 112 Q78 96 100 112 T144 112 T188 112 T232 112" stroke="#f87171" stroke-width="3"/>
      <circle cx="144" cy="112" r="10" fill="#f87171"/><text x="144" y="116" text-anchor="middle" fill="#fff" stroke="none" font-size="10" font-weight="700">U</text>
      <text x="162" y="156" text-anchor="middle" fill="#f87171" stroke="none" font-size="12" font-weight="700">${zh ? "免疫警报拉响 → 立刻销毁！" : "Alarm rings → Destroyed!"}</text>
      <text x="162" y="182" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "细胞把它当成外来入侵病毒" : "Cells mistake it for a virus"}</text>

      <path d="M312 120 L362 120" stroke="#4ae8c6" stroke-width="2.6"/><polygon points="366,120 355,114 355,126" fill="#4ae8c6" stroke="none"/>

      <!-- Right: Swapping 1 letter (U -> Pseudouridine) -->
      <rect x="378" y="34" width="278" height="172" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="2"/>
      ${stepPill(398, 58, "2", zh ? "换掉 1 个字母（假尿苷 Ψ）" : "Swap 1 letter (Ψ)", "#4ae8c6")}
      <path d="M410 112 Q432 96 454 112 T498 112 T542 112 T586 112" stroke="#4ae8c6" stroke-width="3"/>
      <circle cx="498" cy="112" r="12" fill="#4ae8c6"/><text x="498" y="116" text-anchor="middle" fill="#071122" stroke="none" font-size="11" font-weight="700">Ψ</text>
      <text x="517" y="156" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12" font-weight="700">${zh ? "安稳过安检 → 顺利造出保护蛋白" : "Passes calmly → Makes shield protein"}</text>
      <text x="517" y="182" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "不发炎，还把产量提高了许多倍" : "No harsh swelling, huge protein boost"}</text>

      <text x="340" y="240" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "卡里科与韦斯曼坚持几十年，一个小小化学替换让现代 mRNA 疫苗成为现实" : "Karikó & Weissman swapped one chemical letter so mRNA vaccines could work safely"}</text>
    `,
    "图解：普通体外合成的 mRNA 会触发剧烈炎症被销毁；把其中一个字母 U 换成假尿苷 Ψ，就像戴上自然通行证，安稳指导细胞造出保护蛋白",
    "Diagram: Replacing one chemical letter (U → Ψ) keeps synthetic mRNA from tripping immune alarms so cells safely build protective proteins"),

    // =========================================================================
    // REMAINING 2026 / 2025 / CLASSIC SCIENCE PLATES — UPGRADED TO 680x268
    // =========================================================================

    "medicine": () => wrap(`
      ${stepPill(28, 30, "1", zh ? "把藻类光开关装进指定脑细胞" : "Add algal light switch to 1 cell type", "#38bdf8")}
      ${stepPill(372, 30, "2", zh ? "蓝光一闪，只开它不碰邻居" : "Blue flash fires ONLY that cell", "#4ae8c6")}

      <rect x="26" y="114" width="292" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--border-strong)" stroke-width="1.2"/>
      <text x="172" y="134" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "神经元细胞膜" : "Neuron membrane"}</text>
      <rect x="142" y="96" width="60" height="68" rx="10" fill="var(--bg-solid)" stroke="var(--accent)" stroke-width="2.2"/>
      <line x1="172" y1="54" x2="172" y2="92" stroke="#38bdf8" stroke-width="3.6"/>
      <polygon points="172,96 165,83 179,83" fill="#38bdf8" stroke="none"/>
      <text x="234" y="76" fill="#38bdf8" stroke="none" font-size="11.5" font-weight="700">${zh ? "470 nm 蓝光" : "470 nm blue flash"}</text>
      <text x="172" y="134" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12" font-weight="700">ChR2</text>
      <line x1="172" y1="168" x2="172" y2="212" stroke="#4ae8c6" stroke-width="2.6" stroke-dasharray="4 3"/>
      <polygon points="172,216 166,205 178,205" fill="#4ae8c6" stroke="none"/>
      <text x="172" y="236" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">${zh ? "正离子 1 毫秒涌入发电" : "Ions rush in within 1 ms"}</text>

      <path d="M362 162 L416 162 L434 74 L452 174 L470 162 L528 162 L546 74 L564 174 L582 162 L646 162" stroke="#4ae8c6" stroke-width="2.8"/>
      <text x="504" y="64" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="700">${zh ? "目标细胞毫秒级精准放电" : "Target neuron fires on cue"}</text>
      <line x1="362" y1="204" x2="646" y2="204" stroke="var(--ink-dim)" stroke-width="1.5" stroke-dasharray="5 4"/>
      <text x="504" y="228" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="11">${zh ? "没装开关的邻居细胞完全不受打扰" : "Neighbor neurons stay completely quiet"}</text>
    `,
    "图解：池塘绿藻里感光蛋白 ChR2 遇到蓝光会瞬间打开小门，让科学家用一闪光在千分之一秒内精准开关某一类脑细胞",
    "Diagram: A blue-light protein from pond algae opens an ion gate in 1 millisecond, letting scientists switch on one cell type without disturbing neighbors"),

    "chemistry": () => wrap(`
      <rect x="24" y="42" width="184" height="162" rx="10" fill="var(--surface)" stroke="var(--border-card)"/>
      ${stepPill(42, 64, "1", zh ? "左右手互相卡死" : "Mixed pairs stall", "#f87171")}
      <circle cx="88" cy="126" r="22" stroke="#4ae8c6" stroke-width="2.2"/><text x="88" y="131" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="13" font-weight="700">L</text>
      <circle cx="136" cy="126" r="22" stroke="#f87171" stroke-width="2.2" stroke-dasharray="4 3"/><text x="136" y="131" text-anchor="middle" fill="#f87171" stroke="none" font-size="13" font-weight="700">R</text>
      <text x="116" y="182" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "L+R 配对锁住，少数派先出局" : "L+R lock out the smaller side"}</text>

      <path d="M216 126 L248 126" stroke="var(--accent)" stroke-width="2.4"/><polygon points="252,126 241,120 241,132" fill="var(--accent)" stroke="none"/>

      <rect x="260" y="42" width="184" height="162" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      ${stepPill(278, 64, "2", zh ? "产物自己复制自己" : "Copies itself", "#4ae8c6")}
      <circle cx="352" cy="126" r="34" stroke="#4ae8c6" stroke-width="2.4" stroke-dasharray="6 4"/>
      <text x="352" y="131" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="13.5" font-weight="700">L → L⁺</text>
      <text x="352" y="182" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "越多的那一边复制越快" : "The winning hand multiplies"}</text>

      <path d="M452 126 L484 126" stroke="var(--accent)" stroke-width="2.4"/><polygon points="488,126 477,120 477,132" fill="var(--accent)" stroke="none"/>

      <path d="M500 194 C542 192 568 158 588 102 C600 66 620 56 654 52" stroke="#4ae8c6" stroke-width="3.2"/>
      <text x="576" y="42" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="13" font-weight="700">0.1% → 99.5%</text>
      <text x="576" y="220" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "滚雪球放大到全是一边" : "Snowballs to one mirror side"}</text>
      <text x="340" y="246" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "解释了为什么生命里的氨基酸几乎全都只选「左手」" : "Helps explain why life uses almost only left-handed amino acids"}</text>
    `,
    "图解：左右手分子配对会互相锁死，剩下多出的一点点又自己当帮手疯狂复制，把 0.1% 的微小倾斜滚雪球放大到 99.5%",
    "Diagram: Opposite mirror pairs cancel out while the tiny extra side copies itself, snowballing a 0.1% head start into 99.5% one-sided purity"),

    "literature": () => wrap(`
      <rect x="24" y="34" width="194" height="190" rx="10" fill="var(--surface)" stroke="var(--border-hair)"/>
      <text x="121" y="64" text-anchor="middle" fill="#f87171" stroke="none" font-size="12" font-weight="700">${zh ? "机器硬填空白" : "Auto-filling every gap"}</text>
      <line x1="46" y1="96" x2="196" y2="96" stroke="var(--ink-dim)" stroke-width="4.5"/>
      <line x1="46" y1="122" x2="196" y2="122" stroke="var(--ink-dim)" stroke-width="4.5"/>
      <line x1="46" y1="148" x2="180" y2="148" stroke="var(--ink-dim)" stroke-width="4.5"/>
      <text x="121" y="196" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "把残缺抹平，变成套话" : "Smooths out history into clichés"}</text>

      <rect x="242" y="34" width="194" height="190" rx="10" fill="var(--surface)" stroke="var(--border-hair)"/>
      <text x="339" y="64" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="12" font-weight="700">${zh ? "只写干巴巴考证" : "Dry footnotes only"}</text>
      <line x1="264" y1="96" x2="386" y2="96" stroke="var(--ink-dim)" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="264" y1="122" x2="404" y2="122" stroke="var(--ink-dim)" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="264" y1="148" x2="366" y2="148" stroke="var(--ink-dim)" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="339" y="196" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "准确却少了心跳感" : "Accurate, yet feels distant"}</text>

      <rect x="460" y="34" width="196" height="190" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="2"/>
      <text x="558" y="64" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12.5" font-weight="700">${zh ? "安妮·卡森：[   ] 留白" : "Anne Carson: [   ]"}</text>
      <text x="484" y="106" fill="#4ae8c6" stroke="none" font-size="14.5" font-family="monospace">[    ]</text>
      <line x1="544" y1="101" x2="634" y2="101" stroke="var(--ink)" stroke-width="2.6"/>
      <line x1="484" y1="136" x2="562" y2="136" stroke="var(--ink)" stroke-width="2.6"/>
      <text x="572" y="141" fill="#4ae8c6" stroke="none" font-size="14.5" font-family="monospace">[   ]</text>
      <text x="558" y="196" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "把空缺变成邀请想象的门" : "Silence invites you to imagine"}</text>
    `,
    "图解：面对残缺的古诗纸片，安妮·卡森不乱编补齐，而是用方括号 [   ] 诚实留白，让沉默本身成为打动读者的力量",
    "Diagram: Instead of making up missing ancient lines, Anne Carson leaves honest brackets [   ] so silence invites the reader's imagination"),

    "peace": () => wrap(`
      <rect x="26" y="54" width="176" height="148" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="114" y="110" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="13.5" font-weight="700">${zh ? "1. 保护证人" : "1. Protect"}</text>
      <text x="114" y="142" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "护住身份 · 安全作证" : "Keep witnesses safe"}</text>

      <path d="M210 128 L244 128" stroke="var(--accent)" stroke-width="2.4"/><polygon points="248,128 237,122 237,134" fill="var(--accent)" stroke="none"/>

      <rect x="256" y="54" width="176" height="148" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="344" y="110" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="13.5" font-weight="700">${zh ? "2. 交叉核实铁证" : "2. Solid proof"}</text>
      <text x="344" y="142" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "不用传闻 · 只用一手证据" : "Check every primary record"}</text>

      <path d="M440 128 L474 128" stroke="#4ae8c6" stroke-width="2.4"/><polygon points="478,128 467,122 467,134" fill="#4ae8c6" stroke="none"/>

      <rect x="486" y="54" width="168" height="148" rx="10" fill="var(--surface)" stroke="#f0b956" stroke-width="2"/>
      <text x="570" y="110" text-anchor="middle" fill="#f0b956" stroke="none" font-size="13.5" font-weight="700">${zh ? "3. 写进国际法" : "3. Lasting law"}</text>
      <text x="570" y="142" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "补齐盲区 · 长久保护普通人" : "Sets clear rules for all"}</text>
    `,
    "图解：保护证人安全、用一手记录反复核实证据、最后形成经得起检验的国际判例，让正义真正落到实处",
    "Diagram: Protecting witnesses and verifying first-hand facts builds lasting international rules that protect ordinary people"),

    "economics": () => wrap(`
      <rect x="24" y="64" width="182" height="122" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="115" y="114" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5" font-weight="700">${zh ? "央行说清稳定规则" : "Clear, steady rule"}</text>
      <text x="115" y="142" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "公开承诺 · 说到做到" : "Say what you will do"}</text>

      <path d="M214 125 L248 125" stroke="var(--accent)" stroke-width="2.4"/><polygon points="252,125 241,119 241,131" fill="var(--accent)" stroke="none"/>

      <rect x="260" y="64" width="182" height="122" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="351" y="114" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12.5" font-weight="700">${zh ? "普通家庭心里有底" : "Families stay calm"}</text>
      <text x="351" y="142" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "不怕乱涨价 · 不跟风囤货" : "No panic buying or hoarding"}</text>

      <path d="M450 125 L484 125" stroke="#4ae8c6" stroke-width="2.4"/><polygon points="488,125 477,119 477,131" fill="#4ae8c6" stroke="none"/>

      <path d="M500 72 Q532 178 566 118 T654 126" stroke="#4ae8c6" stroke-width="3"/>
      <line x1="500" y1="126" x2="654" y2="126" stroke="var(--ink-dim)" stroke-dasharray="5 3"/>
      <text x="576" y="210" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12" font-weight="700">${zh ? "物价稳稳回到 2% 目标" : "Prices glide back to 2%"}</text>
    `,
    "图解：当央行把政策规则说清并说到做到，普通家庭对未来心里有底，不再恐慌囤货，物价反而更容易平稳下来",
    "Diagram: When central banks explain clear rules and stick to them, families stop panic buying and prices settle down smoothly"),

    "chemistry-2024": () => wrap(`
      ${stepPill(28, 30, "1", zh ? "一串氨基酸「字母链」" : "1D amino-acid chain", "var(--ink)")}
      ${stepPill(358, 30, "2", zh ? "秒算 3D 折叠形状，还能从零造新蛋白" : "Predict 3D fold & design brand-new proteins", "#4ae8c6")}

      <path d="M36 134 Q78 96 120 134 T204 134" stroke="var(--ink-soft)" stroke-width="3"/>
      <circle cx="52" cy="122" r="7" fill="#38bdf8"/><circle cx="104" cy="124" r="7" fill="#f87171"/>
      <circle cx="154" cy="144" r="7" fill="#4ade80"/><circle cx="196" cy="134" r="7" fill="#f0b956"/>
      <text x="120" y="186" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11.5">${zh ? "像一串写满化学字母的珠链" : "A flat string of chemical beads"}</text>

      <path d="M226 132 L292 132" stroke="#4ae8c6" stroke-width="2.6"/><polygon points="296,132 284,126 284,138" fill="#4ae8c6" stroke="none"/>
      <text x="260" y="114" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">AlphaFold2</text>

      <path d="M336 168 C336 74 416 62 436 126 C456 188 512 182 524 102 C536 62 590 78 590 148 C590 186 632 178 650 110" stroke="#4ae8c6" stroke-width="3.6"/>
      <circle cx="436" cy="126" r="40" stroke="#f0b956" stroke-opacity="0.4" stroke-dasharray="4 4"/>
      <text x="492" y="218" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12" font-weight="700">${zh ? "形状决定功能：算清折叠，就像拿到了生命零件说明书" : "Shape decides what a protein does—cracking a 50-year puzzle"}</text>
    `,
    "图解：蛋白质只有折成正确的 3D 立体形状才能工作；AI 帮科学家秒算折叠形状，也能反向从零设计自然界没有的新蛋白",
    "Diagram: Proteins work by folding into exact 3D shapes—AI now predicts those folds in minutes and helps design brand-new ones"),

    "medicine-2018": () => wrap(`
      <circle cx="164" cy="134" r="56" fill="var(--accent-soft)" stroke="#38bdf8" stroke-width="2.4"/>
      <text x="164" y="130" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="13" font-weight="700">${zh ? "免疫 T 细胞" : "Immune T cell"}</text>
      <text x="164" y="150" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "人体巡逻兵" : "Body's patrol"}</text>

      <rect x="242" y="114" width="118" height="40" rx="8" fill="var(--bg-solid)" stroke="#f87171" stroke-width="2"/>
      <text x="301" y="139" text-anchor="middle" fill="#f87171" stroke="none" font-size="11.5" font-weight="700">PD-1 / CTLA-4</text>

      <line x1="301" y1="54" x2="301" y2="108" stroke="#4ae8c6" stroke-width="3"/>
      <polygon points="301,112 294,100 308,100" fill="#4ae8c6" stroke="none"/>
      <text x="301" y="42" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12.5" font-weight="700">${zh ? "抗体挡住「假刹车」！" : "Antibody blocks the fake brake!"}</text>

      <path d="M374 134 L468 134" stroke="#4ae8c6" stroke-width="3"/><polygon points="474,134 461,127 461,141" fill="#4ae8c6" stroke="none"/>

      <circle cx="552" cy="134" r="52" fill="var(--surface)" stroke="var(--ink-dim)" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="552" y="130" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5" font-weight="700">${zh ? "癌细胞" : "Tumor cell"}</text>
      <text x="552" y="150" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "重新被认出清除" : "Spotted & cleared"}</text>

      <text x="340" y="236" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "癌细胞会偷按 T 细胞的刹车键；松开刹车，让自己的免疫系统亲自上阵" : "Tumors press your T cells' brake; blocking that brake lets your own immune system fight back"}</text>
    `,
    "图解：免疫检查点疗法不是直接毒杀肿瘤，而是挡住癌细胞偷按的「安全刹车」，唤醒人体自己的 T 细胞反击",
    "Diagram: Instead of attacking tumors directly, checkpoint drugs stop cancer cells from pressing your immune system's brake"),

    "literature-2025": () => wrap(`
      <path d="M36 134 C86 64 146 204 204 134 C262 64 322 204 380 134 C438 64 498 204 556 134 C594 88 626 112 648 134" stroke="var(--accent)" stroke-width="3.2"/>
      <circle cx="204" cy="134" r="6" fill="#4ae8c6"/><circle cx="380" cy="134" r="6" fill="#4ae8c6"/><circle cx="556" cy="134" r="6" fill="#4ae8c6"/>
      <text x="340" y="48" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="13" font-weight="700">${zh ? "像呼吸一样连绵不断的长句，在喧嚣里让人静下来" : "Long, flowing sentences that slow down a noisy world"}</text>
      <text x="340" y="226" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12" font-weight="600">${zh ? "直面不安的时代，依然相信艺术能安顿人心" : "Even in uneasy times, steady storytelling keeps human spirit alive"}</text>
    `,
    "图解：克拉斯诺霍尔卡伊用音乐旋涡般连绵不绝的长句，在躁动时代守住专注阅读与艺术的力量",
    "Diagram: Krasznahorkai uses long, musical sentences to hold a reader's focus and affirm the power of art in hard times"),

    "peace-2025": () => wrap(`
      <rect x="26" y="54" width="174" height="142" rx="10" fill="var(--surface)" stroke="var(--accent)"/>
      <text x="113" y="108" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">${zh ? "1. 留住原始票单" : "1. Keep paper tallies"}</text>
      <text x="113" y="138" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "每个站点公开留存副本" : "Every station saves a copy"}</text>

      <path d="M208 125 L242 125" stroke="var(--accent)" stroke-width="2.4"/><polygon points="246,125 235,119 235,131" fill="var(--accent)" stroke="none"/>

      <rect x="254" y="54" width="174" height="142" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="341" y="108" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">${zh ? "2. 大家一起复核" : "2. Open check"}</text>
      <text x="341" y="138" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "公开数字，人人能验算" : "Anyone can double-check"}</text>

      <path d="M436 125 L470 125" stroke="#4ae8c6" stroke-width="2.4"/><polygon points="474,125 463,119 463,131" fill="#4ae8c6" stroke="none"/>

      <rect x="482" y="54" width="172" height="142" rx="10" fill="var(--surface)" stroke="#4ae8c6" stroke-width="2"/>
      <text x="568" y="108" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="13" font-weight="700">${zh ? "3. 和平解决分歧" : "3. Peaceful path"}</text>
      <text x="568" y="138" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "用公开证据替代冲突" : "Open proof instead of fights"}</text>
    `,
    "图解：把每一张原始票单留底、公开验算，用看得见的证据和平化解分歧",
    "Diagram: Saving paper tallies so everyone can check the math keeps public change peaceful"),

    "economics-2025": () => wrap(`
      <rect x="24" y="50" width="194" height="150" rx="10" fill="var(--surface)" stroke="var(--accent)"/>
      <text x="121" y="88" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12.5" font-weight="700">${zh ? "莫基尔：懂原理 × 会动手" : "Mokyr: Science × Makers"}</text>
      <text x="121" y="122" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "科学家解释「为什么」" : "Science explains WHY"}</text>
      <text x="121" y="148" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "工匠改良「怎么造」" : "Makers improve HOW"}</text>

      <path d="M226 125 L256 125" stroke="var(--accent)" stroke-width="2.4"/><polygon points="260,125 249,119 249,131" fill="var(--accent)" stroke="none"/>

      <rect x="268" y="50" width="194" height="150" rx="10" fill="var(--accent-soft)" stroke="#f0b956"/>
      <text x="365" y="88" text-anchor="middle" fill="#f0b956" stroke="none" font-size="12.5" font-weight="700">${zh ? "阿吉翁 & 豪伊特：以新换旧" : "Better ideas take over"}</text>
      <text x="365" y="122" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "好发明替代旧工具" : "New tech beats old"}</text>
      <text x="365" y="148" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "鼓励研发 · 不让大厂锁死" : "Reward new ideas, stay open"}</text>

      <path d="M470 125 L498 125" stroke="#4ae8c6" stroke-width="2.4"/><polygon points="502,125 491,119 491,131" fill="#4ae8c6" stroke="none"/>

      <path d="M510 198 L564 192 Q598 184 618 134 T654 56" stroke="#4ae8c6" stroke-width="3.4"/>
      <text x="580" y="226" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12" font-weight="700">${zh ? "打破两千年停滞！" : "Lasting growth!"}</text>
    `,
    "图解：科学家和工匠互相启发，再加上公平竞争让更好的新发明不断接棒，这就是人类近两百年持续进步的引擎",
    "Diagram: Scientists and makers learning from each other—plus fair space for better ideas to replace old ones—keeps living standards rising"),

    "chemistry-2022": () => wrap(`
      <circle cx="142" cy="130" r="60" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="142" y="135" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="13" font-weight="700">${zh ? "活体细胞" : "Living cell"}</text>

      <path d="M202 130 L264 130" stroke="#4ae8c6" stroke-width="3.2"/>
      <rect x="264" y="112" width="48" height="36" rx="6" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="2.2"/>
      <text x="288" y="135" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">N₃</text>

      <text x="352" y="118" text-anchor="middle" fill="#f0b956" stroke="none" font-size="14" font-weight="700">${zh ? "咔哒扣上!" : "CLICK!"}</text>
      <text x="352" y="140" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "不用有毒铜" : "Zero toxic copper"}</text>

      <polygon points="396,130 418,112 444,118 444,142 418,148" fill="var(--bg-solid)" stroke="#f0b956" stroke-width="2.2"/>
      <path d="M444 130 L504 130" stroke="#f0b956" stroke-width="3.2"/>

      <circle cx="554" cy="130" r="44" fill="#4ade80" fill-opacity="0.22" stroke="#4ade80" stroke-width="2.4"/>
      <text x="554" y="135" text-anchor="middle" fill="#4ade80" stroke="none" font-size="12.5" font-weight="700">${zh ? "发光标签" : "Glow tag"}</text>

      <text x="340" y="232" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5">${zh ? "像分子安全带扣，在活细胞里「咔哒」扣上荧光灯，又不伤害细胞正常工作" : "Like a tiny seat-belt buckle that snaps a glow tag onto a living cell without hurting it"}</text>
    `,
    "图解：点击化学像分子世界的乐高安全带扣——升级成无铜版本后，甚至能在活生生的细胞里「咔哒」挂上发光标签",
    "Diagram: Click chemistry snaps molecules together like buckles; the copper-free version works safely right inside living cells"),

    "medicine-2024": () => wrap(`
      <rect x="34" y="76" width="144" height="90" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="106" y="114" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5" font-weight="700">${zh ? "同一份 DNA" : "Same DNA"}</text>
      <text x="106" y="140" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "脑细胞与肌细胞一样" : "Brain & muscle match"}</text>

      <path d="M186 121 L240 121" stroke="var(--accent)" stroke-width="2.4"/><polygon points="244,121 233,115 233,127" fill="var(--accent)" stroke="none"/>

      <rect x="252" y="102" width="194" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="349" y="126" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="700">${zh ? "mRNA（造蛋白图纸）" : "mRNA (recipe)"}</text>

      <rect x="328" y="46" width="114" height="32" rx="16" fill="#4ae8c6" fill-opacity="0.22" stroke="#4ae8c6" stroke-width="2"/>
      <text x="385" y="67" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">microRNA (22)</text>
      <path d="M385 78 L385 98" stroke="#4ae8c6" stroke-width="2.4"/>

      <path d="M454 121 L506 121" stroke="#f0b956" stroke-width="2.4"/><polygon points="510,121 499,115 499,127" fill="#f0b956" stroke="none"/>

      <rect x="518" y="72" width="132" height="98" rx="10" fill="var(--surface)" stroke="#f0b956" stroke-width="1.8"/>
      <text x="584" y="114" text-anchor="middle" fill="#f0b956" stroke="none" font-size="12.5" font-weight="700">${zh ? "像音量旋钮" : "Volume dial"}</text>
      <text x="584" y="140" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "调小或关掉蛋白" : "Turns protein down"}</text>

      <text x="340" y="226" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5">${zh ? "只长 22 个字母的微小 RNA 贴到图纸上，决定每个器官该造多少蛋白" : "Tiny 22-letter microRNAs act like dimmers so each organ builds only what it needs"}</text>
    `,
    "图解：全身细胞拿着同一套 DNA，为什么长出不同器官？因为 22 个字母长的 microRNA 像音量旋钮一样精准调节蛋白产量",
    "Diagram: Every cell carries the same DNA—tiny 22-letter microRNAs act like volume dials to decide how much protein each organ makes"),

    "medicine-2022": () => wrap(`
      <rect x="26" y="64" width="166" height="114" rx="10" fill="var(--surface)" stroke="#f0b956" stroke-width="1.8"/>
      <text x="109" y="108" text-anchor="middle" fill="#f0b956" stroke="none" font-size="12.5" font-weight="700">${zh ? "4 万年前洞穴指骨" : "40,000-yr bone"}</text>
      <text x="109" y="138" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "99% 细菌 + 1% 古碎段" : "99% microbes · 1% old DNA"}</text>

      <path d="M200 121 L240 121" stroke="var(--accent)" stroke-width="2.4"/><polygon points="244,121 233,115 233,127" fill="var(--accent)" stroke="none"/>

      <rect x="252" y="54" width="176" height="134" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="340" y="96" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12.5" font-weight="700">${zh ? "超洁净室拼古基因" : "Clean-room DNA"}</text>
      <text x="340" y="126" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "尼安德特人 + 丹尼索瓦人" : "Neanderthal & Denisovan"}</text>
      <text x="340" y="152" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "剔除现代人手印污染" : "Strips out modern germs"}</text>

      <path d="M436 121 L476 121" stroke="#4ae8c6" stroke-width="2.4"/><polygon points="480,121 469,115 469,127" fill="#4ae8c6" stroke="none"/>

      <rect x="488" y="64" width="166" height="114" rx="10" fill="var(--surface)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="571" y="108" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12.5" font-weight="700">${zh ? "活在今天人类身上" : "Inside us today"}</text>
      <text x="571" y="138" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "1%–4% 基因 · 帮人抗高原缺氧" : "1–4% DNA · high-altitude gene"}</text>

      <text x="340" y="232" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "证明现代人祖先走出非洲后，曾与已灭绝的古人类表亲相遇并留下基因礼物" : "Proved our ancestors met ancient human cousins and inherited helpful genes from them"}</text>
    `,
    "图解：帕博在超洁净室里从 4 万年前的碎骨中读出古人类 DNA，发现他们的一部分基因至今仍活在现代人身体里",
    "Diagram: Pääbo pulled clean ancient DNA from 40,000-year-old bone fragments and found pieces of our ancient cousins still inside us"),

    "chemistry-2021": () => wrap(`
      <rect x="26" y="64" width="166" height="122" rx="10" fill="var(--surface)" stroke="var(--border-card)"/>
      <text x="109" y="112" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="12">${zh ? "过去：昂贵重金属" : "Before: Toxic metals"}</text>
      <text x="109" y="140" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="10.5">${zh ? "或娇气的大个子酶" : "or fragile giant enzymes"}</text>

      <path d="M200 125 L246 125" stroke="var(--accent)" stroke-width="2.4"/><polygon points="250,125 239,119 239,131" fill="var(--accent)" stroke="none"/>

      <circle cx="340" cy="125" r="64" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="2.4"/>
      <text x="340" y="118" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="13" font-weight="700">${zh ? "绿色有机小分子" : "Tiny organic helper"}</text>
      <text x="340" y="142" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "比如一颗普通脯氨酸" : "like simple proline"}</text>

      <path d="M412 125 L466 125" stroke="#4ae8c6" stroke-width="2.6"/><polygon points="470,125 459,119 459,131" fill="#4ae8c6" stroke="none"/>

      <rect x="478" y="64" width="176" height="122" rx="10" fill="var(--surface)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="566" y="112" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12.5" font-weight="700">${zh ? "精准只造「那一只手」" : "Pure one-sided drug"}</text>
      <text x="566" y="140" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "干净 · 便宜 · 无重金属" : "Clean · cheap · metal-free"}</text>
    `,
    "图解：科学家发现一颗小巧环保的有机分子也能当模板，帮制药厂只造出有效的那一只手镜像分子，既便宜又不留重金属",
    "Diagram: Tiny, metal-free organic molecules steer chemical reactions cleanly to build only the useful mirror-image side of a medicine"),

    "medicine-2020": () => wrap(`
      <rect x="26" y="60" width="174" height="130" rx="10" fill="var(--surface)" stroke="#f0b956" stroke-width="1.8"/>
      <text x="113" y="106" text-anchor="middle" fill="#f0b956" stroke="none" font-size="12.5" font-weight="700">${zh ? "1. 锁定神秘凶手" : "1. Spot the mystery"}</text>
      <text x="113" y="138" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "不是甲肝也不是乙肝" : "Neither Hep A nor Hep B"}</text>

      <path d="M208 125 L244 125" stroke="var(--accent)" stroke-width="2.4"/><polygon points="248,125 237,119 237,131" fill="var(--accent)" stroke="none"/>

      <rect x="256" y="54" width="176" height="142" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="344" y="98" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12.5" font-weight="700">${zh ? "2. 抗体「钓鱼」抓基因" : "2. Fish out its genes"}</text>
      <text x="344" y="128" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "从百万碎片里钓出" : "Patient antibodies catch"}</text>
      <text x="344" y="150" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "养不活的丙肝病毒" : "hidden Hepatitis C DNA"}</text>

      <path d="M440 125 L476 125" stroke="#4ae8c6" stroke-width="2.4"/><polygon points="480,125 469,119 469,131" fill="#4ae8c6" stroke="none"/>

      <rect x="488" y="60" width="166" height="130" rx="10" fill="var(--surface)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="571" y="106" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12.5" font-weight="700">${zh ? "3. 安全验血 + 治愈" : "3. Safe blood & cure"}</text>
      <text x="571" y="138" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "输血安全 · 95%+ 可治愈" : "Safe blood · 95%+ cured"}</text>
    `,
    "图解：三位科学家接力找出藏在血液里的丙肝病毒，让全球输血筛查变得安全，还催生了能直接吃药治好的特效药",
    "Diagram: Three scientists tracked down the hidden Hepatitis C virus—making blood supplies safe and leading to cures for millions"),

    "medicine-2019": () => wrap(`
      <rect x="24" y="34" width="302" height="182" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
      <text x="175" y="64" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12.5" font-weight="700">${zh ? "氧气充足时（平时）" : "Plenty of oxygen"}</text>
      <rect x="46" y="92" width="104" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="98" y="119" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="700">HIF + O₂</text>
      <path d="M158 114 L196 114" stroke="#f87171" stroke-width="2.4"/><polygon points="200,114 189,108 189,120" fill="#f87171" stroke="none"/>
      <rect x="206" y="92" width="100" height="44" rx="8" fill="#f87171" fill-opacity="0.18" stroke="#f87171"/>
      <text x="256" y="119" text-anchor="middle" fill="#f87171" stroke="none" font-size="11.5" font-weight="700">${zh ? "立刻拆毁" : "Shredded"}</text>
      <text x="175" y="182" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="11">${zh ? "边造边拆，随时准备紧急响应" : "Built and recycled on standby"}</text>

      <rect x="352" y="34" width="304" height="182" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="2"/>
      <text x="504" y="64" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12.5" font-weight="700">${zh ? "氧气变少时（上高原 / 冲刺）" : "Low oxygen (high mountain / sprint)"}</text>
      <rect x="372" y="92" width="102" height="44" rx="8" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="423" y="119" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">${zh ? "HIF 活下来!" : "HIF survives!"}</text>
      <path d="M482 114 L520 114" stroke="#4ae8c6" stroke-width="2.6"/><polygon points="524,114 513,108 513,120" fill="#4ae8c6" stroke="none"/>
      <rect x="530" y="88" width="106" height="52" rx="8" fill="#4ae8c6" fill-opacity="0.2" stroke="#4ae8c6"/>
      <text x="583" y="111" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "冲进细胞核" : "Enters core"}</text>
      <text x="583" y="129" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "开启 300+ 基因" : "300+ genes ON"}</text>
      <text x="504" y="182" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "立刻多造红细胞和新血管抢救氧气" : "Makes extra red blood cells & vessels"}</text>
    `,
    "图解：细胞里藏着一个聪明的氧气感应器——平时有氧就立刻拆掉 HIF 蛋白；一旦缺氧，拆毁停下，HIF 冲进细胞核启动应急方案",
    "Diagram: Cells sense oxygen with a clever protein called HIF—shredded whenever air is plenty, but saved the second oxygen drops to launch 300+ rescue genes"),

    "chemistry-2018": () => wrap(`
      <circle cx="186" cy="134" r="68" stroke="#4ae8c6" stroke-width="2.6" stroke-dasharray="12 6"/>
      <rect x="118" y="34" width="136" height="32" rx="8" fill="var(--bg-solid)" stroke="var(--accent)"/>
      <text x="186" y="55" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11" font-weight="700">${zh ? "1. 给基因一点随机变化" : "1. Tiny random changes"}</text>
      <rect x="234" y="118" width="108" height="32" rx="8" fill="var(--bg-solid)" stroke="#f0b956"/>
      <text x="288" y="139" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "2. 挑出最强那颗" : "2. Pick the winner"}</text>
      <rect x="116" y="198" width="140" height="32" rx="8" fill="var(--bg-solid)" stroke="#4ae8c6"/>
      <text x="186" y="219" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "3. 多轮重复 → 强 256 倍" : "3. Repeat → 256× better"}</text>
      <text x="186" y="138" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12" font-weight="700">${zh ? "试管里的进化" : "Test-tube evolution"}</text>

      <line x1="364" y1="30" x2="364" y2="236" stroke="var(--border-card)" stroke-dasharray="4 4"/>

      <rect x="394" y="64" width="260" height="136" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="524" y="102" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">${zh ? "病毒外壳「挂样本」选新药" : "Virus shells test billions of drugs"}</text>
      <text x="524" y="136" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5">${zh ? "把上亿种候选抗体挂在微小病毒外" : "Tiny harmless viruses display antibodies"}</text>
      <text x="524" y="168" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">${zh ? "→ 像磁铁一样吸出最准的抗体药" : "→ Pulls out the exact medicine needed"}</text>
    `,
    "图解：把自然界的「物竞天择」搬进试管，几周就能进化出环保高效的工业酶，还能用微小病毒外壳快速挑出救命抗体药",
    "Diagram: Putting Darwin's evolution inside a test tube breeds greener enzymes in weeks and lets harmless viruses fish out exact antibody medicines"),

    "medicine-2017": () => wrap(`
      <circle cx="340" cy="134" r="78" stroke="var(--accent)" stroke-width="2.6" stroke-dasharray="14 6"/>
      <rect x="246" y="24" width="188" height="36" rx="8" fill="var(--bg-solid)" stroke="#f0b956" stroke-width="2"/>
      <text x="340" y="47" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11.5" font-weight="700">${zh ? "晚上：PER 蛋白越积越多" : "Night: PER protein builds up"}</text>

      <rect x="444" y="114" width="212" height="42" rx="8" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="2"/>
      <text x="550" y="140" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">${zh ? "进细胞核 → 关掉自己的开关" : "Enters core → turns itself OFF"}</text>

      <rect x="246" y="206" width="188" height="36" rx="8" fill="var(--bg-solid)" stroke="var(--accent)" stroke-width="2"/>
      <text x="340" y="229" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="11.5" font-weight="700">${zh ? "白天：旧 PER 慢慢拆光" : "Day: Old PER breaks down"}</text>

      <rect x="24" y="114" width="212" height="42" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
      <text x="130" y="140" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="700">${zh ? "开关重新弹开 → 新一天开始" : "Switch flips ON → next 24h"}</text>

      <text x="340" y="141" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="18" font-weight="700">24 h</text>
    `,
    "图解：为什么不看表也会困？每个细胞里都有一套 PER 蛋白发条：晚上越积越多后自己关掉开关，白天拆光又自动重启，刚好一圈 24 小时",
    "Diagram: Every cell runs a 24-hour clock—PER protein piles up at night, turns off its own switch, fades by day, and restarts the next evening"),

    "chemistry-2017": () => wrap(`
      <rect x="24" y="54" width="186" height="148" rx="10" fill="var(--surface)" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="117" y="96" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="12.5" font-weight="700">${zh ? "1. 秒冻成透明玻璃冰" : "1. Flash-freeze to glass"}</text>
      <text x="117" y="128" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "冻得太快，水来不及结冰刺" : "Too fast for sharp ice"}</text>
      <text x="117" y="156" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "完好保住活分子原貌" : "Keeps molecules intact"}</text>

      <path d="M218 128 L248 128" stroke="var(--accent)" stroke-width="2.4"/><polygon points="252,128 241,122 241,134" fill="var(--accent)" stroke="none"/>

      <rect x="256" y="54" width="186" height="148" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="349" y="96" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="12.5" font-weight="700">${zh ? "2. 模糊剪影拼 3D 图" : "2. Build a 3D map"}</text>
      <text x="349" y="128" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "合起成千上万张暗照片" : "Blends thousands of faint"}</text>
      <text x="349" y="156" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "算出清晰立体结构" : "2D shadows into sharp 3D"}</text>

      <path d="M450 128 L480 128" stroke="#4ae8c6" stroke-width="2.4"/><polygon points="484,128 473,122 473,134" fill="#4ae8c6" stroke="none"/>

      <rect x="488" y="54" width="168" height="148" rx="10" fill="var(--surface)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="572" y="96" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="12.5" font-weight="700">${zh ? "3. 看清每个原子" : "3. See every atom"}</text>
      <text x="572" y="128" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11">${zh ? "给病毒与蛋白拍高清照" : "Crisp photos of viruses"}</text>
      <text x="572" y="156" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10.5" font-weight="700">Cryo-EM</text>
    `,
    "图解：冷冻电镜（Cryo-EM）把含水分子瞬间冻成透明玻璃冰，再把上万张弱光剪影拼成原子级 3D 高清照片",
    "Diagram: Cryo-EM flash-freezes watery molecules into smooth glass ice and blends thousands of faint shadows into crisp atomic 3D pictures"),

    "chemistry-2012": () => wrap(`
      <!-- Top Step 1 -> 2 -> 3 guide -->
      ${stepPill(26, 26, "1", zh ? "膜外信号靠近" : "Outside signal arrives", "#f0b956")}
      ${stepPill(218, 26, "2", zh ? "7 次跨膜门铃变形" : "7-loop GPCR shifts shape", "#4ae8c6")}
      ${stepPill(458, 26, "3", zh ? "唤醒门内 G 蛋白" : "G protein relays inside", "#38bdf8")}

      <!-- Cell membrane wall band -->
      <rect x="24" y="102" width="632" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--border-strong)" stroke-width="1.4"/>
      <line x1="24" y1="127" x2="656" y2="127" stroke="var(--border-card)" stroke-dasharray="5 4"/>
      <text x="86" y="76" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5" font-weight="700">${zh ? "细胞外（房门外）" : "Outside cell"}</text>
      <text x="86" y="131" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11" font-weight="700">${zh ? "细胞膜房门" : "Cell membrane"}</text>
      <text x="86" y="182" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5" font-weight="700">${zh ? "细胞内（房门内）" : "Inside cell"}</text>

      <!-- Outside hormone signal docking into pocket -->
      <rect x="230" y="48" width="96" height="24" rx="12" fill="#f0b956" fill-opacity="0.22" stroke="#f0b956" stroke-width="1.8"/>
      <text x="278" y="64" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10.5" font-weight="700">${zh ? "激素信号" : "Hormone"}</text>
      <path d="M278 74 L278 88" stroke="#f0b956" stroke-width="2.4"/>
      <polygon points="278,93 272,84 284,84" fill="#f0b956" stroke="none"/>

      <!-- 7-pass transmembrane serpentine GPCR ribbon (exact 7 passes: N-terminus outside -> C-tail inside) -->
      <path d="M164 82 Q180 82 180 96 L180 164 C180 174 208 174 208 164 L208 92 C208 82 236 82 236 92 L236 164 C236 174 264 174 264 164 L264 98 C264 90 292 90 292 98 L292 164 C292 174 320 174 320 164 L320 92 C320 82 348 82 348 92 L348 164 C348 178 360 188 374 192" stroke="#4ae8c6" stroke-width="3.4"/>
      <!-- 7 cylinder bars highlighting the 7 transmembrane helices -->
      <rect x="174" y="106" width="12" height="42" rx="5" fill="#4ae8c6" fill-opacity="0.32" stroke="#4ae8c6" stroke-width="1.6"/>
      <rect x="202" y="106" width="12" height="42" rx="5" fill="#4ae8c6" fill-opacity="0.32" stroke="#4ae8c6" stroke-width="1.6"/>
      <rect x="230" y="106" width="12" height="42" rx="5" fill="#4ae8c6" fill-opacity="0.32" stroke="#4ae8c6" stroke-width="1.6"/>
      <rect x="258" y="106" width="12" height="42" rx="5" fill="#4ae8c6" fill-opacity="0.32" stroke="#4ae8c6" stroke-width="1.6"/>
      <rect x="286" y="106" width="12" height="42" rx="5" fill="#4ae8c6" fill-opacity="0.32" stroke="#4ae8c6" stroke-width="1.6"/>
      <rect x="314" y="106" width="12" height="42" rx="5" fill="#4ae8c6" fill-opacity="0.32" stroke="#4ae8c6" stroke-width="1.6"/>
      <rect x="342" y="106" width="12" height="42" rx="5" fill="#f0b956" fill-opacity="0.32" stroke="#f0b956" stroke-width="1.8"/>
      <text x="180" y="131" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="8.5" font-weight="700">1</text>
      <text x="208" y="131" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="8.5" font-weight="700">2</text>
      <text x="236" y="131" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="8.5" font-weight="700">3</text>
      <text x="264" y="131" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="8.5" font-weight="700">4</text>
      <text x="292" y="131" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="8.5" font-weight="700">5</text>
      <text x="320" y="131" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="8.5" font-weight="700">6</text>
      <text x="348" y="131" text-anchor="middle" fill="#f0b956" stroke="none" font-size="8.5" font-weight="700">7</text>

      <!-- 3D conformational shift callout on helix 6-7 -->
      <path d="M362 127 L398 127" stroke="#f0b956" stroke-width="2.2" stroke-dasharray="3 2"/>
      <polygon points="404,127 394,122 394,132" fill="#f0b956" stroke="none"/>
      <text x="414" y="84" text-anchor="start" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "GPCR 穿膜 7 次（1–7 螺旋）" : "7-pass GPCR (Helices 1–7)"}</text>
      <text x="414" y="131" text-anchor="start" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "受激后发生三维构象变化" : "3D protein shape shifts"}</text>

      <!-- Intracellular G-protein awakened & relaying signal -->
      <rect x="374" y="176" width="108" height="38" rx="10" fill="#38bdf8" fill-opacity="0.22" stroke="#38bdf8" stroke-width="2"/>
      <text x="428" y="199" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="11.5" font-weight="700">${zh ? "G 蛋白被唤醒" : "G protein ON"}</text>

      <path d="M488 195 L518 195" stroke="#38bdf8" stroke-width="2.8"/>
      <polygon points="524,195 513,189 513,201" fill="#38bdf8" stroke="none"/>

      <rect x="528" y="176" width="128" height="38" rx="10" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="592" y="199" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "接力传话给细胞！" : "Message sent inside!"}</text>

      <!-- Explicit scientific boundary footer inside canvas -->
      <text x="340" y="248" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.2">${zh ? "科学边界：「门铃」是教学比喻，真实机制是蛋白质三维构象变化 · 2012 诺奖表彰基础信号机制（非发明减重药）" : "Boundary: 'Doorbell' is an analogy—real signaling uses 3D protein shape changes · 2012 Prize = basic mechanism"}</text>
    `,
    "图解：激素无需穿过细胞膜，只要与穿膜 7 次的 GPCR 受体结合，受体就通过三维构象变化唤醒细胞内的 G 蛋白接力传话（2012 诺贝尔化学奖）",
    "Diagram: A hormone stays outside the cell membrane, shifting the 3D shape of a 7-loop GPCR so the G protein inside relays the message (2012 Nobel Prize in Chemistry)"),

    "chemistry-1944": () => wrap(`
      ${stepPill(24, 26, "1", zh ? "慢速中子撞击铀-235" : "Slow neutron hits U-235", "#38bdf8")}
      ${stepPill(232, 26, "2", zh ? "液滴拉长成哑铃裂开" : "Liquid-drop split", "#f0b956")}
      ${stepPill(446, 26, "3", zh ? "质量亏损释放 ~200 MeV" : "Mass defect → ~200 MeV", "#4ae8c6")}

      <!-- Panel 1: Slow neutron approaching U-235 -->
      <rect x="18" y="48" width="194" height="176" rx="10" fill="var(--surface)" stroke="var(--border-card)"/>
      <circle cx="52" cy="134" r="9" fill="#38bdf8"/>
      <text x="52" y="114" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="10.5" font-weight="700">${zh ? "慢中子" : "Neutron"}</text>
      <path d="M66 134 L100 134" stroke="#38bdf8" stroke-width="2.6"/>
      <polygon points="106,134 95,128 95,140" fill="#38bdf8" stroke="none"/>
      <circle cx="152" cy="134" r="34" fill="#f0b956" fill-opacity="0.2" stroke="#f0b956" stroke-width="2.2"/>
      <text x="152" y="131" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="13" font-weight="700">U-235</text>
      <text x="152" y="148" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "重原子核" : "Heavy nucleus"}</text>
      <text x="115" y="206" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.5">${zh ? "吸收中子后变得不稳定" : "Becomes unstable on capture"}</text>

      <!-- Panel 2: Stretched dumbbell (Meitner & Frisch liquid-drop model) -->
      <rect x="226" y="48" width="204" height="176" rx="10" fill="var(--surface)" stroke="#f0b956" stroke-width="1.6"/>
      <path d="M262 114 C282 96 306 116 328 116 C350 116 374 96 394 114 C408 128 408 144 394 156 C374 174 350 154 328 154 C306 154 282 174 262 156 C248 144 248 128 262 114 Z" fill="#f0b956" fill-opacity="0.22" stroke="#f0b956" stroke-width="2.4"/>
      <text x="290" y="139" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12" font-weight="700">+</text>
      <text x="366" y="139" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12" font-weight="700">+</text>
      <path d="M306 135 L296 135 M350 135 L360 135" stroke="#f87171" stroke-width="2.2"/>
      <text x="328" y="88" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11" font-weight="700">${zh ? "质子静电斥力扯裂液滴" : "Proton repulsion snaps drop"}</text>
      <text x="328" y="192" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "迈特纳 & 弗里施物理解析" : "Meitner & Frisch physics"}</text>
      <text x="328" y="210" text-anchor="middle" fill="var(--ink-dim)" stroke="none" font-size="10">${zh ? "1939《自然》命名 fission" : "Named 'fission' (Nature 1939)"}</text>

      <!-- Panel 3: Barium + Krypton + Energy E = mc^2 -->
      <rect x="444" y="48" width="218" height="176" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.8"/>
      <circle cx="504" cy="108" r="24" fill="#4ae8c6" fill-opacity="0.25" stroke="#4ae8c6" stroke-width="2"/>
      <text x="504" y="106" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12" font-weight="700">${zh ? "钡 Ba" : "Ba"}</text>
      <text x="504" y="121" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="9">${zh ? "哈恩测出" : "Lab clue"}</text>
      <circle cx="504" cy="166" r="20" fill="#38bdf8" fill-opacity="0.24" stroke="#38bdf8" stroke-width="2"/>
      <text x="504" y="170" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="700">${zh ? "氪 Kr" : "Kr"}</text>

      <rect x="546" y="88" width="102" height="62" rx="10" fill="var(--bg-solid)" stroke="#f0b956" stroke-width="1.8"/>
      <text x="597" y="114" text-anchor="middle" fill="#f0b956" stroke="none" font-size="14" font-weight="700">E = mc²</text>
      <text x="597" y="135" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">~200 MeV</text>
      <text x="597" y="176" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "+ 2~3 个中子" : "+ 2–3 neutrons"}</text>
      <text x="553" y="208" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.2">${zh ? "比化学燃烧高百万倍量级" : "~1,000,000× denser than coal"}</text>

      <text x="340" y="248" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.2">${zh ? "科学边界：液滴模型是直观比喻 · 1944 诺奖授哈恩，迈特纳与弗里施给出物理裂变算式（109 号元素「䥑」致敬迈特纳）" : "Boundary: Liquid drop is a model · Hahn won 1944 Nobel; Meitner & Frisch solved fission physics (Element 109 honors Meitner)"}</text>
    `,
    "图解：慢中子击中铀-235 核使其拉长裂成钡与氪，极微小质量亏损经 E = mc² 放大释放约 200 MeV 能量（1944 诺贝尔化学奖）",
    "Diagram: A slow neutron splits uranium-235 into barium and krypton; a tiny mass defect converts via E = mc² into ~200 MeV of energy (1944 Nobel Prize in Chemistry)"),

    "medicine-2012": () => wrap(`
      ${stepPill(24, 26, "1", zh ? "已定型的成熟细胞" : "Mature body cell", "#f0b956")}
      ${stepPill(218, 26, "2", zh ? "4 把山中因子重启开关" : "4 Yamanaka reset switches", "#4ae8c6")}
      ${stepPill(458, 26, "3", zh ? "回到多能起点 (iPSC)" : "Pluripotent iPSC state", "#38bdf8")}

      <!-- Left: Mature skin cell in valley -->
      <rect x="18" y="48" width="182" height="174" rx="10" fill="var(--surface)" stroke="var(--border-card)"/>
      <ellipse cx="109" cy="122" rx="54" ry="26" fill="#f0b956" fill-opacity="0.18" stroke="#f0b956" stroke-width="2"/>
      <circle cx="109" cy="122" r="12" fill="#f0b956" fill-opacity="0.45" stroke="#f0b956" stroke-width="1.6"/>
      <text x="109" y="168" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5" font-weight="700">${zh ? "成熟皮肤细胞" : "Mature skin cell"}</text>
      <text x="109" y="186" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "DNA 蓝图仍在，只是" : "Full DNA intact—most"}</text>
      <text x="109" y="202" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10">${zh ? "其他基因被贴上封条" : "other genes locked off"}</text>

      <!-- Middle: 4 Yamanaka transcription factors -->
      <rect x="214" y="48" width="218" height="174" rx="10" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="1.8"/>
      <text x="323" y="74" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11" font-weight="700">${zh ? "从 24 候选基因逐一排除锁定 4 因子" : "Eliminated 24 down to 4 switches"}</text>
      <rect x="234" y="88" width="80" height="28" rx="8" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="1.5"/>
      <text x="274" y="106" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">Oct4</text>
      <rect x="332" y="88" width="80" height="28" rx="8" fill="var(--bg-solid)" stroke="#4ae8c6" stroke-width="1.5"/>
      <text x="372" y="106" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="11.5" font-weight="700">Sox2</text>
      <rect x="234" y="126" width="80" height="28" rx="8" fill="var(--bg-solid)" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="274" y="144" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="11.5" font-weight="700">Klf4</text>
      <rect x="332" y="126" width="80" height="28" rx="8" fill="var(--bg-solid)" stroke="#f0b956" stroke-width="1.5"/>
      <text x="372" y="144" text-anchor="middle" fill="#f0b956" stroke="none" font-size="11.5" font-weight="700">c-Myc</text>
      <path d="M242 184 L398 184" stroke="#4ae8c6" stroke-width="2.6"/>
      <polygon points="406,184 394,178 394,190" fill="#4ae8c6" stroke="none"/>
      <text x="323" y="206" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "重设基因开关（不改 DNA 字母）" : "Resets gene locks (same DNA)"}</text>

      <!-- Right: Versatile iPSC branching to lab disease models -->
      <rect x="446" y="48" width="216" height="174" rx="10" fill="var(--surface)" stroke="#38bdf8" stroke-width="1.6"/>
      <circle cx="512" cy="112" r="28" fill="#38bdf8" fill-opacity="0.24" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="512" y="110" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5" font-weight="700">iPSC</text>
      <text x="512" y="125" text-anchor="middle" fill="#38bdf8" stroke="none" font-size="9">${zh ? "多能状态" : "Pluripotent"}</text>

      <path d="M542 100 L574 84 M544 114 L574 114 M542 128 L574 146" stroke="#38bdf8" stroke-width="2"/>
      <rect x="578" y="72" width="72" height="22" rx="6" fill="var(--bg-solid)" stroke="var(--border-card)"/>
      <text x="614" y="87" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10">${zh ? "心肌模型" : "Heart lab"}</text>
      <rect x="578" y="103" width="72" height="22" rx="6" fill="var(--bg-solid)" stroke="var(--border-card)"/>
      <text x="614" y="118" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10">${zh ? "神经模型" : "Nerve lab"}</text>
      <rect x="578" y="134" width="72" height="22" rx="6" fill="var(--bg-solid)" stroke="var(--border-card)"/>
      <text x="614" y="149" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10">${zh ? "视网膜研究" : "Retina trial"}</text>
      <text x="554" y="186" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="10.5">${zh ? "主要用于体外疾病建模与药筛" : "Powers lab models & early trials"}</text>
      <text x="554" y="204" text-anchor="middle" fill="#f0b956" stroke="none" font-size="10">${zh ? "≠ 商业「一针逆龄抗衰」" : "≠ Unproven anti-aging shots"}</text>

      <text x="340" y="248" text-anchor="middle" fill="var(--ink-soft)" stroke="none" font-size="10.2">${zh ? "科学边界：重编程改变细胞基因开关而非「返老还童」 · 商业未获批干细胞抗衰宣传不符合 2012 诺奖科学证据" : "Boundary: Resets lab cell switches—not whole-body anti-aging · Check regulatory approval before trusting stem-cell ads"}</text>
    `,
    "图解：约翰·格登证明成熟细胞保有全套遗传蓝图；山中伸弥找到 4 个转录因子将成熟皮肤细胞重编程为诱导多能干细胞 iPSC（2012 诺贝尔生理学或医学奖）",
    "Diagram: Gurdon proved mature cells keep the full DNA manual; Yamanaka found 4 switches (Oct4, Sox2, Klf4, c-Myc) to rewind mature cells into iPSCs (2012 Nobel Prize in Medicine)")
  };

  // Clean 3-step visual strip for Humanities / Economics / Peace dossiers
  const humanitiesPlate = (leftZh, leftEn, midZh, midEn, rightZh, rightEn, capZh, capEn) => wrap(`
    <rect x="24" y="52" width="182" height="134" rx="12" fill="var(--surface)" stroke="var(--border-card)"/>
    ${stepPill(42, 76, "1", zh ? "原来遇到的问题" : "The Puzzle", "var(--ink-soft)")}
    <text x="115" y="132" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="13" font-weight="700">${zh ? leftZh : leftEn}</text>

    <path d="M214 119 L246 119" stroke="var(--accent)" stroke-width="2.4"/><polygon points="250,119 239,113 239,125" fill="var(--accent)" stroke="none"/>

    <rect x="256" y="52" width="182" height="134" rx="12" fill="var(--accent-soft)" stroke="#4ae8c6" stroke-width="2"/>
    ${stepPill(274, 76, "2", zh ? "关键新办法" : "The Breakthrough", "#4ae8c6")}
    <text x="347" y="132" text-anchor="middle" fill="#4ae8c6" stroke="none" font-size="13" font-weight="700">${zh ? midZh : midEn}</text>

    <path d="M446 119 L478 119" stroke="#4ae8c6" stroke-width="2.4"/><polygon points="482,119 471,113 471,125" fill="#4ae8c6" stroke="none"/>

    <rect x="488" y="52" width="168" height="134" rx="12" fill="var(--surface)" stroke="#f0b956" stroke-width="1.8"/>
    ${stepPill(506, 76, "3", zh ? "带来的改变" : "What Changed", "#f0b956")}
    <text x="572" y="132" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="13" font-weight="700">${zh ? rightZh : rightEn}</text>
  `, capZh, capEn, 232);

  const extra = {
    "literature-2024": () => humanitiesPlate("沉默的历史伤口", "Silent history", "克制锋利的诗意", "Clear poetic witness", "让人记住彼此的痛", "Shared human memory", "图解：韩江用安静却直击人心的诗意文字，把沉默的历史伤痛写成全世界都能感同身受的记忆", "Diagram: Han Kang uses quiet, sharp poetic stories to turn hidden pain into shared human memory"),
    "literature-2017": () => humanitiesPlate("礼貌体面的讲述者", "Polite storyteller", "细节里偷偷改口", "Tiny slips & edits", "读者自己看穿遗憾", "You spot the real truth", "图解：石黑一雄故意让主角「轻描淡写」，读者反而从字缝里自己看穿他藏了一辈子的遗憾", "Diagram: Ishiguro lets polite narrators slip up slightly so readers uncover the hidden sadness themselves"),
    "peace-2024": () => humanitiesPlate("冷冰冰的武器数字", "Cold weapon numbers", "七十年亲历者讲述", "70 years of stories", "全人类不敢碰的红线", "Global nuclear taboo", "图解：日本核爆幸存者用七十年亲身讲述提醒世界：核武器绝不能再被使用", "Diagram: Survivors told their true stories for 70 years, helping build a strong world rule against nuclear weapons"),
    "peace-2021": () => humanitiesPlate("真假难辨的谣言潮", "Flood of fake news", "独立记者交叉核实", "Independent fact-check", "守住大家能信的真相", "Facts people can trust", "图解：独立、讲证据的新闻调查帮助普通人在谣言洪流里辨清真假、守住和平", "Diagram: Fact-checked, independent reporting helps people tell truth from rumor and protects public trust"),
    "economics-2023": () => humanitiesPlate("散落两百年的旧记录", "200 years of records", "画出女性工作 U 型线", "U-shaped work curve", "看清家庭与时间难题", "Clearer family choices", "图解：戈尔丁翻遍两百年人口记录发现，女性工作比例不是直线上升，而是先降后升的 U 型曲线", "Diagram: Claudia Goldin dug through 200 years of records to show how job design shapes women's work over time"),
    "economics-2019": () => humanitiesPlate("光靠猜的帮扶办法", "Guesswork charity", "像试药一样分组实测", "Real-world group test", "把钱花在最管用的事", "Help that truly works", "图解：把医学里的分组对照实验搬进乡村学校和诊所，用真数据找出哪种帮助最管用", "Diagram: Testing real groups side by side shows which school and health programs actually help families most"),
    "economics-2024": () => humanitiesPlate("同气候的边境双城", "Twin border towns", "公平规则 vs 少数垄断", "Fair rules vs. closed", "百年后生活天差地别", "Huge prosperity gap", "图解：同样的土地和天气，为什么一边富裕一边贫穷？百年历史证明公平保护大众创造力的规则最关键", "Diagram: Same climate, different futures—centuries of history show fair rules that reward everyone's talent build lasting wealth"),
    "literature-2023": () => humanitiesPlate("心里说不出的颤动", "Feelings hard to say", "短句重复 + 留白停顿", "Simple lines & pauses", "安静里听见心里话", "Silence speaks loud", "图解：约恩·福瑟把日常短句和停顿排成音乐节奏，让说不出口的心事在安静里打动观众", "Diagram: Jon Fosse arranges simple everyday words and quiet pauses like music so unspoken feelings come through"),
    "peace-2023": () => humanitiesPlate("高墙阻隔与沉默", "Walls & forced silence", "坚持和平记录与发声", "Peaceful witness logs", "平等与尊严被世界听见", "Equal human dignity", "图解：穆罕默迪几十年坚持用和平方式记录证言，让普通人对平等与尊严的呼声传遍世界", "Diagram: Decades of peaceful reporting carry ordinary people's call for equal dignity past prison walls"),
    "literature-2022": () => humanitiesPlate("老照片与日常小事", "Old photos & daily life", "冷静真诚的白描", "Honest, plain writing", "从一个「我」照见一代人", "One life mirrors many", "图解：安妮·埃尔诺不炫耀华丽词藻，用诚实清晰的白描把个人成长写成整个时代的镜子", "Diagram: Annie Ernaux turns plain, honest snapshots of daily life into a clear mirror of a whole generation"),
    "peace-2022": () => humanitiesPlate("模糊冰冷的冲突数字", "Vague war numbers", "跨国公民逐名核查", "Verified name records", "留住事实，不让历史被抹去", "Truth & fairness", "图解：三个国家的民间团队逐一核实姓名和事实，用真实档案守住和平的底线", "Diagram: Citizen teams across three countries check real names and facts so the truth cannot be erased"),
    "economics-2022": () => humanitiesPlate("储户随时取 vs 长期贷", "Quick cash vs. long loans", "存款保险稳住人心", "Deposit insurance", "防止恐慌挤兑拖垮经济", "Safe, steady banks", "图解：说明了银行为什么怕大家同时恐慌取钱，以及「存款保险」如何提前安稳人心、护住经济", "Diagram: Explains why panic withdrawals hurt healthy banks—and how deposit insurance keeps everyone calm"),
    "literature-2021": () => humanitiesPlate("被遗忘的东非海岸", "Forgotten coast stories", "温情克制的迁徙故事", "Warm exile stories", "让远行者保有完整尊严", "Real, vivid voices", "图解：古尔纳写印度洋与远行者的温柔小说，还原了普通人在两种文化之间的真实记忆与尊严", "Diagram: Abdulrazak Gurnah brings East African coastal memories and travelers' real lives vividly to the page"),
    "economics-2021": () => humanitiesPlate("现实没法拿国家做实验", "Can't test whole nations", "巧用政策边界「自然实验」", "Natural experiments", "把巧合和真原因分开", "Clear cause & effect", "图解：利用现实中天然存在的规则差异（比如邻近两州不同政策），用数学算清谁才是真正的原因", "Diagram: Comparing neighbors under different real-world rules lets economists separate coincidence from true cause"),
    "literature-2020": () => humanitiesPlate("成长失落与四季轮回", "Loss & changing seasons", "野花、园丁与天空对话", "Garden voices talking", "朴素小词写出大共鸣", "Simple words, deep truth", "图解：露易丝·格丽克在《野鸢尾》里让野花、园丁和天空轮流说话，用最干净的日常词句写出每个人的心事", "Diagram: In The Wild Iris, flowers, gardener, and sky speak in clear everyday words about loss and renewal"),
    "peace-2020": () => humanitiesPlate("战乱和饥饿互相加剧", "War & hunger spiral", "全球紧急送粮通道", "Emergency food lifeline", "先让人吃饱，和平才有路", "Food first for peace", "图解：世界粮食计划署把救命粮送进战区与灾区，证明不让人挨饿本身就是守护和平的第一步", "Diagram: The World Food Programme delivers lifeline meals in crises, proving ending hunger is the first step to peace"),
    "economics-2020": () => humanitiesPlate("暗箱竞拍容易出价吃亏", "Blind bids cause regret", "多轮公开频谱拍卖", "Open multi-round bids", "公平分配 4G/5G 信号频段", "Fair wireless spectrum", "图解：发明多轮公开透明的拍卖规则，让各国高效公平地分配手机通信无线电频段", "Diagram: Open multi-round auction rules stop buyers from overpaying blindly and assign 4G/5G airwaves fairly"),
    "literature-2019": () => humanitiesPlate("用腻的套话挡住感受", "Stale everyday phrases", "像第一次见世界那样写", "Fresh, sharp noticing", "重新打量风景与公共讨论", "New eyes & open debate", "图解：汉德克用新鲜的语言打破套话；他的获奖也引发公开争论，提醒读者独立思考艺术与责任", "Diagram: Handke broke stale word habits—while his award also sparked honest debate about art and history"),
    "peace-2019": () => humanitiesPlate("僵持二十年的边境封闭", "20-year closed border", "果断外交破冰重逢", "Bold peace handshake", "提醒：和平还需长久规则", "Peace needs steady care", "图解：2018 年的破冰让分离二十年的亲人重逢；后来的波折也提醒我们，和平离不开长期公平的制度守护", "Diagram: A bold 2018 handshake reunited split families—and later troubles proved peace needs lasting fair rules"),
    "literature-2018": () => humanitiesPlate("从头到尾一条线讲故事", "One straight story line", "地图、笔记拼成「星图」", "Maps & travel fragments", "带着好奇跨越边界", "Curiosity across borders", "图解：托卡尔丘克在《云游》里把旅行笔记、地图和片段织成一片星图，鼓励我们永远保持好奇", "Diagram: Olga Tokarczuk weaves maps, notes, and travel stories into a star-chart novel celebrating curiosity"),
    "peace-2018": () => humanitiesPlate("战时伤害与沉默阴影", "War harm & silence", "身心医治 + 勇敢发声", "Care & brave witness", "把尊严还给幸存者", "Dignity & justice", "图解：穆奎格医生的全力医治与纳迪娅·穆拉德的勇敢发声联手，帮助幸存者重拾尊严并推动问责", "Diagram: Dr. Mukwege's healing work and Nadia Murad's brave voice restore survivor dignity and push for justice"),
    "economics-2018": () => humanitiesPlate("好点子能共享 + 碳排有代价", "Shared ideas & carbon cost", "把创新和气候算进一本账", "Growth + climate math", "走向绿色可持续未来", "Green, lasting growth", "图解：罗默证明好点子共享能推动长期发展，诺德豪斯把碳排放和气候变化算进经济大账", "Diagram: Romer showed shared ideas power growth; Nordhaus added climate costs into the global economic map"),
    "peace-2017": () => humanitiesPlate("核武器谈判僵持多年", "Stuck nuclear talks", "百国医生与幸存者发声", "Doctors & survivors unite", "推动 122 国通过禁核条约", "UN Nuclear Ban Treaty", "图解：ICAN 联结一百多个国家的普通人与医生，把目光拉回生命安全，推动联合国通过禁核条约", "Diagram: ICAN united doctors, survivors, and everyday people across 100+ nations to pass the 2017 UN Nuclear Ban Treaty"),
    "economics-2017": () => humanitiesPlate("大脑悄悄给钱分小罐子", "Mental money jars", "用温和「小提醒」帮人选择", "Helpful gentle nudges", "不靠强迫就能做更好决定", "Smarter daily choices", "图解：理查德·塞勒发现人做决定并不总像计算器，用尊重自由的温和「助推」就能帮大家更好存钱和生活", "Diagram: Richard Thaler showed how gentle, respectful 'nudges' make saving and healthy choices much easier without forcing anyone")
  };

  if (plates[key]) return plates[key]();
  if (extra[key]) return extra[key]();
  return "";
}
