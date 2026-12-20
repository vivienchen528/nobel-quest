/* ============================================================================
   NOBEL QUEST v4.0 — TWELVE TACTILE PLAYABLE SCIENTIFIC LAB INSTRUMENTS
   6 Flagship 2026 Fog-of-War Instruments + 6 Verified 2025 Nobel Instruments:
   - 2025 Physics: Superconducting Josephson Junction Quantum Tunnelling & Artificial Atom Lab
   - 2025 Chemistry: MOF Molecular Hotel (Reticular Pore Designer)
   - 2025 Medicine: Treg x FOXP3 Immune Peacekeeper Arena
   - 2025 Literature: Krasznahorkai Unbroken Syntax Rhythm Desk
   - 2025 Peace: Citizen Verifiable Ballot & Non-Violent Audit Desk
   - 2025 Economics: Mokyr + Aghion-Howitt 200-Year Growth Engine
   ============================================================================ */

function getLabPalette(worldId) {
  const meta = getWorldMeta(worldId);
  if (worldId === "riso") {
    return {
      bg: "#f7f2e7", grid: "rgba(36,33,28,0.08)", ink: "#1e1c19", muted: "#5c574e",
      good: "#1f6b59", warn: "#c98f32", err: "#c64b36", primary: "#27448a",
      band1: "rgba(39,68,138,0.06)", band2: "rgba(31,107,89,0.10)", band3: "rgba(198,75,54,0.07)",
      dot: "rgba(36,33,28,0.28)", paper: "#f2e8d4"
    };
  }
  if (meta.isLight) {
    return {
      bg: worldId === "botanical" ? "#f4f9f5" : "#fafcff",
      grid: worldId === "botanical" ? "rgba(37,107,83,0.08)" : "rgba(44,100,216,0.07)",
      ink: "#16202c", muted: "#56687c",
      good: "#168674", warn: "#b87420", err: "#c84444",
      primary: worldId === "botanical" ? "#256b53" : "#2c64d8",
      band1: "rgba(44,100,216,0.05)", band2: "rgba(22,134,116,0.09)", band3: "rgba(184,116,32,0.07)",
      dot: "rgba(22,32,44,0.25)", paper: "#f4ebd8"
    };
  }
  const warm = (worldId === "academia" || worldId === "field-chemistry" || worldId === "field-economics");
  return {
    bg: warm ? "#15100b" : "#071122",
    grid: warm ? "rgba(232,190,126,0.06)" : "rgba(142,216,245,0.06)",
    ink: warm ? "#f4ead9" : "#eef6ff",
    muted: warm ? "#b89f7e" : "#8ea8c6",
    good: warm ? "#96c89e" : "#4ae8c6",
    warn: warm ? "#e6b462" : "#f0cc82",
    err: "#ff7b74",
    primary: warm ? "#e4b268" : "#66d2ff",
    band1: warm ? "rgba(228,178,104,0.05)" : "rgba(86,200,255,0.06)",
    band2: warm ? "rgba(150,200,158,0.10)" : "rgba(20,132,164,0.14)",
    band3: warm ? "rgba(228,178,104,0.09)" : "rgba(224,185,106,0.08)",
    dot: warm ? "rgba(244,234,217,0.28)" : "rgba(238,246,255,0.28)",
    paper: warm ? "#211810" : "#0e1d35"
  };
}

// Convert wavelength (400–650 nm) to visible CSS RGB color for Optogenetics laser beam
function wavelengthToRgb(nm) {
  const n = Number(nm);
  if (n < 440) return "#8b5cf6";
  if (n < 490) return "#38bdf8";
  if (n < 520) return "#2dd4bf";
  if (n < 565) return "#4ade80";
  if (n < 600) return "#facc15";
  return "#f87171";
}

// Exponential cryogenic cooling helper: coolPct 0 -> 300 K, 66 -> ~0.52 K, 100 -> 0.02 K
function coolPctToKelvin(coolPct) {
  const p = Math.max(0, Math.min(100, Number(coolPct || 0))) / 100;
  return 300 * Math.pow(0.02 / 300, p);
}

function formatKelvin(k) {
  if (k >= 10) return `${Math.round(k)} K`;
  if (k >= 1) return `${k.toFixed(1)} K`;
  return `${k.toFixed(2)} K`;
}

// Physical sensor coordinates for IceCube interactive Canvas clicks (in 580x310 coordinate space)
const PHYSICS_DOM_NODES = [
  { id: 1, x: 175, y: 232, ns: "+0 ns" },
  { id: 2, x: 295, y: 192, ns: "+420 ns" },
  { id: 3, x: 415, y: 152, ns: "+840 ns" }
];

// Interactive torn papyrus gap bounding boxes for Literature Canvas clicks (580x310)
const LIT_GAP_BOXES = [
  { id: 0, x: 54,  y: 96,  w: 112, h: 30 },
  { id: 1, x: 256, y: 140, w: 122, h: 30 },
  { id: 2, x: 326, y: 184, w: 118, h: 30 }
];

// Compute real-time scientific metrics for HUD display and win checks (all 12 labs)
function evaluateLabState(missionId, cfg, lang) {
  const zh = lang === "zh";

  // ===================== 2025 NOBEL INSTRUMENTS =====================
  if (missionId === "physics-2025") {
    const tempK = coolPctToKelvin(cfg.coolPct);
    const bias = Number(cfg.bias); // 0..96%
    const ghz = Number(cfg.ghz);   // 2.0..14.0 GHz
    const pulsed = Boolean(cfg.pulsed);
    const ultraCold = tempK <= 0.5;
    const classicalSpill = bias >= 94;
    const goodBias = bias >= 72 && bias <= 92;
    const resonance = Math.max(0, Math.round(100 * Math.exp(-Math.pow((ghz - 8.6) / 0.72, 2))));
    const resonantOk = ghz >= 8.0 && ghz <= 9.2;
    const tunnelled = ultraCold && goodBias && resonantOk && pulsed;
    const voltageMv = classicalSpill ? 2.4 : (tunnelled ? 2.4 : 0.0);
    const win = tunnelled;
    return {
      win, tempK, bias, ghz, pulsed, ultraCold, classicalSpill, goodBias, resonance, resonantOk, tunnelled, voltageMv,
      hud: [
        { lbl: zh ? "稀释制冷温度" : "CRYOSTAGE TEMP", val: formatKelvin(tempK), cls: ultraCold ? "good" : (tempK < 10 ? "warn" : "err") },
        { lbl: zh ? "E₀→E₁ 微波共振" : "E₀→E₁ RESONANCE", val: `${resonance}% (${ghz.toFixed(1)} GHz)`, cls: resonantOk ? "good" : (resonance > 35 ? "warn" : "err") },
        { lbl: zh ? "约瑟夫森结电压" : "JUNCTION VOLTAGE", val: `${voltageMv.toFixed(2)} mV`, cls: tunnelled ? "good" : (classicalSpill ? "err" : "warn") }
      ],
      cue: ultraCold && goodBias && resonantOk && !pulsed
        ? (zh ? "量子台阶已对准！点击画布发射微波脉冲触发穿墙" : "Energy step aligned! Click canvas to fire microwave pulse")
        : ""
    };
  }

  if (missionId === "chemistry-2025") {
    const target = cfg.target || "co2"; // "co2" | "h2o"
    const strut = Number(cfg.strut);    // 0.4..2.4 nm
    const hooks = cfg.hooks === "on";
    const ideal = target === "h2o" ? 0.9 : 1.3;
    const minOk = target === "h2o" ? 0.7 : 1.1;
    const maxOk = target === "h2o" ? 1.1 : 1.5;
    const sizeMatch = Math.max(0, Math.round(100 * Math.exp(-Math.pow((strut - ideal) / 0.42, 2))));
    const tooTight = strut < minOk;
    const tooLoose = strut > maxOk;
    const selectivity = Math.min(99, Math.round(sizeMatch * (hooks ? 0.99 : 0.52)));
    const surfaceArea = Math.round(900 + strut * 2600);
    const win = !tooTight && !tooLoose && hooks && selectivity >= 90;
    return {
      win, target, strut, hooks, ideal, minOk, maxOk, tooTight, tooLoose, selectivity, surfaceArea,
      hud: [
        { lbl: zh ? "晶格比表面积" : "SURFACE AREA", val: `${surfaceArea.toLocaleString()} m²/g`, cls: "good" },
        { lbl: zh ? "目标分子选择性" : "SELECTIVE CAPTURE", val: `${selectivity}%`, cls: selectivity >= 90 ? "good" : (selectivity >= 55 ? "warn" : "err") },
        { lbl: zh ? "孔径匹配诊断" : "PORE FIT", val: tooTight ? (zh ? "过窄卡住" : "Too Tight") : (tooLoose ? (zh ? "过宽混入氮气" : "N₂ Floods In") : (zh ? "精确契合" : "Exact Fit")), cls: (!tooTight && !tooLoose) ? "good" : "err" }
      ],
      cue: ""
    };
  }

  if (missionId === "medicine-2025") {
    const foxOn = cfg.foxp3 === "on";
    const treg = Number(cfg.treg); // 0..30%
    const effectiveTreg = foxOn ? treg : 0;
    const selfSafety = effectiveTreg >= 10
      ? Math.min(99, Math.round(95 + (effectiveTreg - 10) * 0.25))
      : Math.round(22 + effectiveTreg * 7.2);
    const pathogenClear = effectiveTreg <= 18
      ? Math.min(99, Math.round(98 - effectiveTreg * 0.35))
      : Math.max(18, Math.round(92 - (effectiveTreg - 18) * 6.5));
    const win = foxOn && treg >= 10 && treg <= 18;
    return {
      win, foxOn, treg, effectiveTreg, selfSafety, pathogenClear,
      hud: [
        { lbl: zh ? "FOXP3 维和总开关" : "FOXP3 MASTER GENE", val: foxOn ? "ON" : "OFF", cls: foxOn ? "good" : "err" },
        { lbl: zh ? "自身细胞安全度" : "SELF-CELL SAFETY", val: `${selfSafety}%`, cls: selfSafety >= 95 ? "good" : (selfSafety >= 65 ? "warn" : "err") },
        { lbl: zh ? "病菌清除率" : "GERM CLEARANCE", val: `${pathogenClear}%`, cls: pathogenClear >= 90 ? "good" : (pathogenClear >= 60 ? "warn" : "err") }
      ],
      cue: ""
    };
  }

  if (missionId === "literature-2025") {
    const flow = Number(cfg.flow); // 0..100
    const lens = cfg.lens || "spectacle";
    const unbroken = flow >= 78;
    const artLens = lens === "art_witness";
    const hypnosis = Math.round(18 + flow * 0.8);
    const dignity = artLens ? Math.min(99, Math.round(62 + flow * 0.37)) : (lens === "numb" ? 30 : 22);
    const win = unbroken && artLens;
    return {
      win, flow, lens, unbroken, artLens, hypnosis, dignity,
      hud: [
        { lbl: zh ? "长句呼吸沉浸度" : "SYNTAX IMMERSION", val: `${hypnosis}%`, cls: unbroken ? "good" : (flow >= 45 ? "warn" : "err") },
        { lbl: zh ? "艺术尊严与凝视" : "ARTISTIC WITNESS", val: `${dignity}%`, cls: dignity >= 90 ? "good" : (dignity >= 50 ? "warn" : "err") },
        { lbl: zh ? "句式结构" : "SENTENCE FORM", val: unbroken ? (zh ? "绵长单句旋涡" : "Unbroken Vortex") : (zh ? "零碎短句切分" : "Choppy Fragments"), cls: unbroken ? "good" : "warn" }
      ],
      cue: ""
    };
  }

  if (missionId === "peace-2025") {
    const picks = cfg.picks || [];
    const hasTally = picks.includes("p1");
    const hasObs = picks.includes("p2");
    const hasNonViol = picks.includes("p3");
    const hasRumor = picks.includes("p4");
    const verif = Math.max(0, Math.min(100, (hasTally ? 52 : 0) + (hasObs ? 46 : 0) - (hasRumor ? 45 : 0)));
    const trust = Math.max(0, Math.min(100, (hasNonViol ? 46 : 12) + (hasTally ? 26 : 0) + (hasObs ? 26 : 0) - (hasRumor ? 52 : 0)));
    const win = hasTally && hasObs && hasNonViol && !hasRumor;
    return {
      win, hasTally, hasObs, hasNonViol, hasRumor, verif, trust,
      hud: [
        { lbl: zh ? "逐站可核验度" : "AUDIT VERIFIABILITY", val: `${verif}%`, cls: verif >= 95 ? "good" : (verif >= 45 ? "warn" : "err") },
        { lbl: zh ? "非暴力公信力" : "CIVIC TRUST", val: `${trust}%`, cls: trust >= 92 ? "good" : (trust >= 50 ? "warn" : "err") },
        { lbl: zh ? "谣言风险检测" : "RUMOR CHECK", val: hasRumor ? (zh ? "混入谣言风险" : "Rumor Alert") : (zh ? "零谣言污染" : "Clean Proof"), cls: hasRumor ? "err" : "good" }
      ],
      cue: ""
    };
  }

  if (missionId === "economics-2025") {
    const eras = cfg.eras || [{ yr: 1800, gdp: 1.0, churn: 8, noteZh: "1800 年起点：人类过去两千年人均产出几乎走平。", noteEn: "1800 baseline: living standards stayed nearly flat for two millennia." }];
    const last = eras[eras.length - 1];
    const stepCount = eras.length - 1;
    const sciOn = cfg.scienceLoop === "on";
    const comp = Number(cfg.comp);
    const compHealthy = comp >= 40 && comp <= 68;
    const win = stepCount >= 3 && last.gdp >= 6.0 && sciOn && compHealthy;
    return {
      win, eras, last, stepCount, sciOn, comp, compHealthy,
      hud: [
        { lbl: zh ? "人均生活水平指数" : "LIVING STANDARD", val: `${last.gdp.toFixed(1)}×`, cls: last.gdp >= 6.0 ? "good" : (last.gdp >= 2.4 ? "warn" : "err") },
        { lbl: zh ? "创造性破坏活力" : "INNOVATION CHURN", val: `${last.churn}%`, cls: last.churn >= 65 ? "good" : (last.churn >= 35 ? "warn" : "err") },
        { lbl: zh ? "已推演历史时代" : "ERAS SIMULATED", val: `${last.yr} (${stepCount}/3)`, cls: stepCount >= 3 ? "good" : "warn" }
      ],
      cue: ""
    };
  }

  // ===================== 2026 FOG-OF-WAR INSTRUMENTS =====================
  if (missionId === "physics") {
    const depth = Number(cfg.depth);
    const angle = Number(cfg.angle); // +90 sky to -90 through Earth
    const clarity = depth < 600 ? Math.round(12 + (depth / 600) * 28)
      : depth < 1450 ? Math.round(40 + ((depth - 600) / 850) * 42)
      : Math.min(99, Math.round(88 + ((depth - 1450) / 1050) * 11));
    const muonNoise = angle > -10
      ? Math.round(1000000 * Math.max(0.08, (angle + 15) / 105) * (depth >= 1450 ? 0.35 : 1))
      : 0;
    const readyToTrack = depth >= 1450 && angle <= -15;
    const lockedCount = (cfg.lockedNodes || []).length;
    const win = readyToTrack && lockedCount === 3;
    return {
      win, readyToTrack, clarity, muonNoise, lockedCount,
      hud: [
        { lbl: zh ? "冰层光学清晰度" : "ICE CLARITY", val: `${clarity}%`, cls: clarity >= 88 ? "good" : (clarity >= 50 ? "warn" : "err") },
        { lbl: zh ? "大气缪子噪音" : "SKY MUON NOISE", val: muonNoise === 0 ? "0 /s" : `${muonNoise.toLocaleString()} /s`, cls: muonNoise === 0 ? "good" : "err" },
        { lbl: zh ? "蓝光轨迹锁定" : "TRACK LOCK", val: `${lockedCount} / 3`, cls: lockedCount === 3 ? "good" : (readyToTrack ? "warn" : "") }
      ],
      cue: readyToTrack && lockedCount < 3
        ? (zh ? `直接点击冰下第 ${lockedCount + 1} 颗发光蓝球` : `Click glowing sensor #${lockedCount + 1} on canvas`)
        : ""
    };
  }

  if (missionId === "medicine") {
    const tool = cfg.tool;
    const nm = Number(cfg.wavelength);
    const hz = Number(cfg.freq);
    const spectralMatch = Math.max(0, Math.round(100 * Math.exp(-Math.pow((nm - 470) / 26, 2))));
    const channelOpen = tool === "chr2" ? spectralMatch : 0;
    const neighborSafe = tool === "chr2";
    const rhythmOk = hz >= 8 && hz <= 28;
    const win = tool === "chr2" && spectralMatch >= 80 && rhythmOk;
    return {
      win, spectralMatch, channelOpen, neighborSafe, rhythmOk,
      hud: [
        { lbl: zh ? "ChR2 光门响应" : "ChR2 GATE", val: `${channelOpen}%`, cls: channelOpen >= 80 ? "good" : (channelOpen > 25 ? "warn" : "err") },
        { lbl: zh ? "邻居细胞零误伤" : "NEIGHBOR SAFETY", val: neighborSafe ? "100%" : (tool === "electrode" ? "14%" : "42%"), cls: neighborSafe ? "good" : "err" },
        { lbl: zh ? "脉冲节拍精度" : "PULSE TIMING", val: hz === 0 ? (zh ? "持续过载" : "Fatigued") : `${hz} Hz`, cls: rhythmOk ? "good" : "warn" }
      ],
      cue: ""
    };
  }

  if (missionId === "chemistry") {
    const seed = Number(cfg.seed); // 50.00 to 50.50 (%)
    const ee0 = Math.max(0, Number(((seed - 50) * 2).toFixed(2))); // % enantiomeric excess
    const rounds = Number(cfg.rounds); // 0 to 5
    const mech = cfg.mech;
    const curve = [ee0];
    let cur = ee0;
    for (let i = 1; i <= rounds; i++) {
      if (ee0 <= 0.001) { cur = 0; }
      else if (mech === "achiral") { cur = Number((cur * 0.45).toFixed(2)); }
      else if (mech === "linear") { cur = Number(Math.min(100, cur * 1.12).toFixed(2)); }
      else {
        // Nonlinear autocatalytic S-curve amplification (Soai reaction: 0.1% -> 1.0% -> 9.6% -> 52.8% -> 92.2% -> 99.2%)
        cur = Number((100 / (1 + ((100 - Math.max(0.05, cur)) / Math.max(0.05, cur)) * 0.095)).toFixed(1));
      }
      curve.push(cur);
    }
    const finalEe = curve[curve.length - 1];
    const win = mech === "autocat" && ee0 > 0 && rounds >= 4 && finalEe >= 95;
    // Rotation overlap check: chiral mirror twins can NEVER exceed 50% (2 of 4 tetrahedral vertices)
    const rot = Number(cfg.rot || 0);
    const overlap = Math.round(35 + 15 * Math.abs(Math.cos(rot * Math.PI / 180)));
    return {
      win, ee0, curve, finalEe, overlap,
      hud: [
        { lbl: zh ? "3D 镜像重合上限" : "MIRROR OVERLAP", val: `${overlap}% (≠100%)`, cls: "warn" },
        { lbl: zh ? "初始左手微小偏差" : "INITIAL SEED", val: `${seed.toFixed(2)}%`, cls: ee0 > 0 ? "good" : "err" },
        { lbl: zh ? `第 ${rounds} 轮单手纯度` : `ROUND ${rounds} PURITY`, val: `${finalEe}%`, cls: finalEe >= 95 ? "good" : (finalEe >= 15 ? "warn" : "err") }
      ],
      cue: ""
    };
  }

  if (missionId === "literature") {
    const mode = cfg.method;
    const form = cfg.form;
    const sealedGaps = (cfg.gaps || []).length;
    const breathScore = mode === "brackets"
      ? Math.round(30 + sealedGaps * 18 + (form === "hybrid" ? 16 : 0))
      : (mode === "footnote" ? 28 : 12);
    const aiPlastic = mode === "ai_fill" ? 94 : (mode === "footnote" ? 20 : 4);
    const win = mode === "brackets" && sealedGaps === 3 && form === "hybrid";
    return {
      win, sealedGaps, breathScore, aiPlastic,
      hud: [
        { lbl: zh ? "纸页呼吸感" : "POETIC BREATH", val: `${breathScore}%`, cls: breathScore >= 95 ? "good" : (breathScore >= 50 ? "warn" : "err") },
        { lbl: zh ? "AI 模板塑料感" : "AI CLICHÉ SCORE", val: `${aiPlastic}%`, cls: aiPlastic <= 10 ? "good" : "err" },
        { lbl: zh ? "方括号留白标记" : "HONEST BRACKETS", val: `${sealedGaps} / 3`, cls: sealedGaps === 3 ? "good" : "warn" }
      ],
      cue: mode === "brackets" && sealedGaps < 3
        ? (zh ? `直接点击纸莎草上 3 处残缺空白（已标 ${sealedGaps}/3）` : `Click the 3 torn gaps on the papyrus (${sealedGaps}/3)`)
        : ""
    };
  }

  if (missionId === "peace") {
    const admitted = cfg.admitted || [];
    const hasPrimary1 = admitted.includes("e1"); // Sworn survivor testimony
    const hasPrimary2 = admitted.includes("e3"); // Verified broadcast archive log
    const hasHearsay = admitted.includes("e2") || admitted.includes("e4"); // Rumor or motive guess
    const protectedW = cfg.witness === "protect";
    const proofScore = (hasPrimary1 ? 45 : 0) + (hasPrimary2 ? 45 : 0) - (hasHearsay ? 40 : 0) + (protectedW ? 10 : 0);
    const clampedProof = Math.max(0, Math.min(100, proofScore));
    const win = hasPrimary1 && hasPrimary2 && !hasHearsay && protectedW;
    return {
      win, hasPrimary1, hasPrimary2, hasHearsay, protectedW, clampedProof,
      hud: [
        { lbl: zh ? "证人安全保护" : "WITNESS SAFETY", val: protectedW ? "96%" : "18%", cls: protectedW ? "good" : "err" },
        { lbl: zh ? "铁证抗上诉强度" : "APPEAL RESILIENCE", val: `${clampedProof}%`, cls: clampedProof >= 95 ? "good" : (clampedProof >= 45 ? "warn" : "err") },
        { lbl: zh ? "传闻污染检测" : "HEARSAY CHECK", val: hasHearsay ? (zh ? "检出漏洞" : "Flawed") : (zh ? "零污染" : "Clean"), cls: hasHearsay ? "err" : "good" }
      ],
      cue: ""
    };
  }

  // economics (2026): 4-step macro expectations simulator
  const hist = cfg.history || [{ q: 0, inf: 7.8, jobs: 96, noteZh: "能源涨价突发冲击，物价飙升至 7.8%！", noteEn: "Energy shock hits! Inflation jumps to 7.8%." }];
  const last = hist[hist.length - 1];
  const stepCount = hist.length - 1;
  const win = stepCount >= 3 && Math.abs(last.inf - 2.0) <= 0.7 && last.jobs >= 93;
  return {
    win, hist, last, stepCount,
    hud: [
      { lbl: zh ? "当前通胀率 (目标 2%)" : "INFLATION (TARGET 2%)", val: `${last.inf.toFixed(1)}%`, cls: Math.abs(last.inf - 2.0) <= 0.8 ? "good" : (last.inf > 5 ? "err" : "warn") },
      { lbl: zh ? "家庭就业稳健度" : "EMPLOYMENT", val: `${last.jobs}%`, cls: last.jobs >= 93 ? "good" : (last.jobs >= 88 ? "warn" : "err") },
      { lbl: zh ? "已推演季度" : "QUARTERS RUN", val: `Q${stepCount * 3} / Q12`, cls: stepCount >= 3 ? "good" : "warn" }
    ],
    cue: ""
  };
}

// Compute next historical era for 2025 Economics Growth Engine (1800 -> 1870 -> 1950 -> 2025)
function computeNextEcon2025Era(cfg) {
  const years = [1800, 1870, 1950, 2025];
  const eras = (cfg.eras || [{ yr: 1800, gdp: 1.0, churn: 8, noteZh: "1800 年起点：人类过去两千年人均产出几乎走平。", noteEn: "1800 baseline: living standards stayed nearly flat for two millennia." }]).slice();
  if (eras.length >= years.length) return eras;
  const prev = eras[eras.length - 1];
  const nextYr = years[eras.length];
  const sciOn = cfg.scienceLoop === "on";
  const comp = Number(cfg.comp);
  let gdp = prev.gdp, churn = prev.churn, noteZh = "", noteEn = "";

  if (!sciOn) {
    gdp = Number((prev.gdp * 1.16).toFixed(2));
    churn = 18;
    noteZh = `${nextYr} 年：理论科学和工匠作坊彼此隔绝，偶尔有零星发明却无法持续迭代，生活水平几乎原地踏步。`;
    noteEn = `${nextYr}: Theory and craft workshops stay disconnected—isolated inventions fizzle out and growth stalls.`;
  } else if (comp < 40) {
    gdp = Number((prev.gdp * 1.24).toFixed(2));
    churn = 28;
    noteZh = `${nextYr} 年：创新刚出来就被直接抄走，没人愿意砸多年时间做硬核研发，技术突破放缓。`;
    noteEn = `${nextYr}: Weak protection lets rivals copy inventions instantly, discouraging long-term R&D.`;
  } else if (comp > 68) {
    gdp = Number((prev.gdp * 1.28).toFixed(2));
    churn = 24;
    noteZh = `${nextYr} 年：老巨头靠垄断围墙把更聪明的后来者锁在门外，创造性破坏引擎熄火了。`;
    noteEn = `${nextYr}: Entrenched monopolies lock out bolder challengers—the creative-destruction engine stalls.`;
  } else {
    const mult = eras.length === 1 ? 1.85 : (eras.length === 2 ? 2.15 : 2.35);
    gdp = Number((prev.gdp * mult).toFixed(2));
    churn = Math.min(92, 68 + eras.length * 8);
    noteZh = `${nextYr} 年：开放科学不断喂给工程师新原理，良性竞争推动更优技术接棒旧技术，人类生活水平跃升至 ${gdp.toFixed(1)}×！`;
    noteEn = `${nextYr}: Open science feeds craft workshops while fair competition rewards bolder breakthroughs—living standards climb to ${gdp.toFixed(1)}×!`;
  }
  eras.push({ yr: nextYr, gdp, churn, noteZh, noteEn });
  return eras;
}

// Compute next macro quarter when stepping Economics Lab (2026)
function computeNextEconQuarter(cfg) {
  const hist = (cfg.history || [{ q: 0, inf: 7.8, jobs: 96, noteZh: "能源涨价突发冲击，物价飙升至 7.8%！", noteEn: "Energy shock hits! Inflation jumps to 7.8%." }]).slice();
  if (hist.length > 4) return hist;
  const prev = hist[hist.length - 1];
  const q = hist.length * 3;
  let inf = prev.inf, jobs = prev.jobs, noteZh = "", noteEn = "";
  if (cfg.rule === "passive") {
    inf = Number(Math.min(14.8, prev.inf + 1.8).toFixed(1));
    jobs = Math.max(85, prev.jobs - 1);
    noteZh = "超市传言下个月还会涨价，千家万户提前囤货，通胀越滚越高！";
    noteEn = "Households expect higher prices next month and rush to stockpile—inflation spirals!";
  } else if (cfg.rule === "erratic") {
    inf = Number(Math.max(0.4, prev.inf - 3.6 + (hist.length % 2 ? 1.4 : -1.1)).toFixed(1));
    jobs = Math.max(76, prev.jobs - 6);
    noteZh = "毫无征兆的突袭暴加息冻住了工厂投资，就业明显下滑，人心发慌。";
    noteEn = "Surprise aggressive hikes freeze business hiring—jobs drop while markets stay jittery.";
  } else if (cfg.comm === "secret") {
    inf = Number(Math.max(3.6, prev.inf - 0.9).toFixed(1));
    jobs = Math.max(91, prev.jobs - 1);
    noteZh = "政策本身还算稳健，但保密操作让民众猜不透下一步，物价回落很慢。";
    noteEn = "Your rate rule is reasonable, yet secrecy leaves families guessing—prices cool too slowly.";
  } else {
    // Steady rule + clear transparent communication anchors forward-looking expectations!
    inf = Number((prev.inf + (2.0 - prev.inf) * 0.56).toFixed(1));
    jobs = Math.min(97, Math.max(94, prev.jobs + (prev.jobs < 95 ? 1 : 0)));
    noteZh = "家庭听懂并信任透明的稳物价规则，不再恐慌囤货，通胀丝滑回落至 2% 附近！";
    noteEn = "Families trust the transparent rule, panic buying fades, and inflation glides smoothly back toward 2%!";
  }
  hist.push({ q, inf, jobs, noteZh, noteEn });
  return hist;
}

// ============================================================================
// MAIN CANVAS INSTRUMENT RENDERER (580 × 310)
// ============================================================================
function drawBossLabCanvas(canvas, mission, cfg, lang, worldId, tick) {
  if (!canvas || !mission) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const pal = getLabPalette(worldId);
  const zh = lang === "zh";
  const ev = evaluateLabState(mission.id, cfg, lang);

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = pal.grid;
  ctx.lineWidth = 1;
  for (let x = 24; x < W; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 24; y < H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

  // ==================================================================
  // 2025 LAB 1: PHYSICS · SUPERCONDUCTING JOSEPHSON JUNCTION TUNNELLING
  // ==================================================================
  if (mission.id === "physics-2025") {
    const tiltVis = ev.classicalSpill ? 1.04 : (0.12 + (ev.bias / 100) * 0.62);
    const coldFrac = Math.min(1, Number(cfg.coolPct || 0) / 100);
    // Left stage: Tilted Washboard Potential U(φ) = -cos(φ) - tiltVis * φ (Y points UP for higher energy!)
    const plotL = 22, plotR = 398, plotT = 44, plotB = 266;
    ctx.fillStyle = pal.band1;
    ctx.fillRect(plotL, plotT, plotR - plotL, plotB - plotT);
    ctx.strokeStyle = pal.grid;
    ctx.strokeRect(plotL, plotT, plotR - plotL, plotB - plotT);

    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? "约瑟夫森结「搓衣板势能」与宏观量子穿墙" : "JOSEPHSON WASHBOARD POTENTIAL · QUANTUM TUNNELLING", 22, 24);

    // Map phase phi in [-1.4, 6.4] -> x in [plotL+10, plotR-10]
    const phiMin = -1.4, phiMax = 6.4;
    const xOfPhi = (p) => plotL + 10 + ((p - phiMin) / (phiMax - phiMin)) * (plotR - plotL - 20);
    const uVal = (p) => -Math.cos(p) - tiltVis * p;
    const phiWell = ev.classicalSpill ? 1.0 : Math.asin(Math.min(0.95, tiltVis));
    const phiPeak = ev.classicalSpill ? 1.8 : (Math.PI - phiWell);
    const uWell = uVal(phiWell);
    const uPeak = uVal(phiPeak);
    const scaleY = 64;
    // Higher potential energy = smaller Canvas y (points UP!)
    const yOfU = (u) => 168 - (u - uWell) * scaleY;

    // Shaded translucent barrier wall between local minimum & escape hill
    if (!ev.classicalSpill) {
      ctx.fillStyle = ev.tunnelled ? pal.band2 : pal.band3;
      ctx.beginPath();
      const bx1 = xOfPhi(phiWell + 0.45), bx2 = xOfPhi(phiPeak + 0.95);
      ctx.moveTo(bx1, plotB - 2);
      for (let px = bx1; px <= bx2; px += 4) {
        const p = phiMin + ((px - (plotL + 10)) / (plotR - plotL - 20)) * (phiMax - phiMin);
        ctx.lineTo(px, Math.min(plotB - 2, Math.max(plotT + 8, yOfU(uVal(p)))));
      }
      ctx.lineTo(bx2, plotB - 2);
      ctx.closePath();
      ctx.fill();
    }

    // Draw sculpted Washboard Potential curve (well -> upward barrier hill -> steep downhill escape slope!)
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const p = phiMin + (i / 160) * (phiMax - phiMin);
      const x = xOfPhi(p);
      const y = Math.min(plotB - 4, Math.max(plotT + 8, yOfU(uVal(p))));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = pal.primary;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // Draw quantized energy staircase rungs E0 & E1 inside the well when cold!
    const wellX = xOfPhi(phiWell);
    const wellY = yOfU(uWell);
    const peakY = yOfU(uPeak);
    const barrierPx = Math.max(18, wellY - peakY);
    const e0Y = wellY - Math.round(barrierPx * 0.24);
    const e1Y = wellY - Math.round(barrierPx * 0.56);
    if (ev.ultraCold && !ev.classicalSpill) {
      ctx.strokeStyle = pal.good; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(wellX - 20, e0Y); ctx.lineTo(wellX + 20, e0Y); ctx.stroke();
      ctx.strokeStyle = ev.resonantOk ? pal.warn : pal.muted;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(wellX - 24, e1Y); ctx.lineTo(wellX + 24, e1Y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = pal.good; ctx.font = "700 9.5px monospace";
      ctx.fillText("E₀", wellX - 40, e0Y + 3);
      ctx.fillStyle = ev.resonantOk ? pal.warn : pal.muted;
      ctx.fillText("E₁", wellX - 40, e1Y + 3);
    }

    // Incoming microwave beam aimed down into the well
    if (ev.pulsed || ev.resonance >= 55) {
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const mx = plotL + 40 + i * 2.1;
        const my = plotT + 20 + Math.sin(i * 0.65 - tick * 0.25) * (ev.pulsed ? 6 : 3.5) + i * 1.4;
        if (i === 0) ctx.moveTo(mx, my); else ctx.lineTo(mx, my);
      }
      ctx.strokeStyle = ev.resonantOk ? pal.warn : pal.muted;
      ctx.lineWidth = ev.pulsed ? 2.4 : 1.4;
      ctx.stroke();
      ctx.fillStyle = ev.resonantOk ? pal.warn : pal.muted;
      ctx.font = "700 9.5px monospace";
      ctx.fillText(`${ev.ghz.toFixed(1)} GHz`, plotL + 16, plotT + 15);
    }

    // Cooper-pair macroscopic phase wavepacket OR Tunnelled / Classical runaway!
    if (ev.tunnelled) {
      // Solve exact horizontal exit phi on the downhill side of the barrier at energy level E1!
      const uE1 = uWell + (wellY - e1Y) / scaleY;
      let exitPhi = phiPeak + 1.1;
      for (let p = phiPeak + 0.1; p <= phiMax - 0.5; p += 0.04) {
        if (uVal(p) <= uE1) { exitPhi = p; break; }
      }
      const prog = (tick % 84) / 84;
      const startX = wellX + 8;
      const exitX = xOfPhi(exitPhi);
      // Horizontal evanescent quantum tunnel straight THROUGH the translucent hill!
      ctx.strokeStyle = pal.good;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(startX, e1Y);
      ctx.lineTo(exitX, e1Y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving phase wavepacket
      let bx, by;
      if (prog < 0.5) {
        const f = prog / 0.5;
        bx = startX + (exitX - startX) * f;
        by = e1Y;
      } else {
        const f = (prog - 0.5) / 0.5;
        const p = exitPhi + f * Math.min(1.6, phiMax - exitPhi - 0.25);
        bx = xOfPhi(p);
        by = Math.min(plotB - 10, yOfU(uVal(p)) - 7);
      }
      ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
      ctx.fillStyle = pal.good; ctx.globalAlpha = 0.24; ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(bx, by, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = pal.good; ctx.fill();
      ctx.fillStyle = pal.good; ctx.font = "700 10.5px sans-serif";
      ctx.fillText(zh ? "宏观量子穿墙成功！穿过势垒 → 电压跳变" : "MACROSCOPIC QUANTUM TUNNELLING!", plotL + 14, plotB - 12);
    } else if (ev.classicalSpill) {
      // Classical rolling down a vanished barrier
      const prog = (tick % 70) / 70;
      const p = 0.4 + prog * 4.4;
      const bx = xOfPhi(p), by = Math.min(plotB - 10, Math.max(plotT + 14, yOfU(uVal(p)) - 7));
      ctx.beginPath(); ctx.arc(bx, by, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = pal.err; ctx.fill();
      ctx.fillStyle = pal.err; ctx.font = "700 10px sans-serif";
      ctx.fillText(zh ? "势垒被电流推平：经典滑坡（非量子穿墙）" : "BARRIER FLATTENED: CLASSICAL SPILLOVER", plotL + 14, plotB - 12);
    } else {
      // Trapped inside the 0 V well (jittering if warm, serene standing wave if ultra-cold)
      const jitterX = (1 - coldFrac) * Math.sin(tick * 0.72) * 14;
      const jitterY = (1 - coldFrac) * Math.cos(tick * 0.95) * 12;
      const px = wellX + jitterX;
      const py = (ev.ultraCold ? e0Y : wellY - 12) + jitterY;
      ctx.beginPath();
      ctx.arc(px, py, ev.ultraCold ? 14 + Math.sin(tick * 0.14) * 3 : 10, 0, Math.PI * 2);
      ctx.strokeStyle = ev.ultraCold ? pal.primary : pal.err;
      ctx.lineWidth = 1.8;
      ctx.globalAlpha = 0.72;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(px, py, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = ev.ultraCold ? pal.primary : pal.err;
      ctx.fill();
      ctx.fillStyle = ev.ultraCold ? pal.muted : pal.err;
      ctx.font = "600 10px sans-serif";
      ctx.fillText(
        !ev.ultraCold
          ? (zh ? "热噪声剧烈震荡：先把稀释制冷机降到 0.5 K 以下" : "THERMAL NOISE: COOL CRYOSTAGE BELOW 0.5 K")
          : (!ev.goodBias
              ? (zh ? "零电压锁定中：调高偏置电流至 72–92% 压薄势垒" : "TRAPPED AT 0 V: TILT BIAS CURRENT TO 72–92%")
              : (zh ? "势垒已压薄！对准 8.6 GHz 台阶并点画布发射脉冲" : "READY: TUNE TO ~8.6 GHz & CLICK TO FIRE PULSE")),
        plotL + 14, plotB - 12
      );
    }

    // Right panel: Superconducting Circuit Chip + Live Millivoltmeter
    const rx = 414, ry = 44, rw = 148, rh = 222;
    ctx.fillStyle = pal.paper; ctx.fillRect(rx, ry, rw, rh);
    ctx.strokeStyle = ev.tunnelled ? pal.good : pal.muted;
    ctx.globalAlpha = ev.tunnelled ? 0.85 : 0.35;
    ctx.strokeRect(rx, ry, rw, rh);
    ctx.globalAlpha = 1;

    ctx.fillStyle = pal.muted; ctx.font = "700 9.5px monospace";
    ctx.fillText(zh ? "1 cm 超导芯片" : "1 CM SUPERCONDUCTOR", rx + 12, ry + 20);
    // Superconductor - Insulator - Superconductor sandwich schematic
    ctx.fillStyle = pal.primary; ctx.fillRect(rx + 20, ry + 42, 44, 24);
    ctx.fillStyle = pal.warn;    ctx.fillRect(rx + 66, ry + 40, 14, 28);
    ctx.fillStyle = pal.primary; ctx.fillRect(rx + 82, ry + 42, 44, 24);
    ctx.fillStyle = pal.ink; ctx.font = "700 9px monospace";
    ctx.fillText("S", rx + 39, ry + 57);
    ctx.fillText("I", rx + 70, ry + 57);
    ctx.fillText("S", rx + 101, ry + 57);
    ctx.fillStyle = pal.muted; ctx.font = "600 9px sans-serif";
    ctx.fillText(zh ? "约瑟夫森三明治结" : "Josephson Sandwich", rx + 26, ry + 84);

    // Digital Millivoltmeter box
    ctx.fillStyle = pal.bg; ctx.fillRect(rx + 14, ry + 104, rw - 28, 66);
    ctx.strokeStyle = ev.tunnelled ? pal.good : (ev.classicalSpill ? pal.err : pal.grid);
    ctx.lineWidth = 1.6;
    ctx.strokeRect(rx + 14, ry + 104, rw - 28, 66);
    ctx.fillStyle = pal.muted; ctx.font = "600 9px monospace";
    ctx.fillText("VOLTMETER (mV)", rx + 24, ry + 122);
    ctx.fillStyle = ev.tunnelled ? pal.good : (ev.classicalSpill ? pal.err : pal.ink);
    ctx.font = "700 22px monospace";
    ctx.fillText(`${ev.voltageMv > 0 ? "+" : ""}${ev.voltageMv.toFixed(2)}`, rx + 24, ry + 154);

    ctx.fillStyle = ev.tunnelled ? pal.good : pal.muted;
    ctx.font = "600 9.5px sans-serif";
    ctx.fillText(
      ev.tunnelled ? (zh ? "✓ 宏观量子逃逸已捕获" : "✓ QUANTUM ESCAPE")
      : (ev.classicalSpill ? (zh ? "✗ 经典滑坡无效" : "✗ CLASSICAL SPILL") : (zh ? "零电压超导态" : "ZERO-VOLTAGE STATE")),
      rx + 16, ry + 196
    );
    return;
  }

  // ==================================================================
  // 2025 LAB 2: CHEMISTRY · MOF MOLECULAR HOTEL (POROUS LATTICE)
  // ==================================================================
  if (mission.id === "chemistry-2025") {
    const pitch = 44 + (ev.strut - 0.4) * 32; // expands/shrinks live with strut slider!
    const targetName = ev.target === "h2o" ? (zh ? "沙漠水分子 H₂O" : "Desert H₂O") : (zh ? "二氧化碳 CO₂" : "Carbon CO₂");
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? `MOF 金属有机框架 · 孔径 ${ev.strut.toFixed(1)} nm · 目标：${targetName}` : `MOF CRYSTAL FRAMEWORK · PORE ${ev.strut.toFixed(1)} NM · TARGET: ${targetName}`, 16, 22);

    // Draw glowing crystalline MOF lattice centered on Canvas
    const cols = 4, rows = 2;
    const totalW = (cols - 1) * pitch, totalH = (rows - 1) * pitch;
    const ox = (W - totalW) / 2, oy = 166 - totalH / 2;

    // Organic struts (links between metal cornerstones)
    ctx.strokeStyle = ev.win ? pal.good : pal.primary;
    ctx.lineWidth = 2.6;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = ox + c * pitch, y = oy + r * pitch;
        if (c < cols - 1) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + pitch, y); ctx.stroke(); }
        if (r < rows - 1) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + pitch); ctx.stroke(); }
        // Diagonal subtle depth strut
        if (c < cols - 1 && r < rows - 1) {
          ctx.fillStyle = ev.win ? pal.band2 : pal.band1;
          ctx.fillRect(x + 4, y + 4, pitch - 8, pitch - 8);
          if (ev.hooks) {
            // Polar binding hooks pointing inward inside each pore room
            ctx.strokeStyle = pal.warn; ctx.lineWidth = 1.6;
            const cx = x + pitch / 2, cy = y + pitch / 2;
            ctx.beginPath();
            ctx.moveTo(cx, y + 5); ctx.lineTo(cx, y + 14);
            ctx.moveTo(cx, y + pitch - 5); ctx.lineTo(cx, y + pitch - 14);
            ctx.stroke();
            ctx.strokeStyle = ev.win ? pal.good : pal.primary; ctx.lineWidth = 2.6;
          }
        }
      }
    }
    // Metal cornerstone nodes
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = ox + c * pitch, y = oy + r * pitch;
        ctx.beginPath(); ctx.arc(x, y, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = pal.warn; ctx.fill();
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.8; ctx.stroke();
      }
    }

    // Animated Gas Molecules: Neutral grey N2 (air) + Bright Target molecules (H2O / CO2)
    for (let i = 0; i < 9; i++) {
      const mx = ((i * 78 + tick * 2.1) % (W - 40)) + 20;
      const my = 48 + ((i * 53) % 210);
      const isTarget = i % 2 === 0;
      if (isTarget && !ev.tooTight && ev.hooks && i < 6) {
        // Dock neatly inside the 3 central MOF rooms!
        const roomIdx = Math.floor(i / 2);
        const rx = ox + roomIdx * pitch + pitch / 2 + Math.sin(tick * 0.08 + i) * 3;
        const ry = oy + pitch / 2 + Math.cos(tick * 0.09 + i) * 3;
        ctx.beginPath(); ctx.arc(rx, ry, ev.target === "h2o" ? 7 : 8.5, 0, Math.PI * 2);
        ctx.fillStyle = ev.win ? pal.good : pal.primary; ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.font = "700 8px monospace";
        ctx.fillText(ev.target === "h2o" ? "H₂O" : "CO₂", rx - 8, ry + 3);
      } else if (!isTarget && ev.tooLoose && i < 6) {
        // Unwanted N2 floods into oversized pores!
        const roomIdx = Math.floor(i / 2);
        const rx = ox + roomIdx * pitch + pitch / 2 + Math.cos(tick * 0.1 + i) * 10;
        const ry = oy + pitch / 2 + Math.sin(tick * 0.1 + i) * 10;
        ctx.beginPath(); ctx.arc(rx, ry, 7, 0, Math.PI * 2);
        ctx.fillStyle = pal.err; ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.font = "700 8px monospace";
        ctx.fillText("N₂", rx - 5, ry + 3);
      } else {
        // Drifting outside / bouncing past
        const bounceY = ev.tooTight && isTarget ? (my < 155 ? 58 : 268) : my;
        ctx.beginPath(); ctx.arc(mx, bounceY, isTarget ? 6.5 : 5.5, 0, Math.PI * 2);
        ctx.fillStyle = isTarget ? pal.primary : pal.muted;
        ctx.globalAlpha = isTarget ? 0.88 : 0.45;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    ctx.fillStyle = ev.win ? pal.good : (ev.tooTight || ev.tooLoose ? pal.err : pal.warn);
    ctx.font = "600 11px sans-serif";
    ctx.fillText(
      ev.win
        ? (zh ? "精准捕获！目标分子整齐住进 MOF 分子旅馆，普通氮气自动放行" : "EXACT FIT! TARGET MOLECULES DOCK INSIDE MOF PORES WHILE N₂ PASSES BY")
        : (ev.tooTight
            ? (zh ? "孔径太窄：目标分子被挡在门外，拉长有机分子杆试试" : "PORES TOO NARROW: TARGET MOLECULES BOUNCE OUTSIDE")
            : (ev.tooLoose
                ? (zh ? "孔径太大：空气里大量无用氮气（N₂）涌进房间占满空间！" : "PORES TOO WIDE: ORDINARY N₂ FLOODS THE MOLECULAR HOTEL!")
                : (zh ? "孔径刚合适！再打开「极性吸附钩」把目标分子稳稳留住" : "GREAT PORE SIZE! SWITCH POLAR BINDING HOOKS ON TO LOCK MOLECULES IN"))),
      16, 294
    );
    return;
  }

  // ==================================================================
  // 2025 LAB 3: MEDICINE · TREG × FOXP3 IMMUNE PEACEKEEPER ARENA
  // ==================================================================
  if (mission.id === "medicine-2025") {
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? "外周免疫耐受显微台 · 保护健康细胞（绿）并清除入侵病菌（红）" : "PERIPHERAL IMMUNE ARENA · PROTECT SELF-CELLS (GREEN) & CLEAR GERMS (RED)", 16, 22);

    // Healthy self-cells along bottom-left tissue bed
    const underAttack = ev.selfSafety < 80;
    for (let i = 0; i < 8; i++) {
      const cx = 54 + (i % 4) * 66, cy = 194 + Math.floor(i / 4) * 52;
      const shake = underAttack ? Math.sin(tick * 0.55 + i) * 3.5 : 0;
      ctx.beginPath(); ctx.arc(cx + shake, cy, 17, 0, Math.PI * 2);
      ctx.fillStyle = underAttack ? pal.err : pal.good;
      ctx.globalAlpha = underAttack ? 0.28 : 0.22;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = underAttack ? pal.err : pal.good;
      ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + shake, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = underAttack ? pal.err : pal.good; ctx.fill();
    }
    ctx.fillStyle = underAttack ? pal.err : pal.good; ctx.font = "600 10px sans-serif";
    ctx.fillText(zh ? "自身健康器官细胞" : "HEALTHY SELF-CELLS", 38, 282);

    // Invading bacteria on right side
    const germCount = ev.pathogenClear >= 90 ? 2 : (ev.pathogenClear >= 60 ? 6 : 11);
    for (let i = 0; i < germCount; i++) {
      const gx = 352 + (i % 4) * 54 + Math.sin(tick * 0.08 + i) * 8;
      const gy = 84 + Math.floor(i / 4) * 58 + Math.cos(tick * 0.07 + i) * 6;
      ctx.beginPath(); ctx.arc(gx, gy, 9, 0, Math.PI * 2);
      ctx.fillStyle = pal.err; ctx.globalAlpha = ev.pathogenClear >= 90 ? 0.35 : 0.9; ctx.fill();
      ctx.globalAlpha = 1;
      // Spikes
      ctx.strokeStyle = pal.err; ctx.lineWidth = 1.4;
      for (let a = 0; a < 6; a++) {
        const ang = (a / 6) * Math.PI * 2 + tick * 0.03;
        ctx.beginPath(); ctx.moveTo(gx + Math.cos(ang) * 9, gy + Math.sin(ang) * 9);
        ctx.lineTo(gx + Math.cos(ang) * 13, gy + Math.sin(ang) * 13); ctx.stroke();
      }
    }
    ctx.fillStyle = pal.err; ctx.font = "600 10px sans-serif";
    ctx.fillText(ev.pathogenClear >= 90 ? (zh ? "入侵病菌已肃清" : "GERMS CLEARED") : (zh ? "入侵病菌正在繁殖！" : "BACTERIA MULTIPLYING!"), 354, 282);

    // Killer T cells patrolling
    for (let i = 0; i < 5; i++) {
      const tx = underAttack ? (90 + (i * 42) + Math.sin(tick * 0.14 + i) * 18) : (325 + Math.cos(tick * 0.09 + i) * 44);
      const ty = underAttack ? (175 + Math.cos(tick * 0.16 + i) * 28) : (104 + i * 28);
      ctx.beginPath(); ctx.arc(tx, ty, 7, 0, Math.PI * 2);
      ctx.fillStyle = pal.warn; ctx.fill();
    }

    // Blue Treg Peacekeeper Shields orbiting self-cells when FOXP3 ON!
    const tregDots = ev.foxOn ? Math.max(0, Math.round(ev.treg / 3)) : 0;
    for (let i = 0; i < tregDots; i++) {
      const ang = (i / Math.max(1, tregDots)) * Math.PI * 2 + tick * 0.04;
      const sx = 160 + Math.cos(ang) * (95 + (i % 2) * 20);
      const sy = 152 + Math.sin(ang) * 62;
      ctx.beginPath(); ctx.arc(sx, sy, 9.5, 0, Math.PI * 2);
      ctx.strokeStyle = pal.primary; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = pal.primary; ctx.fill();
    }

    ctx.fillStyle = ev.win ? pal.good : pal.warn; ctx.font = "700 11px sans-serif";
    ctx.fillText(
      ev.win
        ? (zh ? "黄金平衡达成：FOXP3 驱动 Treg 护住自己人，杀手 T 细胞精准消灭病菌！" : "BALANCE ACHIEVED: FOXP3 TREGS PROTECT SELF WHILE KILLER CELLS CLEAR GERMS!")
        : (!ev.foxOn
            ? (zh ? "警报：FOXP3 基因关闭，无维和部队——发生自身免疫误伤！" : "ALERT: FOXP3 OFF — ZERO PEACEKEEPERS, AUTOIMMUNE FRIENDLY FIRE!")
            : (ev.treg < 10
                ? (zh ? "维和 Treg 比例偏低：健康细胞仍在遭误伤，请调高至 10%–18%" : "TOO FEW TREGS: SELF-CELLS STILL HIT — RAISE TO 10%–18%")
                : (zh ? "维和刹车踩得太死：杀手 T 细胞全被按住，病菌趁机暴增！" : "TOO MANY TREGS: IMMUNE BRAKES LOCKED, BACTERIA OVERRUN!"))),
      16, 44
    );
    return;
  }

  // ==================================================================
  // 2025 LAB 4: LITERATURE · KRASZNAHORKAI UNBROKEN SYNTAX RHYTHM DESK
  // ==================================================================
  if (mission.id === "literature-2025") {
    ctx.fillStyle = pal.paper; ctx.fillRect(20, 18, W - 40, H - 36);
    ctx.strokeStyle = ev.win ? pal.good : pal.muted;
    ctx.globalAlpha = ev.win ? 0.78 : 0.35;
    ctx.strokeRect(20, 18, W - 40, H - 36);
    ctx.globalAlpha = 1;

    ctx.fillStyle = pal.primary; ctx.font = "700 10px monospace";
    ctx.fillText(zh ? "克拉斯诺霍尔卡伊 · 句法呼吸波与废墟凝视实验台" : "KRASZNAHORKAI · UNBROKEN SYNTAX WAVE & ARTISTIC GAZE", 38, 42);

    // Draw syntax waveform: choppy broken shards at low flow, hypnotic unbroken ribbon at high flow!
    if (!ev.unbroken) {
      const segs = 12 - Math.floor(ev.flow / 14);
      ctx.strokeStyle = pal.muted; ctx.lineWidth = 2.4;
      for (let i = 0; i < segs; i++) {
        const sx = 44 + i * (490 / segs);
        const sw = (490 / segs) * 0.56;
        const sy = 148 + Math.sin(i * 1.9) * 28;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + sw, sy + (i % 2 ? -14 : 14)); ctx.stroke();
        ctx.beginPath(); ctx.arc(sx + sw + 5, sy + (i % 2 ? -14 : 14), 2.5, 0, Math.PI * 2);
        ctx.fillStyle = pal.err; ctx.fill(); // hard periods chopping flow
      }
      ctx.fillStyle = pal.muted; ctx.font = "600 13px Georgia, serif";
      ctx.fillText(zh ? "雨下着。钟停了。街上没人。一切很糟。" : "Rain fell. Clocks stopped. Empty street. Bad day.", 46, 224);
    } else {
      // Continuous unbroken hypnotic breath wave across the entire page!
      ctx.beginPath();
      for (let x = 38; x <= W - 38; x += 3) {
        const y = 142 + Math.sin((x + tick * 1.6) * 0.028) * 34 + Math.cos((x - tick) * 0.015) * 14;
        if (x === 38) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = ev.artLens ? pal.good : pal.warn;
      ctx.lineWidth = 3.2; ctx.stroke();

      ctx.fillStyle = ev.artLens ? pal.ink : pal.muted;
      ctx.font = "italic 13.5px Georgia, serif";
      ctx.fillText(
        ev.artLens
          ? (zh ? "……连绵的秋雨穿过空荡广场，仿佛整座小镇屏住呼吸，在崩塌边缘仍凝视着微弱却不肯熄灭的艺术之光……" : "...as autumn rain sweeps the quiet square without a single pause, holding fast to art's stubborn light amid the storm...")
          : (zh ? "（虽然句子拉长了，但叙事视角仍停留在猎奇或麻木逃避，缺少直面命运的艺术力量）" : "(Unbroken rhythm is flowing, yet the lens still leans on spectacle or numb escape rather than art's witness)"),
        38, 228
      );
    }

    ctx.fillStyle = ev.win ? pal.good : pal.warn; ctx.font = "600 11px sans-serif";
    ctx.fillText(
      ev.win
        ? (zh ? "共鸣达成：绵长单句旋涡 + 废墟中的艺术凝视，让文学在动荡年代安顿人心" : "RESONANCE: UNBROKEN RHYTHM + ARTISTIC WITNESS REAFFIRM HUMAN DIGNITY")
        : (zh ? "提示：将句流推至 78%+ 消除断裂句号，并选择「废墟中的艺术凝视」视角" : "TIP: PUSH SYNTAX FLOW ABOVE 78% AND SELECT 'VISIONARY ART WITNESS'"),
      38, 266
    );
    return;
  }

  // ==================================================================
  // 2025 LAB 5: PEACE · CITIZEN VERIFIABLE BALLOT & NON-VIOLENT AUDIT
  // ==================================================================
  if (mission.id === "peace-2025") {
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? "公民和平核验台 · 逐站原始票单与非暴力公信力检验" : "CITIZEN VERIFICATION DESK · OPEN TALLIES & NON-VIOLENT TRUST", 16, 22);

    // Top row: 8 mini polling station receipt tiles
    const verifiedStations = ev.hasTally && ev.hasObs && !ev.hasRumor ? 8 : (ev.hasTally ? 5 : (ev.hasObs ? 3 : 0));
    for (let i = 0; i < 8; i++) {
      const sx = 24 + i * 67, sy = 42, sw = 58, sh = 46;
      const ok = i < verifiedStations;
      ctx.fillStyle = ok ? pal.band2 : pal.band1;
      ctx.fillRect(sx, sy, sw, sh);
      ctx.strokeStyle = ok ? pal.good : (ev.hasRumor ? pal.err : pal.grid);
      ctx.strokeRect(sx, sy, sw, sh);
      ctx.fillStyle = ok ? pal.good : pal.muted;
      ctx.font = "700 9.5px monospace";
      ctx.fillText(`ST-0${i + 1}`, sx + 10, sy + 19);
      ctx.font = "700 11px sans-serif";
      ctx.fillText(ok ? "✓ OK" : (ev.hasRumor ? "✗ ?" : "—"), sx + 12, sy + 36);
    }

    // Two large bars: Audit Verifiability & Non-Violent Civic Trust
    const bars = [
      { lbl: zh ? "独立逐站可核验度" : "AUDIT VERIFIABILITY", val: ev.verif / 100 },
      { lbl: zh ? "跨群体非暴力公信力" : "NON-VIOLENT CIVIC TRUST", val: ev.trust / 100 }
    ];
    bars.forEach((b, idx) => {
      const bx = 92 + idx * 236, bw = 160, maxH = 128, bh = Math.max(8, maxH * b.val), by = 244 - bh;
      ctx.fillStyle = pal.band1; ctx.fillRect(bx, 116, bw, maxH);
      ctx.fillStyle = b.val >= 0.9 ? pal.good : (b.val >= 0.45 ? pal.warn : pal.err);
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = pal.ink; ctx.font = "700 13px monospace"; ctx.textAlign = "center";
      ctx.fillText(`${Math.round(b.val * 100)}%`, bx + bw / 2, by - 8);
      ctx.fillStyle = pal.muted; ctx.font = "600 11px sans-serif";
      ctx.fillText(b.lbl, bx + bw / 2, 266);
    });
    ctx.textAlign = "left";
    if (ev.hasRumor) {
      ctx.fillStyle = pal.err; ctx.font = "700 11px sans-serif";
      ctx.fillText(zh ? "警报：转发未经核实的谣言会瞬间摧毁和平行动的公信力！请立刻取消勾选。" : "ALERT: UNVERIFIED RUMORS DESTROY CIVIC CREDIBILITY — UNCHECK IMMEDIATELY!", 34, 294);
    }
    return;
  }

  // ==================================================================
  // 2025 LAB 6: ECONOMICS · MOKYR + AGHION-HOWITT 200-YEAR GROWTH ENGINE
  // ==================================================================
  if (mission.id === "economics-2025") {
    const padL = 56, padR = 548, padT = 40, padB = 248;
    const maxGdp = 11.0;
    const yOf = (val) => padB - (Math.min(maxGdp, Math.max(0, val)) / maxGdp) * (padB - padT);

    ctx.strokeStyle = pal.muted; ctx.globalAlpha = 0.42;
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padB); ctx.lineTo(padR, padB); ctx.stroke();
    ctx.globalAlpha = 1;

    // Dashed stagnation baseline (1.2x)
    const yStag = yOf(1.5);
    ctx.strokeStyle = pal.err; ctx.setLineDash([5, 5]); ctx.globalAlpha = 0.65;
    ctx.beginPath(); ctx.moveTo(padL, yStag); ctx.lineTo(padR, yStag); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;
    ctx.fillStyle = pal.muted; ctx.font = "600 10px sans-serif";
    ctx.fillText(zh ? "前两千年停滞天花板 (~1.5×)" : "PRE-1800 STAGNATION TRAP (~1.5×)", padL + 8, yStag - 7);

    // Sustained takeoff zone (6.0x+)
    ctx.fillStyle = pal.band2; ctx.fillRect(padL, padT, padR - padL, yOf(6.0) - padT);
    ctx.fillStyle = pal.good; ctx.font = "600 10px sans-serif";
    ctx.fillText(zh ? "持续经济增长起飞带 (≥ 6.0×)" : "SUSTAINED GROWTH TAKEOFF (≥ 6.0×)", padL + 8, padT + 15);

    ctx.fillStyle = pal.muted; ctx.font = "600 10px monospace";
    [1, 3, 6, 9].forEach(v => ctx.fillText(`${v}×`, 20, yOf(v) + 4));
    ["1800", "1870", "1950", "2025"].forEach((yl, idx) => {
      const x = padL + (idx / 3) * (padR - padL);
      ctx.fillText(yl, x - 14, padB + 20);
    });

    // Plot era trajectory
    const eras = ev.eras;
    ctx.beginPath();
    eras.forEach((pt, idx) => {
      const x = padL + (idx / 3) * (padR - padL);
      const y = yOf(pt.gdp);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = ev.win ? pal.good : (ev.last.gdp >= 3.0 ? pal.warn : pal.err);
    ctx.lineWidth = 3.2; ctx.stroke();

    eras.forEach((pt, idx) => {
      const x = padL + (idx / 3) * (padR - padL);
      const y = yOf(pt.gdp);
      ctx.beginPath(); ctx.arc(x, y, 5.8, 0, Math.PI * 2);
      ctx.fillStyle = pt.gdp >= 6.0 ? pal.good : (pt.gdp >= 2.2 ? pal.warn : pal.primary);
      ctx.fill();
      ctx.fillStyle = pal.ink; ctx.font = "700 10px monospace";
      ctx.fillText(`${pt.gdp.toFixed(1)}×`, x - 14, y - 10);
    });
    return;
  }

  // ------------------------------------------------------------------
  // 2026 LAB 1. PHYSICS · ICECUBE DEPTH + AIMING ANGLE + CLICKABLE CHERENKOV DOMS
  // ------------------------------------------------------------------
  if (mission.id === "physics") {
    const depth = Number(cfg.depth);
    const angle = Number(cfg.angle);
    // Atmospheric / shallow bubble / deep clear ice / solid Earth bands
    ctx.fillStyle = pal.band1; ctx.fillRect(0, 28, W, 84);
    ctx.fillStyle = pal.band2; ctx.fillRect(0, 112, W, 146);
    ctx.fillStyle = pal.band3; ctx.fillRect(0, 258, W, 52);

    // Bubble haze in shallow ice
    const bubbleAlpha = Math.max(0.02, (1 - ev.clarity / 100) * 0.45);
    ctx.fillStyle = pal.dot;
    for (let b = 0; b < 32; b++) {
      ctx.globalAlpha = bubbleAlpha;
      ctx.beginPath();
      ctx.arc((b * 47 + 18) % W, 36 + (b * 19) % 72, 2 + (b % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px sans-serif";
    ctx.fillText(zh ? "浅层气泡冰 (0–1,400m) · 光线严重散射" : "SHALLOW BUBBLY ICE (0–1,400m) · HIGH SCATTER", 14, 20);
    ctx.fillText(zh ? "深层洁净古冰 (1,450–2,450m) · 极度澄澈" : "DEEP CLEAR ANTARCTIC ICE (1,450–2,450m)", 14, 128);
    ctx.fillText(zh ? "脚下整颗地球 (12,742 km 天然岩石滤网)" : "SOLID PLANET EARTH (12,742 KM ROCK SHIELD)", 14, 278);

    // Moving optical array position driven directly by Depth Slider!
    const arrayTop = Math.round(38 + ((depth - 100) / 2400) * 110);
    for (let c = 0; c < 8; c++) for (let r = 0; r < 4; r++) {
      ctx.beginPath();
      ctx.arc(105 + c * 54, arrayTop + r * 24, 3.1, 0, Math.PI * 2);
      ctx.fillStyle = pal.dot;
      ctx.fill();
    }

    // Aiming cone compass indicator on right corner
    const cx = 528, cy = 62, cr = 26;
    ctx.strokeStyle = pal.muted; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - cr, cy); ctx.lineTo(cx + cr, cy); ctx.stroke();
    ctx.globalAlpha = 1;
    const rad = (-angle * Math.PI) / 180;
    ctx.strokeStyle = angle <= -15 ? pal.good : pal.err;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(rad) * (cr - 4), cy + Math.sin(rad) * (cr - 4)); ctx.stroke();
    ctx.fillStyle = pal.muted; ctx.font = "600 9.5px monospace";
    ctx.fillText(`${angle > 0 ? "+" : ""}${angle}°`, cx - 15, cy + cr + 13);

    // Atmospheric Muon Rain when looking up
    if (ev.muonNoise > 0) {
      const cnt = Math.min(28, Math.max(6, Math.round(ev.muonNoise / 35000)));
      for (let i = 0; i < cnt; i++) {
        const x = ((i * 63 + tick * 2.8) % (W - 90)) + 18;
        const y = ((i * 41 + tick * 4.5) % 240);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8, y + 24);
        ctx.strokeStyle = pal.err; ctx.globalAlpha = 0.62; ctx.lineWidth = 1.6; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Upward Cosmic Neutrino & 3 CLICKABLE Cherenkov DOM Spheres when readyToTrack!
    if (ev.readyToTrack) {
      const locked = cfg.lockedNodes || [];
      const prog = ((tick % 105) / 105);
      // Faint Cherenkov trajectory guide
      ctx.beginPath();
      ctx.moveTo(115, 252); ctx.lineTo(475, 132);
      ctx.strokeStyle = pal.primary; ctx.globalAlpha = ev.win ? 0.55 : 0.22; ctx.lineWidth = ev.win ? 5 : 2; ctx.stroke();
      ctx.globalAlpha = 1;

      // Animated traveling neutrino photon cone
      const px = 115 + 360 * prog, py = 252 - 120 * prog;
      ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.fill();

      // 3 interactive clickable spheres
      PHYSICS_DOM_NODES.forEach((node, idx) => {
        const isLocked = locked.includes(node.id);
        const isNext = !isLocked && locked.length === idx;
        const pulse = isNext ? 14 + Math.sin(tick * 0.16) * 4.5 : (isLocked ? 14 : 10);
        ctx.beginPath(); ctx.arc(node.x, node.y, pulse, 0, Math.PI * 2);
        ctx.strokeStyle = isLocked ? pal.good : pal.primary;
        ctx.lineWidth = isNext ? 2.4 : 1.6;
        ctx.globalAlpha = isNext || isLocked ? 0.92 : 0.45;
        ctx.stroke();

        ctx.beginPath(); ctx.arc(node.x, node.y, isLocked ? 7 : 5.5, 0, Math.PI * 2);
        ctx.fillStyle = isLocked ? pal.good : (isNext ? pal.primary : pal.muted);
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.fillStyle = pal.ink; ctx.font = "700 10.5px monospace";
        ctx.fillText(`#${node.id} (${node.ns})`, node.x - 24, node.y - 18);
      });
    }
    return;
  }

  // ------------------------------------------------------------------
  // 2. MEDICINE · 400–650nm LASER SPECTRUM + DUAL-CHANNEL OSCILLOSCOPE
  // ------------------------------------------------------------------
  if (mission.id === "medicine") {
    const nm = Number(cfg.wavelength);
    const hz = Number(cfg.freq);
    const laserColor = wavelengthToRgb(nm);
    const periodPx = hz > 0 ? Math.max(32, Math.round(320 / Math.max(4, hz) * 3)) : 0;

    ctx.fillStyle = pal.good; ctx.font = "600 11px sans-serif";
    ctx.fillText(zh ? `通道 1 · 目标脑细胞电位（照射光波：${nm} nm）` : `CH 1 · TARGET NEURON (${nm} nm LASER)`, 14, 24);
    ctx.fillStyle = pal.muted;
    ctx.fillText(zh ? "通道 2 · 旁边无辜邻居细胞（必须保持一条直线）" : "CH 2 · NEIGHBORING CELLS (MUST STAY QUIET)", 14, 168);

    // Draw laser pulse columns in real spectral wavelength color!
    if (cfg.tool === "chr2") {
      ctx.fillStyle = laserColor;
      if (hz === 0) {
        ctx.globalAlpha = 0.14; ctx.fillRect(14, 34, W - 28, 108);
      } else {
        ctx.globalAlpha = 0.17;
        for (let x = 44; x < W - 20; x += periodPx) ctx.fillRect(x, 34, 14, 108);
      }
      ctx.globalAlpha = 1;
    }

    // Channel 1 trace
    ctx.beginPath();
    for (let x = 14; x < W - 14; x += 2.5) {
      let dy = Math.sin((x + tick) * 0.09) * 2.2;
      if (cfg.tool === "electrode") {
        dy = Math.sin((x + tick * 3.5) * 0.34) * 34 + Math.cos(x * 0.17) * 16;
      } else if (cfg.tool === "drug") {
        dy = -16 * (1 - Math.exp(-x / 340)) + Math.sin(x * 0.05) * 3;
      } else if (ev.spectralMatch >= 30) {
        const amp = (ev.spectralMatch / 100) * 74;
        if (hz === 0) {
          // Continuous glare causes desensitization/fatigue decay!
          dy = -amp * Math.exp(-x / 120) + Math.sin(x * 0.1) * 2;
        } else if (hz > 28) {
          // Overdrive jitter
          dy = -amp * 0.35 * (0.5 + 0.5 * Math.sin((x + tick * 3) * 0.32));
        } else {
          const phase = (x - 44 + periodPx * 10 + Math.floor(tick * 1.4)) % periodPx;
          if (phase >= 0 && phase < 18) dy = -Math.sin((phase / 18) * Math.PI) * amp;
        }
      }
      if (x === 14) ctx.moveTo(x, 124 + dy); else ctx.lineTo(x, 124 + dy);
    }
    ctx.strokeStyle = ev.win ? pal.good : (cfg.tool === "chr2" ? laserColor : pal.err);
    ctx.lineWidth = 2.4; ctx.stroke();

    // Channel 2 trace (Neighbor cells)
    ctx.beginPath();
    for (let x = 14; x < W - 14; x += 3) {
      let dy = Math.sin((x + tick) * 0.07) * 1.6;
      if (cfg.tool === "electrode") dy = Math.sin((x + tick * 3.5) * 0.31) * 30 + Math.cos(x * 0.21) * 14;
      else if (cfg.tool === "drug") dy = -12 * (1 - Math.exp(-x / 360));
      if (x === 14) ctx.moveTo(x, 260 + dy); else ctx.lineTo(x, 260 + dy);
    }
    ctx.strokeStyle = cfg.tool === "chr2" ? pal.good : pal.err;
    ctx.lineWidth = 2.2; ctx.stroke();
    return;
  }

  // ------------------------------------------------------------------
  // 3. CHEMISTRY · 3D CHIRAL MIRROR ROTATOR (LEFT) + SOAI CURVE (RIGHT)
  // ------------------------------------------------------------------
  if (mission.id === "chemistry") {
    // Left Half: Interactive 3D Chiral Tetrahedron Rotation Toy
    const rotRad = (Number(cfg.rot || 0) * Math.PI) / 180;
    ctx.fillStyle = pal.band1; ctx.fillRect(12, 12, 232, H - 24);
    ctx.strokeStyle = pal.grid; ctx.strokeRect(12, 12, 232, H - 24);
    ctx.fillStyle = pal.muted; ctx.font = "600 10px sans-serif";
    ctx.fillText(zh ? "3D 左右手镜像验证（拖动旋转）" : "3D CHIRAL MIRROR TEST", 22, 30);

    function drawChiralMol(cx, cy, mirrorSign, angle) {
      const atoms = [
        { x: 0, y: -38, z: 0, col: pal.primary, lbl: "A" },
        { x: mirrorSign * 34 * Math.cos(angle), y: 20, z: 34 * Math.sin(angle), col: pal.good, lbl: "B" },
        { x: mirrorSign * 34 * Math.cos(angle + 2.1), y: 20, z: 34 * Math.sin(angle + 2.1), col: pal.warn, lbl: "C" },
        { x: mirrorSign * 34 * Math.cos(angle + 4.2), y: 20, z: 34 * Math.sin(angle + 4.2), col: pal.err, lbl: "D" }
      ];
      atoms.sort((a, b) => a.z - b.z);
      atoms.forEach(a => {
        ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + a.x, cy + a.y + a.z * 0.22); ctx.stroke();
        const r = 7 + (a.z / 34) * 2.5;
        ctx.beginPath(); ctx.arc(cx + a.x, cy + a.y + a.z * 0.22, r, 0, Math.PI * 2);
        ctx.fillStyle = a.col; ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.font = "700 9px monospace";
        ctx.fillText(a.lbl, cx + a.x - 3, cy + a.y + a.z * 0.22 + 3);
      });
      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fillStyle = pal.ink; ctx.fill();
    }
    // Mirror plane dashed line
    ctx.strokeStyle = pal.muted; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(128, 42); ctx.lineTo(128, 252); ctx.stroke();
    ctx.setLineDash([]);
    drawChiralMol(74, 152, 1, rotRad);
    drawChiralMol(182, 152, -1, 0);
    ctx.fillStyle = pal.muted; ctx.font = "600 10px sans-serif";
    ctx.fillText(zh ? "左手 L (旋转中)" : "Left L (Rotating)", 32, 274);
    ctx.fillText(zh ? "右手 R (固定)" : "Right R (Fixed)", 148, 274);

    // Right Half: Live Step-by-Step Soai Amplification Curve
    const padL = 290, padR = 556, padT = 44, padB = 254;
    ctx.strokeStyle = pal.muted; ctx.globalAlpha = 0.45;
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padB); ctx.lineTo(padR, padB); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = pal.muted; ctx.font = "600 10px sans-serif";
    ctx.fillText("100%", padL - 32, padT + 4);
    ctx.fillText("0%", padL - 22, padB);
    ctx.fillText(zh ? "自催化循环轮次 (0 → 5 轮)" : "AMPLIFICATION ROUNDS (0 → 5)", padL + 42, padB + 26);

    const pts = ev.curve;
    ctx.beginPath();
    pts.forEach((v, i) => {
      const x = padL + (i / 5) * (padR - padL);
      const y = padB - (v / 100) * (padB - padT);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = ev.win ? pal.good : (cfg.mech === "autocat" ? pal.warn : pal.muted);
    ctx.lineWidth = 3; ctx.stroke();

    pts.forEach((v, i) => {
      const x = padL + (i / 5) * (padR - padL);
      const y = padB - (v / 100) * (padB - padT);
      ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = ev.win ? pal.good : pal.primary; ctx.fill();
      ctx.fillStyle = pal.ink; ctx.font = "600 9.5px monospace";
      ctx.fillText(`${v}%`, x - 11, y - 10);
    });
    return;
  }

  // ------------------------------------------------------------------
  // 4. LITERATURE · CLICKABLE TORN PAPYRUS FRAGMENT MANUSCRIPT
  // ------------------------------------------------------------------
  if (mission.id === "literature") {
    ctx.fillStyle = pal.paper; ctx.fillRect(24, 18, W - 48, H - 36);
    ctx.strokeStyle = ev.win ? pal.good : pal.muted;
    ctx.globalAlpha = ev.win ? 0.78 : 0.36;
    ctx.lineWidth = 1.5; ctx.strokeRect(24, 18, W - 48, H - 36);
    ctx.globalAlpha = 1;

    // Subtle horizontal papyrus fiber lines
    ctx.strokeStyle = pal.grid; ctx.lineWidth = 1;
    for (let y = 36; y < H - 24; y += 14) { ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(W - 30, y); ctx.stroke(); }

    ctx.font = "700 10.5px monospace"; ctx.fillStyle = pal.primary;
    ctx.fillText(zh ? "古希腊萨福纸莎草残片 · 编号 FR. 147 · 直接点击空白处编辑" : "SAPPHO PAPYRUS FRAGMENT 147 · CLICK TORN GAPS TO EDIT", 44, 46);

    if (cfg.method === "ai_fill") {
      ctx.font = "600 17px Georgia, serif"; ctx.fillStyle = pal.muted;
      ctx.fillText(zh ? "我记得海边温暖的夏风，一切都很平静美好，" : "I remember the sweet summer breeze by the shore,", 48, 114);
      ctx.fillText(zh ? "那段快乐的时光永远留在我们温柔的心间。" : "those happy days stay forever warm in our hearts.", 48, 158);
      ctx.fillStyle = pal.err; ctx.font = "600 11.5px sans-serif";
      ctx.fillText(zh ? "诊断：AI 补得过于工整油滑，2,600 年的沧桑留白被彻底抹平" : "RESULT: AI SMOOTHED AWAY 2,600 YEARS OF FRAGILE SILENCE", 48, 242);
    } else if (cfg.method === "footnote") {
      ctx.font = "500 14.5px monospace"; ctx.fillStyle = pal.muted;
      ctx.fillText(zh ? "第 4 行：残缺约 9 字符，动词完成时态存疑（参校卷十二）" : "L.4: lacuna ~9 chars; aorist verb uncertain (cf. Vol. XII)", 48, 114);
      ctx.fillText(zh ? "第 5 行：伊奥利亚方言异体拼写，情感指代缺乏佐证。" : "L.5: Aeolic dialect variant; emotional referent unattested.", 48, 158);
      ctx.fillStyle = pal.warn; ctx.font = "600 11.5px sans-serif";
      ctx.fillText(zh ? "诊断：考据准确，却像博物馆玻璃柜里冷冰冰的说明书" : "RESULT: ACCURATE FOOTNOTES, ZERO LIVING HEARTBEAT", 48, 242);
    } else {
      const gaps = cfg.gaps || [];
      ctx.font = "600 18px Georgia, serif";
      // Line 1
      ctx.fillStyle = pal.ink;
      ctx.fillText(zh ? "有人，我告诉你" : "someone, I tell you", 180, 118);
      // Line 2
      ctx.fillText(zh ? "在另一个时代" : "in another time", 54, 162);
      // Line 3
      ctx.fillText(zh ? "还会记得我们" : "will remember us", 54, 206);

      // 3 Clickable Torn Gap Zones
      LIT_GAP_BOXES.forEach((box, idx) => {
        const marked = gaps.includes(box.id);
        ctx.fillStyle = marked ? pal.band2 : pal.band3;
        ctx.fillRect(box.x, box.y, box.w, box.h);
        ctx.strokeStyle = marked ? pal.good : pal.warn;
        ctx.setLineDash(marked ? [] : [4, 4]);
        ctx.strokeRect(box.x, box.y, box.w, box.h);
        ctx.setLineDash([]);
        ctx.fillStyle = marked ? pal.good : pal.warn;
        ctx.font = marked ? "700 17px monospace" : "600 11px sans-serif";
        ctx.fillText(
          marked ? "[        ]" : (zh ? `点此标留白 #${idx + 1}` : `Click Gap #${idx + 1}`),
          box.x + (marked ? 8 : 10),
          box.y + 20
        );
      });

      ctx.fillStyle = ev.win ? pal.good : pal.warn;
      ctx.font = "600 11.5px sans-serif";
      ctx.fillText(
        ev.win
          ? (zh ? "余韵拉满：三处诚实方括号 + 当代跨文体，让沉默替时间呼吸" : "ALIVE: HONEST BRACKETS + HYBRID FORM LET SILENCE BREATHE")
          : (gaps.length < 3
              ? (zh ? `已标记 ${gaps.length}/3 处纸莎草空白 — 点击剩余虚线框放置 [   ]` : `Marked ${gaps.length}/3 torn gaps — click dashed gaps to place [   ]`)
              : (zh ? "留白已就位！再把右侧文体切换为「打破边界的跨文体」试试" : "Brackets placed! Now switch form to Modern Hybrid on the right")),
        48, 260
      );
    }
    return;
  }

  // ------------------------------------------------------------------
  // 5. PEACE · COURTROOM EVIDENCE CHAIN & APPEAL STRESS TEST
  // ------------------------------------------------------------------
  if (mission.id === "peace") {
    const pillars = [
      { lbl: zh ? "证人安全防线" : "WITNESS SAFETY", val: ev.protectedW ? 0.96 : 0.18 },
      { lbl: zh ? "一手核心铁证" : "PRIMARY PROOF", val: (ev.hasPrimary1 ? 0.48 : 0) + (ev.hasPrimary2 ? 0.48 : 0) },
      { lbl: zh ? "抗上诉法律效力" : "APPEAL RESILIENCE", val: ev.clampedProof / 100 }
    ];
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? "国际刑事法庭 · 证据链与上诉压力检验仪" : "INTERNATIONAL TRIBUNAL · EVIDENCE & APPEAL STRESS TEST", 16, 24);

    pillars.forEach((p, idx) => {
      const bx = 74 + idx * 166, bw = 100, maxH = 178, bh = Math.max(8, maxH * p.val), by = 244 - bh;
      ctx.fillStyle = pal.band1; ctx.fillRect(bx, 66, bw, maxH);
      ctx.fillStyle = p.val >= 0.9 ? pal.good : (p.val >= 0.45 ? pal.warn : pal.err);
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = pal.ink; ctx.font = "700 12px monospace"; ctx.textAlign = "center";
      ctx.fillText(`${Math.round(p.val * 100)}%`, bx + bw / 2, by - 8);
      ctx.fillStyle = pal.muted; ctx.font = "600 11px sans-serif";
      ctx.fillText(p.lbl, bx + bw / 2, 268);
    });
    if (ev.hasHearsay) {
      ctx.fillStyle = pal.err; ctx.font = "700 11.5px sans-serif";
      ctx.fillText(zh ? "警告：证据包混入了未经核实的传闻或主观猜测，上诉庭将驳回判决！" : "WARNING: HEARSAY OR UNVERIFIED GUESS IN DOSSIER — APPEAL WILL OVERTURN!", W / 2, 294);
    }
    ctx.textAlign = "left";
    return;
  }

  // ------------------------------------------------------------------
  // 6. ECONOMICS · 12-QUARTER MACRO EXPECTATIONS TRAJECTORY
  // ------------------------------------------------------------------
  const padL = 56, padR = 548, padT = 40, padB = 248;
  const maxInf = 14;
  const yOf = (val) => padB - (Math.min(maxInf, Math.max(0, val)) / maxInf) * (padB - padT);

  ctx.strokeStyle = pal.muted; ctx.globalAlpha = 0.42;
  ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padB); ctx.lineTo(padR, padB); ctx.stroke();
  ctx.globalAlpha = 1;

  // 2% Target calm band
  const yTarget = yOf(2.0);
  ctx.fillStyle = pal.band2; ctx.fillRect(padL, yOf(2.8), padR - padL, yOf(1.2) - yOf(2.8));
  ctx.strokeStyle = pal.good; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(padL, yTarget); ctx.lineTo(padR, yTarget); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = pal.good; ctx.font = "600 10.5px sans-serif";
  ctx.fillText(zh ? "物价平稳目标带 (2.0%)" : "CALM PRICE TARGET (2.0%)", padL + 8, yTarget - 7);

  ctx.fillStyle = pal.muted; ctx.font = "600 10px monospace";
  [0, 4, 8, 12].forEach(v => ctx.fillText(`${v}%`, 18, yOf(v) + 4));
  ["Q0", "Q3", "Q6", "Q9", "Q12"].forEach((ql, idx) => {
    const x = padL + (idx / 4) * (padR - padL);
    ctx.fillText(ql, x - 10, padB + 20);
  });

  // Draw historical trajectory
  const hist = ev.hist;
  ctx.beginPath();
  hist.forEach((pt, idx) => {
    const x = padL + (idx / 4) * (padR - padL);
    const y = yOf(pt.inf);
    if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = ev.win ? pal.good : (ev.last.inf > 5 ? pal.err : pal.warn);
  ctx.lineWidth = 3; ctx.stroke();

  hist.forEach((pt, idx) => {
    const x = padL + (idx / 4) * (padR - padL);
    const y = yOf(pt.inf);
    ctx.beginPath(); ctx.arc(x, y, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = Math.abs(pt.inf - 2.0) <= 0.8 ? pal.good : pal.err;
    ctx.fill();
    ctx.fillStyle = pal.ink; ctx.font = "700 10px monospace";
    ctx.fillText(`${pt.inf.toFixed(1)}%`, x - 12, y - 10);
  });
}

// Direct Canvas click handler for Physics DOM spheres & Literature torn papyrus gaps
function handleBossCanvasClick(canvas, missionId, cfg, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const sx = (clientX - rect.left) * (canvas.width / rect.width);
  const sy = (clientY - rect.top) * (canvas.height / rect.height);

  if (missionId === "physics-2025") {
    cfg.pulsed = true;
    const ev = evaluateLabState("physics-2025", cfg, "zh");
    return { changed: true, autoCheck: ev.win };
  }

  if (missionId === "physics") {
    const ev = evaluateLabState("physics", cfg, "zh");
    if (!ev.readyToTrack) return { changed: false };
    const locked = (cfg.lockedNodes || []).slice();
    const nextNode = PHYSICS_DOM_NODES[locked.length];
    if (!nextNode) return { changed: false };
    // Generous touch/click radius (34px) for kids on tablets & phones
    if (Math.hypot(sx - nextNode.x, sy - nextNode.y) <= 34) {
      locked.push(nextNode.id);
      cfg.lockedNodes = locked;
      return { changed: true, autoCheck: locked.length === 3 };
    }
    return { changed: false, wrongOrder: true };
  }

  if (missionId === "literature" && cfg.method === "brackets") {
    const gaps = (cfg.gaps || []).slice();
    for (const box of LIT_GAP_BOXES) {
      if (sx >= box.x - 10 && sx <= box.x + box.w + 10 && sy >= box.y - 10 && sy <= box.y + box.h + 10) {
        if (!gaps.includes(box.id)) {
          gaps.push(box.id);
          cfg.gaps = gaps;
          return { changed: true, autoCheck: gaps.length === 3 && cfg.form === "hybrid" };
        }
      }
    }
  }
  return { changed: false };
}
