import HomeOccasions from "@/components/Home/HomeOccasions";
import Link from "next/link";
import { FestivalStripe } from "@/components/Global/FestivalExperience";
export default function Occasions() {
  return (
    <>
      <div className="relative overflow-hidden bg-linear-to-br from-deep-purple via-royal-purple to-deep-purple px-5 py-5 text-white sm:py-7">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-sm text-light-gold">
            <Link href="/">Home</Link> / Occasions
          </nav>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl lg:text-[66px]">
            Occasions
          </h1>
          <p className="mt-3 text-white/85">
            Find your reason to celebrate at Carnival Castle.
          </p>
        </div>
        <div className="absolute inset-x-0 bottom-0">
          <FestivalStripe />
        </div>
      </div>
      <HomeOccasions />
    </>
  );
}
