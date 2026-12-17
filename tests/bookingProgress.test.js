import test from "node:test";
import assert from "node:assert/strict";
import { normalize, reducer, today } from "../src/lib/booking.js";
import { bookingProgress } from "../src/lib/unifiedBooking.js";
import { demo, locations, theaters } from "../src/data/site.js";

const venue = { location: locations[0].name, date: today() };
const draft = normalize({
  ...venue, theatre: theaters[0].slug, slot: demo.slots[0],
  customer: { name: "Guest", phone: "9000000000" },
  occasion: "birthday", person: "Guest",
});

test("empty and completed bookings have no progress card", () => {
  assert.equal(bookingProgress(normalize()), null);
  assert.equal(bookingProgress({ ...draft, status: "success" }), null);
});

test("continue at the first missing detail or saved optional step", () => {
  assert.equal(bookingProgress(normalize(venue)).href, "/bookingdetails");
  assert.equal(bookingProgress(draft).href, "/basicplan");
  const saved = reducer(draft, { type: "bookingStep", index: 6 });
  assert.equal(bookingProgress(normalize(saved)).href, "/addonscomponent");
  assert.equal(bookingProgress({ ...saved, date: "2000-01-01" }).href, "/booknow");
  assert.equal(bookingProgress(reducer(saved, { type: "reset" })), null);
});

test("quick bookings and payment retries resume in the summary", () => {
  const quick = bookingProgress(normalize({ bookingType: "quick", ...venue }));
  assert.equal(quick.index, 1);
  assert.equal(quick.href, "/bookingsummary");
  const failed = bookingProgress({ ...draft, status: "fail" });
  assert.equal(failed.retry, true);
  assert.equal(failed.href, "/bookingsummary");
});
