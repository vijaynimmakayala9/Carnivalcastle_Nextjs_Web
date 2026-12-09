"use client";
import { useEffect, useRef } from "react";
import { useFestival } from "@/context/FestivalContext";
import FestivalParticles from "./FestivalParticles";
import { FestivalScene } from "./FestivalExperience";
const query =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
function useMotion(ref, mode, strength, themeKey) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = matchMedia(query);
    let frame = 0,
      rect,
      active = false,
      visible = true,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    const nodes = Array.from(el.querySelectorAll("[data-depth]"));
    const target = el.querySelector("[data-motion-target]");
    const light = el.querySelector("[data-spotlight]");
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      active = false;
      x = y = tx = ty = 0;
      nodes.forEach((n) => n.style.removeProperty("transform"));
      target?.style.removeProperty("transform");
      if (light) {
        light.style.removeProperty("transform");
        light.style.removeProperty("opacity");
      }
    }
    function tick() {
      frame = 0;
      if (!mq.matches || document.hidden || !visible) {
        reset();
        return;
      }
      x += (tx - x) * 0.15;
      y += (ty - y) * 0.15;
      if (mode === "hero") {
        nodes.forEach((n) => {
          const d = Number(n.dataset.depth);
          n.style.transform = `translate3d(${x * d * strength}px,${y * d * strength}px,0)`;
        });
        if (light) {
          light.style.transform = `translate3d(${((x + 1) * (rect?.width || 0)) / 2 - 150}px,${((y + 1) * (rect?.height || 0)) / 2 - 150}px,0)`;
          light.style.opacity = active ? "0.18" : "0";
        }
      }
      if (target && mode === "tilt")
        target.style.transform = `perspective(1000px) rotateX(${-y * strength}deg) rotateY(${x * strength}deg)`;
      if (target && mode === "magnetic")
        target.style.transform = `translate3d(${x * strength}px,${y * strength}px,0)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.002)
        frame = requestAnimationFrame(tick);
      else if (!active) reset();
    }
    function start() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function enter(e) {
      if (!mq.matches || e.pointerType === "touch" || !visible) return;
      rect = el.getBoundingClientRect();
      active = true;
      move(e);
    }
    function move(e) {
      if (!active || !mq.matches || e.pointerType === "touch") return;
      rect = el.getBoundingClientRect();
      tx = clamp(
        ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
        -1,
        1,
      );
      ty = clamp(
        ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1,
        -1,
        1,
      );
      start();
    }
    function leave() {
      active = false;
      tx = ty = 0;
      start();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) reset();
    });
    observer.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
    mq.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      observer.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
      mq.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, [ref, mode, strength, themeKey]);
}
export function MouseParallax({ children, home = false }) {
  const ref = useRef(null);
  const { active, design } = useFestival();
  useMotion(ref, "hero", 22, active);
  return (
    <div
      ref={ref}
      className={
        "relative isolate overflow-hidden bg-deep-purple text-white-text " +
        design.hero
      }
    >
      <FestivalScene dark reactive />
      <FestivalParticles home={home} />
      <div
        aria-hidden="true"
        data-depth="-0.5"
        className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full border border-light-gold/25"
      />
      <div
        aria-hidden="true"
        data-depth="-1"
        className="pointer-events-none absolute -right-20 bottom-0 size-72 rounded-full border border-light-gold/20"
      />
      <div
        aria-hidden="true"
        data-depth="0.7"
        className="pointer-events-none absolute left-[12%] top-[23%] size-3 rotate-45 bg-luxury-gold/70"
      />
      <div
        aria-hidden="true"
        data-depth="1"
        className="pointer-events-none absolute right-[12%] bottom-[18%] size-4 rotate-45 border border-light-gold"
      />
      <div
        aria-hidden="true"
        data-spotlight
        className="pointer-events-none absolute left-0 top-0 size-[300px] rounded-full bg-[radial-gradient(circle,var(--color-luxury-gold),transparent_70%)] opacity-0 transition-opacity duration-300"
      />
      <div className={"relative z-10 " + (home ? "pb-8" : "")}>{children}</div>
    </div>
  );
}
export function TiltCard({ children }) {
  const ref = useRef(null);
  useMotion(ref, "tilt", 5);
  return (
    <div ref={ref} className="h-full">
      <div
        data-motion-target
        className="h-full motion-safe:transition-shadow hover:shadow-xl rounded-2xl"
      >
        {children}
      </div>
    </div>
  );
}
export function MagneticButton({ children }) {
  const ref = useRef(null);
  useMotion(ref, "magnetic", 7);
  return (
    <span ref={ref} className="inline-flex">
      <span data-motion-target className="inline-flex items-center gap-2">
        {children}
      </span>
    </span>
  );
}
export function CursorFollower() {
  const ring = useRef(null);
  const orbit = useRef(null);
  const dot = useRef(null);
  const spotlight = useRef(null);
  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const r = ring.current;
    const o = orbit.current;
    const d = dot.current;
    const s = spotlight.current;
    if (!r || !o || !d || !s) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let scale = 1;
    let targetScale = 1;
    let spotlightScale = 0.5;
    let targetSpotlightScale = 0.5;
    let shown = false;
    let mode = "normal";

    // Hide all cursor elements

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      shown = false;
      mode = "normal";
      r.style.opacity = "0";
      d.style.opacity = "0";
      s.style.opacity = "0";
      o.style.animationPlayState = "paused";
    }

    // Render smooth cursor position

    function render() {
      r.style.transform = `
        translate3d(${x}px, ${y}px, 0)
        translate(-50%, -50%)
        scale(${scale})
      `;
      d.style.transform = `
        translate3d(${tx}px, ${ty}px, 0)
        translate(-50%, -50%)
        scale(${mode === "interactive" ? 0.65 : 1})
      `;
      s.style.transform = `
        translate3d(${x}px, ${y}px, 0)
        translate(-50%, -50%)
        scale(${spotlightScale})
      `;
    }

    // Smooth animation loop

    function tick() {
      frame = 0;
      const isHeading = mode === "h1" || mode === "h2";
      const speed = isHeading ? 0.35 : 0.18;
      x += (tx - x) * speed;
      y += (ty - y) * speed;
      scale += (targetScale - scale) * 0.18;
      spotlightScale += (targetSpotlightScale - spotlightScale) * 0.22;
      render();
      const moving = Math.abs(tx - x) + Math.abs(ty - y) > 0.1;
      const scaling =
        Math.abs(targetScale - scale) > 0.001 ||
        Math.abs(targetSpotlightScale - spotlightScale) > 0.001;
      if (moving || scaling) {
        frame = requestAnimationFrame(tick);
      }
    }

    // Detect cursor mode

    function updateTarget(target) {
      if (
        !mq.matches ||
        document.hidden ||
        !target ||
        target.closest?.(
          "input, textarea, select, video, iframe, [contenteditable='true'], [data-no-motion]",
        )
      ) {
        hide();
        return;
      }
      const heading = target.closest?.("h1, h2, [data-cursor-spotlight]");
      const interactive = target.closest?.(
        "a, button, [role='button'], [data-cursor-hover]",
      );
      const previousMode = mode;
      if (heading) {
        mode = heading.tagName === "H1" ? "h1" : "h2";
      } else if (interactive) {
        mode = "interactive";
      } else {
        mode = "normal";
      }
      if (!shown) {
        x = tx;
        y = ty;
        scale = 1;
        spotlightScale = 0.5;
      }
      shown = true;

      // H1 - Large inverse spotlight

      if (mode === "h1") {
        targetScale = 1;
        targetSpotlightScale = 1; // 66px

        r.style.opacity = "0";
        d.style.opacity = "0";
        s.style.opacity = "1";
        o.style.animationPlayState = "paused";
      }

      // H2 - Medium inverse spotlight
      else if (mode === "h2") {
        targetScale = 1;
        targetSpotlightScale = 49 / 66; // 49px

        r.style.opacity = "0";
        d.style.opacity = "0";
        s.style.opacity = "1";
        o.style.animationPlayState = "paused";
      }

      // Links and buttons - Expanded golden halo
      else if (mode === "interactive") {
        targetScale = 40 / 24; // 40px
        targetSpotlightScale = 0.4;
        r.style.opacity = "1";
        d.style.opacity = "1";
        s.style.opacity = "0";
        r.style.borderColor = "var(--cursor-gold, #D7B64B)";
        r.style.backgroundColor = "rgba(215, 182, 75, 0.12)";
        r.style.boxShadow = `
          0 0 25px rgba(215, 182, 75, 0.35),
          inset 0 0 15px rgba(215, 182, 75, 0.15)
        `;
        o.style.animationPlayState = "running";
      }

      // Normal luxury gold cursor
      else {
        targetScale = 1;
        targetSpotlightScale = 0.4;
        r.style.opacity = "0.95";
        d.style.opacity = "1";
        s.style.opacity = "0";
        r.style.borderColor = "var(--cursor-gold, #D7B64B)";
        r.style.backgroundColor = "rgba(215, 182, 75, 0.04)";
        r.style.boxShadow = `
          0 0 18px rgba(215, 182, 75, 0.25),
          inset 0 0 8px rgba(215, 182, 75, 0.08)
        `;
        o.style.animationPlayState = "running";
      }

      // Keep the spotlight aligned when entering headings

      if (previousMode !== mode && (mode === "h1" || mode === "h2")) {
        x = tx;
        y = ty;
      }
      render();
      if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    }

    // Pointer movement

    function move(e) {
      if (!mq.matches || e.pointerType === "touch" || document.hidden) {
        hide();
        return;
      }
      tx = e.clientX;
      ty = e.clientY;
      updateTarget(e.target);
    }

    // Recalculate cursor mode while scrolling

    function handleScroll() {
      if (!shown) return;
      updateTarget(document.elementFromPoint(tx, ty));
    }

    // Event listeners

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("pointercancel", hide);
    window.addEventListener("blur", hide);
    mq.addEventListener("change", hide);
    document.addEventListener("visibilitychange", hide);

    // Cleanup

    return () => {
      hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("scroll", handleScroll, true);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointercancel", hide);
      window.removeEventListener("blur", hide);
      mq.removeEventListener("change", hide);
      document.removeEventListener("visibilitychange", hide);
    };
  }, []);
  return (
    <>
      {/* Luxury Golden Cursor Ring */}
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] size-[42px] rounded-full border border-luxury-gold opacity-0 will-change-transform transition-[opacity,background-color,border-color,box-shadow] duration-200 motion-reduce:hidden"
      >
        {/* Rotating Golden Orbit */}
        <div
          ref={orbit}
          className="absolute inset-0 animate-[spin_5s_linear_infinite] rounded-full"
          style={{ animationPlayState: "paused" }}
        >
          {/* Top Golden Sparkle */}
          <span className="absolute -top-1 left-1/2 size-[4px] -translate-x-1/2 rounded-full bg-light-gold shadow-[0_0_10px_#EBD58A]" />
          {/* Bottom Golden Sparkle */}
          <span className="absolute -bottom-0.5 left-1/2 size-[3px] -translate-x-1/2 rounded-full bg-luxury-gold shadow-[0_0_8px_#D7B64B]" />
          {/* Inner Decorative Ring */}
          <span className="absolute inset-[3px] rounded-full border border-dashed border-luxury-gold/40" />
        </div>
      </div>
      {/* Golden Centre Dot */}
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] size-[8px] rounded-full bg-light-gold opacity-0 shadow-[0_0_8px_#D7B64B,0_0_16px_#EBD58A] transition-opacity duration-150 will-change-transform motion-reduce:hidden"
      />
      {/* H1 / H2 Inverse Spotlight */}
      <div
        ref={spotlight}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] size-[66px] rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-150 will-change-transform motion-reduce:hidden"
      />
    </>
  );
}
