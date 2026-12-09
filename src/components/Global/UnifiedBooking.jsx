"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Ticket } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { demo, occasions, theaters } from "@/data/site";
import { packages } from "@/data/packages";
import { money, totals, slotLabel } from "@/lib/booking";
import { flow, entryPatch, issues, includedIds } from "@/lib/unifiedBooking";
import { Venue, Theatre } from "./BookingVenue";
import BookingExtras from "./BookingExtras";
import BookingEstimate from "./BookingEstimate";
import RoyalBookingProgress from "./RoyalBookingProgress";
import PackageCards from "./PackageCards";
import LogoLoader from "./LogoLoader";
import { FestivalBookingAccent } from "./FestivalExperience";
import FloatingBookingBar from "./FloatingBookingBar";
import CustomerDetails from "@/components/CustomerDetails/CustomerDetails";
function scroll(id) {
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
      if (el.matches("input,select")) el.focus({ preventScroll: true });
    }
  });
}
export default function UnifiedBooking({ index }) {
  const { state, dispatch, ready } = useBooking();
  const router = useRouter();
  const [error, setError] = useState("");
  const [outcome, setOutcome] = useState("success");
  const [busy, setBusy] = useState(false);
  const applied = useRef(false);
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  useEffect(() => {
    if (!ready || applied.current) return;
    applied.current = true;
    const params = new URLSearchParams(location.search);
    if (
      index === 0 &&
      ["plan", "theatre", "occasion", "source"].some((k) => params.has(k))
    ) {
      dispatch({ type: "patch", value: entryPatch(params) });
      window.history.replaceState(window.history.state, "", "/booknow");
    }
    setCoupon(state.coupon);
    const target = params.get("focus");
    if (target) scroll(target);
    else scroll("booking-content");
  }, [ready, index, dispatch, state.coupon]);
  const patch = (value, target) => {
    dispatch({ type: "patch", value });
    setError("");
    if (target) scroll(target);
  };
  const included = includedIds(state.plan);
  const plan = packages.find((p) => p.title === state.plan);
  const total = totals(state);
  function next() {
    const missing = issues(state, index);
    if (missing.length) {
      const [label, id, step] = missing[0];
      setError("Please complete " + label + ".");
      if (step !== index) router.push(flow[step][0] + "?focus=" + id);
      else scroll(id);
      return;
    }
    if (index < 8) {
      router.push(flow[index + 1][0], { scroll: false });
      return;
    }
    if (!state.accepted) {
      setError("Accept the terms before payment.");
      scroll("terms-acceptance");
      return;
    }
    if (busy) return;
    setBusy(true);
    dispatch({ type: "patch", value: { status: outcome, accepted: true } });
    router.push("/payment-processing");
  }
  if (!ready) return <LogoLoader label="Preparing your booking" />;
  const extra = (groups) => (
    <BookingExtras
      groups={groups}
      state={state}
      dispatch={dispatch}
      included={included}
    />
  );
  const rows = [
    ["Venue", `${state.location} · ${state.date}`, 0],
    [
      "Theatre & slot",
      `${theaters.find((t) => t.slug === state.theatre)?.name || ""} · ${slotLabel(state.slot)} · ${state.guests} guests`,
      1,
    ],
    [
      "Customer details",
      [state.customer.name, state.customer.phone, state.customer.email]
        .filter(Boolean)
        .join(" · "),
      2,
    ],
    [
      "Occasion",
      [
        occasions.find((o) => o.slug === state.occasion)?.name,
        state.person,
        state.partner,
      ]
        .filter(Boolean)
        .join(" · "),
      3,
    ],
    ["Package", state.plan, 4],
    ...["cake", "food", "addon"].map((g, i) => [
      ["Cake", "Food", "Add-ons"][i],
      demo.extras
        .filter((e) => e.group === g && state.extras[e.id])
        .map((e) => `${e.name} × ${state.extras[e.id]}`)
        .join(", ") || "No additional items",
      5 + i,
    ]),
  ];
  return (
    <section
      data-no-motion
      className="cc-booking cc-unified mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8 py-3"
    >
      <RoyalBookingProgress flow={flow} index={index} />
      <FestivalBookingAccent />
      <div id="booking-content" className="cc-booking-hero">
        <div>
          <span className="cc-eyebrow">
            CARNIVAL CASTLE · STEP {index + 1} / 9
          </span>
          <h1>{flow[index][1]}</h1>
          <p>Make your celebration uniquely yours.</p>
        </div>
      </div>
      <p className="cc-demo-note">
        Booking preview only — no real availability, reservation or payment.
      </p>
      <div className="cc-booking-layout">
        <div className="cc-booking-panel royal-booking-panel rounded-2xl border border-default-border bg-brand-white p-3 space-y-4">
          {index === 0 && <Venue state={state} patch={patch} />}
          {index === 1 && <Theatre state={state} patch={patch} />}
          {index === 2 && <CustomerDetails state={state} patch={patch} />}
          {index === 3 && (
            <>
              <h2 id="occasion" className="cc-step-heading">
                Choose your occasion
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {occasions.map((o) => (
                  <button
                    key={o.slug}
                    type="button"
                    aria-pressed={state.occasion === o.slug}
                    className="cc-occasion-choice"
                    onClick={() =>
                      patch(
                        {
                          occasion: o.slug,
                          ...(state.occasion !== o.slug
                            ? { person: "", partner: "" }
                            : {}),
                        },
                        "person",
                      )
                    }
                  >
                    <img src={o.image} alt="" />
                    <b>{o.name}</b>
                    {state.occasion === o.slug && <Check size={18} />}
                  </button>
                ))}
              </div>
              <label className="cc-unified-field">
                {{
                  birthday: "Birthday person",
                  anniversary: "First partner",
                  proposals: "Partner",
                  kids: "Child",
                  "bride-to-be": "Bride",
                }[state.occasion] || "Celebration person"}{" "}
                name
                <input
                  id="person"
                  value={state.person}
                  onChange={(e) => patch({ person: e.target.value })}
                />
              </label>
              {state.occasion === "anniversary" && (
                <label className="cc-unified-field">
                  Second partner name
                  <input
                    id="partner"
                    value={state.partner}
                    onChange={(e) => patch({ partner: e.target.value })}
                  />
                </label>
              )}
            </>
          )}
          {index === 4 && (
            <>
              <PackageCards
                packages={packages}
                selectedPlan={state.plan}
                onSelect={(plan) => patch({ plan }, "package-inclusions")}
                formatPrice={(p) => `${money(demo.packages[p.title])}`}
              />
              <section id="package-inclusions" className="cc-inclusions">
                <h2 className="cc-step-heading">
                  {state.plan} package inclusions
                </h2>
                {plan?.includes.map((x) => (
                  <div key={x}>
                    <Check size={16} />
                    {x}
                  </div>
                ))}
              </section>
              <h2 className="cc-step-heading">
                Optional additional quantities
              </h2>
              <p className="text-sm">
                Included items are already covered by the package. Add only
                quantities beyond the inclusions.
              </p>
              {extra(["cake", "food", "addon"])}
            </>
          )}
          {index === 5 && extra(["cake"])}
          {index === 6 && extra(["food"])}
          {index === 7 && extra(["addon"])}
          {index === 8 && (
            <>
              <div className="cc-summary-ticket">
                <Ticket size={26} />
                <h2>Your celebration preview</h2>
              </div>
              {rows.map(([label, value, i]) => (
                <div className="cc-summary-row" key={label}>
                  <div>
                    <b>{label}</b>
                    <p>{value || "Not selected"}</p>
                  </div>
                  <Link href={flow[i][0]}>Edit</Link>
                </div>
              ))}
              <section className="cc-inclusions">
                <h2 className="cc-step-heading">Included in {state.plan}</h2>
                {plan?.includes.map((x) => (
                  <div key={x}>
                    <Check size={16} />
                    {x}
                  </div>
                ))}
              </section>
              <div className="cc-unified-field">
                <label htmlFor="coupon">Coupon code</label>
                <div className="flex gap-2">
                  <input
                    id="coupon"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                  <button
                    className="cc-gold-button"
                    onClick={() => {
                      patch({ coupon });
                      setCouponMessage(
                        coupon.trim().toUpperCase() === demo.coupon
                          ? "Demo coupon applied"
                          : coupon.trim()
                            ? "Invalid demo coupon"
                            : "Coupon removed",
                      );
                    }}
                  >
                    Apply
                  </button>
                </div>
                <p role="status">{couponMessage}</p>
              </div>
              <label className="cc-unified-field">
                Simulated payment outcome
                <select
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value)}
                >
                  <option value="success">Success</option>
                  <option value="fail">Failure</option>
                </select>
              </label>
              <div id="terms-acceptance" className="cc-terms">
                <label>
                  <input
                    type="checkbox"
                    checked={state.accepted}
                    onChange={(e) => patch({ accepted: e.target.checked })}
                  />{" "}
                  I have reviewed my booking and agree to the terms.
                </label>
                <div>
                  <Link href="/terms" target="_blank">
                    Terms & conditions
                  </Link>{" "}
                  ·{" "}
                  <Link href="/refund-policy" target="_blank">
                    Refund policy
                  </Link>{" "}
                  ·{" "}
                  <Link href="/privacy-policy" target="_blank">
                    Privacy policy
                  </Link>
                </div>
              </div>
            </>
          )}
          {error && (
            <p role="alert" className="cc-demo-note">
              {error}
            </p>
          )}
        </div>
        <BookingEstimate state={state} />
      </div>
      <FloatingBookingBar
        total={total}
        index={index}
        flow={flow}
        disabled={busy || (index === 8 && !state.accepted)}
        onContinue={next}
      />
    </section>
  );
}
