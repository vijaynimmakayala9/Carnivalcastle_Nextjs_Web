import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Gallery from "../Global/Gallery";
import { FestivalSection } from "@/components/Global/FestivalExperience";
import { gallery } from "@/data/site";

export default function HomeGallery() {
  return (
    <FestivalSection alternate>
      <section
        aria-labelledby="celebration-gallery-heading"
        className="relative mx-auto grid max-w-7xl items-end gap-y-6 px-4 py-4 sm:grid-cols-[1fr_auto] sm:px-5 sm:py-7 lg:px-8"
      >
        <div>
          <p className="mb-2 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-royal-purple">
            <span aria-hidden="true" className="h-px w-9 bg-luxury-gold" />
            At Carnival Castle
          </p>
          <h2
            id="celebration-gallery-heading"
            className="font-serif text-3xl font-bold text-primary-text sm:text-4xl lg:text-5xl"
          >
            Celebration <em className="text-royal-purple">gallery</em>
          </h2>
        </div>
        <div className="sm:col-span-2">
          <Gallery images={gallery} previewLimit={6} />
        </div>
        <Link
          href="/gallery"
          className="inline-flex min-h-11 items-center gap-2 justify-self-center rounded-full bg-royal-purple px-5 text-sm font-semibold text-white transition-colors hover:bg-deep-purple focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple sm:col-start-2 sm:row-start-1"
        >
          View full gallery
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </FestivalSection>
  );
}
