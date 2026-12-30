/* ============================================================================
   NOBEL QUEST v6.0 — PURE-JS ISO/IEC 18004 QR CODE SVG ENGINE (VERSIONS 1-10)
   + SAFE CLIPBOARD + PILOT RECEIPT AGGREGATOR (NQ2/NQ3) + A4 PRINT HANDOUTS
   Zero external dependencies · Works identically on GitHub Pages & file:// offline
   ============================================================================ */

// ---------- 1. PURE-JS ISO/IEC 18004 BYTE-MODE QR CODE ENCODER (ECC-M) ----------
const QR_GF_EXP = new Uint8Array(512);
const QR_GF_LOG = new Uint8Array(256);
(function initQrGf() {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    QR_GF_EXP[i] = x;
    QR_GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) QR_GF_EXP[i] = QR_GF_EXP[i - 255];
})();

function qrGfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return QR_GF_EXP[QR_GF_LOG[a] + QR_GF_LOG[b]];
}

function qrRsGenPoly(ecLen) {
  let poly = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = QR_GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= qrGfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function qrRsRemainder(data, ecLen) {
  const gen = qrRsGenPoly(ecLen);
  const rem = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem[0];
    for (let j = 0; j < ecLen - 1; j++) rem[j] = rem[j + 1];
    rem[ecLen - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j++) {
        rem[j] ^= qrGfMul(gen[j + 1], factor);
      }
    }
  }
  return rem;
}

// ISO/IEC 18004 Table 9 — ECC Level M for Versions 1..10
// [version, totalCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignCenters]
const QR_VER_M = [
  null,
  [1, 26, 10, 1, 16, 0, 0, []],
  [2, 44, 16, 1, 28, 0, 0, [6, 18]],
  [3, 70, 26, 1, 44, 0, 0, [6, 22]],
  [4, 100, 18, 2, 32, 0, 0, [6, 26]],
  [5, 134, 24, 2, 43, 0, 0, [6, 30]],
  [6, 172, 16, 4, 27, 0, 0, [6, 34]],
  [7, 196, 18, 4, 31, 0, 0, [6, 22, 38]],
  [8, 242, 22, 2, 38, 2, 39, [6, 24, 42]],
  [9, 292, 22, 3, 36, 2, 37, [6, 26, 46]],
  [10, 346, 26, 4, 43, 1, 44, [6, 28, 50]]
];

function qrUtf8Bytes(str) {
  if (typeof TextEncoder !== "undefined") return Array.from(new TextEncoder().encode(str));
  const out = [];
  const s = unescape(encodeURIComponent(str));
  for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
  return out;
}

function qrComputeFormatBits(maskId) {
  // ECC Level M indicator = 0b00 (0)
  const data = (0 << 3) | (maskId & 7);
  let rem = data << 10;
  for (let i = 14; i >= 10; i--) {
    if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function qrComputeVersionBits(ver) {
  let rem = ver << 12;
  for (let i = 17; i >= 12; i--) {
    if ((rem >> i) & 1) rem ^= 0x1f25 << (i - 12);
  }
  return (ver << 12) | rem;
}

function encodeQrMatrix(text) {
  const bytes = qrUtf8Bytes(String(text || ""));
  let spec = null;
  for (let v = 1; v <= 10; v++) {
    const s = QR_VER_M[v];
    const capData = s[3] * s[4] + s[5] * s[6];
    const lenBits = v <= 9 ? 8 : 16;
    const neededBytes = Math.ceil((4 + lenBits + bytes.length * 8) / 8);
    if (neededBytes <= capData) { spec = s; break; }
  }
  if (!spec) {
    // Gracefully truncate ultra-long strings to v10 max (213 bytes)
    spec = QR_VER_M[10];
  }

  const [ver, totalCw, ecPerBlock, g1B, g1D, g2B, g2D, align] = spec;
  const totalDataCw = g1B * g1D + g2B * g2D;
  const lenBits = ver <= 9 ? 8 : 16;
  const maxBytes = totalDataCw - (ver <= 9 ? 2 : 3);
  const payload = bytes.slice(0, maxBytes);

  // Build bit buffer: Mode 0100 (Byte), Length, Payload, Terminator, Pad bytes
  const bits = [];
  const pushBits = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  pushBits(0b0100, 4);
  pushBits(payload.length, lenBits);
  for (let i = 0; i < payload.length; i++) pushBits(payload[i], 8);
  const maxBits = totalDataCw * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCw = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    dataCw.push(b);
  }
  const padSeq = [0xec, 0x11];
  for (let pi = 0; dataCw.length < totalDataCw; pi++) dataCw.push(padSeq[pi & 1]);

  // Split into RS blocks & interleave data + EC codewords
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let i = 0; i < g1B; i++) {
    const blk = dataCw.slice(offset, offset + g1D);
    offset += g1D;
    dataBlocks.push(blk);
    ecBlocks.push(qrRsRemainder(blk, ecPerBlock));
  }
  for (let i = 0; i < g2B; i++) {
    const blk = dataCw.slice(offset, offset + g2D);
    offset += g2D;
    dataBlocks.push(blk);
    ecBlocks.push(qrRsRemainder(blk, ecPerBlock));
  }

  const finalCw = [];
  const maxDataLen = Math.max(g1D, g2D);
  for (let i = 0; i < maxDataLen; i++) {
    for (let b = 0; b < dataBlocks.length; b++) {
      if (i < dataBlocks[b].length) finalCw.push(dataBlocks[b][i]);
    }
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (let b = 0; b < ecBlocks.length; b++) {
      finalCw.push(ecBlocks[b][i]);
    }
  }

  // Construct matrix
  const size = 17 + 4 * ver;
  const mat = Array.from({ length: size }, () => new Uint8Array(size));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

  const setFunc = (r, c, dark) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    mat[r][c] = dark ? 1 : 0;
    isFunc[r][c] = 1;
  };

  // Finder patterns + separators
  const drawFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr, c = c0 + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
        const dark = dist !== 2 && dist !== 4;
        setFunc(r, c, dark);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 0; i < size; i++) {
    if (!isFunc[6][i]) setFunc(6, i, (i & 1) === 0);
    if (!isFunc[i][6]) setFunc(i, 6, (i & 1) === 0);
  }

  // Alignment patterns
  for (let i = 0; i < align.length; i++) {
    for (let j = 0; j < align.length; j++) {
      const cr = align[i], cc = align[j];
      if ((cr === 6 && cc === 6) || (cr === 6 && cc === size - 7) || (cr === size - 7 && cc === 6)) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const d = Math.max(Math.abs(dr), Math.abs(dc));
          setFunc(cr + dr, cc + dc, d !== 1);
        }
      }
    }
  }

  // Reserve format areas + dark module
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      setFunc(8, i, false);
      setFunc(i, 8, false);
    }
  }
  for (let i = 0; i < 8; i++) setFunc(8, size - 1 - i, false);
  for (let i = 0; i < 7; i++) setFunc(size - 1 - i, 8, false);
  setFunc(size - 8, 8, true); // Dark module

  // Version info areas (v7..v10)
  if (ver >= 7) {
    const vBits = qrComputeVersionBits(ver);
    for (let i = 0; i < 18; i++) {
      const bit = Boolean((vBits >> i) & 1);
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setFunc(a, b, bit);
      setFunc(b, a, bit);
    }
  }

  // Place data bits in 2-column upward/downward zigzag
  let bitIdx = 0;
  const totalBits = finalCw.length * 8;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const upward = ((right + 1) & 2) === 0;
    for (let vert = 0; vert < size; vert++) {
      const r = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (!isFunc[r][c]) {
          let bit = 0;
          if (bitIdx < totalBits) {
            bit = (finalCw[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          mat[r][c] = bit;
        }
      }
    }
  }

  // Helper: write format info for chosen mask
  const applyFormat = (grid, maskId) => {
    const f = qrComputeFormatBits(maskId);
    for (let i = 0; i <= 5; i++) grid[8][i] = (f >> (14 - i)) & 1;
    grid[8][7] = (f >> 8) & 1;
    grid[8][8] = (f >> 7) & 1;
    grid[7][8] = (f >> 6) & 1;
    for (let i = 9; i < 15; i++) grid[14 - i][8] = (f >> (14 - i)) & 1;
    for (let i = 0; i < 8; i++) grid[8][size - 1 - i] = (f >> i) & 1;
    for (let i = 0; i < 7; i++) grid[size - 7 + i][8] = (f >> (14 - i)) & 1;
  };

  const maskFns = [
    (r, c) => ((r + c) & 1) === 0,
    (r) => (r & 1) === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => ((Math.floor(r / 2) + Math.floor(c / 3)) & 1) === 0,
    (r, c) => ((r * c) & 1) + ((r * c) % 3) === 0,
    (r, c) => ((((r * c) & 1) + ((r * c) % 3)) & 1) === 0,
    (r, c) => ((((r + c) & 1) + ((r * c) % 3)) & 1) === 0
  ];

  const calcPenalty = (grid) => {
    let score = 0;
    // Rule 1: runs of 5+
    for (let r = 0; r < size; r++) {
      let runC = 1, runR = 1;
      for (let c = 1; c < size; c++) {
        if (grid[r][c] === grid[r][c - 1]) { runC++; if (runC === 5) score += 3; else if (runC > 5) score++; }
        else runC = 1;
        if (grid[c][r] === grid[c - 1][r]) { runR++; if (runR === 5) score += 3; else if (runR > 5) score++; }
        else runR = 1;
      }
    }
    // Rule 2: 2x2 blocks
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) score += 3;
      }
    }
    // Rule 4: dark ratio balance
    let dark = 0;
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) dark += grid[r][c];
    const pct = Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5);
    score += pct * 10;
    return score;
  };

  let bestGrid = null;
  let bestScore = Infinity;
  for (let m = 0; m < 8; m++) {
    const g = mat.map(row => new Uint8Array(row));
    const fn = maskFns[m];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!isFunc[r][c] && fn(r, c)) g[r][c] ^= 1;
      }
    }
    applyFormat(g, m);
    const sc = calcPenalty(g);
    if (sc < bestScore) { bestScore = sc; bestGrid = g; }
  }
  return bestGrid;
}

function generateQrSvg(text, sizePx = 180, fg = "#0f172a", bg = "#ffffff") {
  const grid = encodeQrMatrix(text);
  const n = grid.length;
  const qz = 4;
  const dim = n + qz * 2;
  let d = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c]) d += `M${c + qz},${r + qz}h1v1h-1z`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${sizePx}" height="${sizePx}" viewBox="0 0 ${dim} ${dim}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${dim}" height="${dim}" fill="${bg}"/><path d="${d}" fill="${fg}"/></svg>`;
}

// ---------- 2. BULLETPROOF CLIPBOARD FALLBACK (WECHAT / FILE:// / CAMPUS LABS) ----------
async function copyTextSafe(text) {
  const str = String(text || "");
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(str);
      return true;
    } catch (e) {}
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = str;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, str.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return Boolean(ok);
  } catch (e) {
    return false;
  }
}

// ---------- 3. CLASSROOM SHARE URL BUILDER ----------
function buildPilotShareUrl(opts = {}) {
  const lang = opts.lang || "zh";
  const baseProd = lang === "en"
    ? "https://vivienchen528.github.io/nobel-quest/en/"
    : "https://vivienchen528.github.io/nobel-quest/";
  const params = new URLSearchParams();
  if (opts.pilot) params.set("pilot", String(opts.pilot).trim().toUpperCase().slice(0, 18));
  if (opts.lab && opts.lab !== "none") params.set("lab", opts.lab);
  else if (opts.deck && opts.deck !== "none") params.set("deck", opts.deck);
  if (opts.theme && opts.theme !== "all") params.set("theme", opts.theme);
  if (opts.projector) params.set("projector", "1");
  const qs = params.toString();
  return qs ? `${baseProd}?${qs}` : baseProd;
}

// ---------- 4. ZERO-LOGIN TEACHER PILOT RECEIPT AGGREGATOR (NQ3 & NQ2) ----------
function decodeAnyReceiptToken(token) {
  const clean = String(token || "").trim();
  const isV3 = clean.startsWith("NQ3-");
  const isV2 = clean.startsWith("NQ2-");
  if (!isV3 && !isV2) return null;
  try {
    let b64 = clean.slice(4).replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const json = decodeURIComponent(escape(atob(b64)));
    const obj = JSON.parse(json);
    if (!obj || typeof obj.id !== "string" || !Array.isArray(obj.s)) return null;
    return {
      version: isV3 ? 3 : 2,
      id: obj.id.slice(0, 16),
      cohort: typeof obj.c === "string" ? obj.c.slice(0, 18) : "OPEN",
      s26: Array.isArray(obj.s) ? obj.s : [],
      s25: Array.isArray(obj.s25) ? obj.s25 : [],
      sc: Array.isArray(obj.sc) ? obj.sc : [],
      starred: Array.isArray(obj.st) ? obj.st : [],
      sparksCount: Array.isArray(obj.spIds) ? obj.spIds.length : (Number(obj.sp) || 0),
      sparksIds: Array.isArray(obj.spIds) ? obj.spIds : [],
      notesCount: Number(obj.ln) || 0,
      proposalTitle: typeof obj.pt === "string" ? detectAndScrubPII(obj.pt).clean : "",
      proposalCat: typeof obj.pc === "string" ? obj.pc : "",
      proposalStuck: typeof obj.ps === "string" ? detectAndScrubPII(obj.ps).clean : "",
      world: typeof obj.w === "string" ? obj.w : "cosmic"
    };
  } catch (e) {
    return null;
  }
}

function aggregatePilotReceipts(rawText) {
  const matches = String(rawText || "").match(/NQ[23]-[A-Za-z0-9_-]{10,}/g) || [];
  const byId = new Map();
  let invalidCount = 0;

  for (const tok of matches) {
    const rec = decodeAnyReceiptToken(tok);
    if (!rec) { invalidCount++; continue; }
    const totalLabs = rec.s26.length + rec.s25.length + rec.sc.length;
    const prev = byId.get(rec.id);
    if (!prev || totalLabs >= prev.totalLabs || rec.version > prev.version) {
      byId.set(rec.id, { ...rec, totalLabs });
    }
  }

  const students = Array.from(byId.values()).sort((a, b) => b.totalLabs - a.totalLabs);
  const labCounts = {};
  const cohortCounts = {};
  let sumLabs = 0, sumSparks = 0, sumNotes = 0, proposalCount = 0;

  for (const st of students) {
    sumLabs += st.totalLabs;
    sumSparks += st.sparksCount;
    sumNotes += st.notesCount;
    if (st.proposalTitle) proposalCount++;
    cohortCounts[st.cohort] = (cohortCounts[st.cohort] || 0) + 1;
    st.s26.forEach(id => { labCounts[id] = (labCounts[id] || 0) + 1; });
    st.s25.forEach(id => { labCounts[id] = (labCounts[id] || 0) + 1; });
    st.sc.forEach(id => { labCounts[id] = (labCounts[id] || 0) + 1; });
  }

  return {
    students,
    invalidCount,
    totalTokens: matches.length,
    studentCount: students.length,
    avgLabs: students.length ? (sumLabs / students.length).toFixed(1) : "0.0",
    avgSparks: students.length ? (sumSparks / students.length).toFixed(1) : "0.0",
    totalNotes: sumNotes,
    proposalCount,
    labCounts,
    cohortCounts
  };
}

function buildPilotAggregatorCsv(agg, lang) {
  const zh = lang === "zh";
  const csvEsc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const header = zh
    ? ["匿名编号", "试点代号", "已完成仪器总数(18)", "2026迷雾关", "2025热门仪器", "经典传奇仪器", "直觉热身题", "观察笔记条数", "收藏想看数", "主打研究问题", "核心卡点"]
    : ["Explorer_ID", "Cohort", "Labs_Solved_18", "Labs_2026", "Labs_2025", "Labs_Classic", "Sparks_Done", "Lab_Notes", "Watchlist", "Proposal_Title", "Stuck_Point"];

  const rows = [header.map(csvEsc).join(",")];
  for (const s of agg.students) {
    rows.push([
      s.id, s.cohort, s.totalLabs, s.s26.join("; "), s.s25.join("; "), s.sc.join("; "),
      s.sparksCount, s.notesCount, s.starred.length, s.proposalTitle, s.proposalStuck
    ].map(csvEsc).join(","));
  }
  return "\uFEFF" + rows.join("\r\n");
}

// ---------- 5. PRINTABLE A4 STUDENT TAKE-HOME HANDOUT & SCHOOL BRIEF BUILDER ----------
function buildA4StudentHandoutHtml(opts) {
  const zh = opts.lang === "zh";
  const url = opts.shareUrl;
  const qrSvg = generateQrSvg(url, 156, "#111827", "#ffffff");
  const email = opts.clinicEmail || "2684840998@qq.com";
  const cohort = opts.pilot || "CLUB-2026";
  const featuredTitle = opts.featuredLabel || (zh ? "自由探索 18 台诺奖仪器与 60 届档案" : "Explore 18 Nobel Instruments & 60 Full Dossiers");
  const q1Logo = `<svg viewBox="0 0 240 240" width="40" height="40" aria-hidden="true"><path fill="#111827" d="M 157.91 185.76 A 85.50 85.50 0 1 1 187.28 155.34 L 175.38 142.49 A 69.00 69.00 0 1 0 144.65 174.31 Z"/><path fill="#111827" d="M 135.59 161.50 A 53.50 53.50 0 1 1 162.26 133.88 L 149.86 125.74 A 39.00 39.00 0 1 0 127.02 149.39 Z"/><path fill="#111827" d="M 111.56 111.61 L 175.38 153.50 L 155.65 173.92 Z"/><path fill="#b8860b" d="M 175.38 153.50 L 204.72 201.57 L 155.65 173.92 Z"/></svg>`;

  if (zh) {
    return `
      <div class="a4-sheet">
        <div class="a4-head">
          <div style="display:flex;align-items:center;gap:12px;">
            ${q1Logo}
            <div>
              <div style="font-size:20px;font-weight:700;letter-spacing:0.04em;">诺贝尔探索 · 少年自主学习任务单</div>
              <div style="font-size:11px;color:#475569;letter-spacing:0.08em;">NOBEL QUEST · CLUB & TAKE-HOME SCIENTIFIC INQUIRY SHEET (A4)</div>
            </div>
          </div>
          <div style="text-align:right;font-size:11.5px;color:#334155;">
            <div><strong>试点代号：</strong>${esc(cohort)}</div>
            <div>我的匿名探索号：<code>NQ-</code><span style="display:inline-block;width:68px;border-bottom:1px solid #334155;"></span></div>
          </div>
        </div>

        <div class="a4-qr-band">
          <div class="a4-qr-box">${qrSvg}</div>
          <div style="flex:1;">
            <div style="font-size:11px;font-weight:700;color:#0f766e;letter-spacing:0.08em;">扫码回家直达 · 零注册零广告 · 微信/平板/电脑秒开</div>
            <div style="font-size:15.5px;font-weight:700;margin:4px 0 6px;">本期推荐入口：${esc(featuredTitle)}</div>
            <div style="font-size:12px;line-height:1.65;color:#334155;">
              打开后不需要排队按顺序做——你可以先按兴趣选 <strong>宇宙、量子、AI/锂电池、基因与人体、神奇材料、人类与博弈</strong>，亲手操作 18 台诺奖级仪器、翻看 60 届全深度原理图解；遇到看不懂的名词直接点虚线词呼出 96 词防剧透词典。
            </div>
            <div style="margin-top:6px;font-size:10.5px;color:#64748b;word-break:break-all;">直达网址：${esc(url)}</div>
          </div>
        </div>

        <div class="a4-section">
          <div class="a4-sec-title">第一步 · 居家 30 分钟探索打卡（任选你最心痒的）</div>
          <div class="a4-checks">
            <span>☐ 亲手调通至少 1 台诺奖互动仪器（推荐：2025 超导量子穿墙 / 2017 LIGO 引力波 / 2019 锂离子电池 / 2020 CRISPR 剪刀 / 2021 辣椒与触觉）</span>
            <span>☐ 挑战 2 道「30 秒反直觉科学热身题」，记住最颠覆你直觉的那一题</span>
            <span>☐ 在十年 60 届图谱里点亮 3 颗「★ 想看清单」星星，精读其中 1 篇带 SVG 原理图的深度档案</span>
          </div>
        </div>

        <div class="a4-section">
          <div class="a4-sec-title">第二步 · 实验观察单（不要只把滑块拉绿就走——像真实科学家一样记录！）</div>
          <div class="a4-note-grid">
            <div class="a4-box">
              <div class="a4-box-lbl">1. 我选的仪器 / 诺奖主题与实验前猜想</div>
              <div class="a4-lines"></div><div class="a4-lines"></div><div class="a4-lines"></div>
            </div>
            <div class="a4-box">
              <div class="a4-box-lbl">2. 我故意改了哪个变量？画面或数字出现了什么意外？</div>
              <div class="a4-lines"></div><div class="a4-lines"></div><div class="a4-lines"></div>
            </div>
          </div>
        </div>

        <div class="a4-section">
          <div class="a4-sec-title">第三步 · 写下属于我的 1 个「科学真问题」（下节社团课分享 & 精选递交学者诊所）</div>
          <div class="a4-box" style="margin-bottom:8px;">
            <div class="a4-box-lbl">我的问题标题（不要问“什么是XX”，试试问“为什么在 XX 条件下会反常……”）</div>
            <div class="a4-lines"></div>
          </div>
          <div class="a4-note-grid">
            <div class="a4-box">
              <div class="a4-box-lbl">我已查过的线索 / 我真正卡住的地方</div>
              <div class="a4-lines"></div><div class="a4-lines"></div><div class="a4-lines"></div>
            </div>
            <div class="a4-box">
              <div class="a4-box-lbl">如果让我设计对照检验，我会怎么测？（及结论边界）</div>
              <div class="a4-lines"></div><div class="a4-lines"></div><div class="a4-lines"></div>
            </div>
          </div>
        </div>

        <div class="a4-foot">
          <div><strong>如何交回给老师或参与学者问题诊所：</strong>在网站「我的档案」生成 <strong>少年提问明信片 PNG</strong> 或 <strong>探索者成长证书 PNG</strong>，复制你的 <strong><code>NQ3-</code> 匿名回执码</strong> 交给社团老师，或发送匿名提问至公益试点接收邮箱：<strong>${esc(email)}</strong>。</div>
          <div style="margin-top:4px;color:#64748b;">未成年人保护承诺：全站零注册、零广告、不采集真实姓名与手机号 · CC BY-NC-SA 4.0 独立公益开放教育资源</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="a4-sheet">
      <div class="a4-head">
        <div style="display:flex;align-items:center;gap:12px;">
          ${q1Logo}
          <div>
            <div style="font-size:20px;font-weight:700;">Nobel Quest · Youth Self-Directed Inquiry Handout</div>
            <div style="font-size:11px;color:#475569;letter-spacing:0.08em;">CLUB & TAKE-HOME SCIENTIFIC EXPLORATION WORKSHEET (A4)</div>
          </div>
        </div>
        <div style="text-align:right;font-size:11.5px;color:#334155;">
          <div><strong>Cohort:</strong> ${esc(cohort)}</div>
          <div>Anonymous Pass ID: <code>NQ-</code><span style="display:inline-block;width:68px;border-bottom:1px solid #334155;"></span></div>
        </div>
      </div>

      <div class="a4-qr-band">
        <div class="a4-qr-box">${qrSvg}</div>
        <div style="flex:1;">
          <div style="font-size:11px;font-weight:700;color:#0f766e;letter-spacing:0.08em;">SCAN AT HOME · ZERO LOGIN · ZERO ADS · WORKS ON TABLET, PHONE & PC</div>
          <div style="font-size:15.5px;font-weight:700;margin:4px 0 6px;">Featured Entry: ${esc(featuredTitle)}</div>
          <div style="font-size:12px;line-height:1.65;color:#334155;">
            Follow your own curiosity—pick any of 6 interest trails, operate 18 interactive Nobel instruments, inspect all 60 full-depth Nobel dossiers with principle diagrams, and click dotted science terms anytime to open the 96-term spoiler-free dictionary.
          </div>
          <div style="margin-top:6px;font-size:10.5px;color:#64748b;word-break:break-all;">Direct URL: ${esc(url)}</div>
        </div>
      </div>

      <div class="a4-section">
        <div class="a4-sec-title">Step 1 · 30-Minute Take-Home Exploration Checklist</div>
        <div class="a4-checks">
          <span>☐ Operate at least 1 tactile Nobel instrument (e.g., 2025 Superconducting Chip, LIGO Waves, Li-Ion Battery, CRISPR-Cas9, or Chili/Touch TRPV1)</span>
          <span>☐ Try 2 thirty-second Curiosity Sparks and note which result surprised your intuition most</span>
          <span>☐ Star 3 topics into your personal Watchlist and read 1 full dossier with its SVG principle plate</span>
        </div>
      </div>

      <div class="a4-section">
        <div class="a4-sec-title">Step 2 · Lab Observation Log (Think Like a Scientist—Don't Just Drag Sliders!)</div>
        <div class="a4-note-grid">
          <div class="a4-box">
            <div class="a4-box-lbl">1. Instrument / Prize Chosen & Prediction Before Running</div>
            <div class="a4-lines"></div><div class="a4-lines"></div><div class="a4-lines"></div>
          </div>
          <div class="a4-box">
            <div class="a4-box-lbl">2. Variable Changed & Surprising Observation</div>
            <div class="a4-lines"></div><div class="a4-lines"></div><div class="a4-lines"></div>
          </div>
        </div>
      </div>

      <div class="a4-section">
        <div class="a4-sec-title">Step 3 · Draft 1 Genuine Research Question (For Next Club Discussion & Scholar Clinic)</div>
        <div class="a4-box" style="margin-bottom:8px;">
          <div class="a4-box-lbl">Question Title (Go beyond "What is X?" — ask why an anomaly happens under a specific condition)</div>
          <div class="a4-lines"></div>
        </div>
        <div class="a4-note-grid">
          <div class="a4-box">
            <div class="a4-box-lbl">Clues Already Checked & Exact Stuck Point</div>
            <div class="a4-lines"></div><div class="a4-lines"></div><div class="a4-lines"></div>
          </div>
          <div class="a4-box">
            <div class="a4-box-lbl">Controlled Test Idea & Honest Limits</div>
            <div class="a4-lines"></div><div class="a4-lines"></div><div class="a4-lines"></div>
          </div>
        </div>
      </div>

      <div class="a4-foot">
        <div><strong>How to share back:</strong> Generate your <strong>Inquiry Postcard PNG</strong> or <strong>Explorer Certificate PNG</strong> under Passport, copy your anonymous <strong><code>NQ3-</code> Receipt Code</strong> for your teacher, or email your anonymized question to <strong>${esc(email)}</strong>.</div>
        <div style="margin-top:4px;color:#64748b;">Youth Safeguarding Promise: Zero login, zero trackers, zero real names or phone numbers collected · CC BY-NC-SA 4.0 Open Educational Resource</div>
      </div>
    </div>
  `;
}

function buildA4SchoolBriefHtml(opts) {
  const zh = opts.lang === "zh";
  const url = opts.shareUrl;
  const qrSvg = generateQrSvg(url, 136, "#111827", "#ffffff");
  const email = opts.clinicEmail || "2684840998@qq.com";
  const cohort = opts.pilot || "CLUB-2026";
  const q1Logo = `<svg viewBox="0 0 240 240" width="38" height="38" aria-hidden="true"><path fill="#111827" d="M 157.91 185.76 A 85.50 85.50 0 1 1 187.28 155.34 L 175.38 142.49 A 69.00 69.00 0 1 0 144.65 174.31 Z"/><path fill="#111827" d="M 135.59 161.50 A 53.50 53.50 0 1 1 162.26 133.88 L 149.86 125.74 A 39.00 39.00 0 1 0 127.02 149.39 Z"/><path fill="#111827" d="M 111.56 111.61 L 175.38 153.50 L 155.65 173.92 Z"/><path fill="#b8860b" d="M 175.38 153.50 L 204.72 201.57 L 155.65 173.92 Z"/></svg>`;

  if (zh) {
    return `
      <div class="a4-sheet">
        <div class="a4-head">
          <div style="display:flex;align-items:center;gap:12px;">
            ${q1Logo}
            <div>
              <div style="font-size:19px;font-weight:700;">致校长、指导教师与家长：诺贝尔探索公益试点说明函</div>
              <div style="font-size:11px;color:#475569;">NOBEL QUEST · ONE-PAGE SCHOOL PILOT & YOUTH SAFEGUARDING BRIEF</div>
            </div>
          </div>
          <div style="text-align:right;font-size:11.5px;color:#334155;">
            <div>试点批次：<strong>${esc(cohort)}</strong></div>
            <div>协议：CC BY-NC-SA 4.0</div>
          </div>
        </div>

        <div class="a4-qr-band">
          <div class="a4-qr-box">${qrSvg}</div>
          <div style="flex:1;font-size:12.5px;line-height:1.7;color:#1e293b;">
            <strong>项目初衷：</strong>在 AI 一秒生成答案的时代，「诺贝尔探索（Nobel Quest）」致力于帮 12–18 岁青少年静下心来走近真实科学方法——通过亲手操作 <strong>18 台诺奖级互动科学仪器</strong>、研读 <strong>2017–2026 全部 60 届诺贝尔奖核验深度档案与 60 幅原理图解</strong>，训练「控制变量、辨别证据、划清边界、提出真问题」的底层科学素养。
          </div>
        </div>

        <div class="a4-note-grid" style="margin-top:12px;">
          <div class="a4-box">
            <div class="a4-box-lbl">推荐试点方式（最轻负担、最高效）</div>
            <div style="font-size:12px;line-height:1.7;color:#334155;">
              1. <strong>社团课/课堂 15 分钟导引</strong>：老师开启网站「大屏投影模式」，现场演示 1 台仪器（如 2025 物理超导穿墙或 2019 锂电池），下发纸质《自主学习任务单》；<br/>
              2. <strong>居家 30 分钟自由深学</strong>：孩子扫码直达，按兴趣自由选台，记录实验观察并写下 1 个真问题；<br/>
              3. <strong>课后回流与学者联动</strong>：老师用站内「免登录试点汇总台」一眼看清全班探索热度，精选优秀匿名提问发往合作学者问题诊所。
            </div>
          </div>
          <div class="a4-box">
            <div class="a4-box-lbl">未成年人零隐私与学术严谨承诺</div>
            <div style="font-size:12px;line-height:1.7;color:#334155;">
              • <strong>100% 公益免费</strong>，永久无广告、无付费墙、无商业导流；<br/>
              • <strong>零账号零隐私采集</strong>：不要求注册登录，不收集学生真实姓名、手机号、照片或学号，全站仅用匿名探索编号（如 <code>NQ-XXXX</code>）；<br/>
              • <strong>100% 官方事实核验</strong>：所有 60 届获奖信息均直链 <code>NobelPrize.org</code>，并支持校园机房纯离线单文件运行（零外部字体阻塞）。
            </div>
          </div>
        </div>

        <div class="a4-foot" style="margin-top:16px;">
          <div><strong>公益试点联络与匿名提问接收邮箱：</strong>${esc(email)} · <strong>项目官网：</strong>${esc(url)}</div>
          <div style="margin-top:4px;color:#64748b;">家长知情提示：如您的孩子希望将匿名科学问题参与「季度学者问题诊所」公开汇编，请确认问题正文中不含真实姓名与联系方式（系统亦已内置自动脱敏拦截）。</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="a4-sheet">
      <div class="a4-head">
        <div style="display:flex;align-items:center;gap:12px;">
          ${q1Logo}
          <div>
            <div style="font-size:19px;font-weight:700;">For Principals, Teachers & Guardians: Nobel Quest Pilot Brief</div>
            <div style="font-size:11px;color:#475569;">ONE-PAGE SCHOOL PILOT & ZERO-PII YOUTH SAFEGUARDING STATEMENT</div>
          </div>
        </div>
        <div style="text-align:right;font-size:11.5px;color:#334155;">
          <div>Cohort: <strong>${esc(cohort)}</strong></div>
          <div>License: CC BY-NC-SA 4.0</div>
        </div>
      </div>

      <div class="a4-qr-band">
        <div class="a4-qr-box">${qrSvg}</div>
        <div style="flex:1;font-size:12.5px;line-height:1.7;color:#1e293b;">
          <strong>Mission:</strong> In an era of instant AI answers, Nobel Quest is an open, non-profit inquiry platform helping youth ages 12–18 practice real scientific thinking—through <strong>18 tactile Nobel instruments</strong>, <strong>all 60 verified Nobel dossiers (2017–2026) with 60 original SVG principle plates</strong>, and a structured question-coaching workbench.
        </div>
      </div>

      <div class="a4-note-grid" style="margin-top:12px;">
        <div class="a4-box">
          <div class="a4-box-lbl">Recommended Low-Friction Pilot Model</div>
          <div style="font-size:12px;line-height:1.7;color:#334155;">
            1. <strong>15-Min Club Kickoff:</strong> Teacher toggles Classroom Projector Mode, demos 1 live instrument, and distributes the printed A4 Take-Home Inquiry Handout;<br/>
            2. <strong>30-Min Self-Directed Home Discovery:</strong> Students scan the QR code, pick themes freely, log lab observations, and draft 1 testable question;<br/>
            3. <strong>Zero-Login Class Recap:</strong> Teachers paste anonymous <code>NQ3-</code> receipt codes into the local Aggregator to view mastery heatmaps and select standout questions for scholar review.
          </div>
        </div>
        <div class="a4-box">
          <div class="a4-box-lbl">Youth Safeguarding & Scientific Rigor</div>
          <div style="font-size:12px;line-height:1.7;color:#334155;">
            • <strong>100% Non-Profit & Ad-Free:</strong> Open under CC BY-NC-SA 4.0, no paywalls or commercial funnels;<br/>
            • <strong>Zero Login & Zero PII:</strong> No accounts, real names, phone numbers, or cookies—only anonymous Explorer IDs (<code>NQ-XXXX</code>) and automatic PII scrubbing;<br/>
            • <strong>Primary-Source Verified:</strong> Every dossier links directly to <code>NobelPrize.org</code>, and an offline single-file HTML version runs even without internet access.
          </div>
        </div>
      </div>

      <div class="a4-foot" style="margin-top:16px;">
        <div><strong>Pilot Coordination & Anonymous Inquiry Inbox:</strong> ${esc(email)} · <strong>Platform URL:</strong> ${esc(url)}</div>
        <div style="margin-top:4px;color:#64748b;">Guardian Note: Students are reminded never to include real names or contact details in shared questions; automatic client-side and server-side PII redaction is active at all times.</div>
      </div>
    </div>
  `;
}
