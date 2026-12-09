import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { occasions } from "../src/data/site.js";
import {
  legacyRoutes,
  publicRoutes,
  bookingRoutes,
} from "../src/lib/routes.js";
const read = (p) => readFileSync(p, "utf8");
test("occasion slugs resolve through one dynamic route with metadata and static params", () => {
  const route = read("src/app/occasions/[slug]/page.jsx");
  for (const o of occasions) {
    assert.equal(legacyRoutes["/" + o.slug], "/occasions/" + o.slug);
    assert.ok(publicRoutes.includes("/occasions/" + o.slug));
    assert.ok(!existsSync("src/app/" + o.slug + "/page.jsx"));
  }
  assert.match(route, /generateStaticParams/);
  assert.match(route, /generateMetadata/);
  assert.match(route, /notFound/);
  assert.ok(bookingRoutes.includes("/occassions"));
});
test("one global package card implementation is used in marketing and booking", () => {
  for (const path of [
    "Home/HomePackages",
    "Packages/Packages",
    "Occasions/OccasionDetail",
    "Global/UnifiedBooking",
  ])
    assert.match(
      read("src/components/" + path + ".jsx"),
      /import PackageCards from ["'](?:@\/components\/Global\/|\.\/)PackageCards["']/,
    );
  const files = readdirSync("src/components", { recursive: true }).filter((p) =>
    p.endsWith(".jsx"),
  );
  assert.equal(
    files.filter((p) =>
      /function PackageCards\(/.test(read("src/components/" + p)),
    ).length,
    1,
  );
  assert.match(
    read("src/components/Global/PackageCards.jsx"),
    /onSelect\(p.title\)/,
  );
});
