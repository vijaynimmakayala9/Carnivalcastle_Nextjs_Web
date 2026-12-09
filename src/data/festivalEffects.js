// Decorative colours only; the core brand palette and booking data remain unchanged.
export const festivalEffects = {
  holi: {
    items: ["powder", "powder", "confetti"],
    colors: ["#F64C89", "#F9C846", "#49D9C0", "#A886FF", "#FF8C55"],
    action: "Throw colours",
    detail: "Gulal clouds and colour sprinkles",
    surface:
      "bg-linear-to-br from-light-lavender via-brand-white to-light-gold/20",
  },
  ugadi: {
    items: ["mango", "coconut", "banana", "leaf", "petal"],
    colors: ["#EBD58A", "#D7B64B", "#83AA55"],
    action: "Shower fruits & leaves",
    detail: "Mangoes, neem leaves and harvest fruits",
    surface:
      "bg-linear-to-br from-light-surface via-brand-white to-light-gold/25",
  },
  dussehra: {
    items: ["petal", "lotus", "petal"],
    colors: ["#FFB044", "#EBD58A", "#D7B64B", "#D675A5"],
    action: "Offer a flower shower",
    detail: "Temple arches, bells, lamps and flower petals",
    surface:
      "bg-linear-to-b from-light-gold/20 via-light-lavender to-brand-white",
  },
  diwali: {
    items: ["spark", "spark", "spark"],
    colors: ["#D7B64B", "#EBD58A", "#FFFFFF"],
    action: "Light the diyas",
    detail: "Glowing lamps, lanterns and golden sparks",
    surface:
      "bg-linear-to-br from-light-gold/25 via-brand-white to-light-lavender",
  },
  christmas: {
    items: ["snow", "snow", "ornament"],
    colors: ["#FFFFFF", "#EBD58A", "#D7B64B"],
    action: "Let it snow",
    detail: "Snowfall, pine garlands and ornaments",
    surface:
      "bg-linear-to-b from-light-lavender via-brand-white to-light-surface",
  },
  sankranti: {
    items: ["kite", "kite", "leaf"],
    colors: ["#D7B64B", "#EBD58A", "#EE8159", "#91C9E2"],
    action: "Fly more kites",
    detail: "Flying kites and harvest decorations",
    surface:
      "bg-linear-to-br from-light-surface via-brand-white to-light-gold/20",
  },
  eid: {
    items: ["star", "crescent", "spark"],
    colors: ["#EBD58A", "#D7B64B", "#FFFFFF"],
    action: "Light the lanterns",
    detail: "Crescent moons, lanterns and stars",
    surface:
      "bg-linear-to-br from-light-lavender via-brand-white to-light-gold/15",
  },
  ganesh: {
    items: ["modak", "petal", "leaf"],
    colors: ["#D7B64B", "#FFB044", "#EBD58A"],
    action: "Shower flowers",
    detail: "Modak sweets, floral garlands and warm lamps",
    surface:
      "bg-linear-to-br from-light-gold/20 via-brand-white to-light-lavender",
  },
  newyear: {
    items: ["confetti", "spark", "confetti"],
    colors: ["#D7B64B", "#EBD58A", "#FFFFFF", "#C58AF2"],
    action: "Launch confetti",
    detail: "Golden confetti and firework sparkles",
    surface:
      "bg-linear-to-br from-light-lavender via-brand-white to-light-gold/20",
  },
  rakhi: {
    items: ["ribbon", "petal", "spark"],
    colors: ["#D7B64B", "#EBD58A", "#D675A5"],
    action: "Celebrate the bond",
    detail: "Rakhi threads, ribbons and floral accents",
    surface:
      "bg-linear-to-br from-light-lavender via-brand-white to-light-gold/20",
  },
  valentines: {
    items: ["heart", "petal", "heart"],
    colors: ["#F6A1C1", "#D675A5", "#D7B64B"],
    action: "Send a heart shower",
    detail: "Rose petals, hearts and warm romantic light",
    surface:
      "bg-linear-to-br from-light-lavender via-brand-white to-light-gold/15",
  },
};
export function effectFor(theme) {
  return Object.hasOwn(festivalEffects, theme) ? festivalEffects[theme] : null;
}
export function particleLimit(width) {
  return width < 640 ? 20 : width < 1024 ? 36 : 64;
}
export function makeParticle(
  config,
  width,
  height,
  {
    x = Math.random() * width,
    y = -30,
    burst = false,
    random = Math.random,
  } = {},
) {
  const pick = (arr) => arr[Math.floor(random() * arr.length)];
  return {
    kind: pick(config.items),
    color: pick(config.colors),
    x,
    y,
    size: 8 + random() * 16,
    angle: random() * Math.PI * 2,
    spin: (random() - 0.5) * 1.4,
    vx: burst ? (random() - 0.5) * 180 : (random() - 0.5) * 22,
    vy: burst ? -35 - random() * 100 : 18 + random() * 40,
    life: burst ? 2.2 : height / 18 + 3,
    burst,
  };
}
export function advanceParticle(p, dt) {
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  if (p.burst) p.vy += 90 * dt;
  p.angle += p.spin * dt;
  p.life -= dt;
  return p;
}
