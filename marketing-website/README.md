# SpotLoc — Official Product Website

Official marketing and product website for **SpotLoc** (*Discover the places behind the Reels.*).

Built as a completely independent React + Vite + Tailwind CSS + Framer Motion project. It does **not** touch SpotLoc 2.0, SpotLoc Manual Launch Edition, any backend service, or any database.

## Tech Stack
- **React 18** + **React Router 6**
- **Vite 6**
- **Tailwind CSS 3** (SpotLoc bright identity: `#ff1678`, `#e90074`, `#7119f5`, `#fff7fc`, `#ffffff`, `#21152c`, `#786b80`)
- **Framer Motion** (subtle entrance, hover, scroll-progress, and smartphone screen transitions with `reducedMotion="user"`)
- **Lucide React** icons
- **DM Sans** & **Manrope** typography

## Pages Included (10 Routes)
1. `/` — Home
2. `/features` — Features
3. `/how-it-works` — How It Works
4. `/app` — Interactive 11-Screen App Showcase
5. `/creator-guide` — Creator & Influencer Guide (with interactive checklist)
6. `/pricing` — Pricing (`FREE ₹0` + transparent Coming Soon tiers, zero payment gateways)
7. `/about` — About SpotLoc
8. `/privacy` — Privacy & Trust (+ `#terms` Usage Guidelines)
9. `/contact` — Contact (5 enquiry categories + validated form)
10. `/download` — Download & Android Availability Information

## Quick Start (Windows / macOS / Linux)

Extract to `D:\SpotLoc Official Website` (or your preferred directory), then run:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Run automated tests:

```bash
npm test
```

## Production Configuration (`src/config/siteConfig.js`)
Before deploying publicly, you may optionally populate real production values in `src/config/siteConfig.js`:
- `urls.playStoreUrl` — genuine Google Play listing URL once published
- `urls.openAppUrl` — genuine public web app URL (hides the Open App button while `null`)
- `urls.supportEmail` — genuine official support email
- `urls.social.instagram` / `urls.social.linkedin` — genuine official social profiles
- `appScreens[i].screenshotSrc` — drop raw device PNG screenshots into `public/screenshots/` and set `isIllustrative: false` to replace any illustrative phone mockup automatically

## Static Hosting Ready
Deploy the generated `dist/` folder directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **Render Static Site** (with SPA rewrite `/* -> /index.html`).
