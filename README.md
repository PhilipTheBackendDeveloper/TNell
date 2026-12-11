# TNell Wall Frames — Official Website Transformation

**Design. Frame. Install.**  
Sakumono Estate, opposite Gafko Vera Hotel, Accra, Ghana  
Phone / WhatsApp: `+233 55 209 3382` (`https://wa.me/233552093382`)

---

## Project Overview

This repository transforms the purchased **Artwork Johnston — Creative Portfolio HTML Template** (NetGon) into a bespoke, client-preview-ready website for **TNell Wall Frames**, preserving Johnston's editorial layout system, light/dark themes, Swiper galleries, GSAP motion, Three.js/WebGL shader exhibitions, and fetch-based page transitions while adapting every page, component, search index, filter system, and consultation workflow to TNell's framing, wall-gallery design, and installation business.

---

## Quick Start

### 1. Rebuild all 32 static HTML pages, `sitemap.xml`, `robots.txt`, and `vercel.json`
```bash
npm run build
```
This executes `scripts/build-site.mjs`, compiles all pages from `assets/data/tnell-data.json` + `scripts/layout.mjs` + `scripts/pages-*.mjs`, and validates internal links, local assets, and zero template brand leaks.

### 2. Run locally over HTTP
```bash
python3 -m http.server 4173 --bind 127.0.0.1
```
Open `http://127.0.0.1:4173/index.html`.

### 3. Run Automated Browser E2E, Responsive & Accessibility Tests
```bash
npm test
```
Runs `scripts/test-e2e.mjs` (local HTTP server + headless Chrome via Puppeteer + `axe-core` WCAG 2.2 AA audit).

---

## How to Maintain Content Without Touching Page Templates

All business details, navigation, services, collections, gallery projects, journal articles, FAQs, and search index entries live in:
- `assets/data/tnell-data.json`

### Adding or updating a product / collection item
1. Add optimized WebP imagery (`1152×864` and `-768.webp`) inside `assets/img/tnell/`.
2. Add or edit the item object under `"collections"` in `assets/data/tnell-data.json`.
   - When real GHS prices are approved by TNell, populate `"priceCedi"` and `"priceLabel"` (e.g., `"GH₵ 450"`).
3. Run `npm run build` so `sitemap.xml`, search index, and generated pages stay synchronized.

### Adding a wall-gallery case study
1. Add the case study entry under `"projects"` in `assets/data/tnell-data.json`.
2. Run `npm run build` to regenerate `index.html`, `projects.html`, `project-details.html`, `home-details.html`, and the 6 `slider-*.html` exhibitions.

---

## Documentation Index

- [TEMPLATE_ARCHITECTURE.md](TEMPLATE_ARCHITECTURE.md) — Original Artwork Johnston audit, bugs fixed, and new TNell generator architecture
- [BRAND_RESEARCH.md](BRAND_RESEARCH.md) — Verified facts vs. inferred/proposed copy and open client questions
- [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md) — Complete 32-page sitemap & conversion journeys
- [ASSET_MANIFEST.md](ASSET_MANIFEST.md) — Image/SVG/font inventory, illustrative concept disclosures, and remaining photography prompts
- [FUNCTIONALITY_MATRIX.md](FUNCTIONALITY_MATRIX.md) — Search, multi-facet filters, product configurator, enquiry list, and WhatsApp consultation flows
- [TEST_REPORT.md](TEST_REPORT.md) — Actual automated browser test results, overflow checks, and axe-core findings
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) — Static hosting setup (Vercel / Cloudflare Pages / Netlify) and pre-launch steps
- [CLIENT_APPROVAL_CHECKLIST.md](CLIENT_APPROVAL_CHECKLIST.md) — Items requiring TNell management sign-off before public launch
