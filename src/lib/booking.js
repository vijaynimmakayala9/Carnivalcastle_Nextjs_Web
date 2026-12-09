import { demo, locations, theaters, occasions, site } from "../data/site.js";
export const initial = {
  location: "",
  date: "",
  theatre: "",
  slot: "",
  guests: 2,
  occasion: "",
  plan: "Standard",
  extras: {},
  coupon: "",
  mode: "basic",
  status: "",
  customer: { name: "", phone: "", email: "" },
  person: "",
  partner: "",
  accepted: false,
  entryPoint: "direct",
  entryPage: "/booknow",
  websiteName: site.name,
  websiteDomain: new URL(site.url).hostname,
  bookingSource: "website",
};
export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const clean = (v) => (typeof v === "string" ? v.slice(0, 160) : "");
// Slot strings remain the stored booking values. The chosen date is the start date.
export function getSlotDetails(slot) {
  if (!demo.slots.includes(slot)) return null;
  const [start, end] = slot.split("-");
  const minutes = (time) => {
    const [clock, period] = time.split(" ");
    const [hour, minute] = clock.split(":").map(Number);
    return (hour % 12) * 60 + minute + (period === "PM" ? 720 : 0);
  };
  const from = minutes(start),
    to = minutes(end);
  const overnight = to < from;
  return {
    start,
    end,
    overnight,
    duration: to - from + (overnight ? 1440 : 0),
  };
}
export function slotLabel(slot) {
  const details = getSlotDetails(slot);
  return details
    ? `${details.start} – ${details.end}${details.overnight ? " (next day)" : ""}`
    : "";
}
export function normalize(value = {}) {
  const v = value && typeof value === "object" ? value : {};
  const extras = Object.fromEntries(
    demo.extras
      .map((e) => [
        e.id,
        Math.max(0, Math.min(10, Math.floor(Number(v.extras?.[e.id]) || 0))),
      ])
      .filter(([, q]) => q),
  );
  return {
    ...initial,
    location: locations.some((l) => l.name === v.location) ? v.location : "",
    date:
      typeof v.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.date)
        ? v.date
        : "",
    theatre: theaters.some((t) => t.slug === v.theatre) ? v.theatre : "",
    slot: demo.slots.includes(v.slot) ? v.slot : "",
    guests: Math.max(1, Math.min(20, Math.floor(Number(v.guests) || 2))),
    occasion: occasions.some((o) => o.slug === v.occasion) ? v.occasion : "",
    plan:
      typeof v.plan === "string" && Object.hasOwn(demo.packages, v.plan)
        ? v.plan
        : "Standard",
    customer: {
      name: clean(v.customer?.name),
      phone: clean(v.customer?.phone),
      email: clean(v.customer?.email),
    },
    person: clean(v.person),
    partner: clean(v.partner),
    accepted: v.accepted === true,
    entryPoint: [
      "direct",
      "occasion",
      "packages",
      "theatre",
      "addons",
    ].includes(v.entryPoint)
      ? v.entryPoint
      : "direct",
    entryPage:
      typeof v.entryPage === "string" && /^\/(?!\/)/.test(v.entryPage)
        ? v.entryPage.slice(0, 200)
        : "/booknow",
    extras,
    coupon: typeof v.coupon === "string" ? v.coupon.slice(0, 30) : "",
    mode: v.mode === "combo" ? "combo" : "basic",
    status: ["success", "fail"].includes(v.status) ? v.status : "",
  };
}
export function reducer(state, action) {
  if (action.type === "reset") return { ...initial };
  if (action.type === "restore") return normalize(action.value);
  if (action.type === "patch")
    return normalize({
      ...state,
      status: "",
      accepted: false,
      ...action.value,
    });
  if (action.type === "extra")
    return normalize({
      ...state,
      status: "",
      accepted: false,
      extras: { ...state.extras, [action.id]: action.quantity },
    });
  return state;
}
export function totals(state) {
  const v = normalize(state);
  const extras = demo.extras.reduce(
    (sum, e) => sum + e.price * (v.extras[e.id] || 0),
    0,
  );
  const base = demo.base;
  const plan = demo.packages[v.plan];
  const guests = Math.max(0, v.guests - 2) * 199;
  const subtotal = base + plan + extras + guests;
  const discount =
    v.coupon.trim().toUpperCase() === demo.coupon
      ? Math.min(demo.discount, subtotal)
      : 0;
  return {
    base,
    plan,
    extras,
    guests,
    subtotal,
    discount,
    total: subtotal - discount,
  };
}
export function validate(state, stage) {
  const v = normalize(state);
  const missing = [];
  if (!v.location) missing.push("location");
  if (
    !v.date ||
    v.date < today() ||
    !Number.isFinite(Date.parse(v.date)) ||
    new Date(v.date + "T00:00:00Z").toISOString().slice(0, 10) !== v.date
  )
    missing.push("valid date");
  if (stage !== "location") {
    if (!v.theatre) missing.push("theatre");
    if (!v.slot) missing.push("time slot");
  }
  if (stage === "complete" && !v.occasion) missing.push("occasion");
  return missing;
}
export const money = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
