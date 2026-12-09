import RoyalPageHero from "@/components/Global/RoyalPageHero";
import { TiltCard } from "@/components/Global/Animations";
import Image from "next/image";
import { FestivalStripe } from "@/components/Global/FestivalExperience";
import { FestivalBadge } from "@/components/Global/FestivalExperience";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";
function MediaCard({ title, description, image, href }) {
  return (
    <TiltCard>
      <article
        data-scroll-reveal="up"
        className="royal-editorial flex h-full flex-col overflow-hidden rounded-2xl border border-default-border bg-brand-white"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-light-lavender">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 30vw"
              className="object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center bg-linear-to-br from-deep-purple to-royal-purple px-5 text-center font-serif text-2xl text-light-gold">
              {title}
            </div>
          )}
        </div>
        <FestivalStripe />
        <div className="flex flex-1 flex-col p-3">
          <FestivalBadge className="mb-3 self-start" />
          <h3 className="font-serif text-2xl font-bold">{title}</h3>
          {description && (
            <p className="mt-2 mb-4 text-sm leading-relaxed text-secondary-text">
              {description}
            </p>
          )}
          {href && (
            <Link
              href={href}
              className="mt-auto inline-flex items-center gap-2 py-2 font-semibold text-royal-purple hover:underline"
            >
              Explore <ArrowUpRight size={16} />
            </Link>
          )}
        </div>
      </article>
    </TiltCard>
  );
}
export default function Blogs() {
  const title = "Celebration Blogs";
  let content;
  content = (
    <>
      <p className="mb-3 text-secondary-text">
        Article bodies from the old project reference a different brand and are
        not republished here. These legacy links are retained as
        unavailable-content notices.
      </p>
      <div className={"grid gap-3 sm:grid-cols-2 lg:grid-cols-3"}>
        {blogs.map((b) => (
          <MediaCard key={b.slug} title={b.title} href={"/blogs/" + b.slug} />
        ))}
      </div>
    </>
  );
  return (
    <>
      <RoyalPageHero title={title} />
      <section
        className={
          "mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8" + " py-4 md:py-9"
        }
      >
        {content}
      </section>
    </>
  );
}
