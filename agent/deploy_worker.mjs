#!/usr/bin/env node
/**
 * Zero-dependency Cloudflare Workers REST API deployer for Nobel Quest KB Agent.
 * Uses CLOUDFLARE_API_TOKEN (with Workers Scripts:Edit + Account Settings:Read).
 * Optional: CLOUDFLARE_ACCOUNT_ID (auto-discovered if omitted).
 *
 * Usage:
 *   node agent/deploy_worker.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BUNDLE_PATH = path.join(__dirname, "worker_bundle.mjs");
const SCRIPT_NAME = process.env.CLOUDFLARE_WORKER_NAME || "nobel-quest-kb-agent";
const TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const API_BASE = "https://api.cloudflare.com/client/v4";

if (!TOKEN) {
  console.error("Missing CLOUDFLARE_API_TOKEN environment variable.");
  process.exit(1);
}
if (!fs.existsSync(BUNDLE_PATH)) {
  console.error("Missing agent/worker_bundle.mjs — run `python3 build.py` first.");
  process.exit(1);
}

async function cfFetch(endpoint, opts = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...opts,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      ...(opts.headers || {})
    }
  });
  const data = await res.json();
  if (!res.ok || data.success === false) {
    throw new Error(`Cloudflare API ${endpoint} failed (${res.status}): ${JSON.stringify(data.errors || data)}`);
  }
  return data.result;
}

async function main() {
  let accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  if (!accountId) {
    const accounts = await cfFetch("/accounts?per_page=5");
    if (!accounts || !accounts.length) throw new Error("No Cloudflare accounts accessible by this API token.");
    accountId = accounts[0].id;
    console.log(`Discovered Cloudflare Account: ${accounts[0].name} (${accountId})`);
  }

  // 1. Upload ES module Worker via multipart/form-data
  const code = fs.readFileSync(BUNDLE_PATH, "utf8");
  const form = new FormData();
  form.append(
    "metadata",
    new Blob([JSON.stringify({ main_module: "worker.mjs", compatibility_date: "2026-12-01" })], { type: "application/json" })
  );
  form.append("worker.mjs", new Blob([code], { type: "application/javascript+module" }), "worker.mjs");

  await cfFetch(`/accounts/${accountId}/workers/scripts/${SCRIPT_NAME}`, {
    method: "PUT",
    body: form
  });
  console.log(`[OK] Uploaded Worker script: ${SCRIPT_NAME}`);

  // 2. Enable *.workers.dev route
  await cfFetch(`/accounts/${accountId}/workers/scripts/${SCRIPT_NAME}/subdomain`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ enabled: true })
  });

  // 3. Query workers.dev subdomain to print exact live HTTPS URL
  const sub = await cfFetch(`/accounts/${accountId}/workers/subdomain`);
  const workerUrl = `https://${SCRIPT_NAME}.${sub.subdomain}.workers.dev`;
  console.log(`[LIVE] Worker deployed at: ${workerUrl}`);

  // 4. Verify live /api/health
  const health = await fetch(`${workerUrl}/api/health`).then(r => r.json());
  console.log("[VERIFY] Live /api/health:", JSON.stringify(health));
}

main().catch(err => {
  console.error(err.message || err);
  process.exit(1);
});
