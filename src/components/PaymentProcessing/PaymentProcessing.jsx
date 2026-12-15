"use client";
import { useBooking } from "@/context/BookingContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { FestivalBookingAccent } from "@/components/Global/FestivalExperience";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
export default function PaymentProcessing() {
  const stage = "payment-processing";
  const { state, dispatch, ready } = useBooking();
  const router = useRouter();
  useEffect(() => {
    if (stage !== "payment-processing" || !ready) return;
    if (state.status === "success") dispatch({ type: "settle" });
    const t = setTimeout(
      () =>
        router.replace(
          state.status === "success"
            ? "/payment-success"
            : state.status === "fail"
              ? "/payment-fail"
              : "/bookingsummary",
        ),
      900,
    );
    return () => clearTimeout(t);
  }, [stage, ready, state.status, router, dispatch]);
  const valid =
    ready &&
    ((stage === "payment-success" && state.status === "success") ||
      (stage === "payment-fail" && state.status === "fail"));
  return (
    <section data-no-motion className="mx-auto max-w-2xl px-5 py-4">
      <nav
        aria-label="Booking breadcrumb"
        className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-royal-purple"
      >
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/bookingsummary">Booking summary</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Payment status</span>
      </nav>
      <FestivalBookingAccent />
      <div
        className={
          "cc-status royal-document rounded-2xl border border-default-border bg-brand-white p-3 shadow-sm" +
          " space-y-3 text-center"
        }
      >
        {stage === "payment-processing" ? (
          <>
            <div className="mx-auto size-12 rounded-full border-4 border-light-lavender border-t-royal-purple motion-safe:animate-spin" />
            <h1 className="font-serif text-3xl font-bold">
              Processing payment simulation
            </h1>
            <p role="status">No real payment is being processed.</p>
          </>
        ) : (
          <>
            <CheckCircle
              className="mx-auto text-royal-purple motion-safe:animate-[cc-pop_.5s_ease-out]"
              size={42}
            />
            <h1 className="font-serif text-3xl font-bold">
              {valid
                ? stage === "payment-success"
                  ? "Payment simulation completed"
                  : "Simulated payment failed"
                : "No matching payment preview found"}
            </h1>
            <p className="text-secondary-text">
              No real booking, transaction or reservation has been created.
            </p>
            {valid && stage === "payment-success" && (
              <p className="font-bold">Preview reference: CASTLE-DEMO</p>
            )}
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/bookingsummary"
                className={
                  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-royal-purple text-white-text hover:bg-deep-purple"
                }
              >
                Return to booking summary
              </Link>
              <Link
                href="/"
                onClick={() => dispatch({ type: "reset" })}
                className={
                  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold"
                }
              >
                Return home
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
