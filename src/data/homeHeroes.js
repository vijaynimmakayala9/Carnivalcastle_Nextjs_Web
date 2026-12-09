const celebrationVideo =
  "https://api.carnivalcastle.com/uploads/videos/1796214739801-158690783.mp4";
const theatreImage =
  "https://api.carnivalcastle.com/uploads/theatreImg/1777372400887-DSC_0966.JPG";
const celebrationImage =
  "https://api.carnivalcastle.com/uploads/theatreImg/1760770113682-1000416699.jpg";

export const heroConfig = {
  autoPlay: true,
  duration: 7000,
  showArrows: true,
  showPagination: true,
  showProgress: true,
  showHighlights: true,
  pauseOnHover: true,
};

export const homeHeroes = [
  {
    id: "welcome",
    enabled: true,
    type: "split",
    label: "Welcome",
    eyebrow: "Carnival Castle · Hyderabad",
    badge: "Private celebration experiences",
    title: "Make your special day a",
    highlight: "royal celebration.",
    description:
      "Discover private theatre experiences in Hyderabad for birthdays, anniversaries, proposals and more. Personalise your celebration with beautiful decorations, cake and entertainment.",
    media: {
      type: "video",
      src: celebrationVideo,
      poster: "/images/a2.webp",
      alt: "Carnival Castle celebration film",
      fit: "cover",
    },
    mediaPosition: "right",
    caption: "The Royal Experience",
    festivalGreeting: true,
    duration: 10000,
    buttons: [
      {
        label: "Book Now",
        href: "/booknow",
        variant: "primary",
        icon: "booking",
      },
      {
        label: "Call to book",
        href: "tel:+918341428342",
        variant: "outline",
        icon: "phone",
      },
    ],
    secondaryLink: {
      label: "Explore our decorated theatres",
      href: "/locations",
    },
  },
  {
    id: "celebration-film",
    enabled: true,
    type: "video",
    label: "Celebration Film",
    media: {
      type: "video",
      src: celebrationVideo,
      poster: "/images/a2.webp",
      alt: "Celebration highlights at Carnival Castle",
      fit: "cover",
    },
    duration: 15000,
  },
  {
    id: "theatre-banner",
    enabled: true,
    type: "image",
    label: "Our Theatres",
    media: {
      type: "image",
      src: theatreImage,
      alt: "Explore Carnival Castle decorated private theatres",
      fit: "cover",
    },
    href: "/locations",
    duration: 6000,
  },
  {
    id: "theatre-advertisement",
    enabled: true,
    type: "image-overlay",
    label: "Private Theatres",
    eyebrow: "Your own private cinema",
    badge: "Explore our collection",
    title: "Extraordinary spaces.",
    highlight: "Unforgettable moments.",
    description:
      "Discover beautifully decorated private theatres designed for your most special celebrations.",
    media: {
      type: "image",
      src: celebrationImage,
      alt: "Beautifully decorated celebration theatre",
      fit: "cover",
    },
    alignment: "left",
    overlayOpacity: 0.65,
    duration: 7000,
    buttons: [
      { label: "Explore Theatres", href: "/locations", variant: "primary" },
      { label: "Book Now", href: "/booknow", variant: "outline" },
    ],
  },
  {
    id: "occasion-advertisement",
    enabled: true,
    type: "video-overlay",
    label: "Occasions",
    eyebrow: "Celebrate every special moment",
    badge: "Made for your memories",
    title: "Every occasion deserves",
    highlight: "something extraordinary.",
    description:
      "Birthdays, anniversaries, proposals and surprises. Make every celebration uniquely yours.",
    media: {
      type: "video",
      src: celebrationVideo,
      poster: "/images/a2.webp",
      alt: "Special occasion celebrations",
      fit: "cover",
    },
    alignment: "center",
    overlayOpacity: 0.65,
    duration: 10000,
    buttons: [
      { label: "Explore Occasions", href: "/occasions", variant: "primary" },
      { label: "View Packages", href: "/packages", variant: "outline" },
    ],
  },
  {
    id: "products-advertisement",
    enabled: true,
    type: "split",
    label: "Celebration Add-ons",
    eyebrow: "Personalise your celebration",
    badge: "Make it yours",
    title: "Little details.",
    highlight: "Beautiful celebrations.",
    description:
      "Explore celebration cakes, decorations, gifts and exciting add-ons to personalise your special day.",
    media: {
      type: "image",
      src: celebrationImage,
      alt: "Carnival Castle celebration decorations",
      fit: "cover",
    },
    mediaPosition: "left",
    caption: "The Celebration Collection",
    duration: 7000,
    buttons: [
      { label: "Explore Add-ons", href: "/addons", variant: "primary" },
      { label: "Our Services", href: "/services", variant: "outline" },
    ],
  },
  {
    id: "enquiry-advertisement",
    enabled: true,
    type: "content",
    label: "Enquiry",
    eyebrow: "Let's create something beautiful",
    badge: "Personalised celebration planning",
    title: "Your imagination.",
    highlight: "Our celebration expertise.",
    description:
      "Tell us what you have in mind. Discover how Carnival Castle can help you plan your next special occasion.",
    alignment: "center",
    background: "linear-gradient(135deg,#510A68 0%,#35094B 50%,#190529 100%)",
    duration: 7000,
    buttons: [
      { label: "Enquire Now", href: "/enquiry", variant: "primary" },
      {
        label: "Talk to Us",
        href: "tel:+918341428342",
        variant: "outline",
        icon: "phone",
      },
    ],
  },
];
