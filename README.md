# Carnival Castle — Next.js Frontend

A responsive website for Carnival Castle's private theatre celebrations in Hyderabad, built with Next.js App Router, React, JavaScript and Tailwind CSS. The project combines theatre discovery, celebration packages, occasion and service pages, festival experiences and a unified nine-step booking journey.

> **Project status:** Frontend-only implementation using sample business data. Booking, pricing, availability, customer profiles and payment outcomes are not connected to a live booking system. No real payments or reservations are processed.

## Technology stack

- Next.js 16 — App Router and legacy route redirects
- React 19 — JavaScript / JSX
- Tailwind CSS 4 — responsive layouts and shared design tokens
- Lucide React and React Icons — interface icons
- React Context and sessionStorage — booking and festival state
- Node.js built-in test runner — logic and static source checks

## Getting started

### Requirements

- Node.js 20.9 or later (Node.js 22 recommended)
- npm

Extract the project ZIP and open the directory containing `package.json`.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No backend credentials or database are required for the current implementation. An internet connection is required to install dependencies and load externally hosted media. A `package-lock.json` is included; use `npm ci` for reproducible installations if the lockfile is in sync with `package.json`.

### Available commands

| Command         | Purpose                                        |
| --------------- | ---------------------------------------------- |
| `npm run dev`   | Start the development server                   |
| `npm test`      | Run Node.js logic and static checks            |
| `npm run lint`  | Run ESLint                                     |
| `npm run build` | Build the production application               |
| `npm run start` | Serve the application after a successful build |

## Website features

- Responsive desktop header, mobile navigation and festival theme selector.
- Configurable homepage hero slides, celebration video carousel, theatre collection, package cards, coupons, occasion gallery, services, booking journey, gallery, customer stories and enquiry sections.
- Theatre listing and individual theatre pages with images, theme information and direct booking entry points.
- Dynamic occasion and service detail routes.
- Shared package cards, mosaic gallery, logo loader and scroll-reveal effects.
- Public contact and WhatsApp links, profile preview, FAQs, reviews and blog routes.
- Purple and gold brand identity with festival-specific navigation colours, decorative artwork and effects.
- Metadata, canonical URLs, structured data, sitemap, robots rules and error/loading/404 screens.

## Unified booking flow

All booking steps share one `BookingContext` and use the same booking components and price calculations.

| Step                 | Route               | Purpose                                                                                    |
| -------------------- | ------------------- | ------------------------------------------------------------------------------------------ |
| 1. Venue             | `/booknow`          | Select location and date                                                                   |
| 2. Theatre & Slot    | `/bookingdetails`   | Select theatre, time slot and guest count                                                  |
| 3. Customer Details  | `/customer-details` | Customer name, mobile number and optional email                                            |
| 4. Occasion          | `/occassions`       | Occasion and celebration person's name; second partner name for anniversaries              |
| 5. Package           | `/basicplan`        | Select a plan, review inclusions and add optional extras                                   |
| 6. Cake              | `/cakescomponent`   | Choose additional cakes and quantities                                                     |
| 7. Food              | `/food`             | Choose food and beverages                                                                  |
| 8. Add-ons           | `/addonscomponent`  | Choose celebration extras                                                                  |
| 9. Summary & Payment | `/bookingsummary`   | Review selections, edit details, apply coupon, accept terms and initiate simulated payment |

### Booking behaviour

- Direct booking and entry links from theatre, occasion, package and add-on pages converge into the main flow. Recognised query parameters preselect the relevant theatre, occasion or package; add-on quantities use the shared booking state.
- Previous selections persist during navigation and reloads in the same browser tab.
- The booking records the website name, domain, booking source and entry point internally.
- Package inclusions are displayed separately; selected extra quantities are charged as additional items. The current inclusion mapping is sample configuration and must be reconciled with approved package entitlements before live use.
- The shared booking progress component tracks the nine steps. Selection actions and validation can scroll to relevant sections.
- The floating action bar displays the estimated total, expandable breakdown and Back/Continue actions. It is designed to dock at its reserved position near the end of the booking content and float again when that position moves below the viewport.
- The summary replaces the separate checkout step. Terms acceptance is required before simulated payment.
- The sample coupon `DEMO300` applies a discount of up to ₹300 under the current pricing rules.

### Compatibility routes

The old `/checkout` route redirects to `/bookingsummary`. The legacy `/comboform`, `/combooccassions`, `/comboplans` and `/combobooking` routes redirect to `/booknow`, preserving string query parameters. The original standalone components for those flows have been removed.

Payment outcome routes remain available:

- `/payment-processing`
- `/payment-success`
- `/payment-fail`

## Festival experience

The header theme selector provides twelve themes: Royal Classic, Sankranti, Holi, Ugadi, Eid, Ganesh Chaturthi, Dussehra, Diwali, Christmas, Raksha Bandhan, Valentine's Day and New Year.

Theme selection is retained in the current browser session. Festival settings control greetings, navigation colours, accents, decorative motifs and the homepage's animated festival scenes. The effects toggle and reduced-motion preferences govern applicable animations.

### Theme configuration

Edit `src/data/festivalThemes.js`:

- `defaultTheme`: fallback theme (`royal`).
- `fixedTheme`: set a theme key to force a default, or `null` for automatic scheduling.
- `allowPreview`: enable or disable visitor theme selection.
- `timezone`: `Asia/Kolkata`.
- `schedule`: approved inclusive campaign date ranges in `YYYY-MM-DD` format; the first matching range wins.

The default schedule is empty. For example, an approved Christmas campaign could be configured as:

```js
{ theme: 'christmas', start: '2026-12-20', end: '2026-12-26' }
```

This is an illustrative campaign window, not a calendar calculation.

Use `src/data/festivalDesigns.js` for visual presets, `festivalEffects.js` for decorative effects and `festivalAnimations.js` for self-contained festival animation scenes. The shared animation player is in `src/components/Global/FestivalAnimation.jsx`.

## Brand colours

| Token        | Hex       |
| ------------ | --------- |
| Royal Purple | `#510A68` |
| Deep Purple  | `#26083F` |
| Luxury Gold  | `#D7B64B` |
| Light Gold   | `#EBD58A` |

White, lavender and light surface colours complete the base design. Global Tailwind tokens and shared styles are maintained in `src/app/globals.css`.

## Project structure

```text
carnival-castle-next/
├── public/                     # Local images, videos and other static assets
├── src/
│   ├── app/                    # App Router pages, layout, metadata and styles
│   ├── components/
│   │   ├── Global/             # Shared header, footer, booking and visual components
│   │   ├── Home/               # Homepage sections
│   │   ├── CustomerDetails/    # Customer information step
│   │   ├── OurServices/        # Service listing, detail component and data
│   │   └── ...                 # Page-specific components
│   ├── context/                # Booking and festival providers
│   ├── data/                   # Business content, packages, media and festival settings
│   ├── hooks/                  # Shared hooks
│   ├── lib/                    # Pricing, validation, flow, SEO and route helpers
│   └── proxy.js                # Exact legacy-path redirects
├── tests/                      # Automated logic and static checks
├── next.config.mjs             # Next.js configuration and remote image patterns
├── package.json
├── package-lock.json
├── CLEANUP-REPORT.md           # Latest source audit
└── README.md
```

### Common configuration files

| File                                             | Responsibility                                                                             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `src/data/site.js`                               | Website identity, contact details, locations, theatres, occasions, media and sample prices |
| `src/data/theatreArtwork.js`                     | Theatre image and visual information                                                       |
| `src/data/packages.js`                           | Package definitions and inclusions                                                         |
| `src/data/homeHeroes.js`                         | Homepage hero configuration                                                                |
| `src/components/OurServices/servicesData.js`     | Service descriptions and detail-page data                                                  |
| `src/context/BookingContext.jsx`                 | Booking state and session persistence                                                      |
| `src/lib/booking.js`                             | State normalization, price calculations and validation                                     |
| `src/lib/unifiedBooking.js`                      | Nine-step flow, entry-point handling and package inclusion mapping                         |
| `src/components/Global/UnifiedBooking.jsx`       | Shared booking interface                                                                   |
| `src/components/Global/FloatingBookingBar.jsx`   | Floating-to-docked booking actions                                                         |
| `src/components/Global/BookingVenue.jsx`         | Venue and theatre selection                                                                |
| `src/components/Global/BookingExtras.jsx`        | Cake, food and extra-item selection                                                        |
| `src/components/Global/BookingEstimate.jsx`      | Booking price summary                                                                      |
| `src/components/Global/RoyalBookingProgress.jsx` | Booking breadcrumbs and step navigation                                                    |
| `src/lib/routes.js`                              | Public, booking and legacy route inventories                                               |

## SEO and routing

The cleaned project contains 37 App Router page patterns, including dynamic service, occasion, theatre and blog routes and compatibility pages. The route inventory contains 22 legacy path mappings. The sitemap uses the public route inventory and the service slugs. Transactional and incomplete content pages use indexing restrictions where configured.

- Sitemap: `/sitemap.xml`
- Robots: `/robots.txt`
- Canonical domain: `https://carnivalcastle.com` (configured in `src/data/site.js`).

Review the approved content, canonical domain and indexing settings before deployment.

## Latest cleanup and verification

The following figures come from the included `CLEANUP-REPORT.md`, not from a fresh test run for this README.

| Check                                     | Result       |
| ----------------------------------------- | ------------ |
| Source modules after cleanup              | 133          |
| Source and test modules parsed            | 144          |
| Syntax errors detected                    | 0            |
| Automated tests passed                    | 48 of 59     |
| Remaining test failures                   | 11           |
| Production build, lint and browser checks | Not verified |

The cleanup removed five obsolete Checkout/Combo components, two duplicate occasion components and Git history from the distribution ZIP. Shared components and route compatibility were retained. Public media assets were preserved to avoid breaking dynamically referenced images. The remaining failures were also present in the original uploaded project; they must be investigated before release.

The original development repository should retain its `.git` directory. It is excluded only from the distributed source archive.

## Important limitations and production readiness

- This repository does not include a live booking backend, admin application, customer account system or real payment gateway.
- Prices, coupons, slots and package inclusion mappings are sample data. Confirm real prices, theatre capacities, branch assignments, availability, taxes and package entitlements with the business.
- Customer contact information and booking selections are stored in browser `sessionStorage`. Use fictional customer information for testing. This is not a secure production customer-data store.
- Form and payment previews do not create real reservations, send real submissions or collect money. Some legal, review and blog content requires approved business copy.
- Some media is hosted externally; the website is not entirely offline.
- Verify dependency installation, lint, production build, mobile/desktop rendering, accessibility, scroll behaviour, booking navigation, media loading and performance locally. In particular, visually verify the floating booking bar's docking and mobile navigation offsets.
- Before deploying as a real booking service, integrate an authoritative backend for availability and pricing, server-side validation, secure customer-data handling, approved policies and verified payment processing. Do not treat the frontend total or payment status as authoritative.

## Maintainer

Carnival Castle — Hyderabad

Website: [carnivalcastle.com](https://carnivalcastle.com)
