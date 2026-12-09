import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Cake,
  Film,
  Gift,
  Utensils,
  PartyPopper,
  Sparkles,
  Crown,
  Check,
  ChevronRight,
  ChevronDown,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";
import {
  FestivalSection,
  FestivalHeroGreeting,
  FestivalAccent,
  FestivalStripe,
} from "@/components/Global/FestivalExperience";
import { site, locations } from "@/data/site";
import { serviceItems, getServiceDetails, servicePath } from "./servicesData";

const icons = {
  screening: Film,
  photography: Camera,
  "food-beverages": Utensils,
  celebrations: PartyPopper,
  cakes: Cake,
  bouquets: Gift,
};
const goldButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#B58B32] bg-linear-to-r from-[#D7B64B] via-[#F5E4A5] to-[#D7B64B] px-5 py-3 text-sm font-bold text-deep-purple shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold";
const outlineButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-light-gold/60 px-5 py-3 text-sm font-bold text-light-gold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold";

export default function ServiceDetail({ service }) {
  const Icon = icons[service.id] || Sparkles;
  const detail = getServiceDetails(service);
  const related = serviceItems.filter((item) => item.id !== service.id);
  const number = String(
    serviceItems.findIndex((item) => item.id === service.id) + 1,
  ).padStart(2, "0");
  return (
    <>
      <section
        aria-labelledby="service-heading"
        className="relative isolate overflow-hidden bg-linear-to-br from-[#510A68] via-[#35094B] to-[#190529] text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 -z-10 size-[440px] rounded-full bg-luxury-gold/10 blur-[100px]"
        />
        <div className="mx-auto max-w-7xl px-4 pb-5 pt-12 sm:px-6 lg:px-8 lg:py-9">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-2 text-xs text-light-lavender sm:text-sm"
          >
            <Link href="/" className="hover:text-light-gold">
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/services" className="hover:text-light-gold">
              Our Services
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page" className="font-semibold text-light-gold">
              {service.name}
            </span>
          </nav>
          <div className="grid min-w-0 items-center gap-4 lg:grid-cols-2 lg:gap-8">
            <div className="order-2 min-w-0 text-center lg:order-1 lg:text-left">
              <FestivalHeroGreeting />
              <p className="mb-2 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-light-gold lg:justify-start">
                <Crown size={19} aria-hidden="true" />
                Carnival Castle · Hyderabad
              </p>
              <span className="inline-flex items-center gap-2 rounded-full border border-light-gold/40 bg-white/5 px-3 py-1.5 text-xs text-light-gold">
                <Icon size={16} aria-hidden="true" />
                {service.category}
              </span>
              <h1
                id="service-heading"
                className="mt-3 font-serif text-[clamp(2rem,6vw,4.125rem)] font-bold leading-[1.08]"
              >
                {service.name}
                <span className="mt-1 block italic text-light-gold">
                  in Hyderabad
                </span>
              </h1>
              <p className="mt-3 font-serif text-lg font-semibold text-light-gold">
                {detail.tagline}
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base lg:mx-0">
                {service.description}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
                <Link href="/enquiry" className={goldButton}>
                  Enquire Now <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <Link href="/booknow" className={outlineButton}>
                  Book Now <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="order-1 min-w-0 rounded-[26px] bg-linear-to-br from-[#997036] via-[#FFF0BC] to-[#D7B64B] p-[3px] shadow-xl lg:order-2">
              <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[23px] bg-[#26083F]">
                {service.image ? (
                  <>
                    <Image
                      src={service.image}
                      alt={service.alt || service.name}
                      fill
                      preload
                      sizes="(max-width:1023px) 94vw, 50vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-[#190529]/90 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 grid place-items-center bg-linear-to-br from-[#712487] to-[#190529] text-light-gold"
                  >
                    <span className="absolute size-48 rounded-full border border-light-gold/30" />
                    <span className="absolute size-36 rotate-45 rounded-3xl border border-light-gold/30" />
                    <Icon size={80} strokeWidth={1.3} className="relative" />
                  </div>
                )}
                <span className="absolute left-3 top-3 rounded-full border border-light-gold/50 bg-[#190529]/80 px-3 py-1.5 text-xs font-semibold text-light-gold">
                  Service {number}
                </span>
                <span className="absolute bottom-4 left-4 max-w-[80%] font-serif text-xl font-bold text-white sm:text-2xl">
                  {detail.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>
        <FestivalStripe />
      </section>
      <FestivalSection>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            data-scroll-reveal="up"
            className="flex items-center gap-2 font-serif text-3xl font-bold text-deep-purple sm:text-4xl"
          >
            <FestivalAccent /> Service highlights
          </h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {(service.highlights || []).map((highlight) => (
              <article
                data-scroll-reveal="up"
                key={highlight}
                className="flex items-center gap-3 rounded-2xl border border-luxury-gold/40 bg-brand-white p-3 shadow-sm"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-royal-purple text-light-gold">
                  <Check size={21} aria-hidden="true" />
                </span>
                <h3 className="font-semibold text-deep-purple">{highlight}</h3>
              </article>
            ))}
          </div>
          <p className="mt-3 text-sm text-secondary-text">
            Availability, inclusions and pricing are confirmed with the team for
            your selected theatre and date.
          </p>
        </div>
      </FestivalSection>
      <FestivalSection alternate>
        <div className="mx-auto grid max-w-7xl items-start gap-4 px-4 sm:px-6 lg:grid-cols-[1.2fr_.8fr] lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-royal-purple">
              Your celebration journey
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-deep-purple sm:text-4xl">
              {detail.heading}
            </h2>
            <ol className="mt-3 grid gap-2">
              {detail.details.map((text, index) => (
                <li
                  key={text}
                  data-scroll-reveal="up"
                  className="flex items-center gap-3 rounded-2xl border border-default-border bg-brand-white p-3"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-royal-purple to-deep-purple font-serif text-lg font-bold text-light-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-secondary-text sm:text-base">
                    {text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="rounded-3xl border border-luxury-gold/60 bg-linear-to-br from-[#510A68] to-[#26083F] p-4 text-white sm:p-5">
            <Icon size={30} className="text-light-gold" aria-hidden="true" />
            <h2 className="mt-2 font-serif text-2xl font-bold">
              Make it your own
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Discuss your preferred service, occasion and theatre with our
              team.
            </p>
            <div className="mt-4 grid gap-2">
              <Link href={service.href || "/enquiry"} className={goldButton}>
                {service.action || "Enquire about this service"}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a href={`tel:${site.phone}`} className={outlineButton}>
                <Phone size={17} aria-hidden="true" />
                Call us
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={outlineButton}
              >
                <MessageCircle size={17} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </FestivalSection>
      <FestivalSection>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-deep-purple">
            Choose your location
          </h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {locations.map((location) => (
              <a
                key={location.name}
                href={location.map}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center gap-3 rounded-xl border border-default-border bg-brand-white p-3 font-semibold text-deep-purple hover:border-royal-purple"
              >
                <MapPin
                  size={20}
                  className="shrink-0 text-royal-purple"
                  aria-hidden="true"
                />
                <span>{location.name}</span>
                <ArrowUpRight
                  size={16}
                  className="ml-auto shrink-0"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </FestivalSection>
      <FestivalSection alternate>
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-bold text-deep-purple">
            Frequently asked questions
          </h2>
          <div className="mt-3 grid gap-2">
            {detail.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-default-border bg-brand-white"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 p-4 font-semibold text-deep-purple focus-visible:outline-2 focus-visible:outline-royal-purple [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-royal-purple transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </summary>
                <p className="border-t border-default-border p-4 text-sm leading-relaxed text-secondary-text">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </FestivalSection>
      <FestivalSection>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-deep-purple">
            Explore other services
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {related.map((item) => {
              const RelatedIcon = icons[item.id] || Sparkles;
              return (
                <Link
                  key={item.id}
                  href={servicePath(item)}
                  className="group flex min-w-0 flex-col items-center gap-2 rounded-2xl border border-luxury-gold/40 bg-brand-white p-3 text-center hover:border-royal-purple focus-visible:outline-2 focus-visible:outline-royal-purple"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-royal-purple text-light-gold">
                    <RelatedIcon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-base font-bold text-deep-purple">
                    {item.name}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-royal-purple">
                    Explore <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
          <Link
            href="/services"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-royal-purple underline underline-offset-4"
          >
            View all services <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </FestivalSection>
      <section className="bg-linear-to-r from-[#26083F] via-[#510A68] to-[#26083F] px-4 py-6 text-center text-white">
        <Sparkles
          size={26}
          className="mx-auto mb-2 text-light-gold"
          aria-hidden="true"
        />
        <h2 className="font-serif text-3xl font-bold">Ready to celebrate?</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-white/80">
          Share your plans and let us help you explore the options for your
          special occasion.
        </p>
        <Link href="/enquiry" className={`${goldButton} mt-4`}>
          Plan your celebration <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
