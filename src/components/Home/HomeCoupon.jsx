"use client";
import { useEffect, useRef, useState } from "react";
import {
  Gift,
  Crown,
  Cake,
  Heart,
  Sparkles,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { coupons as couponRules } from "@/data/coupons";
import CopyCoupon from "./CopyCoupon";
import { FestivalSection } from "@/components/Global/FestivalExperience";
const couponArtwork = [
  {
    id: 1,
    code: "DEMO300",
    description: "A little extra magic for your celebration.",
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
    code: "BDAY500",
    description: "For birthday celebrations.",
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
    code: "LOVE10",
    description: "For anniversaries and proposals.",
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
    code: "ROYAL700",
    description: "For Premium plan bookings.",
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
    code: "FEST15",
    description: "Add more sparkle to festive celebrations.",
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
    description: "Save on your Iris Theatre celebration.",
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
  const [pageCount, setPageCount] = useState(coupons.length);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Synchronise navigation with native scrolling.

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    function updateCarousel() {
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
      const stride = (cardRefs.current[0]?.offsetWidth || 1) + gap;
      setPageCount(Math.round(maxScroll / stride) + 1);
      setCanPrevious(carousel.scrollLeft > 2);
      setCanNext(carousel.scrollLeft < maxScroll - 2);
      setActiveIndex(Math.round(carousel.scrollLeft / stride));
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
    const firstCard = cardRefs.current[0];
    const offset = card.offsetLeft - firstCard.offsetLeft;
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
        <header className="mb-3 text-center sm:mb-5">
          <h2 id="coupon-heading" className="font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl">
            Unlock <em className="text-royal-purple">exclusive offers</em>
          </h2>
          <p className="mt-2 text-sm text-secondary-text">
            These sample vouchers are for demo bookings only and cannot be redeemed.
          </p>
        </header>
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
            className="relative -mx-4 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto overscroll-x-contain px-[10%] py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:gap-4 sm:px-0"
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
                  className="flex min-w-0 shrink-0 basis-full snap-center flex-col overflow-hidden rounded-2xl bg-(--coupon-paper) shadow-md transition-shadow hover:shadow-lg sm:basis-[calc((100%_-_1rem)/2)] sm:snap-start lg:basis-[calc((100%_-_2rem)/3)]"
                >
                  <div className="relative flex-1 bg-linear-to-br from-(--coupon-primary) to-(--coupon-secondary) p-5 text-white sm:p-6">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 text-(--coupon-accent)">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <h3 className="font-serif text-lg font-bold leading-tight sm:text-xl">
                        {coupon.title}
                      </h3>
                    </div>
                    <p className="mt-3 flex items-baseline gap-2 text-(--coupon-accent)">
                      <span className="font-serif text-4xl font-bold sm:text-5xl">{coupon.amount}</span>
                      <span className="text-sm font-bold tracking-widest">OFF</span>
                    </p>
                    <p className="mt-1 text-sm leading-5 text-white/95">{coupon.description}</p>
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex translate-y-1/2 items-center gap-1">
                      <span className="-ml-2 size-4 rounded-full bg-(--coupon-paper)" />
                      <span className="flex-1 border-t border-dashed border-(--coupon-secondary)/35" />
                      <span className="-mr-2 size-4 rounded-full bg-(--coupon-paper)" />
                    </div>
                  </div>
                  <div className="px-4 pt-4 pb-2 sm:px-5">
                    <CopyCoupon
                      code={coupon.code}
                      color={coupon.colors.secondary}
                      accent={coupon.colors.accent}
                    />
                    <Link
                      href={`/bookingsummary?source=coupon&coupon=${encodeURIComponent(coupon.code)}`}
                      className="mt-3 mb-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-royal-purple to-deep-purple px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple motion-safe:transition-[translate,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
                    >
                      Book with this coupon
                      <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 text-light-gold" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          {/* ==============================
              CAROUSEL NAVIGATION
          ============================== */}
          <div className="mt-2 flex items-center justify-center gap-2 sm:gap-4">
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
              {coupons.slice(0, pageCount).map((coupon, index) => (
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
        </div>
      </section>
    </FestivalSection>
  );
}
