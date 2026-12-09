"use client";
import { useFestival } from "@/context/FestivalContext";
import { effectFor } from "@/data/festivalEffects";
import { FestivalTrim } from "./FestivalArtwork";
import { FestivalIcon } from "./FestivalDecorations";
// All positions are fixed Tailwind utilities; decorations never capture pointer events.
const placements = {
  rings: ["-left-8 top-2 size-32", "-right-8 bottom-2 size-32"],
  diagonal: [
    "left-[5%] top-8 size-20 -rotate-12",
    "right-[12%] top-4 size-28 rotate-12",
    "right-[4%] bottom-4 size-20 -rotate-12",
  ],
  scatter: [
    "left-[2%] top-[15%] size-28",
    "right-[5%] top-[8%] size-32",
    "left-[12%] bottom-[4%] size-16",
    "right-[20%] bottom-[10%] size-20",
  ],
  garland: [
    "left-[3%] top-0 size-24",
    "left-[22%] top-0 size-16",
    "right-[22%] top-0 size-16",
    "right-[3%] top-0 size-24",
  ],
  crescent: [
    "right-[5%] top-[6%] size-36",
    "left-[3%] bottom-[6%] size-20",
    "right-[32%] top-2 size-12",
  ],
  lotus: [
    "left-0 bottom-2 size-32",
    "right-0 bottom-2 size-32",
    "right-[12%] top-2 size-16",
  ],
  lamps: [
    "left-[2%] bottom-2 size-24",
    "left-[22%] bottom-2 size-16",
    "right-[22%] bottom-2 size-16",
    "right-[2%] bottom-2 size-24",
  ],
  snowfall: [
    "left-[4%] top-4 size-16",
    "right-[7%] top-6 size-24",
    "left-[14%] bottom-4 size-12",
    "right-[22%] bottom-6 size-16",
    "right-[40%] top-2 size-12",
  ],
  fireworks: [
    "left-[2%] top-2 size-28",
    "right-[3%] top-2 size-32",
    "left-[20%] bottom-3 size-16",
    "right-[25%] bottom-6 size-20",
  ],
};
export function FestivalScene({ dark = false, reactive = false }) {
  const { festive, theme, design } = useFestival();
  if (!festive) return null;
  return (
    <div
      aria-hidden="true"
      className={
        "pointer-events-none absolute inset-0 overflow-hidden " +
        (dark ? "text-light-gold" : "text-royal-purple")
      }
    >
      {placements[design.pattern].map((pos, i) => (
        <div
          key={i}
          {...(reactive
            ? { "data-depth": i % 2 === 0 ? "-0.65" : "0.85" }
            : {})}
          className={
            "absolute " + pos + " " + (dark ? "opacity-30" : "opacity-[0.075]")
          }
        >
          <FestivalIcon motif={theme.motif} className="size-full" />
        </div>
      ))}
    </div>
  );
}
export function FestivalStripe() {
  const { festive, design } = useFestival();
  return festive ? (
    <div aria-hidden="true" className={"h-1 " + design.stripe} />
  ) : null;
}
export function FestivalBadge({ className = "" }) {
  const { festive, theme } = useFestival();
  return festive ? (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full border border-gold-border/70 bg-deep-purple px-3 py-1 text-xs font-semibold text-light-gold " +
        className
      }
    >
      <FestivalIcon motif={theme.motif} className="size-4 shrink-0" />
      {theme.label} theme
    </span>
  ) : null;
}
export function FestivalAccent({ className = "" }) {
  const { festive, theme } = useFestival();
  return festive ? (
    <FestivalIcon
      motif={theme.motif}
      className={"size-6 shrink-0 text-royal-purple " + className}
    />
  ) : null;
}
export function FestivalCTAIcon() {
  const { festive, theme } = useFestival();
  return festive ? (
    <FestivalIcon motif={theme.motif} className="size-5 shrink-0" />
  ) : null;
}
export function FestivalHeroGreeting() {
  const { festive, theme, design } = useFestival();
  return festive ? (
    <div className="mb-3">
      <FestivalBadge />
      <p className="mt-3 text-sm font-semibold text-light-gold sm:text-base">
        {design.headline}
      </p>
      <span className="sr-only">{theme.message}</span>
    </div>
  ) : null;
}
export function FestivalSection({ alternate, children }) {
  const { active, festive, design } = useFestival();
  return (
    <section
      className={
        "relative isolate overflow-hidden py-4 sm:py-5 lg:py-6 " +
        (festive
          ? alternate
            ? design.surface
            : effectFor(active)?.surface || design.surface
          : alternate
            ? "bg-light-lavender"
            : "bg-light-surface")
      }
    >
      <FestivalScene />
      {festive && <FestivalTrim />}
      <div className="relative">{children}</div>
    </section>
  );
}
export function FestivalPage({ children }) {
  const { active, festive, design } = useFestival();
  return (
    <main
      id="main"
      data-festival-theme={active}
      className={
        "relative isolate min-h-[40svh] " +
        (festive
          ? effectFor(active)?.surface || design.surface
          : "bg-light-surface")
      }
    >
      <FestivalScene />
      <div className="relative">{children}</div>
    </main>
  );
}
export function FestivalFooterGreeting() {
  const { festive, theme, design } = useFestival();
  return festive ? (
    <div className="relative isolate overflow-hidden border-b border-luxury-gold/30 bg-royal-purple px-5 py-4 text-center">
      <FestivalScene dark />
      <FestivalTrim />
      <div className="relative mx-auto max-w-3xl">
        <FestivalIcon
          motif={theme.motif}
          className="mx-auto mb-3 size-12 text-light-gold"
        />
        <p className="font-serif text-2xl font-bold text-light-gold sm:text-3xl">
          {theme.message}
        </p>
        <p className="mt-2 text-sm text-white-text">{design.line}</p>
      </div>
    </div>
  ) : null;
}
export function FestivalBookingAccent() {
  const { festive, theme } = useFestival();
  return festive ? (
    <div className="mb-3 flex items-center gap-3 rounded-xl border border-gold-border bg-brand-white px-4 py-3">
      <FestivalIcon
        motif={theme.motif}
        className="size-9 shrink-0 text-royal-purple"
      />
      <div>
        <p className="font-semibold text-primary-text">{theme.message}</p>
        <p className="text-xs text-secondary-text">
          Festive design only — booking options and estimated prices are
          unchanged.
        </p>
      </div>
    </div>
  ) : null;
}
