"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronUp, ChevronDown } from "lucide-react";
import { money } from "@/lib/booking";
export default function FloatingBookingBar({
  total,
  index,
  flow,
  disabled,
  onContinue,
  backHref,
}) {
  const [mounted, setMounted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [height, setHeight] = useState(88);
  const [floating, setFloating] = useState(false);
  const ref = useRef(null);
  const slot = useRef(null);
  useEffect(() => {
    setMounted(true);
  }, []);
  useEffect(() => {
    if (!mounted) return;
    let frame = 0;
    const media = window.matchMedia("(min-width:1280px)");
    const update = () => {
      frame = 0;
      if (!slot.current) return;
      const safe =
        parseFloat(
          getComputedStyle(slot.current).getPropertyValue("--cc-safe-bottom"),
        ) || 0;
      const bottom = window.innerHeight - (media.matches ? 12 : 96 + safe);
      setFloating(slot.current.getBoundingClientRect().bottom > bottom + 1);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(slot.current);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
    };
  }, [mounted]);
  useEffect(() => {
    if (!mounted || !ref.current) return;
    const bar = ref.current;
    const measure = () =>
      setHeight(Math.ceil(bar.getBoundingClientRect().height));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [mounted, floating]);
  const bar = (
    <aside
      ref={ref}
      className={`cc-floating cc-floating-portal ${floating ? "cc-action-fixed" : "cc-action-docked"}`}
      aria-label="Booking actions"
      data-no-reveal
    >
      <div className="cc-floating-inner">
        {expanded && (
          <div id="cc-floating-breakdown" className="cc-floating-breakdown">
            {[
              ["Theatre", total.base],
              ["Package", total.plan],
              ["Guests", total.guests],
              ["Extras", total.extras],
              ["Coupon", -total.couponDiscount],
              ["Reward points", -total.rewardDiscount],
              ["Referral", -total.referralDiscount],
            ].map(([label, value]) => (
              <div key={label}>
                {label}
                <b>{money(value)}</b>
              </div>
            ))}
          </div>
        )}
        <div className="cc-floating-row">
          <button
            type="button"
            className="cc-total-toggle"
            aria-expanded={expanded}
            aria-controls={expanded ? "cc-floating-breakdown" : undefined}
            onClick={() => setExpanded((x) => !x)}
          >
            <small>
              Estimated total{" "}
              {expanded ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
            </small>
            <strong>{money(total.total)}</strong>
          </button>
          <Link
            className="cc-back-button"
            href={backHref || (index ? flow[index - 1][0] : "/")}
          >
            <ArrowLeft size={16} /> Back
          </Link>
          <button
            type="button"
            className="cc-gold-button"
            disabled={disabled}
            onClick={onContinue}
          >
            {index === flow.length - 1 ? "Proceed to payment" : "Continue"}{" "}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
  return (
    <div
      ref={slot}
      className="cc-action-slot"
      style={floating ? { minHeight: height } : undefined}
    >
      {mounted && (floating ? createPortal(bar, document.body) : bar)}
    </div>
  );
}
