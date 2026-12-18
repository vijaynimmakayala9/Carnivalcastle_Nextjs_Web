"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  FestivalAccent,
  FestivalSection,
} from "@/components/Global/FestivalExperience";

export default function VideoTestimonials({
  items = [],
  title = "Celebration stories in motion",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const mainVideoRef = useRef(null);
  const activeItem = items[activeIndex];

  useEffect(() => {
    const video = mainVideoRef.current;
    if (!video) return;
    video.muted = muted;
    video.play().catch(() => {});
  }, [activeIndex, muted, activeItem?.src]);

  function selectVideo(index) {
    setActiveIndex(index);
  }

  function moveVideo(direction) {
    setActiveIndex((current) => (current + direction + items.length) % items.length);
  }

  if (!activeItem) return null;

  const remaining = items
    .map((item, index) => ({ item, index }))
    .filter(({ index }) => index !== activeIndex);

  return (
    <FestivalSection alternate>
      <section
        aria-labelledby="video-testimonials-heading"
        className="relative isolate mx-auto w-full max-w-7xl px-3 py-4 sm:px-5 sm:py-7 lg:px-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-8 hidden size-24 rounded-full border border-luxury-gold/20 sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-14 top-14 hidden size-12 rotate-45 border border-royal-purple/10 sm:block"
        />
        <header
          data-scroll-reveal="up"
          className="relative z-10 mb-5 text-center sm:mb-6"
        >
          <p className="mb-2 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-royal-purple sm:text-xs">
            <span aria-hidden="true" className="h-px w-8 bg-luxury-gold" />
            Carnival Castle · Video stories
            <span aria-hidden="true" className="h-px w-8 bg-luxury-gold" />
          </p>
          <h2
            id="video-testimonials-heading"
            className="flex flex-wrap items-center justify-center gap-2 font-serif text-2xl font-bold leading-tight text-primary-text sm:text-3xl lg:text-4xl"
          >
            <FestivalAccent />
            {title}
            <FestivalAccent />
          </h2>
        </header>

        <div className="relative z-10 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6">
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-gold-border/60 bg-gradient-to-br from-white via-light-lavender to-[#fff9e9] px-4 py-5 shadow-[0_8px_24px_rgba(38,8,63,0.06)] sm:px-6 sm:py-7 lg:min-h-[560px] lg:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 -top-14 size-44 rounded-full border border-luxury-gold/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-12 size-52 rounded-full border border-royal-purple/10"
          />
          <div
            data-scroll-reveal="fade"
          className="relative z-10 flex w-full max-w-5xl items-center justify-center"
          >
            <article className="group relative w-[min(72vw,290px)] overflow-hidden rounded-[1.65rem] border border-luxury-gold/70 bg-black shadow-[0_22px_55px_rgba(38,8,63,0.24)] ring-4 ring-white sm:w-[min(58vw,330px)]">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[1.6rem]">
              <video
                ref={mainVideoRef}
                key={activeItem.src}
                src={activeItem.src}
                muted={muted}
                autoPlay
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 size-full object-cover"
                aria-label={activeItem.title}
              />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-deep-purple/35 via-transparent to-deep-purple/95" />

                <div className="absolute left-3 top-3 flex max-w-[calc(100%-5rem)] items-center gap-2 sm:left-4 sm:top-4">
                  <span className="size-2 shrink-0 animate-pulse rounded-full bg-light-gold shadow-[0_0_10px_#ebd58a]" />
                  <span className="truncate rounded-full border border-light-gold/40 bg-deep-purple/75 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-light-gold backdrop-blur sm:text-[10px]">
                    {activeItem.tag}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setMuted((value) => !value)}
                  className="absolute right-3 top-3 grid size-9 place-items-center rounded-full border border-white/35 bg-deep-purple/70 text-white backdrop-blur transition-colors hover:bg-royal-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-gold sm:right-4 sm:top-4 sm:size-10"
                  aria-label={muted ? "Unmute video" : "Mute video"}
                >
                  {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>

                <div className="absolute inset-x-0 bottom-0 px-4 pb-4 sm:px-5 sm:pb-5">
                  <h3 className="font-serif text-lg font-bold leading-tight text-white sm:text-xl">
                    {activeItem.title}
                  </h3>
                  <div className="mt-2.5 flex items-center gap-2.5 border-t border-light-gold/25 pt-2.5 sm:mt-3 sm:gap-3 sm:pt-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-light-gold/60 bg-royal-purple font-serif text-xs font-bold text-light-gold sm:size-10 sm:text-sm">
                      {activeItem.customer?.split(" ").map((word) => word[0]).slice(0, 2).join("") || "CC"}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-white sm:text-sm">
                        {activeItem.customer || "Carnival Castle guest"}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] text-light-lavender/75 sm:text-xs">
                        {activeItem.occasion || activeItem.tag} ·{" "}
                        {activeItem.location || "Hyderabad"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <button
              type="button"
              onClick={() => moveVideo(1)}
              className="absolute right-0 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-gold-border/60 bg-brand-white text-royal-purple shadow-md transition-colors hover:bg-royal-purple hover:text-white lg:grid"
              aria-label="Next video story"
            >
              <ChevronRight size={21} />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => moveVideo(-1)}
              className="grid size-10 place-items-center rounded-full border border-default-border bg-brand-white text-royal-purple shadow-sm hover:border-gold-border"
              aria-label="Previous video story"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-xs font-semibold tracking-wide text-secondary-text">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => moveVideo(1)}
              className="grid size-10 place-items-center rounded-full border border-default-border bg-brand-white text-royal-purple shadow-sm hover:border-gold-border"
              aria-label="Next video story"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <aside className="relative overflow-hidden rounded-3xl border border-default-border bg-gradient-to-br from-[#fffdf8] via-white to-light-lavender px-4 pb-5 pt-4 shadow-[0_8px_24px_rgba(38,8,63,0.06)] sm:px-6 lg:px-5 lg:pb-6 lg:pt-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full border border-luxury-gold/20"
          />
          <div className="mb-4 flex items-center justify-between lg:mb-5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-royal-purple">
              Up next
            </h3>
            <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-secondary-text">
              {remaining.length} stories
            </span>
          </div>

          <nav
            aria-label="Choose a video story"
            className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:thin] [scrollbar-color:#d7b64b55_transparent] lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {remaining.map(({ item, index }) => (
              <button
                key={`${item.src}-${index}`}
                type="button"
                onClick={() => selectVideo(index)}
                className="group flex w-[240px] shrink-0 items-center gap-3 rounded-xl border border-default-border/70 bg-gradient-to-r from-light-lavender/75 via-white to-[#fffaf0] p-2 text-left shadow-[0_3px_10px_rgba(38,8,63,0.035)] transition-all hover:border-gold-border hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple lg:w-full lg:gap-4 lg:p-3"
              >
                <span className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-gold-border/60 bg-gradient-to-br from-[#efe3f5] via-light-lavender to-[#fff1d2] text-royal-purple sm:size-[72px]">
                  <span className="font-serif text-lg font-bold">
                    {item.customer?.split(" ").map((word) => word[0]).slice(0, 2).join("") || "CC"}
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-sm font-bold text-primary-text group-hover:text-royal-purple">
                    {item.customer || item.title}
                  </span>
                  <span className="mt-1 block truncate text-[11px] leading-4 text-secondary-text">
                    {item.occasion || item.tag} · {item.location || "Hyderabad"}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-royal-purple/75">
                    {item.tag}
                    <ArrowUpRight size={12} />
                  </span>
                </span>
              </button>
            ))}
          </nav>

          <div className="mt-5 hidden border-t border-default-border pt-5 lg:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-secondary-text">
              Navigate stories
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-secondary-text">
                {String(activeIndex + 1).padStart(2, "0")}{" "}
                <span className="text-secondary-text/50">/</span>{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => moveVideo(-1)}
                  className="grid size-10 place-items-center rounded-full border border-default-border bg-brand-white text-royal-purple transition-colors hover:border-gold-border hover:bg-light-lavender"
                  aria-label="Previous video story"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => moveVideo(1)}
                  className="grid size-10 place-items-center rounded-full border border-default-border bg-brand-white text-royal-purple transition-colors hover:border-gold-border hover:bg-light-lavender"
                  aria-label="Next video story"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </aside>
        </div>
      </section>
    </FestivalSection>
  );
}
