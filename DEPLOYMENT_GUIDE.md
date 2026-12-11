# Deployment Guide (Static Hosting)

This repository outputs a pure static website (`*.html`, `assets/`, `sitemap.xml`, `robots.txt`, `vercel.json`) with zero runtime server dependencies.

---

## Pre-Deployment Checklist

1. Confirm all items in [CLIENT_APPROVAL_CHECKLIST.md](CLIENT_APPROVAL_CHECKLIST.md).
2. Run a fresh build and validation pass:
   ```bash
   npm run build
   ```
3. Run automated browser verification:
   ```bash
   npm test
   ```
4. Update `robots.txt` and `<link rel="canonical">` / `sitemap.xml` URLs once TNell confirms the official production domain (e.g. `https://tnellwallframes.com`).

---

## Deploying to Vercel (Recommended)

A ready `vercel.json` is included in the repository root with:
- Security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`)
- Long-lived immutable caching on `/assets/*`
- Standard `.html` routing matching `Pg` fetch-based page transitions and direct URL loads (including automatic `404.html` serving on Vercel)

Steps:
1. Connect the repository to Vercel with **Framework Preset: Other**, **Build Command: `npm run build`**, and **Output Directory: `public`** (also configured automatically via `vercel.json`).
2. `npm run build` populates `public/` cleanly with only the 32 HTML pages, optimized `assets/`, `sitemap.xml`, and `robots.txt`—preventing internal PDFs, documentation, build scripts, or raw master images from being exposed publicly.
3. Deploy as a **Preview Deployment** first for TNell management review.
4. Verify direct URLs (`/collections.html`, `/product-details.html?item=family-legacy-15`, `/consultation.html`, `/404.html`), mobile navigation, and WhatsApp links on the live preview URL before assigning the custom production domain.

## Alternative Static Hosts (Cloudflare Pages / Netlify / Nginx / Apache)

- Publish the repository root directly (excluding `scripts/`, `node_modules/` if any, and `assets/img/tnell/masters/` if minimizing bundle size).
- Ensure custom 404 error handling serves `404.html` with HTTP status `404`.
- Enforce HTTPS redirect at the CDN/host level.
