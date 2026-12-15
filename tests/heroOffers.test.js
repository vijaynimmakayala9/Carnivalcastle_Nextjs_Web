import test from "node:test";
import assert from "node:assert/strict";
import { getHomeHeroes, homeHeroes } from "../src/data/homeHeroes.js";
import { findOffer } from "../src/data/bookingOffers.js";
import { entryPatch } from "../src/lib/unifiedBooking.js";
import { normalize, totals, reducer } from "../src/lib/booking.js";
import { demo } from "../src/data/site.js";
const date = "2026-12-15";
const banners = () => getHomeHeroes(date);
const select = (id) => banners().find((h) => h.id === id);
const selection = (h) =>
  entryPatch(new URL(h.href, "https://carnivalcastle.com").searchParams, date);
test("original seven banners retained, five promotions prioritised after welcome", () => {
  const b = banners();
  assert.equal(b.length, 12);
  assert.equal(b[0].id, "welcome");
  assert.equal(b.slice(1, 6).filter((h) => h.promo).length, 5);
  assert.equal(getHomeHeroes().length, 7);
  assert.equal(new Set(homeHeroes.map((h) => h.id)).size, homeHeroes.length);
});
test("every promotion uses a configured Quick Booking offer, no URL price", () => {
  for (const h of banners().filter((h) => h.promo)) {
    const url = new URL(h.href, "https://carnivalcastle.com");
    assert.equal(url.pathname, "/bookingsummary");
    assert.ok(!url.searchParams.has("price"));
    assert.equal(h.buttons[0].href, h.href);
    const v = selection(h);
    assert.equal(v.bookingType, "quick");
    assert.equal(v.entryPoint, "hero");
    assert.deepEqual(v.offerId, h.booking.offer);
    for (const [k, value] of Object.entries(findOffer(v.offerId).fields))
      assert.equal(v[k], value);
  }
});
test("Iris session uses valid three-hour slot and fixed theatre plus package price", () => {
  const h = select("iris-session-offer"),
    s = normalize(selection(h));
  assert.ok(h.highlight.includes("1,999"));
  assert.ok(h.promo.details.some((d) => d.label === "20 Dec 2026"));
  assert.equal(s.slot, demo.slots[0]);
  assert.equal(totals(s, date).total, 1999);
  assert.equal(
    reducer(s, { type: "patch", value: { date: "2026-12-21" } }).date,
    s.date,
  );
});
test("birthday and Iris coupon display and calculations match existing configuration", () => {
  for (const [id, amount, code] of [
    ["birthday-quick", 500, "BDAY500"],
    ["iris-coupon-quick", 100, "IRIS100"],
  ]) {
    const h = select(id),
      s = normalize(selection(h));
    assert.equal(s.coupon, code);
    assert.equal(totals(s, date).couponDiscount, amount);
    assert.ok(h.highlight.includes(String(amount)));
  }
});
test("Special package preselection and estimate are consistent with package data", () => {
  const h = select("package-quick"),
    s = normalize(selection(h));
  assert.equal(s.plan, "Special");
  assert.equal(totals(s, date).plan, demo.packages.Special);
  assert.ok(
    h.description.includes(demo.packages.Special.toLocaleString("en-IN")),
  );
});
test("combined campaign preselects all fields and uses existing included bouquet without extra charge", () => {
  const h = select("anniversary-combined"),
    s = normalize(selection(h));
  assert.equal(s.theatre, "iris-theatre");
  assert.equal(s.occasion, "anniversary");
  assert.equal(s.plan, "Special");
  assert.equal(s.coupon, "IRIS100");
  assert.deepEqual(s.extras, {});
  assert.equal(totals(s, date).extras, 0);
  assert.equal(totals(s, date).couponDiscount, 100);
  assert.equal(
    totals(
      {
        ...s,
        discountMethod: "rewards",
        accountId: "returning",
        rewardPoints: 100,
      },
      date,
    ).couponDiscount,
    0,
  );
});
test("expired session banner is hidden but normal hero and evergreen promotions remain", () => {
  const b = getHomeHeroes("2026-12-21");
  assert.ok(!b.some((h) => h.id === "iris-session-offer"));
  assert.ok(b.some((h) => h.id === "welcome"));
  assert.ok(b.some((h) => h.id === "iris-coupon-quick"));
});
