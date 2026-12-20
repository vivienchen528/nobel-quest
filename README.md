# 诺贝尔探索 · NOBEL QUEST (v4.0 Dual-Year Interactive Edition)

独立非营利双语（纯中文 / Pure English）青少年科学迷雾档案馆与动手科学仪器探究平台。

## 在线访问入口

- **线上主站（v4.0 · 默认「深空光室」旗舰首屏）**：https://vivienchen528.github.io/nobel-quest/
- **中文独立入口（中国大陆微信内秒开 · 零外部字体阻塞）**：https://vivienchen528.github.io/nobel-quest/zh/
- **英文独立入口（面向 QS 前 100 教授 / UNESCO 国际伙伴）**：https://vivienchen528.github.io/nobel-quest/en/
- **历史版本归档**：`v2.3-stable` Git Tag 永久保留 v2.3 稳定版本。

---

## v4.0 核心升级与锁定基准（接手开发请保持）

- **品牌与定稿母标（严格锁定）**：`诺贝尔探索 · NOBEL QUEST` + `Q1-1` 纯解析几何矢量 SVG（`visual_engine.js` 与 `postcard_and_submit.js` 双重校验路径完整）。
- **旗舰默认世界与国内秒开架构**：
  - 默认以 **「深空光室（Cosmic Horizon）」双环反向旋转天球星盘** 作为首屏旗舰入口，保留 5 大风格 + 4 种微天气 + 6 套破案解锁限定皮肤一键无刷新切换；首屏增设 **「直达 2025 诺奖物理：超导穿墙」** 快捷入口。
  - **彻底移除 Google Fonts 外部阻塞依赖**，采用中英原生高审美字体栈，确保中国大陆微信内置浏览器与校园低网速机房毫秒级秒开。
- **12 台真正可操作的双年科学仪器（2026 迷雾关 6 台 + 2025 热门实证 6 台）+ Stage 2 进阶挑战**：
  - **2025 全部 6 项动手仪器（含「边看原理档案边做实验」一键开关）**：
    - **2025 物理学（克拉克 / 德沃雷 / 马蒂尼斯）**：约瑟夫森超导结「搓衣板势能」与宏观量子穿墙实验台——稀释制冷机降温（`300 K → 0.02 K`）+ 偏置电流势垒压薄 + 微波频率扫描（`E₀→E₁ 8.6 GHz`）+ 直接点击画布发射脉冲触发 `+2.40 mV` 量子跃迁！
    - **2025 化学（北川进 / 罗布森 / 亚吉）**：MOF 金属有机框架「分子旅馆」孔径定制仪（`CO₂` 捕碳 / 沙漠空气取水 `H₂O` + 极性吸附钩）。
    - **2025 生理/医学（布伦科 / 拉姆斯代尔 / 坂口志文）**：`FOXP3` 基因开关 × `Treg` 调节性 T 细胞外周免疫耐受维和显微台。
    - **2025 文学（克拉斯诺霍尔卡伊）**：绵长单句呼吸流 × 废墟艺术凝视实验台。
    - **2025 和平（玛丽亚·科里纳·马查多）**：逐站原始纸质计票单与非暴力公民核验台。
    - **2025 经济学（莫基尔 / 阿吉翁 / 豪伊特）**：`1800 → 2025` 科学×工匠飞轮与创造性破坏两百年增长引擎。
  - **2026 全部 6 项迷雾实验关（破案解锁 6 套诺奖现场限定皮肤）**：南极 IceCube 冰下中微子、光遗传学 470nm 示波器、3D 手性镜像与 Soai 自催化、萨福纸莎草方括号留白、国际刑事法庭证据链、12 季度宏观预期推演舱。
- **18 篇旗舰深读 × 30 幅原创双语 SVG 原理图解 × 72 词核验知识库**：
  - 2026（6）+ 2025（6）+ 18 篇经典深读（新增 2024 AI 神经网络、2022 量子纠缠贝尔实验、2020 银心黑洞、2019 系外行星、2023 量子点、2022 生物正交点击化学）共配 **30 幅原创标注矢量原理图**。
  - 十年 60 题图谱按 `2026 → 2017` 倒序排列，首屏默认 12 题即 2026 + 2025 全部 12 台仪器；其余 30 张十年快读卡全部支持一键唤起 **72 词防剧透伴学助手** 与 `NobelPrize.org` 官方原文。
- **少年提问明信片 PNG 工坊 + 飞书多维表格/专用邮箱双通道零隐私投递**：
  - 前端直出 `900×1260` 3:4 高清明信片 PNG（微信内长按即存）；前后端双重自动脱敏手机号/邮箱；Cloudflare Worker `POST /api/submit-inquiry` 支持直连飞书多维表格 Webhook 与专用接收邮箱（见 [docs/FEISHU_AND_EMAIL_SETUP.md](docs/FEISHU_AND_EMAIL_SETUP.md)）。

---

## 快速上手：本地开发、测试与自动部署

需要环境：**Python 3.12+**、**Node.js 22+**（零外部 npm/pip 依赖）。

```bash
# 1. 克隆仓库
git clone https://github.com/vivienchen528/nobel-quest.git
cd nobel-quest

# 2. 模块化单源编译（强制校验零 Google Fonts、7 份数据集 EN 纯净度、Q1-1 母标与 JS 语法）
python3 build.py

# 3. 运行 72 词知识库、防剧透、零隐私投递与 Worker HTTP 全量自动化测试
node agent/test_agent.mjs
node agent/test_worker_http.mjs

# 4. 本地预览编译产物
python3 -m http.server 8080 -d dist
```

## 模块化源码目录

- `src/index_template.html`：v4.0 语义化 HTML 骨架（零外部字体请求）
- `src/styles/tokens_and_worlds.css` & `layout_and_views.css`：5 大风格 + 6 套限定皮肤设计变量、双年仪器切换条、图解框与移动端样式
- `src/js/visual_engine.js`：锁定 `Q1-1` 母标、6 幅精致线稿、11 世界动态光影 Canvas 与柔雪/微雨引擎
- `src/js/diagrams_svg.js`：30 幅原创双语标注科学原理 SVG 图解
- `src/js/canvas_labs.js`：12 台双年可拖动/可点击实时科学仪器与物理遥测计算引擎
- `src/js/postcard_and_submit.js`：`900×1260` 少年提问明信片 PNG 生成器与飞书/邮箱零隐私投递客户端
- `src/js/app_core.js`：全站状态、5 大首页、双年 12 仪器交互、60 题全可点击图谱、提案教练、学者/教师页与 72 词词典抽屉
- `data/`：`nobel_2026.json`、`nobel_2025.json`、`deep_reads_18.json`、`atlas_60.json`、`knowledge_base.json`（72 词）、`sparks_timeless.json`、`sparks_and_teachers.json`
- `agent/`：`kb_engine.js`、`worker.js`（v4.0，含 `/api/submit-inquiry` 飞书/邮箱转发）、`worker_bundle.mjs` 与测试脚本
- `docs/FEISHU_AND_EMAIL_SETUP.md`：飞书多维表格 Webhook + 专用接收邮箱 3 分钟接入文档
