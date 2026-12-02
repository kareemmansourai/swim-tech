/**
 * Cloudflare Worker for SWIMTECH.
 * - POST /api/plan: checks the Firebase sign-in token, sends the swimmer's answers and the
 *   system prompt (lib/planPrompt.ts) to Groq, and returns the plan as JSON.
 * - Everything else is served from the static site (the ./out folder).
 * The Groq key lives only here, as the secret GROQ_API_KEY. It never reaches the browser.
 */
import { buildMessages, cleanPlanInput } from "../lib/planPrompt";

type Env = {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  GROQ_API_KEY?: string;
  GROQ_MODEL?: string;
  FIREBASE_PROJECT_ID: string;
};

const JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
const DEFAULT_MODEL = "openai/gpt-oss-120b";
// Used when the main model is rate limited. Each Groq model has its own free quota, so this doubles it.
const FALLBACK_MODEL = "openai/gpt-oss-20b";
const COOLDOWN_MS = 20_000;

let keyCache: { at: number; keys: (JsonWebKey & { kid?: string })[] } | null = null;
const lastCall = new Map<string, number>();

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

/** The model sometimes writes dashes even though the prompt forbids them. Replace them with commas or "إلى". */
function noDashes(v: unknown): unknown {
  if (typeof v === "string") {
    return v
      .replace(/(\d)\s*[-–—]\s*(\d)/g, "$1 إلى $2")
      .replace(/\s*[–—]\s*/g, "، ")
      .replace(/\s+-\s+/g, "، ");
  }
  if (Array.isArray(v)) return v.map(noDashes);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, noDashes(x)]));
  return v;
}

function b64urlToBytes(s: string): Uint8Array<ArrayBuffer> {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "="));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function getKeys(force = false) {
  if (!force && keyCache && Date.now() - keyCache.at < 3_600_000) return keyCache.keys;
  const res = await fetch(JWKS_URL);
  if (!res.ok) throw new Error("jwks");
  const data = (await res.json()) as { keys: (JsonWebKey & { kid?: string })[] };
  keyCache = { at: Date.now(), keys: data.keys };
  return data.keys;
}

/** Returns the Firebase user id when the token is valid, otherwise null */
async function verifyFirebaseToken(token: string, projectId: string): Promise<string | null> {
  try {
    const [h, p, s] = token.split(".");
    if (!h || !p || !s) return null;
    const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(h))) as { alg?: string; kid?: string };
    if (header.alg !== "RS256") return null;
    // Google rotates its keys, so look again when the cached list has no key for this token
    const jwk = (await getKeys()).find((k) => k.kid === header.kid) ?? (await getKeys(true)).find((k) => k.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64urlToBytes(s), new TextEncoder().encode(`${h}.${p}`));
    if (!ok) return null;
    const c = JSON.parse(new TextDecoder().decode(b64urlToBytes(p))) as { aud?: string; iss?: string; sub?: string; exp?: number };
    const now = Math.floor(Date.now() / 1000);
    if (c.aud !== projectId || c.iss !== `https://securetoken.google.com/${projectId}`) return null;
    if (!c.sub || !c.exp || c.exp < now) return null;
    return c.sub;
  } catch {
    return null;
  }
}

async function handlePlan(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json({ error: "method" }, 405);
  if (!env.GROQ_API_KEY) return json({ error: "not-configured" }, 503);

  const token = (request.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  const uid = token ? await verifyFirebaseToken(token, env.FIREBASE_PROJECT_ID) : null;
  if (!uid) return json({ error: "unauthorized" }, 401);

  const last = lastCall.get(uid) ?? 0;
  if (Date.now() - last < COOLDOWN_MS) return json({ error: "too-many" }, 429);
  lastCall.set(uid, Date.now());
  if (lastCall.size > 500) lastCall.clear();

  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > 8000) return json({ error: "bad-input" }, 400);
    body = JSON.parse(text);
  } catch {
    return json({ error: "bad-input" }, 400);
  }
  const input = cleanPlanInput(body);
  if (!input) return json({ error: "bad-input" }, 400);

  const models = [...new Set([env.GROQ_MODEL || DEFAULT_MODEL, FALLBACK_MODEL])];
  const messages = buildMessages(input);
  let res: Response | null = null;
  for (const model of models) {
    res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.GROQ_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.4,
        // Reasoning models spend part of this budget on thinking. The free plan allows 8000 tokens a minute
        // for the request plus this limit, so keep it well below that.
        max_completion_tokens: 4500,
        ...(model.includes("gpt-oss") ? { reasoning_effort: "low" } : {}),
        response_format: { type: "json_object" },
      }),
    });
    if (res.ok) break;
    console.error("groq error", model, res.status, (await res.text()).slice(0, 300));
    // Try the next model only when this one is limited, missing or down
    if (!(res.status === 429 || res.status === 404 || res.status >= 500)) break;
  }
  if (!res || !res.ok) return json({ error: res?.status === 429 ? "busy" : "llm" }, 502);
  const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  const content = data.choices?.[0]?.message?.content ?? "";
  try {
    const plan = JSON.parse(content);
    if (!plan || typeof plan !== "object" || !Array.isArray(plan.schedule)) throw new Error("shape");
    return json({ plan: noDashes(plan) });
  } catch {
    return json({ error: "llm" }, 502);
  }
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/plan") return handlePlan(request, env);
    return env.ASSETS.fetch(request);
  },
};

export default worker;
