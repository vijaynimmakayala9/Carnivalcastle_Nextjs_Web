"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  MapPin,
  Mail,
  Instagram,
  Youtube,
  Facebook,
  ChevronDown,
  ChevronRight,
  Home,
  Film,
  Ticket,
  CalendarDays,
  Sparkles,
  Info,
  Images,
  PartyPopper,
  Gift,
  Layers,
  BookOpen,
  CircleHelp,
  ShieldCheck,
  UserRound,
  Star,
  Check,
  SlidersHorizontal,
  Palette,
} from "lucide-react";
import { festivalConfig, festivalThemes } from "@/data/festivalThemes";
import { site } from "@/data/site";
import { useFestival } from "@/context/FestivalContext";
import { FestivalStripe } from "./FestivalExperience";
import { FestivalTrim } from "./FestivalArtwork";
import { FestivalIcon } from "./FestivalDecorations";
import { FaWhatsapp } from "react-icons/fa";

const mainLinks = [
  ["Home", "/", Home],
  ["About Us", "/about", Info],
  ["Gallery", "/gallery", Images],
  ["Decorated Theatres", "/locations", Film],
  ["Occasions", "/occasions", PartyPopper],
  ["Our Services", "/services", Sparkles],
  ["Addons", "/addons", Gift],
  ["Packages", "/packages", Layers],
  ["Blogs", "/blogs", BookOpen],
  ["FAQs", "/faqs", CircleHelp],
  ["Enquiry", "/enquiry", Mail],
  ["My Profile", "/profile", UserRound],
];
const moreLinks = [
  ["Reviews", "/reviews", Star],
  ["Privacy Policy", "/privacy-policy", ShieldCheck],
  ["Terms & Conditions", "/terms", ShieldCheck],
  ["Refund Policy", "/refund-policy", ShieldCheck],
];
const pick = (hrefs) =>
  hrefs.map((h) => mainLinks.find(([, href]) => href === h));
// Desktop links on either side of the castle gate.
const leftLinks = pick([
  "/",
  "/about",
  "/locations",
  "/occasions",
  "/packages",
]);
const rightLinks = pick(["/addons", "/gallery", "/services", "/profile"]);
const barHrefs = [...leftLinks, ...rightLinks].map(([, href]) => href);
const overflowMain = mainLinks.filter(([, href]) => !barHrefs.includes(href));
const bottomLinks = [
  ["Home", "/", Home],
  ["Theatres", "/locations", Film],
  ["Book Now", "/booknow", Ticket],
  ["Gallery", "/gallery", Images],
];
const bookingPaths = [
  "/booknow",
  "/bookingdetails",
  "/customer-details",
  "/basicplan",
  "/occassions",
  "/cakescomponent",
  "/addonscomponent",
  "/bookingsummary",
  "/checkout",
  "/comboform",
  "/combooccassions",
  "/comboplans",
  "/combobooking",
  "/payment-success",
  "/payment-processing",
  "/payment-fail",
];
const socialLinks = [
  ["Instagram", site.instagram, Instagram],
  ["YouTube", "https://www.youtube.com/@Carnival_Castle", Youtube],
  [
    "Facebook",
    "https://www.facebook.com/carnivalcastlehyderabad?_rdr",
    Facebook,
  ],
];

// Spotlight beam, velvet curtains and ticket stub notches.
const styles = `
.cc-beam{position:absolute;inset:0;pointer-events:none;background:linear-gradient(to bottom,rgba(255,243,191,.55),rgba(255,243,191,0));clip-path:polygon(38% 0,62% 0,100% 100%,0 100%)}
.cc-ticket{-webkit-mask:radial-gradient(circle 7px at 0 50%,#0000 97%,#000) left/51% 100% no-repeat,radial-gradient(circle 7px at 100% 50%,#0000 97%,#000) right/51% 100% no-repeat;mask:radial-gradient(circle 7px at 0 50%,#0000 97%,#000) left/51% 100% no-repeat,radial-gradient(circle 7px at 100% 50%,#0000 97%,#000) right/51% 100% no-repeat}
.cc-curtain{position:absolute;top:0;bottom:0;width:51%;z-index:30;pointer-events:none;background:repeating-linear-gradient(90deg,rgba(0,0,0,.38) 0 16px,rgba(255,255,255,.08) 16px 30px,rgba(0,0,0,.38) 30px 44px),var(--nav-mid)}
.cc-curtain-l{left:0;border-right:4px solid #D7B64B;animation:cc-open-l .95s cubic-bezier(.7,0,.2,1) .12s both}
.cc-curtain-r{right:0;border-left:4px solid #D7B64B;animation:cc-open-r .95s cubic-bezier(.7,0,.2,1) .12s both}
@keyframes cc-open-l{to{transform:translateX(-101%)}}
@keyframes cc-open-r{to{transform:translateX(101%)}}
.cc-rise{animation:cc-rise .55s ease-out both;animation-delay:calc(.55s + var(--i,0) * 45ms)}
@keyframes cc-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.cc-curtain{display:none}.cc-rise{animation:none}}
`;

function Curtains() {
  return (
    <>
      <div aria-hidden="true" className="cc-curtain cc-curtain-l" />
      <div aria-hidden="true" className="cc-curtain cc-curtain-r" />
    </>
  );
}

function TicketButton({ onClick, className = "" }) {
  return (
    <Link
      href="/booknow"
      onClick={onClick}
      className={`cc-ticket inline-flex min-h-12 shrink-0 items-center gap-2 bg-luxury-gold px-3 2xl:gap-3 2xl:px-5 font-bold text-deep-purple transition-colors hover:bg-light-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-gold ${className}`}
    >
      <Ticket size={20} />
      <span
        aria-hidden="true"
        className="h-6 border-l-2 border-dashed border-deep-purple/50"
      />
      <span className="text-sm">Book Now</span>
    </Link>
  );
}

export default function Header() {
  const path = usePathname() || "/";
  const { preview, setPreview, active, theme, festive, effects, setEffects } =
    useFestival();
  const [showHeader, setShowHeader] = useState(true);
  const [moreOpen, setMoreOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [panel, setPanel] = useState("menu");
  const moreRef = useRef(null);
  const moreButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const introRef = useRef(null);
  const visitedHome = useRef(false);

  useLayoutEffect(() => {
    if (path !== "/" || visitedHome.current) return;
    visitedHome.current = true;
    try {
      if (sessionStorage.getItem("cc-home-intro")) return;
      sessionStorage.setItem("cc-home-intro", "seen");
      if (sessionStorage.getItem("cc-festival-effects") === "off") return;
    } catch {
      // The persistent header still tracks visits when storage is blocked.
    }
    if (
      effects &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      introRef.current.hidden = false;
    }
  }, [path, effects]);

  const isActive = (href) => {
    if (href === "/") return path === "/";
    if (href === "/locations")
      return path === href || path.startsWith("/theaters/");
    if (href === "/occasions")
      return path === href || path.startsWith("/occasions/");
    if (href === "/booknow") return bookingPaths.includes(path);
    return path === href || path.startsWith(`${href}/`);
  };
  const isMoreActive = [...overflowMain, ...moreLinks].some(([, href]) =>
    isActive(href),
  );
  const bottomMoreActive = !bottomLinks.some(([, href]) => isActive(href));
  const navigationColors = {
    "--nav-dark": theme.navigation.dark,
    "--nav-mid": theme.navigation.mid,
    "--nav-accent": theme.navigation.accent,
  };

  function openPanel(nextPanel, event) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    triggerRef.current = event.currentTarget;
    setShowHeader(true);
    setMoreOpen(false);
    setPanel(nextPanel);
    dialog.showModal();
    setDrawerOpen(true);
    closeRef.current?.focus();
  }
  function closePanel() {
    if (dialogRef.current?.open) dialogRef.current.close();
  }

  useEffect(() => {
    setShowHeader(true);
    let lastY = Math.max(0, window.scrollY);
    let frame = null;
    function handleScroll() {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - lastY;
        if (currentY <= 50 || drawerOpen || moreOpen) {
          setShowHeader(true);
          lastY = currentY;
        } else if (delta > 8) {
          setShowHeader(false);
          lastY = currentY;
        } else if (delta < -8) {
          setShowHeader(true);
          lastY = currentY;
        }
      });
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [path, drawerOpen, moreOpen]);
  useEffect(() => {
    if (!moreOpen) return;
    function outside(event) {
      if (!moreRef.current?.contains(event.target)) setMoreOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [moreOpen]);
  useEffect(() => {
    if (!drawerOpen) return;
    const body = document.body;
    const wasLocked = body.classList.contains("overflow-hidden");
    body.classList.add("overflow-hidden");
    return () => {
      if (!wasLocked) body.classList.remove("overflow-hidden");
    };
  }, [drawerOpen]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    function onChange(event) {
      if (!event.matches) setMoreOpen(false);
    }
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // One desktop link: soft gold text, with a stage spotlight when it is the current page.
  const navLink = ([label, href]) => (
    <Link
      key={href}
      href={href}
      aria-current={isActive(href) ? "page" : undefined}
      onClick={() => setMoreOpen(false)}
      className={`group relative isolate overflow-hidden whitespace-nowrap rounded-lg px-3 py-3 text-[13px] font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-gold 2xl:px-4 ${isActive(href) ? "text-light-gold" : "text-white-text/85 hover:text-light-gold"}`}
    >
      {isActive(href) && <span aria-hidden="true" className="cc-beam -z-10" />}
      {label}
      <span
        aria-hidden="true"
        className={`absolute inset-x-3 bottom-1.5 h-0.5 origin-center rounded-full bg-luxury-gold transition-transform motion-reduce:transition-none ${isActive(href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
      />
    </Link>
  );

  const logoMedallion = (size, imgSize) => (
    <Link
      href="/"
      aria-label="Carnival Castle home"
      className={`relative z-10 grid shrink-0 place-items-center overflow-hidden rounded-full bg-brand-white shadow-[0_10px_28px_rgba(0,0,0,0.35)] ring-4 ring-luxury-gold ring-offset-2 ring-offset-[var(--nav-dark)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold motion-reduce:transition-none ${size}`}
    >
      <Image
        src="/images/logo.webp"
        fill
        alt="Carnival Castle"
        sizes="(max-width: 768px) 68px, 132px"
        className="object-cover scale-[1.08]"
        priority
      />
    </Link>
  );

  const contactBlock = (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${site.phone}`}
          className="flex items-center justify-center gap-2 rounded-xl border border-white-text/25 px-2 py-3 text-sm font-semibold hover:bg-white-text/10 focus-visible:outline-2 focus-visible:outline-light-gold"
        >
          <Phone size={17} /> Call us
        </a>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl border border-white-text/25 px-2 py-3 text-sm font-semibold hover:bg-white-text/10 focus-visible:outline-2 focus-visible:outline-light-gold"
        >
          <FaWhatsapp size={17} /> WhatsApp
        </a>
      </div>
      <div className="flex gap-2">
        {socialLinks.map(([label, href, Icon]) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid size-11 place-items-center rounded-full border border-white-text/25 hover:bg-white-text/10 focus-visible:outline-2 focus-visible:outline-light-gold"
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
    </div>
  );

  const darkRow =
    "relative isolate z-20 bg-royal-purple bg-linear-to-b from-[var(--nav-dark)] to-[var(--nav-mid)] text-white-text";

  return (
    <>
      <style>{styles}</style>
      {path === "/" && (
        <div
          ref={introRef}
          hidden
          aria-hidden="true"
          style={navigationColors}
          className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
          onAnimationEnd={(event) => {
            event.currentTarget.hidden = true;
          }}
        >
          <Curtains />
        </div>
      )}
      <header
        className={`sticky top-0 z-40 w-full transition-transform duration-300 ease-in-out motion-reduce:transition-none ${showHeader || drawerOpen || moreOpen ? "translate-y-0" : "-translate-y-[calc(100%+4rem)]"}`}
        data-festival-theme={active}
        style={navigationColors}
        onFocusCapture={() => setShowHeader(true)}
      >
        <div className={darkRow}>
          {festive && <FestivalTrim compact />}

          {/* Desktop utility strip */}
          <div
            data-header-row="contact"
            className="relative hidden border-b border-white-text/10 bg-black/25 xl:block"
          >
            <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-8 py-1.5 text-xs">
              <p className="flex min-w-0 items-center gap-2 font-semibold text-light-gold">
                <FestivalIcon motif={theme.motif} className="size-4 shrink-0" />
                <span className="truncate">{theme.message}</span>
              </p>
              <div className="flex shrink-0 items-center gap-5">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-luxury-gold" /> Hyderabad
                </span>
                <a
                  href={`tel:${site.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-light-gold focus-visible:outline-2 focus-visible:outline-light-gold"
                >
                  <Phone size={14} className="text-luxury-gold" /> +91 83414
                  28342
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-light-gold focus-visible:outline-2 focus-visible:outline-light-gold"
                >
                  <FaWhatsapp size={14} className="text-luxury-gold" /> WhatsApp
                </a>
                <span
                  aria-hidden="true"
                  className="h-4 border-l border-white-text/25"
                />
                {socialLinks.map(([label, href, Icon]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="hover:text-light-gold focus-visible:outline-2 focus-visible:outline-light-gold"
                  >
                    <Icon size={15} />
                  </a>
                ))}
                <span
                  aria-hidden="true"
                  className="h-4 border-l border-white-text/25"
                />
                {festivalConfig.allowPreview && (
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-controls="navigation-drawer"
                    onClick={(event) => openPanel("festival", event)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white-text/30 px-2.5 py-0.5 font-semibold hover:bg-white-text/15 focus-visible:outline-2 focus-visible:outline-light-gold"
                  >
                    <Palette size={13} /> {theme.label}
                  </button>
                )}
                <button
                  type="button"
                  aria-pressed={effects}
                  onClick={() => setEffects(!effects)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white-text/30 px-2.5 py-0.5 font-semibold hover:bg-white-text/15 focus-visible:outline-2 focus-visible:outline-light-gold"
                >
                  Effects {effects ? "ON" : "OFF"}
                </button>
              </div>
            </div>
          </div>

          {/* Desktop: links split around the castle gate */}
          <nav
            data-header-row="navigation"
            aria-label="Main navigation"
            className="relative mx-auto hidden h-[68px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 xl:grid 2xl:px-8"
          >
            <div className="flex items-center justify-end gap-0.5 pr-5 2xl:pr-12">
              {leftLinks.map(navLink)}
            </div>
            <div className="relative -mb-12 self-end">
              {logoMedallion("size-28", 112)}
            </div>
            <div className="relative flex items-center justify-start gap-0.5 pl-5 2xl:pl-12 [&>a:not(.cc-ticket)]:px-2 2xl:[&>a:not(.cc-ticket)]:px-3">
              {rightLinks.map(navLink)}
              <div
                ref={moreRef}
                className="static"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget))
                    setMoreOpen(false);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && moreOpen) {
                    event.preventDefault();
                    setMoreOpen(false);
                    moreButtonRef.current?.focus();
                  }
                }}
              >
                <button
                  ref={moreButtonRef}
                  type="button"
                  aria-expanded={moreOpen}
                  aria-controls="desktop-more-navigation"
                  onClick={() => setMoreOpen((value) => !value)}
                  className={`flex items-center gap-1 rounded-lg px-2 py-3 2xl:px-3 text-[13px] font-semibold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-gold ${isMoreActive || moreOpen ? "text-light-gold" : "text-white-text/85 hover:text-light-gold"}`}
                >
                  Explore
                  <ChevronDown
                    size={15}
                    className={`transition-transform motion-reduce:transition-none ${moreOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  id="desktop-more-navigation"
                  hidden={!moreOpen}
                  className="absolute right-0 top-[calc(100%+1.25rem)] z-50 w-[min(480px,100%)]"
                >
                  <div className="grid max-h-[calc(100dvh-10rem)] grid-cols-2 gap-x-3 overflow-y-auto overscroll-contain rounded-3xl border border-luxury-gold/40 bg-[var(--nav-dark)] p-3 text-white-text shadow-2xl">
                    <div>
                      <p className="px-3 pb-1 pt-2 text-xs font-bold text-light-gold">
                        Know us
                      </p>
                      {overflowMain.map(([label, href, Icon]) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setMoreOpen(false)}
                          aria-current={isActive(href) ? "page" : undefined}
                          className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-light-gold ${isActive(href) ? "bg-white-text/15 text-light-gold" : "hover:bg-white-text/10"}`}
                        >
                          <Icon
                            size={17}
                            className="shrink-0 text-luxury-gold"
                          />
                          {label}
                        </Link>
                      ))}
                    </div>
                    <div>
                      <p className="px-3 pb-1 pt-2 text-xs font-bold text-light-gold">
                        Reviews and policies
                      </p>
                      {moreLinks.map(([label, href, Icon]) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setMoreOpen(false)}
                          aria-current={isActive(href) ? "page" : undefined}
                          className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-light-gold ${isActive(href) ? "bg-white-text/15 text-light-gold" : "hover:bg-white-text/10"}`}
                        >
                          <Icon
                            size={17}
                            className="shrink-0 text-luxury-gold"
                          />
                          {label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <TicketButton
                onClick={() => setMoreOpen(false)}
                className="ml-auto"
              />
            </div>
          </nav>

          {/* Mobile: menu left, castle gate centre, themes and booking right */}
          <div className="relative grid min-h-14 grid-cols-[1fr_auto_1fr] items-center px-3 pt-[env(safe-area-inset-top)] sm:px-5 xl:hidden">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-haspopup="dialog"
                aria-controls="navigation-drawer"
                aria-expanded={drawerOpen && panel === "menu"}
                onClick={(event) => openPanel("menu", event)}
                className="grid size-11 place-items-center justify-self-start rounded-full border border-white-text/30 hover:bg-white-text/15 focus-visible:outline-2 focus-visible:outline-light-gold"
              >
                <Menu size={22} />
              </button>
              <Link
                href="/profile"
                aria-current={isActive("/profile") ? "page" : undefined}
                className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-white-text/30 hover:bg-white-text/15 focus-visible:outline-2 focus-visible:outline-light-gold aria-current:border-luxury-gold aria-current:text-light-gold sm:px-4"
              >
                <UserRound size={20} />
                <span className="sr-only text-sm font-semibold sm:not-sr-only">
                  My Profile
                </span>
              </Link>
            </div>
            <div className="relative -mb-9 self-end">
              {logoMedallion("size-[68px]", 68)}
            </div>
            <div className="flex items-center gap-2 justify-self-end">
              {festivalConfig.allowPreview && (
                <button
                  type="button"
                  aria-label={`Festival themes, current theme ${theme.label}`}
                  aria-haspopup="dialog"
                  aria-controls="navigation-drawer"
                  onClick={(event) => openPanel("festival", event)}
                  className="grid size-11 place-items-center rounded-full border border-white-text/30 hover:bg-white-text/15 focus-visible:outline-2 focus-visible:outline-light-gold"
                >
                  <FestivalIcon motif={theme.motif} className="size-5" />
                </button>
              )}
              <Link
                href="/booknow"
                aria-label="Book now"
                className="cc-ticket flex h-10 items-center gap-1.5 bg-luxury-gold px-3.5 text-xs font-bold text-deep-purple focus-visible:outline-2 focus-visible:outline-light-gold"
              >
                <Ticket size={16} />{" "}
                <span className="hidden min-[400px]:inline">Book</span>
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-2 h-[3px] bg-linear-to-r from-luxury-gold via-light-gold to-luxury-gold xl:mt-1"
          />
        </div>
        <FestivalStripe />
      </header>

      {/* Mobile bottom bar: gold line on its upper edge, spotlight on the current tab */}
      <nav
        aria-label="Mobile bottom navigation"
        style={navigationColors}
        className="fixed inset-x-0 bottom-0 z-40 bg-royal-purple bg-linear-to-t from-[var(--nav-dark)] to-[var(--nav-mid)] pb-[env(safe-area-inset-bottom)] text-white-text shadow-[0_-10px_30px_rgba(0,0,0,0.3)] xl:hidden"
      >
        <div
          aria-hidden="true"
          className="h-[3px] bg-linear-to-r from-luxury-gold via-light-gold to-luxury-gold"
        />
        <div className="mx-auto grid h-[66px] max-w-xl grid-cols-5 items-center">
          {bottomLinks.map(([label, href, Icon]) => {
            const book = href === "/booknow";
            return (
              <Link
                key={href}
                href={href}
                aria-label={label}
                aria-current={isActive(href) ? "page" : undefined}
                className={`relative isolate flex h-full min-w-0 flex-col items-center justify-center gap-0.5 text-[10px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-gold ${book ? "" : "overflow-hidden"} ${isActive(href) ? "text-light-gold" : "text-white-text/75"}`}
              >
                {isActive(href) && !book && (
                  <span aria-hidden="true" className="cc-beam -z-10" />
                )}
                {book ? (
                  <span className="-mt-9 grid size-14 place-items-center rounded-full bg-luxury-gold text-deep-purple shadow-lg ring-4 ring-[var(--nav-dark)]">
                    <Ticket size={25} />
                  </span>
                ) : (
                  <Icon size={21} strokeWidth={isActive(href) ? 2.4 : 1.8} />
                )}
                <span className="whitespace-nowrap">{label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            aria-haspopup="dialog"
            aria-controls="navigation-drawer"
            aria-expanded={drawerOpen && panel === "menu"}
            onClick={(event) => openPanel("menu", event)}
            className={`relative isolate flex h-full min-w-0 flex-col items-center justify-center gap-0.5 overflow-hidden text-[10px] font-semibold focus-visible:outline-2 focus-visible:outline-light-gold ${bottomMoreActive ? "text-light-gold" : "text-white-text/75"}`}
          >
            {bottomMoreActive && (
              <span aria-hidden="true" className="cc-beam -z-10" />
            )}
            <Menu size={22} />
            Menu
          </button>
        </div>
      </nav>

      {/* Full-screen dialog: velvet curtains part, then the menu rises onto the stage. */}
      <dialog
        style={navigationColors}
        ref={dialogRef}
        id="navigation-drawer"
        aria-labelledby="navigation-drawer-title"
        onClose={() => {
          setDrawerOpen(false);
          const trigger = triggerRef.current;
          if (trigger?.isConnected && trigger.getClientRects().length)
            trigger.focus();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-[var(--nav-dark)] p-0 text-white-text motion-safe:transition-opacity motion-safe:duration-200 motion-safe:starting:opacity-0 backdrop:bg-black/60"
      >
        <Curtains />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(255,243,191,0.22),transparent_70%)]"
        />
        <div className="relative h-full overflow-y-auto overscroll-contain">
          {festive && <FestivalTrim compact />}
          <div className="relative mx-auto flex min-h-full max-w-5xl flex-col px-5 pb-10 pt-[max(16px,env(safe-area-inset-top))] sm:px-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-14 place-items-center rounded-full bg-brand-white ring-4 ring-luxury-gold">
                  <Image
                    src="/images/logo.webp"
                    width={48}
                    height={48}
                    alt=""
                    className="size-10 object-contain"
                  />
                </span>
                <p
                  id="navigation-drawer-title"
                  className="font-serif text-xl font-bold leading-tight sm:text-2xl"
                >
                  {panel === "menu" ? "Carnival Castle" : "Festival themes"}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close panel"
                onClick={closePanel}
                className="grid size-12 shrink-0 place-items-center rounded-full border border-white-text/30 hover:bg-white-text/15 focus-visible:outline-2 focus-visible:outline-light-gold"
              >
                <X size={24} />
              </button>
            </div>

            {panel === "menu" ? (
              <>
                <p
                  className="cc-rise mt-8 flex items-start gap-3 font-serif text-2xl leading-snug text-light-gold sm:text-3xl"
                  style={{ "--i": 0 }}
                >
                  <FestivalIcon
                    motif={theme.motif}
                    className="mt-1 size-7 shrink-0"
                  />
                  {theme.message}
                </p>
                <div className="cc-rise mt-6" style={{ "--i": 1 }}>
                  <TicketButton
                    onClick={closePanel}
                    className="w-full justify-center sm:w-auto"
                  />
                </div>
                <nav aria-label="Sidebar navigation" className="mt-8">
                  <div className="grid gap-x-12 md:grid-cols-2">
                    {mainLinks.map(([label, href, Icon], i) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={closePanel}
                        aria-current={isActive(href) ? "page" : undefined}
                        style={{ "--i": i + 2 }}
                        className={`cc-rise group flex min-h-14 items-center gap-4 border-b border-white-text/15 py-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-gold ${isActive(href) ? "text-light-gold" : "hover:text-light-gold"}`}
                      >
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white-text/10 text-luxury-gold group-hover:bg-luxury-gold group-hover:text-deep-purple">
                          <Icon size={19} />
                        </span>
                        <span className="font-serif text-xl">{label}</span>
                        <ChevronRight
                          size={18}
                          className="ml-auto shrink-0 opacity-50 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                        />
                      </Link>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {moreLinks.map(([label, href, Icon], i) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={closePanel}
                        aria-current={isActive(href) ? "page" : undefined}
                        style={{ "--i": i + 13 }}
                        className={`cc-rise inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-light-gold ${isActive(href) ? "border-luxury-gold bg-white-text/15 text-light-gold" : "border-white-text/25 hover:bg-white-text/10"}`}
                      >
                        <Icon size={14} className="text-luxury-gold" />
                        {label}
                      </Link>
                    ))}
                  </div>
                </nav>
                <div className="mt-8 grid gap-6 rounded-3xl border border-white-text/15 bg-black/20 p-5 md:grid-cols-2">
                  <div>
                    <p className="flex items-center gap-2 font-bold text-light-gold">
                      <Sparkles size={18} />
                      {theme.label}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {festivalConfig.allowPreview && (
                        <button
                          type="button"
                          onClick={() => {
                            setPanel("festival");
                            closeRef.current?.focus();
                          }}
                          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-luxury-gold px-4 text-sm font-semibold text-light-gold hover:bg-luxury-gold hover:text-deep-purple focus-visible:outline-2 focus-visible:outline-light-gold"
                        >
                          <Palette size={16} /> Choose a theme
                        </button>
                      )}
                      <button
                        type="button"
                        aria-pressed={effects}
                        onClick={() => setEffects(!effects)}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white-text/30 px-4 text-sm font-semibold hover:bg-white-text/10 focus-visible:outline-2 focus-visible:outline-light-gold"
                      >
                        Effects {effects ? "ON" : "OFF"}
                      </button>
                    </div>
                  </div>
                  {contactBlock}
                </div>
              </>
            ) : (
              <div className="mt-8">
                <p
                  className="cc-rise font-serif text-2xl text-light-gold sm:text-3xl"
                  style={{ "--i": 0 }}
                >
                  Choose a celebration atmosphere for the entire website.
                </p>
                <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-white-text/20 bg-white-text/10 p-3">
                  <div className="flex items-center gap-3">
                    <SlidersHorizontal
                      size={22}
                      className="shrink-0 text-luxury-gold"
                    />
                    <div>
                      <p className="text-sm font-bold">Animated effects</p>
                      <p className="text-xs text-white-text/70">
                        Particles and festive motion
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Festival effects"
                    aria-pressed={effects}
                    onClick={() => setEffects(!effects)}
                    className={`relative h-8 w-14 shrink-0 rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-gold ${effects ? "border-luxury-gold bg-luxury-gold" : "border-white-text/40 bg-black/30"}`}
                  >
                    <span
                      className={`absolute left-1 top-1 size-[22px] rounded-full shadow-sm transition-transform motion-reduce:transition-none ${effects ? "translate-x-6 bg-deep-purple" : "translate-x-0 bg-white-text"}`}
                    />
                    <span className="sr-only">{effects ? "On" : "Off"}</span>
                  </button>
                </div>
                {festivalConfig.allowPreview && (
                  <>
                    <button
                      type="button"
                      aria-pressed={preview === "auto"}
                      onClick={() => setPreview("auto")}
                      className={`mt-4 flex w-full items-center gap-3 rounded-2xl border p-3 text-left focus-visible:outline-2 focus-visible:outline-light-gold ${preview === "auto" ? "border-luxury-gold bg-white-text/15" : "border-white-text/20 bg-white-text/5"}`}
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-luxury-gold text-deep-purple">
                        <CalendarDays size={22} />
                      </span>
                      <span className="flex-1">
                        <span className="block font-bold">Automatic</span>
                        <span className="block text-xs text-white-text/70">
                          Follow the configured festival calendar
                        </span>
                      </span>
                      {preview === "auto" && (
                        <Check size={20} className="text-luxury-gold" />
                      )}
                    </button>
                    <div className="mb-3 mt-6 flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-light-gold">
                        Choose your atmosphere
                      </p>
                      <span
                        aria-live="polite"
                        className="text-xs text-white-text/70"
                      >
                        Active: {theme.label}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                      {Object.entries(festivalThemes).map(([key, item]) => (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={preview === key}
                          onClick={() => setPreview(key)}
                          className={`overflow-hidden rounded-2xl border text-left transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-gold ${preview === key ? "border-luxury-gold ring-2 ring-luxury-gold" : "border-white-text/20"}`}
                        >
                          <span
                            style={{
                              background: `linear-gradient(135deg, ${item.navigation.dark}, ${item.navigation.mid})`,
                            }}
                            className="relative flex h-24 items-center justify-center overflow-hidden"
                          >
                            <FestivalIcon
                              motif={item.motif}
                              className="relative size-14 text-white-text"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute bottom-2 left-2 flex gap-1"
                            >
                              {item.previewAccents.map((accent) => (
                                <span
                                  key={accent}
                                  className={`size-2.5 rounded-full ring-1 ring-white-text/50 ${accent}`}
                                />
                              ))}
                            </span>
                            {preview === key && (
                              <span className="absolute right-2 top-2 grid size-6 place-items-center rounded-full bg-luxury-gold text-deep-purple">
                                <Check size={15} />
                              </span>
                            )}
                          </span>
                          <span className="block bg-black/30 p-3">
                            <span className="block text-sm font-bold leading-snug">
                              {item.label}
                            </span>
                            <span className="mt-1 block min-h-8 text-[11px] leading-4 text-white-text/70">
                              {item.previewDescription}
                            </span>
                            {key === active && (
                              <span className="mt-2 inline-block rounded-full bg-luxury-gold px-2 py-0.5 text-[10px] font-bold text-deep-purple">
                                Active
                              </span>
                            )}
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
                <button
                  type="button"
                  onClick={closePanel}
                  className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-luxury-gold px-4 font-bold text-deep-purple hover:bg-light-gold focus-visible:outline-2 focus-visible:outline-light-gold sm:w-auto sm:px-10"
                >
                  <Check size={20} />
                  Done
                </button>
              </div>
            )}
            <div className="pb-[env(safe-area-inset-bottom)]" />
          </div>
        </div>
      </dialog>
    </>
  );
}
