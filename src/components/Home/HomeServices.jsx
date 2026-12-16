import Link from "next/link";
import {
  ArrowUpRight,
  Cake,
  Camera,
  Clapperboard,
  Flower2,
  PartyPopper,
  Sparkles,
  Utensils,
} from "lucide-react";
import { FestivalSection } from "@/components/Global/FestivalExperience";
import { services } from "@/data/site";

const serviceIcons = {
  screening: Clapperboard,
  photography: Camera,
  "food-beverages": Utensils,
  celebrations: PartyPopper,
  cakes: Cake,
  bouquets: Flower2,
};

export default function HomeServices() {
  return (
    <FestivalSection>
      <section
        aria-labelledby="home-services-heading"
        className="relative mx-auto w-full max-w-7xl px-4 py-4 sm:px-5 sm:py-7 lg:px-8"
      >
        <header className="mb-6 text-center sm:mb-8">
          <div aria-hidden="true" className="mb-3 flex items-center justify-center gap-2">
            <span className="h-px w-12 bg-linear-to-r from-transparent to-luxury-gold" />
            <span className="grid size-3 rotate-45 place-items-center border border-luxury-gold">
              <span className="size-1 bg-luxury-gold" />
            </span>
            <span className="h-px w-12 bg-linear-to-l from-transparent to-luxury-gold" />
          </div>
          <h2
            id="home-services-heading"
            className="text-balance font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
          >
            Everything <em className="text-royal-purple">you need</em>
          </h2>
        </header>

        <div className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.href.split("#")[1]] || Sparkles;
            const centerLastPair = services.length % 4 === 2 && index === services.length - 2;
            return (
              <Link
                key={service.href}
                href={service.href}
                aria-label={`Explore ${service.name}`}
                className={`group relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#EACB88] bg-linear-to-br from-[#712487] via-royal-purple to-deep-purple px-3 py-4 text-white shadow-md hover:shadow-[0_6px_16px_rgba(198,151,61,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple motion-safe:transition-[translate,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 sm:rounded-3xl sm:p-5 lg:p-6 ${centerLastPair ? "lg:col-start-2" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-16 -left-12 -z-10 size-44 rounded-full border border-light-gold/15 bg-white/5 ring-8 ring-white/5"
                />
                <span aria-hidden="true" className="absolute inset-1.5 rounded-[10px] border border-[#FFE6AC]/25 transition-colors group-hover:border-light-gold/60 sm:inset-2 sm:rounded-2xl">
                  <span className="absolute -top-px -left-px size-6 rounded-tl-[10px] border-t border-l border-light-gold sm:rounded-tl-2xl" />
                  <span className="absolute -right-px -bottom-px size-6 rounded-br-[10px] border-r border-b border-light-gold sm:rounded-br-2xl" />
                </span>
                <span aria-hidden="true" className="mb-4 grid size-10 place-items-center rounded-full border border-light-gold/50 bg-white/10 text-light-gold backdrop-blur-md sm:size-12">
                  <Icon className="size-5 sm:size-6" strokeWidth={1.6} />
                </span>
                <h3 className="font-serif text-base font-bold leading-tight tracking-tight text-white min-[360px]:text-lg sm:text-xl xl:text-2xl">
                  {service.name}
                </h3>
                <p className="mt-1.5 mb-4 text-xs leading-relaxed text-white/85 sm:text-sm">
                  {service.description}
                </p>
                <span className="mt-auto flex items-center justify-between gap-2 border-t border-light-gold/25 pt-3 text-xs font-semibold text-light-gold sm:text-sm">
                  Explore
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-light-gold/50 bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:bg-light-gold group-hover:text-deep-purple group-focus-visible:bg-light-gold group-focus-visible:text-deep-purple">
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 text-center sm:mt-8">
          <Link
            href="/services"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-luxury-gold/60 bg-linear-to-r from-royal-purple to-deep-purple px-6 text-sm font-bold text-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple"
          >
            View all our services
            <ArrowUpRight size={18} aria-hidden="true" className="text-light-gold" />
          </Link>
        </div>
      </section>
    </FestivalSection>
  );
}
