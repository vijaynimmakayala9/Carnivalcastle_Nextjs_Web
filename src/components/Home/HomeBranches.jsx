import { FestivalSection } from "@/components/Global/FestivalExperience";
import { FestivalAccent } from "@/components/Global/FestivalExperience";
import { locations } from "@/data/site";
import { MapPin } from "lucide-react";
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
function Branches({ locations }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {locations.map((l) => (
        <article
          data-scroll-reveal="up"
          key={l.name}
          className={
            "royal-location-ticket rounded-2xl border border-default-border bg-brand-white p-3 shadow-sm"
          }
        >
          <div className="flex justify-between">
            <span className="royal-medallion">
              <MapPin size={22} />
            </span>
            <FestivalAccent />
          </div>
          <h3 className="mt-3 text-lg font-bold">{l.name}</h3>
          <a
            href={l.map}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm font-bold text-royal-purple underline"
          >
            View location
          </a>
        </article>
      ))}
    </div>
  );
}
export default function HomeBranches() {
  return (
    <Section alternate title="Our branches">
      <Branches locations={locations} />
    </Section>
  );
}
