import {
  FestivalSection,
  FestivalAccent,
} from "@/components/Global/FestivalExperience";
import PackageCards from "@/components/Global/PackageCards";
import { packages } from "@/data/packages";
export default function HomePackages() {
  return (
    <FestivalSection>
      <section
        aria-labelledby="home-packages-title"
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div
          data-scroll-reveal="up"
          className="mx-auto mb-3 max-w-3xl text-center sm:mb-4"
        >
          <p className="mb-3 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-royal-purple">
            <span aria-hidden="true" className="h-px w-8 bg-luxury-gold" />
            Choose your experience
            <span aria-hidden="true" className="h-px w-8 bg-luxury-gold" />
          </p>
          <h2
            id="home-packages-title"
            className="flex flex-wrap items-center justify-center gap-3 font-serif text-3xl font-bold text-primary-text md:text-4xl"
          >
            <FestivalAccent /> Celebration packages
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary-text sm:text-base">
            Find your perfect celebration package. Explore the decorations,
            special effects, cakes and memories included in each plan.
          </p>
        </div>
        <PackageCards packages={packages} />
      </section>
    </FestivalSection>
  );
}
