"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Coins, Ticket, Gift, UserRound, History } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import {
  accountInfo,
  activeOffer,
  eligibleCoupons,
} from "@/lib/bookingPromotions";
import { totals, money } from "@/lib/booking";
import { rewardConfig } from "@/data/rewards";
import LogoLoader from "@/components/Global/LogoLoader";
export default function ProfileDemo() {
  const { state, dispatch, ready } = useBooking(),
    router = useRouter();
  const [tab, setTab] = useState("Rewards"),
    [points, setPoints] = useState(""),
    [message, setMessage] = useState("");
  if (!ready) return <LogoLoader label="Opening your profile" />;
  const a = accountInfo(state),
    t = totals(state),
    o = activeOffer(state),
    max =
      a &&
      a.completed >= rewardConfig.minimumCompletedBookings &&
      o?.allowRewards !== false
        ? Math.min(
            a.points,
            rewardConfig.maxRedeem,
            Math.floor(t.subtotal / rewardConfig.rupeesPerPoint),
          )
        : 0;
  if (!a)
    return (
      <div className="cc-discount-box space-y-3">
        <h2 className="font-serif text-2xl font-bold">Your account</h2>
        <p>
          Sign in to view bookings, points and referral rewards. This is a local
          account preview, not real authentication.
        </p>
        <Link href="/login?return=profile" className="cc-gold-button">
          Sign in
        </Link>
      </div>
    );
  return (
    <div className="space-y-3" data-no-motion>
      <div className="cc-booking-hero">
        <UserRound size={30} />
        <div>
          <span className="cc-eyebrow">CUSTOMER ACCOUNT PREVIEW</span>
          <h1>{a.name}</h1>
          <p>Manage your celebrations and rewards</p>
        </div>
      </div>
      <p className="cc-demo-note">
        Fictional account and reward balance, stored in this browser tab. No
        real account, points or reservations.
      </p>
      <div className="grid grid-cols-2 gap-2">
        <div className="cc-discount-box">
          <Coins size={23} />
          <p>Available points</p>
          <strong className="text-3xl">{a.points}</strong>
        </div>
        <div className="cc-discount-box">
          <Ticket size={23} />
          <p>Completed previews</p>
          <strong className="text-3xl">{a.completed}</strong>
        </div>
      </div>
      <nav className="flex flex-wrap gap-2" aria-label="Account sections">
        {["Rewards", "Bookings", "Referral", "Coupons", "Reward history"].map(
          (x) => (
            <button
              key={x}
              aria-pressed={x === tab}
              className={x === tab ? "cc-gold-button" : "cc-profile-tab"}
              onClick={() => setTab(x)}
            >
              {x}
            </button>
          ),
        )}
      </nav>
      <div className="cc-discount-box space-y-3">
        <h2 className="font-serif text-xl font-bold">{tab}</h2>
        {tab === "Rewards" ? (
          <>
            <p>
              {a.completed
                ? "Redeem eligible points on your next booking. Applying points removes any selected coupon."
                : "Complete your first eligible booking to unlock redemption from your second booking."}
            </p>
            <label className="cc-unified-field">
              Points to redeem (maximum {max})
              <input
                type="number"
                min="1"
                max={max}
                value={points}
                onChange={(e) => setPoints(e.target.value)}
              />
            </label>
            <button
              className="cc-gold-button"
              disabled={
                !Number.isInteger(Number(points)) ||
                Number(points) < rewardConfig.minRedeem ||
                Number(points) > max ||
                state.status === "success"
              }
              onClick={() => {
                dispatch({
                  type: "patch",
                  value: {
                    discountMethod: "rewards",
                    coupon: "",
                    rewardPoints: Number(points),
                  },
                });
                router.push("/bookingsummary?rewards=1");
              }}
            >
              Apply to current booking
            </button>
            <Link
              className="block text-sm underline"
              href="/bookingsummary?rewards=1"
            >
              Return to booking summary
            </Link>
          </>
        ) : tab === "Referral" ? (
          <>
            <Gift size={24} />
            <p>Share your preview referral code:</p>
            <strong className="break-all">{a.referral}</strong>
            <button
              className="cc-gold-button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(a.referral);
                  setMessage("Copied");
                } catch {
                  setMessage("Select and copy the code manually.");
                }
              }}
            >
              Copy referral code
            </button>
            <p className="text-xs">
              Real referral credits require a verified account and backend.
            </p>
          </>
        ) : tab === "Coupons" ? (
          <>
            <p>Coupons matching your current booking:</p>
            {eligibleCoupons(state, t.subtotal).map((c) => (
              <div key={c.code} className="cc-summary-row">
                <span>
                  {c.title} · {c.code}
                </span>
                <button
                  className="cc-gold-button"
                  disabled={state.status === "success"}
                  onClick={() => {
                    dispatch({
                      type: "patch",
                      value: {
                        discountMethod: "coupon",
                        coupon: c.code,
                        rewardPoints: 0,
                      },
                    });
                    router.push("/bookingsummary");
                  }}
                >
                  Apply
                </button>
              </div>
            ))}
          </>
        ) : (
          <>
            <History size={22} />
            {a.records.length ? (
              a.records.map((r) => (
                <div className="cc-summary-row" key={r.id}>
                  <span>
                    {tab === "Bookings"
                      ? `Preview booking · ${money(r.total)}`
                      : `Earned ${r.earned} · Redeemed ${r.redeemed}`}
                  </span>
                </div>
              ))
            ) : (
              <p>No new preview records in this session.</p>
            )}
            {a.completed > a.records.length && (
              <p className="text-xs">
                This returning-account fixture includes one earlier completed
                booking.
              </p>
            )}
          </>
        )}
        <p role="status">{message}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link href="/booknow" className="cc-gold-button">
          Book now
        </Link>
        <button
          className="cc-profile-tab"
          onClick={() => dispatch({ type: "account", id: "" })}
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
