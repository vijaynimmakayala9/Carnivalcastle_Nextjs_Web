"use client";
import { useEffect } from "react";
const selector = "[data-scroll-reveal]";
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.getElementById("main");
    if (!root || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new WeakSet();
    const pending = new Set();
    const animated = new Set();
    const finish = (node) => {
      pending.delete(node);
      observer.unobserve(node);
      node.removeAttribute("data-reveal-active");
      animated.delete(node);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target;
          finish(node);
          if (
            motion.matches ||
            node.matches(":focus-within") ||
            !node.isConnected
          )
            continue;
          node.setAttribute("data-reveal-active", "true");
          animated.add(node);
        }
      },
      { rootMargin: "0px 0px 0px 0px", threshold: 0 },
    );
    const register = (node) => {
      if (seen.has(node)) return;
      seen.add(node);
      if (
        motion.matches ||
        node.closest("[data-no-reveal], dialog, [hidden], [inert]")
      )
        return;
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight || !rect.height) return;
      pending.add(node);
      observer.observe(node);
    };
    const scan = (node) => {
      if (!(node instanceof Element)) return;
      if (node.matches(selector)) register(node);
      node.querySelectorAll(selector).forEach(register);
    };
    const remove = (node) => {
      if (!(node instanceof Element)) return;
      if (node.matches(selector)) finish(node);
      node.querySelectorAll(selector).forEach(finish);
    };
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.removedNodes.forEach((node) => {
          if (!root.contains(node)) remove(node);
        });
        record.addedNodes.forEach(scan);
      }
    });
    const onFocus = (event) => {
      let node =
        event.target instanceof Element ? event.target.closest(selector) : null;
      while (node) {
        finish(node);
        node = node.parentElement?.closest(selector);
      }
    };
    const onEnd = (event) => {
      if (
        event.animationName.startsWith("cc-scroll-reveal") &&
        animated.has(event.target)
      )
        finish(event.target);
    };
    const onMotion = () => {
      if (motion.matches) {
        [...pending, ...animated].forEach(finish);
      }
    };
    scan(root);
    mutations.observe(root, { childList: true, subtree: true });
    root.addEventListener("focusin", onFocus);
    root.addEventListener("animationend", onEnd);
    root.addEventListener("animationcancel", onEnd);
    motion.addEventListener("change", onMotion);
    return () => {
      mutations.disconnect();
      observer.disconnect();
      [...pending, ...animated].forEach(finish);
      root.removeEventListener("focusin", onFocus);
      root.removeEventListener("animationend", onEnd);
      root.removeEventListener("animationcancel", onEnd);
      motion.removeEventListener("change", onMotion);
    };
  }, []);
  return null;
}
