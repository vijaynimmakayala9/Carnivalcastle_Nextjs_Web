import Gallery from "../Global/Gallery";
import Link from "next/link";
import { Camera, Images, Sparkles, ArrowUpRight } from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
  FestivalCTAIcon,
} from "@/components/Global/FestivalExperience";
import { gallery } from "@/data/site";
export default function HomeGallery() {
  return (
    <FestivalSection alternate>
      <section
        aria-labelledby="celebration-gallery-heading"
        className="relative mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8"
      >
        {/* =====================================
            ROYAL GALLERY HEADING
        ===================================== */}
        <div data-scroll-reveal="up" className="mb-3 text-center sm:mb-4">
          <div
            aria-hidden="true"
            className="mb-2 flex items-center justify-center gap-3"
          >
            <span className="h-px w-10 bg-linear-to-r from-transparent to-luxury-gold sm:w-16" />
            <Camera size={25} strokeWidth={1.5} className="text-luxury-gold" />
            <span className="h-px w-10 bg-linear-to-l from-transparent to-luxury-gold sm:w-16" />
          </div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-royal-purple sm:text-xs">
            Moments that become memories
          </p>
          <h2
            id="celebration-gallery-heading"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
          >
            <FestivalAccent />
            Celebration<span className="italic text-royal-purple">gallery</span>
            <FestivalAccent />
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-secondary-text sm:text-sm">
            Real celebrations. Beautiful emotions. Timeless memories created at
            Carnival Castle.
          </p>
          <div
            aria-hidden="true"
            className="mt-3 flex items-center justify-center gap-2"
          >
            <span className="h-px w-8 bg-luxury-gold/60" />
            <span className="size-1.5 rotate-45 bg-luxury-gold/60" />
            <Sparkles
              size={15}
              strokeWidth={1.5}
              className="text-luxury-gold"
            />
            <span className="size-1.5 rotate-45 bg-luxury-gold/60" />
            <span className="h-px w-8 bg-luxury-gold/60" />
          </div>
        </div>
        {/* =====================================
            PREMIUM PHOTO COLLECTION
        ===================================== */}
        <Gallery images={gallery} previewLimit={7} />
        {/* =====================================
            VIEW ALL MEMORIES
        ===================================== */}
        <div
          data-scroll-reveal="fade"
          className="mt-3 flex items-center justify-center gap-3 sm:mt-4"
        >
          <span
            aria-hidden="true"
            className="hidden h-px w-12 bg-linear-to-r from-transparent to-luxury-gold/70 sm:block lg:w-24"
          />
          <Link
            href="/gallery"
            className="group relative isolate inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full border border-luxury-gold/60 bg-linear-to-r from-royal-purple to-deep-purple px-5 py-3 text-sm font-bold text-white shadow-[0_5px_20px_rgba(81,10,104,0.18)] transition-shadow duration-300 hover:shadow-[0_8px_25px_rgba(81,10,104,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple sm:px-7"
          >
            {/* Golden moving shine */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent transition-[left] duration-700 group-hover:left-[150%] motion-reduce:hidden"
            />
            <span className="text-light-gold">
              <FestivalCTAIcon />
            </span>
            Explore all memories
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="text-light-gold transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </Link>
          <span
            aria-hidden="true"
            className="hidden h-px w-12 bg-linear-to-l from-transparent to-luxury-gold/70 sm:block lg:w-24"
          />
        </div>
        {gallery.length > 0 && (
          <div className="mt-2 flex items-center justify-center gap-1.5">
            <Images
              size={13}
              aria-hidden="true"
              className="text-royal-purple"
            />
            <p className="text-[11px] text-secondary-text">
              {gallery.length} beautiful memories to explore
            </p>
          </div>
        )}
      </section>
    </FestivalSection>
  );
}
