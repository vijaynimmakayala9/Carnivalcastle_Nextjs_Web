import Link from "next/link";
import { Crown, Sparkles } from "lucide-react";
import { FestivalScene, FestivalStripe } from "./FestivalExperience";
export default function RoyalPageHero({ title }) {
  return (
    <header className="royal-page-hero relative isolate overflow-hidden text-white">
      <FestivalScene dark />
      <div className="royal-hero-arches" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-4 sm:px-8 sm:py-5">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-light-gold"
        >
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <div className="mt-4 flex items-center gap-2 text-light-gold">
          <Crown size={20} />
          <span className="text-[10px] font-bold uppercase tracking-[.2em]">
            Carnival Castle
          </span>
          <Sparkles size={14} />
        </div>
        <h1 className="mt-2 max-w-4xl font-serif text-3xl font-bold leading-tight sm:text-5xl lg:text-[66px]">
          {title}
        </h1>
        <div aria-hidden="true" className="mt-4 flex items-center gap-2">
          <span className="h-px w-20 bg-light-gold/70" />
          <span className="size-2 rotate-45 border border-light-gold" />
        </div>
      </div>
      <FestivalStripe />
    </header>
  );
}
