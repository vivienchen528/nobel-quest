/* ============================================================================
   NOBEL QUEST v3.0 — 6 WORLD-ADAPTIVE BILINGUAL CANVAS BOSS LAB INSTRUMENTS
   Adapts background, grid, typography, and scientific traces to every light,
   dark, botanical, academia, cosmic, riso, and unlocked Nobel Field Skin!
   ============================================================================ */

function getLabPalette(worldId) {
  const meta = getWorldMeta(worldId);
  if (worldId === "riso") {
    return {
      bg: "#f7f2e7", grid: "rgba(36,33,28,0.08)", ink: "#1e1c19", muted: "#5c574e",
      good: "#1f6b59", warn: "#c98f32", err: "#c64b36", primary: "#27448a",
      band1: "rgba(39,68,138,0.06)", band2: "rgba(31,107,89,0.10)", band3: "rgba(198,75,54,0.07)",
      dot: "rgba(36,33,28,0.28)"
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
      dot: "rgba(22,32,44,0.25)"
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
    err: "#f07872",
    primary: warm ? "#e4b268" : "#66d2ff",
    band1: warm ? "rgba(228,178,104,0.05)" : "rgba(86,200,255,0.06)",
    band2: warm ? "rgba(150,200,158,0.10)" : "rgba(20,132,164,0.14)",
    band3: warm ? "rgba(228,178,104,0.09)" : "rgba(224,185,106,0.08)",
    dot: warm ? "rgba(244,234,217,0.28)" : "rgba(238,246,255,0.28)"
  };
}

function drawBossLabCanvas(canvas, mission, cfg, lang, worldId, tick) {
  if (!canvas || !mission) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const pal = getLabPalette(worldId);
  const zh = lang === "zh";
  const win = Object.keys(mission.solution).every(k => cfg[k] === mission.solution[k]);

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = pal.grid;
  ctx.lineWidth = 1;
  for (let x = 24; x < W; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 24; y < H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

  if (mission.id === "physics") {
    ctx.fillStyle = pal.band1; ctx.fillRect(0, 34, W, 86);
    ctx.fillStyle = pal.band2; ctx.fillRect(0, 120, W, 120);
    ctx.fillStyle = pal.band3; ctx.fillRect(0, 240, W, 50);
    ctx.fillStyle = pal.muted; ctx.font = "600 11px sans-serif";
    ctx.fillText(zh ? "地表大气 · 百万宇宙线干扰（缪子）" : "SURFACE SKY · COSMIC RAY MUONS", 14, 22);
    ctx.fillText(zh ? "南极深层洁净古冰（-1,450 至 -2,450 米）" : "DEEP CLEAR ANTARCTIC ICE (-1,450m to -2,450m)", 14, 138);
    ctx.fillText(zh ? "脚下整颗地球（12,742 公里天然岩石滤网）" : "SOLID EARTH SHIELD (12,742 KM ROCK)", 14, 262);

    const arrayY = cfg.depth === "deep" ? 150 : 48;
    for (let c = 0; c < 8; c++) for (let r = 0; r < 4; r++) {
      ctx.beginPath(); ctx.arc(110 + c * 52, arrayY + r * 20, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = pal.dot; ctx.fill();
    }
    if (cfg.dir === "up" || cfg.depth === "shallow") {
      const count = cfg.dir === "up" ? 24 : 11;
      for (let i = 0; i < count; i++) {
        const x = ((i * 67 + tick * 2.5) % (W - 40)) + 20, y = ((i * 43 + tick * 4.2) % 210);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 7, y + 22);
        ctx.strokeStyle = pal.err; ctx.globalAlpha = 0.66; ctx.lineWidth = 1.6; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    if (cfg.dir === "earth") {
      const prog = ((tick % 110) / 110);
      const sx = 140, sy = 278, ex = 450, ey = cfg.depth === "deep" ? 132 : 42;
      if (win) {
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey);
        ctx.strokeStyle = pal.primary; ctx.globalAlpha = 0.28; ctx.lineWidth = 5; ctx.stroke(); ctx.globalAlpha = 1;
      }
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (ex - sx) * prog, sy + (ey - sy) * prog);
      ctx.strokeStyle = win ? pal.primary : pal.muted; ctx.lineWidth = win ? 2.6 : 1.5; ctx.stroke();
      if (win) {
        for (let k = 0; k < 6; k++) {
          const tt = k / 5, dist = Math.abs(prog - tt);
          ctx.beginPath(); ctx.arc(sx + (ex - sx) * tt, sy + (ey - sy) * tt, dist < 0.25 ? 10 + (0.25 - dist) * 26 : 6, 0, Math.PI * 2);
          ctx.strokeStyle = pal.primary; ctx.globalAlpha = dist < 0.25 ? 0.9 : 0.36; ctx.lineWidth = 1.6; ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    }
  } else if (mission.id === "medicine") {
    ctx.fillStyle = pal.good; ctx.font = "600 11px sans-serif";
    ctx.fillText(zh ? "通道 1 · 目标脑细胞电信号" : "CHANNEL 1 · TARGET BRAIN CELL", 14, 24);
    ctx.fillStyle = pal.muted;
    ctx.fillText(zh ? "通道 2 · 旁边无辜邻居细胞（防误伤检验）" : "CHANNEL 2 · NEIGHBOR CELLS (SAFETY CHECK)", 14, 158);
    if (cfg.pulse === "blue470") {
      ctx.fillStyle = pal.primary; ctx.globalAlpha = 0.14;
      for (let p = 0; p < 4; p++) ctx.fillRect(90 + p * 125, 32, 16, 102);
      ctx.globalAlpha = 1;
    }
    function trace(yBase, color, mode) {
      ctx.beginPath();
      for (let x = 14; x < W - 14; x += 3) {
        const phase = (x + tick * 2.2) % 125;
        let dy = Math.sin((x + tick) * 0.08) * 2;
        if (mode === "clean_spike" && phase > 16 && phase < 32) dy = -Math.sin(((phase - 16) / 16) * Math.PI) * 68;
        else if (mode === "chaos") dy = Math.sin((x + tick * 3.8) * 0.31) * 32 + Math.cos(x * 0.17) * 15;
        else if (mode === "lag") dy = -14 * (1 - Math.exp(-x / 320)) + Math.sin(x * 0.05) * 3;
        if (x === 14) ctx.moveTo(x, yBase + dy); else ctx.lineTo(x, yBase + dy);
      }
      ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.stroke();
    }
    trace(112, win ? pal.good : pal.err, win ? "clean_spike" : cfg.tool === "electrode" ? "chaos" : "lag");
    trace(246, cfg.tool === "chr2" ? pal.good : pal.err, cfg.tool === "electrode" ? "chaos" : cfg.tool === "drug" ? "lag" : "flat");
  } else if (mission.id === "chemistry") {
    const padL = 66, padB = 244, padT = 34, padR = 548;
    ctx.strokeStyle = pal.muted; ctx.globalAlpha = 0.45;
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padB); ctx.lineTo(padR, padB); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = pal.muted; ctx.font = "600 10.5px sans-serif";
    ctx.fillText(zh ? "100% 纯左手" : "100% Pure", 6, padT + 4);
    ctx.fillText(zh ? "0% 五五开" : "0% (50:50)", 6, padB);
    ctx.fillText(zh ? "反应循环轮次 →" : "REACTION ROUNDS →", padR - 118, padB + 24);
    const pts = cfg.mech === "autocat"
      ? (cfg.cycles === "5" ? [0.1, 4.5, 24, 68, 94, 99.4] : [0.1, 4.8])
      : cfg.mech === "linear"
        ? (cfg.cycles === "5" ? [0.1, 0.12, 0.14, 0.15, 0.16, 0.16] : [0.1, 0.12])
        : (cfg.cycles === "5" ? [0.1, 0.05, 0.02, 0.01, 0.01, 0.01] : [0.1, 0.05]);
    ctx.beginPath();
    pts.forEach((v, idx) => { const x = padL + (idx / 5) * (padR - padL), y = padB - (v / 100) * (padB - padT); if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.strokeStyle = win ? pal.warn : pal.muted; ctx.lineWidth = 3; ctx.stroke();
    pts.forEach((v, idx) => {
      const x = padL + (idx / 5) * (padR - padL), y = padB - (v / 100) * (padB - padT);
      ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fillStyle = win ? pal.primary : pal.err; ctx.fill();
      ctx.fillStyle = pal.ink; ctx.fillText(`${v}%`, x - 10, y - 10);
    });
  } else if (mission.id === "literature") {
    ctx.fillStyle = pal.band1; ctx.fillRect(32, 24, W - 64, H - 48);
    ctx.strokeStyle = win ? pal.good : pal.muted; ctx.globalAlpha = win ? 0.72 : 0.32;
    ctx.strokeRect(32, 24, W - 64, H - 48); ctx.globalAlpha = 1;
    ctx.font = "700 11px sans-serif"; ctx.fillStyle = pal.primary;
    ctx.fillText(zh ? "古希腊纸莎草残片 · 排版试验台" : "ANCIENT PAPYRUS FRAGMENT · EDITORIAL DESK", 50, 50);
    ctx.font = "600 17px Georgia, serif";
    if (cfg.method === "ai_fill") {
      ctx.fillStyle = pal.muted;
      ctx.fillText(zh ? "我记得海边温暖的夏风，一切都很平静美好，" : "I remember the sweet summer breeze by the sea,", 50, 108);
      ctx.fillText(zh ? "那段快乐的时光永远留在我们心间。" : "everything felt peaceful and warm in our hearts.", 50, 142);
      ctx.fillStyle = pal.err; ctx.font = "600 11.5px sans-serif";
      ctx.fillText(zh ? "检验：AI 补得太顺口，两千年的沧桑与留白全没了" : "RESULT: AI SMOOTHED AWAY TWO THOUSAND YEARS OF SILENCE", 50, 212);
    } else if (cfg.method === "footnote") {
      ctx.fillStyle = pal.muted;
      ctx.fillText(zh ? "第 4 行：残缺约 9 字符，动词时态待考（见卷十二）" : "Line 4: missing 9 letters; verb tense uncertain.", 50, 108);
      ctx.fillText(zh ? "第 5 行：古方言拼法异体，语法结构存疑。" : "Line 5: regional dialect spelling; see grammar note 12.", 50, 142);
      ctx.fillStyle = pal.warn; ctx.font = "600 11.5px sans-serif";
      ctx.fillText(zh ? "检验：考证虽准，却像冷冰冰的说明书" : "RESULT: ACCURATE NOTES, ZERO LIVING PULSE", 50, 212);
    } else {
      ctx.fillStyle = pal.ink; ctx.fillText(zh ? "］有人，我告诉你" : "] someone, I tell you", 50, 104);
      ctx.fillStyle = pal.warn; ctx.fillText(zh ? "［        ］在另一个时代" : "[        ] in another time", 50, 142);
      ctx.fillStyle = pal.ink; ctx.fillText(zh ? "还会记得我们［      ］" : "will remember us [      ]", 50, 180);
      ctx.fillStyle = win ? pal.good : pal.warn; ctx.font = "600 11.5px sans-serif";
      ctx.fillText(win ? (zh ? "余韵拉满：方括号让沉默成为最动人的诗句" : "ALIVE: HONEST BRACKETS LET SILENCE SPEAK")
                       : (zh ? "留白找回来了，再打破死板文体试试" : "SILENCE RESTORED — NOW TRY MODERN HYBRID FORM"), 50, 224);
    }
  } else if (mission.id === "peace") {
    const pillars = [
      { lbl: zh ? "证人安全" : "WITNESS SAFETY", val: cfg.witness === "protect" ? 0.94 : 0.18 },
      { lbl: zh ? "证据链条" : "SOLID PROOF", val: cfg.path === "precedent" ? 0.96 : cfg.path === "statement" ? 0.30 : 0.16 },
      { lbl: zh ? "法律效力" : "LASTING LAW", val: win ? 0.98 : cfg.path === "precedent" ? 0.52 : 0.14 }
    ];
    pillars.forEach((p, idx) => {
      const bx = 76 + idx * 164, bw = 96, maxH = 162, bh = maxH * p.val, by = 224 - bh;
      ctx.fillStyle = pal.band1; ctx.fillRect(bx, 62, bw, maxH);
      ctx.fillStyle = p.val > 0.8 ? pal.primary : p.val > 0.4 ? pal.warn : pal.err; ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = pal.ink; ctx.font = "700 11px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`${Math.round(p.val * 100)}%`, bx + bw / 2, by - 8);
      ctx.fillStyle = pal.muted; ctx.fillText(p.lbl, bx + bw / 2, 248);
    });
    ctx.textAlign = "left";
  } else {
    const padL = 46, padR = 548, midY = 148;
    ctx.strokeStyle = pal.good; ctx.globalAlpha = 0.42; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(padR, midY); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;
    ctx.fillStyle = pal.good; ctx.font = "600 10.5px sans-serif";
    ctx.fillText(zh ? "物价平稳目标线（约 2%）" : "CALM PRICE TARGET (2.0%)", padL, midY - 8);
    ctx.beginPath();
    for (let x = padL; x <= padR; x += 4) {
      const tn = (x - padL) / (padR - padL);
      let y = midY;
      if (win) y = midY - Math.exp(-tn * 4.2) * Math.sin(tn * 9) * 76;
      else if (cfg.rule === "passive") y = midY - Math.pow(tn, 1.5) * 102 - Math.sin(tn * 14 + tick * 0.08) * 10;
      else if (cfg.rule === "erratic") y = midY - Math.sin(tn * 18 + tick * 0.1) * 72;
      else y = midY - Math.exp(-tn * 1.3) * Math.sin(tn * 11) * 66;
      if (x === padL) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = win ? pal.good : pal.err; ctx.lineWidth = 2.8; ctx.stroke();
  }
}
