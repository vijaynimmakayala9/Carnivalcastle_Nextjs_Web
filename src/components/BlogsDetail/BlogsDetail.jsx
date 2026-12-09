import { notFound } from "next/navigation";
import Link from "next/link";
import { MagneticButton } from "@/components/Global/Animations";
import { FestivalCTAIcon } from "@/components/Global/FestivalExperience";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";
function CTA({
  href = "/booknow",
  children = "Plan your celebration",
  magnetic = false,
}) {
  return magnetic ? (
    <Link
      href={href}
      className={
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold"
      }
    >
      <MagneticButton>
        <FestivalCTAIcon />
        {children}
        <ArrowUpRight size={16} />
      </MagneticButton>
    </Link>
  ) : (
    <Link
      href={href}
      className={
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold"
      }
    >
      <FestivalCTAIcon />
      {children}
      <ArrowUpRight size={16} />
    </Link>
  );
}
export default async function BlogsDetail({ params }) {
  const { slug } = await params;
  const b = blogs.find((b) => b.slug === slug);
  if (!b) notFound();
  return (
    <section
      className={"mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8" + " py-4"}
    >
      <h1 className="mb-4 font-serif text-4xl font-bold">{b.title}</h1>
      <div
        className={
          "royal-document rounded-2xl border border-default-border bg-brand-white p-3 shadow-sm"
        }
      >
        <p className="mb-3 text-secondary-text">
          The original body contains another brand’s content. A verified
          Carnival Castle version is not available in the supplied source.
        </p>
        <CTA href="/blogs">Back to articles</CTA>
      </div>
    </section>
  );
}
