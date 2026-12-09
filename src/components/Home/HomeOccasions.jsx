"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Crown,
  Cake,
  Heart,
  Gem,
  Gift,
  PartyPopper,
  Sparkles,
  Users,
  GraduationCap,
  Baby,
  CalendarHeart,
} from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
  FestivalBadge,
} from "@/components/Global/FestivalExperience";
import { occasions } from "@/data/site";

/* ========================================
   INDIVIDUAL OCCASION THEMES
======================================== */

const occasionThemes = [
  {
    match: /birthday/i,
    icon: Cake,
    color: "#793A9B",
    dark: "#3C124F",
    gold: "#D7B64B",
    background: "#F3E7FA",
    caption: "Make a beautiful wish",
  },
  {
    match: /anniversary/i,
    icon: CalendarHeart,
    color: "#A83B65",
    dark: "#53152F",
    gold: "#DBA5B7",
    background: "#FCEAF1",
    caption: "Celebrate your love story",
  },
  {
    match: /proposal/i,
    icon: Gem,
    color: "#966F36",
    dark: "#4D3015",
    gold: "#D7B64B",
    background: "#FFF3DB",
    caption: "Say yes to forever",
  },
  {
    match: /surprise/i,
    icon: Gift,
    color: "#395BA4",
    dark: "#182C59",
    gold: "#C4D4FF",
    background: "#EAF0FF",
    caption: "Create unexpected happiness",
  },
  {
    match: /romantic|couple|date/i,
    icon: Heart,
    color: "#B43C59",
    dark: "#59172B",
    gold: "#F2B6C5",
    background: "#FFF0F4",
    caption: "Beautiful moments together",
  },
  {
    match: /baby|gender/i,
    icon: Baby,
    color: "#9976AD",
    dark: "#51345F",
    gold: "#E5C8F2",
    background: "#F5EAFB",
    caption: "Welcome a little miracle",
  },
  {
    match: /farewell|friends|reunion/i,
    icon: Users,
    color: "#32766C",
    dark: "#173F38",
    gold: "#BDE5D5",
    background: "#E6F5EF",
    caption: "Together is a beautiful place",
  },
  {
    match: /graduation|success/i,
    icon: GraduationCap,
    color: "#426A9B",
    dark: "#203C5E",
    gold: "#C6DDFC",
    background: "#EAF3FF",
    caption: "Celebrate your achievements",
  },
  {
    match: /festival/i,
    icon: Sparkles,
    color: "#B37831",
    dark: "#593710",
    gold: "#EBD58A",
    background: "#FFF4DF",
    caption: "Let the festivities begin",
  },
];
const defaultTheme = {
  icon: PartyPopper,
  color: "#510A68",
  dark: "#26083F",
  gold: "#D7B64B",
  background: "#F3E7FA",
  caption: "Make every moment magical",
};

/* ========================================
   HOME OCCASIONS
======================================== */

export default function HomeOccasions() {
  const galleryRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [progress, setProgress] = useState(0);

  /* ========================================
     CAROUSEL SYNCHRONISATION
  ======================================== */

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    function updateGallery() {
      const maxScroll = Math.max(0, gallery.scrollWidth - gallery.clientWidth);
      const scrollLeft = Math.max(0, gallery.scrollLeft);
      setHasOverflow(maxScroll > 2);
      setCanPrevious(scrollLeft > 2);
      setCanNext(scrollLeft < maxScroll - 2);
      setProgress(
        maxScroll > 0 ? Math.min(100, (scrollLeft / maxScroll) * 100) : 100,
      );
      const galleryLeft = gallery.getBoundingClientRect().left;
      let nearestIndex = 0;
      let nearestDistance = Infinity;
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const distance = Math.abs(
          card.getBoundingClientRect().left - galleryLeft,
        );
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
      setActiveIndex(nearestIndex);
    }
    updateGallery();
    gallery.addEventListener("scroll", updateGallery, { passive: true });
    window.addEventListener("resize", updateGallery);
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateGallery)
        : null;
    observer?.observe(gallery);
    return () => {
      gallery.removeEventListener("scroll", updateGallery);
      window.removeEventListener("resize", updateGallery);
      observer?.disconnect();
    };
  }, []);

  /* ========================================
     CAROUSEL NAVIGATION
  ======================================== */

  function moveGallery(direction) {
    const gallery = galleryRef.current;
    const firstCard = cardRefs.current[0];
    if (!gallery || !firstCard) return;
    const gap = parseFloat(window.getComputedStyle(gallery).columnGap) || 0;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    gallery.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }
  function handleKeyDown(event) {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveGallery(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveGallery(1);
    }
  }
  if (!occasions.length) return null;
  return (
    <FestivalSection alternate>
      <section
        aria-labelledby="occasions-heading"
        className="relative mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8"
      >
        {/* ========================================
            COMPACT SECTION HEADING
        ======================================== */}
        <div data-scroll-reveal="up" className="mb-3 text-center sm:mb-4">
          <div className="mb-2 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-luxury-gold/70" />
            <Crown
              size={21}
              strokeWidth={1.5}
              className="text-luxury-gold"
              aria-hidden="true"
            />
            <span className="h-px w-8 bg-luxury-gold/70" />
          </div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-royal-purple sm:text-xs">
            Every moment deserves magic
          </p>
          <h2
            id="occasions-heading"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
          >
            <FestivalAccent />
            Occasions we
            <span className="italic text-royal-purple">celebrate</span>
            <FestivalAccent />
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-secondary-text sm:text-sm">
            Every occasion deserves a royal experience. Discover your perfect
            celebration.
          </p>
        </div>
        {/* ========================================
            ROYAL ARCH CAROUSEL
        ======================================== */}
        <div className="relative min-w-0">
          <div
            data-scroll-reveal="fade"
            ref={galleryRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Celebration occasions"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="flex w-full min-w-0 snap-x snap-mandatory items-stretch gap-2.5 overflow-x-auto overscroll-x-contain py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple sm:gap-3 md:gap-4"
          >
            {occasions.map((occasion, index) => {
              const theme =
                occasionThemes.find((item) =>
                  item.match.test(`${occasion.name} ${occasion.slug}`),
                ) || defaultTheme;
              const Icon = theme.icon;
              return (
                <article
                  key={occasion.slug}
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${occasions.length}: ${occasion.name}`}
                  style={{
                    "--occasion-color": theme.color,
                    "--occasion-dark": theme.dark,
                    "--occasion-gold": theme.gold,
                    "--occasion-background": theme.background,
                  }}
                  className="group relative flex min-w-0 shrink-0 snap-start flex-col basis-[calc((100%_-_10px)/2)] sm:basis-[calc((100%_-_24px)/3)] md:basis-[calc((100%_-_48px)/4)] lg:basis-[calc((100%_-_64px)/5)] xl:basis-[calc((100%_-_80px)/6)]"
                >
                  {/* Entire occasion card is clickable */}
                  <Link
                    href={`/occasions/${occasion.slug}`}
                    aria-label={`Explore ${occasion.name}`}
                    className="flex h-full min-w-0 flex-col items-center rounded-t-full rounded-b-xl text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
                  >
                    {/* ========================================
                        TOP GOLDEN ORNAMENT
                    ======================================== */}
                    <div
                      aria-hidden="true"
                      className="mb-1.5 flex items-center justify-center gap-1.5"
                    >
                      <span className="h-px w-5 bg-[var(--occasion-gold)]" />
                      <Sparkles
                        size={14}
                        strokeWidth={1.5}
                        className="text-[var(--occasion-color)] transition-transform duration-500 motion-safe:group-hover:rotate-45"
                      />
                      <span className="h-px w-5 bg-[var(--occasion-gold)]" />
                    </div>
                    {/* ========================================
                        ROYAL ARCH FRAME
                    ======================================== */}
                    <div className="relative w-full">
                      {/* Outer metallic gold border */}
                      <div className="relative isolate w-full rounded-t-full rounded-b-[18px] bg-linear-to-br from-[#B58B32] via-[#F5E4A5] to-[#B58B32] p-[3px] shadow-sm transition-shadow duration-500 group-hover:shadow-[0_6px_18px_rgba(81,10,104,0.18)] sm:rounded-b-[22px]">
                        {/* Secondary frame */}
                        <div className="rounded-t-full rounded-b-[15px] bg-brand-white p-[2px] sm:rounded-b-[19px]">
                          {/* Interior border */}
                          <div className="rounded-t-full rounded-b-[13px] border border-[var(--occasion-gold)] p-[2px] sm:rounded-b-[17px]">
                            {/* ========================================
                                OCCASION IMAGE
                            ======================================== */}
                            <div className="relative isolate aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-[10px] bg-light-lavender sm:rounded-b-[14px]">
                              {occasion.image ? (
                                <Image
                                  src={occasion.image}
                                  alt={`${occasion.name} celebration at Carnival Castle`}
                                  fill
                                  sizes="
                                    (max-width: 639px) 48vw,
                                    (max-width: 767px) 32vw,
                                    (max-width: 1023px) 24vw,
                                    (max-width: 1279px) 20vw,
                                    200px
                                  "
                                  className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-110"
                                />
                              ) : (
                                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 bg-linear-to-br from-[var(--occasion-color)] to-[var(--occasion-dark)]">
                                  <Icon
                                    size={36}
                                    strokeWidth={1.4}
                                    className="text-light-gold"
                                  />
                                  <span className="font-serif text-base font-bold text-white">
                                    {occasion.name}
                                  </span>
                                </div>
                              )}
                              {/* Cinematic gradient */}
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent"
                              />
                              {/* Interior decorative outline */}
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-1.5 rounded-t-full rounded-b-lg border border-white/25"
                              />
                              {/* Image caption */}
                              <div className="absolute inset-x-0 bottom-0 z-10 px-2 pb-4">
                                <p className="text-[7px] font-bold uppercase tracking-[0.12em] text-white/90 sm:text-[9px]">
                                  Carnival Castle
                                </p>
                                <span className="mx-auto mt-1 block h-px w-6 bg-light-gold/70" />
                                <p className="mt-1.5 font-serif text-[10px] italic leading-snug text-light-gold sm:text-xs">
                                  {theme.caption}
                                </p>
                              </div>
                              {/* Moving golden shine */}
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -left-full top-0 z-20 h-full w-1/2 skew-x-[-20deg] bg-linear-to-r from-transparent via-white/20 to-transparent transition-[left] duration-1000 group-hover:left-[160%] motion-reduce:hidden"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* ========================================
                          FLOATING ROYAL MEDALLION
                      ======================================== */}
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-5 left-1/2 z-30 -translate-x-1/2"
                      >
                        <div className="rounded-full border border-[var(--occasion-gold)] bg-brand-white p-[2px] shadow-md transition-transform duration-300 motion-safe:group-hover:scale-110">
                          <div className="grid size-9 place-items-center rounded-full bg-linear-to-br from-[var(--occasion-color)] to-[var(--occasion-dark)] text-white sm:size-10">
                            <Icon size={19} strokeWidth={1.7} />
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* ========================================
                        COMPACT OCCASION INFORMATION
                    ======================================== */}
                    <div className="flex w-full flex-1 flex-col items-center px-1 pt-4">
                      <FestivalBadge className="mb-1.5" />
                      <h3 className="font-serif text-base font-bold leading-tight text-primary-text transition-colors duration-300 group-hover:text-royal-purple sm:text-lg">
                        {occasion.name}
                      </h3>
                      {/* Small royal divider */}
                      <div
                        aria-hidden="true"
                        className="my-1.5 flex items-center justify-center gap-1"
                      >
                        <span className="h-px w-4 bg-[var(--occasion-gold)]" />
                        <span className="size-1 rotate-45 bg-[var(--occasion-color)]" />
                        <span className="h-px w-4 bg-[var(--occasion-gold)]" />
                      </div>
                      {/* Compact description */}
                      {occasion.description && (
                        <p className="mb-2 line-clamp-2 text-[11px] leading-relaxed text-secondary-text sm:text-xs">
                          {occasion.description}
                        </p>
                      )}
                      {/* Explore action */}
                      <div className="mt-auto inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-[var(--occasion-gold)]/70 bg-brand-white px-3 py-1.5 text-[11px] font-bold text-[var(--occasion-dark)] transition-colors duration-300 group-hover:bg-[var(--occasion-color)] group-hover:text-white sm:text-xs">
                        Explore
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--occasion-background)] text-[var(--occasion-dark)] transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                          <ArrowUpRight
                            size={13}
                            className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
          {/* ========================================
              DESKTOP FLOATING NAVIGATION
          ======================================== */}
          {hasOverflow && (
            <div className="pointer-events-none absolute inset-x-0 top-[35%] z-40 hidden items-center justify-between md:flex">
              <button
                type="button"
                onClick={() => moveGallery(-1)}
                disabled={!canPrevious}
                aria-label="Previous occasion"
                className="pointer-events-auto -translate-x-1/3 grid size-11 place-items-center rounded-full border border-luxury-gold bg-brand-white text-royal-purple shadow-lg transition-colors hover:bg-luxury-gold hover:text-deep-purple disabled:pointer-events-none disabled:opacity-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple lg:size-12"
              >
                <ChevronLeft size={23} />
              </button>
              <button
                type="button"
                onClick={() => moveGallery(1)}
                disabled={!canNext}
                aria-label="Next occasion"
                className="pointer-events-auto translate-x-1/3 grid size-11 place-items-center rounded-full border border-luxury-gold bg-brand-white text-royal-purple shadow-lg transition-colors hover:bg-luxury-gold hover:text-deep-purple disabled:pointer-events-none disabled:opacity-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple lg:size-12"
              >
                <ChevronRight size={23} />
              </button>
            </div>
          )}
        </div>
        {/* ========================================
            COMPACT CAROUSEL CONTROLS
        ======================================== */}
        {hasOverflow && (
          <div className="mx-auto mt-3 flex w-full max-w-[300px] items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => moveGallery(-1)}
              disabled={!canPrevious}
              aria-label="Previous occasion"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-luxury-gold/50 bg-brand-white text-royal-purple shadow-sm transition-colors hover:bg-luxury-gold disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-royal-purple"
            >
              <ChevronLeft size={19} />
            </button>
            {/* Golden progress indicator */}
            <div className="min-w-0 flex-1">
              <div
                aria-hidden="true"
                className="relative h-1.5 overflow-hidden rounded-full bg-royal-purple/10"
              >
                <span
                  style={{ left: `${progress * 0.75}%` }}
                  className="absolute top-0 h-full w-1/4 rounded-full bg-linear-to-r from-luxury-gold to-light-gold transition-[left] duration-200 motion-reduce:transition-none"
                />
              </div>
              <p className="mt-1.5 text-center text-[10px] font-medium text-secondary-text">
                {String(activeIndex + 1).padStart(2, "0")}
                <span className="mx-1 text-luxury-gold">/</span>
                {String(occasions.length).padStart(2, "0")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => moveGallery(1)}
              disabled={!canNext}
              aria-label="Next occasion"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-luxury-gold/50 bg-brand-white text-royal-purple shadow-sm transition-colors hover:bg-luxury-gold disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-royal-purple"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        )}
      </section>
    </FestivalSection>
  );
}
