import RoyalPageHero from "@/components/Global/RoyalPageHero";
import { site } from "@/data/site";
import { policies } from "@/data/policies";
import { FestivalAccent, FestivalSection } from "@/components/Global/FestivalExperience";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Terms() {
  const policy = policies.terms;

  return (
    <>
      <RoyalPageHero title={policy.title} />
      <FestivalSection>
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
          <div className="mb-8 grid gap-5 rounded-3xl border border-gold-border/50 bg-brand-white p-5 shadow-[0_12px_35px_rgba(38,8,63,0.08)] sm:p-7 lg:grid-cols-[1fr_280px] lg:items-center">
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-royal-purple">
                <FestivalAccent />
                {policy.eyebrow}
              </p>
              <h2 className="font-serif text-2xl font-bold leading-tight text-primary-text sm:text-3xl">
                {policy.title}
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-secondary-text sm:text-base">
                {policy.intro}
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-light-lavender px-4 py-4 text-sm text-secondary-text">
              <ShieldCheck size={22} className="shrink-0 text-royal-purple" aria-hidden="true" />
              <span className="font-semibold">{policy.updated}</span>
            </div>
          </div>

          <div className="grid items-start gap-7 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
            <aside className="lg:sticky lg:top-24">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-secondary-text">
                On this page
              </p>
              <nav className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {policy.sections.map((section, index) => (
                  <a
                    key={section.title}
                    href={`#terms-section-${index + 1}`}
                    className="rounded-xl border border-default-border bg-brand-white px-4 py-3 text-sm font-bold leading-5 text-primary-text transition-colors hover:border-gold-border hover:text-royal-purple"
                  >
                    {String(index + 1).padStart(2, "0")} {section.title}
                  </a>
                ))}
              </nav>
              <a
                href={`tel:${site.phone}`}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-purple px-5 py-3 text-sm font-bold text-white hover:bg-deep-purple"
              >
                Contact us
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </aside>

            <article className="overflow-hidden rounded-3xl border border-gold-border/50 bg-brand-white shadow-[0_10px_30px_rgba(38,8,63,0.07)]">
              {policy.sections.map((section, index) => (
                <section
                  id={`terms-section-${index + 1}`}
                  key={section.title}
                  className="scroll-mt-28 border-b border-default-border px-5 py-7 last:border-b-0 sm:px-8 sm:py-9"
                >
                  <h2 className="flex items-start gap-3 font-serif text-xl font-bold leading-tight text-primary-text sm:text-2xl">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-light-lavender text-xs font-bold text-royal-purple">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-3 pl-11">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-left text-[15px] leading-7 text-secondary-text sm:text-base sm:leading-8">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </div>
      </FestivalSection>
    </>
  );
}
