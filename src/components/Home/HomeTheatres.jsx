"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Pause,
  Play,
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FestivalSection } from "@/components/Global/FestivalExperience";
import { theaters } from "@/data/site";
import { theatreArtwork } from "@/data/theatreArtwork";

const TOTAL = theatreArtwork.length;
const formatNumber = (number) => String(number).padStart(2, "0");
const arrowClass =
  "grid size-11 shrink-0 place-items-center rounded-full border border-luxury-gold/60 bg-brand-white text-royal-purple shadow-sm transition-colors hover:bg-luxury-gold hover:text-deep-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple";
export default function HomeTheatres() {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const drag = useRef(null);
  const suppressClick = useRef(false);
  const [visible, setVisible] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const viewport = carouselRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPlaying(!motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    const resize = new ResizeObserver(() => {
      setVisible(Math.round(viewport.clientWidth / viewport.firstElementChild.offsetWidth));
    });
    resize.observe(viewport);
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    });
    observer.observe(viewport);
    return () => {
      resize.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  const rotating = playing && inView && !hovered && !focused && !dragging;
  useEffect(() => {
    if (!rotating) return;
    const timer = setTimeout(() => {
      setActiveIndex((current) => (current + 1) % TOTAL);
    }, 5000);
    return () => clearTimeout(timer);
  }, [rotating, activeIndex]);

  function step(direction) {
    setActiveIndex((current) => (current + direction + TOTAL) % TOTAL);
  }

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    drag.current = { id: event.pointerId, x: event.clientX };
    setDragging(true);
    const target = event.target.closest("a") || event.currentTarget;
    target.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    if (drag.current?.id !== event.pointerId) return;
    const delta = event.clientX - drag.current.x;
    if (Math.abs(delta) > 6) suppressClick.current = true;
    const limit = event.currentTarget.firstElementChild.offsetWidth;
    const offset = Math.max(-limit, Math.min(limit, delta));
    event.currentTarget.style.setProperty("--drag", offset + "px");
  }

  function endDrag(event) {
    if (drag.current?.id !== event.pointerId) return;
    const delta = event.clientX - drag.current.x;
    drag.current = null;
    setDragging(false);
    event.currentTarget.style.removeProperty("--drag");
    if (event.type === "pointerup" && Math.abs(delta) > 35) {
      suppressClick.current = true;
      step(delta < 0 ? 1 : -1);
    }
  }

  return (
    <FestivalSection alternate>
      <section
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        aria-labelledby="private-theatres-heading"
        className="relative mx-auto w-full max-w-7xl px-4 py-4 sm:px-5 sm:py-7 lg:px-8"
      >
        <header className="mb-2 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 md:mb-7">
          <div>
            <p className="mb-2 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-royal-purple">
              <span aria-hidden="true" className="h-px w-9 bg-luxury-gold" />
              {TOTAL} themes in Hyderabad
            </p>
            <h2
              id="private-theatres-heading"
              className="text-balance font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
            >
              Private theatres{" "}
              <em className="text-royal-purple">&amp; experiences</em>
            </h2>
          </div>
          <Link
            href="/locations"
            className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-royal-purple hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            All theatres
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </header>

        <div
          ref={carouselRef}
          role="group"
          aria-label="Private theatre collection"
          className="-mx-4 grid grid-cols-[76%] justify-center overflow-clip py-2 select-none
            touch-pan-y touch-pinch-zoom [--gap:12px] data-dragging:[&_a]:cursor-grabbing
            sm:-mx-5 md:mx-0 md:justify-start md:[--gap:20px]
            md:grid-cols-[calc((100%_-_var(--gap))/2)]
            lg:grid-cols-[calc((100%_-_2*var(--gap))/3)]
            xl:grid-cols-[calc((100%_-_3*var(--gap))/4)]"
          data-dragging={dragging || undefined}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onDragStart={(event) => event.preventDefault()}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onClickCapture={(event) => {
            if (event.detail && suppressClick.current) event.preventDefault();
          }}
        >
          {theatreArtwork.map((theatre, index) => {
            // Wrap offscreen so both neighbours stay mounted across the seam.
            const slot = ((index - activeIndex + TOTAL + 3) % TOTAL) - 3;
            const route = theaters.find((item) => item.name === theatre.name);
            return (
              <div
                key={theatre.name}
                className={`col-start-1 row-start-1 flex min-w-0
                  ${slot !== 0 ? "max-md:scale-[0.93] max-md:opacity-[0.58]" : ""}
                  ${dragging || slot === -3 || slot === TOTAL - 4
                    ? "transition-none"
                    : "motion-safe:transition-[translate,opacity,scale] motion-safe:duration-[420ms,300ms,350ms] motion-safe:ease-[cubic-bezier(.22,.68,.28,1),ease,ease]"
                  }`}
                style={{
                  translate: `calc(${slot} * (100% + var(--gap)) + var(--drag, 0px)) 0`,
                }}
                inert={slot < 0 || slot >= visible}
              >
                <Link
                  href={route ? `/theaters/${route.slug}` : "/locations"}
                  aria-label={`Explore ${theatre.name}`}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-royal-purple/10 bg-brand-white shadow-sm hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-light-lavender">
                    <Image
                      src={theatre.img}
                      alt={`Interior of ${theatre.name}`}
                      fill
                      sizes="(max-width: 767px) 82vw, (max-width: 1023px) 48vw, (max-width: 1279px) 32vw, 289px"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-serif text-2xl font-bold leading-tight text-primary-text lg:text-xl xl:text-2xl">
                      {theatre.name}
                    </h3>
                    <div className="mt-3 mb-4 flex flex-wrap gap-1.5">
                      {theatre.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-light-lavender px-2 py-1 text-xs font-medium text-royal-purple"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="mt-auto flex items-center justify-between border-t border-luxury-gold/30 pt-3 text-sm font-semibold text-royal-purple">
                      Explore theatre
                      <ArrowRight size={18} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-center gap-4">
          <button type="button" className={arrowClass} onClick={() => step(-1)} aria-label="Previous theatre">
            <ChevronLeft size={20} />
          </button>
          <span aria-live={rotating ? "off" : "polite"} aria-atomic="true" className="text-sm font-semibold tabular-nums text-royal-purple">
            {formatNumber(activeIndex + 1)} <span className="text-secondary-text">/ {formatNumber(TOTAL)}</span>
          </span>
          <button type="button" className={arrowClass} onClick={() => step(1)} aria-label="Next theatre">
            <ChevronRight size={20} />
          </button>
          <button
            type="button"
            className={arrowClass}
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>

        <div className="mt-6 flex justify-center md:mt-9">
          <Link
            href="/booknow"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-royal-purple px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-deep-purple focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple"
          >
            Book your theatre
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </FestivalSection>
  );
}
