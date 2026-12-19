# 诺贝尔探索 · NOBEL QUEST — 开发上线与三线并行实施手册（v2.3）

> 本文档对齐已完成的产品定型（品牌名「诺贝尔探索 · NOBEL QUEST」、定稿母标 `Q1-1`、零 AI 假图交互实验仪、呼吸动态材质皮肤［含做旧博物纸与右上方暖光书房台灯］、四季实景落雪/花瓣/萤火虫/银杏叶对话框、纯单语 12+ 中英文独立表达、48 词知识库检索与防剧透小助教、6 大 2026 迷雾 Boss + 60 题十年问题库、自由共学圆桌），明确下一步**即刻上线部署 → 轻后端与受控 RAG 助教上线 → 流量与教授冷启动**的具体工程清单。

---

## 一、已完成的核心交付（可直接部署上公网）

执行 `node /home/antigravity/nobel-quest/agent/test_agent.mjs && python3 /home/antigravity/nobel-quest/build.py` 即可通过 7 组 Agent 自动化测试并单源生成全部静态发布产物至 `/home/antigravity/nobel-quest/dist/`：

| 发布产物 | 用途 | 特色能力 |
| :--- | :--- | :--- |
| `dist/index.html` | 中文默认主入口 | 6 大 2026 迷雾 Boss + 60 题十年问题库 + 48 词白话科学知识库 & 防剧透小助教 + 5 套动态呼吸材质皮肤 + 四季实景落雪对话框 + 匿名探索护照 + 自由共学圆桌 |
| `dist/zh/index.html` | 中文独立路由 | 方便国内「留一点好奇」公众号菜单与文章底部阅读原文直链 |
| `dist/en/index.html` | 英文默认直达路由 | 专供发给 **QS 前 100 教授、诺奖得主与 UNESCO 官员**，打开首屏即纯母语英文视角，零中文残留 |
| `agent/worker.js` & `agent/kb_engine.js` | 独立知识库检索与防剧透 Agent 服务 | 可直接 `wrangler deploy` 上线 Cloudflare Workers，提供 `/api/glossary` 与 `/api/guide`；无密钥时零成本离线精准检索，绑定 `GEMINI_API_KEY` 后无缝升级受控 RAG |
| `dist/favicon.{svg,ico}` & `apple-touch-icon.png` | 品牌视觉识别 | 基于定稿 `Q1-1` 纯矢量母标生成的全套浏览器标签与手机桌面图标 |

---

## 二、Phase 1（本周可落地）：零成本公网部署方案

当前 `dist/` 为 100% 静态零后端依赖架构（首屏完整包含 60 题库与 48 词知识库），推荐以下两种免运维、全球加速（含中国大陆与欧美高校均流畅访问）的上线方式：

1. **方案 A（推荐首选）：Cloudflare Pages / Vercel 绑定独立域名**
   - 建议独立公益域名：`nobelquest.org`（主站）或 `quest.bliss.hk`（快速试运行子域）。
   - 将 `/home/antigravity/nobel-quest` 推至独立 GitHub 仓库，Cloudflare Pages 开启自动构建（Build command: `python3 build.py`，Output directory: `dist`），免费享受全球 CDN + 自动 HTTPS。
2. **方案 B：GitHub Pages 极速试运行**
   - 推送至公开仓库开启 Pages 即可 2 分钟获得可分享的 HTTPS 链接，立刻放入「留一点好奇」公众号底部菜单。

---

## 三、Phase 2（上线第 2–4 周）：轻量匿名云同步与受控 RAG 助教一键启用

当前 MVP 已用纯前端 `NQ2-` 便携同步码实现跨设备无注册续玩；当首批种子用户破百、首批 QS 前 100 教授开始真实回信时，仅需增加一个极轻量的 **Cloudflare Workers + D1（SQLite）** 免费额度后端（月成本 \$0，零个人隐私 PII 存储）：

### 极简 3 张数据表设计（Zero-PII Privacy-by-Design）
1. `explorer_passes`：`pass_id`（如 `NQ-ICE-4829`）、`state_json`（破译档案/遗物/皮肤偏好）、`notify_email_hash`（可选加密邮箱，仅用于触发教授回信通知）、`updated_at`。
2. `scholar_inquiries`：`id`、`mission_id`、`pass_id`、`question_zh`、`question_en`、`quality_score`、`status`（`queued` / `claimed` / `replied`）、`scholar_reply_en`、`scholar_reply_zh`、`scholar_name`、`scholar_affiliation`、`replied_at`。
3. `study_circles`：`circle_code`（如 `LAB-2026`）、`mission_id`、`first_try_failed_count`、`solved_count`（**仅存聚合计数，数据库层面彻底不存在学生姓名或个人成绩列**，从架构上捍卫民主自由共学）。

### 知识库检索与防剧透 Agent 部署清单（已完成代码与 7 组自动化测试）
- **Phase 1（已在 v2.3 全量内嵌并独立封装，\$0 算力成本、零幻觉）**：
  - `data/knowledge_base.json`：覆盖 6 大学科（每科 8 词）共 **48 个 12+ 双语精选词条**，每词自带白话释义、生活比喻、多别名检索与延伸词条图谱；
  - `agent/kb_engine.js`：前端静态站与后端 Worker 共用同一套混合 BM25（中文双/三字词 + 英文词干 + 停用词过滤 + 精确别名加权）检索内核，硬锁定 2026 未破译关卡得主防剧透清洗器，拦截对抗式提示词注入。
- **Phase 2（1 分钟启用线上受控 RAG）**：
  - 在 `agent/` 目录执行 `wrangler deploy` 部署 `worker.js`，执行 `wrangler secret put GEMINI_API_KEY` 绑定密钥，并在前端配置 `window.NOBEL_QUEST_AGENT_API = "https://<your-worker>/api/guide"`；
  - Worker 先用 `kb_engine.js` 检索脱敏后的核验词条切片，再交由小模型按「只据实作答 + 12 岁易懂 + 严禁剧透」规则润色，最后再经 `scrubUnsolvedSpoilers()` 二次强制脱敏输出；即使 API 超时也毫秒级平滑回退本地核验知识库。

---

## 四、Phase 3（与上线同步推进）：流量 × 学者 × 国际组织三线启动

1. **「留一点好奇」公众号引流第一枪**：
   - 将公众号近期爆款潜质选题（2026 诺贝尔化学奖「橘子与松针镜像分子」或物理学奖「南极冰下 2,450 米幽灵粒子」）做成「文章结尾放迷雾挑战入口」——让高认知家长和孩子读完文章后，点进网站花 3 分钟亲手破译 Boss，自然沉淀第一批真实的高质量青少年提问。
2. **QS 前 100 教授 / 青年科学家冷启动（真问题先行，绝不空手套白狼）**：
   - 收集到前 **15–20 条通过质检的真实中国少年提问**后，连同 `dist/en/index.html` 英文官网链接，一起发给目标教授（先从华人/双语背景的 QS 前 100 教授、林岛诺贝尔奖青年学者与科普活跃教授切入，15 分钟回复 3 条真问题即可上线「首批真实学者回信」）。
3. **UNESCO 国际科学十年（IDSSD 2024–2033）与 ASPnet 申报准备**：
   - 积累 3 个月真实开源问答归档（CC BY-NC-SA 4.0）+ 至少 3 所试点学校自由共学圆桌案例报告后，正式提交 UNESCO IDSSD 官方倡议背书申请（详细文书见同目录 [TRACK_C_UNESCO_IDSSD_AND_GOVERNANCE_DOSSIER.md](file:///home/antigravity/nobel-quest/docs/TRACK_C_UNESCO_IDSSD_AND_GOVERNANCE_DOSSIER.md)）。
