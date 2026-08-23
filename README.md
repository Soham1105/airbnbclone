# Airbnb Listing Clone (Next.js)

A pixel-close recreation of a single Airbnb listing detail page — "Romantic
Jacuzzi 1BHK Candolim | Mirashya UG10" — built with Next.js 14 (App Router),
TypeScript, and Tailwind CSS.

> This is an unofficial, educational clone built for a student portfolio. It
> is not affiliated with or endorsed by Airbnb, Inc. Swap the branding before
> using it for anything beyond a personal project/demo.

## Sections included

- Sticky header with logo + search pill
- Title bar (share / save)
- Photo gallery grid ("Show all photos")
- Sticky sub-nav (Photos / Amenities / Reviews / Location) + inline price & Reserve
- Overview (guests/beds/baths) + host avatar
- Guest favourite banner
- Highlights (pool, A/C, self check-in)
- Description with "Show more" and translation notice
- "Where you'll sleep" photo pair
- Amenities grid (with unavailable items struck through) + "Show all 50 amenities"
- Booking sidebar card: price, check-in/checkout, guests, free cancellation, Reserve, promo banner, report listing
- Two-month date-range calendar
- Reviews: overall score hero, category rating bars, tag chips, review cards, "Show all reviews"
- Location section with a stylised map placeholder + neighbourhood blurb
- "Meet your host" with co-hosts grid and host stats
- "Things to know": cancellation policy, house rules, safety & property
- "More stays nearby" carousel

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Data

All listing content (title, price, reviews, amenities, host info, etc.) lives
in one place: `data/listing.ts`. Edit that file to point the page at your own
listing — every component reads from it, so there's no need to touch the
components themselves for a content change.

## Notes

- Photos are placeholder images from Unsplash (loaded at runtime, not bundled).
- The logo is a simplified custom mark, not Airbnb's actual trademarked "Bélo"
  icon — that graphic is copyrighted, so it isn't reproduced here.
- The map is a stylised CSS placeholder rather than a real maps integration;
  swap in Google Maps / Mapbox if you want a working map.
- Interactive bits (description "Show more", amenities modal trigger, review
  expand/collapse, tab highlighting) are wired up client-side; booking dates
  and the calendar are currently static/display-only.
