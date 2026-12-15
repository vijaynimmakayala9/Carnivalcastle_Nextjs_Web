// Illustrative campaign configuration. Replace with approved server-side campaigns before launch.
export const bookingOffers = [
  {
    id: "iris-session",
    title: "Iris celebration session",
    enabled: true,
    fields: {
      theatre: "iris-theatre",
      date: "2026-12-20",
      slot: "9:00 AM-12:00 PM",
      plan: "Standard",
    },
    lockFields: ["theatre", "date", "slot", "plan"],
    price: 1999,
    priceAppliesTo: "theatre-package",
    allowCoupon: false,
    allowRewards: false,
    allowReferral: false,
  },
  {
    id: "birthday-celebration",
    title: "Birthday celebration",
    enabled: true,
    fields: { occasion: "birthday" },
    coupon: "BDAY500",
    lockFields: [],
  },
  {
    id: "special-package",
    title: "Special celebration package",
    enabled: true,
    fields: { plan: "Special" },
    lockFields: [],
  },
  {
    id: "anniversary-combo",
    title: "Iris anniversary celebration",
    enabled: true,
    fields: {
      theatre: "iris-theatre",
      occasion: "anniversary",
      plan: "Special",
    },
    coupon: "IRIS100",
    lockFields: [],
  },
  {
    id: "iris-coupon",
    title: "Iris Theatre exclusive",
    enabled: true,
    fields: { theatre: "iris-theatre" },
    coupon: "IRIS100",
    lockFields: [],
  },
];
export const findOffer = (id) =>
  bookingOffers.find((o) => o.enabled && o.id === id);
