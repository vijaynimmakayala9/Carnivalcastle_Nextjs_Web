// Core brand colours stay fixed. Preview accents describe existing decorative effects only.
// Add approved local dates to the schedule below.
export const festivalThemes = {
  royal: {
    navigation: { dark: "#26083F", mid: "#510A68", accent: "#D7B64B" },
    label: "Royal Classic",
    message: "Private theatre celebrations · Hyderabad",
    motif: "crown",
    previewDescription: "Signature royal atmosphere",
    previewAccents: ["bg-royal-purple", "bg-luxury-gold", "bg-light-gold"],
  },
  sankranti: {
    navigation: { dark: "#432353", mid: "#963E32", accent: "#EE8159" },
    label: "Sankranti",
    message: "Celebrate Sankranti with Carnival Castle",
    motif: "kite",
    previewDescription: "Flying kites & harvest artwork",
    previewAccents: ["bg-luxury-gold", "bg-[#EE8159]", "bg-[#91C9E2]"],
  },
  holi: {
    navigation: { dark: "#510A68", mid: "#9D245D", accent: "#F64C89" },
    label: "Holi",
    message: "Celebrate the colours of Holi",
    motif: "splash",
    previewDescription: "Gulal clouds & colour sprinkles",
    previewAccents: ["bg-[#F64C89]", "bg-[#F9C846]", "bg-[#49D9C0]"],
  },
  ugadi: {
    navigation: { dark: "#263D25", mid: "#46692C", accent: "#A7C86B" },
    label: "Ugadi",
    message: "Celebrate new beginnings this Ugadi",
    motif: "leaves",
    previewDescription: "Fruit rain & mango-leaf toran",
    previewAccents: ["bg-[#83AA55]", "bg-luxury-gold", "bg-light-gold"],
  },
  eid: {
    navigation: { dark: "#122B37", mid: "#225849", accent: "#EBD58A" },
    label: "Eid",
    message: "Eid Mubarak · Celebrate together",
    motif: "moon",
    previewDescription: "Crescents & glowing lanterns",
    previewAccents: ["bg-deep-purple", "bg-light-gold", "bg-brand-white"],
  },
  ganesh: {
    navigation: { dark: "#562333", mid: "#9C491B", accent: "#FFB044" },
    label: "Ganesh Chaturthi",
    message: "Celebrate Ganesh Chaturthi",
    motif: "modak",
    previewDescription: "Modaks & floral showers",
    previewAccents: ["bg-[#FFB044]", "bg-luxury-gold", "bg-light-gold"],
  },
  dussehra: {
    navigation: { dark: "#4A123F", mid: "#88361C", accent: "#FFB044" },
    label: "Dussehra",
    message: "Celebrate the joy of Dussehra",
    motif: "lotus",
    previewDescription: "Temple arches, bells & petals",
    previewAccents: ["bg-[#FFB044]", "bg-[#D675A5]", "bg-luxury-gold"],
  },
  diwali: {
    navigation: { dark: "#26083F", mid: "#7A3818", accent: "#FFBA4D" },
    label: "Diwali",
    message: "Light up your celebrations this Diwali",
    motif: "diya",
    previewDescription: "Diyas & golden sparkles",
    previewAccents: ["bg-[#FFBA4D]", "bg-light-gold", "bg-luxury-gold"],
  },
  christmas: {
    navigation: { dark: "#17382D", mid: "#416C4B", accent: "#EBD58A" },
    label: "Christmas",
    message: "Celebrate the magic of Christmas",
    motif: "snow",
    previewDescription: "Snowfall & pine garlands",
    previewAccents: ["bg-brand-white", "bg-[#437052]", "bg-light-gold"],
  },
  rakhi: {
    navigation: { dark: "#4D184E", mid: "#922C62", accent: "#D675A5" },
    label: "Raksha Bandhan",
    message: "Celebrate the bond of Raksha Bandhan",
    motif: "rakhi",
    previewDescription: "Festive threads & ribbons",
    previewAccents: ["bg-[#D675A5]", "bg-luxury-gold", "bg-light-gold"],
  },
  valentines: {
    navigation: { dark: "#4D1237", mid: "#922A55", accent: "#F6A1C1" },
    label: "Valentine’s Day",
    message: "Celebrate love together",
    motif: "heart",
    previewDescription: "Hearts & rose petals",
    previewAccents: ["bg-[#F6A1C1]", "bg-[#D675A5]", "bg-luxury-gold"],
  },
  newyear: {
    navigation: { dark: "#26083F", mid: "#50337F", accent: "#C58AF2" },
    label: "New Year",
    message: "Celebrate a sparkling New Year",
    motif: "firework",
    previewDescription: "Confetti & firework sparkles",
    previewAccents: ["bg-luxury-gold", "bg-brand-white", "bg-[#C58AF2]"],
  },
};
export const festivalConfig = {
  defaultTheme: "royal",
  fixedTheme: null, // Set to 'diwali', 'christmas', etc. to override the schedule.
  allowPreview: true, // Set false to hide the visitor-facing theme selector.
  timezone: "Asia/Kolkata",
  schedule: [
    // Add business-approved inclusive date ranges (YYYY-MM-DD), for example:
    // {theme:'christmas', start:'2026-12-20', end:'2026-12-26'},
    // No festival dates are assumed in the default configuration.
  ],
};
export function localDateKey(date, timezone = "Asia/Kolkata") {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = (name) => parts.find((p) => p.type === name).value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}
export function resolveFestivalTheme(
  date = new Date(),
  config = festivalConfig,
) {
  const valid = (key) =>
    typeof key === "string" && Object.hasOwn(festivalThemes, key);
  if (valid(config.fixedTheme)) return config.fixedTheme;
  const day = localDateKey(date, config.timezone);
  const current = (config.schedule || []).find(
    (entry) => valid(entry.theme) && entry.start <= day && day <= entry.end,
  );
  return (
    current?.theme ||
    (valid(config.defaultTheme) ? config.defaultTheme : "royal")
  );
}
