import { demo, occasions, theaters } from "../data/site.js";
import { validate } from "./booking.js";
export const flow = [
  ["/booknow", "Venue"],
  ["/bookingdetails", "Theatre & slot"],
  ["/customer-details", "Customer details"],
  ["/occassions", "Occasion"],
  ["/basicplan", "Package"],
  ["/cakescomponent", "Cake"],
  ["/food", "Food"],
  ["/addonscomponent", "Add-ons"],
  ["/bookingsummary", "Summary"],
];
export const includedIds = (plan) => [
  "fog",
  "photo",
  ...(plan === "Standard" ? ["cake"] : ["custom-cake", "bouquet"]),
];
export function entryPatch(params) {
  const v = { mode: "basic" };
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
      out.push(["10-digit mobile number", "customer-phone", 2]);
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
