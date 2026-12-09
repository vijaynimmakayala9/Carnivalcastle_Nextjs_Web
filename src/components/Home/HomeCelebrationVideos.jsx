"use client";
import { useState, useEffect, useRef } from "react";
import useNearViewport from "@/hooks/useNearViewport";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Instagram,
  ArrowUpRight,
  Crown,
  Sparkles,
  Clapperboard,
  Film,
} from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
  FestivalStripe,
} from "@/components/Global/FestivalExperience";
import { videos, site } from "@/data/site";

/* =========================================
   CAROUSEL CONFIGURATION
========================================= */

const AUTO_ROTATE_INTERVAL = 5000;
const navigationClass = `
  grid size-11 shrink-0
  place-items-center rounded-full

  border border-[#D7B64B]/70
  bg-brand-white text-royal-purple

  shadow-sm transition-colors duration-300

  hover:bg-luxury-gold
  hover:text-deep-purple

  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-royal-purple

  disabled:cursor-not-allowed
  disabled:opacity-40
`;
const formatNumber = (number) => String(number).padStart(2, "0");

/* =========================================
   ROYAL CINEMA SHOWCASE
========================================= */

export default function HomeCelebrationVideos() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const carouselRef = useRef(null);
  const videoRefs = useRef([]);
  const nearViewport = useNearViewport(carouselRef);
  const touchStart = useRef(null);
  const total = videos.length;

  /* =====================================
     REDUCED MOTION PREFERENCES
  ===================================== */

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  /* =====================================
     CAROUSEL VISIBILITY
  ===================================== */

  useEffect(() => {
    const element = carouselRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.intersectionRatio >= 0.25);
      },
      { threshold: [0, 0.25] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  /* =====================================
     BROWSER TAB VISIBILITY
  ===================================== */

  useEffect(() => {
    function updateVisibility() {
      setPageVisible(!document.hidden);
    }
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  /* =====================================
     CAROUSEL NAVIGATION
  ===================================== */

  function previousSlide() {
    if (total < 2) return;
    setActiveIndex((current) => (current - 1 + total) % total);
  }
  function nextSlide() {
    if (total < 2) return;
    setActiveIndex((current) => (current + 1) % total);
  }

  /* =====================================
     AUTOMATIC CAROUSEL ROTATION
  ===================================== */

  useEffect(() => {
    if (
      total < 2 ||
      !autoRotate ||
      isHovered ||
      isFocused ||
      reducedMotion ||
      !isVisible ||
      !pageVisible
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, AUTO_ROTATE_INTERVAL);
    return () => window.clearTimeout(timer);
  }, [
    total,
    activeIndex,
    autoRotate,
    isHovered,
    isFocused,
    reducedMotion,
    isVisible,
    pageVisible,
  ]);

  /* =====================================
     ACTIVE VIDEO AUTOPLAY
  ===================================== */

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === activeIndex && isVisible && pageVisible && !reducedMotion) {
        video.muted = true;
        video.play().catch(() => {
          // Native video controls remain available
          // when autoplay is blocked.
        });
      } else {
        video.pause();
      }
    });
  }, [activeIndex, isVisible, pageVisible, reducedMotion, nearViewport]);

  /* =====================================
     CIRCULAR 3D SLIDE POSITION
  ===================================== */

  function getOffset(index) {
    let offset = index - activeIndex;
    if (offset > total / 2) {
      offset -= total;
    }
    if (offset < -total / 2) {
      offset += total;
    }
    return offset;
  }

  /* =====================================
     MOBILE SWIPE NAVIGATION
  ===================================== */

  function handleTouchStart(event) {
    touchStart.current = null;

    // Do not interfere with native video controls.

    if (event.target.closest?.("video")) {
      return;
    }
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }
  function handleTouchEnd(event) {
    if (!touchStart.current) return;
    const touch = event.changedTouches[0];
    const distanceX = touch.clientX - touchStart.current.x;
    const distanceY = touch.clientY - touchStart.current.y;
    if (Math.abs(distanceX) > 50 && Math.abs(distanceX) > Math.abs(distanceY)) {
      if (distanceX > 0) {
        previousSlide();
      } else {
        nextSlide();
      }
    }
    touchStart.current = null;
  }

  /* =====================================
     KEYBOARD NAVIGATION
  ===================================== */

  function handleKeyDown(event) {
    if (event.target.tagName === "VIDEO") {
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousSlide();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
    }
    if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(total - 1);
    }
  }
  if (!total) return null;
  return (
    <FestivalSection>
      <section
        aria-labelledby="celebration-videos-heading"
        className="relative mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8"
      >
        {/* =====================================
            01. ROYAL CINEMA HEADING
        ===================================== */}
        <div data-scroll-reveal="up" className="mb-3 text-center sm:mb-3">
          {/* Golden cinema ornament */}
          <div
            aria-hidden="true"
            className="mb-2 flex items-center justify-center gap-3"
          >
            <span className="h-px w-10 bg-linear-to-r from-transparent to-luxury-gold sm:w-16" />
            <Clapperboard
              size={27}
              strokeWidth={1.5}
              className="text-luxury-gold"
            />
            <span className="h-px w-10 bg-linear-to-l from-transparent to-luxury-gold sm:w-16" />
          </div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-royal-purple sm:text-xs">
            Carnival Castle presents
          </p>
          <h2
            id="celebration-videos-heading"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
          >
            <FestivalAccent />
            Watch celebrations
            <span className="italic text-royal-purple">come alive</span>
            <FestivalAccent />
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-secondary-text sm:text-sm">
            Experience real celebrations, beautiful surprises and unforgettable
            moments at Carnival Castle.
          </p>
          {/* Golden diamond separator */}
          <div
            aria-hidden="true"
            className="mt-3 flex items-center justify-center gap-2"
          >
            <span className="h-px w-8 bg-luxury-gold/60" />
            <span className="size-1.5 rotate-45 bg-luxury-gold/60" />
            <Sparkles
              size={16}
              strokeWidth={1.5}
              className="text-luxury-gold"
            />
            <span className="size-1.5 rotate-45 bg-luxury-gold/60" />
            <span className="h-px w-8 bg-luxury-gold/60" />
          </div>
        </div>
        {/* =====================================
            02. ROYAL 3D CINEMA CAROUSEL
        ===================================== */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Carnival Castle celebration videos"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") {
              setIsHovered(true);
            }
          }}
          onPointerLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false);
            }
          }}
          onKeyDown={handleKeyDown}
          className="relative isolate"
        >
          {/* =================================
              CINEMATIC BACKGROUND
          ================================= */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            {/* Golden ambient glow */}
            <div className="absolute left-1/2 top-1/2 h-[65%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-luxury-gold/10 blur-[80px]" />
            {/* Purple ambient glow */}
            <div className="absolute left-1/2 top-1/2 h-[50%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal-purple/5 blur-[80px]" />
            {/* Architectural background arches */}
            <div className="absolute left-1/2 top-2 h-[90%] w-[80%] -translate-x-1/2 rounded-t-full border border-luxury-gold/10" />
            <div className="absolute left-1/2 top-6 h-[85%] w-[72%] -translate-x-1/2 rounded-t-full border border-luxury-gold/10" />
          </div>
          {/* =================================
              CAROUSEL STAGE

              Grid-based overlapping cards.
              Height automatically follows
              the video and information card.
          ================================= */}
          <div
            ref={carouselRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
            className="relative grid grid-cols-1 place-items-center overflow-hidden py-4 sm:py-4 [perspective:1400px] [touch-action:pan-y] [--slide-gap:68%] sm:[--slide-gap:76%] lg:[--slide-gap:84%]"
          >
            {videos.map((video, index) => {
              const offset = getOffset(index);
              const distance = Math.abs(offset);
              const isActive = offset === 0;
              const isSlideVisible = distance <= 2;
              const scale = isActive ? 1 : distance === 1 ? 0.85 : 0.68;
              const rotation = offset * -28;
              const depth = distance * -100;
              return (
                <article
                  key={`${video.src}-${index}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}: ${video.title}`}
                  aria-hidden={!isSlideVisible}
                  inert={!isSlideVisible}
                  style={{
                    transform: `
                      translateX(
                        calc(${offset} * var(--slide-gap))
                      )
                      translateZ(${depth}px)
                      rotateY(${rotation}deg)
                      scale(${scale})
                    `,
                    zIndex: 20 - distance,
                    opacity: isSlideVisible
                      ? isActive
                        ? 1
                        : distance === 1
                          ? 0.85
                          : 0.4
                      : 0,
                    visibility: isSlideVisible ? "visible" : "hidden",
                    pointerEvents: isSlideVisible ? "auto" : "none",
                  }}
                  className="relative col-start-1 row-start-1 min-w-0 w-[80%] sm:w-[68%] md:w-[58%] lg:w-[48%] max-w-[660px] [backface-visibility:hidden] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                >
                  {/* =================================
                      TOP GOLDEN CINEMA ORNAMENT
                  ================================= */}
                  <div
                    aria-hidden="true"
                    className={`
                      mb-2 flex items-center
                      justify-center gap-2

                      transition-opacity duration-500

                      ${isActive ? "opacity-100" : "opacity-30"}
                    `}
                  >
                    <span className="h-px flex-1 bg-linear-to-r from-transparent to-luxury-gold/60" />
                    <span className="size-1 rotate-45 border border-luxury-gold" />
                    <Crown
                      size={21}
                      strokeWidth={1.5}
                      className="text-[#B58B32]"
                    />
                    <span className="size-1 rotate-45 border border-luxury-gold" />
                    <span className="h-px flex-1 bg-linear-to-l from-transparent to-luxury-gold/60" />
                  </div>
                  {/* =================================
                      MAIN VIDEO CARD

                      Double metallic gold frame
                      with full 16:9 video.
                  ================================= */}
                  <div className="relative">
                    {/* Outer active frame */}
                    <div
                      aria-hidden="true"
                      className={`
                        pointer-events-none absolute
                        -inset-1 rounded-[20px]

                        border border-luxury-gold/50

                        transition-opacity duration-500

                        sm:-inset-1.5
                        sm:rounded-[28px]

                        ${isActive ? "opacity-100" : "opacity-0"}
                      `}
                    />
                    {/* Metallic golden frame */}
                    <div
                      className={`
                        relative isolate
                        overflow-hidden rounded-2xl

                        bg-linear-to-br
                        from-[#997036]
                        via-[#FFF0BC]
                        to-[#D7B64B]

                        p-[3px]

                        transition-shadow duration-500

                        sm:rounded-3xl sm:p-[4px]

                        ${isActive ? "shadow-[0_12px_40px_rgba(81,10,104,0.25)]" : "shadow-md"}
                      `}
                    >
                      {/* Dark inner cinema frame */}
                      <div className="overflow-hidden rounded-[13px] bg-[#190529] p-[3px] sm:rounded-[20px] sm:p-[4px]">
                        {/* FULL 16:9 VIDEO */}
                        <div className="relative isolate aspect-video w-full overflow-hidden rounded-[10px] bg-black sm:rounded-2xl">
                          {nearViewport && distance <= 1 ? (
                            <video
                              ref={(element) => {
                                videoRefs.current[index] = element;
                              }}
                              src={video.src}
                              poster={video.poster}
                              muted
                              loop
                              playsInline
                              // controls={isActive}
                              preload={
                                isActive && isVisible
                                  ? "auto"
                                  : distance === 1 && isVisible
                                    ? "metadata"
                                    : "none"
                              }
                              tabIndex={isActive ? 0 : -1}
                              aria-label={video.title}
                              className="absolute inset-0 h-full w-full rounded-[inherit] object-cover object-center"
                            />
                          ) : (
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 grid place-items-center bg-linear-to-br from-royal-purple to-deep-purple text-light-gold"
                            >
                              <Clapperboard size={36} strokeWidth={1.4} />
                            </div>
                          )}
                          {/* =================================
                              INACTIVE VIDEO OVERLAY
                          ================================= */}
                          {!isActive && (
                            <button
                              type="button"
                              onClick={() => setActiveIndex(index)}
                              tabIndex={distance === 1 ? 0 : -1}
                              aria-label={`Select ${video.title}`}
                              className="group absolute inset-0 z-20 flex items-center justify-center bg-deep-purple/30 transition-colors duration-300 hover:bg-deep-purple/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-light-gold"
                            >
                              {/* Premium play medallion */}
                              <span className="relative">
                                <span
                                  aria-hidden="true"
                                  className="absolute -inset-1.5 rounded-full border border-dashed border-light-gold/50"
                                />
                                <span className="grid size-12 place-items-center rounded-full border-2 border-light-gold/80 bg-deep-purple/75 text-light-gold shadow-lg backdrop-blur-md transition-transform duration-300 motion-safe:group-hover:scale-110 sm:size-16">
                                  <Play
                                    size={24}
                                    fill="currentColor"
                                    className="ml-1"
                                    aria-hidden="true"
                                  />
                                </span>
                              </span>
                            </button>
                          )}
                          {/* Video number */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute right-2 top-2 z-30 rounded-full border border-white/25 bg-black/50 px-2 py-1 text-[9px] font-bold tracking-wider text-light-gold backdrop-blur-md sm:right-3 sm:top-3 sm:text-[10px]"
                          >
                            {formatNumber(index + 1)}
                          </span>
                          {/* Active cinema badge */}
                          {isActive && (
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute left-2 top-2 z-30 inline-flex items-center gap-1.5 rounded-full border border-light-gold/30 bg-deep-purple/70 px-2 py-1 text-light-gold backdrop-blur-md sm:left-3 sm:top-3"
                            >
                              <Film size={12} />
                              <span className="text-[8px] font-bold uppercase tracking-wider sm:text-[10px]">
                                Celebration film
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* =================================
                      SEPARATE PREMIUM INFORMATION CARD
                  ================================= */}
                  <div
                    className={`
                      relative mx-auto mt-2.5
                      w-[94%] overflow-hidden

                      rounded-xl border
                      bg-brand-white

                      transition-[box-shadow,border-color]
                      duration-500

                      sm:mt-3 sm:rounded-2xl

                      ${isActive ? "border-luxury-gold/80 shadow-[0_5px_20px_rgba(81,10,104,0.12)]" : "border-luxury-gold/30 shadow-sm"}
                    `}
                  >
                    {/* Festival colour accent */}
                    <FestivalStripe />
                    <div className="flex h-20 min-w-0 items-center gap-2.5 px-3 sm:h-22 sm:gap-3 sm:px-4">
                      {/* Golden crown medallion */}
                      <div className="shrink-0 rounded-full bg-linear-to-br from-[#FFF4C4] via-[#D7B64B] to-[#98702D] p-[2px]">
                        <div className="relative grid size-10 place-items-center rounded-full border-2 border-deep-purple bg-linear-to-br from-royal-purple to-deep-purple text-light-gold sm:size-12">
                          <div
                            aria-hidden="true"
                            className="absolute inset-1 rounded-full border border-light-gold/30"
                          />
                          <Crown
                            size={21}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                      {/* Video information */}
                      <div className="min-w-0 flex-1">
                        <p className="mb-1 text-[8px] font-bold uppercase tracking-[0.13em] text-[#A37C36] sm:text-[10px]">
                          Celebration stories
                        </p>
                        <h3
                          title={video.title}
                          className="truncate font-serif text-sm font-bold leading-tight text-primary-text sm:text-lg lg:text-xl"
                        >
                          {video.title}
                        </h3>
                        {video.description && (
                          <p className="mt-1 truncate text-[10px] text-secondary-text sm:text-xs">
                            {video.description}
                          </p>
                        )}
                      </div>
                      {/* Festival accent medallion */}
                      <div className="hidden size-9 shrink-0 place-items-center rounded-lg border border-luxury-gold/30 bg-light-lavender sm:grid lg:size-11">
                        <FestivalAccent />
                      </div>
                    </div>
                    {/* Bottom metallic detail */}
                    <div
                      aria-hidden="true"
                      className={`
                        h-[2px]

                        bg-linear-to-r
                        from-transparent
                        via-luxury-gold
                        to-transparent

                        ${isActive ? "opacity-100" : "opacity-30"}
                      `}
                    />
                  </div>
                </article>
              );
            })}
            {/* =================================
                DESKTOP PREVIOUS ARROW
            ================================= */}
            {total > 1 && (
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous celebration video"
                className={`
                  ${navigationClass}

                  absolute left-1 top-1/2 z-40
                  hidden -translate-y-1/2

                  md:grid lg:left-2 lg:size-13
                `}
              >
                <ChevronLeft size={25} strokeWidth={1.8} />
              </button>
            )}
            {/* =================================
                DESKTOP NEXT ARROW
            ================================= */}
            {total > 1 && (
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next celebration video"
                className={`
                  ${navigationClass}

                  absolute right-1 top-1/2 z-40
                  hidden -translate-y-1/2

                  md:grid lg:right-2 lg:size-13
                `}
              >
                <ChevronRight size={25} strokeWidth={1.8} />
              </button>
            )}
          </div>
          {/* =====================================
              03. CINEMATIC PAGINATION
          ===================================== */}
          {total > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-1">
              {videos.map((video, index) => (
                <button
                  key={`${video.src}-dot-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className="flex h-8 min-w-6 items-center justify-center px-1 focus-visible:outline-2 focus-visible:outline-royal-purple"
                >
                  <span
                    className={`
                      h-1.5 rounded-full

                      transition-all duration-300

                      motion-reduce:transition-none

                      ${
                        activeIndex === index
                          ? `
                            w-8 bg-linear-to-r
                            from-[#B58B32]
                            via-[#EBD58A]
                            to-[#B58B32]
                            shadow-[0_0_10px_rgba(215,182,75,0.5)]
                          `
                          : `
                            w-2
                            bg-royal-purple/20
                          `
                      }
                    `}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
        {/* =====================================
            05. PREMIUM INSTAGRAM CTA
        ===================================== */}
        <div
          data-scroll-reveal="fade"
          className="mt-3 flex items-center justify-center gap-3 sm:mt-4"
        >
          <span
            aria-hidden="true"
            className="hidden h-px w-12 bg-linear-to-r from-transparent to-luxury-gold/70 sm:block lg:w-24"
          />
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative isolate inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full border border-luxury-gold/60 bg-linear-to-r from-royal-purple to-deep-purple px-4 py-2.5 text-xs font-bold text-white shadow-[0_5px_20px_rgba(81,10,104,0.18)] transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(81,10,104,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple sm:px-6 sm:text-sm"
          >
            {/* Metallic shine */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden"
            />
            {/* Instagram medallion */}
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-light-gold/40 bg-white/10 text-light-gold">
              <Instagram size={18} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span>Follow Carnival Castle on Instagram</span>
            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="shrink-0 text-light-gold transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
          <span
            aria-hidden="true"
            className="hidden h-px w-12 bg-linear-to-l from-transparent to-luxury-gold/70 sm:block lg:w-24"
          />
        </div>
        {/* Royal collection signature */}
        <div
          data-scroll-reveal="fade"
          className="mt-3 flex items-center justify-center gap-1.5"
        >
          <Sparkles size={12} aria-hidden="true" className="text-luxury-gold" />
          <p className="font-serif text-xs italic text-secondary-text sm:text-sm">
            Your moments. Our magic.
          </p>
          <Sparkles size={12} aria-hidden="true" className="text-luxury-gold" />
        </div>
      </section>
    </FestivalSection>
  );
}
