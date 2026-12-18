import EnquiryForm from "@/components/Enquiry/EnquiryForm";
import Gallery from "@/components/Global/Gallery";
import Link from "next/link";
import { MagneticButton } from "@/components/Global/Animations";
import { FestivalCTAIcon } from "@/components/Global/FestivalExperience";
import { ArrowUpRight } from "lucide-react";
import { MouseParallax } from "@/components/Global/Animations";
import { FestivalHeroGreeting } from "@/components/Global/FestivalExperience";
import Image from "next/image";
import { FestivalBadge } from "@/components/Global/FestivalExperience";
import { FestivalSection } from "@/components/Global/FestivalExperience";
import { FestivalAccent } from "@/components/Global/FestivalExperience";
import { packages } from "@/data/packages";
import PackageCards from "@/components/Global/PackageCards";
import { gallery } from "@/data/site";
import { faqs } from "@/data/faqs";
import VideoTestimonials from "@/components/Global/VideoTestimonials";
import { videoTestimonials } from "@/data/site";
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
function Hero({ title, description, image, slug, home = false }) {
  return (
    <MouseParallax home={home}>
      <div
        className={
          "mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8" +
          " grid items-center gap-4 py-4 md:py-6 " +
          (image ? "lg:grid-cols-[1fr_0.95fr]" : "")
        }
      >
        <div className="order-2 lg:order-1">
          <FestivalHeroGreeting />
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-light-gold">
            Carnival Castle · Hyderabad
          </p>
          <h1 className="max-w-4xl font-serif text-4xl font-bold leading-[1.12] text-white-text sm:text-5xl lg:text-[66px]">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-light-lavender md:text-lg">
            {description}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <CTA
              href={
                slug
                  ? `/bookingsummary?occasion=${encodeURIComponent(slug)}`
                  : "/booknow"
              }
              magnetic
            >
              Book Now
            </CTA>
            {home && (
              <a
                href="tel:+918341428342"
                className={
                  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50" +
                  " border border-light-gold text-light-gold hover:bg-white/10"
                }
              >
                Call to book
              </a>
            )}
          </div>
        </div>
        {image && (
          <div className="royal-feature-frame relative order-1 aspect-[4/3] overflow-hidden lg:order-2 rounded-3xl border border-light-gold/40 shadow-2xl">
            <Image
              src={image}
              alt="Celebration setting from the supplied Carnival Castle media"
              fill
              sizes="(max-width:1024px) 90vw, 45vw"
              className="object-cover"
              preload={home}
            />
            <div className="pointer-events-none absolute bottom-4 left-4">
              <FestivalBadge />
            </div>
          </div>
        )}
      </div>
    </MouseParallax>
  );
}
function Section({ title, kicker, children, alternate = false }) {
  return (
    <FestivalSection alternate={alternate}>
      <div className={"mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8"}>
        <div data-scroll-reveal="up" className="mb-3 max-w-3xl">
          {kicker && (
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-royal-purple">
              {kicker}
            </p>
          )}
          <h2 className="flex items-center gap-3 font-serif text-3xl font-bold text-primary-text md:text-4xl">
            <FestivalAccent />
            {title}
          </h2>
        </div>
        {children}
      </div>
    </FestivalSection>
  );
}
function FAQs({ items }) {
  return (
    <div className="max-w-4xl space-y-3">
      {items.map(({ q, a }) => (
        <details
          key={q}
          className={
            "rounded-2xl border border-default-border bg-brand-white p-3 shadow-sm"
          }
        >
          <summary className="cursor-pointer font-bold text-primary-text">
            {q}
          </summary>
          <p className="mt-3 leading-relaxed text-secondary-text">{a}</p>
        </details>
      ))}
    </div>
  );
}
export default function OccasionDetail({ occasion: o }) {
  return (
    <>
      <Hero
        slug={o.slug}
        title={o.name + " celebrations in Hyderabad"}
        description={o.description}
        image={o.image}
      />
      <Section title="Choose your celebration package">
        <PackageCards packages={packages} occasion={o.slug} />
      </Section>
      <Section alternate title="Get inspired">
        <Gallery images={gallery} />
      </Section>
      <VideoTestimonials
        items={videoTestimonials[o.slug] || videoTestimonials.home.slice(0, 2)}
        title={`${o.name} stories in motion`}
      />
      <Section title="Your questions, answered">
        <FAQs items={faqs[o.slug] || []} />
      </Section>
      <Section alternate title="Plan your special day">
        <EnquiryForm />
      </Section>
    </>
  );
}
