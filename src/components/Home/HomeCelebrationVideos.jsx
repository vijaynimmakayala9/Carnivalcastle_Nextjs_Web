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
  Sparkles,
  Clapperboard,
} from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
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


/* =========================================
   ROYAL CINEMA SHOWCASE
========================================= */

export default function HomeCelebrationVideos() {
  const [position, setPosition] = useState(0);
  const [wide, setWide] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [isVisible, setIsVisible] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window),
  );
  const [pageVisible, setPageVisible] = useState(true);
  const carouselRef = useRef(null);
  const nearViewport = useNearViewport(carouselRef);
  const touchStart = useRef(null);
  const total = videos.length;
  const activeIndex = wrap(position);
  const offsets = wide ? [-2, -1, 0, 1, 2] : [-1, 0, 1];

  function wrap(value) {
    return ((value % total) + total) % total;
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    const update = () => setWide(desktop.matches);
    update();
    desktop.addEventListener("change", update);
    return () => desktop.removeEventListener("change", update);
  }, []);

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
    if (!element || !("IntersectionObserver" in window)) return;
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
    setPosition((current) => current - 1);
  }
  function nextSlide() {
    if (total < 2) return;
    setPosition((current) => current + 1);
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
      setPosition((current) => current + 1);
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
    carouselRef.current?.querySelectorAll("video").forEach((video) => {
      if (video.hasAttribute("data-active") && isVisible && pageVisible && !reducedMotion) {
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
     CIRCULAR SLIDE POSITION
  ===================================== */

  function selectSlide(index) {
    let offset = index - activeIndex;
    if (offset > total / 2) {
      offset -= total;
    }
    if (offset < -total / 2) {
      offset += total;
    }
    setPosition(position + offset);
  }

  /* =====================================
     MOBILE SWIPE NAVIGATION
  ===================================== */

  function handleTouchStart(event) {
    touchStart.current = null;

    // Leave the native playback controls available for seeking.
    const player = event.target.closest("video");
    if (player && event.touches[0].clientY > player.getBoundingClientRect().bottom - 60) {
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
      selectSlide(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      selectSlide(total - 1);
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
            02. PORTRAIT VIDEO CAROUSEL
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
          <div
            ref={carouselRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
            className="relative -mx-3 grid touch-pan-y touch-pinch-zoom grid-cols-1 place-items-center overflow-clip py-5 sm:-mx-5 md:mx-0"
          >
            {offsets.map((offset) => {
              // Key by position so repeated clips have independent players.
              const slot = position + offset;
              const index = wrap(slot);
              const video = videos[index];
              const isActive = offset === 0;
              const outer = Math.abs(offset) === 2;
              return (
                <article
                  key={slot}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}: ${video.title}`}
                  style={{ translate: `${offset * (outer ? 95 : 101)}% 0` }}
                  className={`relative col-start-1 row-start-1 aspect-[9/16] w-[68%] max-w-[min(21rem,39svh)] overflow-hidden rounded-2xl bg-deep-purple sm:rounded-3xl md:w-[32%] xl:w-[21.5%]
                    motion-safe:transition-[translate,scale,opacity] motion-safe:duration-500 motion-safe:ease-out
                    ${isActive
                      ? "z-10 shadow-xl ring-2 ring-luxury-gold/70"
                      : outer
                        ? "scale-[0.76] opacity-70 shadow-sm"
                        : "scale-[0.88] opacity-85 shadow-md"
                    }`}
                >
                  {nearViewport ? (
                    <video
                      src={video.src}
                      poster={video.poster}
                      muted
                      loop
                      playsInline
                      data-active={isActive || undefined}
                      preload={isVisible ? "auto" : "metadata"}
                      tabIndex={isActive ? 0 : -1}
                      aria-label={video.title}
                      className="absolute inset-0 size-full object-contain"
                    />
                  ) : (
                    <Clapperboard aria-hidden="true" className="absolute inset-0 m-auto size-9 text-light-gold" />
                  )}
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => setPosition(slot)}
                      aria-label={`Select ${video.title}`}
                      className="absolute inset-0 grid place-items-center bg-deep-purple/15 hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-light-gold"
                    >
                      <span className="grid size-12 place-items-center rounded-full bg-black/45 text-white">
                        <Play size={20} fill="currentColor" aria-hidden="true" />
                      </span>
                    </button>
                  )}
                </article>
              );
            })}
          </div>
          <h3 className="text-center font-serif text-xl font-bold text-primary-text sm:text-2xl">
            {videos[activeIndex].title}
          </h3>
          {total > 1 && (
            <div className="mt-3 flex items-center justify-center gap-1 sm:gap-3">
              <button type="button" onClick={previousSlide} aria-label="Previous celebration video" className={navigationClass}>
                <ChevronLeft size={22} />
              </button>
              {videos.map((video, index) => (
                <button
                  key={video.src}
                  type="button"
                  onClick={() => selectSlide(index)}
                  aria-label={`Go to ${video.title}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className="grid h-11 min-w-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-royal-purple"
                >
                  <span className={`h-2 rounded-full motion-safe:transition-all ${activeIndex === index ? "w-6 bg-royal-purple" : "w-2 bg-royal-purple/25"}`} />
                </button>
              ))}
              <button type="button" onClick={nextSlide} aria-label="Next celebration video" className={navigationClass}>
                <ChevronRight size={22} />
              </button>
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setAutoRotate((value) => !value)}
                  aria-label={autoRotate ? "Pause video rotation" : "Resume video rotation"}
                  className={navigationClass}
                >
                  {autoRotate ? <Pause size={16} /> : <Play size={16} />}
                </button>
              )}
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
