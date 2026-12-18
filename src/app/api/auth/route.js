import { createHmac, randomBytes, randomInt } from "node:crypto";
import { NextResponse } from "next/server.js";

const cookieName = "cc-session";
const lifetime = 86400;
const json = (data, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
const error = (message, status = 400) => json({ error: message }, status);
const unavailable = () => error("Sign-in is temporarily unavailable. Please try again later.", 503);
const demo = process.env.NODE_ENV === "development" &&
  process.env.WHATSAPP_DEMO === "true";
const demoCookie = "cc-demo-session";
const demoCode = "123456";
const demoEntries = new Map();
const demoSecret = randomBytes(32);

function demoAuth(request, action, phone, code) {
  const now = Date.now();
  for (const [key, entry] of demoEntries) {
    if (entry.expiresAt <= now) demoEntries.delete(key);
  }
  const raw = request.cookies.get(demoCookie)?.value;
  const token = /^[a-f0-9]{64}$/.test(raw || "") ? raw : null;
  if (action === "session") return json({ session: demoEntries.get(token)?.session ?? null });
  if (action === "logout") {
    demoEntries.delete(token);
    const response = json({ session: null });
    response.cookies.delete(demoCookie);
    return response;
  }
  const id = "wa_" + createHmac("sha256", demoSecret).update(phone).digest("hex").slice(0, 32);
  if (action === "send") {
    demoEntries.set(id, { expiresAt: now + 300000, attempts: 5 });
    return json({ sent: true, demoCode });
  }
  const challenge = demoEntries.get(id);
  if (!challenge || code !== demoCode) {
    if (challenge && --challenge.attempts === 0) demoEntries.delete(id);
    return error("Invalid or expired test code.", 401);
  }
  demoEntries.delete(id);
  demoEntries.delete(token);
  const next = randomBytes(32).toString("hex");
  const session = { id, lastFour: phone.slice(-4), expiresAt: now + lifetime * 1000, demo: true };
  demoEntries.set(next, { session, expiresAt: session.expiresAt });
  const response = json({ session });
  response.cookies.set(demoCookie, next, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: lifetime,
  });
  return response;
}
const hash = (value) =>
  createHmac("sha256", process.env.AUTH_SECRET).update(value).digest("hex");

async function redis(...command) {
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + process.env.UPSTASH_REDIS_REST_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  const data = await response.json();
  if (!response.ok || data.error) throw new Error("Session store unavailable");
  return data.result;
}

async function sendCode(phone, code) {
  const { WHATSAPP_API_VERSION, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_ACCESS_TOKEN,
    WHATSAPP_OTP_TEMPLATE, WHATSAPP_TEMPLATE_LANGUAGE } = process.env;
  const parameters = [{ type: "text", text: code }];
  const response = await fetch(
    `https://graph.facebook.com/${WHATSAPP_API_VERSION}/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: "Bearer " + WHATSAPP_ACCESS_TOKEN,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: "91" + phone,
        type: "template",
        template: {
          name: WHATSAPP_OTP_TEMPLATE,
          language: { code: WHATSAPP_TEMPLATE_LANGUAGE },
          components: [
            { type: "body", parameters },
            { type: "button", sub_type: "url", index: "0", parameters },
          ],
        },
      }),
      signal: AbortSignal.timeout(10000),
    },
  );
  if (!response.ok || !(await response.json()).messages?.[0]?.id)
    throw new Error("Delivery failed");
}

function sessionKey(request) {
  const token = request.cookies.get(cookieName)?.value;
  return /^[a-f0-9]{64}$/.test(token || "") ? "cc:session:" + hash(token) : null;
}

export async function GET(request) {
  if (demo) return demoAuth(request, "session");
  try {
    const key = sessionKey(request);
    return json({ session: key ? JSON.parse(await redis("GET", key)) : null });
  } catch {
    return unavailable();
  }
}

// Check and consume in one operation so concurrent requests cannot reuse an OTP.
const consume = `
  local expected = redis.call('GET', KEYS[1])
  if not expected then return 0 end
  if expected == ARGV[1] then
    redis.call('DEL', KEYS[1], KEYS[2])
    return 1
  end
  local count = redis.call('INCR', KEYS[2])
  redis.call('EXPIRE', KEYS[2], 300)
  if count >= 5 then redis.call('DEL', KEYS[1]) end
  return 0`;

export async function POST(request) {
  if (request.headers.get("content-type") !== "application/json" ||
      request.headers.get("sec-fetch-site") === "cross-site")
    return error("Invalid request.", 403);
  const { action, phone, code } = (await request.json().catch(() => null)) || {};
  try {
    if (demo && action === "logout") return demoAuth(request, action);
    const oldKey = demo ? null : sessionKey(request);
    if (action === "logout") {
      if (oldKey) await redis("DEL", oldKey);
      const response = json({ session: null });
      response.cookies.delete(cookieName);
      return response;
    }
    if (typeof phone !== "string" || !/^[6-9]\d{9}$/.test(phone))
      return error("Enter a valid 10-digit Indian WhatsApp number.");
    if (!["send", "verify"].includes(action)) return error("Invalid action.");
    if (demo) return demoAuth(request, action, phone, code);
    if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32 ||
        !process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN)
      return unavailable();
    const id = "wa_" + hash("phone:91" + phone).slice(0, 32);
    const key = "cc:otp:{" + id + "}";
    const tries = key + ":tries";
    if (action === "send") {
      if (!process.env.WHATSAPP_ACCESS_TOKEN || !process.env.WHATSAPP_PHONE_NUMBER_ID ||
          !process.env.WHATSAPP_OTP_TEMPLATE || !process.env.WHATSAPP_TEMPLATE_LANGUAGE ||
          !process.env.WHATSAPP_API_VERSION) return unavailable();
      if (!await redis("SET", key + ":wait", "1", "EX", 60, "NX"))
        return error("Wait a minute before requesting another code.", 429);
      const increment =
        "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],3600) end; return n";
      const count = await redis("EVAL", increment, 1, key + ":hour");
      if (count > 5) return error("Too many requests. Try again in an hour.", 429);
      const total = await redis("EVAL", increment, 1, "cc:otp:total:hour");
      if (total > 100) return error("Too many requests. Please try again later.", 429);
      const otp = String(randomInt(100000, 1000000));
      await redis("DEL", tries);
      await redis("SET", key, hash(id + otp), "EX", 300);
      try {
        await sendCode(phone, otp);
      } catch {
        await redis("DEL", key);
        return error("WhatsApp delivery failed. Check your number and retry in a minute.", 502);
      }
      return json({ sent: true });
    }
    if (typeof code !== "string" || !/^\d{6}$/.test(code) ||
        await redis("EVAL", consume, 2, key, tries, hash(id + code)) !== 1)
      return error("Invalid or expired code. Check WhatsApp or request a new code.", 401);
    const token = randomBytes(32).toString("hex");
    const session = { id, lastFour: phone.slice(-4), expiresAt: Date.now() + lifetime * 1000 };
    await redis("SET", "cc:session:" + hash(token), JSON.stringify(session), "EX", lifetime);
    if (oldKey) await redis("DEL", oldKey);
    const response = json({ session });
    response.cookies.set(cookieName, token, {
      httpOnly: true, secure: process.env.NODE_ENV === "production",
      sameSite: "lax", path: "/", maxAge: lifetime,
    });
    return response;
  } catch {
    return unavailable();
  }
}
