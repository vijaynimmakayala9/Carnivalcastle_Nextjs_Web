import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import {
  pageAnimations,
  getPageAnimation,
  pageAnimationConfig,
} from "../src/data/pageAnimations.js";
import { occasions } from "../src/data/site.js";
import { serviceItems } from "../src/components/OurServices/servicesData.js";
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
test("every current occasion and service route has exactly one HTML animation", () => {
  assert.deepEqual(
    Object.keys(pageAnimations.occasions).sort(),
    occasions.map((o) => o.slug).sort(),
  );
  assert.deepEqual(
    Object.keys(pageAnimations.services).sort(),
    serviceItems.map((s) => s.id).sort(),
  );
  const all = Object.values(pageAnimations).flatMap(Object.values);
  assert.equal(all.length, 11);
  assert.equal(new Set(all.map((a) => a.src)).size, 11);
});
test("all scenes are local, transparent, self-contained and 5–10 seconds", () => {
  for (const a of Object.values(pageAnimations).flatMap(Object.values)) {
    assert.ok(a.duration >= 5000 && a.duration <= 10000);
    assert.ok(existsSync(new URL("../public" + a.src, import.meta.url)));
    const html = read("../public" + a.src);
    assert.ok(html.includes(`--duration:${a.duration / 1000}s`));
    assert.match(html, /background:transparent/);
    assert.match(html, /prefers-reduced-motion:reduce/);
    assert.match(html, /pointer-events:none/);
    assert.match(html, /<svg class="stage"/);
    assert.doesNotMatch(html, /<(?:script\s+src|link|img|iframe)\b/i);
  }
});
test("unknown category/slug lookup is safe and session default is enabled", () => {
  assert.equal(getPageAnimation("occasions", "unknown"), null);
  assert.equal(getPageAnimation("toString", "birthday"), null);
  assert.equal(getPageAnimation("services", "__proto__"), null);
  assert.equal(pageAnimationConfig.oncePerSession, true);
  assert.equal(pageAnimationConfig.showSkip, true);
});
test("detail routes mount the shared controller, which respects the effects switch and isolation", () => {
  for (const category of ["services", "occasions"])
    assert.ok(
      read(`../src/app/${category}/[slug]/page.jsx`).includes(
        `category="${category}" slug={slug}`,
      ),
    );
  const player = read("../src/components/Global/PageEntryAnimation.jsx");
  for (const required of [
    "useFestival()",
    "sessionStorage",
    "prefers-reduced-motion",
    "visibilitychange",
    "createPortal",
    "pointer-events-none",
    "pointer-events-auto",
    'sandbox="allow-scripts"',
    "clearTimeout(timer)",
    "cancelAnimationFrame(frame)",
  ])
    assert.ok(player.includes(required), required);
});
