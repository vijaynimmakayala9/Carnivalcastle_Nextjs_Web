import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const read = (path) => readFileSync(path, "utf8");
test("one site-wide viewport observer handles entry, focus, motion preferences and route content", () => {
  const layout = read("src/app/layout.jsx"),
    source = read("src/components/Global/ScrollReveal.jsx");
  assert.equal((layout.match(/<ScrollReveal \/>/g) || []).length, 1);
  for (const token of [
    "IntersectionObserver",
    "entry.isIntersecting",
    "observer.unobserve(node)",
    "MutationObserver",
    "focusin",
    "animationend",
    "prefers-reduced-motion",
    "observer.disconnect()",
    "mutations.disconnect()",
    "rect.top < window.innerHeight",
  ])
    assert.ok(source.includes(token), token);
});
test("reveal is opt-in and booking progress, loader and form steps are not delayed", () => {
  const bookingDirs = [
    "BookNow",
    "BookingDetails",
    "Occassions",
    "BasicPlan",
    "CakesComponent",
    "Food",
    "AddOnsComponent",
    "BookingSummary",
    "AddOns",
    "CustomerDetails",
  ];
  for (const dir of bookingDirs)
    for (const file of readdirSync(`src/components/${dir}`).filter((file) =>
      file.endsWith(".jsx"),
    ))
      assert.doesNotMatch(
        read(`src/components/${dir}/${file}`),
        /data-scroll-reveal/,
      );
  assert.match(
    read("src/components/Home/HomeTheatres.jsx"),
    /data-scroll-reveal/,
  );
  assert.match(
    read("src/components/Home/HomeOccasions.jsx"),
    /data-scroll-reveal/,
  );
  assert.match(
    read("src/components/Global/PackageCards.jsx"),
    /data-scroll-reveal=\{onSelect \? undefined/,
  );
});
test("heavy video nodes are mounted near the viewport; gallery painting is deferred without hiding the page", () => {
  const hook = read("src/hooks/useNearViewport.js"),
    video = read("src/components/Home/HomeCelebrationVideos.jsx"),
    gallery = read("src/components/Global/Gallery.jsx"),
    css = read("src/app/globals.css");
  assert.match(hook, /400px 0px/);
  assert.match(hook, /setNear\(true\)/);
  assert.match(video, /nearViewport && distance <= 1 \? <video/);
  assert.match(video, /nearViewport, \]/);
  assert.match(gallery, /data-lazy-paint/);
  assert.match(css, /content-visibility:auto/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /cc-scroll-reveal-fade/);
  assert.match(css, /cc-scroll-reveal-up/);
});
