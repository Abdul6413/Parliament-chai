# Parliament Chai — Website

A 5-page Next.js (App Router + TypeScript + Tailwind v4) site for **Parliament Chai**,
a kulhad chai shop near Faheem MLA Office, Bilari, Moradabad.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Pages

- `/` — Home
- `/menu` — "Order Paper" (menu, prices are dummy)
- `/franchise` — "Join the House" (franchise info + inquiry form)
- `/gallery` — Gallery (illustrated placeholders — see note below)
- `/contact` — "Committee Room" (address, map, contact form)

## What's dummy data (safe to edit)

- Address: `components/Footer.tsx`, `app/contact/page.tsx`
- Phone / email / hours: same two files
- Menu items & prices: `app/menu/page.tsx`
- Franchise numbers (investment range, break-even, etc.): `app/franchise/page.tsx`
- Both forms (Franchise inquiry, Contact) are plain HTML forms with no backend
  wired up yet — connect them to a service like Formspree, Google Forms, or
  your own API route when ready.

## About the images

I couldn't responsibly pull real photos of chai shops from the web into this
project — most are copyrighted product/stock photos. Instead every visual
(the seal logo, hero illustration, and the 4 gallery images) is original,
hand-coded SVG artwork, so there's zero licensing risk.

To swap in real photos:
1. Add your image files to the `public/` folder (e.g. `public/counter.jpg`).
2. In `app/gallery/page.tsx` (or wherever), replace the `<GalleryArt />`
   component with `next/image`, e.g.:
   ```tsx
   import Image from "next/image";
   <Image src="/counter.jpg" alt="The chai counter" width={400} height={300} className="w-full h-64 object-cover" />
   ```

## Design tokens

Colors, fonts, and spacing rules live in `app/globals.css` under `@theme inline`.
Palette: charcoal ink (#1C1712), kulhad clay (#8B4226), turmeric gold (#D4A017),
cardamom olive (#4A5D3A), milk cream (#F7F1E3), brass (#B08D57).
