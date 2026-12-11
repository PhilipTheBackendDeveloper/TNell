# Automated Test & Verification Report

## 1. Build Verification (`npm run build` / `scripts/build-site.mjs`)
- **Result:** PASS
- **Output:** Built and validated **32 HTML pages** (into root and `public/`), `sitemap.xml` (27 indexable URLs), `robots.txt`, and `vercel.json` (`"outputDirectory": "public"`).
- **Checks passed:**
  - Zero broken internal `.html` links
  - Zero missing local image/CSS/JS asset paths
  - Zero duplicate collection, project, or journal IDs in `assets/data/tnell-data.json`
  - Zero remaining references to `Artwork Johnston`, `artworkjohnston.example`, `evgenystaroverov`, `Shoreditch, London`, or `Lorem ipsum`

---

## 2. Automated Browser & E2E Test Suite (`npm test` / `scripts/test-e2e.mjs`)
Executed directly against the `public/` Vercel build directory over live local HTTP (`python3 -m http.server --directory public`) in headless **Google Chrome** via `puppeteer-core` and **`axe-core` 4.14**.

### Test Suites Passed (10 / 10)
1. **All 32 HTML pages load without local HTTP errors or JS exceptions** — PASS (`pageErrors: 0`, `consoleErrors: 0`, `failedRequests: 0`, 1 visible `<h1>` and `#main-content` present on every page).
2. **Homepage renders TNell hero, before/after slider, and captures screenshots** — PASS (Verified `"TNell Wall Frames"` title and interactive `--split: 80%` update on `[data-before-after]`).
3. **Global Search modal + dedicated search page + XSS safety** — PASS (`"wedding"` query updates status & results; `<img src=x onerror=window.__xss=1>` rendered safely via text nodes without executing).
4. **Collections multi-facet filtering, sorting, and URL persistence** — PASS (`finish=Black` and `sort=name-asc` persist in URL; `Reset all` restores all 9 cards).
5. **Product details configurator + Enquiry list + WhatsApp URL construction** — PASS (Frame finish, print finish, qty `2`, and area `"East Legon"` dynamically build `https://wa.me/233552093382?text=...`, masthead badge updates to `2`, and `enquiry-list.html` consolidates selections).
6. **Consultation form validation, Ghana phone normalization, and WhatsApp handoff** — PASS (Empty submission shows accessible field errors; `0552093382` normalizes to `+233 55 209 3382` and builds structured WhatsApp launch URL).
7. **Theme switcher (Light / Dark) and Mobile menu interaction** — PASS (Menu opens/closes via toggle and `Escape` key; theme toggles persist cleanly).
8. **Projects filter, exhibition slider fallback, FAQ accordion, and theme toggle work** — PASS (`Wedding` filter returns 1 concept; `slider-prism.html` renders exhibition + fallback; `faq.html` renders 8 accordions).
9. **Zero horizontal overflow across 320, 390, 768, 1024, 1440 viewports** — PASS (`scrollW === innerW` across all 25 checks on `index.html`, `collections.html`, `projects.html`, `consultation.html`, and `about.html`).
10. **WCAG 2.2 AA `axe-core` automated accessibility check on key pages (Dark & Light modes)** — PASS (**0 violations** across all 10 checks: `index.html`, `collections.html`, `consultation.html`, `projects.html`, and `faq.html` in both `dark` and `light` themes).

---

## 3. Limitations & Unexecuted Checks
- **Browser coverage:** Tested in **Google Chrome (macOS headless)**. Native Firefox, WebKit/Safari, and physical mobile devices (Android Chrome / iOS Safari) were not run in this environment and should be spot-checked prior to public launch.
- **Lighthouse audit:** A standalone Lighthouse CLI run was attempted after the E2E suite passed, but the command failed before starting due to host disk exhaustion (`no space left on device` when creating temporary CLI shims). Therefore, no Lighthouse score or lab LCP/CLS/INP figure is claimed here.
- **Visual screenshots:** Captured before/after desktop & mobile screenshots in conversation scratch (`index-desktop.png`, `collections-desktop.png`, `consultation-desktop.png`, `index-mobile.png`), confirming crisp masthead alignment, clear hero CTAs, and TNell branding.
