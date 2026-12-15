<div align="center">

# 👑 Carnival Castle

### Private Theatre Celebrations · Hyderabad

![Animated Carnival Castle introduction](https://readme-typing-svg.demolab.com?font=Outfit&weight=600&size=22&duration=2800&pause=1000&color=D7B64B&center=true&vCenter=true&width=600&lines=Your+Celebration.+Your+Private+Cinema.;Celebrate+Every+Special+Moment;Book+From+Anywhere;Discover+Grand+Festival+Experiences)

![Next.js 16](https://img.shields.io/badge/Next.js-16-26083F?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-510A68?style=for-the-badge&logo=react&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-26083F?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ESNext-D7B64B?style=for-the-badge&logo=javascript&logoColor=26083F)
![Frontend preview](https://img.shields.io/badge/Status-Frontend_Preview-510A68?style=flat-square)

**Celebrate in style. Book with ease. Create unforgettable memories.**

[Features](#-features) · [Getting started](#-getting-started) · [Booking](#-booking-experiences) · [Animations](#-animation-experience) · [Configuration](#-configuration) · [Testing](#-testing--release-checks)

</div>

---

## ✨ About

Carnival Castle is a responsive private theatre celebration website for Hyderabad, built with Next.js 16 App Router, React 19, JavaScript/JSX, Tailwind CSS 4, Lucide React and React Icons. It combines a premium purple-and-gold design with immersive festival experiences and a unified booking system.

> **Frontend preview only:** Prices, availability, offers, accounts, rewards and payment outcomes are illustrative. No real reservations, authentication or payments are connected. Use fictional customer information only. Preview booking and account data are stored in sessionStorage in the current browser tab.

## 🌟 Features

| Experience              | Highlights                                                          |
| ----------------------- | ------------------------------------------------------------------- |
| 🎬 Private theatres     | Theatre listings, individual detail pages and direct booking        |
| 🎉 Celebrations         | Occasion detail pages and personalisation fields                    |
| 🎁 Packages             | Feature bullet points, animated inclusion cards and optional extras |
| 📣 Dynamic hero banners | Theatre, occasion, package, coupon and combined promotions          |
| ⚡ Quick Booking        | Preselected offers and editable, expandable summary sections        |
| 🧭 Normal Booking       | Eight guided steps, breadcrumbs and automatic section scrolling     |
| 🎟️ Discounts            | Eligible coupon modal, referral redemption and reward points        |
| 👤 Customer profile     | Local account preview, booking history and reward history           |
| 🎆 Animations           | Festival scenes and 11 grand occasion/service entry animations      |
| 📱 Responsive UI        | Adaptive layouts, mobile navigation and floating-to-docked actions  |
| 🔍 SEO                  | Route metadata, canonical URLs, sitemap and robots configuration    |

## 🚀 Getting started

**Requirements:** Node.js 20.9+ (Node 22 recommended) and npm.

```sh
npm ci
npm test
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The existing lockfile is retained. No database, API credentials or additional dependencies are required for the frontend preview. If using a source-only archive, merge the unchanged `public` media from your existing project, preserving the new `public/animations` folder.

## 🎟️ Booking experiences

```mermaid
flowchart TD
    A[Book Now] --> B[Venue and date]
    B --> C[Theatre, slot and guests]
    C --> D[Customer details]
    D --> E[Occasion and special person]
    E --> F[Package and inclusions]
    F --> G[Cake]
    G --> H[Add-ons]
    H --> I[Booking summary]
    Q[Quick Booking] --> P[Theatre / Occasion / Package / Hero / Coupon / Add-ons]
    P --> I
    I --> J[Complete or edit selections]
    J --> K[Coupon OR reward points]
    K --> L[Eligible referral and terms]
    L --> M[Simulated payment]
    M --> N[Success / Processing / Failed]
    classDef brand fill:#510A68,stroke:#D7B64B,color:#FFFFFF;
    classDef gold fill:#D7B64B,stroke:#510A68,color:#26083F;
    class A,Q,I brand;
    class M gold;
```

Normal Booking uses eight individual steps. Quick Booking opens `/bookingsummary` with the relevant selections prefilled; remaining selections can be completed without leaving the summary. Both share booking state, validation, pricing and payment simulation.

The floating Back/Continue/Payment bar docks into its original position when reached, rather than covering the footer. Food selection and separate Checkout are removed from booking; `/food`, `/checkout` and legacy Combo URLs redirect for compatibility. Public food service information remains available.

### Standard theatre slots

| Session   | Time               | Duration |
| --------- | ------------------ | -------- |
| Morning   | 9:00 AM – 12:00 PM | 3 hours  |
| Afternoon | 12:30 PM – 3:30 PM | 3 hours  |
| Evening   | 4:00 PM – 7:00 PM  | 3 hours  |
| Night     | 7:30 PM – 10:30 PM | 3 hours  |

Promotional configurations may specify a custom three-hour slot. No live availability is verified.

## 🎆 Animation experience

### Festival themes

The existing festival theme selector, seasonal artwork and cinematic effects complement the Royal Classic brand. Manage themes and campaign dates in `src/data/festivalThemes.js`.

### Grand page-entry animations

Eleven standalone HTML/SVG/Canvas animations play over individual occasion and service pages with transparent backgrounds. The page remains scrollable and interactive; Skip Animation, reduced-motion handling and once-per-session playback are supported.

| Occasion       | Scene                                          |
| -------------- | ---------------------------------------------- |
| 🎂 Birthday    | Rising balloons, illuminated cake and confetti |
| 💍 Anniversary | Golden rings, heart glow and rose petals       |
| 💖 Proposal    | Proposal scene and opening ring box            |
| 🧸 Kids        | Playful teddy bear, gifts and flying stars     |
| 👑 Bride-to-be | Sparkling tiara, diamonds and gold ribbons     |

| Service              | Scene                                                 |
| -------------------- | ----------------------------------------------------- |
| 🎥 Private Screening | Projector, rotating film reels and flying film strips |
| 📸 Photography       | Camera shutter, floating photographs and sparkles     |
| 🍿 Food & Beverages  | Cascading popcorn and beverage artwork                |
| 🎊 Celebrations      | Opening presents, party poppers and confetti          |
| 🧁 Cakes             | Multi-layer cake assembly and decorations             |
| 💐 Bouquets          | Blooming flowers and golden ribbons                   |

Default durations are 8–10 seconds. Edit `src/data/pageAnimations.js` to enable or disable scenes, change durations or configure repeat playback. See `PAGE-ANIMATIONS.md` for installation and animation verification details.

## 🎁 Offers, referrals & rewards

- **Coupons:** The summary displays matching coupons in a modal. Eligibility is rechecked when selections change.
- **Reward points:** Login is required. Active booking selections are restored after login. Redemption is available from the second eligible booking onwards.
- **Referral:** Enter a friend's referral code at the summary. The local preview includes self-referral checks.
- **Discount rules:** A coupon and reward points cannot be redeemed together. Referral combinations depend on configured offer rules. Discounts cannot exceed the subtotal.

### Current illustrative reward configuration

| Rule                      | Value                                |
| ------------------------- | ------------------------------------ |
| Earning rate              | 5% of payable amount                 |
| Point value               | ₹1 per point                         |
| Maximum redemption        | 500 points                           |
| Eligibility               | At least one prior completed booking |
| Returning account fixture | 500 points and one completed booking |

`/login` provides fictional first-time and returning account previews. `/profile` displays booking history, balances, referral code, matching coupons and reward history. Successful simulated payments record earnings and redemptions once in the local ledger; failed payments do not permanently deduct points. Real customer identity, referrer earnings, refund policies and secure balances require backend integration.

## ⚙️ Configuration

| File in `src/data/` | Purpose                                                 |
| ------------------- | ------------------------------------------------------- |
| `site.js`           | Theatre, location, slot and extra-item data             |
| `packages.js`       | Package features and inclusions                         |
| `homeHeroes.js`     | Banner media, content and promotional booking links     |
| `bookingOffers.js`  | Campaign fields, locked selections, prices and validity |
| `coupons.js`        | Coupon discounts and eligibility                        |
| `referrals.js`      | Referral examples and rules                             |
| `rewards.js`        | Account fixtures and reward rules                       |
| `festivalThemes.js` | Festival appearance and schedule                        |
| `pageAnimations.js` | Page-entry scene settings                               |

### Connect a hero banner to a campaign

```js
booking: { offer: 'iris-session', label: 'Book this offer' }
```

An offer can combine theatre, occasion, package, location, date, slot, guests and extra quantities. Fixed promotional pricing uses `priceAppliesTo` (`theatre`, `package` or `theatre-package`). Arbitrary URL prices are ignored. Date-specific expired offers are rejected at entry and hidden at hero initialization. Configure a campaign before publishing it; the sample Iris offer is ₹1,999 for theatre plus Standard package on 20 December 2026, with additional extras and guests charged separately. The sample fixed offer blocks additional discounts. `DEMO300` remains for compatibility; `FEST15` is disabled pending approved dates.

## 🎨 Brand identity

| Colour       | Hex       |
| ------------ | --------- |
| Royal Purple | `#510A68` |
| Deep Purple  | `#26083F` |
| Luxury Gold  | `#D7B64B` |
| Light Gold   | `#EBD58A` |

## 📁 Project structure

```text
carnival-castle-next/
├── public/
│   ├── animations/
│   │   ├── occasions/          # 5 standalone scenes
│   │   └── services/           # 6 standalone scenes
│   └── images/
├── src/
│   ├── app/                    # App Router pages and metadata
│   ├── components/
│   │   ├── Global/             # Shared UI, booking and animations
│   │   ├── Home/
│   │   ├── Login/
│   │   └── Profile/
│   ├── context/                # Booking and festival state
│   ├── data/                   # Business and campaign configuration
│   └── lib/                    # Pricing, validation and SEO helpers
├── tests/
├── package.json
├── package-lock.json
└── README.md
```

Core shared components include `UnifiedBooking`, `BookingDiscounts`, `BookingVenue`, `BookingExtras`, `PackageCards`, `BookingEstimate`, `RoyalBookingProgress`, `FloatingBookingBar` and `PageEntryAnimation`.

## 🧪 Testing & release checks

```sh
npm test        # Node logic tests
npm run lint    # ESLint
npm run build   # Production compilation
npm run start   # Serve a successful production build
```

The supplied booking implementation report records 15 passing logic tests and syntax/local-import checks. This README does not claim a fresh test run. Refer to the latest animation report for standalone scene checks. Full Next.js production compilation, lint and integrated browser/device verification remain necessary before deployment.

The source distribution excludes Git history, installed dependencies and build caches. Real authentication, availability, price enforcement, payment settlement, reward accounting and approved policies must be integrated before operating a live booking service.

---

<div align="center">

### 💜 Carnival Castle

**Your Theatre. Your Celebration. Your Memories.**

Built for unforgettable celebrations in Hyderabad.

</div>
