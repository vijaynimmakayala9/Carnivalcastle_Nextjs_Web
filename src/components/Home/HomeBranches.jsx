import { FestivalSection } from "@/components/Global/FestivalExperience";
import { FestivalAccent } from "@/components/Global/FestivalExperience";
import { locations } from "@/data/site";
import { ArrowUpRight, MapPin } from "lucide-react";

function Branches({ locations }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {locations.map((location, index) => (
        <article
          data-scroll-reveal="up"
          key={location.name}
          className="group relative isolate flex min-h-64 flex-col overflow-hidden rounded-3xl border border-gold-border/50 bg-gradient-to-br from-white via-light-lavender/75 to-[#fff8e6] p-5 shadow-[0_8px_24px_rgba(38,8,63,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-luxury-gold hover:shadow-[0_16px_34px_rgba(38,8,63,0.12)] sm:p-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-2.5rem] top-[-3rem] z-0 size-40 rounded-full border border-luxury-gold/20 transition-transform duration-500 group-hover:scale-110"
          />
          <div className="relative z-10 flex h-full flex-col">
          <div className="flex items-start justify-between">
            <span className="grid size-12 place-items-center rounded-2xl bg-royal-purple text-light-gold shadow-sm">
              <MapPin size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="font-serif text-4xl font-bold leading-none text-royal-purple/10">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="mt-6">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-royal-purple">
              Carnival Castle · Hyderabad
            </p>
            <h3 className="font-serif text-xl font-bold leading-tight text-primary-text sm:text-2xl">
              {location.name}
            </h3>
            <p className="mt-2 text-sm leading-6 text-secondary-text">
              Private celebration theatres, made for your special moments.
            </p>
          </div>
          <a
            href={location.map}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${location.name} on Google Maps`}
            className="mt-auto inline-flex min-h-11 items-center justify-between gap-3 pt-5 text-sm font-bold text-royal-purple"
          >
            <span className="border-b border-gold-border/70 pb-1">
              Explore this location
            </span>
            <span className="grid size-9 place-items-center rounded-full border border-gold-border/60 bg-brand-white transition-all group-hover:bg-royal-purple group-hover:text-light-gold">
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </a>
          </div>
        </article>
      ))}
    </div>
  );
}
export default function HomeBranches() {
  return (
    <FestivalSection alternate>
      <section
        aria-labelledby="home-branches-heading"
        className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-5 sm:py-7 lg:px-8"
      >
        <div data-scroll-reveal="up" className="mb-5 sm:mb-6">
          <p className="mb-2 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-royal-purple">
            <span aria-hidden="true" className="h-px w-9 bg-luxury-gold" />
            Visit Carnival Castle
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="home-branches-heading"
              className="flex items-center gap-3 font-serif text-3xl font-bold text-primary-text sm:text-4xl lg:text-5xl"
            >
              <FestivalAccent />
              Our branches
            </h2>
            <p className="max-w-lg text-sm leading-6 text-secondary-text sm:text-right">
              Find a private theatre nearby and make your next celebration feel
              extraordinary.
            </p>
          </div>
        </div>
        <Branches locations={locations} />
      </section>
    </FestivalSection>
  );
}
