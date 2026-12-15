"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Crown,
  Sparkles,
  Phone,
  Clapperboard,
  Film,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  CalendarDays,
  Clock,
  Ticket,
  Gift,
  Heart,
  Layers,
} from "lucide-react";
import { MagneticButton, MouseParallax } from "@/components/Global/Animations";
import {
  FestivalCTAIcon,
  FestivalHeroGreeting,
  FestivalBadge,
  FestivalStripe,
} from "@/components/Global/FestivalExperience";
import { heroConfig, getHomeHeroes } from "@/data/homeHeroes";
import { day } from "@/lib/bookingPromotions";

const promoIcons = {
  theatre: Film,
  date: CalendarDays,
  slot: Clock,
  occasion: Heart,
  plan: Layers,
  coupon: Ticket,
};

const heroStyles = `
@keyframes ccHeroReveal{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes ccHeroFade{from{opacity:0}to{opacity:1}}
.cc-hero-reveal{animation:ccHeroReveal .65s cubic-bezier(.2,.7,.3,1) both;animation-delay:var(--delay,0ms)}
.cc-hero-fade{animation:ccHeroFade .55s ease-out both}
@media(prefers-reduced-motion:reduce){.cc-hero-reveal,.cc-hero-fade{animation:none}}
`;

const primaryButton =
  "group relative isolate inline-flex min-h-12 min-w-0 items-center justify-center gap-2 overflow-hidden rounded-full border border-[#B58B32] bg-linear-to-r from-[#D7B64B] via-[#F5E4A5] to-[#D7B64B] px-4 py-3 text-sm font-extrabold text-deep-purple shadow-[0_5px_25px_rgba(215,182,75,0.25)] transition-shadow hover:shadow-[0_8px_35px_rgba(215,182,75,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold sm:min-w-40 sm:px-6";
const outlineButton =
  "group inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-full border border-light-gold/60 bg-white/5 px-4 py-3 text-sm font-bold text-light-gold backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold sm:min-w-40 sm:px-6";
const controlButton =
  "grid size-10 shrink-0 place-items-center rounded-full border border-light-gold/30 bg-white/5 text-light-gold transition-colors hover:border-light-gold hover:bg-light-gold hover:text-deep-purple focus-visible:outline-2 focus-visible:outline-light-gold";

function HeroBackground({ background }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      style={{
        background:
          background || "linear-gradient(135deg,#510A68,#35094B,#190529)",
      }}
    >
      <div className="absolute -left-32 -top-32 size-[500px] rounded-full bg-[#A34BCD]/15 blur-[120px]" />
      <div className="absolute -right-28 top-1/4 size-[500px] rounded-full bg-[#D7B64B]/10 blur-[120px]" />
      <div
        className="absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            "radial-gradient(circle,#EBD58A .8px,transparent .8px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="absolute -bottom-40 -right-20 h-[650px] w-[500px] rounded-t-full border border-light-gold/10" />
      <div className="absolute -bottom-40 -right-10 h-[610px] w-[420px] rounded-t-full border border-light-gold/10" />
      <div className="absolute -bottom-48 -left-48 size-[500px] rounded-full border border-light-gold/10" />
    </div>
  );
}

function HeroMedia({ media, playing, priority = false, split = false }) {
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const fit = media?.fit === "contain" ? "object-contain" : "object-cover";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.play().catch(() => {});
    else video.pause();
    return () => video.pause();
  }, [playing, media?.src, failed]);

  if (!media?.src) return <div className="absolute inset-0 bg-[#190529]" />;

  if (media.type === "video" && !failed)
    return (
      <video
        ref={videoRef}
        src={media.src}
        poster={media.poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={media.alt || "Carnival Castle celebration video"}
        onError={() => setFailed(true)}
        className={`absolute inset-0 size-full ${fit}`}
      />
    );

  const imageSrc = media.type === "video" ? media.poster : media.src;

  return imageSrc ? (
    <Image
      src={imageSrc}
      alt={media.alt || "Carnival Castle celebration"}
      fill
      priority={priority}
      unoptimized={imageSrc.startsWith("http")}
      sizes={split ? "(max-width: 1023px) 100vw, 50vw" : "100vw"}
      className={fit}
    />
  ) : (
    <div className="absolute inset-0 bg-[#190529]" />
  );
}

function HeroButtons({ buttons = [], centered = false }) {
  if (!buttons.length) return null;

  return (
    <div
      className={`cc-hero-reveal mt-4 flex flex-wrap gap-2 sm:gap-3 ${centered ? "justify-center" : "justify-center lg:justify-start"}`}
      style={{ "--delay": "200ms" }}
    >
      {buttons.map((button) => {
        const primary = button.variant === "primary";
        const className = `${primary ? primaryButton : outlineButton} flex-1 sm:flex-none`;
        const content = (
          <>
            {primary && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/50 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden"
              />
            )}
            {button.icon === "phone" ? (
              <Phone size={17} className="shrink-0" />
            ) : button.icon === "booking" ? (
              <FestivalCTAIcon />
            ) : null}
            <span>{button.label}</span>
            {button.icon !== "phone" && (
              <ArrowUpRight size={17} className="shrink-0" />
            )}
          </>
        );

        return button.href.startsWith("/") ? (
          <Link key={button.href} href={button.href} className={className}>
            <MagneticButton>
              <span className="inline-flex items-center justify-center gap-2">
                {content}
              </span>
            </MagneticButton>
          </Link>
        ) : (
          <a key={button.href} href={button.href} className={className}>
            {content}
          </a>
        );
      })}
    </div>
  );
}

function HeroContent({ hero, centered = false, first = false }) {
  const Heading = first ? "h1" : "h2";
  const alignment = centered ? "text-center" : "text-center lg:text-left";
  const justify = centered
    ? "justify-center"
    : "justify-center lg:justify-start";

  return (
    <div className={`relative min-w-0 ${alignment}`}>
      {hero.festivalGreeting && <FestivalHeroGreeting />}
      {hero.eyebrow && (
        <div
          className={`cc-hero-reveal mb-2 flex items-center gap-2 ${justify}`}
        >
          <span
            aria-hidden="true"
            className="h-px w-7 bg-light-gold/60 sm:w-10"
          />
          <Crown
            size={20}
            strokeWidth={1.5}
            className="shrink-0 text-light-gold"
          />
          <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-light-gold sm:text-xs">
            {hero.eyebrow}
          </p>
          <span
            aria-hidden="true"
            className="h-px w-7 bg-light-gold/60 sm:w-10"
          />
        </div>
      )}
      {hero.badge && (
        <div className="cc-hero-reveal mb-3 inline-flex items-center gap-1.5 rounded-full border border-light-gold/30 bg-white/5 px-3 py-1.5 text-[10px] font-medium text-light-gold backdrop-blur-sm sm:text-xs">
          <MapPin size={13} />
          {hero.badge}
        </div>
      )}
      <Heading
        className="cc-hero-reveal font-serif text-[clamp(2rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-white sm:text-[3.25rem] lg:text-[clamp(2.75rem,4.5vw,4.125rem)]"
        style={{ "--delay": "60ms" }}
      >
        {hero.title}
        {hero.highlight && (
          <span className="mt-1 block bg-linear-to-r from-[#C9A34B] via-[#FFF0B5] to-[#D7B64B] bg-clip-text italic text-transparent">
            {hero.highlight}
          </span>
        )}
      </Heading>
      <div
        aria-hidden="true"
        className={`cc-hero-reveal my-3 flex items-center gap-2 ${justify}`}
        style={{ "--delay": "100ms" }}
      >
        <span className="h-px w-10 bg-light-gold/60 sm:w-14" />
        <span className="size-1.5 rotate-45 bg-light-gold/70" />
        <Sparkles size={17} className="text-light-gold" />
        <span className="size-1.5 rotate-45 bg-light-gold/70" />
        <span className="h-px w-10 bg-light-gold/60 sm:w-14" />
      </div>
      {hero.description && (
        <p
          className={`cc-hero-reveal max-w-xl text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg ${centered ? "mx-auto" : "mx-auto lg:mx-0"}`}
          style={{ "--delay": "150ms" }}
        >
          {hero.description}
        </p>
      )}
      {hero.promo && (
        <div
          className={`cc-hero-reveal mt-3 flex flex-wrap gap-1.5 ${justify}`}
          style={{ "--delay": "170ms" }}
        >
          {hero.promo.details.map(({ type, label }) => {
            const Icon = promoIcons[type] || Gift;
            return (
              <span
                key={type}
                className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-xl border border-light-gold/35 bg-[#26083F]/70 px-2.5 py-2 text-[11px] font-semibold leading-snug text-light-gold sm:text-xs"
              >
                <Icon size={14} className="shrink-0" />
                <span className="break-words">{label}</span>
              </span>
            );
          })}
        </div>
      )}
      <HeroButtons buttons={hero.buttons} centered={centered} />
      {hero.promo && (
        <p className="mt-2 text-[11px] leading-relaxed text-white/75 sm:text-xs">
          Illustrative offers and pricing. Availability and final price require
          confirmation.
        </p>
      )}
      {hero.secondaryLink && (
        <div className={`mt-3 flex ${justify}`}>
          <Link
            href={hero.secondaryLink.href}
            className="group inline-flex items-center gap-2 py-1 text-xs font-medium text-white/75 hover:text-light-gold sm:text-sm"
          >
            {hero.secondaryLink.label}
            <ArrowRight
              size={15}
              className="text-light-gold transition-transform motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </div>
      )}
    </div>
  );
}

function CinemaFrame({ hero, playing, priority, sizing = false }) {
  return (
    <div className="cc-hero-fade relative min-w-0">
      <div
        aria-hidden="true"
        className="mb-2 flex items-center justify-center gap-3"
      >
        <span className="h-px flex-1 bg-linear-to-r from-transparent to-light-gold/60" />
        <span className="size-1.5 rotate-45 border border-light-gold/70" />
        <Crown size={26} strokeWidth={1.4} className="text-light-gold" />
        <span className="size-1.5 rotate-45 border border-light-gold/70" />
        <span className="h-px flex-1 bg-linear-to-l from-transparent to-light-gold/60" />
      </div>
      <div className="relative rounded-2xl bg-linear-to-br from-[#997036] via-[#FFF0BC] to-[#D7B64B] p-[3px] shadow-[0_15px_50px_rgba(0,0,0,.35)] sm:rounded-3xl sm:p-1">
        <div className="overflow-hidden rounded-[13px] bg-[#190529] p-[3px] sm:rounded-[20px] sm:p-1">
          <div className="relative isolate aspect-video overflow-hidden rounded-[10px] bg-black sm:rounded-2xl">
            {!sizing && (
              <HeroMedia
                media={hero.media}
                playing={playing}
                priority={priority}
                split
              />
            )}
            <div className="pointer-events-none absolute left-2 top-2 z-10">
              <FestivalBadge />
            </div>
            <div className="pointer-events-none absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-2 py-1 backdrop-blur-md">
              <Film size={12} className="text-light-gold" />
              <span className="text-[9px] font-semibold uppercase tracking-wider">
                {hero.media?.type === "video"
                  ? "Celebration film"
                  : "Celebration collection"}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 p-2 sm:p-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-light-gold/30 bg-light-gold/10 text-light-gold">
                <Clapperboard size={19} />
              </span>
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-wider text-light-gold">
                  Carnival Castle presents
                </p>
                <p className="font-serif text-sm font-bold sm:text-lg">
                  {hero.caption || hero.label}
                </p>
              </div>
            </div>
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-light-gold/50 text-light-gold">
              <Crown size={18} />
            </span>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="mt-3 flex items-center justify-center gap-2 text-light-gold"
      >
        <span className="h-px w-8 bg-light-gold/40" />
        <Sparkles size={13} />
        <span className="text-[9px] font-bold uppercase tracking-widest">
          Real moments · Beautiful memories
        </span>
        <Sparkles size={13} />
        <span className="h-px w-8 bg-light-gold/40" />
      </div>
    </div>
  );
}

function HeroSlide({ hero, playing, first, sizing = false }) {
  const centered = hero.alignment === "center";
  const mediaOnly = hero.type === "image" || hero.type === "video";
  const overlay =
    hero.type === "image-overlay" || hero.type === "video-overlay";

  if (hero.type === "split")
    return (
      <div className="relative isolate flex min-h-[clamp(360px,38vw,520px)] w-full items-center">
        <HeroBackground background={hero.background} />
        <div className="mx-auto grid w-full max-w-7xl min-w-0 items-center gap-4 px-4 pb-4 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-7 lg:px-8 lg:py-10">
          <div
            className={`order-2 min-w-0 ${hero.mediaPosition === "left" ? "lg:order-2" : "lg:order-1"}`}
          >
            <HeroContent hero={hero} first={first} />
          </div>
          <div
            className={`order-1 min-w-0 ${hero.mediaPosition === "left" ? "lg:order-1" : "lg:order-2"}`}
          >
            <CinemaFrame
              hero={hero}
              playing={playing}
              priority={first}
              sizing={sizing}
            />
          </div>
        </div>
      </div>
    );

  if (mediaOnly) {
    const media = sizing ? null : (
      <HeroMedia media={hero.media} playing={playing} priority={first} />
    );
    return (
      <div className="cc-hero-fade relative isolate w-full min-h-[clamp(360px,38vw,520px)] overflow-hidden bg-black">
        {hero.href ? (
          <Link
            href={hero.href}
            aria-label={hero.media?.alt || hero.label}
            className="absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-light-gold"
          >
            {media}
          </Link>
        ) : (
          media
        )}
      </div>
    );
  }

  if (overlay)
    return (
      <div className="relative isolate flex w-full items-center overflow-hidden">
        <div className="cc-hero-fade absolute inset-0 -z-20">
          {!sizing && (
            <HeroMedia media={hero.media} playing={playing} priority={first} />
          )}
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background: centered
              ? `rgba(25,5,41,${hero.overlayOpacity ?? 0.65})`
              : `linear-gradient(90deg,rgba(25,5,41,.96),rgba(25,5,41,${hero.overlayOpacity ?? 0.65}) 65%,rgba(25,5,41,.55))`,
          }}
        />
        <div className="mx-auto w-full min-w-0 max-w-7xl px-4 pb-6 pt-16 sm:px-8 sm:py-12">
          <div className={centered ? "mx-auto max-w-4xl" : "max-w-2xl"}>
            <HeroContent hero={hero} centered={centered} first={first} />
          </div>
        </div>
      </div>
    );

  return (
    <div className="relative isolate flex min-h-full w-full items-center overflow-hidden">
      <HeroBackground background={hero.background} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-light-gold/10 sm:size-[600px]"
      />
      <div className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8">
        <HeroContent hero={hero} centered={centered} first={first} />
      </div>
    </div>
  );
}

export default function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [campaignDate, setCampaignDate] = useState("");
  const heroes = useMemo(() => getHomeHeroes(campaignDate), [campaignDate]);
  useEffect(() => {
    const refresh = () => setCampaignDate(day());
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const [autoPlay, setAutoPlay] = useState(heroConfig.autoPlay);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef(null);
  const elapsedRef = useRef(0);
  const touchRef = useRef(null);
  const total = heroes.length;
  const hero = heroes[activeIndex] || heroes[0];
  useEffect(() => {
    if (activeIndex >= total) setActiveIndex(0);
  }, [activeIndex, total]);
  const duration = Math.max(
    1000,
    hero?.duration || heroConfig.duration || 7000,
  );
  const playing = visible && pageVisible && !reducedMotion && autoPlay;
  const rotating =
    playing && total > 1 && !focused && !(heroConfig.pauseOnHover && hovered);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    const visibility = () => setPageVisible(!document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      query.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    elapsedRef.current = 0;
    setProgress(0);
  }, [activeIndex]);

  useEffect(() => {
    if (!rotating) return;
    let frame;
    let lastTime = performance.now();
    let lastPaint = 0;

    function tick(now) {
      elapsedRef.current += now - lastTime;
      lastTime = now;
      const value = Math.min((elapsedRef.current / duration) * 100, 100);
      if (now - lastPaint > 40 || value >= 100) {
        setProgress(value);
        lastPaint = now;
      }
      if (value >= 100) {
        elapsedRef.current = 0;
        setProgress(0);
        setActiveIndex((index) => (index + 1) % total);
        return;
      }
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [activeIndex, duration, rotating, total]);

  function goTo(index) {
    if (!total) return;
    elapsedRef.current = 0;
    setProgress(0);
    setActiveIndex((index + total) % total);
  }

  function handleTouchStart(event) {
    const touch = event.touches[0];
    touchRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event) {
    if (!touchRef.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchRef.current.x;
    const dy = touch.clientY - touchRef.current.y;
    touchRef.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4)
      goTo(activeIndex + (dx < 0 ? 1 : -1));
  }

  if (!hero) return null;

  return (
    <MouseParallax home>
      <style>{heroStyles}</style>
      <section
        ref={sectionRef}
        aria-label="Carnival Castle celebration experiences"
        aria-roledescription="carousel"
        className="relative isolate w-full min-w-0 overflow-clip bg-[#26083F] text-white"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setFocused(false);
        }}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
            return;
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(activeIndex - 1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(activeIndex + 1);
          }
          if (event.key === "Home") {
            event.preventDefault();
            goTo(0);
          }
          if (event.key === "End") {
            event.preventDefault();
            goTo(total - 1);
          }
        }}
      >
        <div
          className="relative grid w-full min-w-0 touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchRef.current = null;
          }}
        >
          {activeIndex !== 0 && (
            <div
              aria-hidden="true"
              inert
              className="invisible pointer-events-none col-start-1 row-start-1 w-full select-none"
            >
              <HeroSlide hero={heroes[0]} playing={false} first sizing />
            </div>
          )}

          <div
            key={hero.id}
            className="relative col-start-1 row-start-1 grid w-full min-w-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeIndex + 1} of ${total}: ${hero.label}`}
          >
            <HeroSlide
              hero={hero}
              playing={playing}
              first={activeIndex === 0}
            />
          </div>

          {heroConfig.showArrows && total > 1 && (
            <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 hidden -translate-y-1/2 justify-between px-3 xl:flex">
              <button
                type="button"
                aria-label="Previous hero"
                onClick={() => goTo(activeIndex - 1)}
                className={`${controlButton} pointer-events-auto bg-[#190529]/80`}
              >
                <ChevronLeft size={23} />
              </button>
              <button
                type="button"
                aria-label="Next hero"
                onClick={() => goTo(activeIndex + 1)}
                className={`${controlButton} pointer-events-auto bg-[#190529]/80`}
              >
                <ChevronRight size={23} />
              </button>
            </div>
          )}
          {(total > 1 || hero.media?.type === "video") && (
            <div className="absolute right-2 top-2 z-30 flex items-center gap-1 rounded-full bg-[#190529]/80 p-1 backdrop-blur-sm">
              {total > 1 && heroConfig.showArrows && (
                <button
                  type="button"
                  aria-label="Previous hero"
                  onClick={() => goTo(activeIndex - 1)}
                  className={`${controlButton} xl:hidden`}
                >
                  <ChevronLeft size={18} />
                </button>
              )}
              <button
                type="button"
                aria-label={
                  autoPlay ? "Pause hero animation" : "Play hero animation"
                }
                disabled={reducedMotion}
                onClick={() => setAutoPlay((v) => !v)}
                className={controlButton}
              >
                {autoPlay && !reducedMotion ? (
                  <Pause size={16} />
                ) : (
                  <Play size={16} />
                )}
              </button>
              {total > 1 && heroConfig.showArrows && (
                <button
                  type="button"
                  aria-label="Next hero"
                  onClick={() => goTo(activeIndex + 1)}
                  className={`${controlButton} xl:hidden`}
                >
                  <ChevronRight size={18} />
                </button>
              )}
            </div>
          )}
          {heroConfig.showProgress && total > 1 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10"
            >
              <div
                className="h-full bg-light-gold"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        {heroConfig.showPagination && total > 1 && (
          <div
            className="flex flex-col items-center gap-0.5 bg-[#26083F] px-2 pb-1 sm:flex-row sm:justify-center sm:gap-3"
            aria-label="Choose hero banner"
          >
            <div
              className="flex max-w-full flex-wrap items-center justify-center"
              aria-label="Banner navigation"
            >
              {heroes.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show ${item.label}`}
                  aria-current={i === activeIndex ? "true" : undefined}
                  onClick={() => goTo(i)}
                  className="grid h-8 w-6 shrink-0 place-items-center rounded-md focus-visible:outline-2 focus-visible:outline-light-gold sm:w-8"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all motion-reduce:transition-none ${i === activeIndex ? "w-4 bg-light-gold" : "w-1.5 bg-white/35 hover:bg-light-gold"}`}
                  />
                </button>
              ))}
            </div>
            <p className="text-center text-[10px] font-medium text-light-gold sm:text-xs">
              {activeIndex + 1} / {total} · {hero.label}
            </p>
          </div>
        )}
        <FestivalStripe />
      </section>
    </MouseParallax>
  );
}
