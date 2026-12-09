import Link from "next/link";
import Image from "next/image";
import RoyalPageHero from "@/components/Global/RoyalPageHero";
import {
  Crown,
  Sparkles,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  Heart,
  Gift,
  Cake,
  Clapperboard,
  PartyPopper,
  Camera,
  Users,
  Gem,
  Target,
  Eye,
  CalendarDays,
  Palette,
  Ticket,
  Navigation,
  Star,
  Flower2,
  CheckCircle2,
} from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
  FestivalStripe,
  FestivalCTAIcon,
} from "@/components/Global/FestivalExperience";
import { locations, gallery } from "@/data/site";

/* =========================================
   WHAT MAKES US DIFFERENT
========================================= */

const highlights = [
  {
    icon: Clapperboard,
    title: "Your Own Private World",
    description:
      "Enjoy a private theatre experience dedicated to your celebration, where your favourite people and special moments take centre stage.",
    color: "#712487",
    dark: "#26083F",
    light: "#F4E8FA",
    accent: "#EBD58A",
  },
  {
    icon: Palette,
    title: "Personalised Celebrations",
    description:
      "Make your celebration feel uniquely yours with thoughtful themes, beautiful decorations and personalised details.",
    color: "#B44972",
    dark: "#591C39",
    light: "#FFF0F5",
    accent: "#FFD4E4",
  },
  {
    icon: Gift,
    title: "Beautiful Surprises",
    description:
      "Turn ordinary moments into extraordinary memories with creative surprises and special celebration arrangements.",
    color: "#A37C36",
    dark: "#59401C",
    light: "#FFF7E5",
    accent: "#FFE5A3",
  },
  {
    icon: Heart,
    title: "Made for Every Occasion",
    description:
      "From intimate anniversaries to joyful birthdays, discover celebration experiences for the moments that matter most.",
    color: "#B33C59",
    dark: "#59172B",
    light: "#FFF0F4",
    accent: "#FFC9D8",
  },
  {
    icon: Camera,
    title: "Memories Worth Keeping",
    description:
      "Celebrate in beautifully decorated spaces that create the perfect backdrop for your favourite photographs and memories.",
    color: "#386B90",
    dark: "#193751",
    light: "#EBF4FD",
    accent: "#CDE8FF",
  },
  {
    icon: Users,
    title: "Celebrate Together",
    description:
      "Bring your favourite people together in a warm, private and thoughtfully arranged celebration setting.",
    color: "#36796E",
    dark: "#16433B",
    light: "#E9F7F1",
    accent: "#C8F2DF",
  },
];

/* =========================================
   CELEBRATION OCCASIONS
========================================= */

const celebrationOccasions = [
  {
    name: "Birthdays",
    description: "Make their special day extraordinary.",
    icon: Cake,
    href: "/occasions/birthday",
    color: "#793A9B",
    dark: "#3C124F",
    light: "#F4E8FA",
  },
  {
    name: "Anniversaries",
    description: "Celebrate another beautiful year of love.",
    icon: Heart,
    href: "/occasions/anniversary",
    color: "#A83B65",
    dark: "#53152F",
    light: "#FCEAF1",
  },
  {
    name: "Proposals",
    description: "Create a moment to remember forever.",
    icon: Gem,
    href: "/occasions/proposals",
    color: "#966F36",
    dark: "#4D3015",
    light: "#FFF3DB",
  },
  {
    name: "Kids Celebrations",
    description: "Little moments filled with big smiles.",
    icon: PartyPopper,
    href: "/occasions/kids",
    color: "#395BA4",
    dark: "#182C59",
    light: "#EAF0FF",
  },
  {
    name: "Bride to Be",
    description: "Celebrate the beginning of forever.",
    icon: Flower2,
    href: "/occasions/bride-to-be",
    color: "#9976AD",
    dark: "#51345F",
    light: "#F5EAFB",
  },
  {
    name: "Special Surprises",
    description: "Because happiness needs no occasion.",
    icon: Gift,
    href: "/occasions",
    color: "#32766C",
    dark: "#173F38",
    light: "#E6F5EF",
  },
];

/* =========================================
   CELEBRATION EXPERIENCE
========================================= */

const experienceSteps = [
  {
    number: "01",
    icon: CalendarDays,
    title: "Imagine Your Day",
    description: "Choose your occasion, preferred date and celebration ideas.",
    color: "#793A9B",
    light: "#F4E8FA",
  },
  {
    number: "02",
    icon: Clapperboard,
    title: "Find Your Space",
    description: "Discover a private theatre that suits your celebration.",
    color: "#386B90",
    light: "#EBF4FD",
  },
  {
    number: "03",
    icon: Palette,
    title: "Make It Personal",
    description: "Explore themes, packages, cakes and special add-ons.",
    color: "#A37C36",
    light: "#FFF7E5",
  },
  {
    number: "04",
    icon: PartyPopper,
    title: "Celebrate Beautifully",
    description:
      "Bring your favourite people together and enjoy your special moments.",
    color: "#B44972",
    light: "#FFF0F5",
  },
];

/* =========================================
   ABOUT CARNIVAL CASTLE
========================================= */

export default function About() {
  return (
    <>
      <RoyalPageHero title="About Carnival Castle" />
      {/* =====================================
          01. OUR ROYAL STORY
      ===================================== */}
      <FestivalSection>
        <section className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8">
          <div
            data-scroll-reveal="fade"
            className="grid items-center gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6"
          >
            {/* =================================
                ROYAL ARCH PHOTOGRAPH
            ================================= */}
            <div className="relative mx-auto w-full max-w-[460px] px-3 pb-4 pt-2 sm:px-6">
              {/* Decorative outer arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 top-0 rounded-t-[48%] rounded-b-3xl border border-luxury-gold/40"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 bottom-2 top-2 rounded-t-[48%] rounded-b-3xl border border-luxury-gold/50"
              />
              {/* Metallic photo frame */}
              <div className="relative rounded-t-[48%] rounded-b-2xl bg-linear-to-br from-[#9A722E] via-[#FFF0BC] to-[#D7B64B] p-[4px] shadow-[0_15px_40px_rgba(81,10,104,0.15)]">
                <div className="relative overflow-hidden rounded-t-[48%] rounded-b-xl bg-brand-white p-[3px]">
                  <div className="group relative aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-lg bg-deep-purple">
                    {gallery[0] ? (
                      <Image
                        src={gallery[0]}
                        alt="A celebration at Carnival Castle"
                        fill
                        sizes="(max-width: 640px) 90vw, 460px"
                        className="object-cover transition-transform duration-1000 motion-safe:group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-royal-purple to-deep-purple">
                        <Crown
                          size={80}
                          strokeWidth={1}
                          className="text-light-gold"
                        />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute inset-2 rounded-t-[48%] rounded-b-md border border-light-gold/60" />
                    <div className="absolute inset-x-0 bottom-0 p-3 text-center text-white sm:p-4">
                      <Sparkles
                        size={22}
                        className="mx-auto mb-2 text-light-gold"
                      />
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-light-gold">
                        The Carnival Castle Experience
                      </p>
                      <p className="mt-1 font-serif text-2xl font-bold sm:text-3xl">
                        Where moments
                        <span className="block italic text-light-gold">
                          become memories.
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating royal medallion */}
              <div className="absolute -bottom-1 right-0 z-10 rounded-full bg-linear-to-br from-[#FFF3BF] via-[#D7B64B] to-[#997036] p-[3px] shadow-xl sm:right-3">
                <div className="relative grid size-20 place-items-center rounded-full border-2 border-deep-purple bg-linear-to-br from-royal-purple to-deep-purple text-light-gold sm:size-24">
                  <div className="absolute inset-1 rounded-full border border-dashed border-light-gold/50" />
                  <Crown size={35} strokeWidth={1.4} />
                </div>
              </div>
            </div>
            {/* =================================
                BRAND STORY
            ================================= */}
            <div className="min-w-0">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-px w-8 bg-luxury-gold" />
                <Crown
                  size={18}
                  strokeWidth={1.5}
                  className="text-luxury-gold"
                />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-royal-purple sm:text-xs">
                  Our beautiful story
                </p>
              </div>
              <h2
                data-scroll-reveal="up"
                className="font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
              >
                More than a theatre.
                <span className="mt-1 block italic text-royal-purple">
                  A castle of celebrations.
                </span>
              </h2>
              <div className="my-4 flex items-center gap-2">
                <span className="h-px w-12 bg-luxury-gold/70" />
                <span className="size-2 rotate-45 border border-luxury-gold" />
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-secondary-text sm:text-base sm:leading-relaxed">
                <p>
                  At Carnival Castle, we believe that life&apos;s most beautiful
                  moments deserve more than an ordinary celebration. They
                  deserve a space where happiness, love and togetherness can
                  truly shine.
                </p>
                <p>
                  We bring private theatre experiences and personalised
                  celebrations together in Hyderabad, creating spaces where
                  birthdays, anniversaries, proposals and special surprises can
                  become unforgettable experiences.
                </p>
                <p>
                  From selecting your favourite theatre to discovering beautiful
                  decorations, celebration cakes and thoughtful add-ons,
                  Carnival Castle brings the little details of your special day
                  together.
                </p>
                <p>
                  Whether you are celebrating with your partner, family or
                  closest friends, our aim is to help you create meaningful
                  moments that are uniquely yours.
                </p>
              </div>
              {/* Brand signature */}
              <div className="mt-3 rounded-xl border-l-3 border-luxury-gold bg-light-lavender/60 px-4 py-3">
                <p className="font-serif text-xl font-bold italic text-royal-purple sm:text-2xl">
                  Your moments. Our magic.
                </p>
                <p className="mt-1 text-xs text-secondary-text">
                  The spirit of Carnival Castle
                </p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Link
                  href="/locations"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-luxury-gold/60 bg-linear-to-r from-royal-purple to-deep-purple px-5 py-3 text-sm font-bold text-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple"
                >
                  <Clapperboard size={18} className="text-light-gold" />
                  Explore our theatres
                  <ArrowUpRight size={17} />
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-luxury-gold/50 bg-brand-white px-5 py-3 text-sm font-bold text-royal-purple transition-colors hover:bg-light-lavender focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple"
                >
                  <Camera size={17} />
                  View memories
                </Link>
              </div>
            </div>
          </div>
        </section>
      </FestivalSection>
      {/* =====================================
          02. OUR CELEBRATION PHILOSOPHY
      ===================================== */}
      <FestivalSection alternate>
        <section className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8">
          <div
            data-scroll-reveal="fade"
            className="relative isolate overflow-hidden rounded-2xl border border-luxury-gold/70 bg-linear-to-br from-[#712487] via-[#510A68] to-[#26083F] text-white shadow-[0_10px_35px_rgba(81,10,104,0.15)] sm:rounded-3xl"
          >
            {/* Golden dotted texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #EBD58A 0.8px, transparent 0.8px)",
                backgroundSize: "15px 15px",
              }}
            />
            {/* Decorative circular ornaments */}
            <div className="pointer-events-none absolute -left-28 -top-28 -z-10 size-80 rounded-full border border-light-gold/15" />
            <div className="pointer-events-none absolute -right-28 -bottom-28 -z-10 size-80 rounded-full border border-light-gold/15" />
            <div className="pointer-events-none absolute inset-2 rounded-xl border border-light-gold/20 sm:inset-3 sm:rounded-2xl" />
            {/* Corner decorations */}
            {[
              "left-3 top-3 border-l border-t rounded-tl-lg",
              "right-3 top-3 border-r border-t rounded-tr-lg",
              "bottom-3 left-3 border-b border-l rounded-bl-lg",
              "bottom-3 right-3 border-b border-r rounded-br-lg",
            ].map((position) => (
              <span
                key={position}
                aria-hidden="true"
                className={`pointer-events-none absolute size-6 border-light-gold/70 ${position}`}
              />
            ))}
            <div
              data-scroll-reveal="up"
              className="relative mx-auto max-w-4xl px-5 py-4 text-center sm:px-10 sm:py-5"
            >
              <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full border border-light-gold/70 bg-white/5 text-light-gold">
                <Heart size={28} strokeWidth={1.4} />
              </div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-light-gold sm:text-xs">
                What we believe
              </p>
              <h2 className="font-serif text-2xl font-bold leading-snug sm:text-4xl lg:text-5xl">
                Celebrations are not just about occasions.
                <span className="mt-1 block italic text-light-gold">
                  They are about people.
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                The smile behind a surprise, the excitement before a birthday,
                the emotions of a proposal and the joy of being together — these
                are the moments that inspire everything we do.
              </p>
              <div className="mt-3 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-light-gold/50" />
                <Sparkles
                  size={20}
                  strokeWidth={1.5}
                  className="text-light-gold"
                />
                <span className="h-px w-12 bg-light-gold/50" />
              </div>
            </div>
            <FestivalStripe />
          </div>
        </section>
      </FestivalSection>
      {/* =====================================
          03. WHAT MAKES US DIFFERENT
      ===================================== */}
      <FestivalSection>
        <section className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8">
          {/* Section heading */}
          <div data-scroll-reveal="up" className="mb-3 text-center sm:mb-4">
            <div className="mb-2 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-luxury-gold/70" />
              <Crown size={25} strokeWidth={1.5} className="text-luxury-gold" />
              <span className="h-px w-12 bg-luxury-gold/70" />
            </div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-royal-purple sm:text-xs">
              The Carnival Castle difference
            </p>
            <h2 className="flex flex-wrap items-center justify-center gap-2 font-serif text-3xl font-bold text-primary-text sm:text-4xl lg:text-5xl">
              <FestivalAccent />
              What makes us
              <span className="italic text-royal-purple">special</span>
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-secondary-text sm:text-sm">
              Thoughtful details that make your celebration more personal,
              beautiful and memorable.
            </p>
          </div>
          {/* Royal feature cards */}
          <div
            data-scroll-reveal="fade"
            className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3 lg:gap-4"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <article
                  data-scroll-reveal="up"
                  key={item.title}
                  style={{
                    "--card-color": item.color,
                    "--card-dark": item.dark,
                    "--card-light": item.light,
                    "--card-accent": item.accent,
                  }}
                  className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-luxury-gold/50 bg-brand-white shadow-sm transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(81,10,104,0.12)]"
                >
                  {/* Decorative premium header */}
                  <div className="relative isolate flex flex-col items-center overflow-hidden bg-linear-to-br from-[var(--card-color)] to-[var(--card-dark)] px-3 pb-4 pt-3 sm:pb-3 sm:pt-4">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 opacity-15"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, white 0.7px, transparent 0.7px)",
                        backgroundSize: "12px 12px",
                      }}
                    />
                    {/* Decorative arches */}
                    <div className="pointer-events-none absolute -bottom-10 left-1/2 -z-10 h-[140%] w-[75%] -translate-x-1/2 rounded-t-full border border-white/15" />
                    <div className="pointer-events-none absolute -bottom-12 left-1/2 -z-10 h-[140%] w-[65%] -translate-x-1/2 rounded-t-full border border-white/10" />
                    {/* Number */}
                    <span className="absolute left-3 top-3 text-[10px] font-bold tracking-wider text-white/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Sparkles
                      size={15}
                      className="absolute right-3 top-3 text-[var(--card-accent)]"
                    />
                    {/* Gold icon medallion */}
                    <div className="relative">
                      <div className="absolute -inset-1.5 rounded-full border border-dashed border-[var(--card-accent)]/50 transition-transform duration-1000 motion-safe:group-hover:rotate-90" />
                      <div className="rounded-full bg-linear-to-br from-[#FFF3BF] via-[#D7B64B] to-[#98702D] p-[2px]">
                        <div className="relative grid size-14 place-items-center rounded-full border-2 border-[var(--card-dark)] bg-linear-to-br from-[var(--card-color)] to-[var(--card-dark)] text-[var(--card-accent)] sm:size-18">
                          <div className="absolute inset-1 rounded-full border border-white/20" />
                          <Icon
                            strokeWidth={1.5}
                            className="size-7 transition-transform duration-500 motion-safe:group-hover:scale-110 sm:size-9"
                          />
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-[8px] font-bold uppercase tracking-[0.15em] text-[var(--card-accent)] sm:text-[10px]">
                      The royal experience
                    </p>
                    {/* Golden shine */}
                    <div className="pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden" />
                  </div>
                  <FestivalStripe />
                  {/* Card content */}
                  <div className="flex flex-1 flex-col items-center px-3 py-4 text-center sm:px-5 sm:py-3">
                    <h3 className="font-serif text-lg font-bold leading-tight text-primary-text sm:text-2xl">
                      {item.title}
                    </h3>
                    <div className="my-2 flex items-center gap-1">
                      <span className="h-px w-5 bg-luxury-gold/70" />
                      <span className="size-1 rotate-45 bg-luxury-gold" />
                      <span className="h-px w-5 bg-luxury-gold/70" />
                    </div>
                    <p className="text-xs leading-relaxed text-secondary-text sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </FestivalSection>
      {/* =====================================
          04. CELEBRATIONS FOR EVERY MOMENT
      ===================================== */}
      <FestivalSection alternate>
        <section className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8">
          <div data-scroll-reveal="up" className="mb-3 text-center sm:mb-4">
            <PartyPopper
              size={26}
              strokeWidth={1.5}
              className="mx-auto mb-2 text-luxury-gold"
            />
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-royal-purple sm:text-xs">
              Every occasion deserves magic
            </p>
            <h2 className="font-serif text-3xl font-bold text-primary-text sm:text-4xl lg:text-5xl">
              Celebrate every
              <span className="italic text-royal-purple">
                {" "}
                beautiful moment
              </span>
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs text-secondary-text sm:text-sm">
              Whatever the occasion, make it a memory worth keeping.
            </p>
          </div>
          {/* Occasion collection */}
          <div
            data-scroll-reveal="fade"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6"
          >
            {celebrationOccasions.map((occasion) => {
              const Icon = occasion.icon;
              return (
                <Link
                  key={occasion.name}
                  href={occasion.href}
                  style={{
                    "--occasion-color": occasion.color,
                    "--occasion-dark": occasion.dark,
                    "--occasion-light": occasion.light,
                  }}
                  className="group relative block h-full min-w-0 rounded-t-[48%] rounded-b-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple"
                >
                  {/* Royal arch frame */}
                  <article
                    data-scroll-reveal="up"
                    className="flex h-full flex-col overflow-hidden rounded-t-[48%] rounded-b-xl bg-linear-to-br from-[#B58B32] via-[#F5E4A5] to-[#B58B32] p-[2px] shadow-sm transition-shadow hover:shadow-lg"
                  >
                    <div className="flex h-full flex-col overflow-hidden rounded-t-[48%] rounded-b-[10px] bg-brand-white p-[2px]">
                      <div className="relative isolate flex aspect-square items-center justify-center overflow-hidden rounded-t-[48%] bg-linear-to-br from-[var(--occasion-color)] to-[var(--occasion-dark)]">
                        <div className="pointer-events-none absolute inset-2 rounded-t-[48%] border border-light-gold/50" />
                        <div className="pointer-events-none absolute inset-4 rounded-t-[48%] border border-light-gold/20" />
                        <Sparkles
                          size={13}
                          className="absolute left-5 top-[35%] text-light-gold/70"
                        />
                        <Sparkles
                          size={13}
                          className="absolute right-5 bottom-[25%] text-light-gold/70"
                        />
                        <div className="grid size-16 place-items-center rounded-full border border-light-gold/70 bg-white/10 text-light-gold transition-transform duration-500 motion-safe:group-hover:scale-110 sm:size-20">
                          <Icon
                            strokeWidth={1.4}
                            className="size-8 sm:size-10"
                          />
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col items-center px-2 py-3 text-center">
                        <h3 className="font-serif text-lg font-bold leading-tight text-primary-text">
                          {occasion.name}
                        </h3>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-secondary-text sm:text-xs">
                          {occasion.description}
                        </p>
                        <div className="mt-auto pt-3">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--occasion-light)] px-3 py-1.5 text-[11px] font-bold text-[var(--occasion-dark)] transition-colors group-hover:bg-[var(--occasion-color)] group-hover:text-white">
                            Explore
                            <ArrowUpRight size={13} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
          <div className="mt-3 text-center">
            <Link
              href="/occasions"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-luxury-gold/60 bg-brand-white px-5 py-2.5 text-sm font-bold text-royal-purple hover:bg-light-lavender focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple"
            >
              Explore all occasions
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </FestivalSection>
      {/* =====================================
          05. THE CELEBRATION EXPERIENCE
      ===================================== */}
      <FestivalSection>
        <section className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8">
          <div data-scroll-reveal="up" className="mb-4 text-center sm:mb-4">
            <Ticket
              size={27}
              strokeWidth={1.5}
              className="mx-auto mb-2 text-luxury-gold"
            />
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-royal-purple sm:text-xs">
              From imagination to celebration
            </p>
            <h2 className="font-serif text-3xl font-bold text-primary-text sm:text-4xl lg:text-5xl">
              Your journey to
              <span className="italic text-royal-purple"> happiness</span>
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-secondary-text sm:text-sm">
              A beautiful celebration begins with a few simple steps.
            </p>
          </div>
          <div className="relative">
            {/* Desktop connected journey path */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-10 hidden border-t-2 border-dashed border-luxury-gold/70 lg:block"
            />
            {/* Mobile vertical path */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-[31px] top-8 border-l-2 border-dashed border-luxury-gold/60 lg:hidden"
            />
            <div className="grid gap-3 lg:grid-cols-4 lg:gap-4">
              {experienceSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <article
                    data-scroll-reveal="up"
                    key={step.number}
                    style={{
                      "--step-color": step.color,
                      "--step-light": step.light,
                    }}
                    className="group relative grid grid-cols-[64px_1fr] items-center gap-3 lg:flex lg:flex-col lg:items-center lg:gap-4"
                  >
                    {/* Step medallion */}
                    <div className="relative z-10 mx-auto shrink-0">
                      <div className="absolute -inset-1 rounded-full border border-dashed border-luxury-gold/70" />
                      <div className="grid size-15 place-items-center rounded-full border-2 border-luxury-gold bg-[var(--step-light)] text-[var(--step-color)] shadow-sm lg:size-20">
                        <Icon strokeWidth={1.6} className="size-7 lg:size-9" />
                      </div>
                      <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full border border-light-gold bg-deep-purple text-[10px] font-bold text-light-gold">
                        {step.number}
                      </span>
                    </div>
                    {/* Step information */}
                    <div className="relative flex w-full min-w-0 flex-1 flex-col rounded-xl border border-luxury-gold/40 bg-brand-white p-3 shadow-sm transition-colors duration-300 group-hover:border-luxury-gold sm:p-4 lg:min-h-36 lg:text-center">
                      <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--step-color)]">
                        Step {step.number}
                      </p>
                      <h3 className="font-serif text-lg font-bold text-primary-text sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-secondary-text sm:text-sm">
                        {step.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </FestivalSection>
      {/* =====================================
          06. OUR MISSION AND VISION
      ===================================== */}
      <FestivalSection alternate>
        <section className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8">
          <div data-scroll-reveal="up" className="mb-3 text-center sm:mb-4">
            <Gem
              size={27}
              strokeWidth={1.5}
              className="mx-auto mb-2 text-luxury-gold"
            />
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-royal-purple sm:text-xs">
              The purpose behind our passion
            </p>
            <h2 className="font-serif text-3xl font-bold text-primary-text sm:text-4xl lg:text-5xl">
              Our vision &
              <span className="italic text-royal-purple"> mission</span>
            </h2>
          </div>
          <div
            data-scroll-reveal="fade"
            className="grid gap-3 md:grid-cols-2 md:gap-3"
          >
            {/* Mission card */}
            <article
              data-scroll-reveal="up"
              className="relative isolate overflow-hidden rounded-2xl border border-luxury-gold/60 bg-linear-to-br from-[#712487] to-[#26083F] p-3 text-white shadow-sm sm:p-4"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 -z-10 size-60 rounded-full border border-light-gold/15" />
              <Target
                size={160}
                strokeWidth={0.5}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-5 -z-10 text-white/5"
              />
              <div className="pointer-events-none absolute inset-2 rounded-xl border border-light-gold/20" />
              <div className="relative flex items-center gap-4">
                <div className="grid size-14 shrink-0 place-items-center rounded-full border border-light-gold/70 bg-white/10 text-light-gold">
                  <Target size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-light-gold">
                    Our purpose
                  </p>
                  <h3 className="font-serif text-2xl font-bold sm:text-3xl">
                    Our Mission
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                To bring joy, creativity and personalisation into every
                celebration by offering beautiful private spaces and
                thoughtfully arranged experiences that help people celebrate
                their most meaningful moments.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Joy", "Creativity", "Personalisation"].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-light-gold/30 bg-white/5 px-3 py-1.5 text-xs text-light-gold"
                  >
                    <CheckCircle2 size={13} />
                    {item}
                  </span>
                ))}
              </div>
            </article>
            {/* Vision card */}
            <article
              data-scroll-reveal="up"
              className="relative isolate overflow-hidden rounded-2xl border border-luxury-gold/70 bg-linear-to-br from-[#FFF8E6] via-brand-white to-[#F8EDCF] p-3 shadow-sm sm:p-4"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 -z-10 size-60 rounded-full border border-luxury-gold/20" />
              <Eye
                size={160}
                strokeWidth={0.5}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-5 -z-10 text-luxury-gold/15"
              />
              <div className="pointer-events-none absolute inset-2 rounded-xl border border-luxury-gold/30" />
              <div className="relative flex items-center gap-4">
                <div className="grid size-14 shrink-0 place-items-center rounded-full border border-luxury-gold bg-linear-to-br from-royal-purple to-deep-purple text-light-gold">
                  <Eye size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-royal-purple">
                    Our aspiration
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-primary-text sm:text-3xl">
                    Our Vision
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-secondary-text sm:text-base">
                To make personalised celebrations a memorable part of
                people&apos;s lives and create welcoming destinations where
                happiness, love and togetherness can be celebrated beautifully.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Happiness", "Togetherness", "Memories"].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-luxury-gold/50 bg-brand-white px-3 py-1.5 text-xs font-medium text-royal-purple"
                  >
                    <CheckCircle2 size={13} />
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>
      </FestivalSection>
      {/* =====================================
          07. OUR ROYAL LOCATIONS
      ===================================== */}
      <FestivalSection>
        <section className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8">
          <div
            data-scroll-reveal="fade"
            className="mb-3 flex flex-col gap-3 sm:mb-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <div className="mb-2 flex items-center gap-2">
                <MapPin
                  size={17}
                  strokeWidth={1.6}
                  className="text-luxury-gold"
                />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-royal-purple sm:text-xs">
                  Find your celebration destination
                </p>
                <span className="h-px w-8 bg-luxury-gold/70" />
              </div>
              <h2
                data-scroll-reveal="up"
                className="flex flex-wrap items-center gap-2 font-serif text-3xl font-bold text-primary-text sm:text-4xl lg:text-5xl"
              >
                <FestivalAccent />
                Our royal
                <span className="italic text-royal-purple">locations</span>
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-secondary-text sm:text-sm">
                Discover your nearest Carnival Castle destination and find the
                perfect space for your special day.
              </p>
            </div>
            {locations.length > 0 && (
              <div className="flex items-center gap-3 self-start rounded-xl border border-luxury-gold/50 bg-brand-white px-4 py-2.5 shadow-sm sm:self-end">
                <div className="grid size-10 place-items-center rounded-lg border border-luxury-gold/40 bg-light-lavender text-royal-purple">
                  <MapPin size={22} strokeWidth={1.6} />
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold leading-none tabular-nums text-royal-purple">
                    {String(locations.length).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-secondary-text">
                    Locations
                  </p>
                </div>
              </div>
            )}
          </div>
          {/* =================================
              LUXURY LOCATION TICKETS
          ================================= */}
          <div
            data-scroll-reveal="fade"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
          >
            {locations.map((location, index) => (
              <article
                data-scroll-reveal="up"
                key={location.name}
                className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-luxury-gold/70 bg-[#FFF8E6] shadow-sm transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(81,10,104,0.15)]"
              >
                {/* Ticket upper section */}
                <div className="relative isolate overflow-hidden bg-linear-to-br from-[#712487] via-[#510A68] to-[#26083F] px-4 pb-3 pt-4 text-white sm:px-5">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 opacity-10"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, #EBD58A 0.8px, transparent 0.8px)",
                      backgroundSize: "12px 12px",
                    }}
                  />
                  <div className="pointer-events-none absolute inset-2 rounded-xl border border-light-gold/25" />
                  <MapPin
                    size={125}
                    strokeWidth={0.6}
                    className="pointer-events-none absolute -bottom-6 -right-5 -z-10 text-white/10"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Crown
                        size={16}
                        strokeWidth={1.5}
                        className="text-light-gold"
                      />
                      <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-light-gold">
                        Carnival Castle
                      </span>
                    </div>
                    <span className="rounded-full border border-light-gold/40 px-2 py-1 text-[9px] font-bold tracking-wider text-light-gold">
                      CC — {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="shrink-0 rounded-full bg-linear-to-br from-[#FFF4C4] via-[#D7B64B] to-[#98702D] p-[2px]">
                      <div className="grid size-12 place-items-center rounded-full border-2 border-deep-purple bg-linear-to-br from-royal-purple to-deep-purple text-light-gold sm:size-14">
                        <MapPin size={27} strokeWidth={1.6} />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.15em] text-light-gold">
                        Celebration destination
                      </p>
                      <h3 className="font-serif text-2xl font-bold leading-tight">
                        {location.name}
                      </h3>
                      <p className="mt-1 text-xs text-white/70">Hyderabad</p>
                    </div>
                  </div>
                </div>
                {/* Perforated ticket separator */}
                <div className="relative z-10 flex items-center justify-between bg-[#FFF8E6]">
                  <span className="absolute -left-2.5 size-5 rounded-full border-r border-luxury-gold/40 bg-brand-white" />
                  <div className="mx-4 w-full border-t-2 border-dashed border-[#C9A65B]/70" />
                  <span className="absolute -right-2.5 size-5 rounded-full border-l border-luxury-gold/40 bg-brand-white" />
                </div>
                {/* Ticket lower section */}
                <div className="flex flex-1 flex-col bg-linear-to-br from-[#FFF8E6] to-brand-white px-4 pb-4 pt-4 sm:px-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Sparkles size={16} className="shrink-0 text-[#A37C36]" />
                    <p className="text-xs leading-relaxed text-secondary-text">
                      Your destination for private celebrations and
                      unforgettable moments.
                    </p>
                  </div>
                  <div className="mt-auto grid grid-cols-2 gap-2">
                    <a
                      href={location.map}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-luxury-gold/60 bg-brand-white px-2 py-2 text-xs font-bold text-royal-purple transition-colors hover:bg-light-lavender focus-visible:outline-2 focus-visible:outline-royal-purple"
                    >
                      <Navigation size={15} />
                      Directions
                    </a>
                    <Link
                      href="/booknow"
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-[#B58B32] bg-linear-to-r from-[#D7B64B] via-[#F5E4A5] to-[#D7B64B] px-2 py-2 text-xs font-bold text-deep-purple transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-royal-purple"
                    >
                      Book now
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                  {/* Decorative ticket barcode */}
                  <div className="mt-4 flex items-center justify-between">
                    <div
                      aria-hidden="true"
                      className="h-5 w-24 opacity-35"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(90deg, #765622 0px, #765622 2px, transparent 2px, transparent 4px, #765622 4px, #765622 5px, transparent 5px, transparent 8px)",
                      }}
                    />
                    <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-[#96723B]">
                      Celebrate beautifully
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-3 text-center">
            <Link
              href="/locations"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-luxury-gold/50 bg-brand-white px-5 py-3 text-sm font-bold text-royal-purple transition-colors hover:bg-light-lavender focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple"
            >
              <Clapperboard size={18} />
              Explore all theatres
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </FestivalSection>
      {/* =====================================
          08. FINAL ROYAL BOOKING INVITATION
      ===================================== */}
      <FestivalSection alternate>
        <section className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8">
          <div
            data-scroll-reveal="fade"
            className="relative isolate overflow-hidden rounded-2xl border border-luxury-gold/70 bg-linear-to-br from-[#712487] via-[#510A68] to-[#26083F] shadow-[0_12px_40px_rgba(81,10,104,0.18)] sm:rounded-3xl"
          >
            {/* Decorative texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #EBD58A 0.8px, transparent 0.8px)",
                backgroundSize: "15px 15px",
              }}
            />
            <div className="pointer-events-none absolute -right-28 -top-28 -z-10 size-80 rounded-full bg-light-gold/10 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-28 right-0 -z-10 h-[400px] w-[300px] rounded-t-full border border-light-gold/15" />
            <div className="pointer-events-none absolute -bottom-28 right-5 -z-10 h-[370px] w-[260px] rounded-t-full border border-light-gold/10" />
            <div className="pointer-events-none absolute inset-2 rounded-xl border border-light-gold/25 sm:inset-3 sm:rounded-2xl" />
            <div className="relative flex flex-col items-center gap-3 px-5 py-4 text-center sm:px-8 sm:py-9 lg:flex-row lg:gap-4 lg:text-left">
              {/* Large crown medallion */}
              <div className="relative shrink-0">
                <div className="absolute -inset-1.5 rounded-full border border-dashed border-light-gold/50" />
                <div className="rounded-full bg-linear-to-br from-[#FFF4C4] via-[#D7B64B] to-[#98702D] p-[3px] shadow-xl">
                  <div className="relative grid size-20 place-items-center rounded-full border-2 border-deep-purple bg-linear-to-br from-royal-purple to-deep-purple text-light-gold sm:size-24 lg:size-28">
                    <div className="absolute inset-1.5 rounded-full border border-light-gold/30" />
                    <Crown strokeWidth={1.4} className="size-10 sm:size-12" />
                  </div>
                </div>
                <Sparkles
                  size={19}
                  className="absolute -right-3 -top-2 text-light-gold"
                />
                <Sparkles
                  size={14}
                  className="absolute -bottom-1 -left-3 text-light-gold"
                />
              </div>
              {/* CTA content */}
              <div className="min-w-0 flex-1">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-light-gold sm:text-xs">
                  Your invitation awaits
                </p>
                <h2
                  data-scroll-reveal="up"
                  className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
                >
                  Life is beautiful.
                  <span className="block italic text-light-gold">
                    Celebrate it royally.
                  </span>
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/75 lg:mx-0">
                  Whether it&apos;s a birthday, an anniversary, a romantic
                  surprise or simply a reason to smile, make your next
                  celebration a Carnival Castle memory.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-start">
                  {[
                    "Private theatres",
                    "Personalised celebrations",
                    "Beautiful surprises",
                  ].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/85 sm:text-xs"
                    >
                      <Star
                        size={13}
                        strokeWidth={1.5}
                        className="text-light-gold"
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              {/* CTA buttons */}
              <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto">
                <Link
                  href="/booknow"
                  className="group relative isolate inline-flex min-h-13 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#B58B32] bg-linear-to-r from-[#D7B64B] via-[#F5E4A5] to-[#D7B64B] px-6 py-3 text-sm font-extrabold text-deep-purple shadow-[0_5px_25px_rgba(215,182,75,0.25)] transition-shadow hover:shadow-[0_8px_35px_rgba(215,182,75,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold"
                >
                  <span className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/50 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden" />
                  <FestivalCTAIcon />
                  Book your celebration
                  <ArrowUpRight size={18} />
                </Link>
                <Link
                  href="/enquiry"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-light-gold/40 bg-white/5 px-6 py-3 text-sm font-bold text-light-gold transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold"
                >
                  Talk to us
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
            <FestivalStripe />
          </div>
        </section>
      </FestivalSection>
    </>
  );
}
