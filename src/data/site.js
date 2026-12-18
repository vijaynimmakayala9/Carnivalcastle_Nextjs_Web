export const site = {
  name: "Carnival Castle",
  url: "https://carnivalcastle.com",
  phone: "+918341428342",
  instagram: "https://www.instagram.com/carnival_castle_hyderabad/",
  whatsapp: "https://wa.me/918341428342",
};
export const locations = [
  { name: "Gachibowli", map: "https://maps.app.goo.gl/KYY6HgE3JeCoeTwx5" },
  {
    name: "Kondapur - Premium Theatres",
    map: "https://maps.app.goo.gl/pVvS2FTLun3fKMXs5",
  },
  { name: "Miyapur", map: "https://maps.app.goo.gl/s64nEX9Crtqr7MyN7" },
];
export const occasions = [
  {
    slug: "birthday",
    name: "Birthday",
    description:
      "Personalise your birthday celebration with a private theatre, decorations and cake.",
    image: "/images/m1.webp",
  },
  {
    slug: "anniversary",
    name: "Anniversary",
    description:
      "Celebrate your journey together in a private celebration space.",
    image: "/images/bgs.webp",
  },
  {
    slug: "proposals",
    name: "Proposals",
    description:
      "Plan a memorable proposal with a private setting and personalised decor.",
    image: "/images/bgs.webp",
  },
  {
    slug: "bride-to-be",
    name: "Bride to be",
    description:
      "Bring your friends together for a special pre-wedding celebration.",
    image: "/images/a2.webp",
  },
  {
    slug: "kids",
    name: "Kids birthday",
    description:
      "Make their special day memorable with themed decorations and fun.",
    image: "/images/m3.webp",
  },
];
export const theaters = [
  "Joy Theatre",
  "Royal Theatre",
  "Amora Theatre",
  "Iris Theatre",
  "Galaxy Theatre",
  "Bloom Theatre",
  "Couple Cove Theatre",
  "Lilac Theatre",
  "Radiant Theatre",
  "Lyra",
  "Carnival Den",
  "Vibe Theatre",
].map((name) => ({ name, slug: name.toLowerCase().replaceAll(" ", "-") }));
export const gallery = Array.from(
  { length: 6 },
  (_, i) => `/images/m${i + 1}.webp`,
);
export const videos = [
  { title: "Private theatres", src: "/videos/Private_Theatres.mp4" },
  { title: "Kids birthday", src: "/videos/Kids_Birthday.mp4" },
  {
    title: "Little bundle of joy",
    src: "/videos/Little_bundle_of_joy_Svojass.mp4",
  },
  { title: "Car entry", src: "/videos/Car_Entry.mp4" },
];
export const videoTestimonials = {
  home: [
    { title: "A celebration reveal", src: "/videos/Private_Theatres.mp4", tag: "Private theatre", customer: "Carnival Castle guest", location: "Hyderabad", occasion: "Private celebration" },
    { title: "A magical birthday", src: "/videos/Kids_Birthday.mp4", tag: "Kids celebration", customer: "Carnival Castle guest", location: "Hyderabad", occasion: "Kids birthday" },
    { title: "Joy for the little one", src: "/videos/Little_bundle_of_joy_Svojass.mp4", tag: "Family moments", customer: "Carnival Castle guest", location: "Hyderabad", occasion: "Family celebration" },
    { title: "The grand entrance", src: "/videos/Car_Entry.mp4", tag: "Surprise entry", customer: "Carnival Castle guest", location: "Hyderabad", occasion: "Surprise celebration" },
  ],
  birthday: [
    { title: "Birthday celebration", src: "/videos/Kids_Birthday.mp4", tag: "Birthday moments" },
    { title: "Grand surprise entry", src: "/videos/Car_Entry.mp4", tag: "Special reveal" },
  ],
  kids: [
    { title: "Kids birthday joy", src: "/videos/Kids_Birthday.mp4", tag: "Kids party" },
    { title: "A little bundle of joy", src: "/videos/Little_bundle_of_joy_Svojass.mp4", tag: "Family celebration" },
  ],
  anniversary: [
    { title: "An intimate celebration", src: "/videos/Private_Theatres.mp4", tag: "Anniversary" },
    { title: "A memorable entrance", src: "/videos/Car_Entry.mp4", tag: "Romantic reveal" },
  ],
  proposals: [
    { title: "The big question", src: "/videos/Private_Theatres.mp4", tag: "Proposal" },
    { title: "A perfect surprise", src: "/videos/Car_Entry.mp4", tag: "Surprise moment" },
  ],
  "bride-to-be": [
    { title: "Bride-to-be celebration", src: "/videos/Private_Theatres.mp4", tag: "Pre-wedding" },
    { title: "Joyful family moments", src: "/videos/Little_bundle_of_joy_Svojass.mp4", tag: "Celebrate together" },
  ],
};
export const services = [
  {
    name: "Screening",
    description: "Private theatre entertainment",
    href: "/services#screening",
  },
  {
    name: "Photography",
    description: "Capture your celebration",
    href: "/services#photography",
  },
  {
    name: "Food & beverages",
    description: "Food options for your celebration",
    href: "/services#food-beverages",
  },
  {
    name: "Celebrations",
    description: "Personalised occasions and celebration decor",
    href: "/services#celebrations",
  },
  {
    name: "Cakes",
    description: "Custom celebration cakes",
    href: "/services#cakes",
  },
  {
    name: "Bouquets",
    description: "Personalise your celebration",
    href: "/services#bouquets",
  },
];
export const demo = {
  slots: [
    "9:00 AM-12:00 PM",
    "12:30 PM-3:30 PM",
    "4:00 PM-7:00 PM",
    "7:30 PM-10:30 PM",
  ],
  base: 1499,
  packages: { Standard: 699, Special: 1299, Premium: 1999 },
  extras: [
    { id: "cake", name: "Regular cake", group: "cake", price: 499 },
    { id: "custom-cake", name: "Custom cake", group: "cake", price: 799 },
    { id: "bouquet", name: "Rose bouquet", group: "addon", price: 399 },
    { id: "photo", name: "Photography", group: "addon", price: 599 },
    { id: "fog", name: "Fog entry", group: "addon", price: 299 },
  ],
  coupon: "DEMO300",
  discount: 300,
};
