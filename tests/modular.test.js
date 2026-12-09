import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
test("all 35 route patterns import their own page module", () => {
  const pages = readdirSync("src/app", { recursive: true }).filter((p) =>
    p.endsWith("page.jsx"),
  );
  assert.equal(pages.length, 35);
  const modules = new Set();
  for (const p of pages) {
    const s = readFileSync("src/app/" + p, "utf8");
    const m = s.match(/from ["']@\/components\/([^"']+)["']/);
    assert.ok(m, p);
    assert.ok(existsSync("src/components/" + m[1] + ".jsx"), p);
    modules.add(m[1]);
  }
  assert.equal(modules.size, 35);
});
test("legacy common UI and page dispatchers are removed", () => {
  for (const f of ["UI", "Marketing", "Booking", "InteractiveContent"])
    assert.ok(!existsSync("src/components/" + f + ".jsx"));
});
test("home has thirteen independent section modules", () => {
  assert.equal(
    readdirSync("src/components/Home").filter(
      (x) => x.startsWith("Home") && x !== "Home.jsx",
    ).length,
    13,
  );
});
