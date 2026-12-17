import Link from "next/link";
import { ArrowRight, Ticket } from "lucide-react";
import { theaters } from "@/data/site";
import { slotLabel } from "@/lib/booking";
import { bookingProgress, flow } from "@/lib/unifiedBooking";

export default function BookingProgress({ state }) {
  const progress = bookingProgress(state);
  if (!progress) return null;

  const { index, label, href, retry } = progress;
  const theatre = theaters.find((item) => item.slug === state.theatre);
  const date = state.date && new Date(state.date + "T00:00:00Z");
  const details = [
    state.location,
    date && Number.isFinite(date.getTime()) && date.toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
    }),
    slotLabel(state.slot, state.offerId),
  ].filter(Boolean);

  return (
    <section aria-labelledby="ongoing-booking" className="rounded-2xl border border-default-border bg-brand-white p-4 text-deep-purple sm:p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 flex-1">
          <h2 id="ongoing-booking" className="flex items-center gap-2 text-sm font-bold text-royal-purple">
            <Ticket size={20} aria-hidden="true" /> Ongoing booking
          </h2>
          <p className="mt-2 font-serif text-2xl font-bold">
            {theatre?.name || (state.bookingType === "quick" ? "Quick booking" : "Private theatre")}
          </p>
          {details.length > 0 && (
            <p className="mt-1 text-sm text-secondary-text">{details.join(" · ")}</p>
          )}
          <div className="mt-5 flex flex-wrap justify-between gap-2 text-sm font-semibold">
            <span>{retry ? "Payment failed" : label}</span>
            <span>Step {index + 1} of {flow.length}</span>
          </div>
          <div className="mt-2 flex gap-1.5" aria-hidden="true">
            {flow.map(([path], i) => (
              <span key={path} className={`h-2 flex-1 rounded-full ${
                i < index ? "bg-royal-purple" : i === index ? "bg-luxury-gold" : "bg-deep-purple/10"
              }`} />
            ))}
          </div>
        </div>
        <Link href={href} className="cc-gold-button justify-center">
          {retry ? "Review and retry" : "Continue booking"}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
