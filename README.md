# Hugs & Mugs (Ulwe, Navi Mumbai) — Frontend Website

Built with **Vite + React + TypeScript + Tailwind CSS + Framer Motion** following the approved **Step 2 UI/UX Design Specification** (*European Corner Bistro Meets Warm Navi Mumbai Craft*).

## Quick Start

Open a terminal inside this folder and run:

```bash
npm install
npm run dev
```

For production build verification:

```bash
npm run build
npm run preview
```

## Project Architecture

- `/` (**Homepage**): Sticky navigation, full-bleed Hero, Asymmetrical *Our Space* About section, *House Favorites*, Deep Navy (`#1E2B3A`) interactive menu ledger preview, asymmetric Gallery mosaic + accessible Lightbox, *Verified Ulwe Google Reviews* (excludes cross-branch Kharghar review), performance-safe lazy Google Maps Visit section + Copy Address + Delivery links, Charcoal footer with subtle striped awning divider, and mobile 56px sticky quick-action bar.
- `/menu` (**QR-Table-Ready Menu Page**): Fast, searchable, dietary-filterable HTML ledger (no PDF pinch-zooming!) with sticky category anchor pills.

## Single Source of Truth

All editable content, links, menu items, reviews, and photography slots live in **`src/data/cafeData.ts`**.

## Pre-Launch Client Replacement Checklist

1. **Official Logo:** Replace the temporary clinking-mugs SVG in `src/components/BrandLogo.tsx` with the client's official light & dark vector SVG logos.
2. **Real Cafe Photography (`public/images/`):**
   - Drop real compressed **WebP/AVIF** photos into `public/images/` (no AI-generated food photos!).
   - Uncomment & update `src: '/images/...'` inside `HERO_MEDIA`, `MENU_ITEMS`, and `GALLERY_ITEMS` in `src/data/cafeData.ts`. Placeholder slot overlays automatically disappear when `src` is provided.
   - Add `public/images/og-share.jpg` (`1200×630`) and wire `<meta property="og:image" content="/images/og-share.jpg" />` in `index.html`.
3. **Complete Official Menu:** Replace `₹ TBD` prices, confirm `veg` / `nonveg` dietary tags, add dish descriptions, verify food categories, and add GST/tax footnote in `src/pages/MenuPage.tsx`.
4. **Verified Links & Copy:**
   - Replace `storyParagraphs[0]` in `src/data/cafeData.ts` with the owner's authentic 60–90 word story.
   - Add exact **Instagram handle & URL**, **Zomato store URL**, and **Swiggy store URL**.
   - Once the client confirms year-round `10:00 AM – 11:00 PM` hours (plus holiday policy), flip `hoursConfirmedByClient: true` in `src/data/cafeData.ts` to activate the live IST *Open Now* badge.
   - Confirm exact wording preference for Raviraj Arora's verbatim Google review (`"whole"` typo).
