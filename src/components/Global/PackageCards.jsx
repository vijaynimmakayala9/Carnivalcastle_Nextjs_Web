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
import { MagneticButton } from "@/components/Global/Animations";
import {
  FestivalBadge,
  FestivalStripe,
  FestivalCTAIcon,
} from "@/components/Global/FestivalExperience";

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
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  // Respect screen size, reduced-motion preferences and background tabs.
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMobile = () => setIsMobile(mobile.matches);
    const updateMotion = () => setReducedMotion(motion.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMobile();
    updateMotion();
    updateVisibility();
    mobile.addEventListener("change", updateMobile);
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
      mobile.removeEventListener("change", updateMobile);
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
      (el.clientWidth - card.offsetWidth) / 2;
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
    const mq = window.matchMedia("(max-width: 767px)");
    const center = () => {
      if (mq.matches) goTo(initial, false);
    };
    center();
    mq.addEventListener("change", center);
    return () => mq.removeEventListener("change", center);
  }, [initial]);
  function onScroll() {
    const el = track.current;
    if (!el || !window.matchMedia("(max-width: 767px)").matches) return;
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
        className="relative flex snap-x snap-mandatory items-stretch gap-2 overflow-x-auto px-[10%] scroll-px-[10%] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:gap-3 md:overflow-visible md:px-0 lg:grid-cols-3 lg:gap-4"
      >
        {packages.map((p, planIndex) => {
          const featured = p.title === "Special";
          const selected = selectedPlan === p.title;
          const style = planStyles[p.title] || planStyles.Standard;
          const PlanIcon = style.icon;
          return (
            <article
              ref={(el) => {
                cards.current[planIndex] = el;
              }}
              key={p.id}
              className={`group flex basis-full shrink-0 snap-center min-w-0 md:basis-auto flex-col overflow-hidden rounded-3xl border bg-brand-white shadow-sm transition-shadow duration-300 hover:shadow-xl motion-reduce:transition-none ${selected ? "border-royal-purple ring-2 ring-royal-purple" : featured ? "border-luxury-gold ring-1 ring-luxury-gold/40" : "border-default-border"}`}
            >
              {/* Package header */}
              <div
                className={`relative isolate overflow-hidden bg-linear-to-br ${style.gradient} p-3 text-white sm:p-4`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-12 -z-10 size-44 rounded-full border border-light-gold/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-5 -z-10 size-32 rounded-full border border-light-gold/15"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="grid size-11 place-items-center rounded-xl border border-light-gold/35 bg-white/10 text-light-gold">
                    <PlanIcon size={24} aria-hidden="true" />
                  </span>
                  <FestivalBadge />
                </div>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-light-gold">
                  Plan {String(p.id).padStart(2, "0")}
                </p>
                <h3 className="mt-1 font-serif text-3xl font-bold leading-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  {p.tag}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-light-gold/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-light-gold">
                  <Check size={14} aria-hidden="true" /> {p.includes.length}{" "}
                  inclusions
                </span>
              </div>
              <FestivalStripe />
              {/* All inclusion icons and their original names */}
              <div className="flex flex-1 flex-col p-3 sm:p-4">
                {!!p.features?.length && (
                  <div className="mb-3 rounded-2xl border border-luxury-gold/35 bg-light-lavender/60 p-3">
                    <h4 className="flex items-center gap-2 text-sm font-bold text-royal-purple">
                      <Award
                        size={17}
                        aria-hidden="true"
                        className="shrink-0"
                      />{" "}
                      Key features
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {p.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex min-w-0 items-start gap-2 text-xs font-semibold leading-relaxed text-primary-text sm:text-sm"
                        >
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-luxury-gold/25 text-royal-purple">
                            <Check
                              size={13}
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                          </span>
                          <span className="min-w-0 wrap-break-word">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mb-3 flex items-center gap-2 px-1">
                  <Sparkles
                    size={16}
                    className="text-luxury-gold"
                    aria-hidden="true"
                  />
                  <h4 className="text-sm font-bold text-primary-text">
                    What's included
                  </h4>
                </div>
                <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,76px),1fr))] gap-2">
                  {p.includes.map((item, index) => {
                    const media = inclusionMedia.find(({ match }) =>
                      match.test(item),
                    );
                    const Icon = media?.icon || Gift;
                    // On mobile only the centred plan is highlighted.
                    // On tablet/desktop each plan has one highlighted inclusion.
                    const isHighlighted =
                      !reducedMotion &&
                      (!isMobile || active === planIndex) &&
                      highlightIndex % p.includes.length === index;
                    return (
                      <li
                        key={`${item}-${index}`}
                        className={`group/tile relative flex min-w-0 flex-col overflow-hidden rounded-xl border transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none ${isHighlighted ? "border-luxury-gold bg-[#FFF4D0] shadow-[inset_0_0_0_1px_#D7B64B,0_3px_12px_rgba(215,182,75,0.28)]" : "border-default-border bg-light-surface hover:border-luxury-gold"}`}
                      >
                        {/* Small golden sparkle follows the highlighted icon. */}
                        <Sparkles
                          size={13}
                          aria-hidden="true"
                          className={`pointer-events-none absolute right-1.5 top-1.5 text-[#8A641A] transition-opacity duration-300 motion-reduce:transition-none ${isHighlighted ? "opacity-100" : "opacity-0"}`}
                        />
                        <div className="relative flex justify-center pt-3">
                          <span
                            className={`grid size-11 place-items-center rounded-2xl border transition-[background-color,border-color,color,transform,box-shadow] duration-300 motion-reduce:transition-none ${isHighlighted ? "scale-105 border-luxury-gold bg-luxury-gold text-deep-purple shadow-[0_3px_10px_rgba(215,182,75,0.35)]" : "border-luxury-gold/30 bg-light-lavender text-royal-purple group-hover/tile:scale-110"}`}
                          >
                            <Icon
                              size={23}
                              strokeWidth={1.7}
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                        <div className="flex min-h-12 flex-1 items-center justify-center px-1.5 py-2 text-center">
                          <p
                            className={`break-words text-[11px] font-semibold leading-snug sm:text-xs ${isHighlighted ? "text-[#26083F]" : "text-primary-text"}`}
                          >
                            {item}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-auto pt-3">
                  {onSelect ? (
                    <button
                      type="button"
                      aria-pressed={selected}
                      disabled={!!lockedPlan && lockedPlan !== p.title}
                      onClick={() => onSelect(p.title)}
                      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-royal-purple px-4 py-3 text-sm font-bold text-white focus-visible:ring-2 focus-visible:ring-luxury-gold"
                    >
                      {selected ? "Selected" : `Choose ${p.title}`}{" "}
                      {formatPrice && <span>· {formatPrice(p)}</span>}
                    </button>
                  ) : (
                    <Link
                      href={`/bookingsummary?plan=${encodeURIComponent(p.title)}${occasion ? `&occasion=${encodeURIComponent(occasion)}` : ""}`}
                      className={`flex min-h-12 w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple ${featured ? "bg-royal-purple text-white hover:bg-deep-purple" : "bg-luxury-gold text-deep-purple hover:bg-light-gold"}`}
                    >
                      <MagneticButton>
                        <FestivalCTAIcon /> Choose {p.title}{" "}
                        <ArrowUpRight size={16} />
                      </MagneticButton>
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {packages.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2 sm:gap-3 md:hidden">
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
