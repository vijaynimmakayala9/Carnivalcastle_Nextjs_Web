import test from "node:test";
import assert from "node:assert/strict";
import {
  initial,
  normalize,
  reducer,
  today,
  totals,
} from "../src/lib/booking.js";
import {
  flow,
  entryPatch,
  issues,
  includedIds,
} from "../src/lib/unifiedBooking.js";
import { locations, theaters, demo } from "../src/data/site.js";
test("nine steps, no checkout", () => {
  assert.equal(flow.length, 9);
  assert.equal(flow[2][0], "/customer-details");
  assert.equal(flow[8][0], "/bookingsummary");
});
test("entry preserves selections", () => {
  const s = reducer(
    { ...initial, extras: { food: 2 } },
    {
      type: "patch",
      value: entryPatch(new URLSearchParams("plan=Premium&occasion=birthday")),
    },
  );
  assert.equal(s.plan, "Premium");
  assert.equal(s.occasion, "birthday");
  assert.equal(s.extras.food, 2);
  assert.equal(s.entryPoint, "packages");
});
test("customer and occasion validation", () => {
  const s = normalize({
    ...initial,
    location: locations[0].name,
    date: today(),
    theatre: theaters[0].slug,
    slot: demo.slots[0],
    customer: { name: "Demo", phone: "9999999999" },
    occasion: "anniversary",
    person: "A",
    partner: "B",
  });
  assert.deepEqual(issues(s, 8), []);
  assert.ok(issues({ ...s, partner: "" }, 8).length);
});
test("included items not automatically charged and extras additional", () => {
  assert.ok(includedIds("Standard").includes("cake"));
  assert.equal(
    totals({ ...initial, extras: { cake: 1 } }).total - totals(initial).total,
    499,
  );
});
test("changes revoke acceptance", () => {
  assert.equal(
    reducer(
      { ...initial, accepted: true },
      { type: "extra", id: "food", quantity: 1 },
    ).accepted,
    false,
  );
});
