import Link from "next/link";
import { FestivalSection } from "@/components/Global/FestivalExperience";
import { FestivalAccent } from "@/components/Global/FestivalExperience";
import { faqs } from "@/data/faqs";
function Section({ title, kicker, children, alternate = false }) {
  return (
    <FestivalSection alternate={alternate}>
      <div className={"mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8"}>
        <div data-scroll-reveal="up" className="mb-4 max-w-3xl">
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
    <div data-scroll-reveal="fade" className="max-w-4xl space-y-3">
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
export default function HomeFAQs() {
  return (
    <Section title="Frequently asked questions">
      <FAQs items={(faqs.birthday || []).slice(0, 3)} />
      <Link
        className="mt-3 inline-block font-bold text-royal-purple underline"
        href="/faqs"
      >
        More FAQs
      </Link>
    </Section>
  );
}
