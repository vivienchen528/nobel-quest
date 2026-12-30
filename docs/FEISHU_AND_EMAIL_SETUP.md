# 飞书多维表格 + 专用接收邮箱：3 分钟接入指南（零隐私安全版）

> 当青少年在「一页纸少年研究提案工坊」点击 **「匿名投递至季度百问池」** 时，系统会先在前端与后端执行**双重未成年人隐私脱敏**（自动拦截并抹除误填的手机号、邮箱），随后同时推送到你的 **飞书多维表格（或群机器人）** 与 **专用接收邮箱**。

---

## 第一步：在飞书创建「少年提问多维表格」自动化 Webhook（1 分钟）

1. 打开飞书 → 新建一张 **多维表格（Bitable）**，命名为 `诺贝尔探索 · 少年真问题池`，建以下 9 列（全部选文本类型即可）：
   - `提交编号`（`record.submissionId`）
   - `提交时间`（`record.submittedAt`）
   - `匿名探索编号`（`record.passId`）
   - `学科领域`（`record.cat`）
   - `语言`（`record.lang`）
   - `提问标题`（`record.title`）
   - `观察到的现象`（`record.phenomenon`）
   - `已查线索`（`record.prior`）
   - `核心卡点`（`record.stuck`）
   - `对照检验与边界`（`record.test` / `record.limit`）
2. 点击多维表格右上角 **「自动化」→「创建自动化流程」**：
   - **触发条件**：选择 **「当接收到 Webhook 请求时」** → 复制系统生成的 `https://open.feishu.cn/open-apis/bot/v2/hook/...` 或多维表格自动化 Webhook URL。
   - **执行操作**：选择 **「新增记录」**，将上方字段与 JSON 里的 `record.*` 一一映射（如果只想先在飞书群里实时收通知，也可以直接用飞书群自定义机器人的 Webhook URL，Worker 已原生兼容 `msg_type: "text"` 卡片与 `record` 结构化字段！）。

---

## 第二步：配置专用接收邮箱与 Cloudflare Worker（2 分钟）

1. 准备一个干净的专用公益接收邮箱（例如 `clinic@your-org-domain.org` 或你和同事共用的团队邮箱）。
2. 在 Cloudflare Workers 后台（部署 `agent/worker_bundle.mjs` 后）打开 **Settings → Variables and Secrets**，填入：
   - `FEISHU_WEBHOOK_URL` = 第一步复制的飞书 Webhook 地址
   - `CLINIC_EMAIL` = 你的专用接收邮箱
   - `RESEND_API_KEY` = （可选）免费 Resend 账号的 API Key（每月 3,000 封免费额度，绑定后自动直发结构化邮件到 `CLINIC_EMAIL`）
3. 网站默认已在 `src/index_template.html` 的 `window.NOBEL_QUEST_CONFIG` 预置好试点接收邮箱 **`2684840998@qq.com`**；部署 Cloudflare Worker 后只需填入 `agentApi` 与 `submitApi`：
   ```js
   window.NOBEL_QUEST_CONFIG = {
     agentApi: "https://你的worker域名.workers.dev/api/guide",
     submitApi: "https://你的worker域名.workers.dev/api/submit-inquiry",
     clinicEmail: "2684840998@qq.com"
   };
   ```
   然后执行 `python3 build.py` 并 `git push` 即可全站生效。

> **零配置即时可用兜底**：无需等待绑定 Cloudflare Secrets，学生点击「生成少年提问明信片 PNG」或「探索者成长证书 PNG」已可在微信里长按保存，点击「唤起邮件发至 2684840998@qq.com」或「一键复制邮箱 + 投稿正文」即可零障碍投递；同时支持把全班匿名 `NQ3-` 回执码直接粘进站内「老师端免登录汇总台」导出 Excel CSV！
