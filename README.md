# MATS Jewelry

A webshop for MATS Jewelry — stylish bracelets for men and women. Built with React,
TypeScript, Vite, Tailwind CSS, and React Router.

## Features

- Home, Shop (with category/material/price filters + sorting), Product detail,
  Cart, Checkout, About, and Contact pages
- Client-side cart with `localStorage` persistence
- Demo checkout with inline form validation (no real payment processing)
- Responsive, accessible UI (keyboard nav, focus states, semantic labels)

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run oxlint

## Notes

Product data lives in `src/data/products.ts` (mock catalog — swap in real inventory
and imagery when connecting to a backend). Checkout is a front-end-only demo; no
payment is actually processed.
