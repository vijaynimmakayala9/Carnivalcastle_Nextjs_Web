import Link from "next/link";
import { locations, theaters } from "@/data/site";
import { getTheatreArtwork } from "@/data/theatreArtwork";
import { FestivalStripe } from "@/components/Global/FestivalExperience";
export default function Locations() {
  return (
    <>
      <section className="bg-deep-purple px-4 py-8 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-light-gold text-xs tracking-widest">
            HOME / THEATRES
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl">
            Find your perfect setting
          </h1>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {locations.map((l) => (
              <a
                key={l.name}
                href={l.map}
                className="rounded-xl border border-light-gold/50 p-4"
              >
                {l.name}
                <small className="block text-light-gold">View location</small>
              </a>
            ))}
          </div>
        </div>
      </section>
      <FestivalStripe />
      <section className="mx-auto max-w-7xl px-3 py-5">
        <h2 className="mb-4 font-serif text-3xl text-royal-purple">
          The theatre collection
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {theaters.map((t) => {
            const a = getTheatreArtwork(t.name);
            return (
              <article
                key={t.slug}
                className="overflow-hidden rounded-2xl border border-gold-border bg-brand-white"
              >
                <Link
                  href={"/theaters/" + t.slug}
                  className="block overflow-hidden"
                >
                  <img
                    src={a?.img}
                    alt={t.name}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform hover:scale-105"
                  />
                </Link>
                <div className="p-4">
                  <h3 className="font-serif text-2xl font-bold text-royal-purple">
                    {t.name}
                  </h3>
                  <p className="mt-1 text-sm">{a?.tags.join(" · ")}</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <Link
                      className="rounded-lg border border-royal-purple p-3 text-center text-sm font-bold"
                      href={"/theaters/" + t.slug}
                    >
                      Explore
                    </Link>
                    <Link
                      className="rounded-lg bg-luxury-gold p-3 text-center text-sm font-bold text-deep-purple"
                      href={"/bookingsummary?source=theatre&theatre=" + t.slug}
                    >
                      Book now
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-3 text-sm">
          Contact us to confirm branch assignment, availability and pricing.
        </p>
      </section>
    </>
  );
}
