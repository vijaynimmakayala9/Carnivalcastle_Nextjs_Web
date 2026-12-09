"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Home,
  ChevronRight,
  Check,
  MapPin,
  Clapperboard,
  PartyPopper,
  Gift,
  Cake,
  Utensils,
  Sparkles,
  ClipboardList,
  Wallet,
  UserRound,
} from "lucide-react";
const icons = {
  Venue: MapPin,
  "Venue & theatre": MapPin,
  "Theatre & slot": Clapperboard,
  Occasion: PartyPopper,
  "Customer details": UserRound,
  Package: Gift,
  Cake,
  Food: Utensils,
  "Add-ons": Sparkles,
  Summary: ClipboardList,
  Checkout: Wallet,
};
export default function RoyalBookingProgress({ flow, index }) {
  const track = useRef(null);
  useEffect(() => {
    const el = track.current;
    const active = el?.querySelector('[aria-current="step"]');
    if (el && active)
      el.scrollLeft =
        active.offsetLeft -
        el.offsetLeft -
        (el.clientWidth - active.clientWidth) / 2;
  }, [index]);
  if (index < 0 || !flow.length) return null;
  return (
    <div className="mb-3 min-w-0">
      <nav
        aria-label="Booking breadcrumb"
        className="mb-2 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-royal-purple"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1 hover:underline"
        >
          <Home size={14} /> Home
        </Link>
        <ChevronRight size={13} aria-hidden="true" />
        <Link href={flow[0][0]} className="hover:underline">
          {flow[0][0] === "/comboform" ? "Combo booking" : "Booking"}
        </Link>
        <ChevronRight size={13} aria-hidden="true" />
        <span aria-current="page" className="text-secondary-text">
          {flow[index][1]}
        </span>
      </nav>
      <nav
        aria-label="Booking progress"
        className="royal-journey rounded-xl border border-gold-border/50 bg-brand-white p-2 sm:p-3"
      >
        <div className="mb-2 flex items-center justify-between gap-2 text-xs font-bold text-royal-purple">
          <span>YOUR CELEBRATION JOURNEY</span>
          <span>
            Step {index + 1} / {flow.length}
          </span>
        </div>
        <div className="mb-2 h-1 overflow-hidden rounded-full bg-light-lavender">
          <div
            className="h-full rounded-full bg-luxury-gold transition-[width] duration-500 motion-reduce:transition-none"
            style={{ width: `${((index + 1) / flow.length) * 100}%` }}
          />
        </div>
        <ol ref={track} className="cc-step-track">
          {flow.map(([url, label], i) => {
            const Icon = i < index ? Check : icons[label] || Sparkles;
            const content = (
              <>
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </>
            );
            return (
              <li
                key={url}
                aria-current={i === index ? "step" : undefined}
                className={`flex min-w-[100px] flex-1 rounded-lg border text-center text-[10px] font-semibold sm:text-xs ${i === index ? "border-gold-border bg-deep-purple text-white" : i < index ? "border-gold-border/50 bg-[#fff8e3] text-deep-purple" : "border-default-border bg-light-lavender text-secondary-text"}`}
              >
                {i < index ? (
                  <Link
                    href={url}
                    className="flex min-h-11 w-full items-center justify-center gap-1 px-1.5 py-1 hover:underline"
                  >
                    {content}
                  </Link>
                ) : (
                  <span className="flex min-h-11 w-full items-center justify-center gap-1 px-1.5 py-1">
                    {content}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
