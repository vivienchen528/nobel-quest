# 诺贝尔探索 · NOBEL QUEST (v3.0)

独立非营利双语（纯中文 / Pure English）青少年科学迷雾档案馆与开放探究平台。

## 在线访问入口

- **线上主站（v3.0 · 默认中文）**：https://vivienchen528.github.io/nobel-quest/
- **中文独立入口**：https://vivienchen528.github.io/nobel-quest/zh/
- **英文独立入口（国际学者 / UNESCO / 海外青少年）**：https://vivienchen528.github.io/nobel-quest/en/
- **历史版本归档**：`v2.3-stable` Git Tag 永久保留 v2.3 线上稳定版本；独立设计提案留档见 `/proposals/five-poles/`。

---

## v3.0 核心架构与已锁定产品基准（接手开发请保持）

- **品牌名**：诺贝尔探索 · NOBEL QUEST
- **定稿母标（严格锁定）**：`Q1-1` 纯解析几何矢量 SVG（位于 `assets/brand/nobel_quest_q1_*.svg`，前端以常量 `LOCKED_Q1_SVG` 精确固化，构建脚本强制校验路径完整性）。
- **5 大正交视觉世界 × 独立四季微天气层 × 6 套破案限定皮肤**：
  - 5 大核心风格（`晴日极简` Airy Daylight / `山林青绿` Botanical Mist / `暗夜书斋` Nocturne Study / `深空光室` Cosmic Horizon / `先锋画报` Studio Riso 豆油墨印刷）各自拥有独立的首页空间构图、独立字体家族、光影边框与世界自适应 Canvas 实验台，一键无刷新切换。
  - 独立四季微天气层（`静谧 / 冬雪 / 微雨 / 流云`）含柔化景深冰晶雪花与微细水珠涟漪。
  - 6 套 2026 诺奖现场限定皮肤（破译对应实验关永久解锁，未解锁支持 6 秒实时试穿）。
- **完整 P0 / P1 双语内容纵深（100% 纯单语 12+ 表达）**：
  - **6 台 2026 迷雾互动实验台 + 破案后完整官方档案**（4 步慢读、4 棒科学接力、诚实科学边界、开放追问与 `NobelPrize.org` 一手链接）。
  - **30 秒直觉热身挑战**（6 道 2017–2024 零剧透经典热身 + 6 道破案后解锁的 2026 彩蛋卡）。
  - **十年 60 题猜想图谱（2017–2026）+ 12 篇旗舰深读弹窗档案**（覆盖六大学科各 2 篇）。
  - **匿名探索护照与一页纸少年研究提案工坊**：零注册零隐私采集、`NQ2-` 跨设备同步码、反 AI 敷衍好问题实时教练、Markdown (.md) 导出与匿名提问明信片。
  - **学者与 UNESCO 透明度中心**：2026 一手事实核验总账、儿童保护与零 PII 承诺、CC BY-NC-SA 4.0 开放许可、15 分钟异步学者问题诊所示范。
  - **自由共学与 4×45 分钟教师共建包**（低调置于页脚与学者页，保持主导航严格民主 3 栏）：匿名共学桌（零姓名、零排名）、4 节完整探究课教案、12 张双向翻转讨论卡、4 维无排名量规与一键打印讲义。
  - **60 词双语核验科学词典 + 防剧透苏格拉底伴学助手**：与 Cloudflare Worker 共享 `agent/kb_engine.js`。

---

## 快速上手：本地开发、测试与自动部署

需要环境：**Python 3.12+**、**Node.js 22+**（零外部 npm/pip 依赖）。

```bash
# 1. 克隆仓库
git clone https://github.com/vivienchen528/nobel-quest.git
cd nobel-quest

# 2. 模块化单源编译（自动校验 EN 纯净度、Q1-1 母标、JS 语法并生成 Worker 包）
python3 build.py

# 3. 运行 60 词知识库检索、防剧透与 Worker HTTP 自动化测试
node agent/test_agent.mjs
node agent/test_worker_http.mjs

# 4. 本地预览编译产物
python3 -m http.server 8080 -d dist
# 浏览器打开 http://localhost:8080/zh/ 或 http://localhost:8080/en/
```

### 线上自动发布（GitHub Actions）

- **静态主站**：向 `main` 分支 `git push` 后，`.github/workflows/deploy-pages.yml` 自动运行 `python3 build.py` 与全部测试套件并发布到 GitHub Pages。
- **独立知识库 API Worker（可选）**：在仓库 `Settings → Secrets and variables → Actions` 配置 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`，随后触发 `Deploy KB Agent to Cloudflare Workers` 即可；未部署云端 Worker 时前端自动使用内嵌离线引擎。

---

## 模块化目录结构

- `src/index_template.html`：v3.0 语义化 HTML 骨架
- `src/styles/tokens_and_worlds.css`：5 大核心世界 + 6 套限定皮肤设计变量与 5 组独立字体家族
- `src/styles/layout_and_views.css`：5 种独立首页空间架构、实验台、图谱、提案工坊、学者/教师页及移动端响应式样式
- `src/js/visual_engine.js`：锁定 `Q1-1` 母标 SVG、6 幅精密线稿、11 世界动态光影 Canvas 与软雪/微雨天气引擎
- `src/js/canvas_labs.js`：6 台随世界配色自适应的双语互动实验仪
- `src/js/app_core.js`：全部页面渲染、状态持久化、同步码、提案教练、深读弹窗与知识库交互逻辑
- `build.py`：零依赖单源构建与自动化质量校验管线
- `data/`：核验自 `nobelprize.org` 的 6 份结构化双语数据集（`nobel_2026.json`、`atlas_60.json`、`deep_reads_12.json`、`knowledge_base.json`、`sparks_timeless.json`、`sparks_and_teachers.json`）
- `agent/`：`kb_engine.js`、`worker.js`、`worker_bundle.mjs`、`wrangler.toml`、`deploy_worker.mjs` 与测试脚本
- `assets/brand/`：定稿 `Q1-1` 全套纯矢量 SVG 与网站图标包
- `docs/`：上线手册、2026 事实核验台账、学者邀请包与 UNESCO IDSSD 提案包
