"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useFestival } from "@/context/FestivalContext";
import { festivalAnimations } from "@/data/festivalAnimations";
const played = new Set();
const sessionPrefix = "cc-festival-html:";
function alreadyPlayed(id) {
  if (played.has(id)) return true;
  try {
    return sessionStorage.getItem(sessionPrefix + id) === "1";
  } catch {
    return false;
  }
}
function markPlayed(id) {
  played.add(id);
  try {
    sessionStorage.setItem(sessionPrefix + id, "1");
  } catch {}
}
export function FestivalAnimationPlayer({
  id = "custom-v1",
  html = "",
  enabled = true,
  duration = 10000,
  oncePerSession = false,
  className = "",
}) {
  const [run, setRun] = useState(null);
  const milliseconds = Number(duration);
  const timeout = Number.isFinite(milliseconds)
    ? Math.min(30000, Math.max(1000, milliseconds))
    : 10000;
  useEffect(() => {
    if (!enabled || typeof html !== "string" || !html.trim()) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      timer = 0,
      started = false,
      stopped = false,
      loaded = false;
    const stop = () => {
      stopped = started;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      setRun(null);
    };
    const start = () => {
      if (
        started ||
        stopped ||
        motion.matches ||
        document.hidden ||
        (oncePerSession && alreadyPlayed(id))
      )
        return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (
          started ||
          stopped ||
          motion.matches ||
          document.hidden ||
          (oncePerSession && alreadyPlayed(id))
        )
          return;
        started = true;
        if (oncePerSession) markPlayed(id);
        setRun({
          id,
          html,
          onLoad: () => {
            if (loaded || stopped) return;
            loaded = true;
            window.clearTimeout(timer);
            timer = window.setTimeout(stop, timeout);
          },
        });
        timer = window.setTimeout(stop, timeout + 2000);
      });
    };
    const onPreference = () => {
      if (motion.matches || document.hidden) stop();
      else start();
    };
    start();
    motion.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", onPreference);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      motion.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", onPreference);
      setRun(null);
    };
  }, [id, html, enabled, timeout, oncePerSession]);
  if (!enabled || !run || run.id !== id || run.html !== html) return null;
  return createPortal(
    <div
      aria-hidden="true"
      inert
      data-no-reveal
      data-no-motion
      className={`pointer-events-none fixed inset-0 z-[45] overflow-hidden ${className}`}
    >
      <iframe
        title="Decorative festival animation"
        aria-hidden="true"
        tabIndex={-1}
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        srcDoc={run.html}
        onLoad={run.onLoad}
        className="pointer-events-none absolute inset-0 block size-full border-0 bg-transparent"
      />
    </div>,
    document.body,
  );
}
export default function FestivalAnimation() {
  const { active, festive, effects } = useFestival();
  const animation = festivalAnimations[active];
  if (!festive || !effects || !animation || animation.enabled === false)
    return null;
  return (
    <FestivalAnimationPlayer
      key={active}
      id={`${active}:${animation.version || 1}`}
      html={animation.html}
      duration={animation.duration}
      oncePerSession={animation.oncePerSession !== false}
    />
  );
}
