"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Ticket, Coins, Gift, X, Check } from "lucide-react";
import { totals, money } from "@/lib/booking";
import {
  eligibleCoupons,
  accountInfo,
  activeOffer,
  code,
} from "@/lib/bookingPromotions";
import { rewardConfig } from "@/data/rewards";
import { referrals } from "@/data/referrals";
export default function BookingDiscounts({ state, patch }) {
  const dialog = useRef(null),
    trigger = useRef(null);
  const [coupon, setCoupon] = useState(state.coupon),
    [referral, setReferral] = useState(state.referral),
    [points, setPoints] = useState(String(state.rewardPoints || "")),
    [message, setMessage] = useState("");
  const t = totals(state),
    account = accountInfo(state),
    offer = activeOffer(state);
  const available = eligibleCoupons(state, t.subtotal);
  const max =
    account &&
    account.completed >= rewardConfig.minimumCompletedBookings &&
    offer?.allowRewards !== false
      ? Math.min(
          account.points,
          rewardConfig.maxRedeem,
          Math.floor(t.subtotal / rewardConfig.rupeesPerPoint),
        )
      : 0;
  useEffect(() => {
    setCoupon(state.coupon);
    setReferral(state.referral);
    setPoints(String(state.rewardPoints || ""));
  }, [state.coupon, state.referral, state.rewardPoints]);
  function apply(c) {
    if (!available.some((x) => x.code === code(c))) {
      setMessage(
        "This coupon does not match your booking or is no longer available.",
      );
      return;
    }
    patch({ discountMethod: "coupon", coupon: code(c), rewardPoints: 0 });
    setMessage("Coupon applied.");
    dialog.current?.close();
  }
  return (
    <section id="booking-discounts" className="cc-discounts space-y-3">
      <h2 className="cc-step-heading">Offers, referrals & rewards</h2>
      <p className="text-sm text-secondary-text">
        Choose one: a coupon or reward points. Changing methods removes the
        previous redemption.
      </p>
      <div className="grid grid-cols-2 gap-2">
        {[
          ["coupon", "Apply coupon", Ticket],
          ["rewards", "Redeem points", Coins],
        ].map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            aria-pressed={state.discountMethod === id}
            disabled={
              id === "coupon"
                ? offer?.allowCoupon === false
                : offer?.allowRewards === false
            }
            className="cc-discount-choice"
            onClick={() => {
              if (state.discountMethod !== id) {
                patch({ discountMethod: id, coupon: "", rewardPoints: 0 });
                setMessage("Discount method changed.");
              }
            }}
          >
            <Icon size={22} />
            <b>{label}</b>
          </button>
        ))}
      </div>
      {state.discountMethod === "coupon" ? (
        <div className="cc-discount-box space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <b>Available coupons</b>
              <p className="text-xs text-secondary-text">
                {available.length} matching your selections
              </p>
            </div>
            <button
              ref={trigger}
              type="button"
              className="cc-gold-button"
              onClick={() => dialog.current?.showModal()}
            >
              View all
            </button>
          </div>
          <label className="cc-unified-field">
            Coupon code
            <input
              value={coupon}
              onChange={(e) => setCoupon(e.target.value.toUpperCase())}
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="cc-gold-button"
              disabled={!coupon.trim()}
              onClick={() => apply(coupon)}
            >
              Apply
            </button>
            {state.coupon && (
              <button
                type="button"
                className="cc-back-button"
                onClick={() => patch({ coupon: "" })}
              >
                Remove
              </button>
            )}
          </div>
          {state.coupon && (
            <p role="status" className="text-sm">
              {t.couponDiscount
                ? `${state.coupon} applied · ${money(t.couponDiscount)} saved`
                : "Selected coupon is not eligible for the current booking."}
            </p>
          )}
        </div>
      ) : (
        <div className="cc-discount-box space-y-2">
          {!account ? (
            <>
              <b>Sign in to redeem reward points</b>
              <p className="text-sm">Your booking will be preserved.</p>
              <Link className="cc-gold-button" href="/login?return=booking">
                Continue to sign in
              </Link>
            </>
          ) : (
            <>
              <b>{account.points} available points</b>
              <p className="text-sm">
                {account.completed
                  ? `${account.completed} completed preview booking(s) · ${money(rewardConfig.rupeesPerPoint)} per point`
                  : "Rewards can be redeemed from your second booking onwards."}
              </p>
              <Link
                href="/profile?rewards=booking"
                className="text-sm font-bold underline"
              >
                Manage rewards in your profile
              </Link>
              <label className="cc-unified-field">
                Points to redeem (maximum {max})
                <input
                  type="number"
                  min={1}
                  max={max}
                  step={1}
                  value={points}
                  onChange={(e) => setPoints(e.target.value)}
                />
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  className="cc-gold-button"
                  disabled={
                    !Number.isInteger(Number(points)) ||
                    Number(points) < rewardConfig.minRedeem ||
                    Number(points) > max
                  }
                  onClick={() => {
                    patch({
                      discountMethod: "rewards",
                      coupon: "",
                      rewardPoints: Number(points),
                    });
                    setMessage("Reward points applied.");
                  }}
                >
                  Redeem points
                </button>
                {state.rewardPoints > 0 && (
                  <button
                    className="cc-back-button"
                    onClick={() => patch({ rewardPoints: 0 })}
                  >
                    Remove
                  </button>
                )}
              </div>
              {state.rewardPoints > 0 && (
                <p role="status" className="text-sm">
                  {t.rewardPoints
                    ? `${t.rewardPoints} points applied · ${money(t.rewardDiscount)} saved`
                    : "Points are not eligible for this booking."}
                </p>
              )}
            </>
          )}
        </div>
      )}
      <div className="cc-discount-box space-y-2">
        <b className="flex items-center gap-2">
          <Gift size={18} /> Redeem referral
        </b>
        <label className="cc-unified-field">
          Friend’s referral code
          <input
            value={referral}
            onChange={(e) => setReferral(e.target.value.toUpperCase())}
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            className="cc-gold-button"
            disabled={!referral.trim() || offer?.allowReferral === false}
            onClick={() => {
              const r = referrals.find(
                (r) => r.code === code(referral) && r.owner !== state.accountId,
              );
              if (!r) {
                setMessage(
                  "Referral code is invalid or belongs to your own account.",
                );
                return;
              }
              patch({ referral: r.code });
              setMessage(
                "Referral selected; eligibility is checked against your booking.",
              );
            }}
          >
            Redeem
          </button>
          {state.referral && (
            <button
              className="cc-back-button"
              onClick={() => patch({ referral: "" })}
            >
              Remove
            </button>
          )}
        </div>
        {state.referral && (
          <p className="text-sm">
            {t.referralDiscount
              ? `${state.referral} · ${money(t.referralDiscount)} saved`
              : "Referral is not eligible for this booking."}
          </p>
        )}
      </div>
      <p role="status" className="text-sm text-royal-purple">
        {message}
      </p>
      <dialog
        ref={dialog}
        className="cc-coupon-dialog"
        aria-labelledby="cc-coupon-title"
        onClose={() => trigger.current?.focus()}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 id="cc-coupon-title" className="font-serif text-2xl font-bold">
            Matching coupons
          </h2>
          <button
            type="button"
            aria-label="Close coupons"
            onClick={() => dialog.current?.close()}
            className="cc-icon-button"
          >
            <X size={24} />
          </button>
        </div>
        {!available.length && <p>No coupons currently match your booking.</p>}
        {available.map((c) => (
          <article className="cc-coupon-option" key={c.code}>
            <div className="cc-coupon-value">
              {c.amount ? money(c.amount) : `${c.percent}%`}
              <small>OFF</small>
            </div>
            <div className="min-w-0 flex-1">
              <b>{c.title}</b>
              <p className="text-xs break-words">
                {c.code} ·{" "}
                {Object.values(c.fields || {})
                  .flat()
                  .join(" / ") || "All eligible bookings"}
                {c.minSubtotal ? ` · Min ${money(c.minSubtotal)}` : ""}
                {c.end ? ` · Until ${c.end}` : ""}
              </p>
              <button
                className="cc-gold-button mt-2"
                type="button"
                onClick={() => apply(c.code)}
              >
                {state.coupon === c.code ? (
                  <>
                    <Check size={16} /> Applied
                  </>
                ) : (
                  "Apply coupon"
                )}
              </button>
            </div>
          </article>
        ))}
      </dialog>
    </section>
  );
}
