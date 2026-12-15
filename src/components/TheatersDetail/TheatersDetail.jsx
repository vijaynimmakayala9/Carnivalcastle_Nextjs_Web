import { notFound } from "next/navigation";
import Link from "next/link";
import { theaters, occasions, site } from "@/data/site";
import { getTheatreArtwork } from "@/data/theatreArtwork";
import { FestivalStripe } from "@/components/Global/FestivalExperience";
export default async function TheatersDetail({ params }) {
  const { slug } = await params;
  const t = theaters.find((x) => x.slug === slug);
  if (!t) notFound();
  const a = getTheatreArtwork(t.name),
    book = "/bookingsummary?source=theatre&theatre=" + slug;
  return (
    <>
      <section className="bg-deep-purple text-white">
        <div className="mx-auto max-w-7xl px-4 py-5">
          <Link href="/locations" className="text-sm text-light-gold">
            ← All theatres
          </Link>
          <div className="mt-3 grid items-center gap-5 lg:grid-cols-[1.2fr_1fr]">
            <img
              src={a?.img}
              alt={t.name}
              className="aspect-[16/10] w-full rounded-2xl border-2 border-luxury-gold object-cover"
            />
            <div>
              <p className="text-xs tracking-widest text-light-gold">
                PRIVATE CELEBRATION SPACE
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-6xl">{t.name}</h1>
              <div className="mt-3 flex flex-wrap gap-2">
                {a?.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-light-gold/50 px-3 py-1 text-sm text-light-gold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="my-4">
                Personalise your celebration with your chosen package, cakes and
                extras.
              </p>
              <Link
                href={book}
                className="inline-block rounded-xl bg-luxury-gold px-6 py-3 font-bold text-deep-purple"
              >
                Book this theatre →
              </Link>
            </div>
          </div>
        </div>
      </section>
      <FestivalStripe />
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-5 lg:grid-cols-[1fr_300px]">
        <div>
          <h2 className="font-serif text-3xl text-royal-purple">
            Make it your occasion
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {occasions.map((o) => (
              <Link
                key={o.slug}
                href={book + "&occasion=" + o.slug}
                className="overflow-hidden rounded-xl border border-gold-border"
              >
                <img
                  src={o.image}
                  alt=""
                  className="aspect-video w-full object-cover"
                />
                <b className="block p-3">{o.name}</b>
              </Link>
            ))}
          </div>
          <h2 className="mt-5 font-serif text-2xl text-royal-purple">
            Explore more theatres
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {theaters
              .filter((x) => x.slug !== slug)
              .slice(0, 3)
              .map((x) => (
                <Link
                  key={x.slug}
                  href={"/theaters/" + x.slug}
                  className="overflow-hidden rounded-xl border border-gold-border"
                >
                  <img
                    src={getTheatreArtwork(x.name)?.img}
                    alt={x.name}
                    className="aspect-video w-full object-cover"
                  />
                  <b className="block p-3">{x.name}</b>
                </Link>
              ))}
          </div>
        </div>
        <aside className="h-fit rounded-2xl border border-gold-border p-4 lg:sticky lg:top-32">
          <h2 className="font-serif text-2xl">Plan your visit</h2>
          <p className="my-3 text-sm">
            Choose your branch, date and slot. Confirm availability and pricing
            with our team.
          </p>
          <Link
            href={book}
            className="block rounded-xl bg-royal-purple p-3 text-center font-bold text-white"
          >
            Start booking
          </Link>
          <a
            href={"tel:" + site.phone}
            className="mt-3 block text-center text-sm"
          >
            Contact our team
          </a>
        </aside>
      </section>
    </>
  );
}
