"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Sparkles,
  Crown,
  Film,
  Ticket,
  Heart,
} from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
  FestivalBadge,
  FestivalStripe,
  FestivalCTAIcon,
} from "@/components/Global/FestivalExperience";
import { theaters } from "@/data/site";
import { theatreArtwork as BD_THEMES } from '@/data/theatreArtwork';
const TOTAL = BD_THEMES.length;
const formatNumber = (number) => String(number).padStart(2, "0");
const arrowClass =
  "grid size-10 shrink-0 place-items-center rounded-full border border-luxury-gold/60 bg-brand-white text-royal-purple shadow-sm transition-colors hover:bg-luxury-gold hover:text-deep-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple";
export default function HomeTheatres() {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Detect the centred mobile carousel card.
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    let frame = 0;
    function updateActiveCard() {
      if (window.innerWidth >= 768) return;
      const center = carousel.scrollLeft + carousel.clientWidth / 2;
      let nearest = 0;
      let distance = Infinity;
      Array.from(carousel.children).forEach((card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const difference = Math.abs(center - cardCenter);
        if (difference < distance) {
          distance = difference;
          nearest = index;
        }
      });
      setActiveIndex(nearest);
    }
    function handleScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveCard);
    }
    carousel.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleScroll)
        : null;
    observer?.observe(carousel);
    updateActiveCard();
    return () => {
      carousel.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  // Navigate to a selected theatre.
  function goToSlide(index) {
    const carousel = carouselRef.current;
    if (!carousel || !TOTAL) return;
    const next = ((index % TOTAL) + TOTAL) % TOTAL;
    const card = carousel.children[next];
    if (!card) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    carousel.scrollTo({
      left: card.offsetLeft - (carousel.clientWidth - card.offsetWidth) / 2,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }
  return (
    <FestivalSection alternate>
      <section
        aria-labelledby="private-theatres-heading"
        className="relative mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8"
      >
        {/* Section heading */}
        <div data-scroll-reveal="up" className="mb-4 text-center sm:mb-4">
          <div
            aria-hidden="true"
            className="mb-2 flex items-center justify-center gap-3"
          >
            <span className="h-px w-10 bg-linear-to-r from-transparent to-luxury-gold sm:w-16" />
            <Crown size={26} strokeWidth={1.5} className="text-luxury-gold" />
            <span className="h-px w-10 bg-linear-to-l from-transparent to-luxury-gold sm:w-16" />
          </div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-royal-purple sm:text-xs">
            The royal theatre collection
          </p>
          <h2
            id="private-theatres-heading"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
          >
            <FestivalAccent />
            Private theatres
            <span className="italic text-royal-purple">& experiences</span>
            <FestivalAccent />
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-secondary-text sm:text-sm">
            Discover beautifully decorated private theatres in Hyderabad. Choose
            your castle and create unforgettable memories.
          </p>
          <div
            aria-hidden="true"
            className="mt-3 flex items-center justify-center gap-2"
          >
            <span className="h-px w-8 bg-luxury-gold/60" />
            <Sparkles size={16} className="text-luxury-gold" />
            <span className="h-px w-8 bg-luxury-gold/60" />
          </div>
        </div>
        {/* Collection information */}
        <div
          data-scroll-reveal="fade"
          className="mb-3 flex items-center justify-between gap-2 rounded-xl border border-luxury-gold/30 bg-brand-white p-2.5 shadow-sm sm:mb-4 sm:px-4"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-luxury-gold/40 bg-linear-to-br from-royal-purple to-deep-purple text-light-gold sm:size-11">
              <Clapperboard size={21} strokeWidth={1.6} />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-royal-purple sm:text-xs">
                Explore the collection
              </p>
              <p className="mt-0.5 text-[10px] text-secondary-text sm:text-xs">
                {TOTAL} theatre themes
              </p>
            </div>
          </div>
          <Link
            href="/locations"
            className="group inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-luxury-gold/50 bg-light-lavender/50 px-3 py-2 text-[11px] font-bold text-royal-purple transition-colors hover:bg-luxury-gold hover:text-deep-purple sm:px-4 sm:text-sm"
          >
            All theatres
            <ArrowUpRight
              size={16}
              className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
        {/* Mobile carousel / Desktop bento grid */}
        <div
          data-scroll-reveal="fade"
          ref={carouselRef}
          role="region"
          aria-label="Private theatre collection"
          className="relative -mx-3 flex items-stretch gap-3 overflow-x-auto overscroll-x-contain snap-x snap-mandatory px-[10%] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-5 md:mx-0 md:grid md:grid-cols-2 md:gap-3 md:overflow-visible md:snap-none md:p-0 lg:grid-cols-4 lg:gap-4"
        >
          {BD_THEMES.map((theatre, index) => {
            const route = theaters.find((item) => item.name === theatre.name);
            const href = route ? `/theaters/${route.slug}` : "/locations";
            const featured = index % 6 === 0 || index % 6 === 5;
            const active = activeIndex === index;
            return (
              <Link
                key={theatre.name}
                href={href}
                aria-label={`Explore ${theatre.name}`}
                style={{ "--theatre-color": theatre.color }}
                className={`
                  group relative block h-full min-w-0 shrink-0
                  basis-full snap-center snap-always rounded-2xl
                  focus-visible:outline-2 focus-visible:outline-offset-2
                  focus-visible:outline-royal-purple
                  ${featured ? "md:col-span-2" : "md:col-span-1"}
                `}
              >
                {/* Metallic golden card frame */}
                <article
                  className={`
                    relative isolate h-full overflow-hidden rounded-2xl
                    bg-linear-to-br from-[#98702D] via-[#FFF0BC] to-[#D7B64B]
                    p-[2px] shadow-sm
                    transition-[transform,opacity,box-shadow] duration-500
                    group-hover:shadow-[0_15px_40px_rgba(81,10,104,0.22)]
                    sm:rounded-3xl sm:p-[3px]
                    md:scale-100 md:opacity-100
                    motion-reduce:transition-none motion-reduce:transform-none
                    ${active ? "scale-100 opacity-100" : "scale-[0.94] opacity-70"}
                  `}
                >
                  <div className="h-full overflow-hidden rounded-[13px] bg-deep-purple p-[2px] sm:rounded-[20px] sm:p-[3px]">
                    <div
                      className={`
                        relative isolate flex h-full min-w-0 flex-col
                        justify-between overflow-hidden rounded-[11px]
                        bg-deep-purple p-4 text-white sm:rounded-[17px]
                        min-h-[340px] sm:min-h-[380px]
                        ${featured ? "md:min-h-[340px]" : "md:min-h-[310px]"}
                        lg:min-h-[330px]
                      `}
                    >
                      {/* Theatre photograph */}
                      <Image
                        src={theatre.img}
                        alt={`${theatre.name} private theatre at Carnival Castle Hyderabad`}
                        fill
                        sizes={
                          featured
                            ? "(max-width: 767px) 80vw, (max-width: 1023px) 95vw, 50vw"
                            : "(max-width: 767px) 80vw, (max-width: 1023px) 48vw, 25vw"
                        }
                        className="object-cover object-center transition-transform duration-1000 motion-safe:group-hover:scale-110 motion-reduce:transition-none"
                      />
                      {/* Cinematic overlays */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/95 via-black/15 to-black/30"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[var(--theatre-color)]/35 to-transparent"
                      />
                      {/* Golden interior border */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2 rounded-lg border border-light-gold/35 transition-colors duration-500 group-hover:border-light-gold/80 sm:rounded-xl"
                      />
                      {/* Golden corner ornaments */}
                      {[
                        "left-2.5 top-2.5 border-l border-t rounded-tl-sm",
                        "right-2.5 top-2.5 border-r border-t rounded-tr-sm",
                        "bottom-2.5 left-2.5 border-b border-l rounded-bl-sm",
                        "bottom-2.5 right-2.5 border-b border-r rounded-br-sm",
                      ].map((corner) => (
                        <span
                          key={corner}
                          aria-hidden="true"
                          className={`pointer-events-none absolute z-10 size-5 border-light-gold/80 ${corner}`}
                        />
                      ))}
                      {/* Theatre number and festival badge */}
                      <div className="relative z-20 flex flex-wrap items-start justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-light-gold/40 bg-deep-purple/65 px-2.5 py-1.5 text-xs font-bold text-light-gold backdrop-blur-md">
                          <Film size={15} />
                          {formatNumber(index + 1)}
                        </span>
                        <div className="max-w-full">
                          <FestivalBadge />
                        </div>
                      </div>
                      {/* Theatre details */}
                      <div className="relative z-20 mt-auto pt-7">
                        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-light-gold/30 bg-black/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-light-gold backdrop-blur-sm">
                          <Ticket size={13} />
                          Private theatre
                        </span>
                        <h3
                          className={`
                            font-serif text-3xl font-bold leading-tight
                            text-white drop-shadow-lg
                            ${featured ? "md:text-4xl" : "md:text-2xl"}
                          `}
                        >
                          {theatre.name}
                        </h3>
                        <div
                          aria-hidden="true"
                          className="my-2 flex items-center gap-1.5"
                        >
                          <span className="h-px w-5 bg-light-gold/70" />
                          <span className="size-1 rotate-45 bg-light-gold" />
                          <span className="h-px w-5 bg-light-gold/40" />
                        </div>
                        {/* Theme tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {theatre.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 text-[10px] font-medium leading-none text-white backdrop-blur-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        {/* Explore action */}
                        <div className="mt-3 flex items-center justify-between gap-2 border-t border-light-gold/25 pt-3">
                          <div className="min-w-0">
                            <p className="text-[9px] font-bold uppercase tracking-wider text-white/60">
                              Your celebration awaits
                            </p>
                            <p className="mt-1 text-sm font-bold text-light-gold">
                              Explore theatre
                            </p>
                          </div>
                          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#B58B32] bg-linear-to-br from-[#FFF0BC] via-[#D7B64B] to-[#B58B32] text-deep-purple shadow-md transition-transform motion-safe:group-hover:rotate-12 motion-safe:group-hover:scale-110">
                            <ArrowUpRight size={20} />
                          </span>
                        </div>
                      </div>
                      {/* Golden hover shine */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-full top-0 z-30 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
                        <FestivalStripe />
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
        {/* Mobile carousel controls */}
        {TOTAL > 1 && (
          <div className="mt-1 md:hidden">
            <div className="flex flex-wrap items-center justify-center gap-1">
              {BD_THEMES.map((theatre, index) => (
                <button
                  key={theatre.name}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`View ${theatre.name}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className="flex h-8 min-w-4 items-center justify-center focus-visible:outline-2 focus-visible:outline-royal-purple"
                >
                  <span
                    className={`
                      h-1.5 rounded-full transition-all duration-300
                      motion-reduce:transition-none
                      ${activeIndex === index ? "w-7 bg-linear-to-r from-[#B58B32] via-[#EBD58A] to-[#B58B32] shadow-[0_0_10px_rgba(215,182,75,0.4)]" : "w-1.5 bg-royal-purple/25"}
                    `}
                  />
                </button>
              ))}
            </div>
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-3 rounded-full border border-luxury-gold/40 bg-brand-white p-1.5 shadow-sm">
                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex - 1)}
                  aria-label="Previous theatre"
                  className={arrowClass}
                >
                  <ChevronLeft size={21} />
                </button>
                <div className="flex items-baseline gap-2 px-1 tabular-nums">
                  <span className="font-serif text-2xl font-bold text-royal-purple">
                    {formatNumber(activeIndex + 1)}
                  </span>
                  <span className="text-luxury-gold">/</span>
                  <span className="text-xs font-semibold text-secondary-text">
                    {formatNumber(TOTAL)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex + 1)}
                  aria-label="Next theatre"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-[#B58B32] bg-linear-to-br from-[#FFF0BC] via-[#D7B64B] to-[#B58B32] text-deep-purple shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
                >
                  <ChevronRight size={21} />
                </button>
              </div>
            </div>
            <p className="mt-2 text-center text-[10px] text-secondary-text">
              Swipe to discover more private theatres
            </p>
          </div>
        )}
        {/* Collection signature */}
        <div
          data-scroll-reveal="fade"
          className="mt-4 flex items-center justify-center gap-2"
        >
          <span className="h-px w-6 bg-luxury-gold/50 sm:w-12" />
          <Heart size={14} className="text-royal-purple" />
          <p className="text-center font-serif text-xs italic text-secondary-text sm:text-sm">
            Every castle has a story. Make it yours.
          </p>
          <span className="h-px w-6 bg-luxury-gold/50 sm:w-12" />
        </div>
        {/* Royal booking invitation */}
        <div
          data-scroll-reveal="fade"
          className="relative isolate mt-3 overflow-hidden rounded-2xl border border-luxury-gold/70 bg-linear-to-br from-[#712487] via-[#510A68] to-[#26083F] shadow-[0_10px_35px_rgba(81,10,104,0.15)] sm:mt-4 sm:rounded-3xl"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle, #EBD58A 0.8px, transparent 0.8px)",
              backgroundSize: "15px 15px",
            }}
          />
          <div className="pointer-events-none absolute -bottom-28 right-0 -z-10 h-[360px] w-[280px] rounded-t-full border border-light-gold/20" />
          <div className="pointer-events-none absolute -bottom-28 right-5 -z-10 h-[330px] w-[240px] rounded-t-full border border-light-gold/10" />
          <div className="pointer-events-none absolute inset-2 rounded-xl border border-light-gold/20 sm:inset-3 sm:rounded-2xl" />
          <div className="relative flex flex-col items-center gap-4 px-4 py-3 text-center sm:px-7 sm:py-4 lg:flex-row lg:gap-4 lg:text-left">
            {/* Crown medallion */}
            <div className="relative shrink-0 rounded-full bg-linear-to-br from-[#FFF4C4] via-[#D7B64B] to-[#98702D] p-[3px] shadow-xl">
              <span className="absolute -inset-1.5 rounded-full border border-dashed border-light-gold/50" />
              <div className="relative grid size-16 place-items-center rounded-full border-2 border-deep-purple bg-linear-to-br from-royal-purple to-deep-purple text-light-gold sm:size-20">
                <span className="absolute inset-1 rounded-full border border-light-gold/30" />
                <Crown size={34} strokeWidth={1.4} />
              </div>
              <Sparkles
                size={15}
                className="absolute -right-2 -top-2 text-light-gold"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-light-gold">
                Your celebration awaits
              </p>
              <h3 className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                Find your perfect{" "}
                <span className="italic text-light-gold">
                  celebration space.
                </span>
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                Choose your favourite theatre, personalise your decorations and
                celebrate beautifully.
              </p>
            </div>
            <Link
              href="/booknow"
              className="group relative isolate inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#B58B32] bg-linear-to-r from-[#D7B64B] via-[#F5E4A5] to-[#D7B64B] px-5 py-3 text-sm font-extrabold text-deep-purple shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold sm:w-auto sm:px-6"
            >
              <span className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/50 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden" />
              <FestivalCTAIcon />
              Book your theatre
              <ArrowRight
                size={19}
                className="transition-transform motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>
          <FestivalStripe />
        </div>
      </section>
    </FestivalSection>
  );
}
