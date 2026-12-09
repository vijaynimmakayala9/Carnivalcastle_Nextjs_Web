import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import {
  legacyRoutes,
  publicRoutes,
  bookingRoutes,
} from "../src/lib/routes.js";
import { gallery, videos, occasions } from "../src/data/site.js";
const exists = (route) =>
  existsSync("src/app" + (route === "/" ? "" : route) + "/page.jsx") ||
  (occasions.some((o) => route === `/occasions/${o.slug}`) &&
    existsSync("src/app/occasions/[slug]/page.jsx"));
test("all 37 original route patterns mapped to page files", () => {
  const original = [
    "/",
    "/Terms",
    "/about",
    "/Reviews",
    "/enquiry",
    "/gallery",
    "/locations",
    "/theaters/[slug]",
    "/booknow",
    "/Checkout",
    "/RefundPolicy",
    "/PrivacyPolicy",
    "/BookingDetails",
    "/Faqs",
    "/addons",
    "/Basicplan",
    "/Occassions",
    "/CakesComponent",
    "/AddOnscomponent",
    "/BookingSummary",
    "/ComboForm",
    "/ComboOccassions",
    "/ComboPlans",
    "/ComboBooking",
    "/Food",
    "/payment-success",
    "/payment-processing",
    "/payment-fail",
    "/profile",
    "/blogs",
    "/blogs/[slug]",
    "/packages",
    "/kids",
    "/anniversary",
    "/bride-to-be",
    "/birthday",
    "/proposals",
  ];
  assert.equal(original.length, 37);
  for (const route of original)
    assert.ok(exists(legacyRoutes[route] || route), route);
});
test("no duplicate or self-redirects", () => {
  for (const [source, destination] of Object.entries(legacyRoutes)) {
    assert.notEqual(source, destination);
    assert.equal(legacyRoutes[destination], undefined);
    assert.ok(exists(destination));
  }
});
test("sitemap includes only indexable pages", () => {
  for (const route of publicRoutes) {
    assert.ok(exists(route));
    assert.ok(!bookingRoutes.includes(route));
    assert.ok(
      ![
        "/profile",
        "/blogs",
        "/reviews",
        "/terms",
        "/privacy-policy",
        "/refund-policy",
      ].includes(route),
    );
  }
});
test("all referenced local image and video files exist", () => {
  for (const path of [
    ...gallery,
    ...videos.map((v) => v.src),
    ...occasions.map((o) => o.image),
    "/images/logo.webp",
    "/images/a2.webp",
  ])
    assert.ok(existsSync("public" + path), path);
});
test("no legacy dependencies or external business calls in source (remote media allowed)", () => {
  const files = readdirSync("src", { recursive: true }).filter((p) =>
    /\.(jsx?|css)$/.test(p),
  );
  for (const f of files) {
    const text = readFileSync("src/" + f, "utf8");
    assert.doesNotMatch(
      text,
      /\b(?:axios\s*\.|fetch\s*\(|XMLHttpRequest\b|react-router-dom|bootstrap\/|razorpay\.com)/i,
      f,
    );
  }
});
