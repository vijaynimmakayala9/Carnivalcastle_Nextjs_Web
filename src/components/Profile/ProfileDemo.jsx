"use client";
import { useState } from "react";
import { FestivalBookingAccent } from "@/components/Global/FestivalExperience";
import { FestivalAccent } from "@/components/Global/FestivalExperience";
export default function ProfileDemo() {
  const [tab, setTab] = useState("Overview");
  const [points, setPoints] = useState(250);
  return (
    <div className="space-y-3" data-no-motion>
      <FestivalBookingAccent />
      <p className="rounded-xl bg-light-lavender p-4">
        Profile preview only. No login, account or real rewards are connected.
      </p>
      <div className="flex flex-wrap gap-2">
        {[
          "Overview",
          "Booking history",
          "Rewards",
          "Referral",
          "Reward history",
        ].map((t) => (
          <button
            key={t}
            aria-pressed={tab === t}
            className={
              tab === t
                ? "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-royal-purple text-white-text hover:bg-deep-purple"
                : "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold"
            }
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div
        className={
          "royal-document rounded-2xl border border-default-border bg-brand-white p-3 shadow-sm"
        }
      >
        <h2 className="flex items-center justify-between gap-2 font-serif text-2xl font-bold">
          {tab}
          <FestivalAccent />
        </h2>
        {tab === "Overview" ? (
          <p className="mt-3">Guest preview · No personal data is stored.</p>
        ) : tab === "Booking history" ? (
          <p className="mt-3">No real bookings are connected.</p>
        ) : tab === "Rewards" ? (
          <>
            <p className="my-3">{points} sample points</p>
            <button
              className={
                "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold"
              }
              disabled={points < 100}
              onClick={() => setPoints((v) => v - 100)}
            >
              Redeem 100 sample points
            </button>
          </>
        ) : tab === "Referral" ? (
          <p className="mt-3">Sample referral code: CASTLE-DEMO</p>
        ) : (
          <p className="mt-3">Sample points redeemed: {250 - points}</p>
        )}
      </div>
    </div>
  );
}
