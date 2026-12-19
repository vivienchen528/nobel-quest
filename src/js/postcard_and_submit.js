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

// Dual-channel Zero-PII Submission Helper (Cloudflare Worker -> Feishu Bitable + Dedicated Email, with instant fallback!)
async function dispatchInquiryToClinic(prop, passId, lang) {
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

  return { payload, hadPii, remoteResult, clinicEmail: cfg.clinicEmail || "" };
}

function buildClinicMailtoHref(payload, clinicEmail, lang) {
  const catLbl = (CAT_LABELS[payload.cat] || CAT_LABELS.physics)[lang];
  const subj = lang === "zh"
    ? `[诺贝尔探索·少年提问] [${catLbl}] ${payload.title} (${payload.passId})`
    : `[Nobel Quest Inquiry] [${catLbl}] ${payload.title} (${payload.passId})`;
  const body = lang === "zh"
    ? `匿名编号：${payload.passId}\n学科领域：${catLbl}\n提案标题：${payload.title}\n\n1. 观察到的现象：\n${payload.phenomenon}\n\n2. 已查线索：\n${payload.prior}\n\n3. 真正卡住的地方：\n${payload.stuck}\n\n4. 对照验证设想：\n${payload.test}\n\n5. 诚实边界：\n${payload.limit}\n\n（注：已按未成年人保护红线匿名脱敏，不含真实姓名与手机号）`
    : `Anonymous Explorer ID: ${payload.passId}\nField: ${catLbl}\nQuestion Title: ${payload.title}\n\n1. Observed Phenomenon:\n${payload.phenomenon}\n\n2. Prior Clues Checked:\n${payload.prior}\n\n3. Exact Stuck Point:\n${payload.stuck}\n\n4. Controlled Test Plan:\n${payload.test}\n\n5. Honest Boundaries:\n${payload.limit}\n\n(Zero-PII anonymized submission under CC BY-NC-SA 4.0)`;
  return `mailto:${encodeURIComponent(clinicEmail || "")}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
}
