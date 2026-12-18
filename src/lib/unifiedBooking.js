import { demo, occasions, theaters } from "../data/site.js";
import { findOffer } from "../data/bookingOffers.js";
import { coupons } from "../data/coupons.js";
import { day } from "./bookingPromotions.js";
import { validate } from "./booking.js";
export const flow = [
  ["/booknow", "Venue"],
  ["/bookingdetails", "Theatre & slot"],
  ["/customer-details", "Customer details"],
  ["/occassions", "Occasion"],
  ["/basicplan", "Package"],
  ["/cakescomponent", "Cake"],
  ["/addonscomponent", "Add-ons"],
  ["/bookingsummary", "Summary"],
];
export function bookingProgress(state) {
  if (state.status === "success") return null;
  const quick = state.bookingType === "quick";
  const started = quick || state.location || state.date || state.theatre ||
    state.slot || state.occasion || state.person || state.customer.name ||
    state.customer.phone || state.customer.email || state.guests !== 2 ||
    state.plan !== "Standard" || Object.keys(state.extras).length;
  if (!started) return null;

  const summary = flow.length - 1;
  const missing = issues(state, summary)[0];
  // Package defaults and optional extras cannot tell us which step was visited.
  const index = missing?.[2] ?? (quick || state.status === "fail"
    ? summary
    : Math.min(summary, Math.max(4, state.bookingStep ?? 0)));
  return {
    index,
    href: flow[quick ? summary : index][0],
    label: flow[index][1],
    retry: state.status === "fail" && !missing,
  };
}

export const includedIds = (plan) => [
  "fog",
  "photo",
  ...(plan === "Standard" ? ["cake"] : ["custom-cake", "bouquet"]),
];
export function entryPatch(params, date = day()) {
  const v = { mode: "basic", bookingType: "quick" };
  const plan = params.get("plan"),
    theatre = params.get("theatre"),
    occasion = params.get("occasion"),
    source = params.get("source");
  if (Object.hasOwn(demo.packages, plan || "")) {
    v.plan = plan;
    v.entryPoint = "packages";
    v.entryPage = "/packages";
  }
  if (theaters.some((t) => t.slug === theatre)) {
    v.theatre = theatre;
    v.slot = "";
    v.entryPoint = "theatre";
    v.entryPage = "/theaters/" + theatre;
  }
  if (occasions.some((o) => o.slug === occasion)) {
    v.occasion = occasion;
    v.person = "";
    v.partner = "";
    v.entryPoint = "occasion";
    v.entryPage = "/occasions/" + occasion;
  }
  if (plan && Object.hasOwn(demo.packages, plan)) {
    v.entryPoint = "packages";
    v.entryPage = occasion ? "/occasions/" + occasion : "/packages";
  }
  if (source === "addons") {
    v.entryPoint = "addons";
    v.entryPage = "/addons";
  }
  const coupon = coupons.find(
    (c) =>
      c.enabled !== false && c.code === params.get("coupon")?.toUpperCase(),
  );
  if (coupon) {
    v.coupon = coupon.code;
    for (const [k, val] of Object.entries(coupon.fields || {}))
      if (typeof val === "string") v[k] = val;
    v.entryPoint = "coupon";
    v.entryPage = "/";
  }
  const offer = findOffer(params.get("offer"));
  if (
    offer &&
    (!offer.fields.date || offer.fields.date >= date) &&
    (!offer.start || date >= offer.start) &&
    (!offer.end || date <= offer.end)
  ) {
    Object.assign(v, offer.fields, {
      offerId: offer.id,
      entryPoint: "hero",
      entryPage: "/",
    });
    if (offer.coupon) v.coupon = offer.coupon;
    if (offer.extras) v.extras = offer.extras;
  }
  if (source === "hero") {
    v.entryPoint = "hero";
    v.entryPage = "/";
  }
  return v;
}
export function issues(s, index) {
  const out = validate(s, index === 0 ? "location" : "theatre").map((x) => [
    x,
    x === "location"
      ? "location"
      : x === "valid date"
        ? "date"
        : x === "theatre"
          ? "theatre"
          : "slot",
    x === "location" || x === "valid date" ? 0 : 1,
  ]);
  if (index >= 2) {
    if (!s.customer.name.trim())
      out.push(["customer name", "customer-name", 2]);
    if (!/^\d{10}$/.test(s.customer.phone.trim()))
      out.push(["10-digit WhatsApp number", "customer-phone", 2]);
    if (
      s.customer.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.customer.email)
    )
      out.push(["valid email", "customer-email", 2]);
  }
  if (index >= 3) {
    if (!s.occasion) out.push(["occasion", "occasion", 3]);
    if (!s.person.trim()) out.push(["celebration name", "person", 3]);
    if (s.occasion === "anniversary" && !s.partner.trim())
      out.push(["second partner name", "partner", 3]);
  }
  return out;
}
