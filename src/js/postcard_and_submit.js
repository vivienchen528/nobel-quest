/* ============================================================================
   NOBEL QUEST v3.5 — YOUTH INQUIRY POSTCARD PNG STUDIO (900x1260 3:4)
   + DUAL-CHANNEL ZERO-PII FEISHU BITABLE & DEDICATED EMAIL SUBMISSION PIPE
   ============================================================================ */

const PII_PHONE_RE = /(?:\+?86[-\s]?)?1[3-9]\d{9}|\b\d{3}[-.\s]\d{3}[-.\s]\d{4}\b/g;
const PII_EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

function detectAndScrubPII(text) {
  const raw = String(text || "");
  const hadPii = PII_PHONE_RE.test(raw) || PII_EMAIL_RE.test(raw);
  PII_PHONE_RE.lastIndex = 0;
  PII_EMAIL_RE.lastIndex = 0;
  const clean = raw
    .replace(PII_PHONE_RE, "[REDACTED]")
    .replace(PII_EMAIL_RE, "[REDACTED]");
  return { clean, hadPii };
}

function wrapCanvasLines(ctx, text, maxW, maxLines) {
  const chars = Array.from(String(text || "").trim());
  const lines = [];
  let cur = "";
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === "\n") {
      lines.push(cur);
      cur = "";
      if (lines.length >= maxLines) break;
      continue;
    }
    const test = cur + ch;
    if (ctx.measureText(test).width > maxW && cur.length > 0) {
      lines.push(cur);
      cur = ch;
      if (lines.length >= maxLines) break;
    } else {
      cur = test;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  if (lines.length === maxLines && chars.length > lines.join("").length + 2) {
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + "…";
  }
  return lines;
}

// Draw locked Q1-1 Swiss geometric emblem directly onto the Postcard Canvas (zero external SVG taint!)
function drawLockedQ1OnCanvas(ctx, x, y, size, mainCol, tailCol) {
  ctx.save();
  ctx.translate(x, y);
  const s = size / 240;
  ctx.scale(s, s);
  const pOuter = new Path2D("M 157.91 185.76 A 85.50 85.50 0 1 1 187.28 155.34 L 175.38 142.49 A 69.00 69.00 0 1 0 144.65 174.31 Z");
  const pInner = new Path2D("M 135.59 161.50 A 53.50 53.50 0 1 1 162.26 133.88 L 149.86 125.74 A 39.00 39.00 0 1 0 127.02 149.39 Z");
  const pShaft = new Path2D("M 111.56 111.61 L 175.38 153.50 L 155.65 173.92 Z");
  const pTail = new Path2D("M 175.38 153.50 L 204.72 201.57 L 155.65 173.92 Z");
  ctx.fillStyle = mainCol;
  ctx.fill(pOuter);
  ctx.fill(pInner);
  ctx.fill(pShaft);
  ctx.fillStyle = tailCol;
  ctx.fill(pTail);
  ctx.restore();
}

function renderYouthPostcardPngDataUrl(prop, passId, lang, worldId) {
  const c = document.createElement("canvas");
  c.width = 900;
  c.height = 1260;
  const ctx = c.getContext("2d");
  const zh = lang === "zh";
  const meta = getWorldMeta(worldId);
  const dark = !meta.isLight;

  // 1. Background atmosphere gradient
  const bg = ctx.createLinearGradient(0, 0, 900, 1260);
  if (dark) {
    bg.addColorStop(0, "#091830");
    bg.addColorStop(0.55, "#050d1e");
    bg.addColorStop(1, "#030712");
  } else {
    bg.addColorStop(0, "#fbfcfe");
    bg.addColorStop(1, "#eef3fa");
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 900, 1260);

  // Subtle aurora / light bloom
  const glow = ctx.createRadialGradient(720, 160, 20, 680, 220, 480);
  glow.addColorStop(0, dark ? "rgba(114,234,224,0.22)" : "rgba(44,100,216,0.12)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 900, 1260);

  // Outer fine museum border
  const ink = dark ? "#eef6ff" : "#121824";
  const soft = dark ? "rgba(210,228,248,0.78)" : "rgba(22,30,44,0.74)";
  const dim = dark ? "rgba(148,184,218,0.58)" : "rgba(46,60,82,0.52)";
  const accent = dark ? "#72eae0" : "#2c64d8";
  const gold = "#E0B96A";

  ctx.strokeStyle = dark ? "rgba(132,216,242,0.28)" : "rgba(44,100,216,0.22)";
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 828, 1188);

  // 2. Top Brand Header with Locked Q1-1 Crest
  drawLockedQ1OnCanvas(ctx, 74, 72, 64, ink, gold);
  ctx.fillStyle = ink;
  ctx.font = "700 28px 'PingFang SC', 'Avenir Next', sans-serif";
  ctx.fillText(zh ? "诺贝尔探索" : "Nobel Quest", 154, 102);
  ctx.fillStyle = dim;
  ctx.font = "600 13px 'SF Mono', Menlo, monospace";
  ctx.fillText(zh ? "NOBEL QUEST · 少年真问题明信片" : "YOUTH RESEARCH INQUIRY POSTCARD", 154, 126);

  // Explorer Pass ID Pill on right
  ctx.fillStyle = dark ? "rgba(114,234,224,0.12)" : "rgba(44,100,216,0.09)";
  ctx.fillRect(622, 82, 206, 44);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(622, 82, 206, 44);
  ctx.fillStyle = accent;
  ctx.font = "700 17px 'SF Mono', Menlo, monospace";
  ctx.textAlign = "center";
  ctx.fillText(passId || "NQ-GUEST", 725, 110);
  ctx.textAlign = "left";

  // Divider line
  ctx.strokeStyle = dark ? "rgba(132,216,242,0.22)" : "rgba(44,100,216,0.18)";
  ctx.beginPath(); ctx.moveTo(74, 166); ctx.lineTo(826, 166); ctx.stroke();

  // 3. Field Tag & Main Question Title
  const catLbl = (CAT_LABELS[prop.cat] || CAT_LABELS.physics)[lang];
  ctx.fillStyle = accent;
  ctx.font = "700 17px 'PingFang SC', 'Avenir Next', sans-serif";
  ctx.fillText(zh ? `— ${catLbl} · 少年科学追问` : `— ${catLbl.toUpperCase()} · YOUTH INQUIRY`, 74, 214);

  const cleanTitle = detectAndScrubPII(prop.title).clean || (zh ? "我的科学真问题" : "My Research Question");
  ctx.fillStyle = ink;
  ctx.font = "700 34px 'PingFang SC', 'Avenir Next', sans-serif";
  const titleLines = wrapCanvasLines(ctx, cleanTitle, 750, 3);
  let y = 266;
  titleLines.forEach(line => { ctx.fillText(line, 74, y); y += 48; });

  // 4. Structured Three-Step Inquiry Blocks (Observation -> Prior Check -> Stuck Point -> Test Plan)
  y += 16;
  const sections = [
    { k: zh ? "01 · 观察到的具体现象" : "01 · OBSERVED PHENOMENON", v: detectAndScrubPII(prop.phenomenon).clean || "—" },
    { k: zh ? "02 · 已查证线索与排除项" : "02 · PRIOR CLUES CHECKED", v: detectAndScrubPII(prop.prior).clean || "—" },
    { k: zh ? "03 · 真正卡住的核心问题" : "03 · EXACT STUCK POINT", v: detectAndScrubPII(prop.stuck).clean || "—" },
    { k: zh ? "04 · 对照验证设想与边界" : "04 · TEST PLAN & LIMITS", v: [detectAndScrubPII(prop.test).clean, detectAndScrubPII(prop.limit).clean].filter(Boolean).join(" / ") || "—" }
  ];

  sections.forEach(sec => {
    ctx.fillStyle = dark ? "rgba(12,28,52,0.72)" : "rgba(255,255,255,0.84)";
    ctx.fillRect(74, y, 752, 168);
    ctx.strokeStyle = dark ? "rgba(132,216,242,0.18)" : "rgba(44,100,216,0.15)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(74, y, 752, 168);

    ctx.fillStyle = accent;
    ctx.font = "700 15px 'SF Mono', 'PingFang SC', sans-serif";
    ctx.fillText(sec.k, 98, y + 34);

    ctx.fillStyle = soft;
    ctx.font = "400 21px 'PingFang SC', 'Segoe UI', sans-serif";
    const lines = wrapCanvasLines(ctx, sec.v, 704, 3);
    lines.forEach((ln, idx) => ctx.fillText(ln, 98, y + 72 + idx * 32));
    y += 186;
  });

  // 5. Footer Attribution & Zero-PII Seal
  ctx.strokeStyle = dark ? "rgba(132,216,242,0.22)" : "rgba(44,100,216,0.18)";
  ctx.beginPath(); ctx.moveTo(74, 1142); ctx.lineTo(826, 1142); ctx.stroke();

  ctx.fillStyle = dim;
  ctx.font = "500 15px 'PingFang SC', sans-serif";
  ctx.fillText(
    zh ? "匿名零隐私采集 · CC BY-NC-SA 4.0 公益开放共享 · 欢迎递交季度学者问题诊所"
       : "Zero-PII Anonymous Inquiry · CC BY-NC-SA 4.0 Open Resource · Nobel Quest Question Clinic",
    74, 1180
  );
  ctx.fillStyle = gold;
  ctx.font = "600 14px 'SF Mono', Menlo, monospace";
  ctx.fillText("vivienchen528.github.io/nobel-quest", 74, 1206);

  return c.toDataURL("image/png");
}

// ---------- MUSEUM-GRADE EXPLORER ACHIEVEMENT & GROWTH CERTIFICATE PNG (900x1260 3:4) ----------
function renderExplorerCertificatePngDataUrl(st, prop, lang, worldId) {
  const c = document.createElement("canvas");
  c.width = 900;
  c.height = 1260;
  const ctx = c.getContext("2d");
  const zh = lang === "zh";
  const meta = getWorldMeta(worldId);
  const dark = !meta.isLight;

  const bg = ctx.createLinearGradient(0, 0, 900, 1260);
  if (dark) {
    bg.addColorStop(0, "#08172f");
    bg.addColorStop(0.55, "#050d1e");
    bg.addColorStop(1, "#030712");
  } else {
    bg.addColorStop(0, "#fcfdfe");
    bg.addColorStop(1, "#eef3fa");
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 900, 1260);

  const glow = ctx.createRadialGradient(200, 180, 20, 240, 200, 520);
  glow.addColorStop(0, dark ? "rgba(114,234,224,0.18)" : "rgba(44,100,216,0.10)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 900, 1260);

  const ink = dark ? "#eef6ff" : "#121824";
  const soft = dark ? "rgba(210,228,248,0.80)" : "rgba(22,30,44,0.74)";
  const dim = dark ? "rgba(148,184,218,0.62)" : "rgba(46,60,82,0.56)";
  const accent = dark ? "#72eae0" : "#1b6ca8";
  const gold = "#E0B96A";

  // Double fine museum certificate border
  ctx.strokeStyle = dark ? "rgba(224,185,106,0.42)" : "rgba(184,134,11,0.38)";
  ctx.lineWidth = 2.2;
  ctx.strokeRect(32, 32, 836, 1196);
  ctx.strokeStyle = dark ? "rgba(132,216,242,0.22)" : "rgba(44,100,216,0.18)";
  ctx.lineWidth = 1;
  ctx.strokeRect(44, 44, 812, 1172);

  // Header + Locked Q1-1 Crest
  drawLockedQ1OnCanvas(ctx, 74, 72, 66, ink, gold);
  ctx.fillStyle = ink;
  ctx.font = "700 28px 'PingFang SC', 'Avenir Next', sans-serif";
  ctx.fillText(zh ? "诺贝尔探索" : "Nobel Quest", 156, 102);
  ctx.fillStyle = gold;
  ctx.font = "600 13px 'SF Mono', Menlo, monospace";
  ctx.fillText(zh ? "YOUTH SCIENTIFIC EXPLORER CERTIFICATE · 少年探索成长档案" : "YOUTH SCIENTIFIC EXPLORER RECORD · OPEN ARCHIVE", 156, 127);

  // Pass ID + Cohort Pill
  const cohortTag = (st.circleCode && st.circleCode !== "LAB-2026") ? st.circleCode : (zh ? "自主探索" : "OPEN");
  ctx.fillStyle = dark ? "rgba(114,234,224,0.11)" : "rgba(27,108,168,0.08)";
  ctx.fillRect(616, 76, 212, 56);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(616, 76, 212, 56);
  ctx.fillStyle = accent;
  ctx.font = "700 17px 'SF Mono', Menlo, monospace";
  ctx.textAlign = "center";
  ctx.fillText(st.passId || "NQ-GUEST", 722, 102);
  ctx.fillStyle = dim;
  ctx.font = "600 11.5px 'PingFang SC', 'SF Mono', sans-serif";
  ctx.fillText(`${zh ? "试点批次" : "COHORT"}: ${cohortTag}`, 722, 123);
  ctx.textAlign = "left";

  ctx.strokeStyle = dark ? "rgba(132,216,242,0.22)" : "rgba(44,100,216,0.18)";
  ctx.beginPath(); ctx.moveTo(74, 162); ctx.lineTo(826, 162); ctx.stroke();

  // Main Certificate Headline
  ctx.fillStyle = gold;
  ctx.font = "700 15px 'SF Mono', 'PingFang SC', sans-serif";
  ctx.fillText(zh ? "— 科学探索实证档案 · 2017–2026 十年诺贝尔奖" : "— SCIENTIFIC INQUIRY RECORD · 2017–2026 NOBEL ARCHIVE", 74, 204);
  ctx.fillStyle = ink;
  ctx.font = "700 36px 'PingFang SC', 'Avenir Next', sans-serif";
  ctx.fillText(zh ? "少年诺贝尔探索者成长证书" : "Young Nobel Explorer Certificate", 74, 254);

  const totalSolved = (st.solved || []).length + (st.solved2025 || []).length + (st.solvedClassic || []).length;
  const sparksDone = Object.keys(st.sparksDone || {}).length;
  const notesDone = Object.values(st.labNotes || {}).filter(n => n && (n.guess || n.obs || n.why)).length;
  const starredCnt = (st.starred || []).length;

  ctx.fillStyle = soft;
  ctx.font = "400 18px 'PingFang SC', sans-serif";
  const dateStr = new Date().toISOString().slice(0, 10);
  ctx.fillText(
    zh ? `致敬每一位敢于亲手验证变量、直面未知并提出真问题的少年 · 记录日期 ${dateStr}`
       : `Honoring hands-on curiosity, controlled testing, and genuine questioning · ${dateStr}`,
    74, 290
  );

  // 3 KPI Cards
  const kpis = [
    { val: `${totalSolved} / 18`, lbl: zh ? "亲手调通诺奖仪器" : "Nobel Instruments Mastered" },
    { val: `${sparksDone} / 24`, lbl: zh ? "完成反直觉热身挑战" : "Intuition Sparks Solved" },
    { val: `${notesDone} / ${starredCnt}`, lbl: zh ? "实验观察单 / 收藏想看" : "Lab Notes / Watchlist" }
  ];
  kpis.forEach((k, idx) => {
    const bx = 74 + idx * 256;
    ctx.fillStyle = dark ? "rgba(12,28,52,0.78)" : "rgba(255,255,255,0.9)";
    ctx.fillRect(bx, 322, 240, 104);
    ctx.strokeStyle = dark ? "rgba(132,216,242,0.24)" : "rgba(27,108,168,0.20)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(bx, 322, 240, 104);
    ctx.fillStyle = accent;
    ctx.font = "700 32px 'SF Mono', Menlo, monospace";
    ctx.fillText(k.val, bx + 20, 374);
    ctx.fillStyle = soft;
    ctx.font = "500 14px 'PingFang SC', sans-serif";
    ctx.fillText(k.lbl, bx + 20, 404);
  });

  // 18-Lab Mastery Matrix (3 rows x 6 badges)
  ctx.fillStyle = gold;
  ctx.font = "700 15px 'SF Mono', 'PingFang SC', sans-serif";
  ctx.fillText(zh ? "— 18 台诺奖科学仪器实操徽章矩阵" : "— 18-INSTRUMENT MASTERY MATRIX", 74, 468);

  const deckRows = [
    {
      lbl: zh ? "2026 迷雾关" : "2026 Fog",
      items: [
        ["physics", zh ? "南极中微子" : "IceCube"],
        ["medicine", zh ? "光遗传" : "Optogen"],
        ["chemistry", zh ? "手性镜像" : "Chirality"],
        ["literature", zh ? "残卷留白" : "Brackets"],
        ["peace", zh ? "国际法庭" : "Tribunal"],
        ["economics", zh ? "宏观预期" : "Macro"]
      ],
      solvedArr: st.solved || []
    },
    {
      lbl: zh ? "2025 热门" : "2025 Live",
      items: [
        ["physics-2025", zh ? "超导穿墙" : "Q-Tunnel"],
        ["chemistry-2025", zh ? "MOF旅馆" : "MOF"],
        ["medicine-2025", zh ? "Treg维和" : "Treg"],
        ["literature-2025", zh ? "绵长句流" : "LongFlow"],
        ["peace-2025", zh ? "计票核验" : "Tallies"],
        ["economics-2025", zh ? "增长引擎" : "Growth"]
      ],
      solvedArr: st.solved2025 || []
    },
    {
      lbl: zh ? "经典传奇" : "Classics",
      items: [
        ["physics-2017", zh ? "引力波" : "LIGO"],
        ["physics-2018", zh ? "激光光镊" : "Tweezers"],
        ["physics-2022", zh ? "量子纠缠" : "Bell Test"],
        ["chemistry-2019", zh ? "锂电池" : "Li-Ion"],
        ["chemistry-2020", zh ? "基因剪刀" : "CRISPR"],
        ["medicine-2021", zh ? "辣椒触觉" : "TRPV1"]
      ],
      solvedArr: st.solvedClassic || []
    }
  ];

  deckRows.forEach((row, rIdx) => {
    const ry = 490 + rIdx * 88;
    ctx.fillStyle = dim;
    ctx.font = "600 13px 'PingFang SC', 'SF Mono', sans-serif";
    ctx.fillText(row.lbl, 74, ry + 14);
    row.items.forEach(([id, lbl], cIdx) => {
      const done = row.solvedArr.includes(id);
      const cx = 74 + cIdx * 126;
      const cy = ry + 24;
      ctx.fillStyle = done
        ? (dark ? "rgba(114,234,224,0.18)" : "rgba(22,144,132,0.14)")
        : (dark ? "rgba(12,28,52,0.52)" : "rgba(241,245,249,0.85)");
      ctx.fillRect(cx, cy, 118, 46);
      ctx.strokeStyle = done ? accent : (dark ? "rgba(148,184,218,0.22)" : "rgba(148,163,184,0.45)");
      ctx.lineWidth = done ? 1.8 : 1;
      ctx.strokeRect(cx, cy, 118, 46);
      ctx.fillStyle = done ? (dark ? "#e8fffd" : "#0f4c45") : dim;
      ctx.font = `${done ? "700" : "500"} 13px 'PingFang SC', sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(`${done ? "✓ " : ""}${lbl}`, cx + 59, cy + 28);
      ctx.textAlign = "left";
    });
  });

  // Flagship Genuine Research Question Box
  const qBoxY = 782;
  ctx.fillStyle = dark ? "rgba(12,28,52,0.80)" : "rgba(255,255,255,0.92)";
  ctx.fillRect(74, qBoxY, 752, 294);
  ctx.strokeStyle = dark ? "rgba(224,185,106,0.38)" : "rgba(184,134,11,0.34)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(74, qBoxY, 752, 294);

  ctx.fillStyle = gold;
  ctx.font = "700 15px 'SF Mono', 'PingFang SC', sans-serif";
  ctx.fillText(zh ? "— 我的主打科学真问题（My Flagship Research Question）" : "— MY FLAGSHIP RESEARCH QUESTION", 98, qBoxY + 36);

  const cleanQ = detectAndScrubPII(prop && prop.title).clean || (zh ? "正在探索中：用实验观察酝酿属于我的第一个真问题！" : "In progress: turning lab observations into my first testable question!");
  ctx.fillStyle = ink;
  ctx.font = "700 26px 'PingFang SC', 'Avenir Next', sans-serif";
  const qLines = wrapCanvasLines(ctx, cleanQ, 704, 2);
  qLines.forEach((ln, idx) => ctx.fillText(ln, 98, qBoxY + 80 + idx * 38));

  const cleanStuck = detectAndScrubPII((prop && (prop.stuck || prop.phenomenon)) || "").clean
    || (zh ? "提示：在每台实验台下方的「3 格观察单」记录你的猜想与反常发现，一键带入即可印在此证书上。" : "Tip: Log your prediction and anomaly inside any lab's 3-slot Observation Journal to feature it here.");
  ctx.fillStyle = soft;
  ctx.font = "400 19px 'PingFang SC', 'Segoe UI', sans-serif";
  const sLines = wrapCanvasLines(ctx, cleanStuck, 704, 3);
  sLines.forEach((ln, idx) => ctx.fillText(ln, 98, qBoxY + 174 + idx * 32));

  // Footer
  ctx.strokeStyle = dark ? "rgba(132,216,242,0.22)" : "rgba(44,100,216,0.18)";
  ctx.beginPath(); ctx.moveTo(74, 1126); ctx.lineTo(826, 1126); ctx.stroke();
  ctx.fillStyle = dim;
  ctx.font = "500 14.5px 'PingFang SC', sans-serif";
  ctx.fillText(
    zh ? "零注册 · 未成年人零隐私保护 · 100% 公益开放科学教育资源（CC BY-NC-SA 4.0）"
       : "Zero-Login · Zero-PII Youth Safeguarding · Open Non-Profit Science Archive (CC BY-NC-SA 4.0)",
    74, 1164
  );
  ctx.fillStyle = gold;
  ctx.font = "600 14px 'SF Mono', Menlo, monospace";
  ctx.fillText("vivienchen528.github.io/nobel-quest  ·  2684840998@qq.com", 74, 1194);

  return c.toDataURL("image/png");
}

// Dual-channel Zero-PII Submission Helper (Cloudflare Worker -> Feishu Bitable + Dedicated Email, with instant fallback!)
async function dispatchInquiryToClinic(prop, passId, lang, cohort = "") {
  const scrubFields = {
    title: detectAndScrubPII(prop.title),
    phenomenon: detectAndScrubPII(prop.phenomenon),
    prior: detectAndScrubPII(prop.prior),
    stuck: detectAndScrubPII(prop.stuck),
    test: detectAndScrubPII(prop.test),
    limit: detectAndScrubPII(prop.limit)
  };
  const hadPii = Object.values(scrubFields).some(x => x.hadPii);
  const payload = {
    passId,
    cohort: String(cohort || "OPEN").slice(0, 18),
    lang,
    cat: prop.cat,
    title: scrubFields.title.clean.trim(),
    phenomenon: scrubFields.phenomenon.clean.trim(),
    prior: scrubFields.prior.clean.trim(),
    stuck: scrubFields.stuck.clean.trim(),
    test: scrubFields.test.clean.trim(),
    limit: scrubFields.limit.clean.trim(),
    submittedAt: new Date().toISOString()
  };

  const cfg = window.NOBEL_QUEST_CONFIG || {};
  let remoteResult = { attempted: false, ok: false, delivered: { feishu: false, email: false } };

  if (cfg.submitApi) {
    remoteResult.attempted = true;
    try {
      const res = await fetch(cfg.submitApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        remoteResult = { attempted: true, ok: Boolean(data.ok), delivered: data.delivered || {} };
      }
    } catch (e) {
      remoteResult.ok = false;
    }
  }

  return { payload, hadPii, remoteResult, clinicEmail: cfg.clinicEmail || "2684840998@qq.com" };
}

function buildClinicEmailCopyText(payload, clinicEmail, lang, syncCode = "") {
  const catLbl = (CAT_LABELS[payload.cat] || CAT_LABELS.physics)[lang];
  if (lang === "zh") {
    return [
      `收件邮箱：${clinicEmail || "2684840998@qq.com"}`,
      `邮件主题：[诺贝尔探索·少年提问][${payload.cohort || "OPEN"}][${catLbl}] ${payload.title} (${payload.passId})`,
      ``,
      `匿名探索编号：${payload.passId}`,
      `试点批次代号：${payload.cohort || "OPEN"}`,
      `学科领域：${catLbl}`,
      `提问标题：${payload.title}`,
      ``,
      `1. 观察到的现象：\n${payload.phenomenon}`,
      ``,
      `2. 已查线索：\n${payload.prior}`,
      ``,
      `3. 真正卡住的地方：\n${payload.stuck}`,
      ``,
      `4. 对照验证设想：\n${payload.test}`,
      ``,
      `5. 诚实边界：\n${payload.limit}`,
      syncCode ? `\n6. 我的匿名学习回执码（供老师汇总）：\n${syncCode}` : "",
      `\n（注：已按未成年人保护红线匿名脱敏，不含真实姓名与手机号）`
    ].filter(Boolean).join("\n");
  }
  return [
    `To: ${clinicEmail || "2684840998@qq.com"}`,
    `Subject: [Nobel Quest Inquiry][${payload.cohort || "OPEN"}][${catLbl}] ${payload.title} (${payload.passId})`,
    ``,
    `Anonymous Explorer ID: ${payload.passId}`,
    `Pilot Cohort: ${payload.cohort || "OPEN"}`,
    `Field: ${catLbl}`,
    `Question Title: ${payload.title}`,
    ``,
    `1. Observed Phenomenon:\n${payload.phenomenon}`,
    ``,
    `2. Prior Clues Checked:\n${payload.prior}`,
    ``,
    `3. Exact Stuck Point:\n${payload.stuck}`,
    ``,
    `4. Controlled Test Plan:\n${payload.test}`,
    ``,
    `5. Honest Boundaries:\n${payload.limit}`,
    syncCode ? `\n6. Anonymous Receipt Code (for Teacher Aggregator):\n${syncCode}` : "",
    `\n(Zero-PII anonymized submission under CC BY-NC-SA 4.0)`
  ].filter(Boolean).join("\n");
}

function buildClinicMailtoHref(payload, clinicEmail, lang, syncCode = "") {
  const catLbl = (CAT_LABELS[payload.cat] || CAT_LABELS.physics)[lang];
  const subj = lang === "zh"
    ? `[诺贝尔探索·少年提问][${payload.cohort || "OPEN"}][${catLbl}] ${payload.title} (${payload.passId})`
    : `[Nobel Quest Inquiry][${payload.cohort || "OPEN"}][${catLbl}] ${payload.title} (${payload.passId})`;
  const body = buildClinicEmailCopyText(payload, clinicEmail, lang, syncCode);
  return `mailto:${encodeURIComponent(clinicEmail || "2684840998@qq.com")}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
}

function buildPilotPulseText(pulse, st, syncCode, clinicEmail, lang) {
  const cleanNote = detectAndScrubPII(pulse.note || "").clean.trim() || "—";
  const totalSolved = (st.solved || []).length + (st.solved2025 || []).length + (st.solvedClassic || []).length;
  if (lang === "zh") {
    return [
      `收件邮箱：${clinicEmail || "2684840998@qq.com"}`,
      `邮件主题：[诺贝尔探索·试点30秒小纸条][${st.circleCode || "OPEN"}] ${st.passId}`,
      ``,
      `匿名编号：${st.passId} · 试点代号：${st.circleCode || "OPEN"}`,
      `当前进度：已完成 ${totalSolved}/18 台仪器 · ${Object.keys(st.sparksDone || {}).length}/24 道直觉热身`,
      `最喜欢的环节：${pulse.fav || "未选"}`,
      `内容难度体感：${pulse.level || "未选"}`,
      `设备流畅体验：${pulse.device || "未选"}`,
      `一句话建议/想加的主题：${cleanNote}`,
      ``,
      `匿名回执码（老师可直接粘贴进汇总台）：`,
      syncCode
    ].join("\n");
  }
  return [
    `To: ${clinicEmail || "2684840998@qq.com"}`,
    `Subject: [Nobel Quest Pilot Pulse][${st.circleCode || "OPEN"}] ${st.passId}`,
    ``,
    `Anonymous ID: ${st.passId} · Cohort: ${st.circleCode || "OPEN"}`,
    `Progress: ${totalSolved}/18 instruments · ${Object.keys(st.sparksDone || {}).length}/24 sparks`,
    `Favorite Part: ${pulse.fav || "N/A"}`,
    `Difficulty Feel: ${pulse.level || "N/A"}`,
    `Device Smoothness: ${pulse.device || "N/A"}`,
    `One-Line Suggestion / Desired Topic: ${cleanNote}`,
    ``,
    `Anonymous Receipt Code (for Teacher Aggregator):`,
    syncCode
  ].join("\n");
}

function buildPilotPulseMailtoHref(pulse, st, syncCode, clinicEmail, lang) {
  const subj = lang === "zh"
    ? `[诺贝尔探索·试点30秒小纸条][${st.circleCode || "OPEN"}] ${st.passId}`
    : `[Nobel Quest Pilot Pulse][${st.circleCode || "OPEN"}] ${st.passId}`;
  const body = buildPilotPulseText(pulse, st, syncCode, clinicEmail, lang);
  return `mailto:${encodeURIComponent(clinicEmail || "2684840998@qq.com")}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
}

