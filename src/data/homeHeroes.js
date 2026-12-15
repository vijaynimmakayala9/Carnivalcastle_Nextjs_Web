import { findOffer } from "./bookingOffers.js";
import { coupons } from "./coupons.js";
import { demo, occasions, theaters } from "./site.js";
import { getTheatreArtwork } from "./theatreArtwork.js";
import { packages } from "./packages.js";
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

// Promotional banners appear immediately after Welcome. Configure booking constraints
// and prices in bookingOffers.js, and discount values in coupons.js.
const irisImage = getTheatreArtwork("Iris Theatre").img;
const promoHeroes = [
  {
    id: "iris-session-offer",
    enabled: true,
    type: "image-overlay",
    label: "Iris session",
    eyebrow: "Selected-date celebration",
    badge: "Theatre + package offer",
    title: "Iris Theatre",
    media: { type: "image", src: irisImage, alt: "Iris Theatre", fit: "cover" },
    alignment: "left",
    overlayOpacity: 0.78,
    duration: 9000,
    booking: { offer: "iris-session", label: "Book this session" },
    buttons: [
      {
        label: "Explore Iris",
        href: "/theaters/iris-theatre",
        variant: "outline",
      },
    ],
  },
  {
    id: "birthday-quick",
    enabled: true,
    type: "image-overlay",
    label: "Birthday offer",
    eyebrow: "Make their day unforgettable",
    badge: "Birthday celebration",
    title: "A birthday to remember",
    media: {
      type: "image",
      src: occasions.find((o) => o.slug === "birthday").image,
      alt: "Birthday celebration decorations",
      fit: "cover",
    },
    alignment: "left",
    overlayOpacity: 0.78,
    duration: 8000,
    booking: {
      offer: "birthday-celebration",
      label: "Book birthday celebration",
    },
    buttons: [
      {
        label: "Explore birthdays",
        href: "/occasions/birthday",
        variant: "outline",
      },
    ],
  },
  {
    id: "package-quick",
    enabled: true,
    type: "split",
    label: "Special package",
    eyebrow: "The celebration collection",
    badge: "Package selection",
    title: "Make it extra special",
    media: {
      type: "image",
      src: celebrationImage,
      alt: "Celebration theatre decor",
      fit: "cover",
    },
    mediaPosition: "right",
    caption: "The Special Collection",
    duration: 8000,
    booking: { offer: "special-package", label: "Book this package" },
    buttons: [
      { label: "Compare packages", href: "/packages", variant: "outline" },
    ],
  },
  {
    id: "iris-coupon-quick",
    enabled: true,
    type: "image-overlay",
    label: "Iris coupon",
    eyebrow: "A little more celebration",
    badge: "Theatre coupon",
    title: "Celebrate at Iris Theatre",
    media: { type: "image", src: irisImage, alt: "Iris Theatre", fit: "cover" },
    alignment: "left",
    overlayOpacity: 0.78,
    duration: 8000,
    booking: { offer: "iris-coupon", label: "Book with coupon" },
    buttons: [
      {
        label: "Explore Iris",
        href: "/theaters/iris-theatre",
        variant: "outline",
      },
    ],
  },
  {
    id: "anniversary-combined",
    enabled: true,
    type: "split",
    label: "Anniversary combination",
    eyebrow: "Two hearts · One celebration",
    badge: "Theatre + occasion + package",
    title: "Celebrate your forever",
    media: {
      type: "image",
      src: irisImage,
      alt: "Iris Theatre anniversary setting",
      fit: "cover",
    },
    mediaPosition: "left",
    caption: "The Anniversary Collection",
    duration: 9000,
    booking: { offer: "anniversary-combo", label: "Book anniversary offer" },
    buttons: [
      {
        label: "Explore anniversaries",
        href: "/occasions/anniversary",
        variant: "outline",
      },
    ],
  },
];
homeHeroes.splice(1, 0, ...promoHeroes);

const rupees = (value) => `₹${Number(value).toLocaleString("en-IN")}`;
const formatDate = (date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
const validOn = (item, date) =>
  item &&
  item.enabled !== false &&
  (!item.start || date >= item.start) &&
  (!item.end || date <= item.end);

// The same configuration drives the visible advert and its booking entry point.
// Until the client knows today's Hyderabad date, omit promotional slides to avoid stale SSR offers.
export function getHomeHeroes(date = "") {
  return homeHeroes.flatMap((hero) => {
    if (hero.enabled === false) return [];
    if (!hero.booking) return [hero];
    if (!date) return [];
    const b = hero.booking;
    const offer = b.offer ? findOffer(b.offer) : null;
    if (
      b.offer &&
      (!validOn(offer, date) || (offer.fields.date && offer.fields.date < date))
    )
      return [];
    const fields = { ...b, ...(offer?.fields || {}) };
    const couponCode = offer?.coupon || b.coupon;
    const coupon = couponCode
      ? coupons.find((c) => c.code === couponCode && validOn(c, date))
      : null;
    if (couponCode && !coupon) return [];
    const theatre = theaters.find((t) => t.slug === fields.theatre);
    const occasion = occasions.find((o) => o.slug === fields.occasion);
    const plan = packages.find((p) => p.title === fields.plan);
    const query = new URLSearchParams({ source: "hero" });
    if (offer) query.set("offer", offer.id);
    else
      for (const key of ["theatre", "occasion", "plan", "coupon"])
        if (b[key]) query.set(key, b[key]);
    const href = `/bookingsummary?${query}`;
    const couponText = coupon
      ? `${coupon.amount != null ? rupees(coupon.amount) : `${coupon.percent}%`} OFF`
      : "";
    const price =
      offer?.price != null
        ? `${rupees(offer.price)}${offer.priceAppliesTo === "theatre-package" ? " theatre + package" : offer.priceAppliesTo === "package" ? " package" : " theatre"}`
        : null;
    const highlight =
      price || couponText || (plan ? `${plan.title} package` : hero.highlight);
    const details = [
      theatre && { type: "theatre", label: theatre.name },
      fields.date && { type: "date", label: formatDate(fields.date) },
      fields.slot && { type: "slot", label: fields.slot.replace("-", " – ") },
      occasion && { type: "occasion", label: occasion.name },
      plan && { type: "plan", label: `${plan.title} package` },
      coupon && { type: "coupon", label: coupon.code },
    ].filter(Boolean);
    const description =
      offer?.id === "anniversary-combo"
        ? `${[theatre?.name, occasion?.name, plan && `${plan.title} package`].filter(Boolean).join(" · ")} preselected. ${plan?.includes.some((item) => /rose bouquet/i.test(item)) ? "Rose bouquet included in the selected package. " : ""}Complete your remaining details to confirm coupon eligibility.`
        : price
          ? "A selected-session offer. Choose the remaining booking details and any additional extras in one place."
          : coupon
            ? "Your coupon is preselected. Complete your celebration details to confirm eligibility and the final estimate."
            : plan
              ? `${plan.tag} Package estimate ${rupees(demo.packages[plan.title])}; any additional charges appear in your booking summary.`
              : hero.description;
    return [
      {
        ...hero,
        highlight,
        description,
        promo: { details, couponCode: coupon?.code },
        href,
        buttons: [
          {
            label: b.label || "Book this offer",
            href,
            variant: "primary",
            icon: "booking",
          },
          ...(hero.buttons || []),
        ],
      },
    ];
  });
}
