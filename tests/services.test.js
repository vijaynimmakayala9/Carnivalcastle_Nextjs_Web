import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  serviceItems,
  serviceFAQs,
  serviceTitle,
  serviceDescription,
} from "../src/components/OurServices/servicesData.js";
import { publicRoutes, bookingRoutes } from "../src/lib/routes.js";
import { services, occasions } from "../src/data/site.js";
const read = (file) => readFileSync(file, "utf8");
const page = read("src/app/services/page.jsx");
const component = read("src/components/OurServices/OurServices.jsx");

test("services page has six unique offerings and valid local assets and destinations", () => {
  assert.deepEqual(
    serviceItems.map(({ id }) => id),
    [
      "screening",
      "photography",
      "food-beverages",
      "celebrations",
      "cakes",
      "bouquets",
    ],
  );
  for (const item of serviceItems) {
    assert.ok(item.description && item.highlights.length === 3);
    assert.ok(
      existsSync(`src/app${item.href}/page.jsx`) ||
        (occasions.some((o) => item.href === `/occasions/${o.slug}`) &&
          existsSync("src/app/occasions/[slug]/page.jsx")),
      item.href,
    );
    if (item.image) {
      assert.ok(existsSync(`public${item.image}`));
      assert.ok(item.alt);
    }
  }
  assert.equal(serviceFAQs.length, 5);
});
test("services is an indexable route and included in sitemap", () => {
  assert.ok(publicRoutes.includes("/services"));
  assert.ok(!bookingRoutes.includes("/services"));
  assert.match(read("src/app/sitemap.js"), /publicRoutes\.map/);
  assert.match(
    page,
    /metadataFor\(serviceTitle, serviceDescription, "\/services", true\)/,
  );
  assert.ok(serviceTitle.includes("Hyderabad"));
  assert.ok(serviceDescription.length <= 160);
  assert.match(page, /openGraph:/);
  assert.match(page, /twitter:/);
});
test("services metadata and visible content have matching structured data and semantic markup", () => {
  for (const type of [
    "Organization",
    "WebPage",
    "BreadcrumbList",
    "ItemList",
    "Service",
  ])
    assert.ok(page.includes(`"@type": "${type}"`));
  assert.match(page, /serviceItems\.map/);
  assert.match(page, /JSON\.stringify\(schema\)\.replace/);
  assert.equal([...component.matchAll(/<h1\b/g)].length, 1);
  assert.match(component, /<details\b/);
  assert.match(component, /<summary\b/);
  assert.match(component, /<FestivalSection/);
  assert.match(component, /<MouseParallax>/);
});
test("desktop, mobile drawer, footer and home link to services", () => {
  const header = read("src/components/Global/Header.jsx");
  assert.match(header, /\["Our Services", "\/services", Sparkles\]/);
  assert.equal([...header.matchAll(/mainLinks\.map/g)].length, 2);
  assert.match(
    read("src/components/Global/Footer.jsx"),
    /name: "Our services", href: "\/services"/,
  );
  assert.match(
    read("src/components/Home/HomeServices.jsx"),
    /href="\/services"/,
  );
  assert.deepEqual(
    services.map(({ href }) => href),
    serviceItems.map(({ id }) => `/services#${id}`),
  );
});
