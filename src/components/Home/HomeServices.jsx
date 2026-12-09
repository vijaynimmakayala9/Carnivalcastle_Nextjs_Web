import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Crown,
  Sparkles,
  Clapperboard,
  Cake,
  PartyPopper,
  Camera,
  Gift,
  Utensils,
  Heart,
  Flower2,
  Music,
  Film,
  Video,
  Cloud,
  Flame,
  Gem,
  Balloon,
} from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
  FestivalStripe,
  FestivalCTAIcon,
} from "@/components/Global/FestivalExperience";
import { services } from "@/data/site";

/* =========================================
   SERVICE DESIGN THEMES
========================================= */

const serviceThemes = [
  {
    match: /theatre|theater|cinema|movie/i,
    icon: Clapperboard,
    primary: "#712487",
    secondary: "#26083F",
    accent: "#EBD58A",
    light: "#F4E8FA",
    label: "Private Experience",
  },
  {
    match: /cake|dessert/i,
    icon: Cake,
    primary: "#B94F78",
    secondary: "#63203D",
    accent: "#FFD1DF",
    light: "#FFF0F5",
    label: "Sweet Celebrations",
  },
  {
    match: /decorat|theme/i,
    icon: PartyPopper,
    primary: "#A37C36",
    secondary: "#59401C",
    accent: "#FFE5A3",
    light: "#FFF7E5",
    label: "Beautiful Ambience",
  },
  {
    match: /photo/i,
    icon: Camera,
    primary: "#386B90",
    secondary: "#193751",
    accent: "#CDE8FF",
    light: "#EBF4FD",
    label: "Timeless Memories",
  },
  {
    match: /video|reel/i,
    icon: Video,
    primary: "#5559A1",
    secondary: "#282452",
    accent: "#D9D5FF",
    light: "#EFEEFF",
    label: "Cinematic Memories",
  },
  {
    match: /gift|surprise/i,
    icon: Gift,
    primary: "#36796E",
    secondary: "#16433B",
    accent: "#C8F2DF",
    light: "#E9F7F1",
    label: "Special Surprises",
  },
  {
    match: /food|drink|snack|dining/i,
    icon: Utensils,
    primary: "#995B3D",
    secondary: "#4E2819",
    accent: "#FFD6B3",
    light: "#FFF2E8",
    label: "Delicious Moments",
  },
  {
    match: /flower|rose|bouquet/i,
    icon: Flower2,
    primary: "#B44968",
    secondary: "#651B35",
    accent: "#FFD0DC",
    light: "#FFF0F4",
    label: "Floral Elegance",
  },
  {
    match: /music|sound|song/i,
    icon: Music,
    primary: "#6E50A1",
    secondary: "#362154",
    accent: "#DFCEFF",
    light: "#F3EEFF",
    label: "Magical Melodies",
  },
  {
    match: /fog|smoke/i,
    icon: Cloud,
    primary: "#64829D",
    secondary: "#283D53",
    accent: "#E0EFFF",
    light: "#EFF6FC",
    label: "Dreamy Experiences",
  },
  {
    match: /candle/i,
    icon: Flame,
    primary: "#B27837",
    secondary: "#623510",
    accent: "#FFE4B0",
    light: "#FFF6E8",
    label: "Warm Celebrations",
  },
  {
    match: /romantic|couple|love/i,
    icon: Heart,
    primary: "#B33C59",
    secondary: "#59172B",
    accent: "#FFC9D8",
    light: "#FFF0F5",
    label: "Made for Love",
  },
  {
    match: /proposal/i,
    icon: Gem,
    primary: "#94713B",
    secondary: "#503516",
    accent: "#FFE8AF",
    light: "#FFF7E7",
    label: "Forever Moments",
  },
  {
    match: /balloon/i,
    icon: PartyPopper,
    primary: "#A75B9E",
    secondary: "#54204F",
    accent: "#F4CEEF",
    light: "#FDF0FB",
    label: "Joyful Celebrations",
  },
];
const defaultThemes = [
  {
    icon: Sparkles,
    primary: "#712487",
    secondary: "#26083F",
    accent: "#EBD58A",
    light: "#F4E8FA",
    label: "Royal Experience",
  },
  {
    icon: Crown,
    primary: "#997036",
    secondary: "#4C3217",
    accent: "#FFE6A5",
    light: "#FFF8E4",
    label: "Premium Experience",
  },
  {
    icon: PartyPopper,
    primary: "#A83B65",
    secondary: "#53152F",
    accent: "#FFD1DF",
    light: "#FFF0F5",
    label: "Magical Celebrations",
  },
];

/* =========================================
   HOME SERVICES
========================================= */

export default function HomeServices() {
  return (
    <FestivalSection>
      <section
        aria-labelledby="home-services-heading"
        className="relative mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8"
      >
        {/* =========================================
            ROYAL SECTION HEADING
        ========================================= */}
        <div data-scroll-reveal="up" className="mb-3 text-center sm:mb-4">
          {/* Crown ornament */}
          <div
            aria-hidden="true"
            className="mb-2 flex items-center justify-center gap-3"
          >
            <span className="h-px w-10 bg-linear-to-r from-transparent to-luxury-gold sm:w-16" />
            <Crown size={24} strokeWidth={1.5} className="text-luxury-gold" />
            <span className="h-px w-10 bg-linear-to-l from-transparent to-luxury-gold sm:w-16" />
          </div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-royal-purple sm:text-xs">
            The art of celebration
          </p>
          <h2
            id="home-services-heading"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
          >
            <FestivalAccent />
            Everything<span className="italic text-royal-purple">you need</span>
            <FestivalAccent />
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-secondary-text sm:text-sm">
            Little details make extraordinary celebrations. Discover everything
            you need to make your special moments magical.
          </p>
          {/* Small diamond divider */}
          <div
            aria-hidden="true"
            className="mt-3 flex items-center justify-center gap-2"
          >
            <span className="h-px w-8 bg-luxury-gold/60" />
            <span className="size-1.5 rotate-45 bg-luxury-gold/60" />
            <span className="size-2 rotate-45 border border-luxury-gold" />
            <span className="size-1.5 rotate-45 bg-luxury-gold/60" />
            <span className="h-px w-8 bg-luxury-gold/60" />
          </div>
        </div>
        {/* =========================================
            SERVICE COLLECTION GRID
        ========================================= */}
        <div
          data-scroll-reveal="fade"
          className="grid grid-cols-2 items-stretch gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-4 xl:grid-cols-4"
        >
          {services.map((service, index) => {
            const theme =
              serviceThemes.find((item) =>
                item.match.test(`${service.name} ${service.href || ""}`),
              ) || defaultThemes[index % defaultThemes.length];
            const Icon = theme.icon;
            return (
              <Link
                key={`${service.name}-${index}`}
                href={service.href}
                aria-label={`Explore ${service.name}`}
                style={{
                  "--service-primary": theme.primary,
                  "--service-secondary": theme.secondary,
                  "--service-accent": theme.accent,
                  "--service-light": theme.light,
                }}
                className="group relative block h-full min-w-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple"
              >
                <article
                  data-scroll-reveal="up"
                  className="relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#D7B64B]/60 bg-brand-white shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:border-[#D7B64B] hover:shadow-[0_10px_30px_rgba(81,10,104,0.15)] motion-safe:group-hover:-translate-y-1"
                >
                  {/* =====================================
                      PREMIUM SERVICE HEADER
                  ===================================== */}
                  <div className="relative isolate flex flex-col items-center justify-center overflow-hidden bg-linear-to-br from-[var(--service-primary)] to-[var(--service-secondary)] px-2 pb-3 pt-4 sm:pb-4 sm:pt-3 lg:pb-3 lg:pt-4">
                    {/* Decorative dot texture */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 opacity-15"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, rgba(255,255,255,0.6) 0.7px, transparent 0.7px)",
                        backgroundSize: "12px 12px",
                      }}
                    />
                    {/* Large decorative arch */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-4 -z-10 h-full w-[76%] -translate-x-1/2 rounded-t-full border border-white/15"
                    />
                    {/* Inner decorative arch */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-7 -z-10 h-full w-[64%] -translate-x-1/2 rounded-t-full border border-white/10"
                    />
                    {/* Background glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--service-accent)]/15 blur-2xl"
                    />
                    {/* Golden corner ornaments */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-2 top-2 size-5 rounded-tl-lg border-l border-t border-[var(--service-accent)]/60 sm:left-3 sm:top-3"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2 top-2 size-5 rounded-tr-lg border-r border-t border-[var(--service-accent)]/60 sm:right-3 sm:top-3"
                    />
                    {/* =====================================
                        ROYAL ICON MEDALLION
                    ===================================== */}
                    <div className="relative mb-3">
                      {/* Outer rotating ornament */}
                      <div
                        aria-hidden="true"
                        className="absolute -inset-1.5 rounded-full border border-dashed border-[var(--service-accent)]/50 transition-transform duration-1000 motion-safe:group-hover:rotate-90"
                      />
                      {/* Metallic medallion frame */}
                      <div className="relative rounded-full bg-linear-to-br from-[#FFF3BF] via-[#D7B64B] to-[#997036] p-[2px] shadow-[0_5px_20px_rgba(0,0,0,0.2)]">
                        <div className="relative grid size-15 place-items-center rounded-full border-2 border-[var(--service-secondary)] bg-linear-to-br from-[var(--service-primary)] to-[var(--service-secondary)] text-[var(--service-accent)] sm:size-18 lg:size-20">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-1 rounded-full border border-white/20"
                          />
                          <Icon
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className="size-7 sm:size-8 lg:size-9 transition-transform duration-500 motion-safe:group-hover:scale-110"
                          />
                        </div>
                      </div>
                      {/* Small floating diamonds */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-3 top-1/2 size-1.5 -translate-y-1/2 rotate-45 bg-[var(--service-accent)]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -right-3 top-1/2 size-1.5 -translate-y-1/2 rotate-45 bg-[var(--service-accent)]"
                      />
                    </div>
                    {/* Service category */}
                    <div className="relative flex items-center justify-center gap-1.5">
                      <Sparkles
                        size={10}
                        aria-hidden="true"
                        className="text-[var(--service-accent)]"
                      />
                      <span className="text-center text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--service-accent)] sm:text-[10px]">
                        {theme.label}
                      </span>
                      <Sparkles
                        size={10}
                        aria-hidden="true"
                        className="text-[var(--service-accent)]"
                      />
                    </div>
                    {/* Golden hover shine */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-full top-0 z-20 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden"
                    />
                  </div>
                  {/* Festival divider */}
                  <FestivalStripe />
                  {/* =====================================
                      SERVICE INFORMATION
                  ===================================== */}
                  <div className="relative flex flex-1 flex-col items-center px-2.5 pb-3 pt-3 text-center sm:px-4 sm:pb-4 sm:pt-4">
                    {/* Service name */}
                    <h3 className="font-serif text-base font-bold leading-tight text-primary-text transition-colors duration-300 group-hover:text-[var(--service-primary)] sm:text-xl lg:text-2xl">
                      {service.name}
                    </h3>
                    {/* Decorative separator */}
                    <div
                      aria-hidden="true"
                      className="my-2 flex items-center justify-center gap-1"
                    >
                      <span className="h-px w-4 bg-luxury-gold/70" />
                      <span className="size-1 rotate-45 bg-luxury-gold" />
                      <span className="h-px w-4 bg-luxury-gold/70" />
                    </div>
                    {/* Existing service description */}
                    {service.description && (
                      <p className="mb-3 text-[11px] leading-relaxed text-secondary-text sm:text-xs lg:text-sm">
                        {service.description}
                      </p>
                    )}
                    {/* =====================================
                        EXPLORE ACTION
                    ===================================== */}
                    <div className="mt-auto inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[var(--service-primary)]/15 bg-[var(--service-light)] px-3 py-1.5 text-[11px] font-bold text-[var(--service-secondary)] transition-colors duration-300 group-hover:border-transparent group-hover:bg-[var(--service-primary)] group-hover:text-white sm:min-h-11 sm:px-4 sm:text-xs">
                      Explore
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/70 text-[var(--service-primary)] transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white sm:size-6">
                        <ArrowUpRight
                          size={14}
                          className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>
                  </div>
                  {/* Golden bottom accent */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-center scale-x-0 bg-linear-to-r from-transparent via-luxury-gold to-transparent transition-transform duration-500 group-hover:scale-x-100"
                  />
                </article>
              </Link>
            );
          })}
        </div>
        {/* =========================================
            VIEW ALL SERVICES BUTTON
        ========================================= */}
        <div
          data-scroll-reveal="fade"
          className="mt-3 flex items-center justify-center gap-3 sm:mt-4"
        >
          {/* Left golden ornament */}
          <span
            aria-hidden="true"
            className="hidden h-px w-12 bg-linear-to-r from-transparent to-luxury-gold/70 sm:block lg:w-24"
          />
          <Link
            href="/services"
            className="group relative isolate inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full border border-luxury-gold/50 bg-linear-to-r from-royal-purple to-deep-purple px-5 py-3 text-sm font-bold text-white shadow-[0_5px_20px_rgba(81,10,104,0.18)] transition-shadow duration-300 hover:shadow-[0_8px_25px_rgba(81,10,104,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple sm:px-7"
          >
            {/* Moving button shine */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/15 to-transparent transition-[left] duration-700 group-hover:left-[150%] motion-reduce:hidden"
            />
            <span className="text-light-gold">
              <FestivalCTAIcon />
            </span>
            View all our services
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="shrink-0 text-light-gold transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />
          </Link>
          {/* Right golden ornament */}
          <span
            aria-hidden="true"
            className="hidden h-px w-12 bg-linear-to-l from-transparent to-luxury-gold/70 sm:block lg:w-24"
          />
        </div>
      </section>
    </FestivalSection>
  );
}
