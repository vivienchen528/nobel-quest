# 诺贝尔探索 · NOBEL QUEST（v2.3）

独立非营利双语（纯中文 / Pure English）青少年科学探究平台。

## 已锁定视觉与产品基准
- **品牌名**：诺贝尔探索 · NOBEL QUEST
- **定稿母标**：`Q1-1` 纯解析几何矢量 SVG（位于 `assets/brand/nobel_quest_q1_*.svg`，同步生成 `favicon.svg`、`favicon.ico`、`apple-touch-icon.png`，并随皮肤自动适配配色）
- **呼吸动态视觉、真实材质皮肤与四季实景对话框（v2.3 升级）**：
  - **全页呼吸动态光晕 + 5 套差异化材质皮肤**（顶部首屏常驻一键切换）：
    - **深海天文台**：深空星云慢呼吸光晕 + 旋转星盘暗纹 + 微闪星光；
    - **典藏博物纸**：做旧棉浆纸纤维纹理（SVG 噪声纸纹 + 泛黄边缘暗角 + 博物窗光 + 罗盘铜版水印），绝非平涂米色；
    - **极地全息仪**：动态呼吸极光幕布 + 全息坐标网格；
    - **暗夜书房**：右上方暖色钨丝台灯光晕斜射照下 + 卡片受光边高光 + 灯光锥内慢漂暖金微尘；
    - **诺奖星冕金**：通关 6/6 解锁的隐藏皮肤（未解锁前支持 5 秒试看）。
  - **四季实景对话框**：对话框内部内置实时粒子画布与底部微景观剪影——冬（六角冰晶落雪 + 积雪坡）、春（飘落花瓣 + 新芽坡）、夏（呼吸闪烁萤火虫 + 夏夜水纹）、秋（翻飞银杏叶 + 秋山坡）。
- **纯单语 12+ 易读表达**：中文版 100% 独立地道中文（含 6 台 Canvas 实验仪内部刻度）；英文版 100% 母语初高中生易读重写，拒绝翻译腔与学术黑话。
- **48 词精选双语科学知识库 + 防剧透苏格拉底小助教（v2.3 完整架构）**：
  - 前端与可部署 Cloudflare Worker 共用同一套 `agent/kb_engine.js` 混合 BM25 检索与防剧透防火墙，覆盖 6 大学科 48 个核心词条（含 12+ 白话解释、生活比喻、延伸词条跳转、来源词条标注）与十年 60 道真问题；
  - 硬锁定 2026 未破译关卡得主与答案防剧透，拦截对抗式提示词注入；无密钥时零成本离线精准检索，配置 `GEMINI_API_KEY` 后无缝升级受控 RAG。
- **民主自由架构**：首页主导航只保留「迷雾档案 · 探索护照 · 学者与共建」；「自由共学圆桌（6 位暗号 `LAB-XXXX`，零点名、零排名、自愿加入）」低调置于页脚与共建页。

## 构建、测试与部署
```bash
# 1. 运行知识库检索与防剧透 Agent 自动化测试（7 组用例）
node /home/antigravity/nobel-quest/agent/test_agent.mjs

# 2. 单源编译静态网站（自动内嵌 60 题十年库 + 48 词知识库 + Agent 引擎）
python3 /home/antigravity/nobel-quest/build.py
```
- `src/platform_template.html` & `build.py`：单源构建管线
- `dist/index.html`、`dist/zh/index.html`、`dist/en/index.html`：可直接部署至 Cloudflare Pages / Vercel / GitHub Pages 的静态产物
- `agent/`：`kb_engine.js`（通用 BM25 + 防剧透引擎）、`worker.js`（可部署 Cloudflare Worker，提供 `/api/glossary` 与 `/api/guide`）、`wrangler.toml`、`test_agent.mjs`
- `assets/brand/`：定稿 `Q1-1` 全套纯矢量 SVG 与网站图标包
- `data/`：核验自 `nobelprize.org` 的 `nobel_2026.json`、`atlas_60.json` 与 `knowledge_base.json`（48 词双语知识库）
- `docs/`：[上线与实施手册](docs/LAUNCH_IMPLEMENTATION_ROADMAP.md) · [2026 合规核验台账](docs/2026_FACT_CHECK_AND_COMPLIANCE_LEDGER.md) · [Track B 冷启动与教授邀请包](docs/TRACK_B_COLD_START_AND_SCHOLAR_KIT.md) · [Track C UNESCO IDSSD 提案包](docs/TRACK_C_UNESCO_IDSSD_AND_GOVERNANCE_DOSSIER.md)
