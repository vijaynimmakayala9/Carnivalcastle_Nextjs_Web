import RoyalPageHero from "@/components/Global/RoyalPageHero";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import {
  FestivalAccent,
  FestivalSection,
} from "@/components/Global/FestivalExperience";
import { blogs } from "@/data/blogs";

function BlogCard({ blog, featured = false }) {
  const href = `/blogs/${blog.slug}`;

  return (
    <article
      data-scroll-reveal="up"
      className={
        "group h-full overflow-hidden rounded-3xl border border-gold-border/50 bg-brand-white shadow-[0_10px_30px_rgba(38,8,63,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(38,8,63,0.12)] " +
        (featured ? "md:grid md:grid-cols-[1.15fr_0.85fr]" : "flex flex-col")
      }
    >
      <Link
        href={href}
        className={
          "relative block overflow-hidden bg-light-lavender " +
          (featured ? "min-h-72 md:min-h-full" : "aspect-[16/10]")
        }
        aria-label={`Read ${blog.title}`}
      >
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          sizes={
            featured
              ? "(max-width:768px) 100vw, 58vw"
              : "(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-purple/35 via-transparent to-transparent" />
        <span className="absolute bottom-4 left-4 rounded-full border border-light-gold/60 bg-deep-purple/90 px-3 py-1.5 text-xs font-bold text-light-gold backdrop-blur">
          {blog.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-semibold leading-5 text-secondary-text">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={14} aria-hidden="true" />
            {blog.date}
          </span>
          <span className="size-1 rounded-full bg-luxury-gold" />
          <span className="inline-flex items-center gap-1.5">
            <Clock3 size={14} aria-hidden="true" />
            {blog.readTime}
          </span>
        </div>
        <h2
          className={
            "text-left font-serif font-bold leading-tight text-primary-text " +
            (featured ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl")
          }
        >
          <Link href={href} className="transition-colors hover:text-royal-purple">
            {blog.title}
          </Link>
        </h2>
        <p className="mt-3 text-left text-sm leading-6 text-secondary-text sm:text-[15px] sm:leading-7">
          {blog.excerpt}
        </p>
        <Link
          href={href}
          className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-royal-purple"
        >
          Read article
          <ArrowRight
            size={17}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}

export default function Blogs() {
  const title = "Celebration Blogs";

  return (
    <>
      <RoyalPageHero title={title} />
      <FestivalSection>
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
          <header
            data-scroll-reveal="up"
            className="mb-7 max-w-3xl text-left"
          >
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-royal-purple">
              <FestivalAccent />
              Ideas & inspiration
            </p>
            <h2 className="font-serif text-2xl font-bold leading-tight text-primary-text sm:text-3xl">
              Plan a celebration worth remembering
            </h2>
            <p className="mt-3 text-sm leading-7 text-secondary-text sm:text-base">
              Explore practical guides, thoughtful ideas, and planning tips from Carnival Castle.
            </p>
          </header>

          {blogs[0] && (
            <div className="mb-7">
              <BlogCard blog={blogs[0]} featured />
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogs.slice(1).map((blog) => (
              <BlogCard key={blog.slug} blog={blog} />
            ))}
          </div>
        </div>
      </FestivalSection>
    </>
  );
}
