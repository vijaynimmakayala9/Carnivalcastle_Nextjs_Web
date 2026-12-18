"use client";
import { useState } from "react";
import { FestivalBookingAccent } from "@/components/Global/FestivalExperience";
export default function EnquiryForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className={
        "royal-enquiry w-full rounded-2xl border border-default-border bg-brand-white p-4 shadow-sm" +
        " space-y-4 sm:p-6"
      }
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        e.currentTarget.reset();
      }}
      data-no-motion
    >
      <FestivalBookingAccent />
      <p className="rounded-lg bg-light-lavender p-3 text-xs leading-5 text-secondary-text sm:text-sm">
        Enquiry preview: no details are sent or saved. For a real enquiry, call
        Carnival Castle.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold">
          Name
          <input
            className={
              "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
            }
            name="name"
            placeholder="Enter your name"
            required
            autoComplete="name"
            maxLength={80}
          />
        </label>
        <label className="space-y-2 text-sm font-semibold">
          WhatsApp Number
          <input
            className={
              "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
            }
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="Enter WhatsApp Number"
            required
            pattern="[+0-9 ()-]{10,18}"
            autoComplete="tel"
            maxLength={18}
          />
        </label>
        <label className="space-y-2 text-sm font-semibold">
          Email (optional)
          <input
            className={
              "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
            }
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
            maxLength={254}
          />
        </label>
        <label className="space-y-2 text-sm font-semibold">
          Occasion
          <select
            className={
              "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
            }
            name="occasion"
            required
          >
            <option value="">Choose occasion</option>
            {[
              "Birthday",
              "Anniversary",
              "Proposal",
              "Bride to be",
              "Kids birthday",
              "Other",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block space-y-2 text-sm font-semibold">
        Tell us about your celebration
        <textarea
          className={
            "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
          }
          name="message"
          rows={4}
          maxLength={500}
          placeholder="Share your preferred date, venue, decorations or any special requests..."
        />
      </label>
      <button
        className={
          "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold sm:w-auto"
        }
      >
        Preview enquiry
      </button>
      {sent && (
        <p role="status" className="rounded-xl bg-light-lavender p-3">
          Preview completed. No enquiry was submitted.
        </p>
      )}
    </form>
  );
}
