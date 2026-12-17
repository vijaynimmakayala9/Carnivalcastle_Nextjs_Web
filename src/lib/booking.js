import { demo, locations, theaters, occasions, site } from "../data/site.js";
import {
  bookingAccount,
  activeOffer,
  discounts,
  normalizeLedger,
  day,
  code,
} from "./bookingPromotions.js";
import { findOffer } from "../data/bookingOffers.js";
import { rewardConfig } from "../data/rewards.js";
export const initial = {
  bookingStep: 0,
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
  bookingType: "normal",
  offerId: "",
  discountMethod: "coupon",
  rewardPoints: 0,
  referral: "",
  accountId: "",
  ledger: [],
  paymentId: "",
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
  return day();
}
const clean = (v) => (typeof v === "string" ? v.slice(0, 160) : "");
// Slot strings remain the stored booking values. The chosen date is the start date.
export function getSlotDetails(slot, offerId) {
  const offer = findOffer(offerId);
  if (!demo.slots.includes(slot) && (!offer || offer.fields.slot !== slot))
    return null;
  if (
    !/^(?:[1-9]|1[0-2]):[0-5]\d [AP]M-(?:[1-9]|1[0-2]):[0-5]\d [AP]M$/.test(
      slot,
    )
  )
    return null;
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
export function slotLabel(slot, offerId) {
  const details = getSlotDetails(slot, offerId);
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
    bookingStep: Number.isInteger(v.bookingStep) ? v.bookingStep : 0,
    location: locations.some((l) => l.name === v.location) ? v.location : "",
    date:
      typeof v.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.date)
        ? v.date
        : "",
    theatre: theaters.some((t) => t.slug === v.theatre) ? v.theatre : "",
    slot: getSlotDetails(v.slot, v.offerId)?.duration === 180 ? v.slot : "",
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
      "hero",
      "coupon",
    ].includes(v.entryPoint)
      ? v.entryPoint
      : "direct",
    entryPage:
      typeof v.entryPage === "string" && /^\/(?!\/)/.test(v.entryPage)
        ? v.entryPage.slice(0, 200)
        : "/booknow",
    bookingType: v.bookingType === "quick" ? "quick" : "normal",
    offerId: clean(v.offerId),
    discountMethod: v.discountMethod === "rewards" ? "rewards" : "coupon",
    rewardPoints:
      v.discountMethod === "rewards"
        ? Math.max(0, Math.floor(Number(v.rewardPoints) || 0))
        : 0,
    referral: code(v.referral),
    accountId: bookingAccount(v.accountId)
      ? v.accountId
      : "",
    ledger: normalizeLedger(v.ledger),
    paymentId: clean(v.paymentId),
    extras,
    coupon: v.discountMethod === "rewards" ? "" : code(v.coupon),
    mode: v.mode === "combo" ? "combo" : "basic",
    status: ["success", "fail"].includes(v.status) ? v.status : "",
  };
}
export function reducer(state, action) {
  if (action.type === "bookingStep")
    return { ...state, bookingStep: action.index };
  if (action.type === "account")
    return normalize({
      ...state,
      accountId: action.id,
      rewardPoints: 0,
      accepted: false,
    });
  if (action.type === "reset")
    return normalize({ accountId: state.accountId, ledger: state.ledger });
  if (action.type === "entry")
    return normalize({
      ...initial,
      accountId: state.accountId,
      ledger: state.ledger,
      ...action.value,
    });
  if (action.type === "settle") {
    if (
      state.status !== "success" ||
      !state.paymentId ||
      !state.accountId ||
      state.ledger.some((r) => r.id === state.paymentId)
    )
      return state;
    const t = totals(state);
    return normalize({
      ...state,
      rewardPoints: 0,
      ledger: [
        ...state.ledger,
        {
          id: state.paymentId,
          accountId: state.accountId,
          earned: Math.floor(t.total * rewardConfig.earnRate),
          redeemed: t.rewardPoints,
          total: t.total,
        },
      ],
    });
  }
  if (action.type === "restore") return normalize(action.value);
  if (action.type === "patch") {
    const value = { ...action.value };
    const o = findOffer(state.offerId);
    if (
      o &&
      value.offerId !== "" &&
      value.offerId !== undefined &&
      value.offerId !== state.offerId
    )
      return state;
    if (o && value.offerId !== "")
      for (const k of o.lockFields || [])
        if (Object.hasOwn(value, k) && value[k] !== state[k]) delete value[k];
    const merged = normalize({
      ...state,
      status: "",
      accepted: false,
      paymentId: "",
      ...value,
    });
    // Ordinary preselection offers may be changed; the coupon is revalidated by pricing.
    if (o && !o.lockFields?.length && !activeOffer(merged)) merged.offerId = "";
    if (state.status === "success" && !Object.hasOwn(value, "status"))
      return state;
    return merged;
  }
  if (action.type === "extra" && state.status !== "success")
    return normalize({
      ...state,
      status: "",
      accepted: false,
      extras: { ...state.extras, [action.id]: action.quantity },
    });
  return state;
}
export function totals(state, date = day()) {
  const v = normalize(state);
  const extras = demo.extras.reduce(
    (sum, e) => sum + e.price * (v.extras[e.id] || 0),
    0,
  );
  const offer = activeOffer(v, date);
  const base =
    offer?.priceAppliesTo === "theatre"
      ? offer.price
      : offer?.priceAppliesTo === "theatre-package"
        ? Math.max(0, offer.price - demo.packages[v.plan])
        : demo.base;
  const plan =
    offer?.priceAppliesTo === "package"
      ? offer.price
      : offer?.priceAppliesTo === "theatre-package"
        ? Math.min(offer.price, demo.packages[v.plan])
        : demo.packages[v.plan];
  const guests = Math.max(0, v.guests - 2) * 199;
  const subtotal = base + plan + extras + guests;
  const d = discounts(v, subtotal, date);
  return {
    base,
    plan,
    extras,
    guests,
    subtotal,
    ...d,
    total: subtotal - d.discount,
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
