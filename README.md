# Nishtha Farm

Premium organic farm website built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

## Tech Stack

- **Next.js 15** — App Router
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — page transitions & scroll animations
- **GSAP** — hero cinematic animations
- **React Icons**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Placeholder Assets

All placeholder assets are clearly marked in `src/lib/constants.ts` and SVG files include `PLACEHOLDER` labels. Replace:

| Asset | Path |
|-------|------|
| Hero video | `public/videos/hero-placeholder.mp4` |
| Farm gallery videos | `public/videos/*.mp4` |
| Product images | `public/images/products/*.svg` → your photos |
| Farmer photos | `public/images/farmers/*.svg` → your photos |
| Gallery images | `public/images/gallery/*.svg` → your photos |
| Contact details | `src/lib/constants.ts` → `SITE_CONFIG` |
| Social links | `src/lib/constants.ts` → `SITE_CONFIG.social` |
| Google Maps | `src/lib/constants.ts` → `mapEmbedUrl` |

## Environment

```env
NEXT_PUBLIC_SITE_URL=https://nishthafarm.com
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY=your_google_maps_embed_api_key
```

If you want the contact page to use the official Google Maps embed, create a Google Maps Platform API key, enable the Maps Embed API, and set `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY`. If the key is missing, the site falls back to the public coordinate embed.

## Pages

- `/` — Home
- `/about` — About Us
- `/products` — Products
- `/gallery` — Gallery
- `/contact` — Contact

## Build

```bash
npm run build
npm start
```
