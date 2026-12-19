# 诺贝尔探索 · NOBEL QUEST (v3.5 Public Beta)

独立非营利双语（纯中文 / Pure English）青少年科学迷雾档案馆与动手科学仪器探究平台。

## 在线访问入口

- **线上主站（v3.5 · 默认「深空光室」旗舰首屏）**：https://vivienchen528.github.io/nobel-quest/
- **中文独立入口（中国大陆微信内秒开 · 零外部字体阻塞）**：https://vivienchen528.github.io/nobel-quest/zh/
- **英文独立入口（面向 QS 前 100 教授 / UNESCO 国际伙伴）**：https://vivienchen528.github.io/nobel-quest/en/
- **历史版本归档**：`v2.3-stable` Git Tag 永久保留 v2.3 稳定版本。

---

## v3.5 核心升级与锁定基准（接手开发请保持）

- **品牌与定稿母标（严格锁定）**：`诺贝尔探索 · NOBEL QUEST` + `Q1-1` 纯解析几何矢量 SVG（`visual_engine.js` 与 `postcard_and_submit.js` 双重校验路径完整）。
- **旗舰默认世界与国内秒开架构**：
  - 默认以 **「深空光室（Cosmic Horizon）」双环反向旋转天球星盘** 作为首屏旗舰入口，保留 5 大风格 + 4 种微天气 + 6 套破案解锁限定皮肤一键无刷新切换。
  - **彻底移除 Google Fonts 外部阻塞依赖**，采用中英原生高审美字体栈，确保中国大陆微信内置浏览器与校园低网速机房毫秒级秒开。
- **6 台真正可操作的科学仪器 + Stage 2 科学家进阶挑战**：
  - 物理学：IceCube 深度滑块（`100–2500m`）+ 仰角罗盘（`+90° → -90°`）+ 直接点击冰下 3 颗切伦科夫发光蓝球重建轨迹。
  - 生理/医学：可见光光谱滑块（`400–650nm`）+ 脉冲频率（`0–60Hz`）双通道实时神经示波器。
  - 化学：3D 手性镜像旋转验证仪 + 初始偏差滑块（`50.00% → 50.50%`）+ 逐轮推进 Soai 自催化滚雪球反应釜。
  - 文学：直接点击萨福纸莎草残片 3 处缺口标记诚实方括号 `[   ]` + 呼吸感/AI 塑料感实时仪表。
  - 和平：4 份庭审材料证据分拣台 + 证人安全协议 + 上诉法庭压力测试。
  - 经济学：12 季度宏观通胀与家庭新闻头条推演舱。
- **18 幅原创标注科学原理矢量图 + 全部 60 题可点击 + 开放科学勘误**：
  - 6 份 2026 官方档案与 12 篇 2017–2024 旗舰深读均配原创 *Quanta* 风格双语原理 SVG 图解；42 张十年短卡全部可点开快读档案与 `NobelPrize.org` 官方出处；全站附「报告科学勘误」同行复核通道。
- **少年提问明信片 PNG 工坊 + 飞书多维表格/专用邮箱双通道零隐私投递**：
  - 前端直出 `900×1260` 3:4 高清明信片 PNG（微信内长按即存）；前后端双重自动脱敏手机号/邮箱；Cloudflare Worker 新增 `POST /api/submit-inquiry` 支持直连飞书多维表格自动化 Webhook 与专用接收邮箱（接入指南见 [docs/FEISHU_AND_EMAIL_SETUP.md](docs/FEISHU_AND_EMAIL_SETUP.md)）。

---

## 快速上手：本地开发、测试与自动部署

需要环境：**Python 3.12+**、**Node.js 22+**（零外部 npm/pip 依赖）。

```bash
# 1. 克隆仓库
git clone https://github.com/vivienchen528/nobel-quest.git
cd nobel-quest

# 2. 模块化单源编译（强制校验零 Google Fonts、EN 纯净度、Q1-1 母标与 JS 语法）
python3 build.py

# 3. 运行 60 词知识库、防剧透、零隐私投递与 Worker HTTP 全量自动化测试
node agent/test_agent.mjs
node agent/test_worker_http.mjs

# 4. 本地预览编译产物
python3 -m http.server 8080 -d dist
```

## 模块化源码目录

- `src/index_template.html`：v3.5 语义化 HTML 骨架（零外部字体请求）
- `src/styles/tokens_and_worlds.css` & `layout_and_views.css`：5 大风格 + 6 套限定皮肤设计变量、仪器控件、图解框与移动端样式
- `src/js/visual_engine.js`：锁定 `Q1-1` 母标、6 幅精致线稿、11 世界动态光影 Canvas 与柔雪/微雨引擎
- `src/js/diagrams_svg.js`：18 幅原创双语标注科学原理 SVG 图解
- `src/js/canvas_labs.js`：6 台可拖动/可点击实时科学仪器与物理遥测计算引擎
- `src/js/postcard_and_submit.js`：`900×1260` 少年提问明信片 PNG 生成器与飞书/邮箱零隐私投递客户端
- `src/js/app_core.js`：全站状态、5 大首页、仪器交互、60 题全可点击图谱、提案教练、学者/教师页与 60 词词典抽屉
- `agent/`：`kb_engine.js`、`worker.js`（含 `/api/submit-inquiry` 飞书/邮箱转发）、`worker_bundle.mjs` 与测试脚本
- `docs/FEISHU_AND_EMAIL_SETUP.md`：飞书多维表格 Webhook + 专用接收邮箱 3 分钟接入文档
