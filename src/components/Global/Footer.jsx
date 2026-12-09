import Link from "next/link";
import Image from "next/image";
import {
  Crown,
  Sparkles,
  ArrowUpRight,
  ChevronRight,
  Phone,
  Instagram,
  MessageCircle,
  MapPin,
  Mail,
  Heart,
  Clapperboard,
  PartyPopper,
  Gift,
  CalendarDays,
  ShieldCheck,
  FileText,
  RotateCcw,
} from "lucide-react";
import {
  FestivalFooterGreeting,
  FestivalStripe,
  FestivalCTAIcon,
} from "./FestivalExperience";
import { site, occasions } from "@/data/site";

/* =========================================
   FOOTER NAVIGATION
========================================= */

const exploreLinks = [
  { name: "About us", href: "/about" },
  { name: "Private theatres", href: "/locations" },
  { name: "Our services", href: "/services" },
  { name: "Celebration packages", href: "/packages" },
  { name: "Cakes & add-ons", href: "/addons" },
  { name: "Celebration gallery", href: "/gallery" },
  { name: "Customer reviews", href: "/reviews" },
  { name: "Blogs", href: "/blogs" },
];
const supportLinks = [
  { name: "Frequently asked questions", href: "/faqs" },
  { name: "My profile", href: "/profile" },
  { name: "Send an enquiry", href: "/enquiry" },
  { name: "Book a celebration", href: "/booknow" },
];
const legalLinks = [
  { name: "Terms & conditions", href: "/terms", icon: FileText },
  { name: "Privacy policy", href: "/privacy-policy", icon: ShieldCheck },
  { name: "Refund policy", href: "/refund-policy", icon: RotateCcw },
];
const celebrationFeatures = [
  { icon: Clapperboard, label: "Private theatres" },
  { icon: PartyPopper, label: "Personalised celebrations" },
  { icon: Gift, label: "Beautiful surprises" },
];

/* =========================================
   COMMON FOOTER STYLES
========================================= */

const footerLinkClass = `
  group inline-flex min-h-8 items-center gap-2
  text-[13px] leading-relaxed text-white/75

  transition-colors duration-300

  hover:text-light-gold

  focus-visible:rounded-sm
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-light-gold
`;
const socialLinkClass = `
  group relative grid size-10 shrink-0
  place-items-center rounded-full

  border border-light-gold/40
  bg-white/5 text-light-gold

  transition-[background-color,color,border-color,box-shadow]
  duration-300

  hover:border-luxury-gold
  hover:bg-luxury-gold
  hover:text-deep-purple
  hover:shadow-[0_0_20px_rgba(215,182,75,0.25)]

  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-light-gold

  sm:size-11
`;

/* =========================================
   ROYAL CASTLE FOOTER
========================================= */

export default function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = [
    {
      name: "Instagram",
      href: site.instagram,
      icon: Instagram,
      external: true,
    },
    {
      name: "WhatsApp",
      href: site.whatsapp,
      icon: MessageCircle,
      external: true,
    },
    {
      name: "Call Carnival Castle",
      href: `tel:${site.phone}`,
      icon: Phone,
      external: false,
    },
  ];
  return (
    <footer className="relative isolate overflow-hidden bg-[#26083F] text-light-lavender">
      {/* =====================================
          FESTIVAL TOP STRIPE
      ===================================== */}
      <FestivalStripe />
      {/* =====================================
          FOOTER BACKGROUND DECORATIONS
      ===================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Premium gradient background */}
        <div className="absolute inset-0 bg-linear-to-br from-[#3D0D52] via-[#26083F] to-[#190529]" />
        {/* Subtle golden dotted texture */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #EBD58A 0.8px, transparent 0.8px)",
            backgroundSize: "18px 18px",
          }}
        />
        {/* Left purple ambient glow */}
        <div className="absolute -left-40 top-0 size-[420px] rounded-full bg-[#712487]/20 blur-[120px]" />
        {/* Right golden ambient glow */}
        <div className="absolute -right-40 bottom-0 size-[420px] rounded-full bg-luxury-gold/5 blur-[120px]" />
        {/* Decorative right royal arches */}
        <div className="absolute -bottom-20 right-0 h-[420px] w-[300px] rounded-t-full border border-light-gold/10" />
        <div className="absolute -bottom-20 right-5 h-[390px] w-[260px] rounded-t-full border border-light-gold/10" />
        <div className="absolute -bottom-20 right-10 h-[360px] w-[220px] rounded-t-full border border-light-gold/5" />
      </div>
      {/* =====================================
          FESTIVAL GREETING
      ===================================== */}
      <FestivalFooterGreeting />
      <div className="relative mx-auto w-full max-w-7xl px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8">
        {/* =====================================
            01. ROYAL CELEBRATION INVITATION
        ===================================== */}
        <div className="relative isolate overflow-hidden rounded-2xl border border-luxury-gold/60 bg-linear-to-br from-[#712487] via-[#510A68] to-[#310A46] shadow-[0_10px_40px_rgba(0,0,0,0.15)] sm:rounded-3xl">
          {/* Decorative background pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle, #EBD58A 0.7px, transparent 0.7px)",
              backgroundSize: "15px 15px",
            }}
          />
          {/* Inner golden invitation border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-xl border border-light-gold/20 sm:inset-3 sm:rounded-2xl"
          />
          {/* Decorative golden corner ornaments */}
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
                size-5 border-light-gold/80
                ${position}
              `}
            />
          ))}
          {/* Royal arch pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-4 -z-10 h-80 w-56 rounded-t-full border border-light-gold/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-8 -z-10 h-72 w-48 rounded-t-full border border-light-gold/10"
          />
          <div className="relative flex flex-col items-center gap-4 px-5 py-3 text-center sm:px-7 sm:py-4 lg:flex-row lg:gap-4 lg:text-left">
            {/* =================================
                ROYAL CROWN MEDALLION
            ================================= */}
            <div className="relative shrink-0">
              {/* Dashed outer ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full border border-dashed border-light-gold/50"
              />
              {/* Metallic gold outer frame */}
              <div className="rounded-full bg-linear-to-br from-[#FFF4C4] via-[#D7B64B] to-[#98702D] p-[3px] shadow-[0_6px_25px_rgba(0,0,0,0.2)]">
                <div className="relative grid size-16 place-items-center rounded-full border-2 border-deep-purple bg-linear-to-br from-royal-purple to-deep-purple text-light-gold sm:size-20">
                  <div
                    aria-hidden="true"
                    className="absolute inset-1 rounded-full border border-light-gold/30"
                  />
                  <Crown
                    strokeWidth={1.4}
                    aria-hidden="true"
                    className="size-8 sm:size-10"
                  />
                </div>
              </div>
              <Sparkles
                size={16}
                aria-hidden="true"
                className="absolute -right-2 -top-2 text-light-gold"
              />
              <Sparkles
                size={12}
                aria-hidden="true"
                className="absolute -bottom-1 -left-2 text-light-gold"
              />
            </div>
            {/* Invitation content */}
            <div className="min-w-0 flex-1">
              <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.22em] text-light-gold sm:text-[11px]">
                Your royal invitation
              </p>
              <h2 className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                Every moment deserves
                <span className="italic text-light-gold"> magic.</span>
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                Your next beautiful celebration starts here. Make it a Carnival
                Castle memory.
              </p>
              {/* Celebration highlights */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-start">
                {celebrationFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <span
                      key={feature.label}
                      className="inline-flex items-center gap-1.5 text-[10px] font-medium text-white/85 sm:text-xs"
                    >
                      <Icon
                        size={14}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="text-light-gold"
                      />
                      {feature.label}
                    </span>
                  );
                })}
              </div>
            </div>
            {/* =================================
                METALLIC GOLD BOOKING BUTTON
            ================================= */}
            <Link
              href="/booknow"
              className="group relative isolate inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#B58B32] bg-linear-to-r from-[#D7B64B] via-[#F5E4A5] to-[#D7B64B] px-5 py-3 text-sm font-extrabold text-deep-purple shadow-[0_5px_20px_rgba(215,182,75,0.2)] transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(215,182,75,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold sm:w-auto sm:px-6"
            >
              {/* Moving metallic shine */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/50 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden"
              />
              <FestivalCTAIcon />
              Book your celebration
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
        {/* =====================================
            02. MAIN FOOTER CONTENT
        ===================================== */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 py-4 sm:gap-x-7 sm:py-9 lg:grid-cols-[1.35fr_1fr_1fr_1.15fr] lg:gap-x-8">
          {/* =================================
              BRAND IDENTITY
          ================================= */}
          <div className="col-span-2 min-w-0 lg:col-span-1">
            <div className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
              {/* Logo with royal decorative arch */}
              <Link
                href="/"
                aria-label="Carnival Castle home"
                className="group relative inline-flex items-center justify-center rounded-t-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-4 -top-2 bottom-0 rounded-t-full border border-light-gold/20 border-b-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-2 top-0 bottom-0 rounded-t-full border border-light-gold/10 border-b-0"
                />
                <div className="relative flex h-32 w-28 items-center justify-center sm:h-36 sm:w-32">
                  <Image
                    src="/images/logo.webp"
                    alt="Carnival Castle"
                    width={144}
                    height={144}
                    className="h-full w-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>
                <Sparkles
                  size={16}
                  aria-hidden="true"
                  className="absolute -right-5 top-5 text-light-gold/60"
                />
                <Sparkles
                  size={12}
                  aria-hidden="true"
                  className="absolute -left-5 bottom-5 text-light-gold/60"
                />
              </Link>
              {/* Brand tagline */}
              <p className="mt-3 font-serif text-2xl font-bold leading-snug text-white sm:text-[26px]">
                Celebrate in your
                <span className="block italic text-light-gold">
                  own castle.
                </span>
              </p>
              {/* Golden diamond separator */}
              <div aria-hidden="true" className="my-3 flex items-center gap-2">
                <span className="h-px w-8 bg-light-gold/50" />
                <span className="size-1.5 rotate-45 border border-light-gold" />
                <span className="h-px w-8 bg-light-gold/50" />
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-white/70">
                Private theatre experiences and personalised celebrations in
                Hyderabad. Bringing happiness, love and beautiful memories
                together under one royal roof.
              </p>
              {/* =================================
                  SOCIAL MEDIA MEDALLIONS
              ================================= */}
              <div className="mt-4">
                <p className="mb-2.5 text-[9px] font-bold uppercase tracking-[0.2em] text-light-gold">
                  Stay connected with us
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                  {socialLinks
                    .filter((social) => social.href)
                    .map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          target={social.external ? "_blank" : undefined}
                          rel={
                            social.external ? "noopener noreferrer" : undefined
                          }
                          aria-label={social.name}
                          className={socialLinkClass}
                        >
                          <Icon
                            size={19}
                            strokeWidth={1.7}
                            aria-hidden="true"
                            className="transition-transform duration-300 motion-safe:group-hover:scale-110"
                          />
                        </a>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
          {/* =================================
              EXPLORE NAVIGATION
          ================================= */}
          <nav aria-labelledby="footer-explore-heading">
            <div className="mb-3">
              <div className="mb-1.5 flex items-center gap-2">
                <Clapperboard
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="shrink-0 text-light-gold"
                />
                <h2
                  id="footer-explore-heading"
                  className="font-serif text-xl font-bold text-light-gold"
                >
                  Explore
                </h2>
              </div>
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="h-px w-8 bg-light-gold/60" />
                <span className="size-1 rotate-45 bg-light-gold" />
              </div>
            </div>
            <ul className="space-y-0.5">
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClass}>
                    <ChevronRight
                      size={13}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="shrink-0 text-light-gold/70 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
                    />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* =================================
              OCCASION NAVIGATION
          ================================= */}
          <nav aria-labelledby="footer-occasions-heading">
            <div className="mb-3">
              <div className="mb-1.5 flex items-center gap-2">
                <PartyPopper
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="shrink-0 text-light-gold"
                />
                <h2
                  id="footer-occasions-heading"
                  className="font-serif text-xl font-bold text-light-gold"
                >
                  Occasions
                </h2>
              </div>
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="h-px w-8 bg-light-gold/60" />
                <span className="size-1 rotate-45 bg-light-gold" />
              </div>
            </div>
            {/* Dynamic occasion routes */}
            <ul className="space-y-0.5">
              {occasions.map((occasion) => (
                <li key={occasion.slug}>
                  <Link
                    href={`/occasions/${occasion.slug}`}
                    className={footerLinkClass}
                  >
                    <ChevronRight
                      size={13}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="shrink-0 text-light-gold/70 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
                    />
                    {occasion.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/occasions"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-light-gold hover:underline focus-visible:outline-2 focus-visible:outline-light-gold"
                >
                  View all occasions
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </li>
            </ul>
            {/* =================================
                CUSTOMER SUPPORT LINKS
            ================================= */}
            <nav aria-labelledby="footer-support-heading" className="mt-3">
              <h2
                id="footer-support-heading"
                className="mb-2 font-serif text-lg font-bold text-light-gold"
              >
                Support
              </h2>
              <ul className="space-y-0.5">
                {supportLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={footerLinkClass}>
                      <ChevronRight
                        size={13}
                        aria-hidden="true"
                        className="shrink-0 text-light-gold/70"
                      />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </nav>
          {/* =================================
              PREMIUM CONTACT SECTION
          ================================= */}
          <div className="col-span-2 min-w-0 lg:col-span-1">
            <div className="mb-3">
              <div className="mb-1.5 flex items-center gap-2">
                <MessageCircle
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="text-light-gold"
                />
                <h2 className="font-serif text-xl font-bold text-light-gold">
                  Get in touch
                </h2>
              </div>
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="h-px w-8 bg-light-gold/60" />
                <span className="size-1 rotate-45 bg-light-gold" />
              </div>
            </div>
            {/* Contact ticket */}
            <div className="relative overflow-hidden rounded-2xl border border-light-gold/25 bg-white/[0.035] p-3 sm:p-4">
              {/* Decorative inner corner */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-2 size-5 rounded-tr-md border-r border-t border-light-gold/50"
              />
              <p className="mb-3 text-xs leading-relaxed text-white/70">
                Planning something special? We would love to hear from you.
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {/* Phone */}
                <a
                  href={`tel:${site.phone}`}
                  className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-2.5 transition-colors hover:border-light-gold/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-light-gold"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-light-gold/25 bg-light-gold/10 text-light-gold">
                    <Phone size={17} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9px] uppercase tracking-wider text-white/55">
                      Call us
                    </span>
                    <span className="mt-0.5 block text-xs font-bold text-white group-hover:text-light-gold sm:text-sm">
                      +91 83414 28342
                    </span>
                  </span>
                </a>
                {/* WhatsApp */}
                {site.whatsapp && (
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-2.5 transition-colors hover:border-[#75D6A3]/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-light-gold"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#75D6A3]/25 bg-[#75D6A3]/10 text-[#A4E8C3]">
                      <MessageCircle
                        size={18}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[9px] uppercase tracking-wider text-white/55">
                        Message us
                      </span>
                      <span className="mt-0.5 block text-xs font-bold text-white sm:text-sm">
                        WhatsApp
                      </span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="ml-auto shrink-0 text-light-gold/60"
                    />
                  </a>
                )}
                {/* Instagram */}
                {site.instagram && (
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-2.5 transition-colors hover:border-[#F1B4D5]/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-light-gold"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#F1B4D5]/25 bg-[#F1B4D5]/10 text-[#F1B4D5]">
                      <Instagram
                        size={18}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[9px] uppercase tracking-wider text-white/55">
                        Follow our memories
                      </span>
                      <span className="mt-0.5 block text-xs font-bold text-white sm:text-sm">
                        Instagram
                      </span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="ml-auto shrink-0 text-light-gold/60"
                    />
                  </a>
                )}
                {/* Location */}
                <Link
                  href="/locations"
                  className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-2.5 transition-colors hover:border-light-gold/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-light-gold"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-light-gold/25 bg-light-gold/10 text-light-gold">
                    <MapPin size={18} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9px] uppercase tracking-wider text-white/55">
                      Visit our castles
                    </span>
                    <span className="mt-0.5 block text-xs font-bold text-white sm:text-sm">
                      Hyderabad, India
                    </span>
                  </span>
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="ml-auto shrink-0 text-light-gold/60"
                  />
                </Link>
              </div>
              {/* Decorative ticket separator */}
              <div aria-hidden="true" className="relative my-3">
                <div className="border-t border-dashed border-light-gold/30" />
                <span className="absolute -left-4 top-1/2 size-3 -translate-y-1/2 rounded-full bg-[#26083F]" />
                <span className="absolute -right-4 top-1/2 size-3 -translate-y-1/2 rounded-full bg-[#26083F]" />
              </div>
              {/* Enquiry button */}
              <Link
                href="/enquiry"
                className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-light-gold/50 bg-light-gold/10 px-3 py-2.5 text-xs font-bold text-light-gold transition-colors duration-300 hover:bg-luxury-gold hover:text-deep-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-gold"
              >
                <Mail size={16} strokeWidth={1.7} aria-hidden="true" />
                Send an enquiry
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
        {/* =====================================
            03. ROYAL SIGNATURE DIVIDER
        ===================================== */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-3"
        >
          <span className="h-px flex-1 bg-linear-to-r from-transparent via-light-gold/20 to-light-gold/50" />
          <span className="size-1.5 rotate-45 bg-light-gold/60" />
          <Crown size={24} strokeWidth={1.4} className="text-light-gold" />
          <span className="size-1.5 rotate-45 bg-light-gold/60" />
          <span className="h-px flex-1 bg-linear-to-l from-transparent via-light-gold/20 to-light-gold/50" />
        </div>
        {/* =====================================
            04. CASTLE ARCHITECTURAL SILHOUETTE
        ===================================== */}
        <div className="relative mt-4 overflow-hidden">
          <p className="mb-2 text-center font-serif text-lg italic text-light-gold sm:text-xl">
            Your moments. Our magic.
          </p>
          <p className="text-center text-[9px] font-bold uppercase tracking-[0.3em] text-white/45">
            The Carnival Castle experience
          </p>
          {/* Decorative castle outline */}
          <svg
            viewBox="0 0 1200 105"
            fill="none"
            preserveAspectRatio="xMidYMax meet"
            aria-hidden="true"
            className="pointer-events-none mx-auto mt-4 h-12 w-full text-light-gold/25 sm:h-16 lg:h-20"
          >
            <path
              d="
                M0 104 H1200

                M0 104 V70 H30 V58 H60 V70
                H90 V58 H120 V70 H150 V104

                M150 104 V40
                H170 V25 H190 V40
                H210 V25 H230 V40
                H250 V104

                M250 104 V70
                H280 V58 H310 V70
                H340 V58 H370 V70
                H400 V104

                M400 104 V36
                H430 V20 H460 V36
                H490 V20 H520 V36
                V104

                M520 104 V55
                H550 V35
                H570 V18
                H590 V5
                H610 V5
                V18 H630
                V35 H650
                V55 H680
                V104

                M680 104 V36
                H710 V20 H740 V36
                H770 V20 H800 V36
                V104

                M800 104 V70
                H830 V58 H860 V70
                H890 V58 H920 V70
                H950 V104

                M950 104 V40
                H970 V25 H990 V40
                H1010 V25 H1030 V40
                H1050 V104

                M1050 104 V70
                H1080 V58 H1110 V70
                H1140 V58 H1170 V70
                H1200 V104
              "
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
              fill="#D7B64B"
              fillOpacity="0.025"
            />
            {/* Centre castle entrance */}
            <path
              d="M575 104 V78 A25 25 0 0 1 625 78 V104"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M583 104 V78 A17 17 0 0 1 617 78 V104"
              stroke="currentColor"
              strokeWidth="1"
            />
            {/* Tower windows */}
            {[200, 450, 750, 1000].map((x) => (
              <g key={x}>
                <path
                  d={`M${x - 7} 83 V66 A7 7 0 0 1 ${x + 7} 66 V83 Z`}
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d={`M${x} 61 V83`}
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            ))}
          </svg>
        </div>
      </div>
      {/* =====================================
          05. COPYRIGHT AND LEGAL FOOTER
      ===================================== */}
      <div className="relative border-t border-light-gold/20 bg-[#190529]/90">
        {/* Extra bottom spacing for mobile app navigation */}
        <div className="mx-auto w-full max-w-7xl px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-4 sm:px-6 lg:px-8 xl:pb-4">
          <div className="flex flex-col items-center justify-between gap-3 text-center lg:flex-row lg:text-left">
            {/* Copyright */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 lg:justify-start">
              <Crown
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-light-gold"
              />
              <p className="text-[11px] leading-relaxed text-white/65 sm:text-xs">
                © {year} Carnival Castle. All rights reserved.
              </p>
            </div>
            {/* Legal navigation */}
            <nav aria-label="Legal information">
              <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                {legalLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-7 items-center gap-1.5 text-[10px] text-white/65 transition-colors duration-300 hover:text-light-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-gold sm:text-[11px]"
                      >
                        <Icon
                          size={12}
                          strokeWidth={1.6}
                          aria-hidden="true"
                          className="text-light-gold/70"
                        />
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            {/* Brand signature */}
            <div className="flex items-center justify-center gap-1.5">
              <span className="text-[10px] text-white/55">
                Crafted for celebrations with
              </span>
              <Heart
                size={14}
                fill="currentColor"
                strokeWidth={1.4}
                aria-label="love"
                className="text-light-gold"
              />
            </div>
          </div>
        </div>
      </div>
      {/* =====================================
          METALLIC GOLD BOTTOM BORDER
      ===================================== */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-linear-to-r from-[#98702D] via-[#F5E4A5] to-[#98702D]"
      />
    </footer>
  );
}
