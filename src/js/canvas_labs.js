/* ============================================================================
   NOBEL QUEST v5.0 — EIGHTEEN TACTILE PLAYABLE SCIENTIFIC LAB INSTRUMENTS
   6 Flagship 2026 Fog-of-War + 6 Verified 2025 Instruments + 6 Iconic Classics:
   - 2017 Physics: LIGO Gravitational-Wave Laser Interferometer
   - 2018 Physics: Optical Tweezers Tractor Beam & Living-Cell Trap
   - 2022 Physics: Quantum Entanglement & Bell's Inequality Analyzer
   - 2019 Chemistry: Lithium-Ion Battery Intercalation & Dendrite Sandbox
   - 2020 Chemistry: CRISPR-Cas9 Guide-RNA & NGG PAM Precision Console
   - 2021 Medicine: TRPV1 Heat/Chili & PIEZO2 Mechanical Touch Ion Channels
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

// Interactive DNA loci for 2020 CRISPR-Cas9 Classic Lab (580x310)
const CRISPR_DNA_SITES = [
  { pos: 1, x: 96,  seq: "GCA·TAA", pam: "ATA", hasPam: false, isTarget: false },
  { pos: 2, x: 222, seq: "TGA·CGT", pam: "AGG", hasPam: true,  isTarget: false },
  { pos: 3, x: 350, seq: "TAC·GGA", pam: "TGG", hasPam: true,  isTarget: true  },
  { pos: 4, x: 476, seq: "CCG·ATT", pam: "CTA", hasPam: false, isTarget: false }
];

// Compute real-time scientific metrics for HUD display and win checks (all 18 labs)
function evaluateLabState(missionId, cfg, lang) {
  const zh = lang === "zh";

  // ===================== ICONIC CLASSICS INSTRUMENTS (6) =====================
  if (missionId === "physics-2017") {
    const iso = Number(cfg.isolation);      // 0..100%
    const phase = Number(cfg.phaseDeg);     // 0..220 deg (ideal 172..188 deg dark fringe)
    const captured = Boolean(cfg.captured);
    const isoOk = iso >= 85;
    const phaseErr = Math.abs(phase - 180);
    const phaseOk = phaseErr <= 8;
    const darkCancel = Math.max(0, Math.round(100 * Math.cos((phaseErr * Math.PI) / 180)));
    const snr = Number(((iso / 100) * (darkCancel / 100) * (isoOk && phaseOk ? 24.0 : 4.2)).toFixed(1));
    const win = isoOk && phaseOk && captured;
    return {
      win, iso, phase, captured, isoOk, phaseOk, darkCancel, snr,
      hud: [
        { lbl: zh ? "多层主动隔震度" : "SEISMIC ISOLATION", val: `${iso}%`, cls: isoOk ? "good" : (iso >= 55 ? "warn" : "err") },
        { lbl: zh ? "激光臂相消锁定" : "DARK-FRINGE LOCK", val: `${phase}° (${darkCancel}%)`, cls: phaseOk ? "good" : (phaseErr <= 25 ? "warn" : "err") },
        { lbl: zh ? "黑洞啁啾信噪比" : "CHIRP SNR", val: `${snr} σ`, cls: win ? "good" : (isoOk && phaseOk ? "warn" : "err") }
      ],
      cue: isoOk && phaseOk && !captured
        ? (zh ? "暗斑已锁死！点击画布捕捉双黑洞并合啁啾波" : "Dark fringe locked! Click canvas to capture black-hole chirp")
        : ""
    };
  }

  if (missionId === "physics-2018") {
    const na = Number(cfg.na);             // 0.30..1.40 Numerical Aperture
    const power = Number(cfg.powerMw);     // 5..120 mW
    const trapped = Boolean(cfg.trapped);
    const naOk = na >= 1.15;
    const tooWeak = power < 18;
    const tooHot = power > 55;
    const powerOk = !tooWeak && !tooHot;
    const gradRatio = Number(((na / 1.15) * (naOk ? 1.45 : 0.72)).toFixed(2));
    const cellTempC = Number((22 + power * 0.34).toFixed(1));
    const win = naOk && powerOk && trapped;
    return {
      win, na, power, trapped, naOk, tooWeak, tooHot, powerOk, gradRatio, cellTempC,
      hud: [
        { lbl: zh ? "透镜数值孔径 NA" : "FOCUSING NA", val: `${na.toFixed(2)} NA`, cls: naOk ? "good" : (na >= 0.85 ? "warn" : "err") },
        { lbl: zh ? "梯度力 / 推力比" : "TRAP FORCE RATIO", val: `${gradRatio}×`, cls: naOk ? "good" : "err" },
        { lbl: zh ? "活细胞温度监测" : "CELL TEMP", val: `${cellTempC}°C`, cls: tooHot ? "err" : (tooWeak ? "warn" : "good") }
      ],
      cue: naOk && powerOk && !trapped
        ? (zh ? "光阱就绪！点击画布中央无损夹住飘动活细胞" : "Optical trap ready! Click canvas to lock drifting live cell")
        : ""
    };
  }

  if (missionId === "physics-2022") {
    const isEnt = cfg.source === "entangled";
    const ang = Number(cfg.angleDeg); // 0..90 deg
    const rad = (ang * Math.PI) / 180;
    const batches = Number(cfg.batches || 0);
    const theoreticalS = isEnt
      ? Math.abs(3 * Math.cos(2 * rad) - Math.cos(6 * rad))
      : Math.min(2.0, Math.abs(1.38 + 0.58 * Math.cos(2 * rad)));
    const sVal = batches > 0 ? Number(theoreticalS.toFixed(2)) : 0;
    const bellBroken = isEnt && sVal > 2.40;
    const win = bellBroken && batches >= 2;
    return {
      win, isEnt, ang, batches, theoreticalS, sVal, bellBroken,
      hud: [
        { lbl: zh ? "光子源模式" : "PHOTON SOURCE", val: isEnt ? (zh ? "量子纠缠对" : "Entangled Pairs") : (zh ? "经典预装手套" : "Classical Gloves"), cls: isEnt ? "good" : "warn" },
        { lbl: zh ? "实测贝尔值 S (经典≤2)" : "BELL S-VALUE (CLASSICAL≤2)", val: batches > 0 ? sVal.toFixed(2) : "—", cls: bellBroken ? "good" : (sVal > 2.0 ? "warn" : "err") },
        { lbl: zh ? "光子计数批次" : "PHOTON BATCHES", val: `${batches * 100} / 200+`, cls: batches >= 2 ? "good" : "warn" }
      ],
      cue: isEnt && theoreticalS > 2.40 && batches < 2
        ? (zh ? "偏振角已对准！点击画布发射纠缠光子对打破 S=2 上限" : "Angle aligned! Click canvas to fire entangled pairs past S = 2.00")
        : ""
    };
  }

  if (missionId === "chemistry-2019") {
    const safeAnode = cfg.anode === "graphite";
    const highCath = cfg.cathode === "licoo2";
    const safeRate = cfg.rate === "safe";
    const cycles = Number(cfg.cycles || 0);
    const voltage = highCath ? 4.0 : 2.1;
    const dendriteRisk = safeAnode ? (safeRate ? 2 : 28) : (safeRate ? 76 : 98);
    const shortCircuit = !safeAnode && cycles >= 1;
    const win = safeAnode && highCath && safeRate && cycles >= 3;
    return {
      win, safeAnode, highCath, safeRate, cycles, voltage, dendriteRisk, shortCircuit,
      hud: [
        { lbl: zh ? "电池输出电压" : "CELL VOLTAGE", val: `${voltage.toFixed(1)} V`, cls: highCath ? "good" : "warn" },
        { lbl: zh ? "锂枝晶短路风险" : "DENDRITE RISK", val: `${dendriteRisk}%`, cls: dendriteRisk <= 10 ? "good" : (dendriteRisk <= 35 ? "warn" : "err") },
        { lbl: zh ? "安全充放循环" : "CLEAN CYCLES", val: `${cycles} / 3`, cls: (cycles >= 3 && !shortCircuit) ? "good" : (shortCircuit ? "err" : "warn") }
      ],
      cue: ""
    };
  }

  if (missionId === "chemistry-2020") {
    const pos = Number(cfg.pos || 1);
    const site = CRISPR_DNA_SITES.find(s => s.pos === pos) || CRISPR_DNA_SITES[0];
    const exactGuide = cfg.guide === "g_exact";
    const cutDone = Boolean(cfg.cutDone);
    const pamOk = site.hasPam;
    const seqMatch = site.isTarget && exactGuide;
    const offTarget = cutDone && !seqMatch;
    const win = pamOk && seqMatch && cutDone;
    return {
      win, pos, site, exactGuide, cutDone, pamOk, seqMatch, offTarget,
      hud: [
        { lbl: zh ? "PAM 路标检测 (NGG)" : "PAM ANCHOR (NGG)", val: pamOk ? `${site.pam} ✓` : `${site.pam} ✕`, cls: pamOk ? "good" : "err" },
        { lbl: zh ? "20nt 向导配对度" : "GUIDE RNA MATCH", val: seqMatch ? "100% (20/20)" : (site.isTarget ? (zh ? "45% 序列错配" : "45% Mismatch") : (zh ? "20% 位点未对准" : "20% Wrong Site")), cls: seqMatch ? "good" : "err" },
        { lbl: zh ? "基因剪刀状态" : "CAS9 CUT STATUS", val: win ? (zh ? "零脱靶精准切开" : "Precision Cut ✓") : (offTarget ? (zh ? "脱靶风险拦截" : "Blocked!") : (zh ? "待对准" : "Scanning")), cls: win ? "good" : (offTarget ? "err" : "warn") }
      ],
      cue: pamOk && seqMatch && !cutDone
        ? (zh ? "NGG 路标与向导 RNA 完全锁定！点「触发 Cas9 剪切」" : "NGG PAM & guide RNA locked! Click Trigger Cas9 Cut")
        : ""
    };
  }

  if (missionId === "medicine-2021") {
    const tempC = Number(cfg.tempC);     // 20..55 C
    const chiliOn = cfg.chili === "on";
    const force = Number(cfg.forceMn);   // 0..100 mN
    const coolRoom = tempC <= 37;
    const trpv1Open = tempC >= 43 || chiliOn;
    const chiliTrick = coolRoom && chiliOn;
    const piezoOpen = force >= 35 && force <= 80;
    const tooHard = force > 80;
    const win = chiliTrick && piezoOpen;
    return {
      win, tempC, chiliOn, force, coolRoom, trpv1Open, chiliTrick, piezoOpen, tooHard,
      hud: [
        { lbl: zh ? "TRPV1 热痛通道" : "TRPV1 HEAT GATE", val: chiliTrick ? (zh ? "辣椒素骗开 ✓" : "Chili-Tricked ✓") : (trpv1Open ? (zh ? "高温烫开" : "Heat-Open") : (zh ? "关闭" : "Closed")), cls: chiliTrick ? "good" : (trpv1Open ? "warn" : "err") },
        { lbl: zh ? "PIEZO2 触觉通道" : "PIEZO2 TOUCH GATE", val: piezoOpen ? (zh ? "精准弹开 ✓" : "Touch-Open ✓") : (tooHard ? (zh ? "按压过重!" : "Overload!") : (zh ? "压力不足" : "Too Light")), cls: piezoOpen ? "good" : "err" },
        { lbl: zh ? "神经动作电位" : "NERVE SPIKES", val: (trpv1Open && piezoOpen) ? (zh ? "双通道齐发!" : "Both Firing!") : (trpv1Open || piezoOpen ? (zh ? "单通道放电" : "1 Channel") : (zh ? "静息" : "Silent")), cls: win ? "good" : ((trpv1Open || piezoOpen) ? "warn" : "err") }
      ],
      cue: ""
    };
  }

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
  // CLASSIC LAB 1: 2017 PHYSICS · LIGO GRAVITATIONAL-WAVE INTERFEROMETER
  // ==================================================================
  if (mission.id === "physics-2017") {
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? "LIGO 4 公里双臂激光干涉仪 · 黑洞并合啁啾探测台" : "LIGO 4-KM LASER INTERFEROMETER · BLACK-HOLE CHIRP DETECTOR", 20, 24);

    // Top-left L-shaped 4km arms diagram
    const cx = 132, cy = 160, armLen = 100;
    const jitter = ((100 - ev.iso) / 100) * 6 * Math.sin(tick * 0.42);
    const waveStretch = ev.captured ? Math.sin(tick * 0.35) * 4.5 : 0;

    // Vacuum tubes
    ctx.fillStyle = pal.band1;
    ctx.fillRect(cx - 10, cy - armLen - 8, 20, armLen + 14);
    ctx.fillRect(cx - 6, cy - 10, armLen + 16, 20);
    ctx.strokeStyle = pal.grid;
    ctx.strokeRect(cx - 10, cy - armLen - 8, 20, armLen + 14);
    ctx.strokeRect(cx - 6, cy - 10, armLen + 16, 20);

    // Laser beams inside arms
    ctx.strokeStyle = pal.primary; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(46, cy); ctx.lineTo(cx + armLen + waveStretch, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - armLen - waveStretch); ctx.stroke();
    // Beam to photodiode below
    ctx.strokeStyle = ev.phaseOk ? (ev.captured ? pal.good : pal.muted) : pal.err;
    ctx.lineWidth = ev.phaseOk ? 2 : 3.2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + 44); ctx.stroke();

    // Beam splitter at (cx, cy)
    ctx.strokeStyle = pal.warn; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 12); ctx.lineTo(cx + 12, cy + 12); ctx.stroke();

    // Suspended mirrors (shake if isolation is low!)
    ctx.fillStyle = ev.isoOk ? pal.good : pal.err;
    ctx.fillRect(cx - 16 + jitter, cy - armLen - 12 - waveStretch, 32, 7);
    ctx.fillRect(cx + armLen + 4 + waveStretch, cy - 16 + jitter, 7, 32);

    // Laser emitter & Photodiode
    ctx.fillStyle = pal.paper; ctx.strokeStyle = pal.primary; ctx.lineWidth = 1.5;
    ctx.fillRect(22, cy - 12, 34, 24); ctx.strokeRect(22, cy - 12, 34, 24);
    ctx.fillStyle = pal.ink; ctx.font = "700 9px monospace"; ctx.fillText("LASER", 25, cy + 3);

    ctx.fillStyle = ev.captured ? pal.good : (ev.phaseOk ? pal.paper : pal.err);
    ctx.beginPath(); ctx.arc(cx, cy + 52, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = pal.muted; ctx.font = "600 9.5px sans-serif";
    ctx.fillText(ev.phaseOk ? (zh ? "暗斑锁定" : "Dark Fringe") : (zh ? "光波泄漏!" : "Bright Leak!"), cx + 16, cy + 56);
    ctx.fillText("4 km", cx + 48, cy - 14);
    ctx.fillText("4 km", cx + 14, cy - 60);

    // Right panel: Live Gravitational-Wave Strain Oscilloscope
    const ox = 278, oy = 42, ow = 282, oh = 216;
    ctx.fillStyle = pal.paper; ctx.fillRect(ox, oy, ow, oh);
    ctx.strokeStyle = ev.win ? pal.good : pal.grid; ctx.lineWidth = 1.5; ctx.strokeRect(ox, oy, ow, oh);
    ctx.fillStyle = pal.muted; ctx.font = "600 10px monospace";
    ctx.fillText(zh ? "应变波形示波器 · GW150914 啁啾" : "STRAIN OSCILLOSCOPE · GW150914 CHIRP", ox + 12, oy + 18);

    // Center line
    const midY = oy + 114;
    ctx.strokeStyle = pal.grid; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(ox + 10, midY); ctx.lineTo(ox + ow - 10, midY); ctx.stroke();
    ctx.setLineDash([]);

    // Draw live waveform (seismic noise + rising black-hole chirp)
    const noiseAmp = ((100 - ev.iso) / 100) * 52 + (ev.phaseOk ? 0 : 28);
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const f = i / 140;
      const x = ox + 12 + f * (ow - 24);
      const env = Math.pow(f, 2.2) * (f < 0.84 ? 1 : Math.exp(-(f - 0.84) * 32));
      const chirp = Math.sin(24 * Math.pow(f, 2.5) * Math.PI - tick * 0.18) * env * (ev.captured ? 62 : 24);
      const noise = (Math.sin(i * 1.9 + tick * 0.55) * 0.6 + Math.cos(i * 4.3 - tick * 0.8) * 0.4) * noiseAmp;
      const y = Math.max(oy + 28, Math.min(oy + oh - 26, midY - chirp - noise));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = ev.win ? pal.good : (ev.isoOk && ev.phaseOk ? pal.primary : pal.err);
    ctx.lineWidth = 2.4; ctx.stroke();

    ctx.fillStyle = ev.win ? pal.good : pal.muted; ctx.font = "600 10.5px sans-serif";
    ctx.fillText(
      ev.win
        ? (zh ? "捕捉成功！双黑洞 0.2 秒并合啁啾清晰浮现 (10⁻¹⁸ m)" : "CAPTURED! 0.2s black-hole merger chirp locked (10⁻¹⁸ m)")
        : (!ev.isoOk ? (zh ? "地面震动淹没了时空涟漪——提高隔震度 ≥ 85%" : "Ground noise buries the ripple — raise isolation ≥ 85%")
          : (!ev.phaseOk ? (zh ? "把两臂相位差调到 180° 抵消背景激光" : "Set arm phase near 180° to cancel steady laser light")
            : (zh ? "背景静如深空！点击画布或下方按钮捕捉黑洞啁啾" : "Ultra-quiet! Click canvas or button to catch the chirp"))),
      20, 290
    );
    return;
  }

  // ==================================================================
  // CLASSIC LAB 2: 2018 PHYSICS · OPTICAL TWEEZERS TRACTOR BEAM
  // ==================================================================
  if (mission.id === "physics-2018") {
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? "阿什金激光光镊 · 光学梯度力无损活细胞捕获室" : "ASHKIN OPTICAL TWEEZERS · GRADIENT-FORCE LIVE CELL TRAP", 20, 24);

    const waistX = 292, waistY = 162;
    const spread = 34 + (ev.na - 0.3) * 110; // wider aperture -> steeper beam cone!
    const beamCol = ev.tooHot ? pal.err : (ev.naOk ? pal.good : pal.primary);

    // Objective lens at top
    ctx.fillStyle = pal.band2; ctx.strokeStyle = pal.primary; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(waistX, 46, Math.max(46, spread * 0.72), 11, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = pal.ink; ctx.font = "600 9.5px monospace"; ctx.textAlign = "center";
    ctx.fillText(`HIGH-NA LENS (${ev.na.toFixed(2)})`, waistX, 49);

    // Focusing hourglass laser cone
    ctx.fillStyle = beamCol; ctx.globalAlpha = 0.14 + Math.min(0.24, ev.power / 420);
    ctx.beginPath();
    ctx.moveTo(waistX - spread * 0.65, 55);
    ctx.lineTo(waistX - 9, waistY);
    ctx.lineTo(waistX - spread * 0.52, 266);
    ctx.lineTo(waistX + spread * 0.52, 266);
    ctx.lineTo(waistX + 9, waistY);
    ctx.lineTo(waistX + spread * 0.65, 55);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 0.85;
    ctx.strokeStyle = beamCol; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(waistX - spread * 0.65, 55); ctx.lineTo(waistX + spread * 0.52, 266); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(waistX + spread * 0.65, 55); ctx.lineTo(waistX - spread * 0.52, 266); ctx.stroke();
    ctx.globalAlpha = 1;

    // Focal trap waist glow
    const gradGlow = ctx.createRadialGradient(waistX, waistY, 2, waistX, waistY, 34);
    gradGlow.addColorStop(0, beamCol); gradGlow.addColorStop(1, "transparent");
    ctx.fillStyle = gradGlow; ctx.globalAlpha = 0.45;
    ctx.beginPath(); ctx.arc(waistX, waistY, 34, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    // Living cell position: locked smoothly in waist if trapped, else drifting/pushed downward
    let cellX = waistX, cellY = waistY;
    if (ev.win) {
      cellX = waistX + Math.sin(tick * 0.14) * 2.5;
      cellY = waistY + Math.cos(tick * 0.12) * 2.5;
    } else if (!ev.naOk) {
      cellX = waistX + Math.sin(tick * 0.08) * 44;
      cellY = 198 + ((tick * 1.4) % 52); // pushed downward by scattering!
    } else {
      cellX = waistX + Math.sin(tick * 0.09) * 58;
      cellY = waistY + Math.cos(tick * 0.07) * 20;
    }

    // Draw translucent living cell + nucleus
    ctx.beginPath(); ctx.arc(cellX, cellY, 22, 0, Math.PI * 2);
    ctx.fillStyle = ev.tooHot ? "rgba(255,100,90,0.34)" : (ev.win ? "rgba(74,232,198,0.28)" : "rgba(102,210,255,0.22)");
    ctx.fill();
    ctx.strokeStyle = ev.tooHot ? pal.err : (ev.win ? pal.good : pal.primary);
    ctx.lineWidth = 2.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(cellX - 4, cellY - 2, 7, 0, Math.PI * 2);
    ctx.fillStyle = ev.tooHot ? pal.err : pal.warn; ctx.fill();

    // Force vectors beside waist
    ctx.textAlign = "left"; ctx.font = "600 10.5px sans-serif";
    ctx.fillStyle = ev.naOk ? pal.good : pal.muted;
    ctx.fillText(zh ? `← 向内梯度拉力: ${ev.gradRatio}×` : `← Inward Gradient Pull: ${ev.gradRatio}×`, 22, 130);
    ctx.fillStyle = ev.naOk ? pal.muted : pal.err;
    ctx.fillText(zh ? "↓ 向前散射推力: 1.00×" : "↓ Forward Push: 1.00×", 22, 154);

    // Thermal indicator card on right
    ctx.fillStyle = pal.paper; ctx.fillRect(434, 88, 126, 94);
    ctx.strokeStyle = ev.tooHot ? pal.err : (ev.powerOk ? pal.good : pal.warn);
    ctx.strokeRect(434, 88, 126, 94);
    ctx.fillStyle = pal.muted; ctx.font = "600 9.5px monospace";
    ctx.fillText(zh ? "激光功率 / 细胞温度" : "POWER / CELL TEMP", 444, 108);
    ctx.fillStyle = ev.tooHot ? pal.err : (ev.powerOk ? pal.good : pal.warn);
    ctx.font = "700 18px monospace";
    ctx.fillText(`${ev.power} mW`, 444, 136);
    ctx.font = "600 12px monospace";
    ctx.fillText(`${ev.cellTempC}°C ${ev.tooHot ? "HOT!" : (ev.powerOk ? "OK" : "")}`, 444, 162);

    ctx.fillStyle = ev.win ? pal.good : (ev.tooHot ? pal.err : pal.muted);
    ctx.font = "600 11px sans-serif";
    ctx.fillText(
      ev.win
        ? (zh ? "活细胞稳稳悬浮在焦点中央，温度健康 0 损伤！" : "Living cell stably levitated in waist — zero heat damage!")
        : (ev.tooHot ? (zh ? "警告：功率超过 55 mW 会烫伤活细胞！降到 18–55 mW" : "Overheating (>55 mW)! Lower power into gentle 18–55 mW range")
          : (!ev.naOk ? (zh ? "光束不够陡，细胞被光压推跑了——调高透镜 NA ≥ 1.15" : "Cone too shallow — raise lens NA ≥ 1.15 so gradient force wins")
            : (zh ? "光阱就绪！点击画布或验证键无损夹住活细胞" : "Trap ready! Click canvas or button to lock the live cell"))),
      20, 292
    );
    return;
  }

  // ==================================================================
  // CLASSIC LAB 3: 2022 PHYSICS · QUANTUM ENTANGLEMENT & BELL TEST
  // ==================================================================
  if (mission.id === "physics-2022") {
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? "阿斯佩 / 克劳泽 / 塞林格 · 量子纠缠与贝尔不等式检验台" : "ASPECT / CLAUSER / ZEILINGER · QUANTUM ENTANGLEMENT BELL BENCH", 20, 24);

    const sx = 290, sy = 114;
    // Photon stream flying left to Alice (0 deg) and right to Bob (angleDeg)
    const phaseT = (tick * 0.045) % 1;
    const travel = 195 * phaseT;
    ctx.strokeStyle = ev.isEnt ? pal.good : pal.warn;
    ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(82, sy); ctx.lineTo(498, sy); ctx.stroke();
    ctx.setLineDash([]);

    // Moving photon pair
    [sx - travel, sx + travel].forEach(px => {
      ctx.beginPath(); ctx.arc(px, sy, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = ev.isEnt ? pal.good : pal.warn; ctx.fill();
      if (ev.isEnt) {
        ctx.strokeStyle = pal.primary; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(px, sy, 11 + Math.sin(tick * 0.25) * 2, 0, Math.PI * 2); ctx.stroke();
      }
    });

    // Center source crystal
    ctx.fillStyle = pal.paper; ctx.strokeStyle = ev.isEnt ? pal.good : pal.warn; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx, sy - 26); ctx.lineTo(sx + 26, sy); ctx.lineTo(sx, sy + 26); ctx.lineTo(sx - 26, sy); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = pal.ink; ctx.font = "700 9.5px monospace"; ctx.textAlign = "center";
    ctx.fillText(ev.isEnt ? "BBO" : "BOX", sx, sy + 3);
    ctx.fillStyle = pal.muted; ctx.font = "600 10px sans-serif";
    ctx.fillText(ev.isEnt ? (zh ? "纠缠光子晶体" : "Entangled Crystal") : (zh ? "经典预装手套" : "Classical Gloves"), sx, sy + 44);

    // Alice Polarizer (fixed 0 deg) & Bob Polarizer (rotatable angleDeg)
    const drawPolarizer = (px, deg, label) => {
      ctx.save(); ctx.translate(px, sy);
      ctx.fillStyle = pal.paper; ctx.strokeStyle = pal.primary; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      const r = (deg * Math.PI) / 180;
      ctx.strokeStyle = pal.warn; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-Math.sin(r) * 20, -Math.cos(r) * 20); ctx.lineTo(Math.sin(r) * 20, Math.cos(r) * 20); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = pal.ink; ctx.font = "600 10.5px monospace"; ctx.textAlign = "center";
      ctx.fillText(label, px, sy + 44);
    };
    drawPolarizer(80, 0, zh ? "Alice (0°)" : "Alice (0°)");
    drawPolarizer(500, ev.ang, `Bob (${ev.ang}°)`);

    // Bottom CHSH S-Value Meter Bar (0.00 -> 3.00, red classical wall at 2.00!)
    const bx = 36, by = 200, bw = 508, bh = 38;
    ctx.fillStyle = pal.paper; ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = pal.grid; ctx.strokeRect(bx, by, bw, bh);
    const xOfS = (s) => bx + (Math.min(3.0, Math.max(0, s)) / 3.0) * bw;

    // Classical safe zone (0..2.00) vs Quantum Violation zone (2.00..2.83)
    ctx.fillStyle = pal.band2; ctx.fillRect(xOfS(2.0), by, xOfS(2.83) - xOfS(2.0), bh);
    // Live S bar
    const dispS = ev.batches > 0 ? ev.sVal : 0;
    if (dispS > 0) {
      ctx.fillStyle = ev.bellBroken ? pal.good : (dispS > 2.0 ? pal.warn : pal.primary);
      ctx.globalAlpha = 0.72;
      ctx.fillRect(bx + 2, by + 6, Math.max(4, xOfS(dispS) - bx - 2), bh - 12);
      ctx.globalAlpha = 1;
    }
    // Classical Bell wall S = 2.00
    const wallX = xOfS(2.0);
    ctx.strokeStyle = pal.err; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(wallX, by - 10); ctx.lineTo(wallX, by + bh + 10); ctx.stroke();
    ctx.fillStyle = pal.err; ctx.font = "700 10.5px monospace"; ctx.textAlign = "center";
    ctx.fillText(zh ? "爱因斯坦经典上限 S = 2.00" : "CLASSICAL LIMIT S = 2.00", wallX, by - 14);
    ctx.fillStyle = pal.good;
    ctx.fillText("2√2 ≈ 2.83", xOfS(2.83) - 18, by - 14);

    ctx.textAlign = "left";
    ctx.fillStyle = ev.win ? pal.good : pal.ink; ctx.font = "700 11.5px sans-serif";
    ctx.fillText(
      ev.win
        ? (zh ? `贝尔不等式已打破！实测 S = ${ev.sVal.toFixed(2)} > 2.00，排除了局域隐变量手套假说！` : `BELL INEQUALITY BROKEN! Measured S = ${ev.sVal.toFixed(2)} > 2.00 — local hidden gloves ruled out!`)
        : (ev.batches === 0
            ? (zh ? "选好光源与偏振角后，点击画布或「发射 100 对光子」开始统计 S 值" : "Pick source & angle, then click canvas or 'Fire 100 Photon Pairs' to measure S")
            : (zh ? `当前实测 S = ${ev.sVal.toFixed(2)}（需要量子纠缠源 + 约 22.5° 偏振角 + 至少 200 对光子）` : `Current S = ${ev.sVal.toFixed(2)} (needs Entangled Source + ~22.5° angle + 200+ pairs)`)),
      22, 286
    );
    return;
  }

  // ==================================================================
  // CLASSIC LAB 4: 2019 CHEMISTRY · LITHIUM-ION BATTERY INTERCALATION
  // ==================================================================
  if (mission.id === "chemistry-2019") {
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? "2019 诺奖锂离子电池 · 摇椅式嵌入与防锂枝晶实验槽" : "2019 LITHIUM-ION BATTERY · INTERCALATION & DENDRITE SANDBOX", 20, 24);

    // Top external circuit wire & lamp
    ctx.strokeStyle = ev.shortCircuit ? pal.err : (ev.win ? pal.good : pal.primary);
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(126, 78); ctx.lineTo(126, 46); ctx.lineTo(454, 46); ctx.lineTo(454, 78); ctx.stroke();
    ctx.beginPath(); ctx.arc(290, 46, 16, 0, Math.PI * 2);
    ctx.fillStyle = ev.shortCircuit ? pal.err : (ev.highCath && ev.cycles > 0 ? pal.warn : pal.paper);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = ev.shortCircuit ? "#fff" : pal.ink; ctx.font = "700 10px monospace"; ctx.textAlign = "center";
    ctx.fillText(ev.shortCircuit ? "SHORT!" : `${ev.voltage.toFixed(1)}V`, 290, 50);

    // Battery chamber housing
    ctx.fillStyle = pal.band1; ctx.fillRect(44, 78, 492, 180);
    ctx.strokeStyle = ev.shortCircuit ? pal.err : pal.grid; ctx.lineWidth = 1.6;
    ctx.strokeRect(44, 78, 492, 180);

    // Left Anode (Metallic Li block vs Layered Graphite shelves)
    if (ev.safeAnode) {
      for (let r = 0; r < 5; r++) {
        const ly = 96 + r * 30;
        ctx.fillStyle = pal.primary; ctx.globalAlpha = 0.72;
        ctx.fillRect(62, ly, 128, 7);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = pal.good; ctx.font = "700 10.5px sans-serif";
      ctx.fillText(zh ? "层状石墨碳负极 (吉野彰)" : "Layered Graphite (Yoshino)", 126, 250);
    } else {
      ctx.fillStyle = pal.muted; ctx.globalAlpha = 0.55;
      ctx.fillRect(62, 94, 122, 138); ctx.globalAlpha = 1;
      // Sprouting dangerous jagged metallic lithium dendrites!
      const spikeLen = 14 + ev.cycles * 44 + (ev.safeRate ? 0 : 32);
      ctx.strokeStyle = pal.err; ctx.lineWidth = 2.6;
      [118, 158, 198].forEach((sy, i) => {
        ctx.beginPath(); ctx.moveTo(184, sy);
        ctx.lineTo(184 + spikeLen * 0.5, sy + (i % 2 ? -9 : 9));
        ctx.lineTo(Math.min(315, 184 + spikeLen), sy);
        ctx.stroke();
      });
      ctx.fillStyle = pal.err; ctx.font = "700 10.5px sans-serif";
      ctx.fillText(zh ? "纯金属锂负极 (易长枝晶!)" : "Pure Li Metal (Dendrites!)", 126, 250);
    }

    // Center porous separator membrane
    ctx.strokeStyle = ev.shortCircuit ? pal.err : pal.muted;
    ctx.setLineDash([6, 4]); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(290, 82); ctx.lineTo(290, 254); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = pal.muted; ctx.font = "600 9px monospace";
    ctx.fillText(zh ? "隔膜" : "SEP", 290, 272);

    // Right Cathode (TiS2 vs Goodenough 4V LiCoO2 layered shelves)
    for (let r = 0; r < 5; r++) {
      const ly = 96 + r * 30;
      ctx.fillStyle = ev.highCath ? pal.good : pal.warn; ctx.globalAlpha = 0.78;
      ctx.fillRect(390, ly, 128, 7);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = ev.highCath ? pal.good : pal.warn; ctx.font = "700 10.5px sans-serif";
    ctx.fillText(ev.highCath ? (zh ? "钴酸锂 4.0V 正极 (古迪纳夫)" : "LiCoO₂ 4.0V (Goodenough)") : (zh ? "二硫化钛 2.1V 正极" : "TiS₂ 2.1V Prototype"), 454, 250);

    // Animated Li+ ions gliding gently across the rocking-chair layers
    const dir = (ev.cycles % 2 === 1) ? 1 : -1;
    for (let i = 0; i < 6; i++) {
      const f = ((tick * (ev.safeRate ? 0.012 : 0.032) + i * 0.17) % 1);
      const px = dir > 0 ? (118 + f * 334) : (452 - f * 334);
      const py = 109 + (i % 4) * 30;
      ctx.beginPath(); ctx.arc(px, py, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = ev.shortCircuit ? pal.err : pal.good; ctx.fill();
      ctx.fillStyle = "#08121f"; ctx.font = "700 8px monospace";
      ctx.fillText("Li⁺", px, py + 3);
    }

    ctx.textAlign = "left";
    ctx.fillStyle = ev.win ? pal.good : (ev.shortCircuit ? pal.err : pal.muted);
    ctx.font = "600 11px sans-serif";
    ctx.fillText(
      ev.win
        ? (zh ? "完美「摇椅」循环达成！4.0V 高压 + 零枝晶安全充放 3 轮！" : "Perfect rocking-chair Li-ion cell! 4.0 V with zero dendrites across 3 cycles!")
        : (ev.shortCircuit ? (zh ? "内部短路警告！纯金属锂长出锋利锂枝晶刺穿了隔膜！" : "SHORT CIRCUIT! Pure metallic lithium grew sharp dendrites across the separator!")
          : (zh ? "组合安全层状负极 + 4V 钴酸锂正极 + 安全充电速率，跑满 3 轮充放循环" : "Combine Graphite Anode + LiCoO₂ 4V Cathode + Safe Charge Rate for 3 clean cycles")),
      20, 294
    );
    return;
  }

  // ==================================================================
  // CLASSIC LAB 5: 2020 CHEMISTRY · CRISPR-CAS9 GENE SCISSORS
  // ==================================================================
  if (mission.id === "chemistry-2020") {
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? "CRISPR-Cas9 基因剪刀 · 寻找 NGG 路标与 20nt 向导 RNA 配对（可直接点击 DNA 位点）" : "CRISPR-CAS9 GENE SCISSORS · FIND NGG PAM & MATCH GUIDE RNA (CLICK ANY SITE)", 16, 24);

    // Double helix rails across canvas
    const yTop = 124, yBot = 178;
    const isCut = ev.win;
    ctx.strokeStyle = pal.primary; ctx.lineWidth = 3.2;
    if (isCut) {
      ctx.beginPath(); ctx.moveTo(26, yTop); ctx.lineTo(344, yTop); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(364, yTop); ctx.lineTo(554, yTop); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(26, yBot); ctx.lineTo(344, yBot); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(364, yBot); ctx.lineTo(554, yBot); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(26, yTop); ctx.lineTo(554, yTop); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(26, yBot); ctx.lineTo(554, yBot); ctx.stroke();
    }

    // Draw base-pair rungs along the DNA strand
    for (let rx = 38; rx <= 542; rx += 16) {
      if (isCut && rx >= 342 && rx <= 366) continue;
      ctx.strokeStyle = pal.grid; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(rx, yTop + 3); ctx.lineTo(rx, yBot - 3); ctx.stroke();
    }

    // Draw the 4 clickable DNA candidate sites
    CRISPR_DNA_SITES.forEach(s => {
      const sel = s.pos === ev.pos;
      const boxX = s.x - 52, boxW = 104;
      // Glowing Cas9 enzyme shell around selected site
      if (sel) {
        ctx.fillStyle = ev.win ? "rgba(74,232,198,0.18)" : (ev.pamOk && ev.seqMatch ? "rgba(102,210,255,0.18)" : "rgba(240,204,130,0.15)");
        ctx.strokeStyle = ev.win ? pal.good : (ev.pamOk ? pal.primary : pal.err);
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(boxX - 8, 62, boxW + 16, 174, 24); ctx.fill(); ctx.stroke();
        ctx.fillStyle = ev.win ? pal.good : pal.ink; ctx.font = "700 10px monospace"; ctx.textAlign = "center";
        ctx.fillText(ev.win ? "CAS9 · CUT ✓" : "CAS9 SCANNER", s.x, 80);
      }

      // Site card
      ctx.fillStyle = pal.paper;
      ctx.strokeStyle = s.isTarget ? pal.warn : pal.grid;
      ctx.lineWidth = sel ? 2 : 1;
      ctx.fillRect(boxX, 134, boxW, 34); ctx.strokeRect(boxX, 134, boxW, 34);
      ctx.fillStyle = pal.ink; ctx.font = "700 11px monospace"; ctx.textAlign = "center";
      ctx.fillText(`#${s.pos} ${s.seq}`, s.x, 155);

      // PAM badge below each site
      ctx.fillStyle = s.hasPam ? pal.good : pal.muted;
      ctx.font = "700 10px monospace";
      ctx.fillText(`PAM: ${s.pam} ${s.hasPam ? "(NGG ✓)" : ""}`, s.x, 198);

      // Target mutation label above Site #3
      if (s.isTarget) {
        ctx.fillStyle = pal.warn; ctx.font = "700 9.5px sans-serif";
        ctx.fillText(zh ? "★ 目标致病突变位点" : "★ Target Mutation", s.x, 114);
      }

      // Guide RNA pairing ribbon inside selected Cas9
      if (sel) {
        ctx.fillStyle = ev.seqMatch ? pal.good : pal.err;
        ctx.fillRect(boxX + 4, 92, boxW - 8, 12);
        ctx.fillStyle = "#08121f"; ctx.font = "700 8.5px monospace";
        ctx.fillText(ev.exactGuide ? "RNA: AUG·CCU" : "RNA: CGG·AAA", s.x, 101);
      }
    });

    if (isCut) {
      ctx.fillStyle = pal.good; ctx.font = "700 18px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("✂", 354, 157);
    }

    ctx.textAlign = "left";
    ctx.fillStyle = ev.win ? pal.good : (ev.offTarget ? pal.err : pal.muted);
    ctx.font = "600 11px sans-serif";
    ctx.fillText(
      ev.win
        ? (zh ? "零脱靶精准切开！Cas9 凭 NGG 路标与 20nt 向导 RNA 准确命中目标！" : "Zero off-target precision cut! Cas9 verified NGG PAM + 20nt guide RNA!")
        : (!ev.pamOk ? (zh ? `位点 #${ev.pos} 旁没有 NGG 路标（当前 ${ev.site.pam}），Cas9 拒绝解旋！` : `No NGG PAM at Site #${ev.pos} (${ev.site.pam}) — Cas9 refuses to unzip!`)
          : (!ev.seqMatch ? (zh ? "找到 NGG 路标了！但向导 RNA 碱基还没完全匹配目标位点 #3 (TAC·GGA)" : "NGG PAM found — align with Target Site #3 (TAC·GGA) and matching Guide RNA!")
            : (zh ? "20/20 碱基全部吻合！点击「触发 Cas9 精准剪切」完成基因编辑！" : "20/20 base match! Click 'Trigger Cas9 Precision Cut' to edit cleanly!"))),
      18, 290
    );
    return;
  }

  // ==================================================================
  // CLASSIC LAB 6: 2021 MEDICINE · TRPV1 HEAT/CHILI & PIEZO2 TOUCH LAB
  // ==================================================================
  if (mission.id === "medicine-2021") {
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px monospace";
    ctx.fillText(zh ? "感觉神经细胞膜 · TRPV1（高温/辣椒素）与 PIEZO2（机械触觉）离子门" : "SENSORY NEURON MEMBRANE · TRPV1 (HEAT/CHILI) & PIEZO2 (TOUCH) CHANNELS", 16, 24);

    // Lipid bilayer membrane across middle
    const memY = 128;
    ctx.fillStyle = pal.band1; ctx.fillRect(18, memY - 14, W - 36, 28);
    ctx.strokeStyle = pal.grid; ctx.strokeRect(18, memY - 14, W - 36, 28);

    // LEFT CHANNEL: TRPV1 Heat / Capsaicin Gate
    const tx = 152;
    const tGap = ev.trpv1Open ? 18 : 3;
    ctx.fillStyle = ev.chiliTrick ? pal.good : (ev.trpv1Open ? pal.warn : pal.primary);
    ctx.beginPath(); ctx.roundRect(tx - 34, memY - 26, 34 - tGap, 52, 8); ctx.fill();
    ctx.beginPath(); ctx.roundRect(tx + tGap, memY - 26, 34 - tGap, 52, 8); ctx.fill();
    ctx.fillStyle = pal.ink; ctx.font = "700 10.5px monospace"; ctx.textAlign = "center";
    ctx.fillText(`TRPV1 (${ev.tempC}°C)`, tx, 62);

    // Capsaicin key molecule docking on TRPV1 when chiliOn
    if (ev.chiliOn) {
      ctx.fillStyle = pal.err;
      ctx.beginPath(); ctx.arc(tx - 40, memY - 24, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "700 8px monospace"; ctx.fillText("CAP", tx - 40, memY - 21);
      ctx.fillStyle = pal.good; ctx.font = "600 9.5px sans-serif";
      ctx.fillText(zh ? "辣椒素撬开锁孔!" : "Capsaicin Key!", tx, 82);
    } else {
      ctx.fillStyle = pal.muted; ctx.font = "600 9.5px sans-serif";
      ctx.fillText(ev.tempC >= 43 ? (zh ? "≥43°C 高温烫开" : "≥43°C Heat Open") : (zh ? "常温关闭 (<43°C)" : "Closed (<43°C)"), tx, 82);
    }

    // Ions rushing through open TRPV1
    if (ev.trpv1Open) {
      for (let i = 0; i < 4; i++) {
        const fy = ((tick * 2.1 + i * 26) % 92);
        ctx.beginPath(); ctx.arc(tx + Math.sin(fy * 0.1) * 4, memY - 38 + fy, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = ev.chiliTrick ? pal.good : pal.warn; ctx.fill();
      }
    }

    // RIGHT CHANNEL: PIEZO2 3-Blade Touch Dome
    const px = 428;
    const flatFrac = Math.min(1, ev.force / 70);
    const domeLift = (1 - flatFrac) * 18;
    const pGap = ev.piezoOpen ? 16 : (ev.tooHard ? 22 : 3);
    // Pressing fingertip force arrow from above
    const arrowTipY = memY - 32 + flatFrac * 18;
    ctx.strokeStyle = ev.tooHard ? pal.err : (ev.piezoOpen ? pal.good : pal.warn);
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(px, 50); ctx.lineTo(px, arrowTipY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px - 7, arrowTipY - 7); ctx.lineTo(px, arrowTipY); ctx.lineTo(px + 7, arrowTipY - 7); ctx.stroke();
    ctx.fillStyle = pal.ink; ctx.font = "700 10.5px monospace";
    ctx.fillText(`PIEZO2 (${ev.force} mN)`, px + 68, 66);

    // Curved propeller wings that flatten under pressure
    ctx.strokeStyle = ev.tooHard ? pal.err : (ev.piezoOpen ? pal.good : pal.primary);
    ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(px - 54, memY - domeLift); ctx.quadraticCurveTo(px - 28, memY + 6, px - pGap, memY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px + 54, memY - domeLift); ctx.quadraticCurveTo(px + 28, memY + 6, px + pGap, memY); ctx.stroke();
    ctx.lineCap = "butt";

    if (ev.piezoOpen || ev.tooHard) {
      for (let i = 0; i < 4; i++) {
        const fy = ((tick * 2.1 + i * 26) % 92);
        ctx.beginPath(); ctx.arc(px + Math.cos(fy * 0.1) * 4, memY - 30 + fy, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = ev.tooHard ? pal.err : pal.good; ctx.fill();
      }
    }

    // Bottom dual sensory nerve spike strip
    const sx = 24, sy = 204, sw = W - 48, sh = 66;
    ctx.fillStyle = pal.paper; ctx.fillRect(sx, sy, sw, sh);
    ctx.strokeStyle = ev.win ? pal.good : pal.grid; ctx.strokeRect(sx, sy, sw, sh);
    const drawSpikeLine = (yBase, active, col, label) => {
      ctx.fillStyle = pal.muted; ctx.font = "600 9px monospace"; ctx.textAlign = "left";
      ctx.fillText(label, sx + 8, yBase + 3);
      ctx.beginPath();
      for (let x = 0; x <= sw - 122; x += 4) {
        const ph = (x + tick * 4) % 44;
        const spike = active ? (ph < 5 ? -13 : (ph < 9 ? 5 : 0)) : Math.sin(x * 0.2) * 0.8;
        const px2 = sx + 112 + x;
        if (x === 0) ctx.moveTo(px2, yBase + spike); else ctx.lineTo(px2, yBase + spike);
      }
      ctx.strokeStyle = active ? col : pal.muted; ctx.lineWidth = 2; ctx.stroke();
    };
    drawSpikeLine(sy + 22, ev.trpv1Open, ev.chiliTrick ? pal.good : pal.warn, "TRPV1 SPIKES");
    drawSpikeLine(sy + 48, ev.piezoOpen || ev.tooHard, ev.tooHard ? pal.err : pal.good, "PIEZO2 SPIKES");

    ctx.textAlign = "left";
    ctx.fillStyle = ev.win ? pal.good : pal.muted; ctx.font = "600 10.5px sans-serif";
    ctx.fillText(
      ev.win
        ? (zh ? "双通道实证成功！常温辣椒素骗开了 TRPV1 热警报，轻压撑开了 PIEZO2 触觉门！" : "Both pathways verified! Capsaicin tricked TRPV1 at cool temp & gentle touch popped PIEZO2!")
        : (zh ? "目标：保持常温 (≤37°C) 用辣椒素骗开 TRPV1，同时调按压力到 35–80 mN 撑开 PIEZO2" : "Goal: Keep cool (≤37°C) + add Capsaicin to trick TRPV1, AND press 35–80 mN to open PIEZO2"),
      18, 294
    );
    return;
  }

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

  if (missionId === "physics-2017") {
    cfg.captured = true;
    const ev = evaluateLabState("physics-2017", cfg, "zh");
    return { changed: true, autoCheck: ev.win };
  }

  if (missionId === "physics-2018") {
    cfg.trapped = true;
    const ev = evaluateLabState("physics-2018", cfg, "zh");
    return { changed: true, autoCheck: ev.win };
  }

  if (missionId === "physics-2022") {
    cfg.batches = Math.min(4, Number(cfg.batches || 0) + 1);
    const ev = evaluateLabState("physics-2022", cfg, "zh");
    return { changed: true, autoCheck: ev.win };
  }

  if (missionId === "chemistry-2020") {
    for (const s of CRISPR_DNA_SITES) {
      if (Math.abs(sx - s.x) <= 58 && sy >= 90 && sy <= 220) {
        cfg.pos = s.pos;
        cfg.cutDone = false;
        return { changed: true, autoCheck: false };
      }
    }
  }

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
