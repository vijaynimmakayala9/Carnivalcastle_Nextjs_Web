import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  festivalAnimations,
  FLYOVER_DURATION,
} from "../src/data/festivalAnimations.js";
import { festivalThemes } from "../src/data/festivalThemes.js";
const read = (path) => readFileSync(path, "utf8");
test("all festivals have distinct ten-second HTML scenes", () => {
  assert.deepEqual(
    Object.keys(festivalAnimations).sort(),
    Object.keys(festivalThemes)
      .filter((k) => k !== "royal")
      .sort(),
  );
  for (const item of Object.values(festivalAnimations)) {
    assert.equal(item.duration, 10000);
    assert.equal(item.version, 3);
    assert.equal(item.oncePerSession, true);
    assert.match(item.html, /<!doctype html>/i);
    assert.match(item.html, /prefers-reduced-motion/);
    for (const match of item.html.matchAll(/<script>([\s\S]*?)<\/script>/g))
      new Function(match[1]);
  }
});
test("HTML playback is isolated, nonblocking and limited to the homepage", () => {
  const source = read("src/components/Global/FestivalAnimation.jsx");
  assert.match(source, /sandbox="allow-scripts"/);
  assert.doesNotMatch(source, /allow-same-origin|dangerouslySetInnerHTML/);
  for (const token of [
    "srcDoc={run.html}",
    "pointer-events-none",
    "inert",
    "tabIndex={-1}",
    "createPortal",
    "useFestival()",
    "!festive || !effects",
    "prefers-reduced-motion",
    "sessionStorage",
    "clearTimeout(timer)",
    "cancelAnimationFrame(frame)",
    "visibilitychange",
  ])
    assert.ok(source.includes(token), token);
  assert.match(read("src/components/Home/Home.jsx"), /<FestivalAnimation \/>/);
  assert.doesNotMatch(read("src/app/layout.jsx"), /<FestivalAnimation/);
});

test("all flyovers use distinct self-contained illustrations and a ten-second duration", () => {
  assert.equal(FLYOVER_DURATION, 10000);
  assert.equal(
    new Set(Object.values(festivalAnimations).map((item) => item.html)).size,
    11,
  );
  assert.match(festivalAnimations.sankranti.html, /48vmin/);
  assert.match(festivalAnimations.sankranti.html, /calc\(100vw \+ 55vmin\)/);
});
