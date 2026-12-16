"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Cake,
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Gem,
  Heart,
  PartyPopper,
} from "lucide-react";
import { FestivalSection } from "@/components/Global/FestivalExperience";
import { occasions } from "@/data/site";

const artwork = {
  birthday: { icon: Cake },
  anniversary: { icon: CalendarHeart, position: "object-[25%_center]" },
  proposals: { icon: Gem, position: "object-[75%_center]" },
  "bride-to-be": { icon: Heart },
  kids: { icon: PartyPopper },
};

const arrowClass =
  "grid size-11 place-items-center rounded-full border border-luxury-gold/60 bg-brand-white text-royal-purple shadow-sm transition-colors enabled:hover:bg-royal-purple enabled:hover:text-white disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple";

export default function HomeOccasions() {
  const galleryRef = useRef(null);
  const [active, setActive] = useState(0);
  const [positions, setPositions] = useState(1);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || !gallery.firstElementChild) return;

    function syncGallery() {
      const gap = parseFloat(getComputedStyle(gallery).columnGap);
      const stride = gallery.firstElementChild.getBoundingClientRect().width + gap;
      const last = Math.round((gallery.scrollWidth - gallery.clientWidth) / stride);
      setPositions(last + 1);
      setActive(Math.max(0, Math.min(last, Math.round(gallery.scrollLeft / stride))));
    }

    const observer = new ResizeObserver(syncGallery);
    observer.observe(gallery);
    observer.observe(gallery.firstElementChild);
    gallery.addEventListener("scroll", syncGallery, { passive: true });
    return () => {
      observer.disconnect();
      gallery.removeEventListener("scroll", syncGallery);
    };
  }, []);

  function goTo(index) {
    const gallery = galleryRef.current;
    const card = gallery.children[index];
    if (card) gallery.scrollTo({ left: card.offsetLeft });
  }

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + (event.key === "ArrowLeft" ? -1 : 1));
    }
  }

  if (!occasions.length) return null;
  return (
    <FestivalSection alternate>
      <section
        aria-labelledby="occasions-heading"
        className="relative mx-auto w-full max-w-7xl px-4 py-4 sm:px-5 sm:py-7 lg:px-8"
      >
        <header className="mb-3 text-center sm:mb-5">
          <div aria-hidden="true" className="mb-3 flex items-center justify-center gap-2">
            <span className="h-px w-12 bg-linear-to-r from-transparent to-luxury-gold" />
            <span className="grid size-3 rotate-45 place-items-center border border-luxury-gold">
              <span className="size-1 bg-luxury-gold" />
            </span>
            <span className="h-px w-12 bg-linear-to-l from-transparent to-luxury-gold" />
          </div>
          <h2
            id="occasions-heading"
            className="text-balance font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
          >
            Occasions we <em className="text-royal-purple">celebrate</em>
          </h2>
        </header>

        <div
          ref={galleryRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Celebration occasions"
          tabIndex={positions > 1 ? 0 : -1}
          onKeyDown={handleKeyDown}
          className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain py-3 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-royal-purple motion-safe:scroll-smooth md:gap-4 [&::-webkit-scrollbar]:hidden"
        >
          {occasions.map((occasion, index) => {
            const { icon: Icon = PartyPopper, position = "object-center" } =
              artwork[occasion.slug] || {};
            return (
              <article
                key={occasion.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${occasions.length}`}
                className="min-w-0 shrink-0 basis-[calc((100%_-_12px)/2)] snap-start md:basis-[calc((100%_-_32px)/3)] lg:basis-[calc((100%_-_48px)/4)] xl:basis-[calc((100%_-_64px)/5)]"
              >
                <Link
                  href={`/occasions/${occasion.slug}`}
                  aria-label={`Explore ${occasion.name}`}
                  className="group relative isolate flex aspect-[3/4] items-end overflow-hidden rounded-2xl bg-deep-purple p-3 text-white shadow-md hover:shadow-[0_6px_16px_rgba(198,151,61,0.35)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-light-gold motion-safe:transition-[translate,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 sm:rounded-3xl sm:p-5"
                >
                  {occasion.image && (
                    <Image
                      src={occasion.image}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 48vw, (max-width: 1023px) 32vw, (max-width: 1279px) 24vw, 231px"
                      className={`-z-20 object-cover ${position} motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105`}
                    />
                  )}
                  <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-[inherit] border border-[#EACB88] bg-linear-to-t from-[#21082F] via-[#380F4B]/45 via-40% to-transparent to-80%" />
                  <span aria-hidden="true" className="absolute inset-1.5 rounded-[11px] border border-[#FFE6AC]/30 transition-colors group-hover:border-light-gold/60 sm:inset-2 sm:rounded-2xl">
                    <span className="absolute -top-px -left-px size-6 rounded-tl-[11px] border-t border-l border-light-gold sm:rounded-tl-2xl" />
                    <span className="absolute -right-px -bottom-px size-6 rounded-br-[11px] border-r border-b border-light-gold sm:rounded-br-2xl" />
                  </span>
                  <span aria-hidden="true" className="absolute top-3 right-3 grid size-8 place-items-center rounded-full border border-light-gold/60 bg-deep-purple/35 text-white backdrop-blur-md transition-colors group-hover:bg-light-gold group-hover:text-deep-purple group-focus-visible:bg-light-gold group-focus-visible:text-deep-purple sm:top-4 sm:right-4 sm:size-10">
                    <ArrowUpRight size={18} />
                  </span>
                  <div className="min-w-0">
                    <div aria-hidden="true" className="mb-1.5 flex items-center gap-2 text-light-gold">
                      <span className="grid size-8 place-items-center rounded-full border border-light-gold/45 bg-white/10 backdrop-blur-md sm:size-10">
                        <Icon size={18} strokeWidth={1.7} />
                      </span>
                      <span className="h-px w-8 bg-linear-to-r from-light-gold to-transparent" />
                    </div>
                    <h3 className="font-serif text-[17px] font-bold leading-tight tracking-tight text-white min-[360px]:text-xl sm:text-[26px]">
                      {occasion.name}
                    </h3>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>

        {positions > 1 && (
          <div className="mt-2 flex items-center justify-center gap-3">
            <button type="button" className={arrowClass} aria-label="Previous occasion" disabled={active === 0} onClick={() => goTo(active - 1)}>
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center rounded-full border border-luxury-gold/30 bg-brand-white/80 px-1 shadow-sm">
              {occasions.slice(0, positions).map((occasion, index) => (
                <button
                  key={occasion.slug}
                  type="button"
                  aria-label={`Start with ${occasion.name}`}
                  aria-current={active === index ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className="grid h-11 w-8 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-royal-purple"
                >
                  <span className={`h-1.5 rounded-full motion-safe:transition-all ${active === index ? "w-6 bg-linear-to-r from-royal-purple to-deep-purple" : "w-1.5 bg-royal-purple/25"}`} />
                </button>
              ))}
            </div>
            <button type="button" className={arrowClass} aria-label="Next occasion" disabled={active === positions - 1} onClick={() => goTo(active + 1)}>
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </section>
    </FestivalSection>
  );
}
