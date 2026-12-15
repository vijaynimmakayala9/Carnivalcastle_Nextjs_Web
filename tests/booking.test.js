import test from "node:test";
import assert from "node:assert/strict";
import {
  initial,
  normalize,
  reducer,
  totals,
  getSlotDetails,
  today,
} from "../src/lib/booking.js";
import { flow, entryPatch, issues } from "../src/lib/unifiedBooking.js";
import {
  eligibleCoupons,
  accountInfo,
  activeOffer,
  discounts,
} from "../src/lib/bookingPromotions.js";
import { demo } from "../src/data/site.js";
const state = (v = {}) => normalize({ ...initial, ...v });
const query = (s) => new URLSearchParams(s);
test("eight steps, no food and no separate checkout", () => {
  assert.equal(flow.length, 8);
  assert.equal(flow[6][0], "/addonscomponent");
  assert.equal(flow.at(-1)[0], "/bookingsummary");
  assert.ok(!flow.some(([p]) => ["/food", "/checkout"].includes(p)));
});
test("four standard same-day three-hour slots", () => {
  assert.equal(demo.slots.length, 4);
  for (const slot of demo.slots) {
    assert.equal(getSlotDetails(slot).duration, 180);
    assert.equal(getSlotDetails(slot).overnight, false);
  }
  assert.equal(getSlotDetails("11:00 PM-2:00 AM"), null);
});
test("obsolete food selections and charges removed", () => {
  const s = state({ extras: { food: 2, beverage: 3, cake: 1 } });
  assert.deepEqual(s.extras, { cake: 1 });
  assert.equal(totals(s).extras, 499);
});
test("entry presets from theatre, package and occasion", () => {
  const s = entryPatch(
    query("theatre=iris-theatre&plan=Special&occasion=birthday"),
  );
  assert.equal(s.bookingType, "quick");
  assert.equal(s.theatre, "iris-theatre");
  assert.equal(s.plan, "Special");
  assert.equal(s.occasion, "birthday");
});
test("Iris coupon preselects theatre", () => {
  const s = entryPatch(query("coupon=IRIS100&source=coupon"));
  assert.equal(s.theatre, "iris-theatre");
  assert.equal(s.coupon, "IRIS100");
  assert.equal(s.entryPoint, "coupon");
});
test("fixed campaign price and lock values, no URL price override", () => {
  const s = state(
    entryPatch(query("offer=iris-session&price=1"), "2026-12-15"),
  );
  assert.equal(s.offerId, "iris-session");
  assert.equal(totals(s, "2026-12-15").total, 1999);
  assert.equal(
    reducer(s, { type: "patch", value: { theatre: "royal-theatre" } }).theatre,
    "iris-theatre",
  );
  assert.equal(
    totals({ ...s, coupon: "DEMO300", referral: "FRIEND50" }, "2026-12-15")
      .discount,
    0,
  );
});
test("expired or invalid campaign does not apply", () => {
  assert.equal(
    entryPatch(query("offer=iris-session"), "2026-12-21").offerId,
    undefined,
  );
  assert.equal(activeOffer(state({ offerId: "unknown" })), null);
});
test("matching coupons are dynamically filtered", () => {
  const s = state({
    theatre: "iris-theatre",
    occasion: "birthday",
    plan: "Premium",
  });
  assert.deepEqual(
    eligibleCoupons(s, 4000).map((c) => c.code),
    ["DEMO300", "BDAY500", "ROYAL700", "IRIS100"],
  );
  assert.equal(totals({ ...s, coupon: "IRIS100" }).couponDiscount, 100);
  assert.equal(
    totals({ ...s, theatre: "royal-theatre", coupon: "IRIS100" })
      .couponDiscount,
    0,
  );
});
test("coupon and reward points never combine", () => {
  const s = state({
    accountId: "returning",
    discountMethod: "rewards",
    coupon: "DEMO300",
    rewardPoints: 200,
  });
  assert.equal(s.coupon, "");
  assert.equal(totals(s).couponDiscount, 0);
  assert.equal(totals(s).rewardDiscount, 200);
  assert.equal(
    totals({ ...s, discountMethod: "coupon", coupon: "DEMO300" })
      .rewardDiscount,
    0,
  );
});
test("guest and first-time user cannot redeem, returning balance capped", () => {
  for (const id of ["", "new"])
    assert.equal(
      totals(
        state({ accountId: id, discountMethod: "rewards", rewardPoints: 100 }),
      ).rewardDiscount,
      0,
    );
  assert.equal(
    totals(
      state({
        accountId: "returning",
        discountMethod: "rewards",
        rewardPoints: 9999,
      }),
    ).rewardPoints,
    500,
  );
});
test("referral self redemption denied and discount capped", () => {
  assert.equal(
    totals(state({ accountId: "new", referral: "CASTLE-NEW" }))
      .referralDiscount,
    0,
  );
  assert.equal(totals(state({ referral: "FRIEND50" })).referralDiscount, 50);
  assert.equal(
    discounts({ coupon: "DEMO300", referral: "FRIEND50" }, 20).discount,
    20,
  );
});
test("login preserves booking and account history", () => {
  const s = state({
    theatre: "iris-theatre",
    date: "2099-01-01",
    occasion: "birthday",
    extras: { cake: 2 },
    offerId: "iris-coupon",
  });
  const restored = reducer(reducer(s, { type: "account", id: "returning" }), {
    type: "restore",
    value: reducer(s, { type: "account", id: "returning" }),
  });
  for (const k of ["theatre", "date", "occasion", "offerId"])
    assert.equal(restored[k], s[k]);
  assert.deepEqual(restored.extras, s.extras);
  assert.equal(accountInfo(restored).points, 500);
});
test("successful payment earns points once, failed payment does not", () => {
  let s = state({ accountId: "new", status: "success", paymentId: "first" });
  s = reducer(s, { type: "settle" });
  assert.equal(accountInfo(s).completed, 1);
  assert.ok(accountInfo(s).points > 0);
  assert.deepEqual(reducer(s, { type: "settle" }), s);
  const next = reducer(s, { type: "reset" });
  assert.equal(accountInfo(next).completed, 1);
  assert.ok(
    totals({ ...next, discountMethod: "rewards", rewardPoints: 10 })
      .rewardPoints > 0,
  );
  const failed = reducer(
    { ...next, status: "fail", paymentId: "fail" },
    { type: "settle" },
  );
  assert.equal(accountInfo(failed).completed, 1);
});
test("new entry resets stale discounts but preserves account and ledger", () => {
  const s = state({
    accountId: "returning",
    coupon: "DEMO300",
    referral: "FRIEND50",
    date: "2099-01-01",
  });
  const n = reducer(s, {
    type: "entry",
    value: entryPatch(query("plan=Special")),
  });
  assert.equal(n.plan, "Special");
  assert.equal(n.date, "");
  assert.equal(n.coupon, "");
  assert.equal(n.accountId, "returning");
});
test("summary validates all required fields", () => {
  assert.ok(issues(state(), 7).length > 0);
  const s = state({
    location: "Gachibowli",
    date: "2099-01-01",
    theatre: "iris-theatre",
    slot: demo.slots[0],
    customer: { name: "Preview Guest", phone: "9999999999", email: "" },
    occasion: "birthday",
    person: "Friend",
  });
  assert.deepEqual(issues(s, 7), []);
});
