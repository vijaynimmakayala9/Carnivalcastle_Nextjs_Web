import test from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server.js";
import { GET, POST } from "../src/app/api/auth/route.js";
import { reducer, initial } from "../src/lib/booking.js";
import { accountInfo } from "../src/lib/bookingPromotions.js";

test("WhatsApp verification, one-time use, session restoration and logout", async (t) => {
  const phone = "9000000000";
  const url = "http://localhost/api/auth";
  let cookie = "";
  function request(body) {
    return new NextRequest(url, {
      headers: { "content-type": "application/json", cookie },
      ...(body && { method: "POST", body: JSON.stringify(body) }),
    });
  }
  const post = (action, code) => POST(request({ action, phone, code }));
  const env = process.env;
  process.env = { ...env, AUTH_SECRET: "" };
  t.after(() => { process.env = env; });
  assert.equal((await post("send")).status, 503);
  Object.assign(process.env, {
    WHATSAPP_ACCESS_TOKEN: "test",
    WHATSAPP_API_VERSION: "v23.0",
    WHATSAPP_PHONE_NUMBER_ID: "123",
    WHATSAPP_OTP_TEMPLATE: "login",
    WHATSAPP_TEMPLATE_LANGUAGE: "en_US",
    UPSTASH_REDIS_REST_URL: "https://redis.invalid",
    UPSTASH_REDIS_REST_TOKEN: "test",
    AUTH_SECRET: "x".repeat(32),
  });
  const store = new Map();
  let delivery;
  t.mock.method(globalThis, "fetch", async (endpoint, options) => {
    const body = JSON.parse(options.body);
    if (endpoint === "https://graph.facebook.com/v23.0/123/messages") {
      delivery = body;
      return Response.json({ messages: [{ id: "test" }] });
    }
    assert.equal(endpoint, "https://redis.invalid");
    const [command, key, value] = body;
    let result = null;
    if (command === "SET" && !(body.includes("NX") && store.has(key))) {
      store.set(key, value);
      result = "OK";
    }
    if (command === "GET") result = store.get(key) ?? null;
    if (command === "DEL") store.delete(key);
    if (command === "EVAL") {
      if (value === 1) result = 1;
      else {
        result = Number(store.get(body[3]) === body[5]);
        if (result) store.delete(body[3]);
      }
    }
    return Response.json({ result });
  });
  assert.deepEqual(await (await post("send")).json(), { sent: true });
  assert.equal(delivery.to, "91" + phone);
  assert.equal(delivery.messaging_product, "whatsapp");
  const code = delivery.template.components[0].parameters[0].text;
  assert.match(code, /^\d{6}$/);
  assert.equal((await post("send")).status, 429);
  assert.equal((await post("verify", "000000")).status, 401);
  const verified = await post("verify", code);
  assert.equal(verified.status, 200);
  const { session } = await verified.json();
  assert.equal(session.lastFour, "0000");
  const state = reducer(initial, { type: "account", id: session.id });
  assert.equal(accountInfo(state).id, session.id);
  const header = verified.headers.get("set-cookie");
  assert.match(header, /HttpOnly/i);
  cookie = header.split(";")[0];
  assert.equal((await post("verify", code)).status, 401);
  assert.deepEqual(await (await GET(request())).json(), { session });
  assert.equal((await post("logout")).status, 200);
  assert.deepEqual(await (await GET(request())).json(), { session: null });
});
