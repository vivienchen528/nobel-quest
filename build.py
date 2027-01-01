#!/usr/bin/env python3
"""
Nobel Quest v7.2 Modular Single-Source Static, Offline Classroom, Bidirectional Bridge & Release Build Pipeline

Compiles modular source files:
  - src/index_template.html         (zero Google Fonts, Cosmic Horizon flagship, Pilot Bar, QR Studio, Aggregator, A4 Print Mount, Sunday Dispatches)
  - src/styles/tokens_and_worlds.css
  - src/styles/layout_and_views.css
  - src/js/visual_engine.js         (locked Q1-1 master SVG + 11-world Canvas atmosphere + Snow/Rain/Mist)
  - src/js/diagrams_svg.js          (60 core 2017–2026 + 3 Landmark Classics bilingual SVG principle plates — single source of truth)
  - src/js/canvas_labs.js           (18 tactile playable scientific lab instruments [2026 + 2025 + 6 Classics] + telemetry HUD)
  - src/js/postcard_and_submit.js   (900x1260 Inquiry Postcard & Explorer Certificate PNG studio + Email/Feishu Zero-PII pipe)
  - src/js/qr_and_pilot.js          (pure-JS ISO/IEC 18004 QR SVG encoder, safe clipboard, NQ2/NQ3 Teacher Aggregator & A4 Handouts)
  - src/js/app_core.js              (5 Heroes, Interest Dock, Read-only Referral URL deep-linking, Legacy nq:v1 & Assistant Bridge, 105 KB)
  - agent/kb_engine.js              (105-term hybrid BM25 + Hard Fog-of-War spoiler firewall)

Also builds 14 ultra-light, zero-localStorage-mutation standalone static pages matching https://insight.bliss.hk/learn/:
  - dist/{zh,en}/topic/{chemistry-2012,chemistry-1944,medicine-2012,physics-2025,medicine-2021,chemistry-2024}/index.html
  - dist/{zh,en}/sunday/index.html
And updates sitemap.xml (159 URLs) + llms.txt cleanly from live baseline, emitting Codex check_build.py-compliant release packages.
"""
import base64
import html as html_lib
import json
import re
import shutil
import subprocess
import tarfile
import tempfile
import urllib.parse
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC_TPL = ROOT / "src" / "index_template.html"
CSS_TOKENS = ROOT / "src" / "styles" / "tokens_and_worlds.css"
CSS_LAYOUT = ROOT / "src" / "styles" / "layout_and_views.css"
JS_VISUAL = ROOT / "src" / "js" / "visual_engine.js"
JS_DIAGRAMS = ROOT / "src" / "js" / "diagrams_svg.js"
JS_LABS = ROOT / "src" / "js" / "canvas_labs.js"
JS_POSTCARD = ROOT / "src" / "js" / "postcard_and_submit.js"
JS_QR_PILOT = ROOT / "src" / "js" / "qr_and_pilot.js"
JS_APP = ROOT / "src" / "js" / "app_core.js"

DATA_DIR = ROOT / "data"
SEO_BASELINE_DIR = DATA_DIR / "seo_baseline"
BADGE_PNG = ROOT / "assets" / "brand" / "paoyaya_badge_36.png"
AGENT_ENGINE = ROOT / "agent" / "kb_engine.js"
AGENT_WORKER = ROOT / "agent" / "worker.js"
WORKER_BUNDLE = ROOT / "agent" / "worker_bundle.mjs"
DIST = ROOT / "dist"
ART = Path("/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/f7cd5f94-d3fd-44d0-8c82-130eed55ea45")

CJK_RE = re.compile(r"[\u4e00-\u9fff]")

LOCKED_Q1_SVG = (
    '<svg class="brand-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" aria-label="Nobel Quest Q1-1">'
    '<path d="M 157.91 185.76 A 85.50 85.50 0 1 1 187.28 155.34 L 175.38 142.49 A 69.00 69.00 0 1 0 144.65 174.31 Z" fill="currentColor"/>'
    '<path d="M 135.59 161.50 A 53.50 53.50 0 1 1 162.26 133.88 L 149.86 125.74 A 39.00 39.00 0 1 0 127.02 149.39 Z" fill="currentColor"/>'
    '<polygon points="111.56,111.61 175.38,153.50 155.65,173.92" fill="currentColor"/>'
    '<polygon points="175.38,153.50 204.72,201.57 155.65,173.92" fill="#4ae8c6"/>'
    "</svg>"
)

CAT_LABELS = {
    "physics": {"zh": "物理学奖", "en": "Nobel Prize in Physics"},
    "chemistry": {"zh": "化学奖", "en": "Nobel Prize in Chemistry"},
    "medicine": {"zh": "生理学或医学奖", "en": "Nobel Prize in Physiology or Medicine"},
    "literature": {"zh": "文学奖", "en": "Nobel Prize in Literature"},
    "peace": {"zh": "和平奖", "en": "Nobel Peace Prize"},
    "economics": {"zh": "经济学奖", "en": "Prize in Economic Sciences"},
}

RELATED_TOPIC_LABELS = {
    "medicine-2021": ("2021 医学奖（温度与触觉离子通道）", "2021 Medicine Prize (Heat & Touch Channels)"),
    "chemistry-2017": ("2017 化学奖（冷冻电镜方法旁注）", "2017 Chemistry Prize (Cryo-EM Method Note)"),
    "chemistry-2012": ("2012 化学奖（GPCR 细胞门铃）", "2012 Chemistry Prize (GPCR Cell Doorbell)"),
    "chemistry-1944": ("1944 化学奖（核裂变协作史）", "1944 Chemistry Prize (Nuclear Fission)"),
    "medicine-2012": ("2012 医学奖（细胞重编程 iPSC）", "2012 Medicine Prize (Cell Reprogramming)"),
    "medicine-2023": ("2023 医学奖（mRNA 修饰突破）", "2023 Medicine Prize (mRNA Breakthrough)"),
    "physics-2022": ("2022 物理奖（量子纠缠贝尔实验）", "2022 Physics Prize (Quantum Entanglement)"),
    "physics-2023": ("2023 物理奖（阿秒激光快门）", "2023 Physics Prize (Attosecond Pulses)"),
    "peace-2024": ("2024 和平奖（核禁忌与亲历证言）", "2024 Peace Prize (Nuclear Taboo Witness)"),
}


def esc(s: str) -> str:
    return html_lib.escape(str(s or ""), quote=True)


def load_json_minified(filename: str):
    data = json.loads((DATA_DIR / filename).read_text(encoding="utf-8"))
    raw = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return data, raw


def verify_en_purity(obj, path="root"):
    """Fail build immediately if any *_en, *En, .en, or scopeNote field leaks CJK characters."""
    if isinstance(obj, dict):
        for k, v in obj.items():
            sub = f"{path}.{k}"
            is_en_key = k in ("en", "scopeNote", "citation_en", "laureates") or k.endswith("_en") or k.endswith("En")
            if is_en_key and isinstance(v, str):
                assert not CJK_RE.search(v), f"EN purity violation at {sub}: {v[:80]}"
            elif is_en_key and isinstance(v, list):
                for i, item in enumerate(v):
                    if isinstance(item, str):
                        assert not CJK_RE.search(item), f"EN purity violation at {sub}[{i}]: {item[:80]}"
                    else:
                        verify_en_purity(item, f"{sub}[{i}]")
            else:
                verify_en_purity(v, sub)
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            verify_en_purity(v, f"{path}[{i}]")


def build_worker_bundle(kb_json: str, atlas_json: str, engine_js: str):
    worker_src = AGENT_WORKER.read_text(encoding="utf-8")
    body = re.sub(r"(?m)^import\s+.*?;\s*\n", "", worker_src)
    bundle = (
        "// Auto-generated by build.py — zero-dependency ES Module Cloudflare Worker bundle (v7.2)\n"
        f"const knowledgeBase = {kb_json};\n"
        f"const decadeAtlas = {atlas_json};\n"
        f"{engine_js}\n"
        f"{body}\n"
    )
    WORKER_BUNDLE.write_text(bundle, encoding="utf-8")
    res = subprocess.run(["node", "--check", str(WORKER_BUNDLE)], capture_output=True, text=True)
    assert res.returncode == 0, f"Worker bundle JS syntax error: {res.stderr}"


def extract_single_source_diagrams(diagrams_js: str, topic_ids: list) -> dict:
    """Invoke diagrams_svg.js in Node so standalone pages reuse the exact single-source SVGs."""
    css_var_map = {
        "var(--bg-solid)": "#081427",
        "var(--surface)": "rgba(15,31,58,.86)",
        "var(--accent)": "#4ae8c6",
        "var(--accent-soft)": "rgba(74,232,198,.10)",
        "var(--ink)": "#edf4ff",
        "var(--ink-soft)": "#b8cae6",
        "var(--ink-dim)": "#89a2c7",
        "var(--border-hair)": "rgba(130,176,255,.26)",
        "var(--border-card)": "rgba(130,176,255,.26)",
        "var(--border-strong)": "rgba(130,176,255,.42)",
    }
    runner = (
        f"{diagrams_js}\n"
        f"const ids = {json.dumps(topic_ids)};\n"
        "const out = {};\n"
        "for (const id of ids) {\n"
        "  out[id] = { zh: getPrincipleDiagramSvg(id, 'zh'), en: getPrincipleDiagramSvg(id, 'en') };\n"
        "}\n"
        "process.stdout.write(JSON.stringify(out));\n"
    )
    with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tf:
        tf.write(runner)
        tmp = Path(tf.name)
    try:
        res = subprocess.run(["node", str(tmp)], capture_output=True, text=True)
        assert res.returncode == 0, f"Diagram extractor failed: {res.stderr}"
        raw_map = json.loads(res.stdout)
    finally:
        tmp.unlink(missing_ok=True)

    resolved = {}
    for tid, langs in raw_map.items():
        resolved[tid] = {}
        for lg, html_str in langs.items():
            assert "<svg" in html_str, f"Empty SVG extracted for {tid} ({lg})!"
            s = html_str
            for k, v in css_var_map.items():
                s = s.replace(k, v)
            resolved[tid][lg] = s
    return resolved


def standalone_common_css() -> str:
    return """
    :root{
      --bg:#071122;--bg-soft:#0d1b34;--surface:rgba(15,31,58,.86);--surface-2:rgba(11,24,46,.92);
      --border:rgba(130,176,255,.22);--border-strong:rgba(74,232,198,.44);
      --ink:#edf4ff;--ink-soft:#b8cae6;--ink-dim:#89a2c7;
      --accent:#4ae8c6;--amber:#f0b956;--sky:#38bdf8;--danger:#f87171;
      --sans:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC","Segoe UI",Roboto,sans-serif;
    }
    *{box-sizing:border-box;margin:0;padding:0;}
    html{background:var(--bg);color:var(--ink);font-family:var(--sans);-webkit-text-size-adjust:100%;}
    body{
      min-height:100vh;line-height:1.68;overflow-x:hidden;
      background:
        radial-gradient(900px 420px at 14% -8%,rgba(56,189,248,.16),transparent 62%),
        radial-gradient(760px 460px at 88% 4%,rgba(74,232,198,.13),transparent 60%),
        linear-gradient(180deg,#060f1e 0%,#09162c 55%,#071122 100%);
    }
    a{color:var(--accent);}
    .shell{max-width:920px;margin:0 auto;padding:18px 16px 56px;}
    .topbar{
      display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
      padding:12px 16px;border-radius:16px;background:rgba(9,20,39,.84);
      border:1px solid var(--border);backdrop-filter:blur(10px);margin-bottom:20px;
    }
    .brand{display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink);font-weight:700;font-size:15px;}
    .brand-svg{width:28px;height:28px;color:#edf4ff;flex-shrink:0;}
    .nav-links{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
    .pill-link{
      display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;
      border:1px solid var(--border);background:rgba(255,255,255,.04);color:var(--ink-soft);
      font-size:12.5px;font-weight:600;text-decoration:none;transition:border-color .16s,color .16s;
    }
    .pill-link:hover{border-color:var(--accent);color:var(--ink);}
    .pill-link.active{border-color:var(--accent);color:var(--accent);background:rgba(74,232,198,.1);}
    .eyebrow{
      display:inline-block;font-size:11.5px;font-weight:700;letter-spacing:.06em;
      text-transform:uppercase;color:var(--accent);
    }
    .hero-card{
      padding:22px 20px;border-radius:18px;background:var(--surface);
      border:1px solid var(--border);margin-bottom:16px;
    }
    .hero-card h1{font-size:clamp(22px,4.5vw,32px);line-height:1.28;margin-top:8px;letter-spacing:-.01em;}
    .laureate-line{font-size:13.5px;color:var(--ink-dim);margin-top:8px;}
    .lab-cta-bar{
      display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
      padding:14px 18px;border-radius:16px;margin-bottom:16px;
      background:linear-gradient(135deg,rgba(74,232,198,.13),rgba(56,189,248,.10));
      border:1px solid var(--border-strong);
    }
    .safety-box{
      padding:13px 16px;border-radius:14px;margin-bottom:16px;
      background:rgba(240,185,86,.10);border:1px solid rgba(240,185,86,.45);
      color:#f9e3b0;font-size:13.5px;line-height:1.62;
    }
    .safety-box strong{color:#ffd57a;}
    .diagram-card{
      padding:14px;border-radius:18px;background:var(--surface-2);
      border:1px solid var(--border-strong);margin-bottom:18px;
    }
    .diagram-card svg{display:block;width:100%;height:auto;}
    .diagram-caption{font-size:12.5px;color:var(--ink-soft);margin-top:10px;line-height:1.58;padding:0 4px;}
    .grid-cards{display:grid;grid-template-columns:1fr;gap:14px;margin-bottom:18px;}
    .card{
      padding:18px 18px;border-radius:16px;background:var(--surface);
      border:1px solid var(--border);
    }
    .card h2{font-size:16.5px;line-height:1.35;margin-top:4px;margin-bottom:8px;color:var(--ink);}
    .card p{font-size:14px;color:var(--ink-soft);line-height:1.72;}
    .card.accent-card{border-color:var(--border-strong);background:linear-gradient(180deg,rgba(14,34,62,.94),rgba(10,24,46,.92));}
    .boundary-list{margin:10px 0 0 20px;display:flex;flex-direction:column;gap:8px;font-size:13.5px;color:var(--ink-soft);line-height:1.66;}
    .relay-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px;}
    .relay-node{padding:12px 13px;border-radius:12px;background:rgba(7,17,34,.66);border:1px solid var(--border);}
    .relay-year{font-size:12px;font-weight:700;color:var(--amber);}
    .relay-text{font-size:12.8px;color:var(--ink-soft);margin-top:4px;line-height:1.55;}
    .check-stack{display:flex;flex-direction:column;gap:12px;margin-top:10px;}
    .check-card{padding:15px 16px;border-radius:14px;background:rgba(7,17,34,.66);border:1px solid var(--border);}
    .check-q{font-size:14px;font-weight:700;color:var(--ink);line-height:1.55;margin-bottom:10px;}
    .check-opts{display:flex;flex-direction:column;gap:7px;}
    .check-btn{
      text-align:left;width:100%;padding:10px 13px;border-radius:11px;cursor:pointer;
      background:rgba(255,255,255,.04);border:1px solid var(--border);color:var(--ink);
      font-family:var(--sans);font-size:13.5px;line-height:1.5;transition:border-color .15s,background .15s;
    }
    .check-btn:hover{border-color:var(--accent);background:rgba(74,232,198,.08);}
    .check-btn.is-correct{border-color:#4ae8c6;background:rgba(74,232,198,.18);color:#e9fff9;font-weight:600;}
    .check-btn.is-wrong{border-color:#f87171;background:rgba(248,113,113,.16);color:#ffe4e4;}
    .check-fb{
      margin-top:10px;padding:10px 12px;border-radius:10px;font-size:13px;line-height:1.6;
      background:rgba(74,232,198,.10);border:1px solid rgba(74,232,198,.32);color:#d7fff6;display:none;
    }
    .check-fb.show{display:block;}
    .source-list{list-style:none;display:flex;flex-direction:column;gap:8px;margin-top:10px;}
    .source-list a{font-size:13px;text-decoration:none;color:var(--accent);line-height:1.5;word-break:break-word;}
    .source-list a:hover{text-decoration:underline;}
    .bridge-card{
      display:flex;align-items:flex-start;gap:14px;padding:16px 18px;border-radius:16px;
      background:rgba(13,27,52,.92);border:1px solid var(--border-strong);margin-top:18px;
    }
    .paoyaya-wrap{display:flex;flex-direction:column;align-items:center;gap:4px;flex-shrink:0;width:54px;}
    .paoyaya-img{width:36px;height:36px;border-radius:50%;display:block;border:1px solid rgba(74,232,198,.4);background:#fff;}
    .paoyaya-credit{font-size:9px;color:var(--ink-dim);text-align:center;line-height:1.2;white-space:nowrap;}
    .btn-primary{
      display:inline-flex;align-items:center;gap:6px;padding:9px 15px;border-radius:999px;
      background:var(--accent);color:#061322;font-weight:700;font-size:13px;text-decoration:none;border:none;cursor:pointer;
    }
    .btn-ghost{
      display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;
      background:rgba(255,255,255,.04);border:1px solid var(--border);color:var(--ink);
      font-weight:600;font-size:13px;text-decoration:none;
    }
    .btn-ghost:hover{border-color:var(--accent);color:var(--accent);}
    .audit-banner{
      display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;
      padding:16px 18px;border-radius:16px;background:var(--surface);border:1px solid var(--border-strong);margin-bottom:18px;
    }
    .audit-metrics{display:flex;gap:10px;flex-wrap:wrap;}
    .metric-pill{
      padding:8px 12px;border-radius:12px;background:rgba(7,17,34,.72);border:1px solid var(--border);
      display:flex;flex-direction:column;min-width:96px;
    }
    .metric-pill strong{font-size:17px;color:var(--accent);line-height:1.2;}
    .metric-pill span{font-size:11px;color:var(--ink-dim);margin-top:2px;}
    .dispatch-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;}
    .dispatch-card{
      display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:16px;
      background:var(--surface);border:1px solid var(--border);
    }
    .dispatch-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11.5px;color:var(--ink-dim);}
    .badge{
      display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;
      background:rgba(74,232,198,.12);border:1px solid rgba(74,232,198,.32);color:var(--accent);
      font-size:11px;font-weight:700;
    }
    .dispatch-card h2{font-size:16.5px;line-height:1.38;color:var(--ink);}
    .dispatch-q{font-size:13px;font-weight:600;color:var(--amber);line-height:1.55;}
    .dispatch-sum{font-size:13.5px;color:var(--ink-soft);line-height:1.66;}
    .dispatch-act{font-size:12.5px;color:var(--ink-dim);line-height:1.5;}
    .dispatch-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:auto;padding-top:8px;}
    .footer-note{margin-top:28px;padding-top:16px;border-top:1px solid var(--border);font-size:12px;color:var(--ink-dim);display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;}
    @media (max-width:720px){
      .relay-grid,.dispatch-grid{grid-template-columns:1fr;}
      .shell{padding:12px 12px 44px;}
      .hero-card,.card,.bridge-card,.audit-banner,.dispatch-card{padding:15px 14px;}
    }
    """


def render_standalone_topic_page(item: dict, diagram_html: str, sunday_data: dict, badge_data_url: str, lang: str) -> str:
    zh = lang == "zh"
    tid = item["id"]
    is_classic = item.get("collection") == "landmark-classics"
    story = next((s for s in sunday_data["stories"] if s["topicId"] == tid), None)
    title = item["title_zh"] if zh else item["title_en"]
    page_title = f"{title} — 诺贝尔探索" if zh else f"{title} — Nobel Quest"
    laureates = f'{item["laureates_zh"]}（{item["laureates"]}）' if zh else item["laureates"]
    boundaries = item["boundaries_zh"] if zh else item["boundaries_en"]
    cat_label = CAT_LABELS[item["cat"]][lang]
    eyebrow_txt = (
        f'{item["year"]} 诺贝尔{cat_label} · 诺奖经典拓展（独立于 2017–2026 十年 60 题主图谱）'
        if (zh and is_classic)
        else (
            f'{item["year"]} {cat_label} · Landmark Classics (Beyond the 2017–2026 60-Topic Atlas)'
            if is_classic
            else (
                f'{item["year"]} 诺贝尔{cat_label} · 十年主图谱旗舰深读'
                if zh
                else f'{item["year"]} {cat_label} · 2017–2026 Core Atlas Deep Dive'
            )
        )
    )

    lab_cta_html = ""
    if item.get("lab_deep_link"):
        lab_cta_html = f"""
        <section class="lab-cta-bar">
          <div>
            <span class="eyebrow">{'动手验证原理' if zh else 'Hands-On Interactive Simulation'}</span>
            <div style="font-size:13.5px;color:var(--ink);font-weight:600;margin-top:3px;">{'先看下方分步图解，或直接打开主站对应互动实验仪亲手调参数检验规律' if zh else 'Explore the diagram below, or jump straight into the live interactive lab instrument'}</div>
          </div>
          <a class="btn-primary" href="{esc(item['lab_deep_link'])}">{esc(item["lab_cta_zh"] if zh else item["lab_cta_en"])}</a>
        </section>
        """

    checks_html = []
    for chk in item["checks"]:
        q_txt = chk["q_zh"] if zh else chk["q_en"]
        opts = chk["options_zh"] if zh else chk["options_en"]
        exp = chk["explain_zh"] if zh else chk["explain_en"]
        ans = int(chk["answer"])
        btns = []
        for idx, opt in enumerate(opts):
            letter = chr(65 + idx)
            btns.append(
                f'<button type="button" class="check-btn" data-check-group="{esc(chk["id"])}" '
                f'data-opt-idx="{idx}" data-ans-idx="{ans}">{letter}. {esc(opt)}</button>'
            )
        checks_html.append(
            f'<div class="check-card" id="chk-{esc(chk["id"])}">'
            f'<div class="check-q">{esc(q_txt)}</div>'
            f'<div class="check-opts">{"".join(btns)}</div>'
            f'<div class="check-fb" data-fb-for="{esc(chk["id"])}">{esc(exp)}</div>'
            f"</div>"
        )

    relay_html = "".join(
        f'<div class="relay-node"><div class="relay-year">{esc(r["year"])}</div>'
        f'<div class="relay-text">{esc(r["zh"] if zh else r["en"])}</div></div>'
        for r in item["relay"]
    )

    sources_html = "".join(
        f'<li><a href="{esc(s["url"])}" target="_blank" rel="noopener">{esc(s["label_zh"] if zh else s["label_en"])} ↗</a></li>'
        for s in item["sources"]
    )

    related_btns = []
    for rtid in (item.get("related_topics") or []):
        lbl_zh, lbl_en = RELATED_TOPIC_LABELS.get(rtid, (rtid, rtid))
        related_btns.append(
            f'<a class="btn-ghost" href="../../topic/{esc(rtid)}/">{esc(("关联延伸：" + lbl_zh + " →") if zh else ("Related: " + lbl_en + " →"))}</a>'
        )
    related_row = (
        f'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);">{"".join(related_btns)}</div>'
        if related_btns
        else ""
    )

    mailto_subj = urllib.parse.quote(
        f'【匿名科学追问｜{item["year"]} {cat_label}】' if zh else f'[Anonymous Science Question | {item["year"]} {cat_label}]'
    )
    mailto_body = urllib.parse.quote(
        "我的科学追问：\n\n让我好奇的细节或假设：\n\n（请勿填写姓名、学校、联系方式或任何个人身体/健康信息）"
        if zh
        else "My science question:\n\nWhat detail sparked my curiosity:\n\n(Please do not include your name, school, contact info, or any personal health details.)"
    )
    mailto_href = f"mailto:2684840998@qq.com?subject={mailto_subj}&body={mailto_body}"

    bridge_html = ""
    if story:
        has_wechat = bool(story.get("wechatUrl"))
        disp_title_zh = (
            f'{story["nobelLabelZh"]} · {story["questionZh"]}'
            if story.get("publishStatus") == "draft"
            else re.sub(r"（拟定[^）]*）", "", story["titleZh"])
        )
        metrics = story.get("metrics")
        metrics_line = ""
        if metrics:
            metrics_line = (
                f'<div style="font-size:12px;color:var(--ink-dim);margin-top:6px;">公众实测参考（截至 {esc(metrics["cutoffDate"])}）：{metrics["views"]:,} 阅读 · {metrics["shares"]} 转发 · {metrics["highlights"]} 划线</div>'
                if zh
                else f'<div style="font-size:12px;color:var(--ink-dim);margin-top:6px;">Audited public readership ({esc(metrics["cutoffDate"])}): {metrics["views"]:,} views · {metrics["shares"]} shares · {metrics["highlights"]} highlights</div>'
            )
        wechat_btn = (
            f'<div style="margin-top:10px;"><a class="btn-ghost" href="{esc(story["wechatUrl"])}" target="_blank" rel="noopener">'
            f'{"阅读公众号原文 ↗" if zh else "Read Original Chinese Essay ↗"}</a></div>'
            if has_wechat
            else (
                '<div style="font-size:12px;color:var(--ink-dim);margin-top:8px;">Original Chinese essay published on Stay Curious</div>'
                if not zh
                else f'<div style="font-size:12px;color:var(--ink-dim);margin-top:8px;">对应期号：{esc(story["issueDate"])}（公开发布链接核验后开放直达）</div>'
            )
        )
        bridge_html = f"""
        <section class="bridge-card" aria-label="{'延伸深读' if zh else 'Further Reading'}">
          <div class="paoyaya-wrap">
            <img class="paoyaya-img" src="{badge_data_url}" alt="{'泡泡和芽芽' if zh else 'Paopao and Yaya'}" />
            <span class="paoyaya-credit">IP design by Vivi</span>
          </div>
          <div style="flex:1;min-width:0;">
            <span class="eyebrow">{'延伸深读 · 来自留一点好奇 · 周日科学探索' if zh else 'Further Reading · Stay Curious Sunday Science Dispatch'}</span>
            <div style="font-weight:700;font-size:15px;color:var(--ink);margin-top:4px;line-height:1.45;">{esc(disp_title_zh if zh else story["titleEn"])}</div>
            <p style="font-size:13px;color:var(--ink-soft);margin-top:6px;line-height:1.65;">{esc(story["summaryZh"] if zh else story["summaryEn"])}</p>
            {metrics_line}
            {wechat_btn}
          </div>
        </section>
        """

    other_lang_href = f"../../../en/topic/{tid}/" if zh else f"../../../zh/topic/{tid}/"
    other_lang_label = "English" if zh else "中文"
    home_href = "../../"
    sunday_href = "../../sunday/"

    return f"""<!DOCTYPE html>
<html lang="{'zh-CN' if zh else 'en'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
  <title>{esc(page_title)}</title>
  <style>{standalone_common_css()}</style>
</head>
<body>
  <main class="shell">
    <header class="topbar">
      <a class="brand" href="{home_href}">
        {LOCKED_Q1_SVG}
        <span>{'诺贝尔探索' if zh else 'Nobel Quest'}</span>
      </a>
      <nav class="nav-links" aria-label="{'页面导航' if zh else 'Page navigation'}">
        <a class="pill-link" href="{home_href}">{'← 返回主站' if zh else '← Main Archive'}</a>
        <a class="pill-link" href="{sunday_href}">{'周日科学探索档案' if zh else 'Sunday Dispatches'}</a>
        <a class="pill-link active" href="{other_lang_href}" lang="{'en' if zh else 'zh-CN'}">{other_lang_label}</a>
      </nav>
    </header>

    <section class="hero-card">
      <span class="eyebrow">{esc(eyebrow_txt)}</span>
      <h1>{esc(title)}</h1>
      <p class="laureate-line">{esc(laureates)} · "{esc(item["citation_en"])}"</p>
    </section>

    {lab_cta_html}

    <section class="safety-box" role="note">
      <strong>{'科学科普说明：' if zh else 'Science Education Notice: '}</strong>{esc(item["safety_notice_zh"] if zh else item["safety_notice_en"])}
    </section>

    <section class="diagram-card">
      {diagram_html}
    </section>

    <section class="grid-cards">
      <article class="card">
        <span class="eyebrow">{'直观模型与比喻' if zh else 'Intuitive Mental Model'}</span>
        <h2>{'先建立直觉，再核对边界' if zh else 'Build Intuition First—Then Check the Boundaries'}</h2>
        <p>{esc(item["metaphor_zh"] if zh else item["metaphor_en"])}</p>
      </article>
      <article class="card">
        <span class="eyebrow">{'核心科学谜题' if zh else 'The Scientific Puzzle'}</span>
        <h2>{'为什么这件事当年让人想不通？' if zh else 'Why Was This Question So Puzzling?'}</h2>
        <p>{esc(item["puzzle_zh"] if zh else item["puzzle_en"])}</p>
      </article>
      <article class="card">
        <span class="eyebrow">{'当年最大的难点' if zh else 'Why It Was Hard'}</span>
        <h2>{'真正卡住实验的瓶颈在哪里' if zh else 'The Experimental Bottleneck'}</h2>
        <p>{esc(item["bottleneck_zh"] if zh else item["bottleneck_en"])}</p>
      </article>
      <article class="card">
        <span class="eyebrow">{'诺奖关键突破' if zh else 'The Nobel Breakthrough'}</span>
        <h2>{'科学家如何拿到决定性证据' if zh else 'How Scientists Proved It'}</h2>
        <p>{esc(item["breakthrough_zh"] if zh else item["breakthrough_en"])}</p>
      </article>
      <article class="card accent-card">
        <span class="eyebrow">{'四条必看科学边界（区分比喻、实验证据与常见误区）' if zh else 'Four Mandatory Scientific Boundaries (Metaphor vs. Measured Evidence)'}</span>
        <ol class="boundary-list">
          {"".join(f"<li>{esc(b)}</li>" for b in boundaries)}
        </ol>
      </article>
      <article class="card">
        <span class="eyebrow">{'跨年代科研接力' if zh else 'Scientific Relay Timeline'}</span>
        <div class="relay-grid">{relay_html}</div>
      </article>
      <article class="card">
        <span class="eyebrow">{'3 道科学证据辨析题（点选即时看解析，不收集任何个人数据）' if zh else '3 Science Evidence Checks (Click to Verify — Zero Personal Data Collected)'}</span>
        <div class="check-stack">{"".join(checks_html)}</div>
      </article>
      <article class="card">
        <span class="eyebrow">{'留给独立思考者的开放问题' if zh else 'Open Question for Independent Thinkers'}</span>
        <p style="color:var(--ink);font-weight:500;margin-top:6px;">{esc(item["open_question_zh"] if zh else item["open_question_en"])}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
          <a class="btn-primary" href="../../?view=passport">{'带问题去主站写科学猜想 →' if zh else 'Draft Your Science Inquiry →'}</a>
          <a class="btn-ghost" href="{esc(mailto_href)}">{'匿名投稿「本周探索者一问」↗' if zh else 'Send an Anonymous Science Question ↗'}</a>
        </div>
        <p style="font-size:12px;color:var(--ink-dim);margin-top:8px;line-height:1.55;">{'面向独立思考者：免登录提交纯科学问题，请勿填写姓名、学校或任何个人身体/健康信息；精选匿名问题有机会进入「本周探索者一问」。' if zh else 'For independent thinkers: no login needed—share pure science questions only, without your name, school, or any personal health details.'}</p>
        {related_row}
      </article>
      <article class="card">
        <span class="eyebrow">{'一手原始科学文献' if zh else 'Primary Scientific Sources'}</span>
        <ul class="source-list">{sources_html}</ul>
      </article>
    </section>

    {bridge_html}

    <footer class="footer-note">
      <span>{'诺贝尔探索 · 免费开放科学教育公益项目' if zh else 'Nobel Quest · Free Open Science Education Initiative'}</span>
      <span>{'零广告 · 免登录 · 仅作基础科学科普' if zh else 'No ads · No login · Basic science education only'}</span>
    </footer>
  </main>

  <script>
    (function () {{
      // Strictly READ-ONLY referral query parser (zero browser storage writes)
      try {{
        var p = new URLSearchParams(window.location.search || "");
        window.__NQ_REFERRAL__ = {{
          from: (p.get("from") || "").slice(0, 40),
          issue: (p.get("issue") || "").slice(0, 24)
        }};
      }} catch (e) {{}}

      document.addEventListener("click", function (ev) {{
        var btn = ev.target.closest("[data-check-group]");
        if (!btn) return;
        var grp = btn.getAttribute("data-check-group");
        var picked = Number(btn.getAttribute("data-opt-idx"));
        var ans = Number(btn.getAttribute("data-ans-idx"));
        var groupBtns = document.querySelectorAll('[data-check-group="' + grp + '"]');
        groupBtns.forEach(function (b) {{
          var idx = Number(b.getAttribute("data-opt-idx"));
          b.classList.remove("is-correct", "is-wrong");
          if (idx === ans) b.classList.add("is-correct");
          else if (idx === picked) b.classList.add("is-wrong");
        }});
        var fb = document.querySelector('[data-fb-for="' + grp + '"]');
        if (fb) fb.classList.add("show");
      }});
    }})();
  </script>
</body>
</html>
"""


def render_standalone_sunday_archive(sunday_data: dict, classics: list, badge_data_url: str, lang: str) -> str:
    zh = lang == "zh"
    mat = sunday_data["publication"]["auditedEducationMatrix"]
    page_title = "周日科学探索档案 — 诺贝尔探索" if zh else "Sunday Science Dispatches — Nobel Quest"
    other_lang_href = "../../en/sunday/" if zh else "../../zh/sunday/"
    other_lang_label = "English" if zh else "中文"
    home_href = "../"

    cards = []
    available_topics = {"chemistry-2012", "chemistry-1944", "medicine-2012", "physics-2025", "chemistry-2026", "physics-2026", "medicine-2021", "chemistry-2024"}
    for st in sunday_data["stories"]:
        tid = st["topicId"]
        has_site = tid in available_topics
        has_wechat = bool(st.get("wechatUrl"))
        metrics = st.get("metrics")
        if metrics:
            m_txt = (
                f'{metrics["views"]:,} 阅读 · {metrics["shares"]} 转发 · 截至 {metrics["cutoffDate"]}'
                if zh
                else f'{metrics["views"]:,} views · {metrics["shares"]} shares · as of {metrics["cutoffDate"]}'
            )
        else:
            m_txt = "2027-01-03 即将上线" if zh else "Scheduled for 2027-01-03"

        src_links = "".join(
            f'<a href="{esc(u)}" target="_blank" rel="noopener" style="font-size:11.5px;color:var(--sky);text-decoration:none;">'
            f'{esc(re.sub(r"^https?://(www\\.)?", "", u).split("/")[0])} ↗</a>'
            for u in (st.get("primarySources") or [])
        )

        topic_btn = (
            f'<a class="btn-primary" href="../topic/{esc(tid)}/">{"进入站内原理图 / 实验页 →" if zh else "Open Interactive Lab / Diagram →"}</a>'
            if has_site
            else f'<span class="badge" style="opacity:.82;">{"站内经典页筹备中" if zh else "Classic page planned"}</span>'
        )
        wechat_btn = (
            f'<a class="btn-ghost" href="{esc(st["wechatUrl"])}" target="_blank" rel="noopener">{"阅读公众号原文 ↗" if zh else "Original Chinese Essay ↗"}</a>'
            if has_wechat
            else ""
        )
        en_prov = (
            '<div style="font-size:11.5px;color:var(--ink-dim);">Original Chinese essay published on Stay Curious (WeChat public science column)</div>'
            if not zh
            else ""
        )
        disp_title_zh = (
            f'{st["nobelLabelZh"]} · {st["questionZh"]}'
            if st.get("publishStatus") == "draft"
            else re.sub(r"（拟定[^）]*）", "", st["titleZh"])
        )

        cards.append(f"""
        <article class="dispatch-card">
          <div class="dispatch-meta">
            <span class="badge">{esc(st["nobelLabelZh"] if zh else st["nobelLabelEn"])}</span>
            <span>{esc(st["issueDate"])}</span>
            <span>· {esc(m_txt)}</span>
          </div>
          <h2>{esc(disp_title_zh if zh else st["titleEn"])}</h2>
          <div class="dispatch-q">{'核心追问：' if zh else 'Core question: '}{esc(st["questionZh"] if zh else st["questionEn"])}</div>
          <p class="dispatch-sum">{esc(st["summaryZh"] if zh else st["summaryEn"])}</p>
          <div class="dispatch-act">{'配套学习：' if zh else 'Paired learning: '}{esc(st["activityZh"] if zh else st.get("activityEn", ""))}</div>
          {en_prov}
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;font-size:11.5px;color:var(--ink-dim);">
            <span>{'一手来源：' if zh else 'Primary sources:'}</span>
            {src_links}
          </div>
          <div class="dispatch-actions">
            {topic_btn}
            {wechat_btn}
          </div>
        </article>
        """)

    classics_cards = "".join(
        f"""
        <article class="dispatch-card">
          <div class="dispatch-meta">
            <span class="badge">{item["year"]} · {esc(CAT_LABELS[item["cat"]][lang])}</span>
            <span>{'诺奖经典拓展' if zh else 'Landmark Classic'}</span>
          </div>
          <h2>{esc(item["title_zh"] if zh else item["title_en"])}</h2>
          <p class="dispatch-sum">{esc(item["metaphor_zh"] if zh else item["metaphor_en"])}</p>
          <div class="dispatch-actions">
            <a class="btn-primary" href="../topic/{esc(item['id'])}/">{'进入经典原理图与辨析题 →' if zh else 'Open Diagram & Evidence Checks →'}</a>
          </div>
        </article>
        """
        for item in classics
    )

    upcoming_links = "".join(
        f'<a class="btn-ghost" href="../topic/{tid}/">{esc(lbl_zh if zh else lbl_en)} →</a>'
        for tid, lbl_zh, lbl_en in [
            ("physics-2025", "2025 物理：超导宏观量子隧穿", "2025 Physics: Quantum Tunneling"),
            ("medicine-2021", "2021 医学：辣椒热痛 TRPV1 与触觉", "2021 Medicine: TRPV1 & Touch"),
            ("chemistry-2024", "2024 化学：AlphaFold 与湿实验边界", "2024 Chemistry: AlphaFold & Wet Labs"),
        ]
    )

    return f"""<!DOCTYPE html>
<html lang="{'zh-CN' if zh else 'en'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
  <title>{esc(page_title)}</title>
  <style>{standalone_common_css()}</style>
</head>
<body>
  <main class="shell">
    <header class="topbar">
      <a class="brand" href="{home_href}">
        {LOCKED_Q1_SVG}
        <span>{'诺贝尔探索' if zh else 'Nobel Quest'}</span>
      </a>
      <nav class="nav-links" aria-label="{'页面导航' if zh else 'Page navigation'}">
        <a class="pill-link" href="{home_href}">{'← 返回主站' if zh else '← Main Archive'}</a>
        <a class="pill-link" href="../topic/chemistry-2012/">{'2012 化学奖 GPCR' if zh else '2012 Chemistry: GPCR'}</a>
        <a class="pill-link active" href="{other_lang_href}" lang="{'en' if zh else 'zh-CN'}">{other_lang_label}</a>
      </nav>
    </header>

    <section class="hero-card">
      <span class="eyebrow">{'留一点好奇 × 诺贝尔探索 · 双向科学科普档案' if zh else 'Stay Curious × Nobel Quest · Bilingual Public Science Dispatches'}</span>
      <h1>{'周日科学探索档案' if zh else 'Sunday Science Dispatches'}</h1>
      <p style="font-size:14px;color:var(--ink-soft);margin-top:8px;line-height:1.7;">
        {'每一期从真实生活与公共议题切入一手诺贝尔奖原始文献，再连接到免费开放、零广告、免登录的诺贝尔探索原理图与互动实验页。主图谱仍严格保持 2017–2026 十年 60/60 结构不变。' if zh else 'Each weekly Stay Curious essay translates primary Nobel literature for everyday and independent readers, then pairs directly with open, ad-free, login-free interactive diagrams and labs on Nobel Quest—allowing international reviewers to inspect the full public-reach-to-OER loop without requiring WeChat.'}
      </p>
    </section>

    <section class="audit-banner" aria-label="{'公开传播核验概览' if zh else 'Audited Public Readership Summary'}">
      <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:240px;">
        <div class="paoyaya-wrap">
          <img class="paoyaya-img" src="{badge_data_url}" alt="{'泡泡和芽芽' if zh else 'Paopao and Yaya'}" />
          <span class="paoyaya-credit">IP design by Vivi</span>
        </div>
        <div>
          <div style="font-size:14px;font-weight:700;color:var(--ink);">{'「留一点好奇」26 篇教育科普矩阵实测概览（公众阅读数据，非课堂学业成绩）' if zh else 'Stay Curious Public Science Matrix (Audited Readership · Not Formal Classroom Gains)'}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.55;">{'数据源自 2026 年 12 月 25–31 日微信公众平台后台实测截图核验；仅作公众科学传播反响记录。' if zh else esc(mat["scopeNote"])}</div>
        </div>
      </div>
      <div class="audit-metrics">
        <div class="metric-pill"><strong>{mat["totalArticles"]}</strong><span>{'已核验科普篇数' if zh else 'Audited Essays'}</span></div>
        <div class="metric-pill"><strong>{mat["auditedViewsLowerBound"]:,}+</strong><span>{'实测阅读下界' if zh else 'Audited Views'}</span></div>
        <div class="metric-pill"><strong>{mat["totalShares"]}</strong><span>{f'转发 ({mat["overallShareRatePct"]}%)' if zh else f'Shares ({mat["overallShareRatePct"]}%)'}</span></div>
        <div class="metric-pill"><strong>{mat["totalHighlights"]}</strong><span>{'读者划线' if zh else 'Highlights'}</span></div>
      </div>
    </section>

    <section class="dispatch-grid">
      {"".join(cards)}
    </section>

    <section class="hero-card" style="margin-top:22px;">
      <span class="eyebrow">{'诺奖经典拓展专区（独立于 2017–2026 十年 60 题主图谱）' if zh else 'Landmark Classics Collection (Beyond the 2017–2026 60-Topic Atlas)'}</span>
      <div class="dispatch-grid" style="margin-top:14px;">
        {classics_cards}
      </div>
      <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
        <span class="eyebrow">{'已升级的十年主图谱重点深链页' if zh else 'Upgraded Flagship Core-Atlas Deep Pages'}</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          {upcoming_links}
        </div>
      </div>
    </section>

    <footer class="footer-note">
      <span>{'诺贝尔探索 · 只读数据驱动（sunday_stories.json）' if zh else 'Nobel Quest · Driven by read-only sunday_stories.json'}</span>
      <span>{'更新日期：' + esc(sunday_data["updatedAt"]) if zh else 'Updated: ' + esc(sunday_data["updatedAt"])}</span>
    </footer>
  </main>
</body>
</html>
"""


def build_updated_seo_files(out_dirs: list):
    """Preserve all 151 baseline sitemap.xml URLs verbatim and cleanly append 8 new bilingual URLs + llms.txt section."""
    sm_base = SEO_BASELINE_DIR / "sitemap.xml"
    llms_base = SEO_BASELINE_DIR / "llms.txt"
    if not (sm_base.exists() and llms_base.exists()):
        return False

    sm = sm_base.read_text(encoding="utf-8")
    new_pairs = [
        ("sunday/", "sunday/"),
        ("topic/chemistry-2012/", "topic/chemistry-2012/"),
        ("topic/chemistry-1944/", "topic/chemistry-1944/"),
        ("topic/medicine-2012/", "topic/medicine-2012/"),
    ]
    add_blocks = []
    for rel_zh, rel_en in new_pairs:
        u_zh = f"https://insight.bliss.hk/learn/zh/{rel_zh}"
        u_en = f"https://insight.bliss.hk/learn/en/{rel_en}"
        for loc in (u_en, u_zh):
            if f"<loc>{loc}</loc>" in sm:
                continue
            add_blocks.append(
                "  <url>\n"
                f"    <loc>{loc}</loc>\n"
                f'    <xhtml:link rel="alternate" hreflang="zh-Hans" href="{u_zh}" />\n'
                f'    <xhtml:link rel="alternate" hreflang="en" href="{u_en}" />\n'
                f'    <xhtml:link rel="alternate" hreflang="x-default" href="{u_zh}" />\n'
                "  </url>\n"
            )
    assert "</urlset>" in sm, "Invalid baseline sitemap.xml!"
    sm_updated = sm.replace("</urlset>", "".join(add_blocks) + "</urlset>", 1)
    assert sm_updated.count("<url>") == 159, f"Expected 159 sitemap URLs, got {sm_updated.count('<url>')}"

    llms = llms_base.read_text(encoding="utf-8").rstrip()
    extra_llms = """
## Landmark Classics & Sunday Science Dispatches (Beyond the 2017–2026 60-Topic Atlas)

- [Sunday Science Dispatches · 中文](https://insight.bliss.hk/learn/zh/sunday/)
- [Sunday Science Dispatches · English (International Reviewer View)](https://insight.bliss.hk/learn/en/sunday/)
- [2012 Chemistry · GPCR Cell Signals · 中文](https://insight.bliss.hk/learn/zh/topic/chemistry-2012/)
- [2012 Chemistry · How Do Cells Hear Hormone Signals? · English](https://insight.bliss.hk/learn/en/topic/chemistry-2012/)
- [1944 Chemistry · Nuclear Fission & Lise Meitner · 中文](https://insight.bliss.hk/learn/zh/topic/chemistry-1944/)
- [1944 Chemistry · Nuclear Fission Collaboration · English](https://insight.bliss.hk/learn/en/topic/chemistry-1944/)
- [2012 Medicine · Cellular Reprogramming (iPSC) · 中文](https://insight.bliss.hk/learn/zh/topic/medicine-2012/)
- [2012 Medicine · Can a Mature Cell Rewind Its Clock? · English](https://insight.bliss.hk/learn/en/topic/medicine-2012/)
"""
    llms_updated = llms + "\n" + extra_llms.lstrip()

    for d in out_dirs:
        (d / "sitemap.xml").write_text(sm_updated, encoding="utf-8")
        (d / "llms.txt").write_text(llms_updated, encoding="utf-8")
    return True


def assert_standalone_en_zero_cjk(html_text: str, label: str):
    """Strip the single intentional '中文' language toggle link, then verify 0 CJK chars remain."""
    cleaned = re.sub(r'<a[^>]+lang="zh-CN"[^>]*>中文</a>', "", html_text)
    m = CJK_RE.search(cleaned)
    assert not m, f"CJK character leaked into standalone EN page {label}: {cleaned[max(0, m.start()-30):m.end()+30]}"


def build():
    tpl = SRC_TPL.read_text(encoding="utf-8")
    tokens_css = CSS_TOKENS.read_text(encoding="utf-8")
    layout_css = CSS_LAYOUT.read_text(encoding="utf-8")
    visual_js = JS_VISUAL.read_text(encoding="utf-8")
    diagrams_js = JS_DIAGRAMS.read_text(encoding="utf-8")
    labs_js = JS_LABS.read_text(encoding="utf-8")
    postcard_js = JS_POSTCARD.read_text(encoding="utf-8")
    qr_pilot_js = JS_QR_PILOT.read_text(encoding="utf-8")
    app_js = JS_APP.read_text(encoding="utf-8")
    engine_js = re.sub(r"(?m)^export\s+", "", AGENT_ENGINE.read_text(encoding="utf-8"))

    # Hard quality, pilot, plain-language & brand locks
    assert "fonts.googleapis.com" not in tpl, "China-blocking Google Fonts reference detected in template!"
    assert "M 157.91 185.76" in visual_js, "Locked Q1-1 master SVG geometry missing from visual_engine.js!"
    assert "M 157.91 185.76" in postcard_js, "Locked Q1-1 master SVG geometry missing from postcard_and_submit.js!"
    assert "M 157.91 185.76" in qr_pilot_js, "Locked Q1-1 master SVG geometry missing from qr_and_pilot.js!"
    assert "2684840998@qq.com" in tpl, "Dedicated pilot clinicEmail missing from index_template.html!"
    assert "function generateQrSvg" in qr_pilot_js, "Pure-JS QR SVG generator missing!"
    assert BADGE_PNG.exists(), f"Official Paopao & Yaya badge missing at {BADGE_PNG}!"
    badge_data_url = "data:image/png;base64," + base64.b64encode(BADGE_PNG.read_bytes()).decode("ascii")

    # Plain-language & No-Internal-Jargon Guards on UI modules (excluding code comments)
    def strip_comments(src: str) -> str:
        return "\n".join(ln for ln in src.splitlines() if not ln.strip().startswith(("//", "<!--", "*")))

    ui_bundle_text = "\n".join(strip_comments(x) for x in [tpl, app_js, postcard_js, qr_pilot_js, diagrams_js])
    banned_ui_terms = [
        "少年", "拉绿滑块", "零空卡", "零外部字体", "本地浏览器计算", "防失效", "双通道",
        "示范种子", "Demo Seed", "Sample Reply", "非真实教授", "批量汇总", "脱敏", "去重",
        "零 AI 编造", "反 AI 敷衍", "零注册", "零广告", "零隐私", "前后端双重", "游戏化审美",
        "第一手出处核验总账", "无排名成长量规", "前人卡点", "呼出", "回流", "亲子共读",
        "interdisciplinary", "safeguarding", "asynchronous", "pedagogy", "surveillance",
        "unmoderated", "impunity", "Youth Science", "Youth Research", "Youth Inquiry",
        "Young Nobel Explorer"
    ]
    for term in banned_ui_terms:
        assert term not in ui_bundle_text, f"Plain-language guard failed — banned UI term '{term}' found in src/!"

    # Load and purity-verify all 10 datasets
    atlas, atlas_json = load_json_minified("atlas_60.json")
    kb, kb_json = load_json_minified("knowledge_base.json")
    nobel_2026, nobel_2026_json = load_json_minified("nobel_2026.json")
    nobel_2025, nobel_2025_json = load_json_minified("nobel_2025.json")
    deep_48, deep_48_json = load_json_minified("deep_reads_48.json")
    sparks_timeless, sparks_timeless_json = load_json_minified("sparks_timeless.json")
    sparks_teachers, sparks_teachers_json = load_json_minified("sparks_and_teachers.json")
    landmark_classics, landmark_classics_json = load_json_minified("landmark_classics.json")
    sunday_stories, sunday_stories_json = load_json_minified("sunday_stories.json")
    flagship_topics, flagship_topics_json = load_json_minified("standalone_flagship_topics.json")

    for name, dataset, raw_json in [
        ("atlas_60", atlas, atlas_json),
        ("knowledge_base", kb, kb_json),
        ("nobel_2026", nobel_2026, nobel_2026_json),
        ("nobel_2025", nobel_2025, nobel_2025_json),
        ("deep_reads_48", deep_48, deep_48_json),
        ("sparks_timeless", sparks_timeless, sparks_timeless_json),
        ("sparks_and_teachers", sparks_teachers, sparks_teachers_json),
        ("landmark_classics", landmark_classics, landmark_classics_json),
        ("sunday_stories", sunday_stories, sunday_stories_json),
        ("standalone_flagship_topics", flagship_topics, flagship_topics_json),
    ]:
        verify_en_purity(dataset, name)
        assert "**" not in raw_json, f"Raw markdown '**' found in {name}!"

    assert len(atlas) == 60, f"Expected 60 atlas entries (unchanged 2017–2026 core), got {len(atlas)}"
    assert len(kb) == 105, f"Expected 105 KB terms, got {len(kb)}"
    assert len(nobel_2026) == 6
    assert len(nobel_2025) == 6
    assert len(deep_48) == 48
    assert len(sparks_timeless) == 18
    assert len(landmark_classics) == 3, f"Expected 3 Landmark Classics, got {len(landmark_classics)}"
    assert len(flagship_topics) == 3, f"Expected 3 Flagship Topics, got {len(flagship_topics)}"
    assert len(sparks_teachers["teacher_pack"]["lessons"]) == 5
    assert all(x["depth"] in ("lab", "deep") for x in atlas)

    # Verify all 60 core + 3 Landmark Classics have SVG diagrams in diagrams_svg.js
    for item in atlas:
        key = item["cat"] if item["year"] == 2026 else item["id"]
        assert f'"{key}"' in diagrams_js or f" {key}:" in diagrams_js, f"Missing SVG diagram for {key}"
    for lc in landmark_classics:
        assert f'"{lc["id"]}"' in diagrams_js, f"Missing SVG diagram for Landmark Classic {lc['id']}!"

    build_worker_bundle(kb_json, atlas_json, engine_js)

    # Single-source extraction of exact ZH & EN SVGs for all 6 standalone deep pages
    all_standalone_items = landmark_classics + flagship_topics
    standalone_ids = [x["id"] for x in all_standalone_items]
    svg_map = extract_single_source_diagrams(diagrams_js, standalone_ids)

    def render_page(lang: str, fav_prefix: str = "", include_fav: bool = True, offline_href: str = "nobel-quest-classroom-offline.html") -> str:
        fav_tags = ""
        if include_fav:
            fav_tags = (
                f'<link rel="icon" type="image/svg+xml" href="{fav_prefix}favicon.svg" />\n'
                f'<link rel="icon" href="{fav_prefix}favicon.ico" sizes="any" />\n'
                f'<link rel="apple-touch-icon" href="{fav_prefix}apple-touch-icon.png" />'
            )
        replacements = {
            "__HTML_LANG__": "zh-CN" if lang == "zh" else "en",
            "__PAGE_TITLE__": (
                "诺贝尔探索 — 科学迷雾档案馆"
                if lang == "zh"
                else "Nobel Quest — Open Science Mystery Archive"
            ),
            "__DEFAULT_LANG__": lang,
            "__SITE_ROOT_PREFIX__": fav_prefix,
            "__FAVICON_TAGS__": fav_tags,
            "__OFFLINE_HREF__": offline_href,
            "__TOKENS_CSS__": tokens_css,
            "__LAYOUT_CSS__": layout_css,
            "__ATLAS_60_JSON__": atlas_json,
            "__KB_96_JSON__": kb_json,
            "__NOBEL_2026_JSON__": nobel_2026_json,
            "__NOBEL_2025_JSON__": nobel_2025_json,
            "__DEEP_READS_48_JSON__": deep_48_json,
            "__SPARKS_TIMELESS_JSON__": sparks_timeless_json,
            "__SPARKS_TEACHERS_JSON__": sparks_teachers_json,
            "__LANDMARK_CLASSICS_JSON__": landmark_classics_json,
            "__SUNDAY_STORIES_JSON__": sunday_stories_json,
            "__PAOYAYA_BADGE_DATA_URL__": badge_data_url,
            "__KB_ENGINE_JS__": engine_js,
            "__VISUAL_ENGINE_JS__": visual_js,
            "__DIAGRAMS_SVG_JS__": diagrams_js,
            "__CANVAS_LABS_JS__": labs_js,
            "__POSTCARD_SUBMIT_JS__": postcard_js,
            "__QR_AND_PILOT_JS__": qr_pilot_js,
            "__APP_CORE_JS__": app_js,
        }
        html = tpl
        for ph, val in replacements.items():
            assert ph in html, f"Missing expected placeholder in template: {ph}"
            html = html.replace(ph, val, 1)
        leftover = re.findall(r"__[A-Z0-9_]+__", html)
        assert not leftover, f"Unreplaced placeholders remain: {leftover}"
        return html

    (DIST / "zh" / "sunday").mkdir(parents=True, exist_ok=True)
    (DIST / "en" / "sunday").mkdir(parents=True, exist_ok=True)
    (DIST / "data").mkdir(parents=True, exist_ok=True)

    root_html = render_page("zh", fav_prefix="", include_fav=True, offline_href="nobel-quest-classroom-offline.html")
    zh_html = render_page("zh", fav_prefix="../", include_fav=True, offline_href="../nobel-quest-classroom-offline.html")
    en_html = render_page("en", fav_prefix="../", include_fav=True, offline_href="../nobel-quest-classroom-offline.html")
    offline_html = render_page("zh", fav_prefix="", include_fav=False, offline_href="#explore")

    (DIST / "index.html").write_text(root_html, encoding="utf-8")
    (DIST / "zh" / "index.html").write_text(zh_html, encoding="utf-8")
    (DIST / "en" / "index.html").write_text(en_html, encoding="utf-8")
    (DIST / "nobel-quest-classroom-offline.html").write_text(offline_html, encoding="utf-8")
    (DIST / ".nojekyll").write_text("", encoding="utf-8")
    (DIST / "data" / "sunday_stories.json").write_text(
        (DATA_DIR / "sunday_stories.json").read_text(encoding="utf-8"), encoding="utf-8"
    )

    # Render all 12 standalone topic pages (6 topics x ZH/EN) + 2 Sunday archive pages
    standalone_rel_paths = []
    for item in all_standalone_items:
        tid = item["id"]
        for lg in ("zh", "en"):
            page_html = render_standalone_topic_page(item, svg_map[tid][lg], sunday_stories, badge_data_url, lg)
            assert "localStorage" not in page_html, f"Standalone page {lg}/topic/{tid} MUST NOT access localStorage!"
            assert "fonts.googleapis.com" not in page_html, f"Standalone page {lg}/topic/{tid} contains Google Fonts!"
            if lg == "en":
                assert_standalone_en_zero_cjk(page_html, f"en/topic/{tid}")
            out_p = DIST / lg / "topic" / tid / "index.html"
            out_p.parent.mkdir(parents=True, exist_ok=True)
            out_p.write_text(page_html, encoding="utf-8")
            standalone_rel_paths.append(f"{lg}/topic/{tid}/index.html")

    for lg in ("zh", "en"):
        sun_html = render_standalone_sunday_archive(sunday_stories, landmark_classics, badge_data_url, lg)
        assert "localStorage" not in sun_html, f"Standalone page {lg}/sunday MUST NOT access localStorage!"
        assert "fonts.googleapis.com" not in sun_html, f"Standalone page {lg}/sunday contains Google Fonts!"
        if lg == "en":
            assert_standalone_en_zero_cjk(sun_html, "en/sunday")
        out_p = DIST / lg / "sunday" / "index.html"
        out_p.write_text(sun_html, encoding="utf-8")
        standalone_rel_paths.append(f"{lg}/sunday/index.html")

    seo_ok = build_updated_seo_files([DIST])

    proposals_src = ROOT / "proposals"
    if proposals_src.exists():
        shutil.copytree(proposals_src, DIST / "proposals", dirs_exist_ok=True)

    # Emit clean unpacked release directories compliant with Codex check_build.py & nq.py
    rel_base = ROOT / "release"
    rel_add = rel_base / "learn-add-20270103"
    rel_full = rel_base / "learn-full-v72"
    old_full = rel_base / "learn-full-v71"
    if old_full.exists():
        shutil.rmtree(old_full)
    for d in (rel_add, rel_full):
        if d.exists():
            shutil.rmtree(d)
        d.mkdir(parents=True, exist_ok=True)

    add_files = [
        "zh/topic/chemistry-2012/index.html",
        "en/topic/chemistry-2012/index.html",
        "zh/topic/chemistry-1944/index.html",
        "en/topic/chemistry-1944/index.html",
        "zh/topic/medicine-2012/index.html",
        "en/topic/medicine-2012/index.html",
        "zh/sunday/index.html",
        "en/sunday/index.html",
        "data/sunday_stories.json",
    ]
    for rel in add_files:
        dst = rel_add / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(DIST / rel, dst)

    full_files = [
        "index.html",
        "zh/index.html",
        "en/index.html",
        "nobel-quest-classroom-offline.html",
        "favicon.svg",
        "favicon.ico",
        "apple-touch-icon.png",
        "data/sunday_stories.json",
    ] + standalone_rel_paths
    if seo_ok:
        full_files += ["sitemap.xml", "llms.txt"]

    for rel in full_files:
        dst = rel_full / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(DIST / rel, dst)

    outputs = [
        DIST / "index.html",
        DIST / "zh" / "index.html",
        DIST / "en" / "index.html",
        DIST / "nobel-quest-classroom-offline.html",
        DIST / "data" / "sunday_stories.json",
        WORKER_BUNDLE,
    ] + [DIST / p for p in standalone_rel_paths]

    if ART.exists():
        art_path = ART / "nobel_quest_v2_platform.html"
        art_path.write_text(offline_html, encoding="utf-8")
        outputs.append(art_path)

        scratch_dir = ART / "scratch"
        scratch_dir.mkdir(parents=True, exist_ok=True)
        dropin_tar = scratch_dir / "insight_learn_20270103_mvp_dropin.tar.gz"
        with tarfile.open(dropin_tar, "w:gz") as tf:
            for rel in add_files:
                tf.add(rel_add / rel, arcname=rel)
        outputs.append(dropin_tar)

        for zip_name, folder_name, src_dir, file_list in [
            ("nobel_quest_learn_add_20270103.zip", "learn-add-20270103", rel_add, add_files),
            ("nobel_quest_learn_full_v72.zip", "learn-full-v72", rel_full, full_files),
        ]:
            zpath = ART / zip_name
            with zipfile.ZipFile(zpath, "w", compression=zipfile.ZIP_DEFLATED) as zf:
                for rel in file_list:
                    zf.write(src_dir / rel, arcname=f"{folder_name}/{rel}")
            outputs.append(zpath)

    scripts = re.findall(r"<script>([\s\S]*?)</script>", root_html)
    assert len(scripts) == 1, f"Expected 1 inline <script> block, found {len(scripts)}"
    with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tf:
        tf.write(scripts[0])
        tmp_js = Path(tf.name)
    try:
        res = subprocess.run(["node", "--check", str(tmp_js)], capture_output=True, text=True)
        assert res.returncode == 0, f"Compiled browser JS syntax error: {res.stderr}"
    finally:
        tmp_js.unlink(missing_ok=True)

    print(
        f"Built Nobel Quest v7.2 cleanly "
        f"(3 Landmark Classics + 3 Upgraded Flagship Deep Pages + Sunday Dispatches + 159-URL sitemap + 105 KB · "
        f"60/60 core atlas unchanged, 63 SVGs, 14 standalone pages, release/learn-full-v72={len(full_files)} files):"
    )
    for p in outputs:
        print(f" - {p} ({p.stat().st_size:,}B)")


if __name__ == "__main__":
    build()
