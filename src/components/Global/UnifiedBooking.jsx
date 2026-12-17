"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Ticket, ChevronDown } from "lucide-react";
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
import BookingDiscounts from "./BookingDiscounts";
import { activeOffer } from "@/lib/bookingPromotions";
import { findOffer } from "@/data/bookingOffers";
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
  const [expanded, setExpanded] = useState(-1);
  const [entryNotice, setEntryNotice] = useState("");
  const quick = index === flow.length - 1 && state.bookingType === "quick";
  const offer = activeOffer(state);
  const configuredOffer = findOffer(state.offerId);
  useEffect(() => {
    if (!ready || applied.current) return;
    applied.current = true;
    const params = new URLSearchParams(location.search);
    if (
      index === flow.length - 1 &&
      ["plan", "theatre", "occasion", "source", "offer", "coupon"].some((k) =>
        params.has(k),
      )
    ) {
      const value = entryPatch(params);
      if (params.has("offer") && !value.offerId)
        setEntryNotice(
          "This offer is no longer available. Choose remaining details to continue.",
        );
      dispatch({
        type: "entry",
        value: {
          ...value,
          ...(params.get("source") === "addons"
            ? { extras: state.extras }
            : {}),
        },
      });
      window.history.replaceState(window.history.state, "", "/bookingsummary");
      setExpanded(-1);
    } else if (index === 0 && state.status === "success") {
      dispatch({ type: "reset" });
    } else if (index === 0 && state.bookingType === "quick") {
      dispatch({
        type: "patch",
        value: {
          bookingType: "normal",
          offerId: "",
          coupon: "",
          rewardPoints: 0,
          referral: "",
          entryPoint: "direct",
          entryPage: "/booknow",
        },
      });
    }
    dispatch({ type: "bookingStep", index });
    if (params.get("rewards") === "1") scroll("booking-discounts");
    else scroll(params.get("focus") || "booking-content");
  }, [ready, index, dispatch, state]);
  const patch = (value, target) => {
    const locked = configuredOffer?.lockFields || [];
    const nextValue = { ...value };
    for (const k of locked) {
      if (Object.hasOwn(nextValue, k) && nextValue[k] !== state[k]) {
        if (k === "slot" && nextValue[k] === "") delete nextValue[k];
        else {
          setError(
            "This selection is part of your offer. Remove the offer to change it.",
          );
          return;
        }
      }
    }
    dispatch({ type: "patch", value: nextValue });
    setError("");
    if (target) scroll(target);
  };
  useEffect(() => {
    if (ready && quick && expanded === -1)
      setExpanded(issues(state, flow.length - 1)[0]?.[2] ?? -2);
  }, [ready, quick, expanded, state]);
  const included = includedIds(state.plan);
  const plan = packages.find((p) => p.title === state.plan);
  const total = totals(state);
  function next() {
    const missing = issues(state, index);
    if (missing.length) {
      const [label, id, step] = missing[0];
      setError("Please complete " + label + ".");
      if (quick) {
        setExpanded(step);
        requestAnimationFrame(() => scroll(id));
      } else if (step !== index && index !== flow.length - 1)
        router.push(flow[step][0] + "?focus=" + id);
      else if (step !== index) router.push(flow[step][0] + "?focus=" + id);
      else scroll(id);
      return;
    }
    if (index < flow.length - 1) {
      router.push(flow[index + 1][0], { scroll: false });
      return;
    }
    if (!state.accepted) {
      setError("Accept the terms before payment.");
      scroll("terms-acceptance");
      return;
    }
    if (busy || state.status === "success") return;
    if (state.offerId && !offer) {
      setError(
        "This offer is no longer eligible. Remove it before continuing.",
      );
      scroll("booking-content");
      return;
    }
    setBusy(true);
    dispatch({
      type: "patch",
      value: {
        status: outcome,
        accepted: true,
        paymentId: crypto.randomUUID(),
      },
    });
    router.push("/payment-processing");
  }
  if (!ready) return <LogoLoader label="Preparing your booking" />;
  if (state.status === "success" && index === flow.length - 1)
    return (
      <section className="mx-auto max-w-2xl p-4 space-y-3">
        <div className="cc-booking-hero">
          <Ticket size={32} />
          <div>
            <h1>Booking preview completed</h1>
            <p>No real payment or reservation was made.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/payment-success" className="cc-gold-button">
            View status
          </Link>
          <Link href="/profile" className="cc-profile-tab">
            My rewards
          </Link>
          <button
            className="cc-gold-button"
            onClick={() => {
              dispatch({ type: "reset" });
              router.push("/booknow");
            }}
          >
            Start a new booking
          </button>
        </div>
      </section>
    );
  const extra = (groups) => (
    <BookingExtras
      groups={groups}
      state={state}
      dispatch={dispatch}
      included={included}
    />
  );
  const rows = [
    ["Venue", [state.location, state.date].filter(Boolean).join(" · "), 0],
    [
      "Theatre & slot",
      [
        theaters.find((t) => t.slug === state.theatre)?.name,
        slotLabel(state.slot, state.offerId),
        `${state.guests} guests`,
      ]
        .filter(Boolean)
        .join(" · "),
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
    ...["cake", "addon"].map((g, i) => [
      ["Cake", "Add-ons"][i],
      demo.extras
        .filter((e) => e.group === g && state.extras[e.id])
        .map((e) => `${e.name} × ${state.extras[e.id]}`)
        .join(", ") || "No additional items",
      5 + i,
    ]),
  ];
  const renderStep = (i) => {
    if (i === 0)
      return (
        <Venue
          state={state}
          patch={patch}
          locked={configuredOffer?.lockFields || []}
        />
      );
    if (i === 1)
      return (
        <Theatre
          state={state}
          patch={patch}
          locked={configuredOffer?.lockFields || []}
        />
      );
    if (i === 2) return <CustomerDetails state={state} patch={patch} />;
    if (i === 3)
      return (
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
      );
    if (i === 4)
      return (
        <>
          <PackageCards
            packages={packages}
            selectedPlan={state.plan}
            onSelect={(plan) => patch({ plan }, "package-inclusions")}
            lockedPlan={
              configuredOffer?.lockFields?.includes("plan")
                ? state.plan
                : undefined
            }
            formatPrice={(p) => `${money(demo.packages[p.title])}`}
          />
          <section id="package-inclusions" className="cc-inclusions">
            <h2 className="cc-step-heading">{state.plan} package inclusions</h2>
            {plan?.includes.map((x) => (
              <div key={x}>
                <Check size={16} />
                {x}
              </div>
            ))}
          </section>
          <h2 className="cc-step-heading">Optional additional quantities</h2>
          <p className="text-sm">
            Included items are already covered by the package. Add only
            quantities beyond the inclusions.
          </p>
          {extra(["cake", "addon"])}
        </>
      );
    if (i === 5) return extra(["cake"]);
    if (i === 6) return extra(["addon"]);
    return null;
  };
  const firstIncomplete = issues(state, flow.length - 1)[0]?.[2];
  const openStep = expanded === -1 ? firstIncomplete : expanded;
  const finishSection = (i) => {
    const missing = issues(state, i).find((x) => x[2] === i);
    if (missing) {
      setError("Please complete " + missing[0] + ".");
      scroll(missing[1]);
      return;
    }
    setError("");
    const next = i + 1;
    setExpanded(next < flow.length - 1 ? next : -2);
    requestAnimationFrame(() =>
      scroll(
        next < flow.length - 1 ? "quick-section-" + next : "booking-discounts",
      ),
    );
  };
  return (
    <section
      data-no-motion
      className="cc-booking cc-unified mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8 py-3"
    >
      {quick ? (
        <nav
          aria-label="Booking breadcrumb"
          className="mb-2 text-sm font-semibold text-royal-purple"
        >
          <Link href="/">Home</Link> / Quick Booking / Summary
        </nav>
      ) : (
        <RoyalBookingProgress flow={flow} index={index} />
      )}
      <FestivalBookingAccent />
      <div id="booking-content" className="cc-booking-hero">
        <div>
          <span className="cc-eyebrow">
            CARNIVAL CASTLE ·{" "}
            {quick ? "QUICK BOOKING" : `STEP ${index + 1} / ${flow.length}`}
          </span>
          <h1>{quick ? "Complete your celebration" : flow[index][1]}</h1>
          <p>Make your celebration uniquely yours.</p>
        </div>
      </div>
      <p className="cc-demo-note">
        Booking preview only — no real availability, reservation or payment.
      </p>
      {entryNotice && (
        <p role="status" className="cc-demo-note">
          {entryNotice}
        </p>
      )}
      {state.offerId && (
        <div className="cc-offer-banner">
          <div>
            <b>{configuredOffer?.title || "Selected offer"}</b>
            <p>
              {offer
                ? offer.price != null
                  ? `${money(offer.price)} · ${offer.priceAppliesTo === "theatre-package" ? "Theatre + package" : offer.priceAppliesTo}`
                  : "Promotional selections applied"
                : "Offer no longer eligible"}
            </p>
            <small>
              {configuredOffer?.lockFields?.length
                ? "Offer selections are locked. Remove the offer to change them."
                : ""}
            </small>
          </div>
          <button
            className="cc-gold-button"
            onClick={() => patch({ offerId: "", coupon: "" })}
          >
            Remove offer
          </button>
        </div>
      )}
      <div className="cc-booking-layout">
        <div className="cc-booking-panel royal-booking-panel rounded-2xl border border-default-border bg-brand-white p-3 space-y-4">
          {index < flow.length - 1 && renderStep(index)}
          {index === flow.length - 1 && (
            <>
              <div className="cc-summary-ticket">
                <Ticket size={26} />
                <h2>Your celebration preview</h2>
              </div>
              {rows.map(([label, value, i]) =>
                quick ? (
                  <section
                    id={"quick-section-" + i}
                    key={label}
                    className="cc-quick-section"
                  >
                    <button
                      className="cc-quick-toggle"
                      type="button"
                      aria-expanded={openStep === i}
                      onClick={() => setExpanded(openStep === i ? -2 : i)}
                    >
                      <span>
                        <b>{label}</b>
                        <small>{value || "Not selected"}</small>
                      </span>
                      <ChevronDown size={20} />
                    </button>
                    {openStep === i && (
                      <div className="cc-quick-body space-y-3">
                        {renderStep(i)}
                        <button
                          type="button"
                          className="cc-gold-button"
                          onClick={() => finishSection(i)}
                        >
                          Save & continue <Check size={16} />
                        </button>
                      </div>
                    )}
                  </section>
                ) : (
                  <div className="cc-summary-row" key={label}>
                    <div>
                      <b>{label}</b>
                      <p>{value || "Not selected"}</p>
                    </div>
                    <Link href={flow[i][0]}>Edit</Link>
                  </div>
                ),
              )}
              <section className="cc-inclusions">
                <h2 className="cc-step-heading">Included in {state.plan}</h2>
                {plan?.includes.map((x) => (
                  <div key={x}>
                    <Check size={16} />
                    {x}
                  </div>
                ))}
              </section>
              <BookingDiscounts state={state} patch={patch} />
              {!state.accountId && (
                <p className="text-xs">
                  Want to earn points?{" "}
                  <Link
                    className="underline"
                    href="/login?return=booking&earn=1"
                  >
                    Sign in with WhatsApp
                  </Link>{" "}
                  and return to this booking.
                </p>
              )}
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
        disabled={busy || state.status === "success"}
        onContinue={next}
        backHref={quick ? "/" : undefined}
      />
    </section>
  );
}
