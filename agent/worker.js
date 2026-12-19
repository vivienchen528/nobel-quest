/**
 * Nobel Quest — Deployable Cloudflare Worker for Curated Knowledge-Base & Constrained RAG Agent
 *
 * Endpoints:
 *   GET  /api/health
 *   GET  /api/glossary?q=...&cat=all&lang=zh|en
 *   POST /api/guide    { query, lang, missionId, solvedMissions, hintStep }
 *
 * Modes:
 *   - Default (Zero-Cost Verified Mode): runs 100% deterministically on data/knowledge_base.json + data/atlas_60.json via kb_engine.js.
 *   - Optional Constrained RAG Upgrade: if GEMINI_API_KEY is bound in Cloudflare Workers Secrets, uses ONLY the retrieved
 *     spoiler-scrubbed KB chunks to synthesize an ultra-natural 12+ answer, followed by a hard anti-spoiler output filter.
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
    ? "你是「诺贝尔探索」面向 12–16 岁青少年的防剧透科学小助教。硬性规则：1）只能基于下方提供的核验词条作答，绝不编造；2）绝不泄露任何 2026 年诺奖得主姓名或关卡按钮组合答案；3）全篇用 12 岁能秒懂的纯地道中文，不超过 120 字，附一个生活比喻。"
    : "You are Nobel Quest's No-Spoiler Science Guide for ages 12–16. Hard rules: 1) Answer ONLY from the verified knowledge snippets below; 2) NEVER reveal any 2026 Nobel laureate name or puzzle answer; 3) Use crisp, friendly Grade 7–8 native English under 80 words with one everyday analogy.";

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
        glossaryEntries: knowledgeBase.length,
        decadePuzzles: decadeAtlas.length,
        ragEnabled: Boolean(env && env.GEMINI_API_KEY)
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

    return jsonResponse({ error: "Not found" }, 404);
  }
};
