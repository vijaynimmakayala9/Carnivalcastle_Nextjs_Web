import { test } from "node:test";
import assert from "node:assert/strict";
import {
  initial,
  normalize,
  reducer,
  totals,
  validate,
  today,
} from "../src/lib/booking.js";
import { locations, theaters, occasions, demo } from "../src/data/site.js";
test("base demo estimate", () => {
  assert.equal(totals(initial).total, demo.base + demo.packages.Standard);
});
test("add-ons, guests and coupon calculated accurately", () => {
  const t = totals({
    ...initial,
    guests: 4,
    plan: "Premium",
    extras: { cake: 2, food: 3 },
    coupon: " demo300 ",
  });
  assert.equal(
    t.total,
    demo.base + demo.packages.Premium + 398 + 998 + 897 - 300,
  );
});
test("invalid coupon has no discount", () =>
  assert.equal(totals({ ...initial, coupon: "INVALID" }).discount, 0));
test("corrupt state normalized", () => {
  const v = normalize({
    guests: 999,
    plan: "bogus",
    location: "unknown",
    extras: { cake: -1, food: 100, unknown: 4 },
    slot: "invalid",
  });
  assert.equal(v.guests, 20);
  assert.equal(v.plan, "Standard");
  assert.equal(v.location, "");
  assert.equal(v.slot, "");
  assert.deepEqual(v.extras, { food: 10 });
});
test("malformed storage values are safe", () => {
  for (const input of [
    null,
    undefined,
    [],
    3,
    "x",
    { plan: { toString: null }, extras: { cake: "bad" } },
  ])
    assert.doesNotThrow(() => normalize(input));
});
test("complete booking validation", () => {
  assert.deepEqual(validate(initial, "complete"), [
    "location",
    "valid date",
    "theatre",
    "time slot",
    "occasion",
  ]);
  const s = {
    ...initial,
    location: locations[0].name,
    date: today(),
    theatre: theaters[0].slug,
    slot: demo.slots[0],
    occasion: occasions[0].slug,
  };
  assert.deepEqual(validate(s, "complete"), []);
});
test("past and impossible dates rejected", () => {
  for (const date of ["2000-01-01", "9999-02-31", "9999-19-01"])
    assert.ok(
      validate({ ...initial, date }, "location").includes("valid date"),
    );
});
test("reducer adds and removes extras without mutation", () => {
  const next = reducer(initial, { type: "extra", id: "cake", quantity: 2 });
  assert.equal(next.extras.cake, 2);
  assert.deepEqual(initial.extras, {});
  assert.deepEqual(
    reducer(next, { type: "extra", id: "cake", quantity: 0 }).extras,
    {},
  );
});
test("reset clears demo status and choices", () =>
  assert.deepEqual(
    reducer(
      { ...initial, status: "success", coupon: "DEMO300" },
      { type: "reset" },
    ),
    initial,
  ));
