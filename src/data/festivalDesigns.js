// Static Tailwind classes: no generated class names, external assets or additional CSS.
// All themes stay within the approved Carnival Castle brand palette.
export const festivalDesigns = {
  royal: {
    layout: "royal",
    headline: "Celebrate like royalty",
    line: "",
    hero: "bg-linear-to-br from-deep-purple via-royal-purple to-deep-purple",
    surface: "bg-light-surface",
    stripe: "bg-luxury-gold",
    pattern: "rings",
  },
  sankranti: {
    layout: "kite",
    headline: "Let your celebrations soar",
    line: "Kites, togetherness and joyful moments",
    hero: "bg-linear-to-tr from-deep-purple via-royal-purple to-deep-purple",
    surface: "bg-light-lavender",
    stripe: "bg-linear-to-r from-royal-purple via-light-gold to-royal-purple",
    pattern: "diagonal",
  },
  holi: {
    layout: "splash",
    headline: "Make memories in every shade of joy",
    line: "Celebrate the colours of togetherness",
    hero: "bg-radial-[at_75%_25%] from-royal-purple via-royal-purple to-deep-purple",
    surface: "bg-light-lavender",
    stripe: "bg-linear-to-r from-royal-purple via-light-gold to-deep-purple",
    pattern: "scatter",
  },
  ugadi: {
    layout: "leaves",
    headline: "Celebrate a beautiful new beginning",
    line: "New beginnings, new memories",
    hero: "bg-linear-to-b from-royal-purple to-deep-purple",
    surface: "bg-light-surface",
    stripe: "bg-linear-to-r from-light-gold via-royal-purple to-light-gold",
    pattern: "garland",
  },
  eid: {
    layout: "moon",
    headline: "Share the joy of Eid",
    line: "A season of togetherness and gratitude",
    hero: "bg-radial-[at_80%_15%] from-royal-purple to-deep-purple",
    surface: "bg-light-surface",
    stripe: "bg-linear-to-r from-deep-purple via-light-gold to-deep-purple",
    pattern: "crescent",
  },
  ganesh: {
    layout: "modak",
    headline: "Celebrate joyful new beginnings",
    line: "Make room for cherished moments",
    hero: "bg-linear-to-br from-royal-purple via-deep-purple to-royal-purple",
    surface: "bg-light-lavender",
    stripe: "bg-linear-to-r from-light-gold via-luxury-gold to-light-gold",
    pattern: "garland",
  },
  dussehra: {
    layout: "lotus",
    headline: "Celebrate the triumph of good",
    line: "Bring your loved ones together",
    hero: "bg-linear-to-t from-royal-purple to-deep-purple",
    surface: "bg-light-surface",
    stripe: "bg-linear-to-r from-royal-purple via-luxury-gold to-royal-purple",
    pattern: "lotus",
  },
  diwali: {
    layout: "diya",
    headline: "Light up your special moments",
    line: "A festival of light, warmth and togetherness",
    hero: "bg-radial-[at_50%_100%] from-royal-purple via-deep-purple to-deep-purple",
    surface: "bg-light-lavender",
    stripe: "bg-linear-to-r from-transparent via-luxury-gold to-transparent",
    pattern: "lamps",
  },
  christmas: {
    layout: "snow",
    headline: "Make Christmas memories together",
    line: "A little festive magic for your celebration",
    hero: "bg-linear-to-br from-deep-purple via-royal-purple to-deep-purple",
    surface: "bg-light-surface",
    stripe: "bg-linear-to-r from-light-gold via-brand-white to-light-gold",
    pattern: "snowfall",
  },
  rakhi: {
    layout: "ribbon",
    headline: "Celebrate the bonds we cherish",
    line: "Togetherness and cherished memories",
    hero: "bg-linear-to-br from-deep-purple via-royal-purple to-deep-purple",
    surface: "bg-light-lavender",
    stripe: "bg-linear-to-r from-royal-purple via-light-gold to-royal-purple",
    pattern: "garland",
  },
  valentines: {
    layout: "heart",
    headline: "Make a little more room for love",
    line: "A celebration of your special connection",
    hero: "bg-radial-[at_75%_25%] from-royal-purple to-deep-purple",
    surface: "bg-light-surface",
    stripe: "bg-linear-to-r from-transparent via-luxury-gold to-transparent",
    pattern: "scatter",
  },
  newyear: {
    layout: "firework",
    headline: "A sparkling start to something special",
    line: "Raise a toast to new memories",
    hero: "bg-radial-[at_50%_0%] from-royal-purple via-deep-purple to-deep-purple",
    surface: "bg-light-lavender",
    stripe: "bg-linear-to-r from-royal-purple via-light-gold to-royal-purple",
    pattern: "fireworks",
  },
};
export function designFor(key) {
  return Object.hasOwn(festivalDesigns, key)
    ? festivalDesigns[key]
    : festivalDesigns.royal;
}
export function validPreview(key, themes) {
  return key === "auto" ||
    (typeof key === "string" && Object.hasOwn(themes, key))
    ? key
    : "auto";
}
