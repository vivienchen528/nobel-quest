# 诺贝尔探索 · NOBEL QUEST

独立非营利双语（纯中文 / Pure English）青少年科学探究平台。

## 在线访问入口

- **线上稳定主站（v2.3 · 默认中文）**：https://vivienchen528.github.io/nobel-quest/
- **中文独立入口**：https://vivienchen528.github.io/nobel-quest/zh/
- **英文独立入口（国际学者 / 青少年）**：https://vivienchen528.github.io/nobel-quest/en/
- **下一阶段视觉提案预览（独立沙盒，不影响线上主站）**：https://vivienchen528.github.io/nobel-quest/proposals/five-poles/
  - 包含「5 大正交青少年审美象限（晴日极简 / 山林青绿 / 暗夜书斋 / 深空光室 / 先锋画报）+ 独立四季微天气层（静谧 / 冬雪 / 微雨 / 流云）+ 6 套破案解锁限定皮肤库」。

---

## 已锁定产品与视觉基准（接手开发请保持）

- **品牌名**：诺贝尔探索 · NOBEL QUEST
- **定稿母标**：`Q1-1` 纯解析几何矢量 SVG（位于 `assets/brand/nobel_quest_q1_*.svg`，同步生成 `favicon.svg`、`favicon.ico`、`apple-touch-icon.png`，随主题自动适配配色）
- **纯单语 12+ 易读表达**：中文站与英文站各自独立重写为 12–18 岁地道自然表达（含 6 台 Canvas 实验仪内部刻度），不做生硬逐字翻译。
- **硬防剧透原则**：未破译关卡严禁提前泄露诺奖得主与最终结论；`agent/kb_engine.js` 内置防剧透防火墙与提示词注入拦截。
- **48 词双语知识库 + 离线/云端双模小助教**：前端与 Cloudflare Worker 共用同一套 `agent/kb_engine.js` 混合 BM25 检索，覆盖 6 大学科 48 个精选词条与十年 60 道真问题；无 API 密钥时零成本离线精准检索，配置 `GEMINI_API_KEY` 后无缝升级受控 RAG。
- **民主自由导航结构**：首页主导航只保留「迷雾档案 · 探索护照 · 学者与共建」；「自由共学圆桌（6 位暗号 `LAB-XXXX`，零点名、零排名、自愿加入）」低调置于页脚与共建页。

---

## 快速上手：本地开发、测试与自动部署

需要环境：**Python 3.12+**、**Node.js 22+**（零外部 npm/pip 依赖）。

```bash
# 1. 克隆仓库
git clone https://github.com/vivienchen528/nobel-quest.git
cd nobel-quest

# 2. 单源编译静态网站（自动内嵌 60 题十年库 + 48 词知识库 + Agent 引擎 + 同步 proposals/）
python3 build.py

# 3. 运行知识库检索、防剧透与 Worker HTTP 自动化测试
node agent/test_agent.mjs
node agent/test_worker_http.mjs

# 4. 本地预览编译产物
python3 -m http.server 8080 -d dist
# 浏览器打开 http://localhost:8080
# 独立视觉提案预览：http://localhost:8080/proposals/five-poles/
```

### 线上自动发布（GitHub Actions）

- **静态主站与提案预览**：向 `main` 分支 `git push` 后，`.github/workflows/deploy-pages.yml` 会自动执行 `python3 build.py` 与全部测试套件，并在约 20 秒内发布到 GitHub Pages。
- **独立知识库 API Worker（可选）**：在仓库 `Settings → Secrets and variables → Actions` 配置 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`，随后在 Actions 手动触发 `Deploy KB Agent to Cloudflare Workers`（或本地运行 `node agent/deploy_worker.mjs`）即可上线；未部署云端 Worker 时前端自动使用内嵌离线引擎。

---

## 仓库目录结构

- `src/platform_template.html`：线上 v2.3 网站单源主模板（HTML + CSS + 6 台 Canvas 实验仪 + 换肤与四季对话框）
- `build.py`：单源构建管线，输出 `dist/{index,zh/index,en/index}.html`、`dist/proposals/` 与 `agent/worker_bundle.mjs`
- `proposals/five-poles/index.html`：v2.5「五大正交审美象限 + 四季天气 + 破案解锁皮肤库」独立视觉提案沙盒
- `data/`：核验自 `nobelprize.org` 的 `nobel_2026.json`、`atlas_60.json`（十年 60 题）、`knowledge_base.json`（48 词双语知识库）与 `sparks_and_teachers.json`
- `agent/`：`kb_engine.js`（通用 BM25 + 防剧透引擎）、`worker.js`、`worker_bundle.mjs`、`wrangler.toml`、`deploy_worker.mjs` 与测试脚本
- `assets/brand/`：定稿 `Q1-1` 全套纯矢量 SVG 与网站图标包
- `docs/`：
  - [上线与实施手册](docs/LAUNCH_IMPLEMENTATION_ROADMAP.md)
  - [2026 合规核验台账](docs/2026_FACT_CHECK_AND_COMPLIANCE_LEDGER.md)
  - [Track B 冷启动与教授邀请包](docs/TRACK_B_COLD_START_AND_SCHOLAR_KIT.md)
  - [Track C UNESCO IDSSD 提案包](docs/TRACK_C_UNESCO_IDSSD_AND_GOVERNANCE_DOSSIER.md)
