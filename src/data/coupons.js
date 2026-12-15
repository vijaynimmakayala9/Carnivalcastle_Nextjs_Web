// Illustrative values, not approved offers. Rules are conjunctive across fields.
export const coupons = [
  { code: "DEMO300", title: "Celebration Gift", amount: 300 },
  {
    code: "BDAY500",
    title: "Birthday Special",
    amount: 500,
    fields: { occasion: "birthday" },
  },
  {
    code: "LOVE10",
    title: "Couple Special",
    percent: 10,
    fields: { occasion: ["anniversary", "proposals"] },
  },
  {
    code: "ROYAL700",
    title: "Royal Celebration",
    amount: 700,
    fields: { plan: "Premium" },
  },
  { code: "FEST15", title: "Festival Surprise", percent: 15, enabled: false }, // enable with approved validity dates
  {
    code: "IRIS100",
    title: "Iris Theatre Exclusive",
    amount: 100,
    fields: { theatre: "iris-theatre" },
  },
];
