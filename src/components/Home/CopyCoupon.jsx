"use client";
import { useState, useRef, useEffect, useId } from "react";
import { Copy, CheckCircle2, Sparkles } from "lucide-react";
export default function CopyCoupon({
  code = "DEMO300",
  color = "#510A68",
  accent = "#EBD58A",
}) {
  const [status, setStatus] = useState("idle");
  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const inputId = useId();
  const copied = status === "copied";
  const failed = status === "error";
  useEffect(() => {
    return () => {
      window.clearTimeout(timerRef.current);
    };
  }, []);
  async function handleCopy() {
    window.clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
      timerRef.current = window.setTimeout(() => {
        setStatus("idle");
      }, 3000);
    } catch {
      setStatus("error");
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }
  return (
    <div
      style={{ "--copy-color": color, "--copy-accent": accent }}
      className="w-full min-w-0"
    >
      {/* Coupon Code */}
      <div
        className={`
          relative overflow-hidden
          rounded-xl border-2 border-dashed
          bg-white/85 px-3 py-3
          transition-all duration-300
          ${copied ? "border-emerald-500 bg-emerald-50" : "border-[var(--copy-color)]/30"}
        `}
      >
        <label
          htmlFor={inputId}
          className="block text-center text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--copy-color)]"
        >
          Your coupon code
        </label>
        <input
          id={inputId}
          ref={inputRef}
          type="text"
          value={code}
          readOnly
          spellCheck={false}
          onFocus={(event) => event.currentTarget.select()}
          className="mt-1.5 w-full min-w-0 cursor-text rounded-md bg-transparent py-1 text-center font-mono text-[clamp(1.15rem,5vw,1.6rem)] font-extrabold tracking-[0.12em] text-[var(--copy-color)] outline-none selection:bg-[var(--copy-accent)] focus-visible:ring-2 focus-visible:ring-[var(--copy-color)]"
        />
        <Sparkles
          aria-hidden="true"
          size={13}
          className="pointer-events-none absolute bottom-3 left-2 text-[var(--copy-color)]/25"
        />
        <Sparkles
          aria-hidden="true"
          size={13}
          className="pointer-events-none absolute bottom-3 right-2 text-[var(--copy-color)]/25"
        />
      </div>
      {/* Copy Button */}
      <button
        type="button"
        onClick={handleCopy}
        className={`
          group/copy relative isolate
          mt-3 flex min-h-12 w-full
          cursor-pointer items-center
          justify-center gap-2
          overflow-hidden rounded-xl
          px-3 py-3 text-sm
          font-bold text-white shadow-md
          transition-colors duration-300
          motion-safe:active:scale-[0.98]
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[var(--copy-color)]
          ${copied ? "bg-emerald-600 hover:bg-emerald-700" : "bg-[var(--copy-color)] hover:brightness-110"}
        `}
      >
        {/* Animated Button Shine */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-full top-0 -z-10 h-full w-1/2 skew-x-[-20deg] bg-linear-to-r from-transparent via-white/20 to-transparent transition-[left] duration-700 group-hover/copy:left-[150%] motion-reduce:hidden"
        />
        {copied ? (
          <CheckCircle2 size={19} className="shrink-0" />
        ) : (
          <Copy size={17} className="shrink-0" />
        )}
        <span>{copied ? "Coupon copied!" : "Copy coupon code"}</span>
      </button>
      {/* Copy Feedback */}
      <div
        role="status"
        aria-live="polite"
        className="mt-2 flex min-h-5 items-center justify-center"
      >
        {copied ? (
          <p className="text-[11px] font-semibold text-emerald-700">
            Successfully copied!
          </p>
        ) : failed ? (
          <p className="text-[11px] font-medium text-rose-700">
            Code selected. Copy it manually.
          </p>
        ) : (
          <p className="text-[10px] text-[var(--copy-color)]/75">
            Tap to copy your voucher
          </p>
        )}
      </div>
    </div>
  );
}
