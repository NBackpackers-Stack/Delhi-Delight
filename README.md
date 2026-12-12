# Delhi Delight — Megha Caterers Website

A modern, responsive company website for showcasing catering services, menus, gallery, and contact information. The live site is deployed on Vercel: https://delhiidelight.com

## Live Demo

- https://delhiidelight.com

## What this site does

- Presents company information and branding
- Showcases services and menu options
- Displays a gallery of past events and dishes
- Provides an easy contact form for enquiries and bookings

## Main Pages

- Home
- About
- Services
- Gallery
- Contact

## Tech Stack

- Next.js (App router)
- React
- TypeScript
- PostCSS / global CSS
- Deployed on Vercel

## Local Development

Install dependencies and run the development server:

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` in your browser to view the site.

## Build & Production

```bash
pnpm build
pnpm start
```

## Deployment

The site is deployed on Vercel. To update the live site, push changes to the repository connected to your Vercel project or use the Vercel CLI.

## Regional analytics settings

Analytics choices are available in the footer. GA4 uses Consent Mode v2 with the Google tag blocked until analytics is allowed. Advertising consent remains denied. A saved rejection or Global Privacy Control overrides the regional default.

Configure these **server-side** environment variables on the actual hosting platform:

- Leave `ANALYTICS_AUTO_REGIONS` empty until the site owner has confirmed where this GA4 configuration may start without prior opt-in. Use comma-separated ISO country codes or country/subdivision codes. Only use country-wide entries when the approval covers the entire country. The United States and Canada require a subdivision entry. The EEA, UK and Switzerland always require opt-in in this implementation.
- Set `ANALYTICS_GEO_SOURCE=vercel` on Vercel with its system environment variables enabled. The route reads Vercel’s country and subdivision headers only when the platform sets `VERCEL=1`.
- For Cloudflare, set `ANALYTICS_GEO_SOURCE=cloudflare` and enable its visitor location headers. For another trusted reverse proxy, use `ANALYTICS_GEO_SOURCE=proxy` and have the proxy generate `x-delhi-geo-country` and `x-delhi-geo-region`. Both require a random, server-only `ANALYTICS_GEO_PROXY_SECRET` of at least 32 bytes. The edge must discard incoming `x-delhi-geo-proof` and any client-supplied location headers it relies on, then supply the secret in the origin-only `x-delhi-geo-proof` header and use trusted visitor geolocation. Never expose the proof in browser responses.
- Missing or untrusted location signals use opt-in. Keep `/api/analytics-region` uncached at the proxy or CDN so one visitor’s result cannot be shared with another.

GA4’s existing tag sends the first page view when analytics starts. In the GA4 web stream, keep Enhanced Measurement enabled for page views, including page changes based on browser history, for Next.js navigation. Verify initial and subsequent page views in DebugView after deployment.

Microsoft Clarity uses a separate session replay opt-in in the footer, including where GA4 can run automatically. In the Clarity project, go to Settings → Setup and turn off cookies by default to enable Consent Mode. After deployment, verify the site starts Clarity only after selecting session replay and sends an analytics grant with advertising denied.

## Contributing

Small fixes, content updates, and style improvements are welcome. Please open a PR against the main branch.

