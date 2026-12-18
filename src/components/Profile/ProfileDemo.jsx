"use client";
import BookingProgress from "./BookingProgress";
import { authRequest } from "@/lib/authClient";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Coins,
  Ticket,
  Gift,
  UserRound,
  History,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import {
  accountInfo,
  activeOffer,
  eligibleCoupons,
} from "@/lib/bookingPromotions";
import { totals, money } from "@/lib/booking";
import { rewardConfig } from "@/data/rewards";

const sampleBookings = [
  {
    occasion: "Birthday Celebration",
    venue: "Lyra Theatre",
    location: "Gachibowli",
    guests: 8,
  },
  {
    occasion: "Anniversary Surprise",
    venue: "Royal Theatre",
    location: "Kondapur",
    guests: 2,
  },
];

export default function ProfileDemo() {
  const { state, dispatch, session, updateSession } = useBooking(),
    router = useRouter();
  const [tab, setTab] = useState("Rewards"),
    [points, setPoints] = useState(""),
    [message, setMessage] = useState("");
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
  if (!a) return null;
  return (
    <div className="space-y-3" data-no-motion>
      <div className="cc-booking-hero">
        <UserRound size={30} />
        <div>
          <span className="cc-eyebrow">{session.demo ? "TEST ACCOUNT" : "VERIFIED WHATSAPP NUMBER"}</span>
          <h1>+91 ******{session.lastFour}</h1>
          <p>Manage your celebrations and rewards</p>
        </div>
      </div>
      <p className="cc-demo-note">
        Your sign-in lasts 24 hours. Bookings and rewards are previews stored in this tab.
      </p>
      <BookingProgress state={state} />
      {session.demo && (
        <section
          aria-labelledby="sample-bookings-heading"
          className="cc-discount-box space-y-3"
        >
          <div className="flex items-start gap-3">
            <CalendarDays size={22} aria-hidden="true" />
            <div>
              <h2
                id="sample-bookings-heading"
                className="font-serif text-xl font-bold"
              >
                Sample celebration bookings
              </h2>
              <p className="mt-1 text-xs text-secondary-text">
                Illustrative demo data only; these examples are not part of
                your booking history or rewards.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {sampleBookings.map((booking) => (
              <article
                key={booking.occasion}
                className="rounded-xl border border-default-border bg-brand-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold">{booking.occasion}</h3>
                  <span className="shrink-0 rounded-full bg-light-lavender px-2.5 py-1 text-xs font-semibold text-royal-purple">
                    Example
                  </span>
                </div>
                <p className="mt-2 text-sm text-secondary-text">
                  {booking.venue}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-secondary-text">
                  <MapPin size={14} aria-hidden="true" />
                  {booking.location} · {booking.guests} guests
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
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
          onClick={async () => {
            try {
              await authRequest({ action: "logout" });
              updateSession(null);
            } catch {
              setMessage("Could not sign out. Please try again.");
            }
          }}
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
