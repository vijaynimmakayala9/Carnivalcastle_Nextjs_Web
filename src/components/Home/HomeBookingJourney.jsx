"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  Clapperboard,
  PartyPopper,
  Cake,
  Wallet,
  Crown,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  Check,
  Pause,
  Play,
} from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
  FestivalCTAIcon,
  FestivalStripe,
} from "@/components/Global/FestivalExperience";
const bookingSteps = [
  {
    id: 1,
    title: "Location & date",
    label: "Find your destination",
    description: "Choose your preferred location and celebration date.",
    caption: "Pick a venue and date.",
    icon: MapPin,
    color: "#793A9B",
    background: "#F2E5FA",
  },
  {
    id: 2,
    title: "Theatre & time slot",
    label: "Choose your space",
    description: "Select your favourite private theatre and time slot.",
    caption: "Choose your theatre and time.",
    icon: Clapperboard,
    color: "#365BA5",
    background: "#E8EEFF",
  },
  {
    id: 3,
    title: "Choose occasion",
    label: "Make it personal",
    description: "Pick the special occasion you want to celebrate.",
    caption: "Tell us what you're celebrating.",
    icon: PartyPopper,
    color: "#B33F75",
    background: "#FCE7F1",
  },
  {
    id: 4,
    title: "Cake & add-ons",
    label: "Add some magic",
    description: "Personalise your celebration with cakes and add-ons.",
    caption: "Add a cake and personal touches.",
    icon: Cake,
    color: "#A66C24",
    background: "#FFF2DA",
  },
  {
    id: 5,
    title: "Booking summary",
    label: "Your celebration awaits",
    description: "Review your selections and complete the booking review.",
    caption: "Review your booking details.",
    icon: Wallet,
    color: "#34745B",
    background: "#E4F5EC",
  },
];
const STEP_INTERVAL = 1600;
export default function HomeBookingJourney() {
  const journeyRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window),
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);

  // Respect reduced-motion preferences.

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updateMotion() {
      setReducedMotion(media.matches);
    }
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  // Animate only while the journey is visible.

  useEffect(() => {
    const element = journeyRef.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Pause animation when the browser tab is inactive.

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

  // Highlight each booking step sequentially.

  useEffect(() => {
    if (!isVisible || !isPlaying || !pageVisible || reducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % bookingSteps.length);
    }, STEP_INTERVAL);
    return () => window.clearInterval(timer);
  }, [isVisible, isPlaying, pageVisible, reducedMotion]);
  return (
    <FestivalSection>
      <section
        ref={journeyRef}
        aria-labelledby="booking-journey-heading"
        className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {/* ==============================
            SECTION HEADING
        ============================== */}
        <div data-scroll-reveal="up" className="mb-4 text-center sm:mb-6">
          <div className="mb-3 hidden items-center justify-center gap-3 lg:flex">
            <span className="h-px w-8 bg-luxury-gold" />
            <Crown size={19} className="text-luxury-gold" />
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-royal-purple sm:text-xs">
              Five simple steps to your special day
            </p>
            <span className="h-px w-8 bg-luxury-gold" />
          </div>
          <h2
            id="booking-journey-heading"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-serif text-2xl font-bold leading-tight text-primary-text sm:text-3xl lg:text-5xl"
          >
            <span className="lg:hidden">Your booking <em className="text-royal-purple">journey</em></span>
            <span className="hidden items-center gap-3 lg:flex">
            <FestivalAccent />
            Your journey to
            <span className="italic text-royal-purple">celebration</span>
            <FestivalAccent />
            </span>
          </h2>
          <p className="mx-auto mt-4 hidden max-w-xl text-sm lg:block leading-relaxed text-secondary-text sm:text-base">
            You dream it. We make it happen. Plan your unforgettable celebration
            in just five simple steps.
          </p>
        </div>
        {/* ==============================
            BOOKING JOURNEY ROADMAP
        ============================== */}
        <div className="relative isolate">
          {/* Desktop curved golden pathway */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 hidden h-24 -translate-y-1/2 lg:block"
          >
            <svg
              viewBox="0 0 1000 96"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
              fill="none"
            >
              {/* Soft golden glow */}
              <path
                d="
                  M100 48
                  Q200 -10 300 48
                  T500 48
                  T700 48
                  T900 48
                "
                stroke="#D7B64B"
                strokeWidth="12"
                opacity="0.10"
              />
              {/* Main dashed golden pathway */}
              <path
                d="
                  M100 48
                  Q200 -10 300 48
                  T500 48
                  T700 48
                  T900 48
                "
                stroke="#D7B64B"
                strokeWidth="2"
                strokeDasharray="7 6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <ol className="mx-auto max-w-lg space-y-4 lg:hidden">
            {bookingSteps.map((step, index) => {
              const Icon = step.icon;
              const left = index % 2 === 0;
              const active = activeStep === index;
              return (
                <li key={step.id} className="relative">
                  {index < bookingSteps.length - 1 && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className={`pointer-events-none absolute top-1/2 -z-10 h-[calc(50%_+_1rem)] w-[13%] overflow-visible text-[#BB8A31] ${
                        left ? "right-[5%]" : "left-[5%] -scale-x-100"
                      }`}
                    >
                      <path
                        d="M0 0 H42 Q100 0 100 38 V100"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="2"
                        strokeDasharray="2 5"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStep(index);
                      setIsPlaying(false);
                    }}
                    aria-pressed={active}
                    className={`relative flex w-[83%] items-center gap-3 rounded-2xl border px-3 py-3 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple motion-safe:transition-colors motion-safe:duration-500 sm:p-4
                      ${left ? "mr-auto" : "ml-auto"}
                      ${active
                        ? "border-luxury-gold bg-royal-purple text-white shadow-lg shadow-royal-purple/15"
                        : "border-royal-purple/10 bg-brand-white text-primary-text"
                      }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`grid size-10 shrink-0 place-items-center rounded-xl sm:size-12 ${
                        active ? "bg-light-gold text-deep-purple" : "bg-light-lavender text-royal-purple"
                      }`}
                    >
                      <Icon size={21} strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-[10px] font-bold uppercase tracking-[0.16em] ${active ? "text-light-gold" : "text-royal-purple"}`}>
                        Step {String(step.id).padStart(2, "0")}
                      </span>
                      <span className="block font-serif text-lg font-bold leading-tight sm:text-xl">
                        {step.title}
                      </span>
                      <span className={`mt-1 block text-xs leading-4 sm:text-sm ${active ? "text-white/90" : "text-secondary-text"}`}>
                        {step.caption}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <ol className="hidden lg:grid lg:grid-cols-5">
            {bookingSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;
              const isEven = index % 2 === 0;
              return (
                <li
                  key={step.id}
                  style={{
                    "--step-color": step.color,
                    "--step-background": step.background,
                  }}
                  className="relative grid grid-cols-[52px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_80px_minmax(0,1fr)] sm:gap-4 lg:grid-cols-1 lg:grid-rows-[1fr_96px_1fr] lg:items-stretch lg:gap-0"
                >
                  {/* ==============================
                      JOURNEY STEP ICON
                  ============================== */}
                  <div className="relative col-start-1 row-start-1 flex items-center justify-center sm:col-start-2 lg:col-start-1 lg:row-start-2">
                    {/* Active golden glow */}
                    <div
                      aria-hidden="true"
                      className={`
                        pointer-events-none absolute
                        size-16 rounded-full
                        bg-luxury-gold/25 blur-xl
                        transition-opacity duration-500
                        lg:size-24
                        ${isActive ? "opacity-100" : "opacity-0"}
                      `}
                    />
                    {/* Outer icon ring */}
                    <div
                      className={`
                        relative grid size-[52px]
                        shrink-0 place-items-center
                        rounded-full border-2
                        transition-all duration-500
                        motion-reduce:transition-none

                        sm:size-[68px]
                        lg:size-[76px]

                        ${
                          isActive
                            ? `
                              border-luxury-gold
                              bg-luxury-gold/20
                              shadow-[0_0_25px_rgba(215,182,75,0.35)]
                            `
                            : `
                              border-default-border
                              bg-brand-white
                            `
                        }
                      `}
                    >
                      {/* Inner circular icon */}
                      <div
                        className={`
                          grid size-10 place-items-center
                          rounded-full
                          transition-all duration-500
                          motion-reduce:transition-none

                          sm:size-[54px]
                          lg:size-[62px]

                          ${
                            isActive
                              ? `
                                bg-linear-to-br
                                from-luxury-gold
                                to-light-gold
                                text-deep-purple
                                motion-safe:scale-105
                              `
                              : `
                                bg-linear-to-br
                                from-royal-purple
                                to-deep-purple
                                text-light-gold
                              `
                          }
                        `}
                      >
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.7}
                          className="size-5 sm:size-6 lg:size-7"
                        />
                      </div>
                      {/* Step number */}
                      <span
                        className={`
                          absolute -right-1 -top-1
                          grid size-5 place-items-center
                          rounded-full border
                          text-[10px] font-extrabold
                          sm:size-6 sm:text-xs
                          ${
                            isActive
                              ? `
                                border-light-gold
                                bg-deep-purple
                                text-light-gold
                              `
                              : `
                                border-luxury-gold
                                bg-brand-white
                                text-royal-purple
                              `
                          }
                        `}
                      >
                        {step.id}
                      </span>
                    </div>
                    {/* Desktop connector to card */}
                    <span
                      aria-hidden="true"
                      className={`
                        absolute left-1/2
                        hidden h-3 w-px
                        bg-luxury-gold/60 lg:block

                        ${isEven ? "top-0" : "bottom-0"}
                      `}
                    />
                  </div>
                  {/* ==============================
                      JOURNEY INFORMATION CARD
                  ============================== */}
                  <article
                    className={`
                      group relative isolate
                      col-start-2 row-start-1
                      min-w-0 overflow-hidden
                      rounded-2xl border
                      bg-brand-white
                      p-4 shadow-sm

                      transition-[border-color,box-shadow,background-color]
                      duration-500

                      motion-reduce:transition-none

                      sm:p-3

                      lg:col-start-1
                      lg:mx-2 lg:min-h-[180px]
                      lg:p-4

                      ${
                        isEven
                          ? `
                            sm:col-start-1
                            lg:col-start-1
                            lg:row-start-1
                            lg:self-end
                          `
                          : `
                            sm:col-start-3
                            lg:col-start-1
                            lg:row-start-3
                            lg:self-start
                          `
                      }

                      ${
                        isActive
                          ? `
                            border-luxury-gold
                            shadow-[0_8px_30px_rgba(215,182,75,0.18)]
                          `
                          : `
                            border-default-border
                            hover:border-luxury-gold/60
                            hover:shadow-lg
                          `
                      }
                    `}
                  >
                    {/* Large background step number */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-1 -top-5 -z-10 font-serif text-[100px] font-bold leading-none text-royal-purple/[0.035]"
                    >
                      0{step.id}
                    </span>
                    {/* Step-specific background glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-12 -right-12 -z-10 size-32 rounded-full bg-[var(--step-background)] blur-2xl"
                    />
                    {/* Top step information */}
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--step-background)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--step-color)]">
                        Step 0{step.id}
                      </span>
                      <Sparkles
                        aria-hidden="true"
                        size={18}
                        className={`
                          shrink-0
                          transition-all duration-500
                          motion-reduce:transition-none
                          ${isActive ? "text-luxury-gold" : "text-royal-purple/20"}
                        `}
                      />
                    </div>
                    {/* Main step title */}
                    <h3 className="font-serif text-xl font-bold leading-tight text-primary-text lg:text-xl">
                      {step.title}
                    </h3>
                    {/* Step subtitle */}
                    <p className="mt-1 text-[11px] font-semibold text-[var(--step-color)]">
                      {step.label}
                    </p>
                    {/* Step description */}
                    <p className="mt-2 text-xs leading-relaxed text-secondary-text sm:text-sm lg:text-xs">
                      {step.description}
                    </p>
                    {/* Animated bottom progress line */}
                    <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-royal-purple/10">
                      <span
                        key={isActive ? activeStep : "idle"}
                        aria-hidden="true"
                        style={{ animationDuration: `${STEP_INTERVAL}ms` }}
                        className={`
                          block h-full rounded-full
                          bg-linear-to-r
                          from-luxury-gold
                          to-light-gold

                          ${isActive ? "w-full" : "w-0"}

                          transition-[width]
                          duration-500
                          motion-reduce:transition-none
                        `}
                      />
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
        {/* ==============================
            JOURNEY ANIMATION CONTROLS
        ============================== */}
        <div
          data-scroll-reveal="fade"
          className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:mt-5"
        >
          {/* Step indicators */}
          <div className="hidden items-center justify-center gap-1 lg:flex">
            {bookingSteps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setActiveStep(index);
                  setIsPlaying(false);
                }}
                aria-label={`Highlight ${step.title}`}
                aria-pressed={activeStep === index}
                className="flex size-10 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
              >
                <span
                  className={`
                    h-2 rounded-full
                    transition-all duration-300
                    motion-reduce:transition-none
                    ${activeStep === index ? "w-7 bg-luxury-gold" : "w-2 bg-royal-purple/20"}
                  `}
                />
              </button>
            ))}
          </div>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setIsPlaying((current) => !current)}
              aria-label={
                isPlaying
                  ? "Pause booking journey animation"
                  : "Play booking journey animation"
              }
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-luxury-gold/40 bg-brand-white px-4 py-2 text-xs font-semibold text-royal-purple transition-colors hover:bg-light-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              {isPlaying ? "Pause" : "Play journey"}
            </button>
          )}
        </div>
        <Link
          href="/booknow"
          className="mx-auto mt-4 flex min-h-12 w-full max-w-lg items-center justify-center gap-2 rounded-xl bg-linear-to-r from-royal-purple to-deep-purple px-4 text-sm font-bold text-white shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple lg:hidden"
        >
          Start your booking
          <ArrowUpRight size={18} className="text-light-gold" aria-hidden="true" />
        </Link>
        {/* ==============================
            PREMIUM BOOKING CTA
        ============================== */}
        <div className="relative mx-auto mt-4 hidden max-w-5xl sm:mt-6 lg:block">
          {/* Ambient golden lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-luxury-gold/15 blur-[65px]"
          />
          <div className="group relative isolate overflow-hidden rounded-3xl border border-luxury-gold/50 bg-linear-to-br from-[#712487] via-[#510A68] to-[#26083F] px-5 py-4 text-white shadow-[0_12px_40px_rgba(81,10,104,0.2)] sm:p-5">
            {/* Decorative background pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(#EBD58A 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
            {/* Decorative concentric rings */}
            {[0, 1, 2].map((ring) => (
              <div
                key={ring}
                aria-hidden="true"
                style={{
                  width: `${220 + ring * 55}px`,
                  height: `${220 + ring * 55}px`,
                }}
                className="pointer-events-none absolute -right-20 -top-24 -z-10 rounded-full border border-luxury-gold/15"
              />
            ))}
            {/* Large crown watermark */}
            <Crown
              aria-hidden="true"
              strokeWidth={0.5}
              className="pointer-events-none absolute -bottom-16 -right-10 -z-10 size-64 rotate-[-15deg] text-light-gold/10"
            />
            <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
              {/* CTA Content */}
              <div className="flex flex-col items-center gap-4 sm:flex-row md:items-start">
                {/* Golden crown icon */}
                <div className="grid size-16 shrink-0 place-items-center rounded-2xl border border-luxury-gold/50 bg-luxury-gold/10 text-light-gold shadow-[0_0_25px_rgba(215,182,75,0.15)] sm:size-20">
                  <Crown size={35} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-light-gold">
                    The beginning of something beautiful
                  </p>
                  <h3 className="font-serif text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                    Your celebration awaits
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/80">
                    From choosing your theatre to adding the final touches, your
                    special day is just a few steps away.
                  </p>
                  {/* Booking journey benefits */}
                  <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 md:justify-start">
                    {[
                      "Simple steps",
                      "Private experience",
                      "Personalised celebrations",
                    ].map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-light-gold"
                      >
                        <Check size={13} aria-hidden="true" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              {/* Booking button */}
              <div className="w-full shrink-0 sm:w-auto">
                <Link
                  href="/booknow"
                  className="group/book relative isolate flex min-h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-linear-to-r from-luxury-gold via-light-gold to-luxury-gold px-6 py-4 text-sm font-extrabold text-deep-purple shadow-[0_8px_25px_rgba(215,182,75,0.25)] transition-shadow duration-300 hover:shadow-[0_8px_35px_rgba(215,182,75,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold"
                >
                  {/* Animated button shine */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 skew-x-[-25deg] bg-linear-to-r from-transparent via-white/50 to-transparent transition-[left] duration-700 group-hover/book:left-[150%] motion-reduce:hidden"
                  />
                  <FestivalCTAIcon />
                  Start your booking
                  <ArrowUpRight
                    size={19}
                    className="shrink-0 transition-transform duration-300 motion-safe:group-hover/book:-translate-y-0.5 motion-safe:group-hover/book:translate-x-0.5"
                  />
                </Link>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-white/70">
                  Begin your celebration journey
                  <ArrowRight size={12} />
                </p>
              </div>
            </div>
            {/* Festival-specific decoration */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0">
              <FestivalStripe />
            </div>
          </div>
        </div>
      </section>
    </FestivalSection>
  );
}
