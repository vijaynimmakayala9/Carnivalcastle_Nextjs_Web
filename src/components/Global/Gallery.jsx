"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Camera,
  Images,
  Crown,
  Sparkles,
} from "lucide-react";
import {
  FestivalStripe,
} from "@/components/Global/FestivalExperience";

/* =========================================
   RESPONSIVE PHOTO MOSAIC
========================================= */

const MOSAIC_SIZE = 7;
const mosaicLayouts = {
  1: ["col-span-2 md:col-span-12 md:row-span-2"],
  2: [
    "col-span-2 md:col-span-6 md:row-span-2",
    "col-span-2 md:col-span-6 md:row-span-2",
  ],
  3: [
    "col-span-2 md:col-span-7 md:row-span-2",
    "col-span-1 md:col-span-5",
    "col-span-1 md:col-span-5",
  ],
  4: [
    "col-span-2 md:col-span-6 md:row-span-2",
    "col-span-2 md:col-span-6",
    "col-span-1 md:col-span-3",
    "col-span-1 md:col-span-3",
  ],
  5: [
    "col-span-2 md:col-span-6 md:row-span-2",
    "col-span-1 md:col-span-3",
    "col-span-1 md:col-span-3",
    "col-span-1 md:col-span-3",
    "col-span-1 md:col-span-3",
  ],
  6: [
    "col-span-2 md:col-span-5",
    "col-span-1 md:col-span-2",
    "col-span-1 md:col-span-5",
    "col-span-1 md:col-span-3",
    "col-span-1 md:col-span-3",
    "col-span-2 md:col-span-6",
  ],
  7: [
    "col-span-2 md:col-span-6 md:row-span-2",
    "col-span-1 md:col-span-6",
    "col-span-1 md:col-span-3",
    "col-span-1 md:col-span-3",
    "col-span-1 md:col-span-3",
    "col-span-1 md:col-span-3",
    "col-span-1 md:col-span-6",
  ],
};

/* =========================================
   BALANCED LAYOUT FOR INCOMPLETE GROUPS
========================================= */

function getPhotoLayout(position, total) {
  return mosaicLayouts[total]?.[position] || "col-span-1 md:col-span-4";
}

/* =========================================
   IMAGE NUMBER FORMATTING
========================================= */

function formatNumber(number) {
  return String(number).padStart(2, "0");
}

/* =========================================
   ROYAL MEMORIES GALLERY
========================================= */

export default function Gallery({ images = [], previewLimit }) {
  const [index, setIndex] = useState(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const thumbnailTrackRef = useRef(null);
  const thumbnailRefs = useRef([]);
  const touchStartRef = useRef(null);
  const visibleImages =
    typeof previewLimit === "number" ? images.slice(0, previewLimit) : images;
  const photoGroups = [];
  for (let i = 0; i < visibleImages.length; i += MOSAIC_SIZE) {
    photoGroups.push(visibleImages.slice(i, i + MOSAIC_SIZE));
  }

  /* =========================================
     OPEN NATIVE MODAL
  ========================================= */

  useEffect(() => {
    const dialog = dialogRef.current;
    if (index !== null && dialog && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    }
  }, [index]);

  /* =========================================
     LOCK BACKGROUND SCROLL
  ========================================= */

  const isOpen = index !== null;
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  /* =========================================
     KEEP ACTIVE THUMBNAIL VISIBLE
  ========================================= */

  useEffect(() => {
    if (index === null) return;
    const track = thumbnailTrackRef.current;
    const thumbnail = thumbnailRefs.current[index];
    if (!track || !thumbnail) return;
    const trackRect = track.getBoundingClientRect();
    const thumbnailRect = thumbnail.getBoundingClientRect();
    const target =
      track.scrollLeft +
      thumbnailRect.left -
      trackRect.left -
      track.clientWidth / 2 +
      thumbnail.clientWidth / 2;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollTo({
      left: target,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [index]);

  /* =========================================
     LIGHTBOX ACTIONS
  ========================================= */

  function openGallery(event, photoIndex) {
    openerRef.current = event.currentTarget;
    setIndex(photoIndex);
  }
  function closeGallery() {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    } else {
      setIndex(null);
    }
  }
  function handleDialogClose() {
    setIndex(null);
    touchStartRef.current = null;
    openerRef.current?.focus({ preventScroll: true });
  }
  function step(direction) {
    if (!images.length) return;
    setIndex((currentIndex) => {
      if (currentIndex === null) return null;
      return (currentIndex + direction + images.length) % images.length;
    });
  }

  /* =========================================
     KEYBOARD NAVIGATION
  ========================================= */

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      setIndex(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      setIndex(images.length - 1);
    }
  }

  /* =========================================
     MOBILE SWIPE NAVIGATION
  ========================================= */

  function handleTouchStart(event) {
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }
  function handleTouchEnd(event) {
    if (!touchStartRef.current) return;
    const touch = event.changedTouches[0];
    const distanceX = touch.clientX - touchStartRef.current.x;
    const distanceY = touch.clientY - touchStartRef.current.y;
    if (Math.abs(distanceX) > 45 && Math.abs(distanceX) > Math.abs(distanceY)) {
      step(distanceX > 0 ? -1 : 1);
    }
    touchStartRef.current = null;
  }
  if (!images.length) {
    return (
      <div className="rounded-2xl border border-luxury-gold/40 bg-brand-white p-4 text-center">
        <Camera
          size={32}
          strokeWidth={1.5}
          className="mx-auto mb-3 text-royal-purple"
        />
        <p className="font-serif text-xl font-bold text-primary-text">
          Beautiful memories coming soon
        </p>
      </div>
    );
  }
  return (
    <>
      {/* =====================================
          ROYAL PHOTO COLLECTION
      ===================================== */}
      <div className="royal-mosaic-grid space-y-2.5 sm:space-y-3 lg:space-y-4">
        {photoGroups.map((group, groupIndex) => (
          <div
            key={`photo-group-${groupIndex}`}
            className={`grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-12 lg:gap-4 ${
              group.length === 6
                ? "auto-rows-[min(55vw,22rem)] md:grid-rows-[min(25vw,20rem)_min(31vw,25rem)]"
                : "auto-rows-[clamp(8rem,36vw,13rem)] md:auto-rows-[clamp(11rem,18vw,17rem)]"
            }`}
          >
            {group.map((image, position) => {
              const photoIndex = groupIndex * MOSAIC_SIZE + position;
              const layout = getPhotoLayout(position, group.length);
              const mobileWidth = layout.startsWith("col-span-2") ? 96 : 48;
              const desktopWidth = layout.includes("md:col-span-12")
                ? 100
                : /md:col-span-[23]$/.test(layout) ? 25 : 60;
              return (
                <button
                  data-scroll-reveal="fade"
                  data-lazy-paint
                  key={`${image}-${photoIndex}`}
                  type="button"
                  onClick={(event) => openGallery(event, photoIndex)}
                  aria-label={`Open celebration photo ${photoIndex + 1} of ${images.length}`}
                  className={`group relative isolate h-full w-full overflow-hidden rounded-xl bg-light-lavender focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple sm:rounded-2xl ${layout}`}
                >
                  <Image
                    src={image}
                    fill
                    alt=""
                    sizes={`(max-width: 767px) ${mobileWidth}vw, min(${desktopWidth}vw, ${desktopWidth * 12.8}px)`}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-opacity pointer-fine:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Maximize size={17} />
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {/* =====================================
          PREMIUM CINEMATIC LIGHTBOX
      ===================================== */}
      <dialog
        ref={dialogRef}
        aria-label="Celebration photo viewer"
        onClose={handleDialogClose}
        onCancel={(event) => {
          event.preventDefault();
          closeGallery();
        }}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeGallery();
          }
        }}
        className="fixed inset-0 m-auto max-h-[94dvh] w-[96vw] max-w-6xl overflow-y-auto rounded-2xl border border-luxury-gold/80 bg-[#26083F] p-0 text-white shadow-[0_20px_100px_rgba(0,0,0,0.5)] backdrop:bg-black/85 backdrop:backdrop-blur-md sm:w-[92vw] sm:rounded-3xl"
        data-no-motion
      >
        {/* =====================================
            LIGHTBOX HEADER
        ===================================== */}
        <div className="relative isolate flex items-center justify-between gap-3 overflow-hidden border-b border-light-gold/20 bg-linear-to-r from-[#510A68] to-[#26083F] px-3 py-3 sm:px-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 -z-10 size-48 rounded-full bg-luxury-gold/10 blur-3xl"
          />
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="grid size-10 shrink-0 place-items-center rounded-full border border-light-gold/60 bg-white/5 text-light-gold sm:size-12">
              <Crown size={23} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-light-gold sm:text-[10px]">
                Carnival Castle
              </p>
              <h3 className="font-serif text-lg font-bold text-white sm:text-2xl">
                Royal memories
              </h3>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            {/* Current image counter */}
            <div
              aria-live="polite"
              aria-atomic="true"
              className="rounded-full border border-light-gold/30 bg-white/5 px-3 py-1.5 text-xs font-semibold tabular-nums text-light-gold sm:text-sm"
            >
              {formatNumber(index === null ? 0 : index + 1)}
              <span className="mx-1 text-white/40">/</span>
              {formatNumber(images.length)}
            </div>
            {/* Close button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeGallery}
              aria-label="Close gallery"
              className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-luxury-gold hover:text-deep-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-gold"
            >
              <X size={22} />
            </button>
          </div>
        </div>
        {/* =====================================
            MAIN CINEMATIC PHOTO VIEWER
        ===================================== */}
        {index !== null && (
          <div className="relative p-2 sm:p-4">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => {
                touchStartRef.current = null;
              }}
              className="relative isolate h-[clamp(10rem,54dvh,38rem)] touch-pan-y overflow-hidden rounded-xl border border-light-gold/40 bg-[#12051F] sm:rounded-2xl"
            >
              {/* Ambient blurred photo background */}
              <Image
                src={images[index]}
                fill
                alt=""
                aria-hidden="true"
                sizes="30vw"
                className="pointer-events-none scale-110 object-cover opacity-20 blur-3xl"
              />
              {/* Main full-size photograph */}
              <Image
                key={`active-photo-${index}`}
                src={images[index]}
                fill
                alt={`Celebration photo ${index + 1}`}
                sizes="(max-width: 767px) 94vw, 1100px"
                loading="eager"
                className="object-contain p-2 sm:p-4"
              />
              {/* Interior decorative frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-lg border border-light-gold/15"
              />
              {/* =================================
                  PREVIOUS PHOTO
              ================================= */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute left-2 top-1/2 z-30 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-light-gold/70 bg-deep-purple/75 text-light-gold shadow-lg backdrop-blur-md transition-colors hover:bg-luxury-gold hover:text-deep-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-gold sm:left-4 sm:size-12"
                >
                  <ChevronLeft size={25} strokeWidth={1.8} />
                </button>
              )}
              {/* =================================
                  NEXT PHOTO
              ================================= */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute right-2 top-1/2 z-30 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-light-gold/70 bg-deep-purple/75 text-light-gold shadow-lg backdrop-blur-md transition-colors hover:bg-luxury-gold hover:text-deep-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-gold sm:right-4 sm:size-12"
                >
                  <ChevronRight size={25} strokeWidth={1.8} />
                </button>
              )}
              {/* Photograph watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.2em] text-light-gold backdrop-blur-md sm:text-[10px]"
              >
                Carnival Castle · Memories
              </div>
            </div>
          </div>
        )}
        {/* =====================================
            CINEMATIC THUMBNAIL FILMSTRIP
        ===================================== */}
        <div className="px-3 pb-3 sm:px-5 sm:pb-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Images
                size={16}
                aria-hidden="true"
                className="text-light-gold"
              />
              <p className="text-[11px] font-semibold text-white/80 sm:text-xs">
                Memory collection
              </p>
            </div>
            <p className="text-[10px] text-white/50">
              <span className="sm:hidden">Swipe to explore</span>
              <span className="hidden sm:inline">
                Use arrow keys to explore
              </span>
            </p>
          </div>
          {/* Decorative film perforations */}
          <div
            aria-hidden="true"
            className="mb-1.5 h-1.5 rounded-sm opacity-40"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #D7B64B 0px, #D7B64B 8px, transparent 8px, transparent 17px)",
            }}
          />
          {/* Scrollable thumbnail collection */}
          <div
            ref={thumbnailTrackRef}
            aria-label="Photo thumbnails"
            className="flex gap-2 overflow-x-auto overscroll-x-contain py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((image, photoIndex) => {
              const active = photoIndex === index;
              return (
                <button
                  key={`thumbnail-${image}-${photoIndex}`}
                  ref={(element) => {
                    thumbnailRefs.current[photoIndex] = element;
                  }}
                  type="button"
                  onClick={() => setIndex(photoIndex)}
                  aria-label={`View photo ${photoIndex + 1}`}
                  aria-current={active ? "true" : undefined}
                  className={`
                    group relative shrink-0
                    overflow-hidden rounded-lg

                    border-2 p-[2px]

                    transition-[border-color,opacity,box-shadow]
                    duration-300

                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-light-gold

                    ${active ? "border-luxury-gold bg-luxury-gold opacity-100 shadow-[0_0_15px_rgba(215,182,75,0.35)]" : "border-white/15 bg-white/5 opacity-60 hover:opacity-100"}
                  `}
                >
                  <div className="relative h-12 w-16 overflow-hidden rounded-md bg-deep-purple sm:h-16 sm:w-24">
                    <Image
                      src={image}
                      fill
                      alt={`Gallery thumbnail ${photoIndex + 1}`}
                      sizes="96px"
                      className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-110"
                    />
                    {active && (
                      <div className="absolute bottom-1 right-1 rounded-full bg-luxury-gold p-1 text-deep-purple">
                        <Sparkles size={11} strokeWidth={2} />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
          {/* Bottom film perforations */}
          <div
            aria-hidden="true"
            className="mt-1.5 h-1.5 rounded-sm opacity-40"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #D7B64B 0px, #D7B64B 8px, transparent 8px, transparent 17px)",
            }}
          />
        </div>
        <FestivalStripe />
      </dialog>
    </>
  );
}
