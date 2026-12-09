import Link from "next/link";
import { Crown, Sparkles, ArrowUpRight } from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
  FestivalStripe,
} from "@/components/Global/FestivalExperience";
import PackageCards from "@/components/Global/PackageCards";
import { packages } from "@/data/packages";
export default function Packages() {
  return (
    <>
      {/* Dedicated packages page hero and breadcrumb */}
      <div className="relative isolate overflow-hidden bg-linear-to-br from-deep-purple via-royal-purple to-deep-purple py-5 text-white sm:py-7 lg:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-36 -z-10 size-96 rounded-full border border-light-gold/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-24 -z-10 size-72 rounded-full border border-light-gold/15"
        />
        <div className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm"
          >
            <Link
              href="/"
              className="rounded text-light-gold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold"
            >
              Home
            </Link>
            <span aria-hidden="true" className="text-light-gold/70">
              /
            </span>
            <span aria-current="page" className="text-white/85">
              Celebration Packages
            </span>
          </nav>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-light-gold">
            <Crown size={18} aria-hidden="true" /> Your moments · Our magic
          </div>
          <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-[66px]">
            Celebration Packages
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Compare our celebration experiences, discover every inclusion and
            choose the perfect plan for your special occasion.
          </p>
        </div>
        <div className="absolute inset-x-0 bottom-0">
          <FestivalStripe />
        </div>
      </div>
      <FestivalSection>
        <section
          aria-labelledby="packages-compare-title"
          className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div
            data-scroll-reveal="up"
            className="mx-auto mb-4 max-w-3xl text-center sm:mb-5"
          >
            <p className="mb-3 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-royal-purple">
              <span aria-hidden="true" className="h-px w-8 bg-luxury-gold" />
              Choose your experience
              <span aria-hidden="true" className="h-px w-8 bg-luxury-gold" />
            </p>
            <h2
              id="packages-compare-title"
              className="flex flex-wrap items-center justify-center gap-3 font-serif text-3xl font-bold text-primary-text md:text-4xl"
            >
              <FestivalAccent /> Choose your celebration plan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary-text sm:text-base">
              Find your perfect celebration package. Explore the decorations,
              special effects, cakes and memories included in each plan.
            </p>
          </div>
          <PackageCards packages={packages} />
          <div
            data-scroll-reveal="fade"
            className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-luxury-gold/40 bg-brand-white p-3 sm:flex-row sm:items-center sm:p-4"
          >
            <div>
              <h3 className="flex items-center gap-2 font-serif text-xl font-bold text-primary-text">
                <Sparkles
                  size={20}
                  className="shrink-0 text-luxury-gold"
                  aria-hidden="true"
                />{" "}
                Need help choosing?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                Talk to Carnival Castle about your occasion and find the right
                celebration package.
              </p>
            </div>
            <Link
              href="/enquiry"
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-luxury-gold px-5 py-3 text-sm font-bold text-deep-purple hover:bg-light-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple sm:w-auto"
            >
              Enquire now <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </FestivalSection>
    </>
  );
}
