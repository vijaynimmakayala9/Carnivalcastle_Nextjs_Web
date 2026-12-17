import { coupons } from "../data/coupons.js";
import { findOffer } from "../data/bookingOffers.js";
import { previewAccounts, rewardConfig } from "../data/rewards.js";
import { referrals } from "../data/referrals.js";
export const code = (v) =>
  typeof v === "string" ? v.trim().toUpperCase().slice(0, 30) : "";
export const day = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
export const matchesFields = (fields = {}, state) =>
  Object.entries(fields).every(([key, value]) =>
    Array.isArray(value) ? value.includes(state[key]) : state[key] === value,
  );
export function activeOffer(state, date = day()) {
  const o = findOffer(state.offerId);
  return o &&
    (!o.fields.date || o.fields.date >= date) &&
    (!o.start || date >= o.start) &&
    (!o.end || date <= o.end) &&
    matchesFields(o.fields, state)
    ? o
    : null;
}
export function eligibleCoupons(state, subtotal, date = day()) {
  const o = activeOffer(state, date);
  return coupons.filter(
    (c) =>
      c.enabled !== false &&
      o?.allowCoupon !== false &&
      (!c.start || date >= c.start) &&
      (!c.end || date <= c.end) &&
      subtotal >= (c.minSubtotal || 0) &&
      matchesFields(c.fields, state),
  );
}
export function bookingAccount(id) {
  if (typeof id === "string" && /^wa_[a-f0-9]{32}$/.test(id))
    return { id, name: "WhatsApp user", points: 0, completed: 0,
      referral: "CASTLE-" + id.slice(3, 11).toUpperCase() };
  return previewAccounts.find((a) => a.id === id);
}
export function accountInfo(state) {
  const a = bookingAccount(state.accountId);
  if (!a) return null;
  const records = (state.ledger || []).filter((r) => r.accountId === a.id);
  return {
    ...a,
    completed: a.completed + records.length,
    points: Math.max(
      0,
      a.points + records.reduce((n, r) => n + r.earned - r.redeemed, 0),
    ),
    records,
  };
}
export function discounts(state, subtotal, date = day()) {
  const offer = activeOffer(state, date),
    account = accountInfo(state);
  const c =
    state.discountMethod === "rewards"
      ? null
      : eligibleCoupons(state, subtotal, date).find(
          (c) => c.code === code(state.coupon),
        );
  const couponDiscount = c
    ? Math.min(subtotal, c.amount ?? Math.floor((subtotal * c.percent) / 100))
    : 0;
  const requested = Math.max(0, Math.floor(Number(state.rewardPoints) || 0));
  const rewardPoints =
    state.discountMethod === "rewards" &&
    offer?.allowRewards !== false &&
    account &&
    account.completed >= rewardConfig.minimumCompletedBookings &&
    requested >= rewardConfig.minRedeem
      ? Math.min(
          requested,
          account.points,
          rewardConfig.maxRedeem,
          Math.floor(subtotal / rewardConfig.rupeesPerPoint),
        )
      : 0;
  const rewardDiscount = rewardPoints * rewardConfig.rupeesPerPoint;
  const referral = referrals.find(
    (r) => r.code === code(state.referral) && r.owner !== state.accountId,
  );
  const referralDiscount =
    referral &&
    offer?.allowReferral !== false &&
    (!couponDiscount || rewardConfig.referralWithCoupon) &&
    (!rewardDiscount || rewardConfig.referralWithRewards)
      ? Math.min(subtotal - couponDiscount - rewardDiscount, referral.amount)
      : 0;
  return {
    couponDiscount,
    rewardDiscount,
    rewardPoints,
    referralDiscount,
    discount: couponDiscount + rewardDiscount + referralDiscount,
  };
}
export function normalizeLedger(value) {
  return Array.isArray(value)
    ? value
        .filter(
          (r) =>
            r &&
            typeof r.id === "string" &&
            bookingAccount(r.accountId) &&
            Number.isInteger(r.earned) &&
            r.earned >= 0 &&
            Number.isInteger(r.redeemed) &&
            r.redeemed >= 0,
        )
        .slice(-100)
        .filter((r, i, a) => a.findIndex((x) => x.id === r.id) === i)
        .map((r) => ({
          id: r.id,
          accountId: r.accountId,
          earned: r.earned,
          redeemed: r.redeemed,
          total: Math.max(0, Number(r.total) || 0),
        }))
    : [];
}
