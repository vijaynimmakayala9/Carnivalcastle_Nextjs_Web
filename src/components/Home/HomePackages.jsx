import { FestivalSection } from "@/components/Global/FestivalExperience";
import PackageCards from "@/components/Global/PackageCards";
import { packages } from "@/data/packages";

export default function HomePackages() {
  return (
    <FestivalSection>
      <section
        aria-labelledby="home-packages-title"
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <h2
          id="home-packages-title"
          className="mb-3 text-center font-serif text-2xl font-bold text-primary-text sm:text-3xl lg:text-4xl"
        >
          Celebration <em className="text-royal-purple">packages</em>
        </h2>
        <PackageCards packages={packages} />
      </section>
    </FestivalSection>
  );
}
