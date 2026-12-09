"use client";
import { useState } from "react";
import {
  Crown,
  Sparkles,
  UserRound,
  Phone,
  Mail,
  PartyPopper,
  MessageSquare,
  ChevronDown,
  ArrowRight,
  Clapperboard,
  Cake,
  Heart,
  ShieldCheck,
  CheckCircle2,
  Info,
  X,
  Gift,
} from "lucide-react";
import {
  FestivalBookingAccent,
  FestivalStripe,
  FestivalCTAIcon,
} from "@/components/Global/FestivalExperience";

/* =========================================
   CELEBRATION BENEFITS
========================================= */

const celebrationBenefits = [
  {
    icon: Clapperboard,
    title: "Private celebration spaces",
    description: "Your own special world",
  },
  {
    icon: PartyPopper,
    title: "Personalised decorations",
    description: "Designed around your occasion",
  },
  {
    icon: Cake,
    title: "Custom celebration cakes",
    description: "A little sweetness for your day",
  },
  {
    icon: Heart,
    title: "Unforgettable memories",
    description: "Moments worth celebrating",
  },
];

/* =========================================
   OCCASION OPTIONS
========================================= */

const occasionOptions = [
  "Birthday",
  "Anniversary",
  "Proposal",
  "Bride to be",
  "Kids birthday",
  "Other",
];

/* =========================================
   SHARED INPUT STYLES
========================================= */

const inputClass = `
  peer min-h-12 w-full min-w-0
  rounded-xl border border-default-border
  bg-light-lavender/30
  py-3 pl-11 pr-3

  text-sm font-medium text-primary-text
  placeholder:text-secondary-text/65

  transition-[background-color,border-color,box-shadow]
  duration-200

  hover:border-luxury-gold/70

  focus:border-royal-purple
  focus:bg-brand-white
  focus:outline-none
  focus:ring-2
  focus:ring-royal-purple/15
`;
const fieldIconClass = `
  pointer-events-none absolute
  left-3.5 top-1/2
  -translate-y-1/2

  text-royal-purple/65

  transition-colors duration-200

  peer-focus:text-royal-purple
`;
const labelClass = `
  mb-1.5 block
  text-xs font-bold
  text-primary-text
  sm:text-sm
`;

/* =========================================
   PREMIUM ENQUIRY FORM
========================================= */

export default function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");
  function handleSubmit(event) {
    event.preventDefault();

    // Booking preview only.
    // No enquiry details are transmitted or stored.

    setSent(true);
    setMessage("");
    event.currentTarget.reset();
  }
  return (
    <div
      data-scroll-reveal="fade"
      className="royal-enquiry relative isolate mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-luxury-gold/70 bg-brand-white shadow-[0_12px_45px_rgba(81,10,104,0.10)] sm:rounded-3xl"
      data-no-motion
    >
      <div className="grid min-w-0 lg:grid-cols-[0.85fr_1.4fr]">
        {/* =====================================
            LEFT ROYAL INVITATION PANEL
        ===================================== */}
        <aside className="relative isolate flex min-w-0 flex-col overflow-hidden bg-linear-to-br from-[#712487] via-[#510A68] to-[#26083F] px-4 py-3 text-white sm:px-6 sm:py-4 lg:px-7 lg:py-4">
          {/* Background texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle, #EBD58A 0.8px, transparent 0.8px)",
              backgroundSize: "16px 16px",
            }}
          />
          {/* Ambient golden glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-20 -z-10 size-64 rounded-full bg-luxury-gold/15 blur-[80px]"
          />
          {/* Large royal arch patterns */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-1/2 -z-10 h-[85%] w-[90%] -translate-x-1/2 rounded-t-full border border-light-gold/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 -z-10 h-[85%] w-[78%] -translate-x-1/2 rounded-t-full border border-light-gold/10"
          />
          {/* Inner ornamental frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-xl border border-light-gold/20 sm:inset-3 sm:rounded-2xl"
          />
          {/* Decorative corners */}
          {[
            "left-3 top-3 border-l border-t rounded-tl-lg",
            "right-3 top-3 border-r border-t rounded-tr-lg",
            "bottom-3 left-3 border-b border-l rounded-bl-lg",
            "bottom-3 right-3 border-b border-r rounded-br-lg",
          ].map((position) => (
            <span
              key={position}
              aria-hidden="true"
              className={`
                pointer-events-none absolute
                size-6 border-light-gold/70
                ${position}
              `}
            />
          ))}
          {/* =====================================
              ROYAL MEDALLION
          ===================================== */}
          <div className="relative flex items-center gap-4 lg:flex-col lg:gap-3 lg:text-center">
            <div className="relative shrink-0">
              {/* Outer decorative ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full border border-dashed border-light-gold/50"
              />
              {/* Metallic gold frame */}
              <div className="rounded-full bg-linear-to-br from-[#FFF4C4] via-[#D7B64B] to-[#98702D] p-[3px] shadow-[0_6px_25px_rgba(0,0,0,0.25)]">
                <div className="relative grid size-16 place-items-center rounded-full border-2 border-deep-purple bg-linear-to-br from-royal-purple to-deep-purple text-light-gold sm:size-20 lg:size-24">
                  <div
                    aria-hidden="true"
                    className="absolute inset-1.5 rounded-full border border-light-gold/30"
                  />
                  <Crown
                    strokeWidth={1.4}
                    aria-hidden="true"
                    className="size-8 sm:size-10 lg:size-12"
                  />
                </div>
              </div>
              <Sparkles
                size={15}
                aria-hidden="true"
                className="absolute -right-2 -top-2 text-light-gold"
              />
              <Sparkles
                size={12}
                aria-hidden="true"
                className="absolute -bottom-1 -left-2 text-light-gold"
              />
            </div>
            {/* Invitation title */}
            <div className="min-w-0">
              <p className="mb-1 text-[8px] font-bold uppercase tracking-[0.18em] text-light-gold sm:text-[10px] lg:mb-2">
                An invitation to celebrate
              </p>
              <h3 className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                Your moments.
                <span className="block italic text-light-gold">Our magic.</span>
              </h3>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-white/80 sm:text-sm lg:mt-4 lg:text-center">
            From the smallest details to the biggest surprises, make your
            celebration truly unforgettable with Carnival Castle.
          </p>
          {/* Golden divider */}
          <div
            aria-hidden="true"
            className="my-4 flex items-center justify-center gap-2 lg:my-5"
          >
            <span className="h-px flex-1 bg-linear-to-r from-transparent to-light-gold/60" />
            <span className="size-1.5 rotate-45 bg-light-gold" />
            <span className="h-px flex-1 bg-linear-to-l from-transparent to-light-gold/60" />
          </div>
          {/* =====================================
              CELEBRATION BENEFITS
          ===================================== */}
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-3">
            {celebrationBenefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-2 transition-colors duration-300 hover:border-light-gold/40 hover:bg-white/10 sm:gap-3 sm:p-3"
                >
                  <div className="grid size-8 shrink-0 place-items-center rounded-lg border border-light-gold/30 bg-light-gold/10 text-light-gold sm:size-10">
                    <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold leading-snug text-white sm:text-xs">
                      {benefit.title}
                    </p>
                    <p className="mt-1 hidden text-[11px] leading-snug text-white/65 lg:block">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Royal signature */}
          <div className="mt-auto hidden pt-3 text-center lg:block">
            <p className="font-serif text-lg italic text-light-gold">
              Celebrate beautifully.
            </p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.25em] text-white/60">
              The Carnival Castle experience
            </p>
          </div>
        </aside>
        {/* =====================================
            GOLDEN INVITATION DIVIDER
        ===================================== */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 hidden inset-y-0 left-[37.7778%] w-px -translate-x-1/2 bg-linear-to-b from-[#B58B32] via-[#F5E4A5] to-[#B58B32] lg:block"
        />
        {/* =====================================
            RIGHT ENQUIRY FORM PANEL
        ===================================== */}
        <form
          onSubmit={handleSubmit}
          onChange={() => {
            if (sent) setSent(false);
          }}
          className="relative min-w-0 bg-brand-white px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-4"
        >
          <FestivalBookingAccent />
          {/* Form header */}
          <div className="relative mb-3 flex items-start gap-3">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-luxury-gold/50 bg-linear-to-br from-light-lavender to-brand-white text-royal-purple sm:size-12">
              <Gift size={23} strokeWidth={1.6} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.16em] text-royal-purple">
                Make it yours
              </p>
              <h3 className="font-serif text-2xl font-bold leading-tight text-primary-text sm:text-3xl">
                Celebration details
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-secondary-text sm:text-sm">
                Tell us a little about your special day.
              </p>
            </div>
          </div>
          {/* =====================================
              ENQUIRY INFORMATION
          ===================================== */}
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-luxury-gold/30 bg-[#FFF8E6] px-3 py-2.5 text-[#765622]">
            <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
            <p className="text-[11px] leading-relaxed sm:text-xs">
              <strong>Enquiry preview:</strong> No details are sent or saved. For a
              real enquiry, please call Carnival Castle.
            </p>
          </div>
          {/* =====================================
              PERSONAL DETAILS
          ===================================== */}
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {/* Name */}
            <label className="block min-w-0">
              <span className={labelClass}>
                Your name<span className="ml-1 text-rose-600">*</span>
              </span>
              <div className="relative">
                <input
                  className={inputClass}
                  name="name"
                  placeholder="Enter your name"
                  required
                  autoComplete="off"
                  maxLength={80}
                />
                <UserRound
                  size={18}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className={fieldIconClass}
                />
              </div>
            </label>
            {/* Phone number */}
            <label className="block min-w-0">
              <span className={labelClass}>
                Phone number<span className="ml-1 text-rose-600">*</span>
              </span>
              <div className="relative">
                <input
                  className={inputClass}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="Enter phone number"
                  required
                  pattern={"[+0-9 \\(\\)\\-]{10,18}"}
                  title="Enter a phone number with 10 to 18 characters using digits, spaces, plus signs, parentheses or hyphens."
                  autoComplete="off"
                  maxLength={18}
                />
                <Phone
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className={fieldIconClass}
                />
              </div>
            </label>
            {/* Email */}
            <label className="block min-w-0">
              <span className={labelClass}>
                Email address
                <span className="ml-1 text-[10px] font-normal text-secondary-text">
                  (Optional)
                </span>
              </span>
              <div className="relative">
                <input
                  className={inputClass}
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="off"
                  maxLength={254}
                />
                <Mail
                  size={18}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className={fieldIconClass}
                />
              </div>
            </label>
            {/* Occasion */}
            <label className="block min-w-0">
              <span className={labelClass}>
                Occasion<span className="ml-1 text-rose-600">*</span>
              </span>
              <div className="relative">
                <select
                  className={`
                    ${inputClass}
                    cursor-pointer appearance-none pr-9
                  `}
                  name="occasion"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Choose occasion
                  </option>
                  {occasionOptions.map((occasion) => (
                    <option key={occasion} value={occasion}>
                      {occasion}
                    </option>
                  ))}
                </select>
                <PartyPopper
                  size={18}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className={fieldIconClass}
                />
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-royal-purple"
                />
              </div>
            </label>
          </div>
          {/* =====================================
              CELEBRATION MESSAGE
          ===================================== */}
          <label className="mt-4 block">
            <span className={labelClass}>Tell us about your celebration</span>
            <div className="relative">
              <textarea
                className={`
                  ${inputClass}
                  min-h-28 resize-y
                  pb-8
                `}
                name="message"
                rows={4}
                maxLength={500}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Share your celebration ideas, preferred decorations or any special requests..."
              />
              <MessageSquare
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-3.5 text-royal-purple/65 peer-focus:text-royal-purple"
              />
              {/* Character counter */}
              <span className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-brand-white/90 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-secondary-text">
                {message.length}/500
              </span>
            </div>
          </label>
          {/* =====================================
              PREMIUM SUBMIT BUTTON
          ===================================== */}
          <button
            type="submit"
            className="group relative isolate mt-4 inline-flex min-h-13 w-full items-center justify-center gap-3 overflow-hidden rounded-xl border border-[#B58B32] bg-linear-to-r from-[#D7B64B] via-[#F3D98A] to-[#D7B64B] px-5 py-3 text-sm font-extrabold text-deep-purple shadow-[0_5px_18px_rgba(215,182,75,0.25)] transition-shadow duration-300 hover:shadow-[0_8px_25px_rgba(215,182,75,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple active:brightness-95"
          >
            {/* Metallic moving shine */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/45 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden"
            />
            <FestivalCTAIcon />
            <span>Preview enquiry</span>
            <ArrowRight
              size={19}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />
          </button>
          {/* Privacy note */}
          <div className="mt-3 flex items-center justify-center gap-1.5">
            <ShieldCheck
              size={14}
              aria-hidden="true"
              className="shrink-0 text-royal-purple"
            />
            <p className="text-center text-[10px] text-secondary-text sm:text-xs">
              Your details are not transmitted or stored.
            </p>
          </div>
          {/* =====================================
              ENQUIRY STATUS
          ===================================== */}
          {sent && (
            <div
              role="status"
              className="relative mt-4 overflow-hidden rounded-xl border border-luxury-gold/50 bg-linear-to-br from-light-lavender to-brand-white p-3 sm:p-4"
            >
              <div className="flex items-start gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-full border border-luxury-gold bg-royal-purple text-light-gold">
                  <CheckCircle2
                    size={23}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0 flex-1 pr-5">
                  <h4 className="font-serif text-lg font-bold text-primary-text">
                    Preview completed!
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-secondary-text sm:text-sm">
                    Your enquiry preview has been completed. No enquiry was
                    submitted and no personal details were saved.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  aria-label="Dismiss confirmation"
                  className="absolute right-2 top-2 grid size-8 place-items-center rounded-full text-royal-purple hover:bg-royal-purple/10 focus-visible:outline-2 focus-visible:outline-royal-purple"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
      {/* =====================================
          FESTIVAL BOTTOM STRIPE
      ===================================== */}
      <FestivalStripe />
    </div>
  );
}
