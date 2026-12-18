import EnquiryForm from "./EnquiryForm";
import { Crown, Sparkles } from "lucide-react";
import {
  FestivalSection,
  FestivalAccent,
} from "@/components/Global/FestivalExperience";
export default function HomeEnquiry() {
  return (
    <FestivalSection alternate>
      <section
        aria-labelledby="home-enquiry-heading"
        className="relative mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8"
      >
        {/* =====================================
            ROYAL SECTION HEADING
        ===================================== */}
        <div data-scroll-reveal="up" className="mb-3 text-center sm:mb-4">
          {/* Golden crown ornament */}
          <div
            aria-hidden="true"
            className="mb-2 flex items-center justify-center gap-3"
          >
            <span className="h-px w-10 bg-linear-to-r from-transparent to-luxury-gold sm:w-16" />
            <Crown size={25} strokeWidth={1.5} className="text-luxury-gold" />
            <span className="h-px w-10 bg-linear-to-l from-transparent to-luxury-gold sm:w-16" />
          </div>
          {/* Section kicker */}
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-royal-purple sm:text-xs">
            Your celebration starts here
          </p>
          {/* Main heading */}
          <h2
            id="home-enquiry-heading"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-serif text-3xl font-bold leading-tight text-primary-text sm:text-4xl lg:text-5xl"
          >
            <FestivalAccent />
            Let's plan your
            <span className="italic text-royal-purple">celebration</span>
            <FestivalAccent />
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-secondary-text sm:text-sm">
            Share your celebration ideas with us. Every unforgettable moment
            begins with a little planning.
          </p>
          {/* Small golden divider */}
          <div
            aria-hidden="true"
            className="mt-3 flex items-center justify-center gap-2"
          >
            <span className="h-px w-8 bg-luxury-gold/60" />
            <span className="size-1.5 rotate-45 bg-luxury-gold/60" /> 
            <Sparkles
              size={15}
              strokeWidth={1.5}
              className="text-luxury-gold"
            />
            <span className="size-1.5 rotate-45 bg-luxury-gold/60" />
            <span className="h-px w-8 bg-luxury-gold/60" />
          </div>
        </div>
        {/* =====================================
            PREMIUM ENQUIRY INVITATION
        ===================================== */}
        <EnquiryForm />
      </section>
    </FestivalSection>
  );
}
