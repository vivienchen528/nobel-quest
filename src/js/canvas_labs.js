/* ============================================================================
   NOBEL QUEST v3.5 — SIX TACTILE PLAYABLE SCIENTIFIC LAB INSTRUMENTS
   Continuous sliders, live physical telemetry HUDs, direct Canvas click zones
   (IceCube Cherenkov DOMs, 3D chiral molecule rotation, Sappho torn papyrus,
   Optogenetics spectrum oscilloscope, Tribunal evidence & appeal stress-test,
   Hall-Woodford 12-quarter macro expectations simulator).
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

// Compute real-time scientific metrics for HUD display and win checks
function evaluateLabState(missionId, cfg, lang) {
  const zh = lang === "zh";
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

  // economics: 4-step macro expectations simulator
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

// Compute next macro quarter when stepping Economics Lab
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

  // ------------------------------------------------------------------
  // 1. PHYSICS · ICECUBE DEPTH + AIMING ANGLE + CLICKABLE CHERENKOV DOMS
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
