import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { festivalThemes } from "../src/data/festivalThemes.js";
import {
  festivalEffects,
  effectFor,
  particleLimit,
  makeParticle,
  advanceParticle,
} from "../src/data/festivalEffects.js";
const source = (p) => readFileSync("src/" + p, "utf8");
test("every festive theme has a dedicated animation and user interaction", () => {
  assert.equal(Object.keys(festivalEffects).length, 11);
  for (const key of Object.keys(festivalThemes)) {
    if (key === "royal") continue;
    const e = effectFor(key);
    assert.ok(e.items.length && e.colors.length && e.action && e.surface);
  }
  assert.equal(effectFor("royal"), null);
  assert.equal(effectFor("__proto__"), null);
});
test("Holi powder, Ugadi harvest and Dussehra petals are actual distinct particle types", () => {
  assert.ok(effectFor("holi").items.includes("powder"));
  for (const v of ["mango", "coconut", "banana", "leaf"])
    assert.ok(effectFor("ugadi").items.includes(v));
  assert.ok(effectFor("dussehra").items.includes("petal"));
});
test("particle budget is lower on smaller screens", () => {
  assert.equal(particleLimit(320), 20);
  assert.equal(particleLimit(768), 36);
  assert.equal(particleLimit(1440), 64);
});
test("particle physics produces falling fruit and upward bursts", () => {
  const config = effectFor("ugadi");
  const p = makeParticle(config, 800, 600, { x: 40, y: 20, random: () => 0.5 });
  assert.ok(p.vy > 0);
  advanceParticle(p, 0.1);
  assert.ok(p.y > 20);
  const b = makeParticle(config, 800, 600, {
    x: 40,
    y: 20,
    burst: true,
    random: () => 0.5,
  });
  advanceParticle(b, 0.1);
  assert.ok(b.y < 20);
  assert.ok(b.life < 2.2);
});
test("two-tier header keeps original logo, contact bar, navigation and real routes", () => {
  const h = source("components/Global/Header.jsx");
  for (const v of [
    "xl:row-span-2",
    'data-header-row="contact"',
    'data-header-row="navigation"',
    "/images/logo.webp",
    "/booknow",
    "/enquiry",
  ])
    assert.ok(h.includes(v));
  assert.doesNotMatch(h, /bingenbash/i);
});
test("canvas is limited to home hero and has motion safety and cleanup", () => {
  const p = source("components/Global/FestivalParticles.jsx");
  for (const v of [
    "pointer-events-none",
    "prefers-reduced-motion",
    "IntersectionObserver",
    "document.hidden",
    "cancelAnimationFrame",
    "ro.disconnect()",
    "io.disconnect()",
    "removeEventListener",
    "!home",
    "particleLimit(width)",
  ])
    assert.ok(p.includes(v), v);
  assert.match(
    source("components/Home/HomeHero.jsx"),
    /<MouseParallax home(?:=\{home\})?>/,
  );
});
test("festival effect preference persists in session and does not alter booking state", () => {
  assert.match(source("context/FestivalContext.jsx"), /cc-festival-effects/);
  assert.match(
    source("components/Global/Header.jsx"),
    /aria-pressed=\{effects\}/,
  );
  assert.doesNotMatch(source("context/BookingContext.jsx"), /festival/i);
});
