"use client";
import { useState } from "react";
import { FestivalBookingAccent } from "@/components/Global/FestivalExperience";
export default function EnquiryForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className={
        "royal-enquiry rounded-2xl border border-default-border bg-brand-white p-3 shadow-sm" +
        " max-w-3xl space-y-4"
      }
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        e.currentTarget.reset();
      }}
      data-no-motion
    >
      <FestivalBookingAccent />
      <p className="rounded-lg bg-light-lavender p-3 text-sm">
        Enquiry preview: no details are sent or saved. For a real enquiry, call
        Carnival Castle.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold">
          Name
          <input
            className={
              "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
            }
            name="name"
            required
            autoComplete="off"
            maxLength={80}
          />
        </label>
        <label className="space-y-2 text-sm font-semibold">
          Phone
          <input
            className={
              "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
            }
            name="phone"
            type="tel"
            required
            pattern="[+0-9 ()-]{10,18}"
            autoComplete="off"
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
            autoComplete="off"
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
        />
      </label>
      <button
        className={
          "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold"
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
