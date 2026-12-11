import fs from 'node:fs';
import path from 'node:path';

export function loadSiteData() {
  const raw = fs.readFileSync(path.resolve('assets/data/tnell-data.json'), 'utf8');
  return JSON.parse(raw);
}

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildLocalBusinessSchema(data) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: data.brand.name,
    description: 'Premium picture framing, bespoke wall-gallery design, and professional installation in Accra, Ghana. Design. Frame. Install.',
    telephone: '+233552093382',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sakumono Estate, opposite Gafko Vera Hotel',
      addressLocality: 'Accra',
      addressCountry: 'GH'
    },
    areaServed: {
      '@type': 'City',
      name: 'Accra'
    },
    sameAs: [
      data.brand.social.instagram,
      data.brand.social.facebook,
      data.brand.social.linkedin
    ]
  };
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

export function renderPage({
  data,
  filename,
  title,
  description,
  wrapperClass = 'page-wrapper page-wrapper--masthead',
  includeLoader = false,
  noIndex = false,
  extraSchema = '',
  compactFooter = false,
  mainHtml
}) {
  const ogImage = 'assets/img/brand/tnell-og-share.jpg';
  const fullTitle = title.includes('TNell Wall Frames') ? title : `${title} | TNell Wall Frames`;
  const robotsMeta = noIndex
    ? '<meta name="robots" content="noindex, nofollow" />'
    : '<meta name="robots" content="index, follow" />';

  const navLinks = data.navigation.primary
    .map(
      (item) =>
        `<a href="${esc(item.href)}"${item.href === filename ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`
    )
    .join('\n                            ');

  const menuPrimary = data.navigation.primary
    .map(
      (item, idx) =>
        `<a class="site-menu__link" href="${esc(item.href)}" style="--menu-order: ${idx}" data-page-transition>
                                <span class="site-menu__name">${esc(item.label)}</span>
                            </a>`
    )
    .join('\n                            ');

  const exhibitionLinks = data.navigation.exhibitions
    .map(
      (ex, idx) =>
        `<a class="site-menu__link" href="${esc(ex.href)}" style="--menu-order: ${idx}" data-page-transition>
                                <span class="site-menu__name">${esc(ex.label)}</span>
                            </a>`
    )
    .join('\n                            ');

  const loaderMarkup = includeLoader
    ? `
        <div class="page-loader" data-page-loader data-min-duration="900" hidden>
            <div class="page-loader__inner container">
                <div class="page-loader__composition">
                    <p class="page-loader__eyebrow">TNell Wall Frames · Design · Frame · Install</p>
                    <p class="page-loader__brand">Every wall<br><em class="page-loader__italic">has a story.</em></p>
                    <div class="page-loader__prints" aria-hidden="true">
                        <span class="page-loader__print">
                            <img class="page-loader__image" src="assets/img/tnell/hero-family-gallery-768.webp" width="768" height="576" alt="" decoding="async">
                            <span class="page-loader__caption">Family / 01</span>
                        </span>
                        <span class="page-loader__print">
                            <img class="page-loader__image" src="assets/img/tnell/hero-wedding-staircase-768.webp" width="768" height="576" alt="" decoding="async">
                            <span class="page-loader__caption">Wedding / 02</span>
                        </span>
                        <span class="page-loader__print">
                            <img class="page-loader__image" src="assets/img/tnell/hero-corporate-showroom-768.webp" width="768" height="576" alt="" decoding="async">
                            <span class="page-loader__caption">Corporate / 03</span>
                        </span>
                        <span class="page-loader__print">
                            <img class="page-loader__image" src="assets/img/tnell/collection-abstract-triptych-768.webp" width="768" height="576" alt="" decoding="async">
                            <span class="page-loader__caption">Abstract / 04</span>
                        </span>
                        <span class="page-loader__print">
                            <img class="page-loader__image" src="assets/img/tnell/transform-after-768.webp" width="768" height="576" alt="" decoding="async">
                            <span class="page-loader__caption">Installed / 05</span>
                        </span>
                    </div>
                </div>
                <div class="page-loader__progress">
                    <span class="page-loader__counter" aria-hidden="true">
                        <span class="page-loader__number" data-loader-number>000</span>
                        <span class="page-loader__unit">%</span>
                    </span>
                    <div class="page-loader__track" data-loader-progress role="progressbar" aria-label="Preparing TNell Studio" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                        <span class="page-loader__fill" data-loader-fill></span>
                    </div>
                </div>
                <p class="page-loader__announcement" role="status" data-loader-status>Preparing TNell Wall Frames.</p>
            </div>
        </div>
        <script src="assets/js/page-loader-bootb8b0.js?ver1796182290"></script>`
    : '';

  const footerHtml = compactFooter
    ? `
            <footer class="studio-colophon">
                <div class="studio-colophon__inner container">
                    <span>© <span data-current-year>2026</span> ${esc(data.brand.name)}</span>
                    <a href="collections.html" data-page-transition>Collections</a>
                    <a href="consultation.html" data-page-transition>Book Consultation</a>
                    <a href="${esc(data.brand.whatsappUrl)}" target="_blank" rel="noopener">WhatsApp ${esc(data.brand.phoneDisplay)}</a>
                </div>
            </footer>`
    : `
            <footer class="contact-outro" id="contact" aria-labelledby="contact-title">
                <div class="container">
                    <p class="eyebrow">Design · Frame · Install — Sakumono Estate, Accra</p>
                    <div class="contact-outro__heading">
                        <h2 class="contact-outro__title" data-gsap-scroll="title" id="contact-title">Ready to finish<br>your wall?</h2>
                        <div class="contact-outro__invitation">
                            <p class="contact-outro__invitation-text">Book a free wall-gallery consultation or send a photo of your wall on WhatsApp.</p>
                            <div class="tnell-hero-actions">
                                <a class="tnell-btn-solid" href="consultation.html" data-page-transition>Book Free Consultation</a>
                                <a class="tnell-btn-outline" href="${esc(data.brand.whatsappUrl)}?text=${encodeURIComponent('Hello TNell Wall Frames, I would like to discuss framing for my wall.')}" target="_blank" rel="noopener">WhatsApp Us</a>
                            </div>
                        </div>
                    </div>

                    <div class="tnell-footer-grid">
                        <div>
                            <h3 class="tnell-footer-col__heading">${esc(data.brand.name)}</h3>
                            <p class="tnell-footer-intro">
                                Premium picture-frame store and wall-gallery design studio in Ghana. We design, craft custom wooden frames, and professionally install meaningful displays for homes and executive spaces.
                            </p>
                            <p style="font-size:13px;line-height:1.55;margin:0;">
                                <strong>Studio:</strong> ${esc(data.brand.location)}<br>
                                <strong>Phone / WhatsApp:</strong> <a href="${esc(data.brand.phoneHref)}">${esc(data.brand.phoneDisplay)}</a>
                            </p>
                        </div>
                        <div>
                            <h3 class="tnell-footer-col__heading">Explore</h3>
                            <ul class="tnell-footer-col__list">
                                <li><a href="index.html" data-page-transition>Home</a></li>
                                <li><a href="collections.html" data-page-transition>Collections</a></li>
                                <li><a href="projects.html" data-page-transition>Wall Galleries</a></li>
                                <li><a href="about.html" data-page-transition>About TNell</a></li>
                                <li><a href="blog-list.html" data-page-transition>Journal &amp; Guides</a></li>
                                <li><a href="search.html" data-page-transition>Search</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 class="tnell-footer-col__heading">Services</h3>
                            <ul class="tnell-footer-col__list">
                                <li><a href="services.html" data-page-transition>All Services</a></li>
                                <li><a href="wall-galleries.html" data-page-transition>Wall Gallery Design</a></li>
                                <li><a href="custom-framing.html" data-page-transition>Custom Picture Framing</a></li>
                                <li><a href="installation.html" data-page-transition>Professional Installation</a></li>
                                <li><a href="corporate.html" data-page-transition>Corporate Solutions</a></li>
                                <li><a href="pricing.html" data-page-transition>Pricing &amp; Quotations</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 class="tnell-footer-col__heading">Support &amp; Info</h3>
                            <ul class="tnell-footer-col__list">
                                <li><a href="consultation.html" data-page-transition>Book Consultation</a></li>
                                <li><a href="enquiry-list.html" data-page-transition>Enquiry List</a></li>
                                <li><a href="faq.html" data-page-transition>FAQ</a></li>
                                <li><a href="delivery-installation.html" data-page-transition>Delivery &amp; Installation</a></li>
                                <li><a href="privacy.html" data-page-transition>Privacy Policy (Draft)</a></li>
                                <li><a href="terms.html" data-page-transition>Terms &amp; Conditions (Draft)</a></li>
                            </ul>
                        </div>
                    </div>

                    <div class="contact-outro__bottom">
                        <a class="contact-outro__brand" href="index.html" data-page-transition>TNell Wall Frames</a>
                        <span class="contact-outro__copyright eyebrow">© <span data-current-year>2026</span> TNell Wall Frames · Accra, Ghana</span>
                        <nav class="contact-outro__social" aria-label="Social media">
                            <a class="contact-outro__social-link" href="${esc(data.brand.social.instagram)}" target="_blank" rel="noopener">Instagram</a>
                            <a class="contact-outro__social-link" href="${esc(data.brand.social.facebook)}" target="_blank" rel="noopener">Facebook</a>
                            <a class="contact-outro__social-link" href="${esc(data.brand.social.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
                            <a class="contact-outro__social-link" href="${esc(data.brand.social.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>
                        </nav>
                    </div>
                    <div class="contact-outro__fine-print">
                        <p class="contact-outro__disclosure">Client preview build: studio interior visuals are illustrative design concepts pending replacement with client-cleared installation photography and official TNell vector branding.</p>
                        <a class="editorial-link" href="#main-content">Back to top</a>
                    </div>
                </div>
            </footer>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(fullTitle)}</title>
    <meta name="description" content="${esc(description)}" />
    ${robotsMeta}
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(fullTitle)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(fullTitle)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
    <script src="assets/js/theme-bootb8b0.js?ver1796182290"></script>
    <link href="assets/css/stylesb8b0.css?ver1796182290" rel="stylesheet">
    <link href="assets/css/tnell-theme.css?v=20261211" rel="stylesheet">
    <link rel="icon" type="image/svg+xml" href="assets/img/favicons/favicon.svg" />
    <link rel="icon" href="assets/img/favicons/favicon.ico" />
    ${buildLocalBusinessSchema(data)}
    ${extraSchema}
</head>
<body>${loaderMarkup}
    <div class="${esc(wrapperClass)}" data-page-view>
        <a class="skip-link" href="#main-content">Skip to content</a>

        <header class="site-masthead" data-site-header>
            <div class="site-masthead__bar" data-header-bar>
                <div class="site-masthead__inner container">
                    <a class="site-masthead__brand" href="index.html" aria-label="TNell Wall Frames home">
                        <svg class="tnell-brand-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                            <rect x="4" y="4" width="40" height="40" stroke="currentColor" stroke-width="2.2"/>
                            <rect x="12" y="12" width="24" height="24" stroke="#B49A65" stroke-width="1.8"/>
                            <path d="M4 4L12 12M44 4L36 12M4 44L12 36M44 44L36 36" stroke="currentColor" stroke-width="1.3" stroke-opacity="0.55"/>
                        </svg>
                        <span class="tnell-brand-text">
                            <span>TNell</span>
                            <span class="tnell-brand-sub">Wall Frames</span>
                        </span>
                    </a>

                    <button class="site-masthead__search button button--slider" type="button" data-modal="#search-modal" aria-haspopup="dialog" aria-label="Search TNell Wall Frames" aria-controls="search-modal">
                        <svg class="icon icon-icon-search" width="38" height="38" aria-hidden="true">
                            <use xlink:href="assets/img/symbols.svg#icon-search"></use>
                        </svg>
                    </button>

                    <button class="site-masthead__status button button--slider" type="button" data-modal="#collaboration-modal" aria-haspopup="dialog" aria-controls="collaboration-modal" aria-label="Book a free wall-gallery consultation">
                        <span class="site-masthead__status-full">Free Consultation</span>
                        <span class="site-masthead__status-short" aria-hidden="true">Consult</span>
                    </button>

                    <nav class="site-masthead__nav" aria-label="Main navigation">
                        ${navLinks}
                    </nav>

                    <a class="tnell-masthead-enquiry" href="enquiry-list.html" aria-label="View saved enquiry list" data-page-transition>
                        <span class="tnell-masthead-enquiry__label">Enquiry</span>
                        <span class="tnell-enquiry-count" data-tnell-enquiry-count hidden>0</span>
                    </a>

                    <div class="dropdown-select site-masthead__theme dropdown-select--theme" data-dropdown-select>
                        <select class="dropdown-select__native ui-input" id="header-theme" aria-label="Color theme" data-theme-toggle="">
                            <option value="system" selected>System</option>
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                        </select>
                        <button class="dropdown-select__trigger button button--slider button--control" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="header-theme-list" aria-label="Color theme" data-dropdown-trigger data-magnetic-stationary hidden>
                            <span class="dropdown-select__value" data-dropdown-value></span>
                            <svg class="icon icon-icon-keyboard dropdown-select__arrow" width="12" height="12" aria-hidden="true">
                                <use xlink:href="assets/img/symbols.svg#icon-keyboard"></use>
                            </svg>
                        </button>
                        <div class="dropdown-select__content" id="header-theme-list" role="listbox" aria-label="Color theme" data-dropdown-content inert>
                            <div class="dropdown-select__option" role="option" tabindex="-1" aria-selected="false" data-dropdown-option data-value="system">System</div>
                            <div class="dropdown-select__option" role="option" tabindex="-1" aria-selected="false" data-dropdown-option data-value="light">Light</div>
                            <div class="dropdown-select__option" role="option" tabindex="-1" aria-selected="false" data-dropdown-option data-value="dark">Dark</div>
                        </div>
                    </div>

                    <button class="site-masthead__toggle button button--menu" type="button" data-menu-toggle aria-expanded="false" aria-controls="site-menu" aria-label="Open navigation">
                        <span class="site-masthead__toggle-lines" aria-hidden="true">
                            <span class="site-masthead__toggle-line"></span>
                            <span class="site-masthead__toggle-line"></span>
                        </span>
                    </button>
                </div>
            </div>

            <div class="site-menu-backdrop" data-menu-backdrop aria-hidden="true" hidden></div>
            <div class="site-menu" id="site-menu" role="dialog" aria-modal="false" aria-label="Site navigation" tabindex="-1" data-site-menu hidden inert>
                <div class="site-menu__edition">
                    <span>TNell Wall Frames · Design · Frame · Install</span>
                </div>
                <div class="site-menu__appearance">
                    <span class="site-menu__appearance-label">Color theme</span>
                    <div class="dropdown-select site-menu__theme dropdown-select--theme" data-dropdown-select>
                        <select class="dropdown-select__native ui-input" id="menu-theme" aria-label="Color theme" data-theme-toggle="">
                            <option value="system" selected>System</option>
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                        </select>
                        <button class="dropdown-select__trigger button button--slider button--control" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="menu-theme-list" aria-label="Color theme" data-dropdown-trigger data-magnetic-stationary hidden>
                            <span class="dropdown-select__value" data-dropdown-value></span>
                            <svg class="icon icon-icon-keyboard dropdown-select__arrow" width="12" height="12" aria-hidden="true">
                                <use xlink:href="assets/img/symbols.svg#icon-keyboard"></use>
                            </svg>
                        </button>
                        <div class="dropdown-select__content" id="menu-theme-list" role="listbox" aria-label="Color theme" data-dropdown-content inert>
                            <div class="dropdown-select__option" role="option" tabindex="-1" aria-selected="false" data-dropdown-option data-value="system">System</div>
                            <div class="dropdown-select__option" role="option" tabindex="-1" aria-selected="false" data-dropdown-option data-value="light">Light</div>
                            <div class="dropdown-select__option" role="option" tabindex="-1" aria-selected="false" data-dropdown-option data-value="dark">Dark</div>
                        </div>
                    </div>
                </div>
                <div class="site-menu__view site-menu__view--overview" data-menu-overview>
                    <nav class="site-menu__primary" aria-label="Primary menu">
                        ${menuPrimary}
                        <button class="site-menu__link site-menu__section-toggle button button--slider" type="button" style="--menu-order: 7" aria-expanded="false" aria-controls="menu-sliders" data-menu-section-open>
                            <span class="site-menu__name">Visual Exhibitions</span>
                        </button>
                    </nav>
                    <div class="site-menu__pages">
                        <div class="site-menu__heading">All Services &amp; Pages</div>
                        <nav class="site-menu__grid" aria-label="All TNell pages">
                            <a class="site-menu__page" href="collections.html" data-page-transition>Collections</a>
                            <a class="site-menu__page" href="wall-galleries.html" data-page-transition>Wall Gallery Design</a>
                            <a class="site-menu__page" href="custom-framing.html" data-page-transition>Custom Framing</a>
                            <a class="site-menu__page" href="installation.html" data-page-transition>Installation</a>
                            <a class="site-menu__page" href="corporate.html" data-page-transition>Corporate Solutions</a>
                            <a class="site-menu__page" href="home-details.html" data-page-transition>Featured Exhibition</a>
                            <a class="site-menu__page" href="consultation.html" data-page-transition>Book Consultation</a>
                            <a class="site-menu__page" href="pricing.html" data-page-transition>Pricing Guide</a>
                            <a class="site-menu__page" href="enquiry-list.html" data-page-transition>Enquiry List</a>
                            <a class="site-menu__page" href="faq.html" data-page-transition>FAQ</a>
                            <a class="site-menu__page" href="delivery-installation.html" data-page-transition>Delivery &amp; Care</a>
                            <a class="site-menu__page" href="search.html" data-page-transition>Search</a>
                        </nav>
                    </div>
                </div>
                <div class="site-menu__view site-menu__view--section" id="menu-sliders" data-menu-section hidden>
                    <button class="site-menu__back button button--slider" type="button" data-menu-section-back>
                        <span class="site-menu__back-arrow" aria-hidden="true"></span>
                        <span>Back to menu</span>
                    </button>
                    <h2 class="site-menu__heading">Visual Exhibitions / 06</h2>
                    <nav class="site-menu__primary" aria-label="Visual exhibitions">
                        ${exhibitionLinks}
                    </nav>
                </div>
            </div>
        </header>

        <main class="page-content">
            ${mainHtml}
        </main>
        ${footerHtml}

        <div class="magnetic-cursor" data-magnetic-cursor aria-hidden="true">
            <span class="magnetic-cursor__label" data-cursor-text></span>
        </div>

        <div id="collaboration-modal" class="ui-modal scrollbar-thin" role="dialog" aria-modal="true" aria-labelledby="collaboration-modal-title" aria-hidden="true" inert style="--modal-border-radius: 24px">
            <div class="ui-modal__overlay" aria-hidden="true" data-dismiss></div>
            <div class="ui-modal__wrap">
                <div class="ui-modal__window">
                    <div class="ui-modal__content">
                        <div class="ui-modal__top">
                            <button class="ui-modal__close" type="button" aria-label="Close dialog" data-dismiss>
                                <svg class="icon icon-icon-cross ui-modal__close-icon" width="32" height="32">
                                    <use xlink:href="assets/img/symbols.svg#icon-cross"></use>
                                </svg>
                            </button>
                            <div class="ui-modal__header">
                                <div class="ui-modal__container">
                                    <h2 class="ui-modal__title" id="collaboration-modal-title">Book a free consultation.</h2>
                                </div>
                            </div>
                        </div>
                        <div class="ui-modal__body">
                            <div class="ui-modal__container">
                                <p class="mt-0 mb-6 text-[var(--art-muted)]">Share your space, location in Accra or across Ghana, and framing goal. Completing this form prepares a structured WhatsApp message for TNell Wall Frames (${esc(data.brand.phoneDisplay)}).</p>
                                <form class="correspondence-form" data-tnell-consultation-form novalidate>
                                    <div class="tnell-form-grid">
                                        <div class="input-group">
                                            <label class="ui-label" for="modal-fullname">01 / Full name <span aria-hidden="true">*</span></label>
                                            <input class="ui-input" id="modal-fullname" name="fullName" autocomplete="name" maxlength="100" placeholder="Your full name" required data-error-target="modal-err-name">
                                            <span class="tnell-field-error" id="modal-err-name" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="modal-phone">02 / Phone / WhatsApp <span aria-hidden="true">*</span></label>
                                            <input class="ui-input" id="modal-phone" name="phone" type="tel" autocomplete="tel" maxlength="25" placeholder="055 209 3382 or +233..." required data-error-target="modal-err-phone">
                                            <span class="tnell-field-error" id="modal-err-phone" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="modal-location">03 / Area or City <span aria-hidden="true">*</span></label>
                                            <input class="ui-input" id="modal-location" name="location" maxlength="100" placeholder="e.g. Sakumono, East Legon, Cantonments" required data-error-target="modal-err-location">
                                            <span class="tnell-field-error" id="modal-err-location" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="modal-service">04 / Preferred service</label>
                                            <select class="ui-input" id="modal-service" name="service">
                                                <option value="Free Wall-Gallery Consultation">Free Wall-Gallery Consultation</option>
                                                <option value="Custom Picture Framing">Custom Picture Framing</option>
                                                <option value="Wall Gallery Design & Installation">Wall Gallery Design &amp; Installation</option>
                                                <option value="Corporate / Office Framing">Corporate / Office Framing</option>
                                            </select>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="modal-space">05 / Space type</label>
                                            <select class="ui-input" id="modal-space" name="space">
                                                <option value="Living room">Living room</option>
                                                <option value="Staircase / Hallway">Staircase / Hallway</option>
                                                <option value="Bedroom / Dining">Bedroom / Dining</option>
                                                <option value="Executive Office / Corporate">Executive Office / Corporate</option>
                                            </select>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="modal-email">06 / Email (optional)</label>
                                            <input class="ui-input" id="modal-email" name="email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com" data-error-target="modal-err-email">
                                            <span class="tnell-field-error" id="modal-err-email" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group tnell-form-full">
                                            <label class="ui-label" for="modal-notes">07 / Project details <span aria-hidden="true">*</span></label>
                                            <textarea class="ui-input ui-input--textarea" id="modal-notes" name="projectNotes" rows="4" maxlength="1500" placeholder="How many frames or photographs, preferred finishes (black, walnut, white, champagne gold), or blank wall dimensions?" required data-error-target="modal-err-notes"></textarea>
                                            <span class="tnell-field-error" id="modal-err-notes" aria-live="polite"></span>
                                        </div>
                                    </div>
                                    <div class="correspondence-form__footer">
                                        <p class="correspondence-form__note">Clicking below opens WhatsApp with your summary so you can review, attach wall photos, and send directly to TNell.</p>
                                        <button class="tnell-btn-solid" type="submit">Continue to WhatsApp</button>
                                    </div>
                                    <div data-consultation-status hidden role="status"></div>
                                    <div class="tnell-status-banner" data-whatsapp-handoff hidden>
                                        <p style="margin:0 0 10px;font-weight:600;">Prepared WhatsApp enquiry:</p>
                                        <pre data-whatsapp-preview style="white-space:pre-wrap;font-family:inherit;font-size:13px;margin:0 0 12px;"></pre>
                                        <a class="tnell-btn-solid" data-whatsapp-launch href="${esc(data.brand.whatsappUrl)}" target="_blank" rel="noopener">Open WhatsApp Conversation</a>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div id="search-modal" class="ui-modal scrollbar-thin ui-modal--mobile-full search-modal" role="dialog" aria-modal="true" aria-labelledby="search-modal-title" aria-hidden="true" inert>
            <div class="ui-modal__overlay" aria-hidden="true" data-dismiss></div>
            <div class="ui-modal__wrap">
                <div class="ui-modal__window">
                    <div class="ui-modal__content">
                        <div class="ui-modal__top">
                            <button class="ui-modal__close" type="button" aria-label="Close dialog" data-dismiss>
                                <svg class="icon icon-icon-cross ui-modal__close-icon" width="32" height="32">
                                    <use xlink:href="assets/img/symbols.svg#icon-cross"></use>
                                </svg>
                            </button>
                            <div class="ui-modal__header">
                                <div class="ui-modal__container">
                                    <h2 class="ui-modal__title" id="search-modal-title">Search TNell Wall Frames</h2>
                                    <input class="search-modal__input ui-input" id="search-modal-query" type="search" aria-label="Search collections, projects, services and guides" placeholder="Search frames, wedding galleries, black frames, installation..." autocomplete="off" aria-controls="search-modal-results" data-search-query>
                                </div>
                            </div>
                        </div>
                        <div class="ui-modal__body">
                            <div class="ui-modal__container">
                                <p class="search-modal__message" role="status" data-search-message>Explore TNell services, frame collections, projects and guides, or type to search.</p>
                                <nav class="search-modal__results" id="search-modal-results" aria-label="Search results"></nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="tnell-mobile-dock" role="region" aria-label="Quick contact actions">
        <a class="tnell-mobile-dock__btn tnell-mobile-dock__btn--whatsapp" href="${esc(data.brand.whatsappUrl)}?text=${encodeURIComponent('Hello TNell Wall Frames, I would like to enquire about framing.')}" target="_blank" rel="noopener">WhatsApp</a>
        <a class="tnell-mobile-dock__btn tnell-mobile-dock__btn--consult" href="consultation.html">Book Consultation</a>
    </div>

    <script src="assets/js/mainb8b0.js?ver1796182290"></script>
    <script src="assets/js/tnell-app.js?v=20261211" defer></script>
</body>
</html>
`;
}
