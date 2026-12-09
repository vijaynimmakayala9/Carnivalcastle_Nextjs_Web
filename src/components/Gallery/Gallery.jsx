import Link from "next/link";
import RoyalPageHero from "@/components/Global/RoyalPageHero";
import RoyalGallery from "@/components/Global/Gallery";
import {
  Camera,
  Images,
  Crown,
  Sparkles,
  Heart,
  ArrowUpRight,
  Clapperboard,
  PartyPopper,
} from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
  FestivalStripe,
  FestivalCTAIcon,
} from "@/components/Global/FestivalExperience";
import { gallery as images } from "@/data/site";
export default function Gallery() {
  return (
    <>
      {/* =====================================
          ROYAL PAGE HERO
      ===================================== */}
      <RoyalPageHero title="Celebration Gallery" />
      {/* =====================================
          ROYAL MEMORY COLLECTION
      ===================================== */}
      <FestivalSection>
        <section
          aria-labelledby="memory-collection-heading"
          className="relative mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8"
        >
          {/* =====================================
              COLLECTION HEADING
          ===================================== */}
          <div
            data-scroll-reveal="fade"
            className="mb-3 flex flex-col gap-3 sm:mb-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-2xl">
              {/* Golden collection label */}
              <div className="mb-2 flex items-center gap-2">
                <Camera
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="text-luxury-gold"
                />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-royal-purple sm:text-xs">
                  The royal memory collection
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-luxury-gold/70"
                />
              </div>
              {/* Collection title */}
              <h2
                data-scroll-reveal="up"
                id="memory-collection-heading"
                className="flex flex-wrap items-center gap-2 font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
              >
                <FestivalAccent />
                Moments of
                <span className="italic text-royal-purple">magic</span>
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-secondary-text sm:text-sm">
                Discover beautiful celebrations, unforgettable surprises and
                precious moments captured at Carnival Castle. Every photograph
                tells its own story.
              </p>
            </div>
            {/* =====================================
                COLLECTION COUNTER
            ===================================== */}
            <div className="relative flex shrink-0 items-center gap-3 self-start overflow-hidden rounded-xl border border-luxury-gold/50 bg-brand-white px-3 py-2.5 shadow-sm sm:self-end sm:px-4 sm:py-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-lg border border-luxury-gold/40 bg-light-lavender text-royal-purple sm:size-12">
                <Images size={22} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <div>
                <p className="font-serif text-2xl font-bold leading-none tabular-nums text-royal-purple">
                  {String(images.length).padStart(2, "0")}
                </p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-secondary-text">
                  Beautiful memories
                </p>
              </div>
            </div>
          </div>
          {/* =====================================
              GOLDEN COLLECTION DIVIDER
          ===================================== */}
          <div
            data-scroll-reveal="fade"
            aria-hidden="true"
            className="mb-4 flex items-center gap-2 sm:mb-3"
          >
            <span className="h-px flex-1 bg-linear-to-r from-transparent via-luxury-gold/60 to-luxury-gold/60" />
            <span className="size-1.5 rotate-45 bg-luxury-gold/60" />
            <Sparkles
              size={17}
              strokeWidth={1.5}
              className="text-luxury-gold"
            />
            <span className="size-1.5 rotate-45 bg-luxury-gold/60" />
            <span className="h-px flex-1 bg-linear-to-l from-transparent via-luxury-gold/60 to-luxury-gold/60" />
          </div>
          {/* =====================================
              COMPLETE GLOBAL GALLERY

              No previewLimit:
              All gallery images are displayed.
          ===================================== */}
          <RoyalGallery images={images} />
          {/* Gallery footer */}
          {images.length > 0 && (
            <div className="mt-3 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-luxury-gold/50 sm:w-16"
              />
              <Heart
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-royal-purple"
              />
              <p className="text-center text-xs font-medium text-secondary-text">
                Every moment is worth remembering
              </p>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-luxury-gold/50 sm:w-16"
              />
            </div>
          )}
          {/* =====================================
              ROYAL CELEBRATION CTA
          ===================================== */}
          <div
            data-scroll-reveal="fade"
            className="relative isolate mt-4 overflow-hidden rounded-2xl border border-luxury-gold/70 bg-linear-to-br from-[#712487] via-[#510A68] to-[#26083F] shadow-[0_10px_35px_rgba(81,10,104,0.15)] sm:mt-4 sm:rounded-3xl"
          >
            {/* Background golden texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #EBD58A 0.8px, transparent 0.8px)",
                backgroundSize: "15px 15px",
              }}
            />
            {/* Ambient golden glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-luxury-gold/15 blur-[90px]"
            />
            {/* Decorative royal arches */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -right-12 -z-10 h-[420px] w-[300px] rounded-t-full border border-light-gold/20 sm:right-6"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -right-7 -z-10 h-[390px] w-[260px] rounded-t-full border border-light-gold/10 sm:right-11"
            />
            {/* Inner invitation frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-xl border border-light-gold/20 sm:inset-3 sm:rounded-2xl"
            />
            {/* Decorative golden corners */}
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
                CTA MAIN CONTENT
            ===================================== */}
            <div className="relative flex flex-col items-center gap-4 px-5 py-4 text-center sm:px-8 sm:py-4 lg:flex-row lg:gap-4 lg:px-10 lg:py-4 lg:text-left">
              {/* Royal crown medallion */}
              <div className="relative shrink-0">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-full border border-dashed border-light-gold/50"
                />
                <div className="rounded-full bg-linear-to-br from-[#FFF4C4] via-[#D7B64B] to-[#98702D] p-[3px] shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
                  <div className="relative grid size-18 place-items-center rounded-full border-2 border-deep-purple bg-linear-to-br from-royal-purple to-deep-purple text-light-gold sm:size-22 lg:size-26">
                    <div
                      aria-hidden="true"
                      className="absolute inset-1.5 rounded-full border border-light-gold/30"
                    />
                    <Crown
                      strokeWidth={1.4}
                      aria-hidden="true"
                      className="size-9 sm:size-11 lg:size-13"
                    />
                  </div>
                </div>
                <Sparkles
                  size={17}
                  aria-hidden="true"
                  className="absolute -right-2 -top-2 text-light-gold"
                />
                <Sparkles
                  size={13}
                  aria-hidden="true"
                  className="absolute -bottom-1 -left-2 text-light-gold"
                />
              </div>
              {/* Celebration message */}
              <div className="min-w-0 flex-1">
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.2em] text-light-gold sm:text-[11px]">
                  Make your own memories
                </p>
                <h2
                  data-scroll-reveal="up"
                  className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl"
                >
                  Your celebration
                  <span className="italic text-light-gold">
                    {" "}
                    could be next.
                  </span>
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-white/75 sm:text-sm lg:mx-0">
                  Create your own unforgettable moments with personalised
                  decorations, private theatres and beautiful surprises.
                </p>
                {/* Celebration benefits */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-start">
                  {[
                    { icon: Clapperboard, text: "Private theatres" },
                    { icon: PartyPopper, text: "Custom celebrations" },
                    { icon: Heart, text: "Beautiful memories" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.text}
                        className="flex items-center gap-1.5"
                      >
                        <Icon
                          size={14}
                          strokeWidth={1.7}
                          aria-hidden="true"
                          className="text-light-gold"
                        />
                        <span className="text-[10px] font-medium text-white/85 sm:text-xs">
                          {item.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* =====================================
                  PREMIUM BOOKING BUTTON
              ===================================== */}
              <Link
                href="/booknow"
                className="group relative isolate inline-flex min-h-13 shrink-0 items-center justify-center gap-3 overflow-hidden rounded-full border border-[#B58B32] bg-linear-to-r from-[#D7B64B] via-[#F5E4A5] to-[#D7B64B] px-5 py-3 text-sm font-extrabold text-deep-purple shadow-[0_5px_25px_rgba(215,182,75,0.25)] transition-shadow duration-300 hover:shadow-[0_8px_35px_rgba(215,182,75,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold sm:px-7"
              >
                {/* Metallic golden shine */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/50 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden"
                />
                <FestivalCTAIcon />
                Plan your celebration
                <ArrowUpRight
                  size={19}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
            <FestivalStripe />
          </div>
        </section>
      </FestivalSection>
    </>
  );
}
