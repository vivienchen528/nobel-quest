/* ============================================================================
   NOBEL QUEST v3.0 — LOCKED Q1-1 LOGO, 6 FINE-LINE ENGRAVINGS,
   11-WORLD VOLUMETRIC CANVAS ENGINE & SOFT SNOW / MICRO-RAIN LAYER
   ============================================================================ */

// BYTE-EXACT LOCKED MASTER VECTOR LOGO Q1-1 (Pure Swiss Precision Q)
// Source of truth: assets/brand/nobel_quest_q1_dark.svg & nobel_quest_q1_light.svg
const LOCKED_Q1_SVG = `<svg class="brand-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" aria-label="Nobel Quest Q1-1">
  <path d="M 157.91 185.76 A 85.50 85.50 0 1 1 187.28 155.34 L 175.38 142.49 A 69.00 69.00 0 1 0 144.65 174.31 Z" fill="currentColor"/>
  <path d="M 135.59 161.50 A 53.50 53.50 0 1 1 162.26 133.88 L 149.86 125.74 A 39.00 39.00 0 1 0 127.02 149.39 Z" fill="currentColor"/>
  <polygon points="111.56,111.61 175.38,153.50 155.65,173.92" fill="currentColor"/>
  <polygon points="175.38,153.50 204.72,201.57 155.65,173.92" fill="var(--logo-tail)"/>
</svg>`;

// SIX BESPOKE FINE-LINE SCIENTIFIC ENGRAVINGS (Museum-plate analytical SVG linework)
const ENGRAVINGS = {
  physics: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <line x1="14" y1="28" x2="106" y2="28" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 4"/>
    <line x1="14" y1="92" x2="106" y2="92" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 4"/>
    <path d="M60 18 L24 96 L96 96 Z" stroke-width="1.25" stroke-opacity="0.82" fill="currentColor" fill-opacity="0.06"/>
    <ellipse cx="60" cy="96" rx="36" ry="9" stroke-width="1.3"/>
    <ellipse cx="60" cy="70" rx="24" ry="6" stroke-width="1" stroke-opacity="0.55"/>
    <ellipse cx="60" cy="46" rx="13" ry="3.5" stroke-width="0.9" stroke-opacity="0.45"/>
    <line x1="60" y1="10" x2="60" y2="108" stroke-width="1.1" stroke-dasharray="2 3"/>
    <circle cx="60" cy="18" r="3.6" fill="currentColor"/>
  </svg>`,
  medicine: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round">
    <circle cx="60" cy="60" r="10" stroke-width="1.35" fill="currentColor" fill-opacity="0.09"/>
    <circle cx="60" cy="60" r="24" stroke-width="0.9" stroke-opacity="0.38" stroke-dasharray="2 4"/>
    <circle cx="60" cy="60" r="39" stroke-width="0.8" stroke-opacity="0.24"/>
    <path d="M60 50 L60 18 M60 32 L46 20 M60 36 L74 24" stroke-width="1.2"/>
    <path d="M69 55 L98 38 M82 47 L94 52" stroke-width="1.2"/>
    <path d="M68 66 L94 88 M80 76 L76 94" stroke-width="1.2"/>
    <path d="M51 65 L24 84 M38 74 L24 68" stroke-width="1.2"/>
    <path d="M51 54 L26 36 M40 46 L42 28" stroke-width="1.2"/>
    <circle cx="60" cy="60" r="3.2" fill="currentColor"/>
  </svg>`,
  chemistry: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <line x1="60" y1="16" x2="60" y2="104" stroke-width="1" stroke-dasharray="3 4" stroke-opacity="0.55"/>
    <polygon points="36,34 18,62 36,88 50,62" stroke-width="1.25" fill="currentColor" fill-opacity="0.06"/>
    <line x1="36" y1="34" x2="36" y2="88" stroke-width="0.9" stroke-opacity="0.5"/>
    <polygon points="84,34 102,62 84,88 70,62" stroke-width="1.25" fill="currentColor" fill-opacity="0.06"/>
    <line x1="84" y1="34" x2="84" y2="88" stroke-width="0.9" stroke-opacity="0.5"/>
    <circle cx="36" cy="34" r="3" fill="currentColor"/>
    <circle cx="84" cy="34" r="3" fill="currentColor"/>
  </svg>`,
  literature: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round">
    <rect x="24" y="18" width="72" height="84" stroke-width="1" stroke-opacity="0.38"/>
    <line x1="34" y1="36" x2="84" y2="36" stroke-width="1.4"/>
    <line x1="34" y1="49" x2="54" y2="49" stroke-width="1.4"/>
    <line x1="68" y1="49" x2="86" y2="49" stroke-width="1.4" stroke-opacity="0.55"/>
    <path d="M58 46 L56 46 L56 52 L58 52 M64 46 L66 46 L66 52 L64 52" stroke-width="1"/>
    <line x1="34" y1="63" x2="78" y2="63" stroke-width="1.4"/>
    <line x1="34" y1="76" x2="48" y2="76" stroke-width="1.4"/>
    <line x1="34" y1="88" x2="66" y2="88" stroke-width="1" stroke-opacity="0.5" stroke-dasharray="2 4"/>
  </svg>`,
  peace: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round">
    <circle cx="46" cy="60" r="28" stroke-width="1.25" fill="currentColor" fill-opacity="0.05"/>
    <circle cx="74" cy="60" r="28" stroke-width="1.25" fill="currentColor" fill-opacity="0.05"/>
    <line x1="60" y1="22" x2="60" y2="98" stroke-width="0.95" stroke-opacity="0.45" stroke-dasharray="2 3"/>
    <circle cx="60" cy="60" r="3.6" fill="currentColor"/>
  </svg>`,
  economics: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round">
    <path d="M18 82 Q60 22 102 82" stroke-width="1.35"/>
    <path d="M18 42 Q60 98 102 42" stroke-width="1.35" stroke-opacity="0.68"/>
    <path d="M24 68 Q60 40 96 68" stroke-width="0.9" stroke-opacity="0.4"/>
    <path d="M24 54 Q60 82 96 54" stroke-width="0.9" stroke-opacity="0.4"/>
    <circle cx="60" cy="62" r="3.8" fill="currentColor"/>
  </svg>`
};

// 5 STARTER WORLDS + 6 UNLOCKABLE NOBEL FIELD SKINS METADATA
const STARTER_WORLDS = [
  { id: "cosmic",    layout: "cosmic",    dot: "#72eae0", isLight: false, zh: "深空光室", en: "Cosmic Horizon",  moodZh: "默认旗舰 · 光学星盘", moodEn: "Flagship · Astrolabe" },
  { id: "airy",      layout: "airy",      dot: "#2c64d8", isLight: true,  zh: "晴日极简", en: "Airy Daylight",   moodZh: "白天高效推演", moodEn: "Crisp Daylight Focus" },
  { id: "botanical", layout: "botanical", dot: "#256b53", isLight: true,  zh: "山林青绿", en: "Botanical Mist",  moodZh: "松弛解压探索", moodEn: "Calm Valley Breath" },
  { id: "academia",  layout: "academia",  dot: "#e0a658", isLight: false, zh: "暗夜书斋", en: "Nocturne Study",  moodZh: "深夜沉浸精读", moodEn: "Lamp-Lit Deep Read" },
  { id: "riso",      layout: "riso",      dot: "#c64b36", isLight: true,  zh: "先锋画报", en: "Studio Riso",     moodZh: "艺术灵感破壁", moodEn: "Soy-Ink Editorial" }
];

const FIELD_SKINS = [
  { id: "field-physics",    mission: "physics",    layout: "cosmic",    isLight: false, zh: "南极冰下蓝光站", en: "IceCube Deep Glacier",   unlockZh: "破译「物理学」迷雾解锁", unlockEn: "Solve Physics mystery to unlock",   swatch: "linear-gradient(135deg,#041428,#1a689e,#7ce2ff)" },
  { id: "field-medicine",   mission: "medicine",   layout: "cosmic",    isLight: false, zh: "毫秒蓝光微镜",   en: "Optogenetics Neural Lab", unlockZh: "破译「医学」迷雾解锁",   unlockEn: "Solve Medicine mystery to unlock",  swatch: "linear-gradient(135deg,#04181a,#0e6e66,#5ef2cc)" },
  { id: "field-chemistry",  mission: "chemistry",  layout: "academia",  isLight: false, zh: "手性晶体实验室", en: "Chiral Quartz Studio",    unlockZh: "破译「化学」迷雾解锁",   unlockEn: "Solve Chemistry mystery to unlock", swatch: "linear-gradient(135deg,#20150a,#9c6e26,#f2d28b)" },
  { id: "field-literature", mission: "literature", layout: "botanical", isLight: true,  zh: "爱琴海莎草海岸", en: "Aegean Papyrus Coast",    unlockZh: "破译「文学」迷雾解锁",   unlockEn: "Solve Literature mystery to unlock",swatch: "linear-gradient(135deg,#f4ead8,#c98c63,#2c628e)" },
  { id: "field-peace",      mission: "peace",      layout: "airy",      isLight: true,  zh: "海牙和平圆厅",   en: "Hague Hall of Law",       unlockZh: "破译「和平」迷雾解锁",   unlockEn: "Solve Peace mystery to unlock",     swatch: "linear-gradient(135deg,#eef2fa,#6072a8,#222e4c)" },
  { id: "field-economics",  mission: "economics",  layout: "academia",  isLight: false, zh: "斯德哥尔摩金厅", en: "Stockholm Gold Hall",     unlockZh: "破译「经济学」迷雾解锁", unlockEn: "Solve Economics mystery to unlock", swatch: "linear-gradient(135deg,#18141e,#8e6a28,#f0cf85)" }
];

function getWorldMeta(id) {
  return STARTER_WORLDS.find(w => w.id === id) || FIELD_SKINS.find(w => w.id === id) || STARTER_WORLDS[0];
}

function createAtmosphereController(getState) {
  const canvas = document.getElementById("atmoCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let W = 0, H = 0, mx = 0.5, my = 0.5, sx = 0.5, sy = 0.5;

  window.addEventListener("mousemove", e => {
    mx = e.clientX / Math.max(1, window.innerWidth);
    my = e.clientY / Math.max(1, window.innerHeight);
  }, { passive: true });

  function resize() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  const stars = Array.from({ length: 145 }, (_, i) => ({
    x: ((i * 73.13) % 100) / 100, y: ((i * 41.79) % 100) / 100,
    r: i % 7 === 0 ? 1.5 : (i % 3 === 0 ? 1.0 : 0.65), p: i * 0.7,
    hue: i % 9 === 0 ? "#f6d89e" : "#dcf2ff"
  }));

  const snowFlakes = Array.from({ length: 72 }, (_, i) => {
    const isCrystal = (i % 5 === 0);
    const layer = i % 3;
    return {
      x: ((i * 31.7 + 7) % 100) / 100,
      y: ((i * 59.3 + 13) % 100) / 100,
      r: isCrystal ? (5.4 + (i % 3) * 1.7) : (layer === 0 ? 2.5 : (layer === 1 ? 4.3 : 6.6)),
      vy: 0.000030 + layer * 0.000021 + (i % 4) * 0.000007,
      swayAmp: 0.017 + layer * 0.011,
      swayFreq: 0.00044 + (i % 4) * 0.00014,
      rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.00024 + (i % 3) * 0.00011),
      p: i * 1.37,
      isCrystal
    };
  });

  const rainDrops = Array.from({ length: 76 }, (_, i) => {
    const depth = i % 3;
    return {
      x: ((i * 23.9 + 5) % 100) / 100,
      y: ((i * 47.3 + 11) % 100) / 100,
      len: depth === 0 ? 5.5 : (depth === 1 ? 8.5 : 11.5),
      vy: 0.00042 + depth * 0.00018 + (i % 3) * 0.00006,
      alpha: depth === 0 ? 0.16 : (depth === 1 ? 0.28 : 0.42),
      depth
    };
  });

  const ripples = Array.from({ length: 9 }, (_, i) => ({
    x: 0.08 + ((i * 11.7) % 84) / 100,
    y: 0.85 + (i % 3) * 0.04,
    phase: i * 0.41,
    speed: 0.00042 + (i % 3) * 0.00011
  }));

  const dust = Array.from({ length: 48 }, (_, i) => ({
    x: ((i * 29.7) % 100) / 100, y: ((i * 61.3) % 100) / 100,
    r: 0.8 + (i % 3) * 0.55, vx: 0.00003 + (i % 4) * 0.00001, vy: -0.00002 + (i % 3) * 0.000015, p: i
  }));

  function cloud(c, cx, cy, rx, ry, stops, rot = 0) {
    c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(1, ry / rx);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, rx);
    for (const [k, v] of stops) g.addColorStop(k, v);
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, rx, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawCrystalFlake(c, x, y, r, angle, isLight, alpha) {
    c.save(); c.translate(x, y); c.rotate(angle);
    const halo = c.createRadialGradient(0, 0, 0, 0, 0, r * 1.65);
    if (isLight) {
      halo.addColorStop(0, `rgba(255,255,255,${alpha * 0.95})`);
      halo.addColorStop(0.45, `rgba(176,206,224,${alpha * 0.26})`);
      halo.addColorStop(1, "rgba(255,255,255,0)");
    } else {
      halo.addColorStop(0, `rgba(242,249,255,${alpha * 0.52})`);
      halo.addColorStop(0.5, `rgba(204,228,252,${alpha * 0.16})`);
      halo.addColorStop(1, "rgba(204,228,252,0)");
    }
    c.fillStyle = halo; c.beginPath(); c.arc(0, 0, r * 1.65, 0, Math.PI * 2); c.fill();
    c.strokeStyle = isLight ? `rgba(116,152,174,${alpha * 0.58})` : `rgba(238,247,255,${alpha * 0.72})`;
    c.lineWidth = 0.75; c.lineCap = "round"; c.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      const ca = Math.cos(a), sa = Math.sin(a);
      c.moveTo(0, 0); c.lineTo(ca * r, sa * r);
      const bx = ca * r * 0.62, by = sa * r * 0.62, twig = r * 0.28;
      c.moveTo(bx, by); c.lineTo(bx + Math.cos(a + 0.65) * twig, by + Math.sin(a + 0.65) * twig);
      c.moveTo(bx, by); c.lineTo(bx + Math.cos(a - 0.65) * twig, by + Math.sin(a - 0.65) * twig);
    }
    c.stroke(); c.restore();
  }

  function renderWorldBg(t, worldId) {
    const px = (sx - 0.5) * 24, py = (sy - 0.5) * 16;

    if (worldId === "airy" || worldId === "field-peace") {
      const isHague = worldId === "field-peace";
      ctx.fillStyle = isHague ? "#f2f4f8" : "#f7f9fc"; ctx.fillRect(0, 0, W, H);
      cloud(ctx, W * 0.22 + Math.sin(t * 0.0002) * 52 - px, H * 0.28 - py, W * 0.44, H * 0.36,
        isHague ? [[0,"rgba(126,146,204,0.28)"],[0.6,"rgba(164,178,220,0.08)"],[1,"rgba(255,255,255,0)"]]
                : [[0,"rgba(148,200,255,0.34)"],[0.55,"rgba(186,220,255,0.12)"],[1,"rgba(255,255,255,0)"]]);
      cloud(ctx, W * 0.78 + Math.cos(t * 0.00018) * 56 + px * 0.5, H * 0.64, W * 0.42, H * 0.34,
        isHague ? [[0,"rgba(210,186,136,0.22)"],[0.6,"rgba(220,204,168,0.06)"],[1,"rgba(255,255,255,0)"]]
                : [[0,"rgba(150,234,214,0.28)"],[0.55,"rgba(182,240,228,0.09)"],[1,"rgba(255,255,255,0)"]]);
      cloud(ctx, W * 0.56 + Math.sin(t * 0.00014 + 2) * 44, H * 0.18, W * 0.34, H * 0.26,
        [[0,"rgba(255,214,182,0.24)"],[0.6,"rgba(255,226,204,0.06)"],[1,"rgba(255,255,255,0)"]]);
    } else if (worldId === "botanical" || worldId === "field-literature") {
      const aegean = worldId === "field-literature";
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, aegean ? "#f7f1e5" : "#f3f7f2");
      g.addColorStop(0.55, aegean ? "#efe6d6" : "#e7f0ea");
      g.addColorStop(1, aegean ? "#e4d8c4" : "#dce8e0");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const ridges = aegean
        ? [{ y: 0.77, amp: 36, f: 0.0020, col: "rgba(44,98,142,0.09)", shift: 0.25 }, { y: 0.86, amp: 24, f: 0.0030, col: "rgba(181,102,72,0.075)", shift: 0.55 }]
        : [{ y: 0.74, amp: 48, f: 0.0022, col: "rgba(66,124,102,0.085)", shift: 0.25 }, { y: 0.82, amp: 36, f: 0.0030, col: "rgba(38,102,82,0.095)", shift: 0.45 }, { y: 0.90, amp: 24, f: 0.0040, col: "rgba(26,72,56,0.08)", shift: 0.7 }];
      for (const r of ridges) {
        ctx.beginPath();
        for (let x = 0; x <= W + 24; x += 24) {
          const y = H * r.y - Math.sin(x * r.f + r.shift * 4) * r.amp - Math.cos(x * r.f * 0.55) * (r.amp * 0.5);
          if (x === 0) ctx.moveTo(x - px * r.shift, y); else ctx.lineTo(x - px * r.shift, y);
        }
        ctx.lineTo(W + 40, H); ctx.lineTo(-40, H); ctx.closePath();
        ctx.fillStyle = r.col; ctx.fill();
      }
      cloud(ctx, W * 0.30 + Math.sin(t * 0.00018) * 58, H * 0.32, W * 0.48, H * 0.28,
        [[0,"rgba(255,252,240,0.62)"],[0.6,"rgba(255,252,240,0.16)"],[1,"rgba(255,255,255,0)"]]);
      cloud(ctx, W * 0.74 + Math.cos(t * 0.00015) * 48, H * 0.68, W * 0.44, H * 0.26,
        aegean ? [[0,"rgba(88,148,186,0.18)"],[0.6,"rgba(88,148,186,0.04)"],[1,"rgba(255,255,255,0)"]]
               : [[0,"rgba(130,192,166,0.22)"],[0.6,"rgba(130,192,166,0.05)"],[1,"rgba(255,255,255,0)"]]);
    } else if (worldId === "academia" || worldId === "field-chemistry" || worldId === "field-economics") {
      const isGold = worldId === "field-economics";
      const bg = ctx.createRadialGradient(W * 0.78, H * 0.12, 30, W * 0.55, H * 0.52, Math.max(W, H) * 0.92);
      bg.addColorStop(0, isGold ? "#272030" : "#2a1c10");
      bg.addColorStop(0.45, isGold ? "#14111a" : "#140e09");
      bg.addColorStop(1, isGold ? "#0b090e" : "#090604");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      const pulse = 0.96 + 0.04 * Math.sin(t * 0.0009);
      ctx.save(); ctx.globalCompositeOperation = "screen";
      const beam = ctx.createRadialGradient(W * 0.78 - px * 0.5, H * 0.08 - py * 0.4, 18, W * 0.72 - px * 0.4, H * 0.34 - py * 0.3, Math.max(W, H) * 0.66);
      beam.addColorStop(0, `rgba(255,212,138,${0.34 * pulse})`);
      beam.addColorStop(0.32, `rgba(226,158,76,${0.15 * pulse})`);
      beam.addColorStop(0.68, `rgba(148,88,38,${0.05 * pulse})`);
      beam.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = beam; ctx.fillRect(0, 0, W, H);
      cloud(ctx, W * 0.68 + Math.sin(t * 0.00016) * 44, H * 0.36, W * 0.36, H * 0.28,
        [[0,"rgba(232,168,86,0.14)"],[0.6,"rgba(176,112,48,0.04)"],[1,"rgba(0,0,0,0)"]], -0.25);
      ctx.restore();
      for (const d of dust) {
        const dx = ((d.x + t * d.vx) % 1) * W, dy = ((d.y + t * d.vy + 1) % 1) * H;
        const dist = Math.hypot((dx - W * 0.74) / (W * 0.55), (dy - H * 0.30) / (H * 0.62));
        const inL = Math.max(0, 1 - dist);
        if (inL <= 0.05) continue;
        ctx.fillStyle = `rgba(252,216,150,${inL * 0.32})`;
        ctx.beginPath(); ctx.arc(dx, dy, d.r, 0, Math.PI * 2); ctx.fill();
      }
    } else if (worldId === "riso") {
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#f6f0e4"); g.addColorStop(1, "#ede5d6");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      cloud(ctx, W * 0.84 + Math.sin(t * 0.00018) * 42 - px, H * 0.22, W * 0.34, H * 0.28,
        [[0,"rgba(39,68,138,0.11)"],[0.6,"rgba(39,68,138,0.03)"],[1,"rgba(244,238,226,0)"]]);
      cloud(ctx, W * 0.15 + Math.cos(t * 0.00016) * 38 + px * 0.5, H * 0.78, W * 0.32, H * 0.26,
        [[0,"rgba(198,75,54,0.10)"],[0.6,"rgba(198,75,54,0.025)"],[1,"rgba(244,238,226,0)"]]);
      cloud(ctx, W * 0.52 + Math.sin(t * 0.00014) * 30, H * 0.84, W * 0.30, H * 0.22,
        [[0,"rgba(201,143,50,0.13)"],[0.6,"rgba(201,143,50,0.03)"],[1,"rgba(244,238,226,0)"]]);
      ctx.fillStyle = "rgba(36,33,28,0.065)";
      for (let x = 28; x < W; x += 40) for (let y = 28; y < H; y += 40) ctx.fillRect(x, y, 1.1, 1.1);
    } else {
      // cosmic / field-physics (Cherenkov blue) / field-medicine (Bioluminescent cyan-emerald)
      const isIce = worldId === "field-physics";
      const isBio = worldId === "field-medicine";
      const bg = ctx.createRadialGradient(W * 0.62, H * 0.36, 40, W * 0.5, H * 0.5, Math.max(W, H) * 0.9);
      bg.addColorStop(0, isBio ? "#072628" : (isIce ? "#082442" : "#0a1934"));
      bg.addColorStop(0.55, isBio ? "#041416" : (isIce ? "#041224" : "#050b19"));
      bg.addColorStop(1, "#02060e");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.globalCompositeOperation = "screen";
      ctx.filter = "blur(30px)";
      ctx.beginPath();
      for (let x = -60; x <= W + 60; x += 32) {
        const y = H * 0.25 + Math.sin(x * 0.0024 + t * 0.0003) * 48 + Math.cos(x * 0.0014 - t * 0.00022) * 22;
        if (x === -60) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.lineTo(W + 60, -40); ctx.lineTo(-60, -40); ctx.closePath();
      const ag = ctx.createLinearGradient(0, H * 0.34, 0, 0);
      ag.addColorStop(0, isIce ? "rgba(86,204,255,0.34)" : (isBio ? "rgba(74,238,200,0.32)" : "rgba(84,240,216,0.28)"));
      ag.addColorStop(0.5, isBio ? "rgba(62,188,224,0.12)" : "rgba(86,152,248,0.12)");
      ag.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = ag; ctx.fill();
      ctx.filter = "none";
      cloud(ctx, W * 0.66 + Math.sin(t * 0.00018) * 52 - px, H * 0.46 - py, W * 0.44, H * 0.34,
        [[0,"rgba(66,134,228,0.28)"],[0.5,"rgba(38,72,154,0.09)"],[1,"rgba(0,0,0,0)"]], -0.2);
      cloud(ctx, W * 0.26 + Math.cos(t * 0.00015) * 56 + px * 0.5, H * 0.72, W * 0.42, H * 0.28,
        [[0,"rgba(118,92,212,0.22)"],[0.55,"rgba(54,44,122,0.06)"],[1,"rgba(0,0,0,0)"]], 0.25);
      ctx.restore();
      for (const s of stars) {
        const a = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.0011 + s.p));
        ctx.fillStyle = s.hue; ctx.globalAlpha = a;
        ctx.beginPath(); ctx.arc(s.x * W - px * 0.4 * s.r, s.y * H - py * 0.4 * s.r, s.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  function renderWeather(t, weather, isLight) {
    if (weather === "calm") return;
    if (weather === "snow") {
      for (const f of snowFlakes) {
        const y = ((f.y + t * f.vy) % 1.10 - 0.05) * H;
        const x = ((f.x + Math.sin(t * f.swayFreq + f.p) * f.swayAmp + 1) % 1) * W;
        const breathe = 0.68 + 0.32 * Math.sin(t * 0.0009 + f.p);
        if (f.isCrystal) {
          drawCrystalFlake(ctx, x, y, f.r, t * f.rotSpeed + f.p, isLight, 0.78 * breathe);
        } else {
          const g = ctx.createRadialGradient(x, y, 0, x, y, f.r);
          if (isLight) {
            g.addColorStop(0, `rgba(255,255,255,${0.96 * breathe})`);
            g.addColorStop(0.38, `rgba(222,236,246,${0.56 * breathe})`);
            g.addColorStop(0.68, `rgba(148,178,200,${0.22 * breathe})`);
            g.addColorStop(1, "rgba(255,255,255,0)");
          } else {
            g.addColorStop(0, `rgba(248,252,255,${0.86 * breathe})`);
            g.addColorStop(0.40, `rgba(222,238,255,${0.38 * breathe})`);
            g.addColorStop(1, "rgba(222,238,255,0)");
          }
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, f.r, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (weather === "rain") {
      const tilt = 0.16;
      for (const r of rainDrops) {
        const x2 = r.x * W, y2 = ((r.y + t * r.vy) % 1.12 - 0.06) * H;
        const x1 = x2 + r.len * tilt, y1 = y2 - r.len;
        const rg = ctx.createLinearGradient(x1, y1, x2, y2);
        if (isLight) {
          rg.addColorStop(0, "rgba(54,92,124,0)");
          rg.addColorStop(0.75, `rgba(54,92,124,${r.alpha * 0.72})`);
          rg.addColorStop(1, `rgba(42,78,110,${r.alpha})`);
        } else {
          rg.addColorStop(0, "rgba(206,230,252,0)");
          rg.addColorStop(0.72, `rgba(206,230,252,${r.alpha * 0.65})`);
          rg.addColorStop(1, `rgba(232,244,255,${r.alpha})`);
        }
        ctx.strokeStyle = rg; ctx.lineWidth = r.depth === 2 ? 1.15 : 0.85; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        if (r.depth === 2) {
          ctx.fillStyle = isLight ? `rgba(54,92,124,${r.alpha * 0.75})` : `rgba(236,246,255,${r.alpha * 0.9})`;
          ctx.beginPath(); ctx.arc(x2, y2, 0.9, 0, Math.PI * 2); ctx.fill();
        }
      }
      for (const rp of ripples) {
        const prog = (t * rp.speed + rp.phase) % 1;
        const rad = 2 + prog * 18, a = (1 - prog) * (isLight ? 0.16 : 0.18);
        ctx.strokeStyle = isLight ? `rgba(56,94,122,${a})` : `rgba(212,232,248,${a})`;
        ctx.lineWidth = 0.75; ctx.beginPath();
        ctx.ellipse(rp.x * W, rp.y * H, rad, rad * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (weather === "mist") {
      const c = isLight ? "rgba(255,255,255,0.56)" : "rgba(176,212,242,0.14)";
      const c0 = isLight ? "rgba(255,255,255,0)" : "rgba(0,0,0,0)";
      cloud(ctx, ((t * 0.016) % (W + 640)) - 320, H * 0.36, 380, 145, [[0, c], [1, c0]]);
      cloud(ctx, W - (((t * 0.012 + 420) % (W + 640)) - 320), H * 0.72, 430, 165, [[0, c], [1, c0]]);
    }
  }

  // Seasonal Dialogue Micro-Canvas inside KB Drawer header
  const dCanvas = document.getElementById("drawerFxCanvas");
  const dCtx = dCanvas ? dCanvas.getContext("2d") : null;
  function renderDrawerFx(t, weather, isLight) {
    if (!dCanvas || !dCtx) return;
    const r = dCanvas.parentElement.getBoundingClientRect();
    if (r.width < 10) return;
    if (dCanvas.width !== Math.floor(r.width) || dCanvas.height !== Math.floor(r.height)) {
      dCanvas.width = Math.floor(r.width); dCanvas.height = Math.floor(r.height);
    }
    const dw = dCanvas.width, dh = dCanvas.height;
    dCtx.clearRect(0, 0, dw, dh);
    for (let i = 0; i < 18; i++) {
      const x = ((i * 29 + Math.sin(t * 0.0008 + i) * 14) % dw + dw) % dw;
      const y = ((i * 19 + t * (weather === "rain" ? 0.09 : 0.018)) % (dh + 10)) - 5;
      if (weather === "rain") {
        dCtx.strokeStyle = isLight ? "rgba(48,84,116,0.28)" : "rgba(196,226,252,0.34)";
        dCtx.lineWidth = 0.9; dCtx.beginPath(); dCtx.moveTo(x + 1.5, y - 7); dCtx.lineTo(x, y); dCtx.stroke();
      } else {
        const g = dCtx.createRadialGradient(x, y, 0, x, y, 3.6);
        g.addColorStop(0, isLight ? "rgba(124,162,196,0.45)" : "rgba(232,244,255,0.65)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        dCtx.fillStyle = g; dCtx.beginPath(); dCtx.arc(x, y, 3.6, 0, Math.PI * 2); dCtx.fill();
      }
    }
  }

  function loop(t) {
    sx += (mx - sx) * 0.04; sy += (my - sy) * 0.04;
    const st = getState();
    const meta = getWorldMeta(st.world);
    if (ctx) {
      renderWorldBg(t, st.world);
      renderWeather(t, st.weather, meta.isLight);
    }
    if (st.drawerOpen) renderDrawerFx(t, st.weather, meta.isLight);
    if (typeof window.__tickLabCanvas === "function") window.__tickLabCanvas(t);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
