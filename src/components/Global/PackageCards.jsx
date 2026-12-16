"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Camera,
  Check,
  Cloud,
  Crown,
  Flame,
  Flower2,
  Gift,
  Sparkles,
  Type,
  Video,
  Armchair,
  Cake,
  Image as PhotoIcon,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
// Match the original inclusion labels to their icons.
// Each inclusion uses a matching Lucide icon.
const inclusionMedia = [
  { match: /^Theatre/i, icon: Armchair },
  { match: /^Fog Entry/i, icon: Cloud },
  { match: /^Candle Path/i, icon: Flame },
  { match: /^HBD LED/i, icon: Type },
  { match: /^Name with LED/i, icon: Type },
  { match: /^AGE Number LED/i, icon: Type },
  { match: /^HBD with Rose Petals/i, icon: Flower2 },
  { match: /^Photo Clipping/i, icon: PhotoIcon },
  { match: /^Birthday Sash/i, icon: Award },
  { match: /^Birthday Crown/i, icon: Crown },
  { match: /^Rose Bouquet/i, icon: Flower2 },
  { match: /^Rose$/i, icon: Flower2 },
  { match: /^Regular Cake/i, icon: Cake },
  { match: /^Customisation Cake/i, icon: Cake },
  { match: /^Photography/i, icon: Camera },
  { match: /^Cold Fire Entry/i, icon: Sparkles },
  { match: /^Videography/i, icon: Video },
  { match: /^Hall Fog/i, icon: Cloud },
];
const HIGHLIGHT_INTERVAL = 1000;
const planStyles = {
  Standard: { gradient: "from-[#64227D] to-[#370D50]", icon: Gift },
  Special: { gradient: "from-[#510A68] to-[#26083F]", icon: Crown },
  Premium: { gradient: "from-[#68441F] to-[#2E133D]", icon: Sparkles },
};

function PlanContent({ plan, style, highlighted, children }) {
  const PlanIcon = style.icon;
  return (
    <>
      <header className={`relative isolate overflow-hidden bg-linear-to-br ${style.gradient} px-4 py-4 text-white sm:px-5`}>
        <span aria-hidden="true" className="absolute -right-9 -top-16 -z-10 size-44 rounded-full border border-light-gold/20 ring-8 ring-light-gold/5" />
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-light-gold/30 bg-white/10 text-light-gold">
            <PlanIcon size={22} aria-hidden="true" />
          </span>
          <h3 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">
            {plan.title}
          </h3>
        </div>
        <p className="mt-2 text-[13px] leading-5 text-white/90">{plan.tag}</p>
      </header>

      <div className="mx-3 mt-3 rounded-2xl border border-royal-purple/10 bg-light-lavender/55 p-3 max-[375px]:mx-2 max-[375px]:px-2 sm:mx-4 sm:mt-4">
        <h4 className="flex items-center gap-2 text-sm font-bold text-royal-purple">
          <Award size={17} aria-hidden="true" />
          Key features
        </h4>
        <ul className="mt-2 grid gap-1">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-xs font-medium leading-5 xl:text-[13px] text-primary-text">
              <Check size={15} strokeWidth={2.5} aria-hidden="true" className="mt-0.5 shrink-0 text-royal-purple" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="px-3 pt-4 sm:px-4">
        <h4 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-primary-text">
          What&apos;s included
          <span className="rounded-full bg-light-lavender px-2 py-0.5 text-xs text-royal-purple">
            {plan.includes.length}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-luxury-gold/35" />
        </h4>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(max(76px,calc(25%_-_6px)),1fr))] gap-2">
          {plan.includes.map((item, index) => {
            const Icon = inclusionMedia.find(({ match }) => match.test(item))?.icon || Gift;
            return (
              <li
                key={item}
                className={`flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl border px-1 py-2 text-center text-[11px] font-medium leading-[1.3] text-primary-text motion-safe:transition-colors ${
                  highlighted === index
                    ? "border-luxury-gold bg-[#FFF6D9]"
                    : "border-default-border bg-light-surface hover:border-luxury-gold/70"
                }`}
              >
                <Icon size={19} strokeWidth={1.7} className="shrink-0 text-royal-purple" aria-hidden="true" />
                <span className="w-full wrap-anywhere text-balance">{item}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {children}
    </>
  );
}

export default function PackageCards({
  packages = [],
  selectedPlan,
  lockedPlan,
  onSelect,
  formatPrice,
  occasion,
}) {
  const track = useRef(null);
  const cards = useRef([]);
  const initial = Math.max(
    0,
    packages.findIndex((p) => p.title === (selectedPlan || "Special")),
  );
  const [active, setActive] = useState(initial);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [highlightsPlaying, setHighlightsPlaying] = useState(true);
  const [tabletPage, setTabletPage] = useState(0);
  const [columns, setColumns] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  // The booking panel can be narrower than the page at the same viewport width.
  useEffect(() => {
    if (!track.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setColumns(width >= 930 ? 3 : width >= 640 ? 2 : 1);
    });
    observer.observe(track.current.parentElement);
    return () => observer.disconnect();
  }, [packages.length]);

  // Respect reduced-motion preferences and background tabs.
  useEffect(() => {

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotion = () => setReducedMotion(motion.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);

    updateMotion();
    updateVisibility();

    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) =>
            setSectionVisible(entry.isIntersecting),
          )
        : null;
    if (observer && track.current) observer.observe(track.current);
    else setSectionVisible(true);
    return () => {
      observer?.disconnect();

      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  // One shared clock: advance by one inclusion every second.
  useEffect(() => {
    if (!highlightsPlaying || reducedMotion || !sectionVisible || !pageVisible)
      return;
    const timer = window.setInterval(() => {
      setHighlightIndex((current) => current + 1);
    }, HIGHLIGHT_INTERVAL);
    return () => window.clearInterval(timer);
  }, [highlightsPlaying, reducedMotion, sectionVisible, pageVisible]);
  function goTo(index, smooth = true) {
    const el = track.current;
    const card = cards.current[index];
    if (!el || !card) return;
    const left =
      el.scrollLeft +
      card.getBoundingClientRect().left -
      el.getBoundingClientRect().left -
      (columns === 2 ? 2 : (el.clientWidth - card.offsetWidth) / 2);
    el.scrollTo({
      left,
      behavior:
        smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "smooth"
          : "auto",
    });
    setActive(index);
  }
  useEffect(() => {
    const el = track.current;
    if (!el || columns === 3) return;
    const index = columns === 2 ? Math.max(0, initial - 1) : initial;
    const card = cards.current[index];
    if (!card) return;
    el.scrollLeft = card.offsetLeft - (columns === 2 ? 2 : (el.clientWidth - card.offsetWidth) / 2);
  }, [initial, columns]);
  function onScroll() {
    const el = track.current;
    if (!el) return;
    if (columns === 2) {
      setTabletPage(el.scrollLeft > (el.scrollWidth - el.clientWidth) / 2 ? 1 : 0);
      return;
    }
    if (columns !== 1) return;
    const center = el.getBoundingClientRect().left + el.clientWidth / 2;
    let nearest = 0,
      distance = Infinity;
    cards.current.forEach((card, i) => {
      if (!card) return;
      const d = Math.abs(
        card.getBoundingClientRect().left + card.offsetWidth / 2 - center,
      );
      if (d < distance) {
        nearest = i;
        distance = d;
      }
    });
    setActive(nearest);
  }
  if (!packages.length) return null;
  return (
    <div className="min-w-0 w-full">
      {/* Let customers pause the continuous highlight while comparing plans. */}
      {!reducedMotion && (
        <div className="mb-3 flex justify-center md:justify-end">
          <button
            type="button"
            onClick={() => setHighlightsPlaying((current) => !current)}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-luxury-gold/40 bg-brand-white px-3 py-2 text-xs font-semibold text-royal-purple transition-colors hover:border-luxury-gold hover:bg-light-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple motion-reduce:transition-none"
          >
            {highlightsPlaying ? (
              <Pause size={14} aria-hidden="true" />
            ) : (
              <Play size={14} aria-hidden="true" />
            )}
            {highlightsPlaying ? "Pause highlights" : "Resume highlights"}
          </button>
        </div>
      )}
      <div
        data-scroll-reveal={onSelect ? undefined : "fade"}
        ref={track}
        onScroll={onScroll}
        role="region"
        aria-label="Celebration packages"
        className={`relative grid grid-flow-col grid-rows-[auto_auto_auto_auto] snap-x snap-mandatory gap-x-3 overscroll-x-contain py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          columns === 3
            ? "grid-cols-3 gap-x-5"
            : columns === 2
              ? "auto-cols-[calc((100%_-_1.25rem)/2)] gap-x-5 overflow-x-auto px-0.5 scroll-px-0.5"
              : "-mx-3 auto-cols-[100%] overflow-x-auto px-[6%] max-[375px]:px-[1%]"
        }`}
      >
        {packages.map((p, planIndex) => {
          const selected = selectedPlan === p.title;
          const premium = p.title === "Premium";
          const actionClass = `m-3 flex min-h-12 flex-wrap items-center justify-center gap-x-2 rounded-xl px-2 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple disabled:cursor-not-allowed disabled:opacity-50 sm:m-4 ${
            premium && !selected
              ? "bg-luxury-gold text-deep-purple hover:bg-light-gold"
              : "bg-royal-purple text-white hover:bg-deep-purple"
          }`;
          return (
            <article
              ref={(el) => {
                cards.current[planIndex] = el;
              }}
              key={p.id}
              className={`row-span-4 grid min-w-0 grid-rows-subgrid overflow-hidden rounded-3xl border bg-brand-white shadow-sm transition-shadow hover:shadow-xl motion-reduce:transition-none
                ${columns === 1 ? "snap-center" : "snap-start"}
                ${selected ? "border-royal-purple ring-2 ring-royal-purple" : premium ? "border-luxury-gold ring-1 ring-luxury-gold/40" : "border-default-border"}`}
            >
              <PlanContent
                plan={p}
                style={planStyles[p.title] || planStyles.Standard}
                highlighted={!reducedMotion && (columns !== 1 || active === planIndex)
                  ? highlightIndex % p.includes.length
                  : -1}
              >
                {onSelect ? (
                  <button
                    type="button"
                    aria-pressed={selected}
                    disabled={!!lockedPlan && lockedPlan !== p.title}
                    onClick={() => onSelect(p.title)}
                    className={actionClass}
                  >
                    {selected ? "Selected" : `Choose ${p.title}`}
                    {formatPrice && <span>&middot; {formatPrice(p)}</span>}
                  </button>
                ) : (
                  <Link
                    href={`/bookingsummary?plan=${encodeURIComponent(p.title)}${occasion ? `&occasion=${encodeURIComponent(occasion)}` : ""}`}
                    className={actionClass}
                  >
                    Choose {p.title}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </PlanContent>
            </article>
          );
        })}
      </div>
      {columns === 2 && packages.length === 3 && (
        <div className="mt-3 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous packages"
            disabled={tabletPage === 0}
            onClick={() => goTo(0)}
            className="grid size-11 place-items-center rounded-full border border-luxury-gold text-royal-purple disabled:opacity-30"
          >
            <ChevronLeft size={22} />
          </button>
          <span aria-live="polite" className="text-sm font-semibold text-royal-purple">
            {tabletPage + 1}&ndash;{tabletPage + 2} of {packages.length}
          </span>
          <button
            type="button"
            aria-label="Next packages"
            disabled={tabletPage === 1}
            onClick={() => goTo(packages.length - 1)}
            className="grid size-11 place-items-center rounded-full border border-luxury-gold text-royal-purple disabled:opacity-30"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
      {columns === 1 && packages.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            disabled={active === 0}
            onClick={() => goTo(active - 1)}
            aria-label="Previous plan"
            className="grid size-11 place-items-center rounded-full border border-luxury-gold text-royal-purple disabled:opacity-30"
          >
            <ChevronLeft size={22} />
          </button>
          {packages.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${p.title}`}
              aria-current={active === i ? "true" : undefined}
              className="grid h-10 min-w-6 place-items-center"
            >
              <span
                className={`h-2 rounded-full ${active === i ? "w-7 bg-royal-purple" : "w-2 bg-royal-purple/30"}`}
              />
            </button>
          ))}
          <button
            type="button"
            disabled={active === packages.length - 1}
            onClick={() => goTo(active + 1)}
            aria-label="Next plan"
            className="grid size-11 place-items-center rounded-full border border-luxury-gold text-royal-purple disabled:opacity-30"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
