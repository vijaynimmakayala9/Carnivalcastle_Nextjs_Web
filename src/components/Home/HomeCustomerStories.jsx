"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import {
  Star,
  Sparkles,
  Quote,
  UserRound,
  MessageSquare,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
  FestivalStripe,
} from "@/components/Global/FestivalExperience";
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Carnival+Castle+Hyderabad";
const avatarColors = ["#793A9B", "#A83B65", "#386B90", "#36796E", "#997036"];
const arrowClass =
  "grid size-10 shrink-0 place-items-center rounded-full border border-luxury-gold/60 bg-brand-white text-royal-purple shadow-sm transition-colors hover:bg-luxury-gold hover:text-deep-purple focus-visible:outline-2 focus-visible:outline-royal-purple";

// Google review star ratings, including fractional ratings.
function RatingStars({ rating = 0, size = 17 }) {
  const value = Math.max(0, Math.min(5, Number(rating) || 0));
  return (
    <div
      role="img"
      aria-label={`${value} out of 5 stars`}
      className="flex shrink-0 items-center gap-0.5"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className="relative inline-flex">
          <Star size={size} className="fill-gray-200 text-gray-200" />
          <span
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{
              width: `${Math.min(1, Math.max(0, value - index)) * 100}%`,
            }}
          >
            <Star
              size={size}
              className="shrink-0 fill-[#E5A000] text-[#E5A000]"
            />
          </span>
        </span>
      ))}
    </div>
  );
}

// Individual Google review card.
function ReviewCard({ review, index, preview }) {
  const [expanded, setExpanded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const author = review?.authorAttribution;
  const name = author?.displayName || "Customer name";
  const text = review?.text?.text || "";
  const longReview = text.length > 180;
  const profileUrl = author?.uri;
  const reviewUrl = review?.googleMapsUri;
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
  const avatar = (
    <span
      style={{ backgroundColor: avatarColors[index % avatarColors.length] }}
      className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-luxury-gold/50 text-sm font-bold text-white"
    >
      {author?.photoUri && !imageError ? (
        <img
          src={author.photoUri}
          alt=""
          width={48}
          height={48}
          loading="lazy"
          onError={() => setImageError(true)}
          className="size-full object-cover"
        />
      ) : preview ? (
        <UserRound size={23} />
      ) : (
        initials
      )}
    </span>
  );
  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-luxury-gold/50 bg-brand-white shadow-sm transition-shadow duration-300 hover:shadow-[0_8px_25px_rgba(81,10,104,0.12)]">
      {/* Metallic golden top border */}
      <div className="h-[3px] bg-linear-to-r from-[#997036] via-[#F5E4A5] to-[#D7B64B]" />
      <div className="relative flex flex-1 flex-col p-4 sm:p-3">
        <Quote
          size={90}
          strokeWidth={0.6}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 -right-3 rotate-12 text-royal-purple/5"
        />
        {/* Customer profile */}
        <div className="relative flex items-center gap-3">
          {profileUrl && !preview ? (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${name}'s Google profile`}
            >
              {avatar}
            </a>
          ) : (
            avatar
          )}
          <div className="min-w-0 flex-1">
            {profileUrl && !preview ? (
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block truncate text-sm font-bold text-primary-text hover:underline sm:text-base"
              >
                {name}
              </a>
            ) : (
              <h3 className="truncate text-sm font-bold text-primary-text sm:text-base">
                {name}
              </h3>
            )}
            <p className="mt-1 text-[11px] text-secondary-text">
              {review?.relativePublishTimeDescription || "Review date"}
            </p>
          </div>
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-default-border bg-white text-royal-purple">
            <MessageSquare size={18} strokeWidth={1.6} />
          </span>
        </div>
        {/* Rating */}
        <div className="mt-4 flex items-center gap-2">
          {preview ? (
            <span className="text-xs text-secondary-text">
              Star rating preview
            </span>
          ) : (
            <>
              <RatingStars rating={review?.rating} />
              <span className="text-xs font-bold text-primary-text">
                {review?.rating}/5
              </span>
            </>
          )}
        </div>
        <div className="my-3 h-px bg-linear-to-r from-luxury-gold/60 via-luxury-gold/20 to-transparent" />
        {/* Review content */}
        <div className="relative flex-1">
          <Quote
            size={23}
            strokeWidth={1.5}
            aria-hidden="true"
            className="mb-2 text-luxury-gold"
          />
          {preview ? (
            <div className="space-y-3 py-2">
              {[100, 94, 82, 65].map((width) => (
                <span
                  key={width}
                  style={{ width: `${width}%` }}
                  className="block h-2 rounded-full bg-royal-purple/10"
                />
              ))}
              <p className="pt-2 text-xs text-secondary-text">
                Review content will appear here.
              </p>
            </div>
          ) : (
            <>
              <p className="whitespace-pre-line text-sm leading-relaxed text-secondary-text">
                {longReview && !expanded
                  ? `${text.slice(0, 180)}…`
                  : text || "Rating submitted without a written review."}
              </p>
              {longReview && (
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpanded((value) => !value)}
                  className="mt-2 text-xs font-bold text-royal-purple hover:underline"
                >
                  {expanded ? "Read less" : "Read more"}
                </button>
              )}
            </>
          )}
        </div>
        {/* Review source */}
        <div className="relative mt-4 border-t border-default-border pt-3">
          <div className="flex items-center justify-between gap-2">
            <span
              translate="no"
              className="whitespace-nowrap text-xs font-normal text-[#5e5e5e]"
            >
              {preview ? "Layout preview" : "Google Maps"}
            </span>
            {reviewUrl && !preview && (
              <a
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-royal-purple hover:underline"
              >
                View review
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
      <FestivalStripe />
    </article>
  );
}
export default function HomeCustomerStories({
  place = null,
  writeReviewUrl,
  showPreview = true,
}) {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reviews = place?.reviews || [];
  const preview = !place && showPreview;
  const items = preview ? [null, null, null] : reviews;
  const rating = place?.rating;
  const count = place?.userRatingCount;
  const googleUrl = place?.googleMapsUri || GOOGLE_MAPS_URL;
  const writeUrl = writeReviewUrl || place?.googleMapsLinks?.writeAReviewUri;
  function goToSlide(index) {
    const track = carouselRef.current;
    if (!track || !items.length) return;
    const next = Math.max(0, Math.min(items.length - 1, index));
    const card = track.children[next];
    if (!card) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollTo({
      left: card.offsetLeft - track.children[0].offsetLeft,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }
  function handleScroll() {
    const track = carouselRef.current;
    if (!track || !track.children.length) return;
    const first = track.children[0].offsetLeft;
    let nearest = 0;
    let minDistance = Infinity;
    Array.from(track.children).forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - first - track.scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = index;
      }
    });
    setActiveIndex(nearest);
  }
  return (
    <FestivalSection alternate>
      <section
        aria-labelledby="google-reviews-heading"
        className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8"
      >
        {/* Royal section heading */}
        <div data-scroll-reveal="up" className="mb-3 text-center sm:mb-4">
          <div className="mb-2 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-linear-to-r from-transparent to-luxury-gold" />
            <Star
              size={26}
              strokeWidth={1.5}
              className="fill-luxury-gold/15 text-luxury-gold"
            />
            <span className="h-px w-12 bg-linear-to-l from-transparent to-luxury-gold" />
          </div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-royal-purple sm:text-xs">
            Your happiness is our celebration
          </p>
          <h2
            id="google-reviews-heading"
            className="flex flex-wrap items-center justify-center gap-2 font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
          >
            <FestivalAccent />
            Loved by our
            <span className="italic text-royal-purple">customers</span>
            <FestivalAccent />
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-secondary-text sm:text-sm">
            Discover what our customers share about their Carnival Castle
            experiences on Google.
          </p>
          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-luxury-gold/60" />
            <Sparkles size={16} className="text-luxury-gold" />
            <span className="h-px w-8 bg-luxury-gold/60" />
          </div>
        </div>
        {/* Google overall rating panel */}
        <div
          data-scroll-reveal="fade"
          className="relative isolate mb-4 overflow-hidden rounded-2xl border border-luxury-gold/60 bg-brand-white shadow-sm sm:mb-3"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 -z-10 size-60 rounded-full bg-luxury-gold/10 blur-[60px]" />
          <div className="flex flex-col items-center justify-between gap-4 p-4 text-center sm:flex-row sm:p-3 sm:text-left">
            {/* Google branding */}
            <div className="flex items-center gap-4">
              <div className="grid size-16 shrink-0 place-items-center rounded-2xl border border-luxury-gold/40 bg-white shadow-sm sm:size-20">
                <span className="text-center text-xs font-medium leading-tight text-[#5e5e5e]">
                  Google
                  <br />
                  Maps
                </span>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-primary-text sm:text-2xl">
                  Google Reviews
                </h3>
                <div className="mt-1 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="font-serif text-3xl font-bold tabular-nums text-royal-purple sm:text-4xl">
                    {typeof rating === "number" ? rating.toFixed(1) : "—"}
                  </span>
                  {typeof rating === "number" && (
                    <RatingStars rating={rating} size={20} />
                  )}
                </div>
                <p className="mt-1 text-xs text-secondary-text">
                  {typeof count === "number"
                    ? `Based on ${count.toLocaleString("en-IN")} Google reviews`
                    : "Customer ratings on Google"}
                </p>
              </div>
            </div>
            {/* Google review actions */}
            <div className="flex w-full flex-wrap justify-center gap-2 sm:w-auto">
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-luxury-gold/60 bg-brand-white px-4 py-2.5 text-xs font-bold text-royal-purple hover:bg-light-lavender sm:flex-none sm:text-sm"
              >
                Read reviews
                <ArrowUpRight size={16} />
              </a>
              {writeUrl && (
                <a
                  href={writeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-linear-to-r from-royal-purple to-deep-purple px-4 py-2.5 text-xs font-bold text-white shadow-sm sm:flex-none sm:text-sm"
                >
                  <Star size={16} className="text-light-gold" />
                  Write a review
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
          <FestivalStripe />
        </div>
        {/* Data status */}
        {preview ? (
          <p className="mb-2 text-center text-xs text-secondary-text">
            Design preview — live Google review data is not connected.
          </p>
        ) : reviews.length > 0 ? (
          <p className="mb-2 text-right text-xs text-secondary-text">
            Reviews shown in Google&apos;s relevance order.
          </p>
        ) : null}
        {/* Review carousel */}
        {items.length > 0 ? (
          <>
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              tabIndex={0}
              aria-label="Google customer reviews"
              className="relative -mx-3 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto overscroll-x-contain px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 lg:gap-4"
            >
              {items.map((review, index) => (
                <div
                  key={review?.name || `review-${index}`}
                  className="min-w-0 shrink-0 basis-[85%] snap-start sm:basis-[calc((100%-0.75rem)/2)] lg:basis-[calc((100%-2rem)/3)]"
                >
                  <ReviewCard review={review} index={index} preview={preview} />
                </div>
              ))}
            </div>
            {/* Carousel navigation */}
            {items.length > 1 && (
              <div className="mt-3 flex items-center justify-center gap-3">
                <button
                  type="button"
                  aria-label="Previous review"
                  onClick={() => goToSlide(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  className={`${arrowClass} disabled:opacity-40`}
                >
                  <ChevronLeft size={21} />
                </button>
                <span className="font-serif text-lg font-bold tabular-nums text-royal-purple">
                  {String(activeIndex + 1).padStart(2, "0")}
                  <span className="mx-2 text-sm text-luxury-gold">/</span>
                  <span className="text-sm text-secondary-text">
                    {String(items.length).padStart(2, "0")}
                  </span>
                </span>
                <button
                  type="button"
                  aria-label="Next review"
                  onClick={() => goToSlide(activeIndex + 1)}
                  className={arrowClass}
                  disabled={activeIndex >= items.length - 1}
                >
                  <ChevronRight size={21} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-luxury-gold/40 bg-brand-white p-4 text-center">
            <MessageSquare
              size={32}
              className="mx-auto mb-3 text-royal-purple"
            />
            <p className="text-sm text-secondary-text">
              Reviews are currently unavailable. Explore customer feedback
              directly on Google Maps.
            </p>
          </div>
        )}
        {/* Review policy information */}
        {!preview && reviews.length > 0 && (
          <p className="mt-3 text-center text-[11px] text-secondary-text">
            Google does not verify every review.{" "}
            <a
              href="https://support.google.com/contributionpolicy/answer/7400114"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Learn about Google&apos;s review policy.
            </a>
          </p>
        )}
        {/* Premium Google reviews CTA */}
        <div
          data-scroll-reveal="fade"
          className="mt-3 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative isolate inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-luxury-gold/60 bg-linear-to-r from-royal-purple to-deep-purple px-5 py-3 text-sm font-bold text-white shadow-md sm:px-7"
          >
            <span className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent transition-[left] duration-1000 group-hover:left-[150%] motion-reduce:hidden" />
            <MessageSquare size={18} className="text-light-gold" />
            Explore all Google reviews
            <ArrowUpRight size={18} className="text-light-gold" />
          </a>
          <Link
            href="/reviews"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-royal-purple hover:underline sm:text-sm"
          >
            Customer stories
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </FestivalSection>
  );
}
