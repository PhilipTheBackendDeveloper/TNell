# Template Architecture & Technical Audit

## 1. Original Downloaded Template State

When inspected at the start of implementation, the workspace contained an **HTTrack-mirrored static output** of the **Artwork Johnston — Creative Portfolio HTML Template** (NetGon), rather than raw Twig/SCSS/Gulp/Webpack source files:
- **44 root `.html` files**: 18 canonical Artwork Johnston pages + 26 HTTrack query-hash duplicate files (`projects3cb6.html`, `project-details0cc0.html`, `blog-list*.html`, `blog-single*.html`).
- **2 HTTrack 404 stub HTML files**: `assets/css/assets/img/sprite.html` and `sprite@2x.html`.
- **Compiled CSS**: `assets/css/stylesb8b0.css` (223 KB, compiled Tailwind CSS v4.3.3 + custom editorial styles).
- **Compiled JS**: `assets/js/mainb8b0.js` (956 KB bundle containing Three.js, GSAP + ScrollTrigger, Swiper, OverlayScrollbars, and Johnston UI classes), plus `assets/js/theme-bootb8b0.js` and `assets/js/page-loader-bootb8b0.js`.
- **Legacy demo assets**: `assets/video/studio-process.mp4` (10 MB) and 15 stock `.webp` images under `assets/img/{artworks,about,feature,journal,process}`.

## 2. Bugs & Limitations Identified in the Original Template

1. **HTTrack-corrupted navigation helper in `mainb8b0.js`**: `Ma.prototype.markCurrentLinks()` contained `e.pathname.replace(/\/$/,"https://preview.evgenystaroverov.com/index.html")` from HTTrack rewriting `/index.html`.
2. **Hardcoded Johnston document titles in `mainb8b0.js`**: `class ud` (project details) and `class vd` (journal reader) overwrote `document.title` with `... — Artwork Johnston`.
3. **Inert sidebar search**: `.journal-sidebar__search-input` in `blog-list-sidebar.html` and `blog-single.html` had no JS event listener.
4. **Static `mailto:` forms**: `class Js` (`[data-email-feedback]`) only opened `mailto:hello@artworkjohnston.example` drafts without Ghanaian phone validation or WhatsApp integration.
5. **Broken CSS sprite references**: `stylesb8b0.css` referenced non-existent `assets/img/sprite.html` and `sprite%402x.html` inside legacy `.s-icon-cup-bronze` rules.
6. **26 duplicate HTML files**: HTTrack split query-parameterized routes (`?work=`, `?category=`, `?post=`, `?tag=`) into separate hashed `.html` files even though `mainb8b0.js` natively reads `URLSearchParams`.

## 3. Transformed TNell Architecture

To eliminate copy-paste drift across 32 pages while preserving Johnston's zero-framework static output and fast performance:
- **Centralized Content Store**: `assets/data/tnell-data.json` holds brand metadata, navigation, services, collections, projects, journal articles, FAQs, and indexable pages.
- **Template Generator (`scripts/layout.mjs`, `scripts/pages-core.mjs`, `scripts/pages-exhibitions.mjs`, `scripts/pages-extended.mjs`, `scripts/build-site.mjs`)**: Compiles all 32 HTML pages, `sitemap.xml`, `robots.txt`, and `vercel.json` deterministically, and validates zero broken links, zero missing assets, and zero leftover Johnston/demo strings.
- **Design Token Layer (`assets/css/tnell-theme.css`)**: Overrides Johnston's `--background-color`, `--surface-color`, `--text-color`, `--color-accent`, `--art-accent`, and `--art-line` variables with TNell's Gallery Ivory (`#F7F4EE`), Studio Black (`#171717`), Warm Sand (`#D7C5AF`), Champagne Gold (`#B49A65`), and Natural Walnut (`#795D46`) across both Light and Dark themes, and adds native-styled extension components.
- **Modular Interactive Engine (`assets/js/tnell-app.js`)**: Uses `AbortController` mounted on `DOMContentLoaded` and `page-transition:enter` and cleanly torn down on `page-transition:leave` so Three.js/GSAP/Swiper transitions never accumulate duplicate event listeners or timers.
- **Patched `mainb8b0.js` & `stylesb8b0.css`**: Restored `/index.html` in `markCurrentLinks()`, updated dynamic titles to `— TNell Wall Frames`, and removed broken `.s-icon-cup-bronze` sprite rules.
