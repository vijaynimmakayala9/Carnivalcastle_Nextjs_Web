import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
} from "lucide-react";
import RoyalPageHero from "@/components/Global/RoyalPageHero";
import {
  FestivalAccent,
  FestivalSection,
} from "@/components/Global/FestivalExperience";
import { blogs } from "@/data/blogs";

export default async function BlogsDetail({ params }) {
  const { slug } = await params;
  const b = blogs.find((b) => b.slug === slug);
  if (!b) notFound();

  const index = blogs.findIndex((blog) => blog.slug === slug);
  const nextBlog = blogs[(index + 1) % blogs.length];

  return (
    <>
      <RoyalPageHero title="Celebration Journal" />
      <FestivalSection>
        <article className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
          <Link
            href="/blogs"
            className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-royal-purple"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back to all articles
          </Link>

          <header
            data-scroll-reveal="up"
            className="mb-7 max-w-4xl text-left"
          >
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-royal-purple">
              <FestivalAccent />
              {b.category}
            </p>
            <h1 className="text-balance font-serif text-3xl font-bold leading-[1.12] text-primary-text sm:text-4xl lg:text-5xl">
              {b.title}
            </h1>
            <p className="mt-5 max-w-3xl text-[15px] leading-7 text-secondary-text sm:text-base sm:leading-8">
              {b.excerpt}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-secondary-text">
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={16} aria-hidden="true" />
                {b.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 size={16} aria-hidden="true" />
                {b.readTime}
              </span>
              <span className="font-semibold text-royal-purple">By {b.author}</span>
            </div>
          </header>

          <div
            data-scroll-reveal="fade"
            className="relative mb-8 aspect-[16/8] overflow-hidden rounded-3xl border border-gold-border/50 bg-light-lavender shadow-[0_16px_40px_rgba(38,8,63,0.10)]"
          >
            <Image
              src={b.image}
              alt={b.title}
              fill
              sizes="(max-width:1024px) 100vw, 1280px"
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-purple/25 via-transparent to-transparent" />
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12">
            <div
              data-scroll-reveal="up"
              className="overflow-hidden rounded-3xl border border-gold-border/50 bg-brand-white shadow-[0_10px_30px_rgba(38,8,63,0.07)]"
            >
              <div className="divide-y divide-default-border px-5 py-2 sm:px-8 sm:py-4">
                {b.sections.map((section, sectionIndex) => (
                  <section key={section.heading} className="py-7 sm:py-9">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-light-lavender text-xs font-bold text-royal-purple">
                        {String(sectionIndex + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-left font-serif text-xl font-bold leading-tight text-primary-text sm:text-2xl">
                        {section.heading}
                      </h2>
                    </div>
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 text-left text-[15px] leading-7 text-secondary-text sm:text-base sm:leading-8"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.points && (
                      <ul className="mt-5 grid gap-3 rounded-2xl bg-light-lavender px-4 py-5 sm:grid-cols-2">
                        {section.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-left text-sm leading-6 text-primary-text"
                          >
                            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-royal-purple text-light-gold">
                              <Check size={12} aria-hidden="true" />
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </div>

            <aside
              data-scroll-reveal="fade"
              className="space-y-5 lg:sticky lg:top-24"
            >
              <div className="rounded-3xl bg-royal-purple px-6 py-7 text-white shadow-[0_14px_35px_rgba(81,10,104,0.18)]">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-light-gold">
                  Plan your celebration
                </p>
                <h2 className="mt-3 font-serif text-2xl font-bold">
                  Ready to make it memorable?
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  Choose a private theatre and let our team personalise the experience.
                </p>
                <Link
                  href="/booknow"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-luxury-gold px-5 py-3 text-sm font-bold text-deep-purple transition-colors hover:bg-light-gold"
                >
                  Start booking
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>

              {nextBlog.slug !== b.slug && (
                <Link
                  href={`/blogs/${nextBlog.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-default-border bg-brand-white"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={nextBlog.image}
                      alt={nextBlog.title}
                      fill
                      sizes="280px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-royal-purple">
                      Next article
                    </p>
                    <h2 className="mt-2 font-serif text-lg font-bold text-primary-text">
                      {nextBlog.title}
                    </h2>
                  </div>
                </Link>
              )}
            </aside>
          </div>
        </article>
      </FestivalSection>
    </>
  );
}
