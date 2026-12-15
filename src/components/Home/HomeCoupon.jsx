"use client";
import { useEffect, useRef, useState } from "react";
import {
  Gift,
  Crown,
  Cake,
  Heart,
  Sparkles,
  Ticket,
  ChevronLeft,
  ChevronRight,
  Info,
} from "lucide-react";
import Link from "next/link";
import { coupons as couponRules } from "@/data/coupons";
import CopyCoupon from "./CopyCoupon";
import {
  FestivalSection,
  FestivalAccent,
} from "@/components/Global/FestivalExperience";
const couponArtwork = [
  {
    id: 1,
    title: "Celebration Gift",
    amount: "₹300",
    code: "DEMO300",
    description: "A little extra magic for your celebration.",
    category: "Celebration offer",
    icon: Gift,
    colors: {
      primary: "#712487",
      secondary: "#26083F",
      accent: "#EBD58A",
      paper: "#FFF8E4",
    },
  },
  {
    id: 2,
    title: "Birthday Special",
    amount: "₹500",
    code: "BDAY500",
    description: "Make your birthday even more memorable.",
    category: "Birthday offer",
    icon: Cake,
    colors: {
      primary: "#AD426F",
      secondary: "#50112E",
      accent: "#FFD4DD",
      paper: "#FFF1F5",
    },
  },
  {
    id: 3,
    title: "Couple Special",
    amount: "10%",
    code: "LOVE10",
    description: "Celebrate beautiful moments together.",
    category: "Couple offer",
    icon: Heart,
    colors: {
      primary: "#36766D",
      secondary: "#123B36",
      accent: "#D6E9B9",
      paper: "#F1F8E9",
    },
  },
  {
    id: 4,
    title: "Royal Celebration",
    amount: "₹700",
    code: "ROYAL700",
    description: "Give your special day a royal touch.",
    category: "Premium offer",
    icon: Crown,
    colors: {
      primary: "#997036",
      secondary: "#3C2310",
      accent: "#FFE6A5",
      paper: "#FFF8E7",
    },
  },
  {
    id: 5,
    title: "Festival Surprise",
    amount: "15%",
    code: "FEST15",
    description: "Add more sparkle to festive celebrations.",
    category: "Festival offer",
    icon: Sparkles,
    colors: {
      primary: "#435EA6",
      secondary: "#17264B",
      accent: "#CFDFFF",
      paper: "#F0F4FF",
    },
  },
];
const coupons = [
  ...couponArtwork,
  {
    ...couponArtwork[0],
    id: 6,
    code: "IRIS100",
    title: "Iris Theatre Exclusive",
    description: "Save on your Iris Theatre celebration.",
    category: "Theatre offer",
  },
]
  .filter((c) =>
    couponRules.some((r) => r.code === c.code && r.enabled !== false),
  )
  .map((c) => {
    const r = couponRules.find((r) => r.code === c.code);
    return {
      ...c,
      title: r.title,
      amount: r.amount ? `₹${r.amount}` : `${r.percent}%`,
    };
  });
export default function HomeCoupon() {
  const carouselRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Synchronise navigation with native scrolling.

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    function updateCarousel() {
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      setCanPrevious(carousel.scrollLeft > 2);
      setCanNext(carousel.scrollLeft < maxScroll - 2);
      const carouselRect = carousel.getBoundingClientRect();
      const padding =
        parseFloat(window.getComputedStyle(carousel).paddingLeft) || 0;
      const start = carouselRect.left + padding;
      let nearestIndex = 0;
      let nearestDistance = Infinity;
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const distance = Math.abs(card.getBoundingClientRect().left - start);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
      setActiveIndex(nearestIndex);
    }
    updateCarousel();
    carousel.addEventListener("scroll", updateCarousel, { passive: true });
    const observer = new ResizeObserver(updateCarousel);
    observer.observe(carousel);
    return () => {
      carousel.removeEventListener("scroll", updateCarousel);
      observer.disconnect();
    };
  }, []);
  function getScrollBehavior() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
  }
  function goToCoupon(index) {
    const carousel = carouselRef.current;
    const card = cardRefs.current[index];
    if (!carousel || !card) return;
    const padding =
      parseFloat(window.getComputedStyle(carousel).paddingLeft) || 0;
    const offset =
      card.getBoundingClientRect().left -
      carousel.getBoundingClientRect().left +
      carousel.scrollLeft -
      padding;
    carousel.scrollTo({ left: offset, behavior: getScrollBehavior() });
  }
  function moveCarousel(direction) {
    const carousel = carouselRef.current;
    const firstCard = cardRefs.current[0];
    if (!carousel || !firstCard) return;
    const gap = parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
    carousel.scrollBy({
      left: direction * (firstCard.offsetWidth + gap),
      behavior: getScrollBehavior(),
    });
  }
  return (
    <FestivalSection alternate>
      <section
        aria-labelledby="coupon-heading"
        className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {/* ==============================
            SECTION HEADER
        ============================== */}
        <div data-scroll-reveal="up" className="mb-4 text-center sm:mb-5">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-luxury-gold" />
            <Gift size={18} className="text-luxury-gold" />
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-royal-purple sm:text-xs">
              A little gift from us
            </p>
            <span className="h-px w-8 bg-luxury-gold" />
          </div>
          <h2
            id="coupon-heading"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
          >
            <FestivalAccent />
            Unlock
            <span className="italic text-royal-purple">exclusive offers</span>
            <FestivalAccent />
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-secondary-text sm:text-base">
            More celebrations. More savings. More memories. Explore our
            collection of sample celebration vouchers.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-luxury-gold/40 bg-brand-white px-4 py-2">
            <Ticket size={16} className="text-royal-purple" />
            <span className="text-xs font-bold text-royal-purple">
              {coupons.length} sample vouchers to explore
            </span>
          </div>
        </div>
        {/* ==============================
            COUPON CAROUSEL
        ============================== */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Carnival Castle gift vouchers"
          className="relative"
        >
          {/* Mobile: 80% main coupon
              Tablet: 2 coupons
              Desktop: 3 coupons */}
          <div
            ref={carouselRef}
            className="-mx-4 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto overscroll-x-contain px-[10%] py-3 scroll-px-[10%] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:gap-3 sm:px-0 sm:scroll-px-0 lg:gap-4"
          >
            {coupons.map((coupon, index) => {
              const Icon = coupon.icon;
              return (
                <article
                  key={coupon.id}
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${coupons.length}: ${coupon.title}`}
                  style={{
                    "--coupon-primary": coupon.colors.primary,
                    "--coupon-secondary": coupon.colors.secondary,
                    "--coupon-accent": coupon.colors.accent,
                    "--coupon-paper": coupon.colors.paper,
                  }}
                  className="group relative isolate flex min-w-0 shrink-0 snap-start basis-full flex-col overflow-hidden rounded-2xl shadow-[0_8px_25px_rgba(38,8,63,0.12)] transition-shadow duration-500 hover:shadow-[0_15px_35px_rgba(38,8,63,0.23)] sm:basis-[calc((100%_-_20px)/2)] sm:rounded-3xl lg:basis-[calc((100%_-_48px)/3)]"
                >
                  {/* ==============================
                      COUPON TOP — PREMIUM VOUCHER
                  ============================== */}
                  <div className="relative isolate flex min-h-[290px] flex-col items-center justify-center overflow-hidden bg-linear-to-br from-[var(--coupon-primary)] to-[var(--coupon-secondary)] px-5 py-4 text-center sm:min-h-[320px]">
                    {/* Decorative Pattern */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 opacity-10"
                      style={{
                        backgroundImage:
                          "radial-gradient(var(--coupon-accent) 1px, transparent 1px)",
                        backgroundSize: "18px 18px",
                      }}
                    />
                    {/* Ambient Glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 -z-10 size-52 rounded-full bg-[var(--coupon-accent)] opacity-15 blur-[65px]"
                    />
                    {/* Double Decorative Frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-2xl border border-[var(--coupon-accent)]/60"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[17px] rounded-xl border border-[var(--coupon-accent)]/20"
                    />
                    {/* Corner Ornaments */}
                    <span className="absolute left-5 top-5 size-5 rounded-tl-md border-l-2 border-t-2 border-[var(--coupon-accent)]" />
                    <span className="absolute right-5 top-5 size-5 rounded-tr-md border-r-2 border-t-2 border-[var(--coupon-accent)]" />
                    <span className="absolute bottom-5 left-5 size-5 rounded-bl-md border-b-2 border-l-2 border-[var(--coupon-accent)]" />
                    <span className="absolute bottom-5 right-5 size-5 rounded-br-md border-b-2 border-r-2 border-[var(--coupon-accent)]" />
                    {/* Large Background Icon */}
                    <Icon
                      aria-hidden="true"
                      strokeWidth={0.6}
                      className="pointer-events-none absolute -bottom-14 -right-12 -z-10 size-60 rotate-[-20deg] text-[var(--coupon-accent)] opacity-[0.07]"
                    />
                    {/* Main Coupon Icon */}
                    <div className="mb-4 grid size-14 place-items-center rounded-full border border-[var(--coupon-accent)]/50 bg-white/10 text-[var(--coupon-accent)] shadow-lg backdrop-blur-md transition-transform duration-500 motion-safe:group-hover:scale-110">
                      <Icon size={27} strokeWidth={1.6} />
                    </div>
                    {/* Brand */}
                    <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[var(--coupon-accent)]">
                      Carnival Castle
                    </p>
                    {/* Coupon Name */}
                    <h3 className="mt-3 font-serif text-xl font-bold text-white sm:text-2xl">
                      {coupon.title}
                    </h3>
                    {/* Discount Amount */}
                    <div className="my-3 bg-linear-to-br from-white via-[var(--coupon-accent)] to-[var(--coupon-accent)] bg-clip-text font-serif text-[clamp(3.5rem,9vw,5rem)] font-bold leading-none text-transparent">
                      {coupon.amount}
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--coupon-accent)]">
                      Illustrative discount
                    </p>
                    {/* Decorative Divider */}
                    <div className="my-4 flex items-center gap-3">
                      <span className="h-px w-10 bg-[var(--coupon-accent)]/40" />
                      <Sparkles
                        size={14}
                        className="text-[var(--coupon-accent)]"
                      />
                      <span className="h-px w-10 bg-[var(--coupon-accent)]/40" />
                    </div>
                    <p className="max-w-[220px] text-xs leading-relaxed text-white/90 sm:text-sm">
                      {coupon.description}
                    </p>
                    {/* Hover Shine Effect */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-full top-0 h-full w-1/2 skew-x-[-25deg] bg-linear-to-r from-transparent via-white/15 to-transparent transition-[left] duration-1000 group-hover:left-[160%] motion-reduce:hidden"
                    />
                  </div>
                  {/* ==============================
                      PERFORATED TICKET SEPARATOR
                  ============================== */}
                  <div
                    aria-hidden="true"
                    className="relative h-5 shrink-0 bg-[var(--coupon-accent)] [mask-image:radial-gradient(circle_at_0%_50%,transparent_9px,#000_10px),radial-gradient(circle_at_100%_50%,transparent_9px,#000_10px)] [mask-composite:intersect]"
                  >
                    <div className="absolute inset-x-4 top-1/2 border-t border-dashed border-[var(--coupon-secondary)]/50" />
                  </div>
                  {/* ==============================
                      COUPON BOTTOM — COPY CODE
                  ============================== */}
                  <div className="relative flex flex-1 flex-col bg-[var(--coupon-paper)] px-4 pb-3 pt-4 text-center sm:px-5">
                    <div className="mb-4 flex items-center justify-center gap-2">
                      <Gift
                        size={14}
                        className="text-[var(--coupon-secondary)]"
                      />
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--coupon-secondary)]">
                        {coupon.category}
                      </p>
                    </div>
                    <div className="mt-auto">
                      <CopyCoupon
                        code={coupon.code}
                        color={coupon.colors.secondary}
                        accent={coupon.colors.accent}
                      />
                    </div>
                    <Link
                      href={`/bookingsummary?source=coupon&coupon=${encodeURIComponent(coupon.code)}`}
                      className="cc-gold-button mt-2 w-full"
                    >
                      Book with this coupon
                    </Link>
                    <p className="mt-3 text-[10px] text-[var(--coupon-secondary)]/80">
                      Illustrative offer · No real redemption
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
          {/* ==============================
              CAROUSEL NAVIGATION
          ============================== */}
          <div className="mt-3 flex items-center justify-center gap-4 sm:mt-3">
            {/* Previous Button */}
            <button
              type="button"
              disabled={!canPrevious}
              onClick={() => moveCarousel(-1)}
              aria-label="Previous coupon"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-luxury-gold/50 bg-brand-white text-royal-purple shadow-sm transition-colors hover:bg-luxury-gold hover:text-deep-purple disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple"
            >
              <ChevronLeft size={22} />
            </button>
            {/* Coupon Progress */}
            <div className="flex flex-wrap items-center justify-center gap-1">
              {coupons.map((coupon, index) => (
                <button
                  key={coupon.id}
                  type="button"
                  onClick={() => goToCoupon(index)}
                  aria-label={`Show ${coupon.title}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className="flex h-10 min-w-6 items-center justify-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-royal-purple"
                >
                  <span
                    className={`
                      h-2 rounded-full
                      transition-all duration-300
                      motion-reduce:transition-none
                      ${activeIndex === index ? "w-7 bg-royal-purple" : "w-2 bg-royal-purple/20"}
                    `}
                  />
                </button>
              ))}
            </div>
            {/* Next Button */}
            <button
              type="button"
              disabled={!canNext}
              onClick={() => moveCarousel(1)}
              aria-label="Next coupon"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-luxury-gold/50 bg-brand-white text-royal-purple shadow-sm transition-colors hover:bg-luxury-gold hover:text-deep-purple disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple"
            >
              <ChevronRight size={22} />
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-secondary-text">
            Swipe or use the arrows to explore offers
          </p>
        </div>
        {/* ==============================
            VOUCHER INFORMATION
        ============================== */}
        <div
          data-scroll-reveal="fade"
          className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-2 rounded-xl border border-luxury-gold/20 bg-brand-white/60 px-4 py-3"
        >
          <Info size={16} className="mt-0.5 shrink-0 text-royal-purple" />
          <p className="text-xs leading-relaxed text-secondary-text">
            These vouchers are example discounts for the offline booking
            illustrative only. They are not real promotions.
          </p>
        </div>
      </section>
    </FestivalSection>
  );
}
