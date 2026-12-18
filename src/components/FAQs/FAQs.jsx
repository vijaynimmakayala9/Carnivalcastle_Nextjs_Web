import RoyalPageHero from "@/components/Global/RoyalPageHero";
import {
  FestivalAccent,
  FestivalSection,
} from "@/components/Global/FestivalExperience";
import { occasions } from "@/data/site";
import { faqs } from "@/data/faqs";
import Link from "next/link";
import {
  Baby,
  CircleHelp,
  Crown,
  Heart,
  MessageCircle,
  PartyPopper,
  Plus,
  Sparkles,
} from "lucide-react";

const categoryIcons = {
  general: CircleHelp,
  birthday: PartyPopper,
  anniversary: Heart,
  proposals: Sparkles,
  "bride-to-be": Crown,
  kids: Baby,
};

export default function FAQs() {
  const title = "Frequently Asked Questions";
  const faqCategories = [
    {
      slug: "general",
      name: "General",
      description: "Venue, booking, package, and cancellation information.",
    },
    ...occasions,
  ];

  return (
    <>
      <RoyalPageHero title={title} />
      <FestivalSection>
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
          <div
            data-scroll-reveal="up"
            className="mb-7 flex flex-col gap-5 rounded-3xl border border-gold-border/50 bg-brand-white px-5 py-6 shadow-[0_12px_35px_rgba(38,8,63,0.08)] sm:flex-row sm:items-center sm:justify-between sm:px-7"
          >
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-royal-purple">
                <FestivalAccent />
                Help & information
              </p>
              <h2 className="font-serif text-2xl font-bold text-primary-text sm:text-3xl">
                Planning your celebration?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary-text sm:text-base">
                Find answers by occasion, or jump directly to the question you have in mind.
              </p>
            </div>
            <Link
              href="/enquiry"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-royal-purple px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-deep-purple"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Ask our team
            </Link>
          </div>

          <div className="grid items-start gap-7 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
            <aside
              data-scroll-reveal="fade"
              className="lg:sticky lg:top-24"
              aria-label="FAQ categories"
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-secondary-text">
                Browse categories
              </p>
              <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
                {faqCategories.map((occasion) => {
                  const Icon = categoryIcons[occasion.slug] || Sparkles;
                  const count = (faqs[occasion.slug] || []).length;

                  return (
                    <a
                      key={occasion.slug}
                      href={`#faq-${occasion.slug}`}
                      className="group flex min-h-16 items-center gap-3 rounded-2xl border border-default-border bg-brand-white px-3 py-3 text-sm font-bold text-primary-text transition-all hover:border-gold-border hover:shadow-sm lg:px-4"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-light-lavender text-royal-purple transition-colors group-hover:bg-royal-purple group-hover:text-light-gold">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate">{occasion.name}</span>
                        <span className="mt-0.5 block text-[11px] font-medium text-secondary-text">
                          {count} questions
                        </span>
                      </span>
                    </a>
                  );
                })}
              </nav>
            </aside>

            <div className="space-y-5">
              {faqCategories.map((occasion) => {
                const Icon = categoryIcons[occasion.slug] || Sparkles;
                const questions = faqs[occasion.slug] || [];

                return (
                  <section
                    id={`faq-${occasion.slug}`}
                    data-scroll-reveal="fade"
                    key={occasion.slug}
                    className="scroll-mt-28 overflow-hidden rounded-3xl border border-gold-border/50 bg-brand-white shadow-[0_10px_30px_rgba(38,8,63,0.07)]"
                  >
                    <header className="flex items-center gap-4 border-b border-default-border px-5 py-5 sm:px-7">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-royal-purple text-light-gold">
                        <Icon size={23} aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-serif text-xl font-bold text-primary-text sm:text-2xl">
                          {occasion.name}
                        </h2>
                        <p className="mt-1 text-xs text-secondary-text sm:text-sm">
                          {occasion.description}
                        </p>
                      </div>
                    </header>

                    <div className="divide-y divide-default-border px-5 sm:px-7">
                      {questions.map(({ q, a }, index) => (
                        <details
                          key={q}
                          open={index === 0}
                          className="group py-1"
                        >
                          <summary className="flex cursor-pointer list-none items-center gap-4 py-5 font-bold text-primary-text [&::-webkit-details-marker]:hidden">
                            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold-border/70 bg-brand-white text-xs font-bold text-royal-purple group-open:bg-light-lavender">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="flex-1 text-sm sm:text-base">{q}</span>
                            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-light-lavender text-royal-purple transition-colors group-open:bg-royal-purple group-open:text-light-gold">
                              <Plus
                                size={18}
                                aria-hidden="true"
                                className="motion-safe:transition-transform group-open:rotate-45"
                              />
                            </span>
                          </summary>
                          <p className="pb-5 pr-11 pl-12 text-sm leading-7 text-secondary-text sm:pr-14 sm:text-base">
                            {a}
                          </p>
                        </details>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      </FestivalSection>
    </>
  );
}
