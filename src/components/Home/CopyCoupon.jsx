"use client";
import { useState, useRef, useEffect, useId } from "react";
import { Copy, CheckCircle2 } from "lucide-react";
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
      <div className="flex items-center gap-1 rounded-xl border border-dashed border-(--copy-color)/35 bg-white/85 p-1">
        <label htmlFor={inputId} className="sr-only">Coupon code</label>
        <input
          id={inputId}
          ref={inputRef}
          type="text"
          value={code}
          readOnly
          spellCheck={false}
          onFocus={(event) => event.currentTarget.select()}
          className="min-w-0 flex-1 rounded-md bg-transparent py-2 text-center font-mono text-base font-bold tracking-wide text-(--copy-color) selection:bg-(--copy-accent) focus-visible:outline-2"
        />
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? `Copied ${code}` : `Copy ${code}`}
          className={`flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--copy-color) ${
            copied ? "bg-emerald-700" : "bg-(--copy-color) hover:brightness-125"
          }`}
        >
          {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div role="status" className={failed ? "mt-2 text-center text-xs text-rose-800" : "sr-only"}>
        {failed ? "Code selected. Copy it manually." : copied ? "Coupon copied!" : ""}
      </div>
    </div>
  );
}
