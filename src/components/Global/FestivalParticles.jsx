"use client";
import { useEffect, useRef, useState } from "react";
import { useFestival } from "@/context/FestivalContext";
import {
  effectFor,
  particleLimit,
  makeParticle,
  advanceParticle,
} from "@/data/festivalEffects";
import { FestivalStage } from "./FestivalArtwork";
const reducedQuery = "(prefers-reduced-motion: reduce)";
function drawParticle(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  ctx.globalAlpha = Math.max(0, Math.min(p.burst ? 0.8 : 0.65, p.life));
  ctx.scale(p.size / 18, p.size / 18);
  ctx.fillStyle = p.color;
  ctx.strokeStyle = p.color;
  ctx.lineWidth = 1.5;
  const path = (d, fill = true) => {
    const shape = new Path2D(d);
    if (fill) ctx.fill(shape);
    else ctx.stroke(shape);
  };
  switch (p.kind) {
    case "powder": {
      const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 23);
      g.addColorStop(0, p.color + "CC");
      g.addColorStop(0.45, p.color + "80");
      g.addColorStop(1, p.color + "00");
      ctx.fillStyle = g;
      ctx.fillRect(-23, -23, 46, 46);
      break;
    }
    case "mango":
      ctx.fillStyle = "#E9B64C";
      path("M-9 -10C-18 2 -8 19 5 15 18 11 18 -4 7 -12Q0 -16 -9 -10Z");
      ctx.fillStyle = "#70954C";
      path("M1 -12Q12 -27 20 -15Q10 -9 1 -12Z");
      break;
    case "coconut":
      ctx.fillStyle = "#9D6942";
      ctx.beginPath();
      ctx.ellipse(0, 0, 12, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#D7B64B";
      path("M-3 -12Q-8 0 -3 12M3 -12Q10 0 3 12", false);
      break;
    case "banana":
      ctx.fillStyle = "#EBD58A";
      path("M-15 -12Q-13 14 16 4Q10 20 -7 16Q-24 10 -15 -12Z");
      break;
    case "leaf":
      ctx.fillStyle = "#83AA55";
      path("M0 -16Q20 -8 0 18Q-20 -8 0 -16Z");
      ctx.strokeStyle = "#D7B64B";
      path("M0 -11V14", false);
      break;
    case "petal":
      path("M0 -16Q18 -10 7 8L0 15-7 8Q-18 -10 0 -16Z");
      break;
    case "lotus":
      path(
        "M0 12Q-19 8 -17 -8Q-5 -6 0 12Q-10 -5 0 -18Q10 -5 0 12Q5 -6 17 -8Q19 8 0 12Z",
      );
      break;
    case "snow":
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        path("M0 0V-15M-4 -10 0 -6 4 -10", false);
        ctx.restore();
      }
      break;
    case "kite":
      path("M0 -18 13 0 0 18-13 0Z");
      ctx.strokeStyle = "#EBD58A";
      path("M0 -18V18M-13 0H13M0 18q-10 8 0 16", false);
      break;
    case "crescent":
      path("M6 -14A15 15 0 1 0 12 11A15 15 0 0 1 6 -14Z");
      break;
    case "modak":
      ctx.fillStyle = "#EBD58A";
      path("M0 -17C-3 -6 -15 0 -13 10Q0 20 13 10C15 0 3 -6 0 -17Z");
      ctx.strokeStyle = "#B68C32";
      path("M0 -10V12M-5 -2Q-9 5 -5 11M5 -2Q9 5 5 11", false);
      break;
    case "ornament":
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#EBD58A";
      path("M-5 -11V-16H5V-11M-10 0H10", false);
      break;
    case "heart":
      path("M0 15-12 2C-22 -12 -5 -18 0 -5 5 -18 22 -12 12 2Z");
      break;
    case "ribbon":
      ctx.fillRect(-13, -3, 26, 6);
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "confetti":
      ctx.fillRect(-4, -9, 8, 18);
      break;
    default:
      path("M0 -15 3 -3 15 0 3 3 0 15-3 3-15 0-3 -3Z");
  }
  ctx.restore();
}
export default function FestivalParticles({ home = false }) {
  const { active, effects, festive } = useFestival();
  const config = effectFor(active);
  const canvas = useRef(null),
    host = useRef(null),
    burst = useRef(null);
  const [litTheme, setLitTheme] = useState(null);
  const [notice, setNotice] = useState(null);
  const lit = litTheme === active;
  const message = notice?.theme === active ? notice.text : "";
  useEffect(() => {
    if (!config || !effects || !home) return;
    const el = canvas.current,
      box = host.current,
      ctx = el?.getContext("2d");
    if (!ctx || !box) return;
    const parent = box.parentElement;
    const media = matchMedia(reducedQuery);
    let width = 1,
      height = 1,
      particles = [],
      frame = 0,
      last = 0,
      spawn = 0,
      visible = true,
      pointerAt = 0,
      rect;
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };
    const clear = () => {
      stop();
      particles = [];
      ctx.clearRect(0, 0, width, height);
    };
    function resize() {
      rect = box.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const d = Math.min(devicePixelRatio || 1, 1.5);
      el.width = Math.ceil(width * d);
      el.height = Math.ceil(height * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      particles = particles.slice(0, particleLimit(width));
    }
    const allowed = () => visible && !document.hidden && !media.matches;
    function tick(t) {
      frame = 0;
      if (!allowed()) return;
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      spawn += dt;
      if (spawn > 0.17 && particles.length < particleLimit(width)) {
        particles.push(makeParticle(config, width, height));
        spawn = 0;
      }
      ctx.clearRect(0, 0, width, height);
      particles = particles.filter(
        (p) => p.life > 0 && p.y < height + 40 && p.x > -50 && p.x < width + 50,
      );
      for (const p of particles) {
        advanceParticle(p, dt);
        drawParticle(ctx, p);
      }
      frame = requestAnimationFrame(tick);
    }
    // callback identity is kept stable; scheduling never updates React state.
    function start() {
      if (!frame && allowed()) frame = requestAnimationFrame(tick);
    }
    function addBurst(x = width * 0.55, y = height * 0.55, count = 26) {
      if (!allowed()) return;
      const cap = particleLimit(width);
      particles = particles.slice(0, Math.max(0, cap - count));
      for (let i = 0; i < Math.min(count, cap); i++)
        particles.push(
          makeParticle(config, width, height, { x, y, burst: true }),
        );
      start();
    }
    burst.current = () => addBurst();
    function pointer(e) {
      if (
        active !== "holi" ||
        e.pointerType !== "mouse" ||
        !allowed() ||
        !matchMedia("(hover:hover) and (pointer:fine)").matches
      )
        return;
      if (e.timeStamp - pointerAt < 90) return;
      pointerAt = e.timeStamp;
      rect = box.getBoundingClientRect();
      if (particles.length < particleLimit(width))
        particles.push(
          makeParticle(config, width, height, {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            burst: true,
          }),
        );
    }
    function sync() {
      if (allowed()) start();
      else clear();
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(box);
    parent?.addEventListener("pointermove", pointer);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    start();
    return () => {
      clear();
      burst.current = null;
      ro.disconnect();
      io.disconnect();
      parent?.removeEventListener("pointermove", pointer);
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [active, config, effects, home]);
  if (!festive || !config) return null;
  function celebrate() {
    if (active === "diwali" || active === "eid") setLitTheme(active);
    burst.current?.();
    setNotice({
      theme: active,
      text:
        active === "diwali"
          ? "The festive lamps are lit."
          : active === "eid"
            ? "The festive lanterns are glowing."
            : `${config.detail} — happy celebrations!`,
    });
  }
  return (
    <>
      <div
        ref={host}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <FestivalStage
          lit={!home || !effects || !["diwali", "eid"].includes(active) || lit}
        />
        {home && (
          <canvas
            ref={canvas}
            className="pointer-events-none absolute inset-0 size-full opacity-80"
          />
        )}
      </div>
      {home && effects && (
        <div className="absolute bottom-3 right-3 z-20 sm:bottom-5 sm:right-5">
          <button
            type="button"
            onClick={celebrate}
            className="rounded-full border border-light-gold/70 bg-deep-purple/95 px-4 py-2 text-xs font-semibold text-light-gold shadow-md hover:bg-royal-purple focus-visible:outline-2 focus-visible:outline-light-gold"
          >
            {config.action}
          </button>
          <span role="status" className="sr-only">
            {message}
          </span>
        </div>
      )}
    </>
  );
}
