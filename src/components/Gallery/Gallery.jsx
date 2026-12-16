import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";
import RoyalPageHero from "@/components/Global/RoyalPageHero";
import GalleryGrid from "@/components/Global/Gallery";
import { FestivalSection } from "@/components/Global/FestivalExperience";
import { gallery } from "@/data/site";

export default function Gallery() {
  return (
    <>
      <RoyalPageHero title="Celebration Gallery" />
      <FestivalSection>
        <section
          aria-label="Celebration photos"
          className="relative mx-auto max-w-7xl px-4 py-4 sm:px-5 sm:py-7 lg:px-8"
        >
          <div className="mb-5 flex items-center gap-3 text-sm font-medium text-royal-purple">
            <Images size={18} aria-hidden="true" />
            {gallery.length} {gallery.length === 1 ? "photo" : "photos"}
            <span aria-hidden="true" className="h-px flex-1 bg-luxury-gold/40" />
            <span className="text-xs text-secondary-text sm:text-sm">
              Select a photo to enlarge
            </span>
          </div>
          <GalleryGrid images={gallery} />
          <div className="mt-7 flex flex-col items-center justify-between gap-5 rounded-2xl bg-linear-to-r from-deep-purple to-royal-purple px-6 py-8 text-center sm:flex-row sm:text-left lg:px-10">
            <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              Your celebration <em className="text-light-gold">could be next.</em>
            </h2>
            <Link
              href="/booknow"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-light-gold px-6 text-sm font-bold text-deep-purple transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Plan your celebration
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </FestivalSection>
    </>
  );
}
