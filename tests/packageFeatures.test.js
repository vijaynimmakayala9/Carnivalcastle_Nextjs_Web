import test from "node:test";
import assert from "node:assert/strict";
import { packages } from "../src/data/packages.js";
import { readFileSync } from "node:fs";

test("all three packages provide unique key features drawn from existing inclusions", () => {
  assert.deepEqual(
    packages.map((p) => p.title),
    ["Standard", "Special", "Premium"],
  );
  for (const p of packages) {
    assert.ok(p.features.length >= 5);
    assert.equal(new Set(p.features).size, p.features.length);
    assert.ok(
      p.features.every((feature) => p.includes.includes(feature)),
      p.title,
    );
  }
});
test("features are rendered by shared cards, without replacing the inclusion grid", () => {
  const component = readFileSync(
    new URL("../src/components/Global/PackageCards.jsx", import.meta.url),
    "utf8",
  );
  assert.ok(component.includes("p.features.map"));
  assert.ok(component.includes("p.includes.map"));
  assert.ok(component.includes("/bookingsummary?plan="));
});
