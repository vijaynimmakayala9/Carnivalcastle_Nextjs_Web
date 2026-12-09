import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { festivalThemes } from "../src/data/festivalThemes.js";
import {
  festivalDesigns,
  designFor,
  validPreview,
} from "../src/data/festivalDesigns.js";
const source = (p) => readFileSync("src/" + p, "utf8");
test("each selectable festival has a complete, distinct visual design", () => {
  assert.deepEqual(
    Object.keys(festivalDesigns).sort(),
    Object.keys(festivalThemes).sort(),
  );
  assert.equal(
    new Set(Object.values(festivalDesigns).map((x) => x.layout)).size,
    12,
  );
  for (const [key, d] of Object.entries(festivalDesigns))
    for (const field of [
      "layout",
      "headline",
      "hero",
      "surface",
      "stripe",
      "pattern",
    ])
      assert.ok(d[field], key + " " + field);
});
test("unrecognized or malformed preview and design values fall back safely", () => {
  for (const key of [
    null,
    undefined,
    "constructor",
    "__proto__",
    "missing",
    {},
    42,
  ]) {
    assert.equal(validPreview(key, festivalThemes), "auto");
    assert.equal(designFor(key), festivalDesigns.royal);
  }
  for (const key of ["auto", ...Object.keys(festivalThemes)])
    assert.equal(validPreview(key, festivalThemes), key);
});
test("root layout shares one festival provider across all routes, navigation and footer", () => {
  const layout = source("app/layout.jsx");
  assert.match(
    layout.replace(/\s+/g, ""),
    /<FestivalProvider><BookingProvider><Header\/><FestivalPage>\{children\}<\/FestivalPage><Footer\/><\/BookingProvider><\/FestivalProvider>/,
  );
  assert.match(source("components/Global/Header.jsx"), /useFestival\(\)/);
  assert.match(
    source("components/Global/Footer.jsx").replace(/\s+/g, ""),
    /<FestivalFooterGreeting\/>/,
  );
});
test("festival theme is connected to hero, sections, cards, gallery and booking screens", () => {
  const ui =
    source("components/Home/HomeHero.jsx") +
    source("components/Home/HomeTheatres.jsx");
  for (const tag of [
    "FestivalHeroGreeting",
    "FestivalSection",
    "FestivalBadge",
    "FestivalStripe",
    "FestivalCTAIcon",
  ])
    assert.ok(ui.includes("<" + tag));
  assert.match(
    source("components/Global/Animations.jsx"),
    /<FestivalScene dark reactive\s*\/>/,
  );
  assert.match(source("components/Global/Gallery.jsx"), /<FestivalAccent/);
  assert.equal(
    (
      source("components/BookNow/BookNow.jsx").match(
        /<FestivalBookingAccent\s*\/>/g,
      ) || []
    ).length,
    1,
  );
});
test("decorative scenes do not intercept pointer input; animation remains optional", () => {
  const scene = source("components/Global/FestivalExperience.jsx");
  assert.match(
    scene,
    /aria-hidden="true"\s+className=\{?\s*['"]pointer-events-none/,
  );
  assert.match(
    source("components/Global/Animations.jsx"),
    /prefers-reduced-motion: no-preference/,
  );
  assert.match(
    source("components/Global/Animations.jsx"),
    /pointerType\s*===\s*['"]touch['"]/,
  );
});
test("theme preference is session scoped and no extra stylesheet is added", () => {
  const context = source("context/FestivalContext.jsx");
  assert.match(context, /sessionStorage\.setItem\(storageKey,\s*next\)/);
  assert.doesNotMatch(context, /localStorage/);
  const css = source("app/globals.css");
  assert.match(css, /--color-royal-purple:\s*#510A68/i);
  assert.match(css, /--color-luxury-gold:\s*#D7B64B/i);
});
