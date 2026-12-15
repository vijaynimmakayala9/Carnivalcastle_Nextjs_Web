// All scenes are self-contained HTML files under public/animations.
export const pageAnimationConfig = {
  enabled: true,
  oncePerSession: false,
  showSkip: true,
};
export const pageAnimations = {
  occasions: {
    birthday: {
      enabled: true,
      src: "/animations/occasions/birthday.html",
      duration: 10000,
      version: 2,
      title: "Birthday celebration",
    },
    anniversary: {
      enabled: true,
      src: "/animations/occasions/anniversary.html",
      duration: 9500,
      version: 2,
      title: "Anniversary celebration",
    },
    proposals: {
      enabled: true,
      src: "/animations/occasions/proposals.html",
      duration: 10000,
      version: 2,
      title: "Proposal celebration",
    },
    kids: {
      enabled: true,
      src: "/animations/occasions/kids.html",
      duration: 9500,
      version: 2,
      title: "Kids celebration",
    },
    "bride-to-be": {
      enabled: true,
      src: "/animations/occasions/bride-to-be.html",
      duration: 9500,
      version: 2,
      title: "Bride-to-be celebration",
    },
  },
  services: {
    screening: {
      enabled: true,
      src: "/animations/services/screening.html",
      duration: 8500,
      version: 2,
      title: "Private screening",
    },
    photography: {
      enabled: true,
      src: "/animations/services/photography.html",
      duration: 8500,
      version: 2,
      title: "Photography",
    },
    "food-beverages": {
      enabled: true,
      src: "/animations/services/food-beverages.html",
      duration: 8000,
      version: 2,
      title: "Food and beverages",
    },
    celebrations: {
      enabled: true,
      src: "/animations/services/celebrations.html",
      duration: 10000,
      version: 2,
      title: "Celebration services",
    },
    cakes: {
      enabled: true,
      src: "/animations/services/cakes.html",
      duration: 9500,
      version: 2,
      title: "Cake decorating",
    },
    bouquets: {
      enabled: true,
      src: "/animations/services/bouquets.html",
      duration: 9000,
      version: 2,
      title: "Bouquet arranging",
    },
  },
};
export function getPageAnimation(category, slug) {
  if (!Object.hasOwn(pageAnimations, category)) return null;
  const entries = pageAnimations[category];
  return Object.hasOwn(entries, slug) ? entries[slug] : null;
}
