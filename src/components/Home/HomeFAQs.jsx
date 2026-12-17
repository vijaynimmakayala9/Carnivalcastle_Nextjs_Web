import Link from "next/link";
import { ArrowRight, CalendarDays, PartyPopper, Plus, Utensils } from "lucide-react";
import {
  FestivalAccent,
  FestivalSection,
} from "@/components/Global/FestivalExperience";
import { faqs } from "@/data/faqs";

const icons = [PartyPopper, CalendarDays, Utensils];

export default function HomeFAQs() {
  return (
    <FestivalSection>
      <div className="mx-auto grid max-w-7xl gap-5 px-3 py-3 sm:px-5 lg:grid-cols-[1fr_2fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:px-8 lg:py-6">
        <div data-scroll-reveal="up">
          <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-royal-purple">
            <FestivalAccent />
            Before you book
          </p>
          <h2 className="text-balance font-serif text-3xl font-bold text-primary-text md:text-4xl lg:text-5xl">
            Frequently asked questions
          </h2>
        </div>

        <div data-scroll-reveal="fade" className="space-y-3 lg:col-start-2 lg:row-span-2">
          {faqs.birthday.slice(0, 3).map(({ q, a }, index) => {
            const Icon = icons[index];
            return (
              <details
                key={q}
                open={index === 0}
                className="group rounded-2xl border border-default-border bg-brand-white shadow-sm transition-colors hover:border-royal-purple/40 open:border-gold-border"
              >
                <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl p-4 font-bold text-primary-text sm:gap-4 sm:p-5 sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-light-lavender text-royal-purple group-open:bg-royal-purple group-open:text-light-gold sm:size-11">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="flex-1">{q}</span>
                  <Plus
                    aria-hidden="true"
                    className="size-5 shrink-0 text-royal-purple motion-safe:transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="px-4 pb-5 text-sm leading-relaxed text-secondary-text sm:-mt-2 sm:pr-14 sm:pl-20 sm:text-base">
                  {a}
                </p>
              </details>
            );
          })}
        </div>

        <Link
          href="/faqs"
          className="group inline-flex items-center gap-3 place-self-center rounded-full bg-royal-purple px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-deep-purple lg:place-self-start"
        >
          View all FAQs
          <ArrowRight size={18} aria-hidden="true" className="text-light-gold motion-safe:transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </FestivalSection>
  );
}
