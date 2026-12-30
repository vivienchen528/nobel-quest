/**
 * Nobel Quest v5.0 — Deployable Cloudflare Worker for:
 *  1) 96-Term Curated Knowledge-Base & Constrained No-Spoiler RAG Agent
 *  2) Zero-PII Youth Inquiry Clinic Pipe -> Feishu/WeChat Bitable Webhook + Dedicated Email
 *
 * Endpoints:
 *   GET  /api/health
 *   GET  /api/glossary?q=...&cat=all&lang=zh|en
 *   POST /api/guide           { query, lang, missionId, solvedMissions, hintStep }
 *   POST /api/submit-inquiry  { passId, lang, cat, title, phenomenon, prior, stuck, test, limit }
 *
 * Optional Secrets (bound in Cloudflare Workers Settings -> Variables & Secrets):
 *   - FEISHU_WEBHOOK_URL : Feishu Custom Bot or Feishu Bitable Automation Webhook URL
 *   - CLINIC_EMAIL       : Dedicated inbox email receiving anonymized youth inquiries
 *   - RESEND_API_KEY     : Optional Resend API key to send structured emails directly to CLINIC_EMAIL
 *   - GEMINI_API_KEY     : Optional constrained RAG synthesizer (strictly grounded + spoiler-scrubbed)
 */

import knowledgeBase from "../data/knowledge_base.json";
import decadeAtlas from "../data/atlas_60.json";
import { NobelQuestAgent, scrubUnsolvedSpoilers } from "./kb_engine.js";

const agent = new NobelQuestAgent(knowledgeBase, decadeAtlas);

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

const WORKER_PII_PHONE = /(?:\+?86[-\s]?)?1[3-9]\d{9}|\b\d{3}[-.\s]\d{3}[-.\s]\d{4}\b/g;
const WORKER_PII_EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

function scrubPiiText(str, maxLen = 600) {
  const raw = String(str || "").trim().slice(0, maxLen);
  const hadPii = WORKER_PII_PHONE.test(raw) || WORKER_PII_EMAIL.test(raw);
  WORKER_PII_PHONE.lastIndex = 0;
  WORKER_PII_EMAIL.lastIndex = 0;
  const clean = raw.replace(WORKER_PII_PHONE, "[REDACTED]").replace(WORKER_PII_EMAIL, "[REDACTED]");
  return { clean, hadPii };
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS }
  });
}

async function maybeRefineWithConstrainedRag(baseResult, reqBody, env) {
  if (!env || !env.GEMINI_API_KEY) return baseResult;
  if (baseResult.intent === "SPOILER_BLOCKED") return baseResult;

  const lang = reqBody.lang === "en" ? "en" : "zh";
  const solved = Array.isArray(reqBody.solvedMissions) ? reqBody.solvedMissions : [];
  const retrievedHits = agent.searchGlossary(reqBody.query, { lang, limit: 3 });
  const contextBlock = retrievedHits.map((h, i) => {
    const c = agent.formatConcept(h.item, lang);
    return `[${i + 1}] ${c.term}: ${c.plain} (${c.analogy})`;
  }).join("\n");

  const systemPrompt = lang === "zh"
    ? "你是「诺贝尔探索」面向 11–18 岁青少年的防剧透科学小助教。硬性规则：1）只能基于下方提供的核验词条作答，绝不编造；2）绝不泄露任何 2026 年诺奖得主姓名或关卡答案；3）全篇用 12 岁能秒懂的纯地道中文，不超过 120 字，附一个生活比喻。"
    : "You are Nobel Quest's No-Spoiler Science Guide for ages 11–18. Hard rules: 1) Answer ONLY from the verified knowledge snippets below; 2) NEVER reveal any 2026 Nobel laureate name or puzzle answer; 3) Use crisp, friendly Grade 6–8 native English under 80 words with one everyday analogy.";

  const userPrompt = `Student question: ${reqBody.query}\n\nVerified knowledge snippets:\n${contextBlock || "(None matched — honestly say it is outside our curated library and encourage asking a real scientist after solving a lab.)"}`;

  try {
    const model = env.GEMINI_MODEL || "gemini-2.5-flash";
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: userPrompt }] }],
          generationConfig: { temperature: 0.35, maxOutputTokens: 220 }
        })
      }
    );
    if (!resp.ok) return baseResult;
    const data = await resp.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!rawText) return baseResult;
    return {
      ...baseResult,
      answer: scrubUnsolvedSpoilers(rawText, solved, lang),
      mode: "constrained-rag"
    };
  } catch {
    return baseResult;
  }
}

async function handleInquirySubmission(body, env) {
  const passId = String(body.passId || "NQ-ANON").replace(/[^A-Z0-9-]/gi, "").slice(0, 20) || "NQ-ANON";
  const cohort = String(body.cohort || "CLUB-2026").replace(/[^A-Z0-9_-]/gi, "").slice(0, 18) || "CLUB-2026";
  const cat = ["physics", "medicine", "chemistry", "literature", "peace", "economics"].includes(body.cat) ? body.cat : "physics";
  const lang = body.lang === "en" ? "en" : "zh";

  const fTitle = scrubPiiText(body.title, 180);
  const fPhen = scrubPiiText(body.phenomenon, 700);
  const fPrior = scrubPiiText(body.prior, 600);
  const fStuck = scrubPiiText(body.stuck, 600);
  const fTest = scrubPiiText(body.test, 600);
  const fLimit = scrubPiiText(body.limit, 500);

  if (!fTitle.clean || !fPhen.clean) {
    return jsonResponse({ ok: false, error: "Title and observed phenomenon are required." }, 400);
  }

  const piiScrubbed = fTitle.hadPii || fPhen.hadPii || fPrior.hadPii || fStuck.hadPii || fTest.hadPii || fLimit.hadPii;
  const submissionId = `INQ-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  const cleanRecord = {
    submissionId,
    submittedAt,
    passId,
    cohort,
    lang,
    cat,
    title: fTitle.clean,
    phenomenon: fPhen.clean,
    prior: fPrior.clean,
    stuck: fStuck.clean,
    test: fTest.clean,
    limit: fLimit.clean,
    piiScrubbed
  };

  const delivered = { feishu: false, email: false };

  // Channel 1: Feishu / Lark Custom Bot OR Feishu Bitable Automation Webhook
  if (env && env.FEISHU_WEBHOOK_URL) {
    try {
      const feishuPayload = {
        msg_type: "text",
        content: {
          text: [
            `【诺贝尔探索 · 少年真问题投递】${submissionId}`,
            `试点批次：${cohort} | 匿名编号：${passId} | 学科：${cat} | 语言：${lang}`,
            `提问标题：${fTitle.clean}`,
            `观察现象：${fPhen.clean}`,
            `已查线索：${fPrior.clean || "—"}`,
            `核心卡点：${fStuck.clean || "—"}`,
            `对照设想：${fTest.clean || "—"}`,
            `边界意识：${fLimit.clean || "—"}`
          ].join("\n")
        },
        // Flat structured fields for Feishu Bitable / 飞书多维表格自动化直接映射写入各列!
        record: cleanRecord
      };
      const r = await fetch(env.FEISHU_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feishuPayload)
      });
      delivered.feishu = r.ok;
    } catch {
      delivered.feishu = false;
    }
  }

  // Channel 2: Dedicated Receiving Email via Resend API (when configured)
  const targetEmail = (env && env.CLINIC_EMAIL) || "2684840998@qq.com";
  if (env && env.RESEND_API_KEY && targetEmail) {
    try {
      const emailText = [
        `Submission ID: ${submissionId}`,
        `Pilot Cohort: ${cohort} | Anonymous Explorer ID: ${passId}`,
        `Field: ${cat} | Language: ${lang}`,
        `Submitted: ${submittedAt}`,
        ``,
        `Question Title: ${fTitle.clean}`,
        `1. Observed Phenomenon:\n${fPhen.clean}`,
        `2. Prior Clues Checked:\n${fPrior.clean || "-"}`,
        `3. Exact Stuck Point:\n${fStuck.clean || "-"}`,
        `4. Controlled Test Plan:\n${fTest.clean || "-"}`,
        `5. Honest Limits:\n${fLimit.clean || "-"}`
      ].join("\n\n");
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${env.RESEND_API_KEY}`
        },
        body: JSON.stringify({
          from: env.RESEND_FROM || "Nobel Quest Clinic <onboarding@resend.dev>",
          to: [targetEmail],
          subject: `[Nobel Quest Inquiry][${cohort}][${cat}] ${fTitle.clean} (${passId})`,
          text: emailText
        })
      });
      delivered.email = r.ok;
    } catch {
      delivered.email = false;
    }
  }

  return jsonResponse({
    ok: true,
    submissionId,
    piiScrubbed,
    delivered,
    record: cleanRecord
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return jsonResponse({
        ok: true,
        service: "nobel-quest-kb-agent",
        version: "6.0",
        glossaryEntries: knowledgeBase.length,
        decadePuzzles: decadeAtlas.length,
        ragEnabled: Boolean(env && env.GEMINI_API_KEY),
        feishuWebhookConfigured: Boolean(env && env.FEISHU_WEBHOOK_URL),
        clinicEmailConfigured: true
      });
    }

    if (url.pathname === "/api/glossary" && request.method === "GET") {
      const q = url.searchParams.get("q") || "";
      const cat = url.searchParams.get("cat") || "all";
      const lang = url.searchParams.get("lang") === "en" ? "en" : "zh";
      const limit = Math.min(knowledgeBase.length, Math.max(1, Number(url.searchParams.get("limit") || 20)));
      const hits = agent.searchGlossary(q, { cat, lang, limit });
      return jsonResponse({
        query: q,
        lang,
        total: hits.length,
        items: hits.map(h => ({ ...agent.formatConcept(h.item, lang), score: Number(h.score.toFixed(2)) }))
      });
    }

    if (url.pathname === "/api/guide" && request.method === "POST") {
      let body = {};
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: "Invalid JSON body" }, 400);
      }
      const base = agent.answer({
        query: body.query || "",
        lang: body.lang === "en" ? "en" : "zh",
        missionId: body.missionId || "physics",
        solvedMissions: Array.isArray(body.solvedMissions) ? body.solvedMissions : [],
        hintStep: Number(body.hintStep) || 0
      });
      const finalResult = await maybeRefineWithConstrainedRag(base, body, env);
      return jsonResponse(finalResult);
    }

    if (url.pathname === "/api/submit-inquiry" && request.method === "POST") {
      let body = {};
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ ok: false, error: "Invalid JSON body" }, 400);
      }
      return handleInquirySubmission(body, env);
    }

    return jsonResponse({ error: "Not found" }, 404);
  }
};
