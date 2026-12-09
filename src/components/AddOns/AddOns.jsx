"use client";
import Link from "next/link";
import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Cake,
  Camera,
  Check,
  Coffee,
  Flower2,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Ticket,
  Utensils,
  Info,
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
  {
    id: "cake",
    title: "Celebration cakes",
    subtitle: "A sweet finishing touch",
    icon: Cake,
    colors: "from-[#672B51] to-[#A65C83]",
  },
  {
    id: "food",
    title: "Food & beverages",
    subtitle: "Enjoy something delicious",
    icon: Utensils,
    colors: "from-[#543022] to-[#966446]",
  },
  {
    id: "addon",
    title: "Celebration add-ons",
    subtitle: "Make your moment extra special",
    icon: Gift,
    colors: "from-[#26083F] to-[#510A68]",
  },
];
const productIcons = {
  cake: Cake,
  "custom-cake": Cake,
  food: Utensils,
  beverage: Coffee,
  bouquet: Flower2,
  photo: Camera,
  fog: Sparkles,
};
const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple";

function ExtraCard({ item, category, state, dispatch }) {
  const Icon = productIcons[item.id] || category.icon;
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
      <div
        className={`relative isolate grid h-24 place-items-center overflow-hidden bg-linear-to-br text-light-gold sm:h-28 ${category.colors}`}
      >
        <span
          aria-hidden="true"
          className="absolute size-32 rounded-full border border-light-gold/15"
        />
        <span
          aria-hidden="true"
          className="absolute size-24 rounded-full border border-light-gold/25"
        />
        <span className="grid size-16 place-items-center rounded-full border border-light-gold/50 bg-white/10 shadow-lg">
          <Icon size={32} strokeWidth={1.4} aria-hidden="true" />
        </span>
        {selected && (
          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-light-gold px-2 py-1 text-[10px] font-bold text-deep-purple">
            <Check size={12} /> Selected
          </span>
        )}
        <Sparkles
          aria-hidden="true"
          size={15}
          className="absolute bottom-3 right-4 text-light-gold/60"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h3 className="font-serif text-base font-bold leading-snug text-deep-purple sm:text-lg">
          {item.name}
        </h3>
        <p className="flex flex-wrap items-baseline gap-1">
          <span className="text-lg font-extrabold text-royal-purple">
            {money(item.price)}
          </span>
          <span className="text-[11px] text-secondary-text">/ unit</span>
        </p>
        <div className="mt-auto pt-1">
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
              className={`${buttonBase} w-full border border-luxury-gold bg-light-lavender text-royal-purple hover:bg-luxury-gold hover:text-deep-purple`}
            >
              <Plus size={17} /> Add
            </button>
          )}
        </div>
        {selected && (
          <p className="text-right text-xs font-semibold text-royal-purple">
            Subtotal: {money(item.price * quantity)}
          </p>
        )}
      </div>
    </article>
  );
}

function Extras({ state, dispatch }) {
  return (
    <div className="min-w-0 space-y-4">
      {categories.map((category, index) => {
        const items = demo.extras.filter((item) => item.group === category.id);
        if (!items.length) return null;
        const Icon = category.icon;
        const count = items.reduce(
          (sum, item) => sum + (state.extras[item.id] || 0),
          0,
        );
        return (
          <section
            key={category.id}
            id={`extras-${category.id}`}
            aria-labelledby={`extras-title-${category.id}`}
            className="scroll-mt-40 rounded-2xl border border-default-border bg-brand-white p-3 sm:p-4"
          >
            <div className="mb-3 flex items-center gap-3">
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br text-light-gold ${category.colors}`}
              >
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-royal-purple">
                  Collection 0{index + 1}
                </p>
                <h2
                  id={`extras-title-${category.id}`}
                  className="font-serif text-xl font-bold leading-tight text-deep-purple sm:text-2xl"
                >
                  {category.title}
                </h2>
                <p className="mt-0.5 text-xs text-secondary-text">
                  {category.subtitle}
                </p>
              </div>
              {count > 0 && (
                <span className="shrink-0 rounded-full bg-light-lavender px-2 py-1 text-xs font-bold text-royal-purple">
                  {count} selected
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <ExtraCard
                  key={item.id}
                  item={item}
                  category={category}
                  state={state}
                  dispatch={dispatch}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Price({ state, selected, count }) {
  const t = totals(state);
  const rows = [
    ["Theatre", t.base],
    ["Package", t.plan],
    ["Extra guests", t.guests],
    ["Add-ons", t.extras],
    ["Discount", -t.discount],
  ];
  return (
    <aside
      aria-labelledby="estimate-title"
      className="h-fit min-w-0 overflow-hidden rounded-3xl border border-luxury-gold/40 bg-brand-white shadow-lg lg:sticky lg:top-36"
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
          Your celebration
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
          href="/booknow?source=addons"
          className={`${buttonBase} mt-3 w-full bg-linear-to-r from-[#D7B64B] via-[#F5E4A5] to-[#D7B64B] text-deep-purple hover:shadow-md`}
        >
          Start booking <ArrowRight size={18} />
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
      className="mx-auto w-full max-w-7xl px-3 py-3 sm:px-5 lg:px-8"
    >
      <FestivalBookingAccent />
      <div className="relative isolate overflow-hidden rounded-3xl border border-luxury-gold/40 bg-linear-to-br from-[#510A68] via-[#35094B] to-[#190529] px-4 py-5 text-white-text sm:px-7 sm:py-6">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-24 -z-10 size-72 rounded-full border border-light-gold/20"
        />
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-16 -z-10 size-56 rounded-full border border-light-gold/10"
        />
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-2 text-xs text-light-gold"
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-semibold">
            Add-ons
          </span>
        </nav>
        <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-light-gold sm:text-xs">
          <Sparkles size={16} /> Personalise your celebration
        </p>
        <h1 className="font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Cakes & celebration <span className="text-light-gold">extras</span>
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
          Choose cakes, refreshments and special add-ons to make your
          celebration uniquely yours.
        </p>
        <nav
          aria-label="Add-on categories"
          className="mt-4 flex flex-wrap gap-2"
        >
          {categories.map(({ id, title, icon: Icon }) => (
            <a
              key={id}
              href={`#extras-${id}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-light-gold/30 bg-white/5 px-3 text-xs font-semibold text-light-gold hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-light-gold"
            >
              <Icon size={15} />
              {title}
            </a>
          ))}
        </nav>
      </div>
      <div className="my-3 flex items-start gap-2 rounded-xl border border-gold-border bg-light-lavender p-3 text-xs leading-relaxed text-deep-purple sm:text-sm">
        <Info size={17} className="mt-0.5 shrink-0 text-royal-purple" />
        <p>
          <strong>Booking preview only.</strong> No live availability, real
          prices, reservations or payments.
        </p>
      </div>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,330px)]">
        <div className="min-w-0">
          <Extras state={state} dispatch={dispatch} />
          <div className="mt-4 flex flex-wrap justify-between gap-2">
            <Link
              href="/packages"
              className={`${buttonBase} border border-royal-purple/30 text-royal-purple hover:bg-light-lavender`}
            >
              <ArrowLeft size={17} /> Back to packages
            </Link>
            <Link
              href="/booknow?source=addons"
              className={`${buttonBase} bg-royal-purple text-white-text hover:bg-deep-purple`}
            >
              Combo booking <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <Price state={state} selected={selected} count={count} />
      </div>
    </section>
  );
}
