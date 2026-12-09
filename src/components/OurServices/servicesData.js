// Public, descriptive content only. Confirm availability and inclusions with the team.
export const serviceTitle = "Private Theatre Services in Hyderabad";

export const serviceDescription =
  "Explore private theatre screenings, photography, food and beverages, celebrations, cakes and bouquets at Carnival Castle in Hyderabad. Plan your occasion.";

export const serviceItems = [
  {
    id: "screening",
    slug: "screening",
    name: "Private Screening",
    category: "Cinema experience",
    description:
      "Enjoy a private theatre setting with your friends, family or partner. Plan the screening experience around your occasion and discuss your preferred content with our team.",
    highlights: [
      "Private theatre setting",
      "Group and couple celebrations",
      "Screening arrangements on enquiry",
    ],
    image: "/images/a2.webp",
    alt: "Decorated private theatre with red cinema seating",
    href: "/locations",
    action: "Explore theatres",
  },
  {
    id: "photography",
    slug: "photography",
    name: "Photography",
    category: "Capture the moment",
    description:
      "Keep the memories of your celebration with photography arrangements. Ask about coverage, timing and the photography options available for your chosen package.",
    highlights: [
      "Celebration photography",
      "Couple and family moments",
      "Coverage options on enquiry",
    ],
    image: "/images/m3.webp",
    alt: "Family posing together at a decorated celebration",
    href: "/gallery",
    action: "View celebration gallery",
  },
  {
    id: "food-beverages",
    slug: "food-beverages",
    name: "Food & Beverages",
    category: "Something delicious",
    description:
      "Complement your theatre celebration with snacks, refreshments and food options. Discuss your group's preferences, menu availability and dietary requirements before booking.",
    highlights: [
      "Snacks and refreshments",
      "Food options for your celebration",
      "Discuss dietary requirements",
    ],
    href: "/enquiry",
    action: "Enquire about the menu",
  },
  {
    id: "celebrations",
    slug: "celebrations",
    name: "Celebrations",
    category: "Make it special",
    description:
      "Bring your favourite people together for birthdays, anniversaries, proposals, bride-to-be parties and kids' birthdays in a private celebration space.",
    highlights: [
      "Birthdays and anniversaries",
      "Proposals and pre-wedding occasions",
      "Personalised celebration decor",
    ],
    image: "/images/m1.webp",
    alt: "Group celebrating a birthday with a cake and balloon backdrop",
    href: "/occasions/birthday",
    action: "Explore celebrations",
  },
  {
    id: "cakes",
    slug: "cakes",
    name: "Celebration Cakes",
    category: "A sweet surprise",
    description:
      "Make the cake-cutting moment part of your celebration. Ask about regular and customised cake options and confirm your preferred design, size and flavour in advance.",
    highlights: [
      "Celebration cakes",
      "Custom cake enquiries",
      "Cake-cutting moments",
    ],
    href: "/enquiry",
    action: "Enquire about cakes",
  },
  {
    id: "bouquets",
    slug: "bouquets",
    name: "Bouquets & Add-ons",
    category: "Thoughtful extras",
    description:
      "Add a personal touch to your celebration with bouquet and decoration options. Discuss the extras that suit your occasion and chosen theatre package.",
    highlights: [
      "Bouquet options",
      "Personalised touches",
      "Celebration add-on enquiries",
    ],
    href: "/enquiry",
    action: "Enquire about add-ons",
  },
];

export const serviceFAQs = [
  {
    question: "Can I combine a private screening with a celebration?",
    answer:
      "You can discuss screening and celebration arrangements together with the Carnival Castle team. Confirm the content, timing, decor and package inclusions before booking.",
  },
  {
    question: "Is photography included in every package?",
    answer:
      "Photography availability and inclusions depend on the selected package and arrangements. Ask the team to confirm coverage and any additional charges.",
  },
  {
    question: "Can I order food, beverages and a cake?",
    answer:
      "Food, beverage and cake options can be discussed as part of your celebration. Confirm the available menu, dietary requirements, cake preferences and costs before booking.",
  },
  {
    question: "Where are Carnival Castle's private theatres in Hyderabad?",
    answer:
      "Explore the Gachibowli, Kondapur and Miyapur locations listed on our Theatres page. Confirm the services and availability at your preferred location.",
  },
  {
    question: "How do I plan a celebration with multiple services?",
    answer:
      "Choose your occasion and preferred theatre, then use our enquiry page or contact the team to discuss your date, group size, screening, photography, food and other requirements.",
  },
];

// The existing service IDs are stable URL slugs. Keep original href/action for detail-page CTAs.
export const servicePath = (service) => {
  const slug =
    typeof service === "string" ? service : service?.slug || service?.id;
  return slug ? `/services/${slug}` : "/services";
};
export const getService = (slug) =>
  serviceItems.find((item) => item.slug === slug || item.id === slug);
const planning = {
  screening: {
    tagline: "Your own cinema experience",
    heading: "Plan your private screening",
    details: [
      "Choose your preferred theatre and share your group size and date.",
      "Discuss your preferred screening content and timing with the team.",
      "Confirm screening arrangements and package inclusions before booking.",
    ],
    faqIndexes: [0, 3, 4],
  },
  photography: {
    tagline: "Memories worth keeping",
    heading: "Plan your celebration photography",
    details: [
      "Tell the team which celebration moments you would like captured.",
      "Discuss photography coverage, timing and group or couple photographs.",
      "Confirm photography availability, inclusions and additional charges for your package.",
    ],
    faqIndexes: [1, 4],
  },
  "food-beverages": {
    tagline: "Refreshments for your special day",
    heading: "Plan your food and beverages",
    details: [
      "Share your group size and food preferences.",
      "Discuss available snacks, refreshments and dietary requirements.",
      "Confirm menu availability and prices with the team before booking.",
    ],
    faqIndexes: [2, 3, 4],
  },
  celebrations: {
    tagline: "Make every occasion memorable",
    heading: "Plan your personalised celebration",
    details: [
      "Choose your occasion, preferred date and location.",
      "Discuss decoration preferences, cake and other services for your group.",
      "Confirm the chosen theatre, availability and package inclusions.",
    ],
    faqIndexes: [0, 2, 4],
  },
  cakes: {
    tagline: "A sweet celebration moment",
    heading: "Plan your celebration cake",
    details: [
      "Share your preferred cake design, size and flavour.",
      "Ask the team about regular and customised cake options.",
      "Confirm availability, timing and any additional costs in advance.",
    ],
    faqIndexes: [2, 4],
  },
  bouquets: {
    tagline: "Thoughtful finishing touches",
    heading: "Personalise your celebration extras",
    details: [
      "Share your occasion and preferred bouquet or decoration style.",
      "Discuss suitable extras for your selected theatre package.",
      "Confirm available options and pricing with the team.",
    ],
    faqIndexes: [3, 4],
  },
};
export function getServiceDetails(service) {
  if (!service) return null;
  const detail = planning[service.id];
  return detail
    ? {
        ...detail,
        faqs: detail.faqIndexes
          .map((index) => serviceFAQs[index])
          .filter(Boolean),
      }
    : {
        tagline: service.category,
        heading: `Plan your ${service.name.toLowerCase()} experience`,
        details: service.highlights || [],
        faqs: serviceFAQs,
      };
}
