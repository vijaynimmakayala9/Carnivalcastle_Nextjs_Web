"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useFestival } from "@/context/FestivalContext";
import { getPageAnimation, pageAnimationConfig } from "@/data/pageAnimations";

const played = new Set();
const prefix = "cc-page-animation:";
function hasPlayed(id) {
  if (played.has(id)) return true;
  try {
    return sessionStorage.getItem(prefix + id) === "1";
  } catch {
    return false;
  }
}
function markPlayed(id) {
  played.add(id);
  try {
    sessionStorage.setItem(prefix + id, "1");
  } catch {}
}
function effectsDisabled() {
  try {
    return sessionStorage.getItem("cc-festival-effects") === "off";
  } catch {
    return false;
  }
}

export default function PageEntryAnimation({ category, slug }) {
  const { effects } = useFestival();
  const animation = getPageAnimation(category, slug);
  const id = `${category}/${slug}:v${animation?.version || 1}`;
  const src = animation?.src;
  const enabled = Boolean(
    effects && pageAnimationConfig.enabled && animation?.enabled && src,
  );
  const duration = Math.min(
    10000,
    Math.max(5000, Number(animation?.duration) || 7000),
  );
  const once = animation?.oncePerSession ?? pageAnimationConfig.oncePerSession;
  const showSkip = animation?.showSkip ?? pageAnimationConfig.showSkip;
  const [run, setRun] = useState(null);

  useEffect(() => {
    if (!enabled || effectsDisabled() || (once && hasPlayed(id))) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false,
      started = false,
      loaded = false,
      stopped = false,
      frame = 0,
      timer = 0;
    const stop = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      if (!disposed) setRun(null);
    };
    const onLoad = () => {
      if (disposed || stopped || loaded) return;
      loaded = true;
      if (once) markPlayed(id);
      clearTimeout(timer);
      timer = window.setTimeout(stop, duration);
    };
    const skip = () => {
      if (once) markPlayed(id);
      stop();
    };
    const start = () => {
      if (
        disposed ||
        stopped ||
        started ||
        document.hidden ||
        motion.matches ||
        effectsDisabled() ||
        (once && hasPlayed(id))
      )
        return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (
          disposed ||
          stopped ||
          started ||
          document.hidden ||
          motion.matches ||
          effectsDisabled() ||
          (once && hasPlayed(id))
        )
          return;
        started = true;
        setRun({ id, src, onLoad, stop, skip });
        // Fail closed if a local file fails to load; no permanent overlay.
        timer = window.setTimeout(stop, 2000);
      });
    };
    const onPreference = () => {
      if (document.hidden || motion.matches) {
        if (started) stop();
        else cancelAnimationFrame(frame);
      } else start();
    };
    start();
    motion.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", onPreference);
    return () => {
      disposed = true;
      stopped = true;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      motion.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", onPreference);
      setRun(null);
    };
  }, [enabled, id, src, duration, once]);

  if (!enabled || !run || run.id !== id || run.src !== src) return null;
  return createPortal(
    <div
      data-no-reveal
      data-no-motion
      className="pointer-events-none fixed inset-0 z-[45] overflow-hidden"
    >
      <div
        aria-hidden="true"
        inert
        className="pointer-events-none absolute inset-0"
      >
        <iframe
          title={animation.title + " decorative animation"}
          aria-hidden="true"
          tabIndex={-1}
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          src={`${run.src}?duration=${duration}`}
          onLoad={run.onLoad}
          onError={run.stop}
          className="pointer-events-none absolute inset-0 block size-full border-0 bg-transparent"
        />
      </div>
      {showSkip && (
        <button
          type="button"
          onClick={run.skip}
          aria-label="Skip page animation"
          className="pointer-events-auto absolute bottom-[calc(88px+env(safe-area-inset-bottom))] left-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-luxury-gold bg-deep-purple px-4 text-xs font-semibold text-white shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-luxury-gold xl:bottom-5 xl:left-5"
        >
          <X size={16} aria-hidden="true" /> Skip animation
        </button>
      )}
    </div>,
    document.body,
  );
}
