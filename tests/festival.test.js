import { test } from "node:test";
import assert from "node:assert/strict";
import {
  festivalThemes,
  festivalConfig,
  localDateKey,
  resolveFestivalTheme,
} from "../src/data/festivalThemes.js";
test("twelve selectable themes have unique labels and motifs", () => {
  assert.equal(Object.keys(festivalThemes).length, 12);
  assert.equal(
    new Set(Object.values(festivalThemes).map((t) => t.motif)).size,
    12,
  );
});
test("default theme is royal without an approved schedule", () =>
  assert.equal(
    resolveFestivalTheme(new Date("2026-12-25T00:00:00Z")),
    "royal",
  ));
test("schedule uses Hyderabad local dates and inclusive endpoints", () => {
  const cfg = {
    ...festivalConfig,
    schedule: [{ theme: "diwali", start: "2026-10-01", end: "2026-10-02" }],
  };
  assert.equal(localDateKey(new Date("2026-09-30T19:00:00Z")), "2026-10-01");
  assert.equal(
    resolveFestivalTheme(new Date("2026-09-30T19:00:00Z"), cfg),
    "diwali",
  );
  assert.equal(
    resolveFestivalTheme(new Date("2026-10-02T18:29:00Z"), cfg),
    "diwali",
  );
  assert.equal(
    resolveFestivalTheme(new Date("2026-10-02T18:30:00Z"), cfg),
    "royal",
  );
});
test("fixed override takes precedence; unknown theme safely falls back", () => {
  assert.equal(
    resolveFestivalTheme(new Date(), { ...festivalConfig, fixedTheme: "holi" }),
    "holi",
  );
  assert.equal(
    resolveFestivalTheme(new Date(), {
      ...festivalConfig,
      fixedTheme: "constructor",
      defaultTheme: "missing",
    }),
    "royal",
  );
});
