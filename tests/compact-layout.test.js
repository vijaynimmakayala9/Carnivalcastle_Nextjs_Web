import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
const read = (p) => readFileSync(p, "utf8");
test("shared logo loader is wired to route loading and booking readiness", () => {
  assert.ok(existsSync("public/images/logo.webp"));
  assert.match(read("src/app/loading.jsx"), /LogoLoader/);
  assert.match(
    read("src/components/Global/LogoLoader.jsx"),
    /motion-safe:animate-spin/,
  );
  const pages = readdirSync("src/components", { recursive: true })
    .filter((p) => p.endsWith(".jsx"))
    .map((p) => read("src/components/" + p))
    .filter((s) => s.includes("const flows ="));
  assert.equal(pages.length, 14);
  for (const s of pages) {
    assert.match(s, /LogoLoader label=/);
    assert.match(s, /RoyalBookingProgress flow=/);
  }
});
test("booking navigation exposes current step and only earlier steps link", () => {
  const s = read("src/components/Global/RoyalBookingProgress.jsx");
  assert.match(s, /aria-label="Booking breadcrumb"/);
  assert.match(s, /aria-current="page"/);
  assert.match(s, /aria-current=\{i===index\?"step":undefined\}/);
  assert.match(s, /i<index\?<Link href=\{url\}/);
});
