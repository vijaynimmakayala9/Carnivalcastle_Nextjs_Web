"use client";
import Link from "next/link";
import Image from "next/image";
import ExtraArtwork from "./ExtraArtwork";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Cake,
  Check,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Ticket,
} from "lucide-react";
import LogoLoader from "@/components/Global/LogoLoader";
import {
  FestivalBookingAccent,
  FestivalAccent,
} from "@/components/Global/FestivalExperience";
import { useBooking } from "@/context/BookingContext";
import { demo, theaters } from "@/data/site";
import { money, totals } from "@/lib/booking";

const categories = [
  { id: "all", title: "All", icon: Sparkles },
  { id: "cake", title: "Cakes", icon: Cake },
  { id: "addon", title: "Extras", icon: Gift },
];
const backgrounds = {
  cake: "bg-[#ffe3dc]",
  "custom-cake": "bg-[#ecdef9]",
  bouquet: "bg-[#fad9e3]",
  photo: "bg-[#ffeac3]",
  fog: "bg-[#d8e4fa]",
};
const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple";

function ExtraCard({ item, state, dispatch }) {
  const quantity = state.extras[item.id] || 0;
  const selected = quantity > 0;
  const change = (delta) =>
    dispatch({
      type: "extra",
      id: item.id,
      quantity: Math.max(0, Math.min(10, quantity + delta)),
    });
  return (
    <article
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-brand-white shadow-sm transition-shadow hover:shadow-md ${selected ? "border-luxury-gold ring-1 ring-luxury-gold/50" : "border-default-border"}`}
    >
      <div className={`relative h-32 overflow-hidden p-2 sm:h-44 sm:p-3 ${backgrounds[item.id]}`}>
        <ExtraArtwork id={item.id} />
        {selected && (
          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-deep-purple px-2 py-1 text-[10px] font-bold text-white">
            <Check size={12} /> Selected
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <h3 className="font-serif text-base font-bold leading-snug text-deep-purple sm:text-xl">
          {item.name}
        </h3>
        <p className="flex flex-wrap items-baseline gap-1">
          <span className="text-lg font-extrabold text-royal-purple">
            {money(item.price)}
          </span>
          <span className="text-[11px] text-secondary-text">/ unit</span>
        </p>
        <div className="mt-auto pt-3">
          {selected ? (
            <div className="grid grid-cols-[44px_minmax(0,1fr)_44px] items-center overflow-hidden rounded-xl border border-royal-purple/25 bg-light-lavender">
              <button
                type="button"
                aria-label={`Remove one ${item.name}`}
                onClick={() => change(-1)}
                className="grid min-h-11 place-items-center text-royal-purple hover:bg-royal-purple hover:text-white-text focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-royal-purple"
              >
                <Minus size={18} />
              </button>
              <span
                aria-live="polite"
                aria-atomic="true"
                className="text-center font-bold tabular-nums text-deep-purple"
              >
                <span className="sr-only">{item.name} quantity: </span>
                {quantity}
              </span>
              <button
                type="button"
                aria-label={`Add one ${item.name}`}
                disabled={quantity >= 10}
                onClick={() => change(1)}
                className="grid min-h-11 place-items-center text-royal-purple hover:bg-royal-purple hover:text-white-text focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-royal-purple disabled:opacity-40"
              >
                <Plus size={18} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              aria-label={`Add ${item.name}`}
              onClick={() => change(1)}
              className={`${buttonBase} w-full bg-royal-purple text-white hover:bg-luxury-gold hover:text-deep-purple`}
            >
              <Plus size={17} /> Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function Extras({ state, dispatch }) {
  const [filter, setFilter] = useState("all");
  const items = demo.extras.filter((item) => filter === "all" || item.group === filter);
  return (
    <section aria-label="Add-on catalogue">
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter add-ons">
        {categories.map(({ id, title, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 text-sm font-semibold sm:px-5 ${
              filter === id
                ? "border-deep-purple bg-deep-purple text-light-gold"
                : "border-default-border bg-brand-white text-deep-purple hover:border-royal-purple"
            }`}
          >
            <Icon size={16} aria-hidden="true" /> {title}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 max-[359px]:grid-cols-1 sm:gap-5 md:grid-cols-3">
        {items.map((item) => (
          <ExtraCard key={item.id} item={item} state={state} dispatch={dispatch} />
        ))}
      </div>
    </section>
  );
}

function Price({ state, selected, count }) {
  const t = totals(state);
  const rows = [
    ["Theatre", t.base],
    ["Package", t.plan],
    ["Extra guests", t.guests],
    ["Add-ons", t.extras],
    ...(t.discount ? [["Discount", -t.discount]] : []),
  ];
  return (
    <aside
      id="estimate" aria-labelledby="estimate-title"
      className="scroll-mt-36 h-fit min-w-0 overflow-hidden rounded-3xl border border-luxury-gold/40 bg-brand-white shadow-lg lg:sticky lg:top-36"
    >
      <div className="relative isolate overflow-hidden bg-linear-to-br from-[#510A68] to-[#26083F] p-4 text-white-text">
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-12 -z-10 size-44 rounded-full border border-light-gold/20"
        />
        <p className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-widest text-light-gold">
          <Ticket size={18} /> Booking preview <FestivalAccent />
        </p>
        <h2 id="estimate-title" className="mt-2 font-serif text-2xl font-bold">
          Booking estimate
        </h2>
        <p className="mt-1 text-xs text-white/75">
          {count} extra {count === 1 ? "item" : "items"} selected
        </p>
      </div>
      <div className="p-4">
        <h3 className="mb-2 text-sm font-bold text-deep-purple">
          Selected extras
        </h3>
        {selected.length ? (
          <ul className="space-y-2 border-b border-default-border pb-3">
            {selected.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-2 text-xs"
              >
                <span className="min-w-0 text-secondary-text">
                  {item.name}{" "}
                  <span className="font-semibold text-royal-purple">
                    × {state.extras[item.id]}
                  </span>
                </span>
                <span className="shrink-0 font-bold tabular-nums text-deep-purple">
                  {money(item.price * state.extras[item.id])}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-dashed border-default-border bg-light-lavender/40 p-3 text-center text-xs text-secondary-text">
            <ShoppingBag size={24} className="mx-auto mb-2 text-royal-purple" />
            No extras selected yet.
          </div>
        )}
        <dl className="mt-3 space-y-2.5 text-sm">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className={`flex justify-between gap-2 ${label === "Add-ons" ? "font-bold text-royal-purple" : "text-secondary-text"}`}
            >
              <dt>{label}</dt>
              <dd className="shrink-0 tabular-nums font-semibold">
                {money(value)}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 rounded-xl border border-luxury-gold/40 bg-light-lavender p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-deep-purple">
              Estimated total
            </p>
            <p
              aria-live="polite"
              className="text-xl font-extrabold tabular-nums text-royal-purple"
            >
              {money(t.total)}
            </p>
          </div>
          <p className="mt-1 text-[11px] text-secondary-text">
            Includes theatre and selected package.
          </p>
        </div>
        <Link
          href="/bookingsummary?source=addons"
          className={`${buttonBase} mt-3 w-full bg-linear-to-r from-[#D7B64B] via-[#F5E4A5] to-[#D7B64B] text-deep-purple hover:shadow-md`}
        >
          Continue to booking <ArrowRight size={18} />
        </Link>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-secondary-text">
          Illustrative prices only. Not an actual offer or reservation.
        </p>
      </div>
    </aside>
  );
}

export default function AddOns({ selectedTheatre } = {}) {
  const { state, dispatch, ready } = useBooking();
  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams(window.location.search);
    const requestedPlan = params.get("plan");
    const selected = params.get("theatre") || selectedTheatre;
    const values = {};
    if (
      requestedPlan &&
      Object.hasOwn(demo.packages, requestedPlan) &&
      state.plan !== requestedPlan
    )
      values.plan = requestedPlan;
    if (
      selected &&
      theaters.some((t) => t.slug === selected) &&
      state.theatre !== selected
    )
      values.theatre = selected;
    if (Object.keys(values).length) dispatch({ type: "patch", value: values });
  }, [ready, selectedTheatre, dispatch, state.plan, state.theatre]);
  if (!ready) return <LogoLoader label="Preparing your booking" />;
  const selected = demo.extras.filter(
    (item) => (state.extras[item.id] || 0) > 0,
  );
  const count = selected.reduce((sum, item) => sum + state.extras[item.id], 0);
  return (
    <section
      data-no-motion
      className="mx-auto w-full max-w-7xl px-3 pb-12 pt-10 sm:px-5 lg:px-8 lg:pt-14"
    >
      <FestivalBookingAccent />
      <div className="relative isolate overflow-hidden rounded-3xl bg-deep-purple px-6 py-8 text-white sm:px-10 sm:py-12">
        <div className="absolute inset-y-0 right-0 -z-10 w-full sm:w-3/5">
          <Image src="/images/a2.webp" alt="" fill priority sizes="(max-width: 640px) 100vw, 740px" className="object-cover" />
          <div className="absolute inset-0 bg-deep-purple/80 sm:bg-transparent sm:bg-linear-to-r sm:from-deep-purple sm:to-deep-purple/10" />
        </div>
        <nav aria-label="Breadcrumb" className="mb-5 flex gap-2 text-sm text-light-gold">
          <Link href="/" className="hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Add-ons</span>
        </nav>
        <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
          Celebration <span className="text-light-gold">add-ons</span>
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
          Pick a cake, surprise someone with roses or capture the moment with a photographer.
        </p>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 lg:mt-8">
        <h2 className="font-serif text-2xl font-bold text-deep-purple sm:text-3xl">Choose your extras</h2>
        <a href="#estimate" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-light-lavender px-4 text-sm font-semibold text-royal-purple lg:hidden">
          <ShoppingBag size={16} /> <span aria-live="polite">{count} selected ? {money(totals(state).extras)}</span>
          <ArrowRight size={15} />
        </a>
      </div>
      <p className="mb-5 mt-1 text-sm text-secondary-text">Prices are estimates for a booking preview. No payment or reservation is made.</p>
      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-9">
        <div className="min-w-0">
          <Extras state={state} dispatch={dispatch} />
          <div className="mt-4 flex flex-wrap justify-between gap-2">
            <Link
              href="/packages"
              className={`${buttonBase} border border-royal-purple/30 text-royal-purple hover:bg-light-lavender`}
            >
              <ArrowLeft size={17} /> Back to packages
            </Link>
          </div>
        </div>
        <Price state={state} selected={selected} count={count} />
      </div>
    </section>
  );
}
