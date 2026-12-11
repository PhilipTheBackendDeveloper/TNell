import { esc, renderPage } from './layout.mjs';

function buildIndexPage(data) {
  const heroSlides = [
    {
      eyebrow: 'TNell Wall Frames · Design · Frame · Install',
      isH1: true,
      title: 'Every Wall Has a Story.',
      summary: 'Turn your favourite memories and empty walls into beautifully designed, professionally framed displays.',
      img: 'assets/img/tnell/supplied-living-room.webp',
      imgSm: 'assets/img/tnell/supplied-living-room-768.webp',
      videoSrc: 'assets/video/hero-background.mp4',
      width: 1600,
      height: 900,
      alt: 'Illustrative design concept: warm living room with a framed family gallery above a cream sofa',
      primaryCta: { label: 'Book a Free Consultation', href: 'consultation.html' },
      secondaryCta: { label: 'Explore Our Collections', href: 'collections.html' },
      linkHref: 'project-details.html?work=family-legacy-gallery',
      linkLabel: 'View 15-piece family concept'
    },
    {
      eyebrow: 'Wedding & Staircase Galleries / 02',
      isH1: false,
      title: 'Designed for the Spaces You Love.',
      summary: 'Custom wooden framing, thoughtful layout planning, and precision staircase or living-room installation across Accra.',
      img: 'assets/img/tnell/supplied-wedding-staircase.webp',
      imgSm: 'assets/img/tnell/supplied-wedding-staircase-768.webp',
      alt: 'Illustrative design concept: framed wedding portrait beside a bright staircase gallery',
      primaryCta: { label: 'Book a Free Consultation', href: 'consultation.html' },
      secondaryCta: { label: 'Explore Our Collections', href: 'collections.html?collection=wedding-portraits' },
      linkHref: 'project-details.html?work=newlywed-staircase-gallery',
      linkLabel: 'View 6-piece wedding concept'
    },
    {
      eyebrow: 'Executive & Showroom Framing / 03',
      isH1: false,
      title: 'Crafted Wood. Levelled to the Millimetre.',
      summary: 'Large-format triptychs and coordinated corporate wall displays tailored for executive offices and show homes.',
      img: 'assets/img/tnell/supplied-office-gallery.webp',
      imgSm: 'assets/img/tnell/supplied-office-gallery-768.webp',
      alt: 'Illustrative design concept: warm executive office with a coordinated framed gallery wall',
      primaryCta: { label: 'Book a Free Consultation', href: 'consultation.html' },
      secondaryCta: { label: 'Explore Corporate Solutions', href: 'corporate.html' },
      linkHref: 'project-details.html?work=corporate-showroom-triptych',
      linkLabel: 'View showroom concept'
    }
  ];

  const heroHtml = heroSlides
    .map((s, idx) => {
      const headingTag = s.isH1 ? 'h1' : 'h2';
      const activeClass = idx === 0 ? ' feature-slider__slide--active' : '';
      const hiddenAttrs = idx === 0 ? '' : ' inert aria-hidden="true"';
      const fetchAttr = idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"';
      return `
                            <article class="feature-slider__slide swiper-slide${activeClass}" aria-label="${idx + 1} of ${heroSlides.length}: ${esc(s.title)}" aria-roledescription="slide"${hiddenAttrs}>
                                <div class="feature-slider__media" data-gsap-enter="film" data-feature-media>
                                    <picture>
                                        <source media="(max-width: 767px)" srcset="${esc(s.imgSm)}">
                                        <img class="feature-slider__image" src="${esc(s.img)}" width="${s.width || 1448}" height="${s.height || 1086}" alt="${esc(s.alt)}" ${fetchAttr}>
                                    </picture>${s.videoSrc ? `
                                    <video class="feature-slider__video" data-feature-video data-video-src="${esc(s.videoSrc)}" muted playsinline preload="none" poster="${esc(s.img)}" aria-hidden="true"></video>` : ''}
                                </div>
                                <div class="feature-slider__content container" data-gsap-enter="title">
                                    <p class="feature-slider__eyebrow">${esc(s.eyebrow)}</p>
                                    <${headingTag} class="feature-slider__title">${esc(s.title)}</${headingTag}>
                                    <div class="feature-slider__detail">
                                        <div>
                                            <p class="feature-slider__summary">${esc(s.summary)}</p>
                                            <div class="tnell-hero-actions">
                                                <a class="tnell-btn-primary" href="${esc(s.primaryCta.href)}" data-page-transition>${esc(s.primaryCta.label)}</a>
                                                <a class="tnell-btn-secondary" href="${esc(s.secondaryCta.href)}" data-page-transition>${esc(s.secondaryCta.label)}</a>
                                            </div>
                                        </div>
                                        <a class="feature-slider__link" href="${esc(s.linkHref)}" data-page-transition>
                                            <span class="feature-slider__link-text">${esc(s.linkLabel)}</span>
                                            <span class="feature-slider__link-arrow" aria-hidden="true">
                                                <svg class="icon icon-icon-arrow-left" width="24" height="24" fill="none" focusable="false">
                                                    <use xlink:href="assets/img/symbols.svg#icon-arrow-left"></use>
                                                </svg>
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            </article>`;
    })
    .join('\n');

  const cardModifiers = ['study-card--lead', 'study-card--offset', 'study-card--panorama', 'study-card--portrait', 'study-card--closing'];
  const effects = ['scan', 'slices', 'halftone', 'exposure', 'raster'];
  const projectCards = data.projects
    .map(
      (p, idx) => `
                            <article class="study-card ${cardModifiers[idx % cardModifiers.length]}" id="${esc(p.id)}" data-work-card>
                                <a class="study-card__link" href="project-details.html?work=${esc(p.id)}" data-work-id="${esc(p.id)}" data-page-transition>
                                    <div class="study-card__masthead">
                                        <span class="study-card__index" aria-hidden="true" data-work-count>${esc(p.number)}</span>
                                        <span class="study-card__category eyebrow">${esc(p.subtitle)} · Concept</span>
                                    </div>
                                    <div class="study-card__media" data-gsap-scroll="mask" data-image-effect="${effects[idx % effects.length]}" data-scroll-color>
                                        <img class="study-card__image" src="${esc(p.image)}" width="1152" height="864" alt="${esc(p.alt)}" loading="lazy" data-project-image data-work-id="${esc(p.id)}">
                                        <span class="study-card__view eyebrow" aria-hidden="true">Explore case study</span>
                                    </div>
                                    <div class="study-card__caption">
                                        <h3 class="study-card__title">${esc(p.title)}</h3>
                                        <span class="eyebrow">${esc(p.number)} / ${esc(p.category)}</span>
                                    </div>
                                </a>
                            </article>`
    )
    .join('\n');

  const featuredCats = [
    { label: 'Family Portraits', href: 'collections.html?collection=family-portraits', img: 'assets/img/tnell/supplied-family-gallery-768.webp' },
    { label: 'Wedding Portraits', href: 'collections.html?collection=wedding-portraits', img: 'assets/img/tnell/supplied-wedding-staircase-768.webp' },
    { label: 'Abstract Art', href: 'collections.html?collection=abstract-artwork', img: 'assets/img/tnell/supplied-abstract-art-768.webp' },
    { label: 'Lux Glossy', href: 'collections.html?collection=lux-glossy', img: 'assets/img/tnell/supplied-family-portrait-768.webp' },
    { label: 'Paper Art', href: 'collections.html?collection=paper-art', img: 'assets/img/tnell/supplied-dining-room.webp' }
  ];

  const categoryCards = featuredCats
    .map(
      (c) => `
                            <article class="project-categories__card" data-gsap-scroll="wipe-right">
                                <a class="project-categories__link" href="${esc(c.href)}" data-page-transition data-magnetic-stationary>
                                    <img class="project-categories__image" src="${esc(c.img)}" alt="" loading="lazy" decoding="async">
                                    <h3 class="project-categories__name">${esc(c.label)}</h3>
                                </a>
                            </article>`
    )
    .join('\n');

  const journalTop3 = data.journal.slice(0, 3);
  const journalEntries = journalTop3
    .map(
      (j, idx) => `
                                <a class="field-notes__entry" id="note-${esc(j.id)}" href="blog-single.html?post=${esc(j.id)}" data-gsap-scroll="rise" data-note-preview="${esc(j.id)}"${idx === 0 ? ' data-note-active' : ''}>
                                    <img class="field-notes__thumbnail" src="${esc(j.image)}" alt="" width="100" height="100" loading="lazy" decoding="async" data-magnetic-decoration>
                                    <div class="field-notes__entry-copy">
                                        <span class="field-notes__entry-type eyebrow">${esc(j.categoryLabel)}</span>
                                        <h3 class="field-notes__entry-title" id="note-title-${esc(j.id)}">${esc(j.title)}</h3>
                                    </div>
                                    <svg class="icon icon-icon-arrow-left field-notes__arrow link-arrow" width="30" height="30" aria-hidden="true" focusable="false">
                                        <use xlink:href="assets/img/symbols.svg#icon-arrow-left"></use>
                                    </svg>
                                </a>`
    )
    .join('\n');

  const journalPreviews = journalTop3
    .map(
      (j, idx) => `
                                <img class="field-notes__preview-image" src="${esc(j.image)}" alt="" loading="lazy" decoding="async" data-note-image="${esc(j.id)}"${idx === 0 ? ' data-note-active' : ''}>`
    )
    .join('\n');

  const segments = Array.from({ length: 24 }, (_, i) => `<span class="segmented-progress__segment" style="--segment: ${i}" aria-hidden="true"></span>`).join('\n                        ');

  const mainHtml = `
                <section class="feature-slider" id="main-content" aria-label="Featured TNell wall gallery concepts" aria-roledescription="carousel" data-feature-slider>
                    <div class="feature-slider__viewport swiper" data-feature-swiper>
                        <div class="swiper-wrapper">
                            ${heroHtml}
                        </div>
                        <button class="button button--slider slider-arrow slider-arrow--prev swiper-no-swiping" type="button" aria-label="Previous slide" data-feature-prev data-magnetic-stationary>
                            <span class="slider-arrow__glyph slider-arrow__glyph--prev" aria-hidden="true"></span>
                        </button>
                        <button class="button button--slider slider-arrow slider-arrow--next swiper-no-swiping" type="button" aria-label="Next slide" data-feature-next data-magnetic-stationary>
                            <span class="slider-arrow__glyph slider-arrow__glyph--next" aria-hidden="true"></span>
                        </button>
                    </div>
                    <button class="button button--slider feature-slider__video-toggle" type="button" data-feature-video-toggle aria-pressed="false" hidden>Play film</button>
                    <div class="feature-slider__controls container" data-gsap-enter="rise" data-feature-controls hidden>
                        <div class="feature-slider__index" aria-label="Choose a wall concept">
                            <button class="feature-slider__select" type="button" data-feature-select="0" aria-label="Show Every Wall Has a Story" aria-pressed="true">01<span class="feature-slider__index-line" aria-hidden="true"></span></button>
                            <button class="feature-slider__select" type="button" data-feature-select="1" aria-label="Show Wedding Staircase Concept" aria-pressed="false">02<span class="feature-slider__index-line" aria-hidden="true"></span></button>
                            <button class="feature-slider__select" type="button" data-feature-select="2" aria-label="Show Corporate Showroom Concept" aria-pressed="false">03<span class="feature-slider__index-line" aria-hidden="true"></span></button>
                        </div>
                        <div class="feature-slider__arrows">
                            <button class="feature-slider__step" type="button" data-feature-prev>Previous</button>
                            <span aria-hidden="true">/</span>
                            <button class="feature-slider__step" type="button" data-feature-next>Next</button>
                        </div>
                    </div>
                    <div class="segmented-progress feature-slider__progress" role="progressbar" aria-label="Current slide progress" aria-valuemin="0" aria-valuemax="24" aria-valuenow="0" data-feature-progress="">
                        ${segments}
                    </div>
                    <p class="feature-slider__status" aria-live="polite" aria-atomic="true" data-feature-status></p>
                </section>

                <section class="tnell-promise-band" aria-label="TNell core service proposition">
                    <div class="container">
                        <div class="tnell-promise-band__inner">
                            <div class="tnell-promise-band__step">
                                <span class="tnell-promise-band__kicker">01 / Design</span>
                                <h2 class="tnell-promise-band__title">Space &amp; Layout Planning</h2>
                                <p class="tnell-promise-band__desc">We understand your room proportions, wall width, and personal memories before recommending frame scale or arrangement.</p>
                            </div>
                            <div class="tnell-promise-band__step">
                                <span class="tnell-promise-band__kicker">02 / Frame</span>
                                <h2 class="tnell-promise-band__title">Custom Wooden Craft</h2>
                                <p class="tnell-promise-band__desc">Crafted wooden picture frames in black, natural walnut, white, and champagne gold with matte or glossy print options.</p>
                            </div>
                            <div class="tnell-promise-band__step">
                                <span class="tnell-promise-band__kicker">03 / Install</span>
                                <h2 class="tnell-promise-band__title">Levelled &amp; Mounted</h2>
                                <p class="tnell-promise-band__desc">From site measurements in Accra to laser-guided spacing and secure mounting—we finish the entire wall without stress.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="work-index" id="work" aria-labelledby="archive-title" data-work-index>
                    <div class="container">
                        <div class="work-index__heading" data-gsap-scroll="title">
                            <p class="eyebrow">01 / Wall-Gallery Showcases · Illustrative Concepts</p>
                            <h2 class="work-index__title" id="archive-title">Homes &amp; Offices.<br>Properly Finished.</h2>
                            <p class="work-index__intro">Five illustrative gallery-wall concepts inspired by TNell Wall Frames’ documented residential, wedding, motivational, and corporate projects in Ghana. Visual renders are marked as design inspiration until replaced with client-cleared installation photography.</p>
                        </div>
                        <div class="work-index__grid">
                            ${projectCards}
                        </div>
                        <div class="work-index__foot">
                            <p class="eyebrow">Design · Frame · Install — Sakumono Estate, Accra</p>
                            <a class="editorial-link" href="projects.html" data-page-transition>Browse all wall-gallery concepts</a>
                        </div>
                    </div>
                </section>

                <section class="work-process" aria-labelledby="work-process-title" data-work-process>
                    <div class="container">
                        <header class="work-process__header" data-gsap-scroll="title">
                            <h2 class="work-process__title" id="work-process-title">Design. Frame.<br>Install.</h2>
                            <p class="work-process__intro">From a bare plaster wall to a measured, framed, and cleanly mounted display—one accountable studio from start to finish.</p>
                        </header>
                        <div class="work-process__layout" data-process-layout>
                            <div class="work-process__track" data-process-track aria-hidden="true">
                                <div class="work-process__marker" data-process-marker></div>
                                <div class="work-process__marker" data-process-marker></div>
                                <div class="work-process__marker" data-process-marker></div>
                            </div>
                            <div class="work-process__presentation">
                                <ol class="work-process__steps">
                                    <li class="work-process__step" data-process-step>
                                        <div class="work-process__copy" data-gsap-scroll="rise">
                                            <h3 class="work-process__stage-title">01 / Design</h3>
                                            <p class="work-process__caption">Send a photo of your blank wall or book a measurement consultation. We map frame counts, aspect ratios, and spacing to fit your furniture and light.</p>
                                        </div>
                                        <img class="work-process__inline-image" src="assets/img/tnell/transform-before.webp" alt="Illustrative blank living-room wall ready for measurement and gallery design." loading="lazy" decoding="async">
                                    </li>
                                    <li class="work-process__step" data-process-step>
                                        <div class="work-process__copy" data-gsap-scroll="rise">
                                            <h3 class="work-process__stage-title">02 / Frame</h3>
                                            <p class="work-process__caption">Select wooden moulding finishes and matte or glossy print finishes. Every piece is printed, mounted, and quality-checked in custom dimensions.</p>
                                        </div>
                                        <img class="work-process__inline-image" src="assets/img/tnell/detail-gold-geometric.webp" alt="Illustrative close-up of framed artwork in champagne gold and matte black timber frames." loading="lazy" decoding="async">
                                    </li>
                                    <li class="work-process__step" data-process-step>
                                        <div class="work-process__copy" data-gsap-scroll="rise">
                                            <h3 class="work-process__stage-title">03 / Install</h3>
                                            <p class="work-process__caption">Our installation team delivers, checks alignments with precision leveling, and mounts every frame securely so you never have to guess with a hammer.</p>
                                        </div>
                                        <img class="work-process__inline-image" src="assets/img/tnell/transform-after.webp" alt="Illustrative completed six-piece gallery wall mounted neatly above a living-room sofa." loading="lazy" decoding="async">
                                    </li>
                                </ol>
                                <div class="work-process__frame" aria-hidden="true">
                                    <img class="work-process__layer" src="assets/img/tnell/transform-before.webp" alt="" loading="lazy" decoding="async" data-process-layer>
                                    <img class="work-process__layer" src="assets/img/tnell/detail-gold-geometric.webp" alt="" loading="lazy" decoding="async" data-process-layer>
                                    <img class="work-process__layer" src="assets/img/tnell/transform-after.webp" alt="" loading="lazy" decoding="async" data-process-layer>
                                </div>
                            </div>
                        </div>
                        <div class="work-process__progress" data-process-progress aria-hidden="true">
                            <span class="work-process__progress-segment"></span>
                            <span class="work-process__progress-segment"></span>
                            <span class="work-process__progress-segment"></span>
                        </div>
                    </div>
                </section>

                <section class="tnell-transform-section" aria-labelledby="transform-title">
                    <div class="container">
                        <div class="tnell-transform-header">
                            <div>
                                <p class="eyebrow">02 / Illustrative Wall Transformation</p>
                                <h2 class="tnell-transform-title" id="transform-title">From blank plaster<br>to finished room.</h2>
                            </div>
                            <div>
                                <p class="tnell-transform-intro">Drag the handle or use Left/Right arrow keys to compare an empty living-room wall against a balanced 6-piece black and natural walnut gallery layout. <strong>Note:</strong> Illustrative design concept showing TNell's design-and-install approach.</p>
                            </div>
                        </div>

                        <div class="tnell-before-after" data-before-after>
                            <img class="tnell-before-after__img" src="assets/img/tnell/transform-before.webp" width="1152" height="864" alt="Before framing: sunlit blank ivory living-room wall above an oatmeal linen sofa" loading="lazy" decoding="async">
                            <img class="tnell-before-after__img tnell-before-after__after" src="assets/img/tnell/transform-after.webp" width="1152" height="864" alt="After illustrative framing transformation: six-piece matte black and walnut gallery wall centered above the sofa" loading="lazy" decoding="async">
                            <div class="tnell-before-after__divider" aria-hidden="true"></div>
                            <div class="tnell-before-after__handle" data-before-after-handle aria-hidden="true">↔</div>
                            <span class="tnell-before-after__tag tnell-before-after__tag--after">After · Concept</span>
                            <span class="tnell-before-after__tag tnell-before-after__tag--before">Before</span>
                            <input class="tnell-before-after__range" type="range" min="0" max="100" value="52" aria-label="Before and after gallery wall comparison slider" data-before-after-range>
                            <span class="sr-only" aria-live="polite" data-before-after-live>Showing 52% framed gallery after view</span>
                        </div>
                        <div class="tnell-transform-caption">
                            <span>Illustrative concept · 6-piece matte black &amp; walnut configuration</span>
                            <a class="editorial-link" href="consultation.html" data-page-transition>Request a custom layout for your wall</a>
                        </div>
                    </div>
                </section>

                <section class="practice-profile" id="about" aria-labelledby="practice-title">
                    <div class="practice-profile__inner container">
                        <div class="practice-profile__image-wrap" data-section-reveal>
                            <img class="practice-profile__image" src="assets/img/tnell/about-staircase-portrait.webp" width="1000" height="1200" alt="Illustrative design concept: black and walnut framed monochrome wedding portraits on an oak staircase" loading="lazy">
                            <span class="practice-profile__image-note eyebrow">Craftsmanship &amp; Precision / Illustrative Concept</span>
                        </div>
                        <div class="practice-profile__content">
                            <p class="eyebrow">03 / Craftsmanship &amp; About TNell</p>
                            <h2 class="practice-profile__title" id="practice-title">Real wood.<br>Measured care.</h2>
                            <p class="practice-profile__lead">Founded in Accra in 2019, TNell Wall Frames helps working professionals, families, and businesses turn photos stuck on phones and blank walls into composed spaces.</p>
                            <p class="practice-profile__text">Our frames are crafted from wood—not fragile glass-frame structures—with matte or glossy print options tailored to your room lighting and scale. Every project starts with clear guidance, transparent quotation in GHS (GH₵), and attentive mounting.</p>
                            <div class="tnell-hero-actions">
                                <a class="tnell-btn-solid" href="about.html" data-page-transition>About TNell Wall Frames</a>
                                <a class="tnell-btn-outline" href="custom-framing.html" data-page-transition>Explore Frame Craft</a>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="project-categories" aria-labelledby="project-categories-title">
                    <div class="container">
                        <header class="project-categories__header" data-gsap-scroll="title">
                            <h2 class="project-categories__title" id="project-categories-title">Featured Collections.</h2>
                            <a class="editorial-link" href="collections.html" data-page-transition>Browse full catalogue</a>
                        </header>
                        <div class="project-categories__grid">
                            ${categoryCards}
                        </div>
                    </div>
                </section>

                <section class="tnell-promise-band" aria-labelledby="trust-title">
                    <div class="container">
                        <div style="margin-bottom: 24px;">
                            <p class="eyebrow">04 / Client Experience &amp; Transparency</p>
                            <h2 id="trust-title" style="font-size: clamp(28px, 3vw, 42px); line-height: 1.05; margin: 8px 0 0;">Built on clarity from first message to final nail.</h2>
                        </div>
                        <div class="tnell-promise-band__inner">
                            <div class="tnell-promise-band__step">
                                <span class="tnell-promise-band__kicker">Consultation First</span>
                                <h3 class="tnell-promise-band__title">No Guesswork</h3>
                                <p class="tnell-promise-band__desc">Send a wall photo or request a site measurement before paying. We confirm sizing, finish, and total GHS quote upfront.</p>
                            </div>
                            <div class="tnell-promise-band__step">
                                <span class="tnell-promise-band__kicker">Delivery &amp; Mounting</span>
                                <h3 class="tnell-promise-band__title">Clear Logistics</h3>
                                <p class="tnell-promise-band__desc">Delivery zones, fragile-piece transport, and whether mounting is included are confirmed explicitly in writing with every quote.</p>
                            </div>
                            <div class="tnell-promise-band__step">
                                <span class="tnell-promise-band__kicker">Verified Feedback</span>
                                <h3 class="tnell-promise-band__title">Client Reviews Pending</h3>
                                <p class="tnell-promise-band__desc">Permission-cleared customer testimonials and completed installation photos will appear here once approved by TNell management.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="field-notes" id="journal" aria-labelledby="notes-title" data-field-notes>
                    <div class="container">
                        <div class="field-notes__heading" data-gsap-scroll="title">
                            <p class="eyebrow">05 / Wall &amp; Framing Journal</p>
                            <h2 class="field-notes__title" id="notes-title">Framing guides.</h2>
                            <a class="editorial-link" href="blog-list.html" data-page-transition>Read all articles</a>
                        </div>
                        <div class="field-notes__layout">
                            <div class="field-notes__list">
                                ${journalEntries}
                            </div>
                            <a class="field-notes__preview" href="blog-single.html?post=${esc(journalTop3[0].id)}" aria-labelledby="note-title-${esc(journalTop3[0].id)}" data-field-notes-preview data-magnetic-stationary data-gsap-scroll="wipe-right" data-page-transition>
                                ${journalPreviews}
                            </a>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'index.html',
    title: 'Custom Picture Framing & Gallery Wall Installation in Accra | TNell Wall Frames',
    description: 'TNell Wall Frames helps homeowners, families, and corporate offices in Accra design, frame, and professionally install custom wooden picture frames and gallery walls.',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-home',
    includeLoader: true,
    mainHtml
  });
}

function buildHomeDetailsPage(data) {
  const slides = data.projects
    .map(
      (p, idx) => `
                                <img class="gallery-image" src="${esc(p.image)}" width="1152" height="864" alt="${esc(p.alt)}" decoding="async" loading="${idx === 0 ? 'eager' : 'lazy'}" data-gallery-image data-work-id="${esc(p.id)}" draggable="false"${idx === 0 ? '' : ' hidden'}>`
    )
    .join('\n');

  const captions = data.projects
    .map(
      (p, idx) => `
                                <article class="gallery-caption" role="group" aria-roledescription="slide" aria-label="${esc(p.number)} of ${data.projects.length}: ${esc(p.title)}" data-gallery-caption data-text-wave-group data-work-id="${esc(p.id)}"${idx === 0 ? '' : ' hidden'}>
                                    <p class="gallery-caption__category">${esc(p.subtitle)} · Concept</p>
                                    <h2 class="gallery-caption__title">
                                        <a class="gallery-caption__title-link" href="project-details.html?work=${esc(p.id)}" data-work-id="${esc(p.id)}" data-page-transition data-text-wave="letters">${esc(p.title)}</a>
                                    </h2>
                                    <span class="gallery-caption__medium">${esc(p.specs.configuration)} / ${esc(p.specs.frameProfile)}</span>
                                </article>`
    )
    .join('\n');

  const thumbs = data.projects
    .map(
      (p, idx) => `
                                                <button class="gallery-pagination__item swiper-slide" type="button" aria-label="Show ${esc(p.title)}" aria-pressed="${idx === 0 ? 'true' : 'false'}" data-gallery-select="${idx}">
                                                    <span class="gallery-pagination__preview">
                                                        <img class="gallery-pagination__image" src="${esc(p.image)}" width="1152" height="864" alt="" loading="lazy" decoding="async">
                                                    </span>
                                                </button>`
    )
    .join('\n');

  const stories = data.projects
    .map(
      (p, idx) => `
                            <article class="gallery-story" data-gallery-story data-text-wave-group data-work-id="${esc(p.id)}"${idx === 0 ? '' : ' hidden'}>
                                <p class="gallery-story__label">Wall Gallery Concept / ${esc(p.number)}</p>
                                <p class="gallery-story__text" data-text-wave="words">${esc(p.challenge)} ${esc(p.approach)}</p>
                                <a class="gallery-story__details editorial-link" href="project-details.html?work=${esc(p.id)}" data-magnetic data-page-transition data-work-id="${esc(p.id)}">Explore this concept</a>
                            </article>`
    )
    .join('\n');

  const mainHtml = `
                <section class="gallery-slider" id="main-content" aria-label="Featured TNell wall gallery showcase" aria-roledescription="carousel" data-gallery-slider>
                    <div class="gallery-slider__inner container">
                        <div class="gallery-slider__edition">
                            <h1 class="gallery-slider__heading" data-gsap-enter="title">Wall Gallery<span class="gallery-slider__accent">.</span></h1>
                            <div class="gallery-slider__edition-links">
                                <span>Illustrative Wall Concepts / Accra</span>
                                <a class="editorial-link" href="projects.html" data-page-transition>All Gallery Concepts</a>
                            </div>
                        </div>

                        <div class="gallery-slider__stage">
                            <div class="gallery-slider__media" data-gsap-enter="mask" data-gallery-stage>
                                ${slides}
                                <button class="button button--slider slider-arrow slider-arrow--prev swiper-no-swiping" type="button" aria-label="Previous slide" data-gallery-prev data-magnetic-stationary>
                                    <span class="slider-arrow__glyph slider-arrow__glyph--prev" aria-hidden="true"></span>
                                </button>
                                <button class="button button--slider slider-arrow slider-arrow--next swiper-no-swiping" type="button" aria-label="Next slide" data-gallery-next data-magnetic-stationary>
                                    <span class="slider-arrow__glyph slider-arrow__glyph--next" aria-hidden="true"></span>
                                </button>
                                <div class="gallery-slider__image-tools">
                                    <button class="button button--slider gallery-control gallery-control--fullscreen gallery-slider__control" type="button" aria-label="Open fullscreen" title="Open fullscreen" data-gallery-fullscreen hidden>
                                        <svg class="icon icon-icon-expand gallery-control__icon" width="24" height="24" fill="none" aria-hidden="true" focusable="false">
                                            <use xlink:href="assets/img/symbols.svg#icon-expand"></use>
                                        </svg>
                                    </button>
                                </div>
                                <div class="gallery-slider__fullscreen-controls">
                                    <span class="gallery-slider__fullscreen-status" data-gallery-fullscreen-status></span>
                                    <div class="gallery-slider__fullscreen-navigation">
                                        <button class="button button--slider gallery-control gallery-control--prev gallery-slider__control" type="button" aria-label="Previous image" title="Previous image" data-gallery-prev>
                                            <svg class="icon icon-icon-arrow-left gallery-control__icon" width="24" height="24" fill="none" aria-hidden="true" focusable="false">
                                                <use xlink:href="assets/img/symbols.svg#icon-arrow-left"></use>
                                            </svg>
                                        </button>
                                        <button class="button button--slider gallery-control gallery-control--next gallery-slider__control" type="button" aria-label="Next image" title="Next image" data-gallery-next>
                                            <svg class="icon icon-icon-arrow-left gallery-control__icon" width="24" height="24" fill="none" aria-hidden="true" focusable="false">
                                                <use xlink:href="assets/img/symbols.svg#icon-arrow-left"></use>
                                            </svg>
                                        </button>
                                    </div>
                                    <button class="button button--slider gallery-control gallery-control--exit-fullscreen gallery-slider__control gallery-slider__fullscreen-close" type="button" aria-label="Close fullscreen" title="Close fullscreen" data-gallery-exit-fullscreen>
                                        <svg class="icon icon-icon-cross gallery-control__icon" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">
                                            <use xlink:href="assets/img/symbols.svg#icon-cross"></use>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div class="gallery-slider__captions">
                                ${captions}
                            </div>
                            <div class="gallery-slider__footer" data-gsap-enter="rise">
                                <div class="gallery-slider__pagination">
                                    <div class="gallery-pagination">
                                        <div class="gallery-pagination__track swiper" role="group" aria-label="Choose wall gallery concept" data-gallery-thumbnails>
                                            <div class="gallery-pagination__slides swiper-wrapper">
                                                ${thumbs}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="gallery-slider__stories">
                            ${stories}
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'home-details.html',
    title: 'Featured Wall-Gallery Exhibition',
    description: 'Interactive showcase of TNell Wall Frames gallery layouts across family rooms, staircases, and corporate interiors.',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-home-details',
    mainHtml
  });
}

function buildProjectsPage(data) {
  const cats = ['Family Gallery', 'Wedding', 'Corporate', 'Motivational', 'Statement Piece'];
  const filterBtns = cats
    .map(
      (c) => `<button class="projects-intro__index-link button button--control" type="button" data-project-filter="${esc(c)}" aria-controls="collection-grid" aria-pressed="false">${esc(c)}</button>`
    )
    .join('\n                            ');

  const itemClasses = ['project-collection__item--opening', 'project-collection__item--object', 'project-collection__item--frame', 'project-collection__item--person', 'project-collection__item--sound'];
  const effects = ['scan', 'slices', 'halftone', 'exposure', 'raster'];

  const itemsHtml = data.projects
    .map(
      (p, idx) => `
                            <div class="project-collection__item ${itemClasses[idx % itemClasses.length]}" data-project-category="${esc(p.category)}">
                                <article class="study-card study-card--collection" id="${esc(p.id)}" data-work-card>
                                    <a class="study-card__link" href="project-details.html?work=${esc(p.id)}" data-work-id="${esc(p.id)}" data-page-transition>
                                        <div class="study-card__masthead">
                                            <span class="study-card__index" aria-hidden="true" data-work-count>${esc(p.number)}</span>
                                            <span class="study-card__category eyebrow">${esc(p.subtitle)} · Concept</span>
                                        </div>
                                        <div class="study-card__media" data-gsap-scroll="mask" data-image-effect="${effects[idx % effects.length]}" data-scroll-color>
                                            <img class="study-card__image" src="${esc(p.image)}" width="1152" height="864" alt="${esc(p.alt)}" loading="lazy" data-project-image data-work-id="${esc(p.id)}">
                                            <span class="study-card__view eyebrow" aria-hidden="true">View case study</span>
                                        </div>
                                        <div class="study-card__caption">
                                            <h3 class="study-card__title">${esc(p.title)}</h3>
                                            <span class="eyebrow">${esc(p.number)} / ${esc(p.category)}</span>
                                        </div>
                                    </a>
                                </article>
                                <p class="project-collection__description">${esc(p.challenge)} <em>(${esc(p.imageryStatus)})</em></p>
                            </div>`
    )
    .join('\n');

  const mainHtml = `
                <section class="projects-intro" id="main-content" aria-labelledby="projects-page-title">
                    <div class="container">
                        <div class="projects-intro__edition">
                            <span>TNell Wall Frames / Wall Galleries</span>
                            <span>Design · Frame · Install</span>
                        </div>
                        <h1 class="projects-intro__title" data-gsap-enter="title" id="projects-page-title">Wall<br>galleries<span class="projects-intro__dot">.</span></h1>
                        <div class="projects-intro__bottom" data-gsap-enter="rise">
                            <span class="projects-intro__count">01—0${data.projects.length} / Concept Archive</span>
                            <p class="projects-intro__description">Illustrative gallery-wall compositions modeled around TNell's real service scopes: family grids, newlywed staircases, executive showrooms, and living-room statement walls.</p>
                            <a class="editorial-link" href="consultation.html" data-page-transition>Plan your own wall</a>
                        </div>
                        <div class="projects-intro__index" data-project-filters role="group" aria-label="Filter wall galleries by category">
                            <button class="projects-intro__index-link button button--control" type="button" data-project-filter="" aria-controls="collection-grid" aria-pressed="true">All</button>
                            ${filterBtns}
                        </div>
                    </div>
                </section>

                <section class="project-collection" id="work" aria-labelledby="collection-title" data-work-index>
                    <div class="container">
                        <div class="project-collection__heading" data-gsap-scroll="title">
                            <h2 class="project-collection__label" id="collection-title">Wall gallery archive / <span data-project-count aria-live="polite">${data.projects.length} concepts</span></h2>
                            <p class="project-collection__note">Select a category above or open any concept for frame &amp; mounting details.</p>
                        </div>
                        <div class="project-collection__grid" id="collection-grid" data-project-grid>
                            ${itemsHtml}
                        </div>
                        <div class="project-collection__end">
                            <p class="project-collection__label">Ready to turn a blank wall into a finished gallery?</p>
                            <a class="editorial-link" href="consultation.html" data-page-transition>Book a free wall consultation</a>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'projects.html',
    title: 'Wall Gallery Projects & Installations',
    description: 'Explore TNell Wall Frames residential, wedding staircase, family grid, motivational, and corporate wall-gallery installation concepts.',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-projects',
    mainHtml
  });
}

function buildProjectDetailsPage(data) {
  const heroPanels = data.projects
    .map((p, idx) => {
      const hiddenAttr = idx === 0 ? '' : ' hidden';
      return `
                            <article data-project-panel="${esc(p.id)}" data-project-title="${esc(p.title)}" data-project-description="${esc(p.challenge)}"${hiddenAttr}>
                                <div class="project-hero__edition">
                                    <a href="projects.html" data-magnetic data-page-transition>All wall galleries</a>
                                    <span>Concept Case Study / ${esc(p.number)} of ${data.projects.length}</span>
                                </div>
                                <div class="project-hero__composition">
                                    <div class="project-hero__copy" data-gsap-enter="title">
                                        <p class="project-hero__category">${esc(p.category)} · Illustrative Concept</p>
                                        <h1 class="project-hero__title" data-text-scramble data-scramble-pending>${esc(p.title)}</h1>
                                        <p class="project-hero__intro" data-text-scramble data-scramble-pending data-scramble-delay="140">${esc(p.challenge)}</p>
                                        <div class="tnell-hero-actions" style="margin-top:18px;">
                                            <a class="tnell-btn-solid" href="${esc(data.brand.whatsappUrl)}?text=${encodeURIComponent(`Hi TNell Wall Frames, I'd like a quote for a "${p.title}" setup for my wall.`)}" target="_blank" rel="noopener">Get a Quote on WhatsApp</a>
                                            <a class="tnell-btn-outline" href="#story-${esc(p.id)}">Case Study Details</a>
                                        </div>
                                    </div>
                                    <figure class="project-hero__figure">
                                        <div class="project-hero__media" data-gsap-enter="mask" data-image-effect="scan" data-scroll-color data-transition-frame>
                                            <img class="project-hero__image" src="${esc(p.image)}" width="1152" height="864" alt="${esc(p.alt)}" loading="${idx === 0 ? 'eager' : 'lazy'}" data-project-image data-work-id="${esc(p.id)}">
                                        </div>
                                        <figcaption class="project-hero__caption">
                                            <span>${esc(p.location)}</span>
                                            <span>${esc(p.imageryStatus)}</span>
                                        </figcaption>
                                    </figure>
                                </div>
                                <dl class="project-hero__facts" data-gsap-scroll="rise">
                                    <div>
                                        <dt class="project-hero__term">Configuration</dt>
                                        <dd class="project-hero__value">${esc(p.specs.configuration)}</dd>
                                    </div>
                                    <div>
                                        <dt class="project-hero__term">Frame Profile</dt>
                                        <dd class="project-hero__value">${esc(p.specs.frameProfile)}</dd>
                                    </div>
                                    <div>
                                        <dt class="project-hero__term">Matting</dt>
                                        <dd class="project-hero__value">${esc(p.specs.matting)}</dd>
                                    </div>
                                    <div>
                                        <dt class="project-hero__term">Service Scope</dt>
                                        <dd class="project-hero__value">${esc(p.specs.service)}</dd>
                                    </div>
                                </dl>
                            </article>`;
    })
    .join('\n');

  const storyPanels = data.projects
    .map((p, idx) => {
      const hiddenAttr = idx === 0 ? '' : ' hidden';
      return `
                            <article data-project-panel="${esc(p.id)}"${hiddenAttr}>
                                <div class="project-story__intro" id="story-${esc(p.id)}">
                                    <p class="section-kicker">01 / Design &amp; Installation Approach</p>
                                    <div>
                                        <h2 class="project-story__title" data-text-scramble data-scramble-pending>From wall measurement to balanced hang.</h2>
                                        <div class="project-story__text">
                                            <p class="project-story__paragraph"><strong>Design approach:</strong> ${esc(p.approach)}</p>
                                            <p class="project-story__paragraph"><strong>Installation process:</strong> ${esc(p.installation)} Quote, delivery schedule, and wall-surface hardware are confirmed after your free consultation.</p>
                                        </div>
                                        <div class="tnell-hero-actions" style="margin-top:24px;">
                                            <a class="tnell-btn-solid" href="consultation.html" data-page-transition>Design My Wall</a>
                                            <a class="tnell-btn-outline" href="collections.html" data-page-transition>Browse Frame Styles</a>
                                        </div>
                                    </div>
                                </div>
                            </article>`;
    })
    .join('\n');

  const navPanels = data.projects
    .map((p, idx) => {
      const next = data.projects[(idx + 1) % data.projects.length];
      const hiddenAttr = idx === 0 ? '' : ' hidden';
      return `
                        <div data-project-panel="${esc(p.id)}"${hiddenAttr}>
                            <div class="project-navigation__content">
                                <div>
                                    <p class="section-kicker">Next Wall Concept</p>
                                    <a class="project-navigation__next" href="project-details.html?work=${esc(next.id)}" data-page-transition>
                                        ${esc(next.title)}
                                    </a>
                                </div>
                                <div class="project-navigation__continuation" data-project-continuation hidden>
                                    <span data-continuation-label>Keep scrolling to view ${esc(next.title)}</span>
                                    <div class="segmented-progress" data-continuation-progress>
                                        ${Array.from({ length: 12 }, (_, s) => `<span class="segmented-progress__segment" style="--segment:${s}" aria-hidden="true"></span>`).join('')}
                                    </div>
                                </div>
                            </div>
                        </div>`;
    })
    .join('\n');

  const mainHtml = `
                <div data-project-details>
                    <section class="project-hero" id="main-content" aria-label="Wall gallery concept overview">
                        <div class="container">
                            ${heroPanels}
                        </div>
                    </section>
                    <section class="project-story" aria-label="Project specifications and workflow">
                        <div class="container">
                            ${storyPanels}
                        </div>
                    </section>
                    <section class="project-navigation" aria-label="Next wall gallery concept">
                        <div class="container">
                            ${navPanels}
                        </div>
                    </section>
                </div>`;

  return renderPage({
    data,
    filename: 'project-details.html',
    title: 'Wall Gallery Case Study',
    description: 'Detailed look at TNell Wall Frames wall-gallery layouts, wood frame profiles, and precision installation approach.',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-project-details',
    mainHtml
  });
}

function buildAboutPage(data) {
  const mainHtml = `
                <section class="studio-heading studio-heading--editorial" id="main-content" aria-labelledby="studio-page-title">
                    <div class="container" data-text-wave-group>
                        <p class="section-kicker">TNell Wall Frames / About Us</p>
                        <h1 class="studio-heading__title" data-gsap-enter="title" id="studio-page-title" data-text-scramble data-scramble-pending>Design. Frame. Install.</h1>
                        <div class="studio-heading__bottom" data-gsap-enter="rise">
                            <p class="studio-heading__description" data-text-scramble data-scramble-pending data-scramble-delay="140">Helping working professionals, families, and businesses across Ghana finish their walls properly without stress.</p>
                            <span class="section-kicker">Sakumono Estate, Accra</span>
                        </div>
                    </div>
                </section>

                <section class="studio-about" aria-labelledby="practice-title">
                    <div class="container">
                        <div class="studio-about__composition">
                            <figure class="studio-about__figure">
                                <div class="studio-about__mount" data-gsap-scroll="mask" data-image-effect="journal">
                                    <img class="studio-about__image" src="assets/img/tnell/supplied-consultant.webp" width="1448" height="1086" alt="Illustrative design concept: TNell consultant presenting a framed family portrait" decoding="async">
                                </div>
                                <figcaption class="studio-about__caption">
                                    <span>Illustrative consultation concept · Family Portrait Framing</span>
                                </figcaption>
                            </figure>
                            <div class="studio-about__copy" data-gsap-scroll="title">
                                <p class="section-kicker">Founded in 2019 · Accra, Ghana</p>
                                <h2 class="studio-about__title" id="practice-title" data-text-scramble data-scramble-pending>Meaningful memories deserve more than a blank wall.</h2>
                                <p class="studio-about__lead" data-text-scramble data-scramble-pending>TNell Wall Frames began in 2019 and evolved into a dedicated picture-framing, wall-gallery design, and professional installation studio.</p>
                                <p class="studio-about__text">Rather than acting as a photography studio or a generic frame counter, TNell concentrates on what finishes a room best: listening to your vision, recommending balanced frame dimensions, crafting wood picture frames with matte or glossy prints, and handling the final alignment and mounting on site.</p>
                                <p class="studio-about__text">Whether you are turning wedding and family photographs into a living-room focal wall or styling executive suites and property showrooms in Accra, our team keeps the process structured, punctual, and calm.</p>
                                <dl class="studio-about__facts">
                                    <div class="studio-about__fact">
                                        <dt class="studio-about__term">Studio Location</dt>
                                        <dd class="studio-about__value">Sakumono Estate, opposite Gafko Vera Hotel, Accra</dd>
                                    </div>
                                    <div class="studio-about__fact">
                                        <dt class="studio-about__term">Core Promise</dt>
                                        <dd class="studio-about__value">Design · Frame · Install</dd>
                                    </div>
                                    <div class="studio-about__fact">
                                        <dt class="studio-about__term">Clients Served</dt>
                                        <dd class="studio-about__value">Homeowners, Newlyweds, Offices &amp; Developers</dd>
                                    </div>
                                </dl>
                                <div class="tnell-hero-actions">
                                    <a class="tnell-btn-solid" href="consultation.html" data-page-transition>Book Free Consultation</a>
                                    <a class="tnell-btn-outline" href="services.html" data-page-transition>Explore Our Services</a>
                                </div>
                            </div>
                        </div>

                        <div class="studio-about__approach">
                            <p class="section-kicker">How TNell works with you</p>
                            <div class="studio-about__steps">
                                <article class="studio-about__step" data-gsap-scroll="rise">
                                    <span class="section-kicker">01</span>
                                    <h3 class="studio-about__step-title" data-text-scramble data-scramble-pending>Consult &amp; Measure</h3>
                                    <p class="studio-about__step-text">Share photos of your wall or schedule a site measurement in Accra so proportions, sofa widths, and eye lines are accurately mapped.</p>
                                </article>
                                <article class="studio-about__step" data-gsap-scroll="rise">
                                    <span class="section-kicker">02</span>
                                    <h3 class="studio-about__step-title" data-text-scramble data-scramble-pending>Craft &amp; Print</h3>
                                    <p class="studio-about__step-text">Choose wooden frame finishes (matte black, natural walnut, white, or champagne gold) and matte or glossy prints matched to your space.</p>
                                </article>
                                <article class="studio-about__step" data-gsap-scroll="rise">
                                    <span class="section-kicker">03</span>
                                    <h3 class="studio-about__step-title" data-text-scramble data-scramble-pending>Deliver &amp; Install</h3>
                                    <p class="studio-about__step-text">Every frame arrives ready for precision laser-aligned mounting so your walls look intentionally curated on day one.</p>
                                </article>
                            </div>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'about.html',
    title: 'About TNell Wall Frames',
    description: 'Learn about TNell Wall Frames in Sakumono Estate, Accra—founded in 2019 to help homes and businesses design, frame, and install meaningful wall galleries.',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-about',
    mainHtml
  });
}

function buildBlogListPage(data, withSidebar = false) {
  const filename = withSidebar ? 'blog-list-sidebar.html' : 'blog-list.html';
  const entryClass = withSidebar ? 'journal-entry journal-entry--row' : 'journal-entry';

  const cats = [
    { key: 'all', label: 'All guides' },
    { key: 'gallery-design', label: 'Gallery Design' },
    { key: 'materials', label: 'Materials & Finishes' },
    { key: 'installation', label: 'Installation Craft' },
    { key: 'corporate', label: 'Corporate Spaces' }
  ];

  const filterLinks = cats
    .map(
      (c, idx) => `<a href="${filename}${c.key === 'all' ? '#entries' : `?category=${c.key}#entries`}" data-journal-filter="${c.key}"${idx === 0 ? ' aria-current="true"' : ''} data-page-transition>${esc(c.label)}</a>`
    )
    .join('\n                                ');

  const postsHtml = data.journal
    .map(
      (post, idx) => `
                                <article class="${entryClass}${!withSidebar && idx === 0 ? ' journal-entry--featured' : ''}" data-journal-post data-category="${esc(post.category)}" data-tags="${esc(post.tags.join('|'))}">
                                    <a class="journal-entry__visual" href="blog-single.html?post=${esc(post.id)}" aria-label="Read ${esc(post.title)}" data-post-id="${esc(post.id)}" data-page-transition>
                                        <div class="journal-entry__frame" data-transition-frame data-image-effect="journal" data-local-surface data-gsap-scroll="mask">
                                            <img class="journal-entry__image" src="${esc(post.image)}" width="1152" height="864" alt="${esc(post.alt)}" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async" data-journal-image data-post-id="${esc(post.id)}">
                                        </div>
                                        <span class="journal-entry__index" aria-hidden="true">0${idx + 1} / Guide</span>
                                    </a>
                                    <div class="journal-entry__copy">
                                        <div class="journal-entry__topline">
                                            <a class="journal-entry__category" href="${filename}?category=${esc(post.category)}#entries">${esc(post.categoryLabel)}</a>
                                            <span class="journal-entry__duration">${esc(post.readTime)}</span>
                                        </div>
                                        <h2 class="journal-entry__title">
                                            <a class="journal-entry__title-link" href="blog-single.html?post=${esc(post.id)}" data-post-id="${esc(post.id)}" data-page-transition>${esc(post.title)}</a>
                                        </h2>
                                        <p class="journal-entry__excerpt">${esc(post.excerpt)}</p>
                                        <div class="journal-entry__bottom">
                                            <time class="journal-entry__date" datetime="${esc(post.date)}">${esc(post.dateLabel)}</time>
                                            <a class="journal-entry__read editorial-link" href="blog-single.html?post=${esc(post.id)}" data-post-id="${esc(post.id)}" data-page-transition>Read article</a>
                                        </div>
                                    </div>
                                </article>`
    )
    .join('\n');

  const sidebarHtml = withSidebar
    ? `
                            <aside class="journal-sidebar-root min-w-0 self-stretch" aria-label="More from the journal" data-smart-sticky>
                                <div class="journal-sidebar" data-smart-sticky-content>
                                    <div class="journal-sidebar__letter">
                                        <p class="section-kicker">TNell Wall Guide</p>
                                        <p class="journal-sidebar__statement">Better framing.<br>Calmer spaces.</p>
                                        <p class="journal-sidebar__text">Practical notes from TNell Wall Frames on spacing, wooden finishes, print selection, and wall mounting in Accra.</p>
                                        <a class="text-link" href="consultation.html" data-magnetic data-page-transition>Book free consultation</a>
                                    </div>
                                    <div class="journal-sidebar__search">
                                        <input class="journal-sidebar__search-input ui-input" type="search" aria-label="Search framing guides and collections" placeholder="Search guides &amp; frames (press Enter)" autocomplete="off">
                                        <svg class="icon icon-icon-search journal-sidebar__search-icon" width="24" height="24" aria-hidden="true" focusable="false">
                                            <use xlink:href="assets/img/symbols.svg#icon-search"></use>
                                        </svg>
                                    </div>
                                    <div class="journal-sidebar__section">
                                        <h2 class="journal-sidebar__heading">Popular topics</h2>
                                        <div class="tnell-filter-pills">
                                            <a class="tnell-filter-pill" href="blog-list-sidebar.html?tag=gallery-wall#entries" style="text-decoration:none;">gallery-wall</a>
                                            <a class="tnell-filter-pill" href="blog-list-sidebar.html?tag=wooden-frames#entries" style="text-decoration:none;">wooden-frames</a>
                                            <a class="tnell-filter-pill" href="blog-list-sidebar.html?tag=installation#entries" style="text-decoration:none;">installation</a>
                                            <a class="tnell-filter-pill" href="blog-list-sidebar.html?tag=corporate#entries" style="text-decoration:none;">corporate</a>
                                        </div>
                                    </div>
                                </div>
                            </aside>`
    : '';

  const mainHtml = `
                <section class="journal-cover" id="main-content" aria-labelledby="journal-page-title">
                    <div class="container">
                        <div class="journal-cover__edition">
                            <span>TNell Wall Frames / Journal</span>
                            <span>Framing &amp; Interior Notes</span>
                        </div>
                        <h1 class="journal-cover__title" data-gsap-enter="title" id="journal-page-title">Journal<span class="journal-cover__dot">.</span></h1>
                        <div class="journal-cover__bottom" data-gsap-enter="rise">
                            <p class="journal-cover__statement">Thoughtful walls.<br>Practical guidance.</p>
                            <p class="journal-cover__description">Guides on arranging family photo grids, selecting matte vs. glossy prints, choosing wood finishes, and preparing walls for installation.</p>
                            <a class="journal-cover__index" href="#entries">Browse guides / ${data.journal.length}</a>
                        </div>
                    </div>
                </section>

                <section class="journal-archive ${withSidebar ? 'journal-archive--list journal-archive--editorial journal-archive--sidebar' : 'journal-archive--editorial'}" id="entries" aria-label="Journal articles" data-journal-archive>
                    <div class="container">
                        <div class="journal-archive__toolbar" data-gsap-scroll="rise">
                            <nav class="journal-archive__topics" aria-label="Filter guides by topic">
                                ${filterLinks}
                            </nav>
                            <p class="journal-archive__count" role="status" data-journal-count>${data.journal.length} entries</p>
                        </div>
                        <div class="journal-archive__layout">
                            <div class="journal-archive__entries">
                                ${postsHtml}
                                <p class="journal-archive__empty" data-journal-empty hidden>No articles in this category yet. View all guides above.</p>
                                <div class="journal-archive__end">
                                    <span class="section-kicker">Have a wall you want to discuss?</span>
                                    <a class="text-link" href="consultation.html" data-magnetic data-page-transition>Book free consultation</a>
                                </div>
                            </div>
                            ${sidebarHtml}
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename,
    title: withSidebar ? 'Journal & Categorized Framing Guides' : 'Journal & Wall Inspiration',
    description: 'Practical guides from TNell Wall Frames on gallery-wall planning, wooden frame finishes, print options, and professional wall mounting in Ghana.',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-journal',
    mainHtml
  });
}

function buildBlogSinglePage(data) {
  const articlesHtml = data.journal
    .map((post, idx) => {
      const nextPost = data.journal[(idx + 1) % data.journal.length];
      const hiddenAttr = idx === 0 ? '' : ' hidden';
      return `
                    <article data-journal-article="${esc(post.id)}" data-title="${esc(post.title)}" data-description="${esc(post.excerpt)}"${hiddenAttr}>
                        <header class="journal-article__header" data-parallax-region>
                            <div class="journal-article__header-inner container">
                                <div class="journal-article__edition">
                                    <a href="blog-list.html#entries" data-magnetic data-page-transition>Back to Journal</a>
                                    <span>Guide / 0${idx + 1}</span>
                                </div>
                                <div class="journal-article__heading" data-gsap-enter="title">
                                    <a class="journal-article__category" href="blog-list-sidebar.html?category=${esc(post.category)}#entries" data-page-transition>${esc(post.categoryLabel)}</a>
                                    <h1 class="journal-article__title" data-scramble-pending data-text-scramble>${esc(post.title)}</h1>
                                    <p class="journal-article__standfirst" data-scramble-pending data-text-scramble data-scramble-delay="180">${esc(post.excerpt)}</p>
                                    <div class="journal-article__meta">
                                        <span>TNell Wall Frames Editorial</span>
                                        <time datetime="${esc(post.date)}">${esc(post.dateLabel)}</time>
                                        <span>${esc(post.readTime)}</span>
                                    </div>
                                </div>
                            </div>
                            <figure class="journal-article__hero">
                                <div class="journal-article__hero-media journal-article__media" data-transition-frame>
                                    <img class="journal-article__image" src="${esc(post.image)}" width="1152" height="864" alt="${esc(post.alt)}" loading="${idx === 0 ? 'eager' : 'lazy'}" data-parallax-scroll="0.22" data-parallax-limit="100" data-journal-cover data-journal-image data-post-id="${esc(post.id)}">
                                </div>
                                <figcaption class="journal-article__hero-credit">
                                    <div class="journal-article__credit journal-article__credit--cover container">
                                        <span>Illustrative design concept · TNell Wall Frames</span>
                                    </div>
                                </figcaption>
                            </figure>
                        </header>
                        <div class="container">
                            <div class="journal-article__layout">
                                <div class="journal-article__body">
                                    <p class="journal-article__lead" data-scramble-pending data-text-scramble>${esc(post.excerpt)}</p>
                                    <h2 class="journal-article__subheading">Measure the room before picking frame sizes</h2>
                                    <p class="journal-article__paragraph">The most common mistake in residential framing is choosing frame sizes without checking the furniture underneath them. Above a sofa or credenza, aim for your total arrangement width to span roughly two-thirds of the furniture piece so the wall feels anchored rather than floating.</p>
                                    <blockquote class="journal-article__quote" data-gsap-scroll="title">A frame finishes the image; proper alignment finishes the room.</blockquote>
                                    <h2 class="journal-article__subheading">Keep finishes and spacing disciplined</h2>
                                    <p class="journal-article__paragraph">Whether you choose matte black, natural walnut, white, or champagne gold wood profiles, keeping consistent spacing (typically 5–8 cm between grid frames) gives family portraits and contemporary prints architectural calm. TNell handles layout mapping, printing, framing, and leveled mounting in one workflow.</p>
                                    <div class="journal-article__tags">
                                        <span>Topics</span>
                                        ${post.tags.map((t) => `<a href="blog-list-sidebar.html?tag=${esc(t)}#entries" data-page-transition>${esc(t)}</a>`).join('\n                                        ')}
                                    </div>
                                    <section class="journal-feedback" aria-labelledby="feedback-title-${esc(post.id)}">
                                        <div class="journal-feedback__heading">
                                            <p class="journal-feedback__label">Ready for your own wall?</p>
                                            <h2 class="journal-feedback__title" id="feedback-title-${esc(post.id)}">Discuss this style with TNell</h2>
                                            <p class="journal-feedback__description">Share a quick WhatsApp message or schedule a free wall-gallery consultation for your home or office.</p>
                                        </div>
                                        <div class="tnell-hero-actions">
                                            <a class="tnell-btn-solid" href="consultation.html" data-page-transition>Book Free Consultation</a>
                                            <a class="tnell-btn-outline" href="${esc(data.brand.whatsappUrl)}?text=${encodeURIComponent(`Hi TNell Wall Frames, I read "${post.title}" and would like guidance for my wall.`)}" target="_blank" rel="noopener">Ask on WhatsApp</a>
                                        </div>
                                    </section>
                                    <nav class="journal-article__next" aria-label="Continue reading">
                                        <span class="journal-article__label">Up next</span>
                                        <a class="journal-article__next-title" href="blog-single.html?post=${esc(nextPost.id)}" data-post-id="${esc(nextPost.id)}" data-page-transition>${esc(nextPost.title)}</a>
                                        <a class="text-link" href="blog-list.html" data-magnetic data-page-transition>Browse all guides</a>
                                    </nav>
                                </div>
                                <aside class="journal-sidebar-root min-w-0 self-stretch" aria-label="More from TNell Journal" data-smart-sticky>
                                    <div class="journal-sidebar" data-smart-sticky-content>
                                        <div class="journal-sidebar__letter">
                                            <p class="section-kicker">TNell Wall Frames</p>
                                            <p class="journal-sidebar__statement">Design · Frame · Install</p>
                                            <p class="journal-sidebar__text">Sakumono Estate, opposite Gafko Vera Hotel, Accra. Call or WhatsApp ${esc(data.brand.phoneDisplay)}.</p>
                                            <a class="text-link" href="collections.html" data-magnetic data-page-transition>Explore Collections</a>
                                        </div>
                                        <div class="journal-sidebar__search">
                                            <input class="journal-sidebar__search-input ui-input" type="search" aria-label="Search guides and frames" placeholder="Search site (press Enter)" autocomplete="off">
                                            <svg class="icon icon-icon-search journal-sidebar__search-icon" width="24" height="24" aria-hidden="true" focusable="false">
                                                <use xlink:href="assets/img/symbols.svg#icon-search"></use>
                                            </svg>
                                        </div>
                                    </div>
                                </aside>
                            </div>
                        </div>
                    </article>`;
    })
    .join('\n');

  const mainHtml = `
                <section class="journal-article" id="main-content" aria-label="TNell Journal Article" data-journal-reader>
                    ${articlesHtml}
                </section>`;

  return renderPage({
    data,
    filename: 'blog-single.html',
    title: 'Journal Article',
    description: 'Read practical framing and wall-gallery guidance from TNell Wall Frames in Accra, Ghana.',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-journal-single',
    mainHtml
  });
}

function buildContactsPage(data) {
  const mainHtml = `
                <section class="contact-cover" id="main-content" aria-labelledby="contact-page-title">
                    <div class="container">
                        <div class="contact-cover__edition">
                            <span>TNell Wall Frames / Contact</span>
                            <span class="contact-cover__availability">Sakumono Estate, Accra · Ghana</span>
                        </div>
                        <div class="contact-cover__composition">
                            <h1 class="contact-cover__title" data-gsap-enter="title" id="contact-page-title" data-text-scramble data-scramble-pending>Let's frame<br>your wall.</h1>
                            <div class="contact-cover__aside">
                                <p class="contact-cover__statement">Design. Frame. Install.</p>
                                <p class="contact-cover__description">Reach out for a free wall-gallery consultation, frame sizing guidance, custom quotations in GHS, or corporate showroom installations.</p>
                                <a class="contact-cover__start editorial-link" href="#enquiry">Complete consultation form</a>
                            </div>
                        </div>
                        <div class="contact-cover__direct" data-gsap-enter="rise">
                            <span class="contact-cover__label">Direct Phone &amp; WhatsApp</span>
                            <a class="contact-cover__email" href="${esc(data.brand.whatsappUrl)}" target="_blank" rel="noopener">${esc(data.brand.phoneDisplay)}</a>
                        </div>
                    </div>
                </section>

                <section class="studio-contacts" id="enquiry" aria-labelledby="correspondence-title">
                    <div class="container">
                        <div class="studio-contacts__layout">
                            <div class="studio-contacts__form" data-gsap-scroll="rise">
                                <p class="studio-contacts__label">01 / Schedule a Free Consultation</p>
                                <h2 class="studio-contacts__title" id="correspondence-title" data-text-scramble data-scramble-pending>Tell us about your space.</h2>
                                <p class="studio-contacts__note">Share your location, preferred service, and wall notes. Submitting prepares a structured WhatsApp message for our studio so you can also attach wall or portrait photos.</p>

                                <form class="correspondence-form" data-tnell-consultation-form novalidate>
                                    <div class="tnell-form-grid">
                                        <div class="input-group">
                                            <label class="ui-label" for="contact-fullname">01 / Full name <span aria-hidden="true">*</span></label>
                                            <input class="ui-input" id="contact-fullname" name="fullName" autocomplete="name" maxlength="100" placeholder="Your full name" required data-error-target="contact-err-name">
                                            <span class="tnell-field-error" id="contact-err-name" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="contact-phone">02 / Ghana Phone / WhatsApp <span aria-hidden="true">*</span></label>
                                            <input class="ui-input" id="contact-phone" name="phone" type="tel" autocomplete="tel" maxlength="25" placeholder="055 209 3382" required data-error-target="contact-err-phone">
                                            <span class="tnell-field-error" id="contact-err-phone" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="contact-location">03 / Location / Area <span aria-hidden="true">*</span></label>
                                            <input class="ui-input" id="contact-location" name="location" maxlength="100" placeholder="e.g. Sakumono, Tema, East Legon, Cantonments" required data-error-target="contact-err-location">
                                            <span class="tnell-field-error" id="contact-err-location" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="contact-service">04 / Preferred service</label>
                                            <select class="ui-input" id="contact-service" name="service">
                                                <option value="Free Wall-Gallery Consultation">Free Wall-Gallery Consultation</option>
                                                <option value="Custom Picture Framing">Custom Picture Framing</option>
                                                <option value="Wall Gallery Design & Installation">Wall Gallery Design &amp; Installation</option>
                                                <option value="Corporate / Office Framing">Corporate / Office Framing</option>
                                            </select>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="contact-space">05 / Space type</label>
                                            <select class="ui-input" id="contact-space" name="space">
                                                <option value="Living room">Living room</option>
                                                <option value="Staircase / Hallway">Staircase / Hallway</option>
                                                <option value="Bedroom / Dining">Bedroom / Dining</option>
                                                <option value="Executive Office / Corporate">Executive Office / Corporate</option>
                                            </select>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="contact-dims">06 / Approx. wall size (optional)</label>
                                            <input class="ui-input" id="contact-dims" name="dimensions" maxlength="80" placeholder="e.g. 2.5m wide above sofa">
                                        </div>
                                        <div class="input-group tnell-form-full">
                                            <label class="ui-label" for="contact-email">07 / Email (optional)</label>
                                            <input class="ui-input" id="contact-email" name="email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com" data-error-target="contact-err-email">
                                            <span class="tnell-field-error" id="contact-err-email" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group tnell-form-full">
                                            <label class="ui-label" for="contact-notes">08 / Project description <span aria-hidden="true">*</span></label>
                                            <textarea class="ui-input ui-input--textarea" id="contact-notes" name="projectNotes" rows="5" maxlength="1500" placeholder="Tell us how many photos or artworks you have, preferred wood finish (black, walnut, white, gold), and target timeline." required data-error-target="contact-err-notes"></textarea>
                                            <span class="tnell-field-error" id="contact-err-notes" aria-live="polite"></span>
                                        </div>
                                    </div>
                                    <div class="correspondence-form__footer">
                                        <p class="correspondence-form__note">Note: Submitting prepares your WhatsApp message. You send photos or files directly inside WhatsApp.</p>
                                        <button class="tnell-btn-solid" type="submit">Prepare WhatsApp Consultation</button>
                                    </div>
                                    <div data-consultation-status hidden role="status"></div>
                                    <div class="tnell-status-banner" data-whatsapp-handoff hidden>
                                        <p style="margin:0 0 10px;font-weight:600;">Ready to send on WhatsApp:</p>
                                        <pre data-whatsapp-preview style="white-space:pre-wrap;font-family:inherit;font-size:13px;margin:0 0 12px;"></pre>
                                        <a class="tnell-btn-solid" data-whatsapp-launch href="${esc(data.brand.whatsappUrl)}" target="_blank" rel="noopener">Open WhatsApp Now</a>
                                    </div>
                                </form>
                            </div>
                            <aside class="studio-contacts__details" aria-label="Studio contact details">
                                <p class="studio-contacts__label">02 / Studio Details</p>
                                <h3 class="studio-contacts__aside-title">Sakumono Estate,<br>Accra.</h3>
                                <dl class="studio-contacts__facts">
                                    <div class="studio-contacts__fact">
                                        <dt class="studio-contacts__term">Address</dt>
                                        <dd class="studio-contacts__value">${esc(data.brand.location)}</dd>
                                    </div>
                                    <div class="studio-contacts__fact">
                                        <dt class="studio-contacts__term">Phone / WhatsApp</dt>
                                        <dd class="studio-contacts__value"><a class="editorial-link" href="${esc(data.brand.phoneHref)}">${esc(data.brand.phoneDisplay)}</a></dd>
                                    </div>
                                    <div class="studio-contacts__fact">
                                        <dt class="studio-contacts__term">Opening Hours</dt>
                                        <dd class="studio-contacts__value">Confirmed on appointment via WhatsApp (client confirmation of fixed studio hours pending).</dd>
                                    </div>
                                    <div class="studio-contacts__fact">
                                        <dt class="studio-contacts__term">Quotations</dt>
                                        <dd class="studio-contacts__value"><a class="editorial-link" href="pricing.html" data-page-transition>See how GHS pricing works</a></dd>
                                    </div>
                                </dl>
                                <figure class="studio-contacts__figure">
                                    <div class="studio-contacts__mount" data-gsap-scroll="mask" data-image-effect="journal" data-local-surface>
                                        <img class="studio-contacts__image" src="assets/img/tnell/hero-corporate-showroom.webp" width="1152" height="864" alt="Illustrative design concept: framed triptych inside an Accra executive showroom" loading="lazy" decoding="async">
                                    </div>
                                    <figcaption class="studio-contacts__caption">
                                        <span>Illustrative design concept · TNell Wall Frames</span>
                                    </figcaption>
                                </figure>
                            </aside>
                        </div>
                    </div>
                </section>

                <section class="studio-location" aria-labelledby="studio-location-title">
                    <div class="container">
                        <h2 class="studio-location__title" id="studio-location-title">Visit Sakumono Estate.</h2>
                        <p class="studio-location__address">${esc(data.brand.location)}</p>
                        <div class="tnell-status-banner" style="max-width:680px;">
                            <p style="margin:0 0 12px;">Our studio is located at <strong>Sakumono Estate, opposite Gafko Vera Hotel, Accra</strong>. Message us on WhatsApp before heading over so we can share live directions and have frame samples ready. (Verified Google Maps pin pending official confirmation.)</p>
                            <a class="tnell-btn-solid" href="${esc(data.brand.whatsappUrl)}?text=${encodeURIComponent('Hello TNell Wall Frames, could you please share directions to your Sakumono Estate studio?')}" target="_blank" rel="noopener">Request Directions on WhatsApp</a>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'contacts.html',
    title: 'Contact & Consultation — Sakumono Estate, Accra',
    description: 'Contact TNell Wall Frames at Sakumono Estate, opposite Gafko Vera Hotel, Accra. Call or WhatsApp +233 55 209 3382 to book your free wall-gallery consultation.',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-contacts',
    mainHtml
  });
}

function buildPricingPage(data) {
  const mainHtml = `
                <section class="studio-heading studio-heading--editorial" id="main-content" aria-labelledby="pricing-page-title">
                    <div class="container" data-text-wave-group>
                        <p class="section-kicker">TNell Wall Frames / Quotations in GHS (GH₵)</p>
                        <h1 class="studio-heading__title" data-gsap-enter="title" id="pricing-page-title" data-text-scramble data-scramble-pending>Custom-quoted<br>to your wall.</h1>
                        <div class="studio-heading__bottom" data-gsap-enter="rise">
                            <p class="studio-heading__description" data-text-scramble data-scramble-pending data-scramble-delay="140">Every TNell quotation is prepared in Ghana Cedis (GHS / GH₵) based on your frame count, dimensions, wood finish, print type, and installation requirements.</p>
                            <span class="section-kicker">Transparent Quotes · No Hidden Fees</span>
                        </div>
                    </div>
                </section>

                <section class="studio-pricing" aria-label="Framing service tiers">
                    <div class="container">
                        <div class="studio-pricing__cards">
                            <article class="commission-card" data-gsap-scroll="rise">
                                <div class="commission-card__top">
                                    <span class="section-kicker">Individual Pieces</span>
                                    <span class="commission-card__badge">Custom Sizing</span>
                                </div>
                                <h2 class="commission-card__title" data-text-scramble data-scramble-pending>Single &amp; Pair Framing</h2>
                                <p class="commission-card__description">Custom wooden framing for personal portraits, certificates, wedding photographs, or statement paper art.</p>
                                <p class="commission-card__price">Request a Quote <small class="commission-card__currency">GHS</small></p>
                                <ul class="commission-card__features">
                                    <li>Wood moulding in black, walnut, white, or gold</li>
                                    <li>Matte or glossy print finish options</li>
                                    <li>Custom dimensions tailored to your piece</li>
                                    <li>Delivery across Accra quoted clearly</li>
                                </ul>
                                <a class="commission-card__link editorial-link" href="consultation.html" data-page-transition>Request a single-frame quote</a>
                            </article>

                            <article class="commission-card commission-card--featured" data-gsap-scroll="rise">
                                <div class="commission-card__top">
                                    <span class="section-kicker">Signature Service</span>
                                    <span class="commission-card__badge">Design · Frame · Install</span>
                                </div>
                                <h2 class="commission-card__title" data-text-scramble data-scramble-pending>Complete Gallery Walls</h2>
                                <p class="commission-card__description">End-to-end 4-piece, 6-piece, or 15-piece multi-frame gallery wall design, production, delivery, and mounted installation.</p>
                                <p class="commission-card__price">Discuss Your Wall <small class="commission-card__currency">GH₵</small></p>
                                <ul class="commission-card__features">
                                    <li>Free wall-gallery consultation</li>
                                    <li>Proportional layout planning for your room</li>
                                    <li>Coordinated frames and ivory mounts</li>
                                    <li>Precision laser-aligned installation</li>
                                </ul>
                                <a class="commission-card__link editorial-link" href="consultation.html" data-page-transition>Book free wall consultation</a>
                            </article>

                            <article class="commission-card" data-gsap-scroll="rise">
                                <div class="commission-card__top">
                                    <span class="section-kicker">B2B &amp; Commercial</span>
                                    <span class="commission-card__badge">Offices &amp; Show Homes</span>
                                </div>
                                <h2 class="commission-card__title" data-text-scramble data-scramble-pending>Corporate &amp; Developers</h2>
                                <p class="commission-card__description">Multi-room framing packages and large-format statement art for executive suites, showrooms, and residential developments.</p>
                                <p class="commission-card__price">Commercial Quote <small class="commission-card__currency">GHS</small></p>
                                <ul class="commission-card__features">
                                    <li>On-site measurement walkthrough</li>
                                    <li>Unified frame schedule across rooms</li>
                                    <li>Volume quotation in Ghana Cedis</li>
                                    <li>Coordinated delivery &amp; mounting</li>
                                </ul>
                                <a class="commission-card__link editorial-link" href="corporate.html" data-page-transition>Explore corporate solutions</a>
                            </article>
                        </div>

                        <div class="studio-pricing__note">
                            <p class="section-kicker">Honest Pricing Policy</p>
                            <p class="studio-pricing__explanation">We do not publish guessed placeholder prices online. Once you share your wall photo, desired frame count, or dimensions via WhatsApp or our consultation form, TNell provides an itemized quotation in Ghana Cedis (GHS / GH₵) covering framing, print finish, delivery, and optional installation before production starts.</p>
                        </div>

                        <div class="studio-pricing__questions" data-gsap-scroll="title">
                            <div>
                                <p class="section-kicker">Common Pricing Questions</p>
                                <h2 class="studio-pricing__title" data-text-scramble data-scramble-pending>Clear quotes.<br>Zero surprises.</h2>
                                <a class="text-link" href="faq.html" data-page-transition>Read all FAQs</a>
                            </div>
                            <div>
                                ${data.faqs.slice(0, 4).map((f) => `
                                <details class="studio-pricing__question">
                                    <summary class="studio-pricing__summary">${esc(f.question)}</summary>
                                    <p class="studio-pricing__answer">${esc(f.answer)}</p>
                                </details>`).join('\n')}
                            </div>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'pricing.html',
    title: 'Pricing & Quotation Guide (GHS)',
    description: 'Understand how TNell Wall Frames quotes single frames, multi-frame gallery walls, and corporate installations in Ghana Cedis (GHS / GH₵).',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-pricing',
    mainHtml
  });
}

function buildComingSoonPage(data) {
  const mainHtml = `
                <section class="studio-launch" id="main-content" aria-labelledby="launch-title">
                    <div class="studio-launch__inner container">
                        <div class="studio-launch__copy">
                            <p class="section-kicker">TNell Wall Frames / Upcoming Release</p>
                            <h1 class="studio-launch__title" data-gsap-enter="title" id="launch-title" data-text-scramble data-scramble-pending>New curated<br>collections.</h1>
                            <p class="studio-launch__description">Our digital catalogue and seasonal frame releases are actively expanding. In the meantime, our Sakumono Estate studio is open for custom consultations and installations.</p>
                            <div class="tnell-hero-actions">
                                <a class="tnell-btn-solid" href="consultation.html" data-page-transition>Book Free Consultation</a>
                                <a class="tnell-btn-outline" href="collections.html" data-page-transition>Browse Current Collections</a>
                            </div>
                        </div>
                        <figure class="studio-launch__figure">
                            <div class="studio-launch__mount" data-gsap-enter="mask" data-image-effect="journal">
                                <img class="studio-launch__image" src="assets/img/tnell/about-staircase-portrait.webp" width="1000" height="1200" alt="Illustrative design concept: framed monochrome staircase gallery" decoding="async">
                            </div>
                            <figcaption class="studio-launch__caption"><span>Illustrative design concept · TNell Wall Frames</span></figcaption>
                        </figure>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'coming-soon.html',
    title: 'Upcoming Releases',
    description: 'Upcoming framed collections from TNell Wall Frames in Accra, Ghana.',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-coming-soon',
    noIndex: true,
    compactFooter: true,
    mainHtml
  });
}

function build404Page(data) {
  const mainHtml = `
                <section class="page-missing" id="main-content" aria-labelledby="missing-title">
                    <div class="page-missing__inner container">
                        <div class="page-missing__edition">
                            <span>TNell Wall Frames / Page Not Found</span>
                        </div>
                        <div class="page-missing__composition">
                            <h1 class="page-missing__number" id="missing-title" aria-label="404 — Page not found">
                                <span aria-hidden="true" data-gsap-enter="split">4</span><span class="page-missing__zero" data-gsap-enter="mask" data-electric-zero style="--missing-image: url('../img/tnell/transform-after.webp')" aria-hidden="true">0</span><span aria-hidden="true" data-gsap-enter="split">4</span>
                            </h1>
                            <a class="page-missing__home button button--magnetic" href="index.html" data-page-transition>Back to Home</a>
                        </div>
                        <div class="page-missing__bottom">
                            <div class="page-missing__copy" data-gsap-enter="title">
                                <h2 class="page-missing__title" data-text-scramble data-scramble-pending>Out of frame.<br>Still in the picture.</h2>
                                <p class="page-missing__description">This link doesn't match a wall or page in our studio. Return home, explore our collections, or search the site.</p>
                            </div>
                            <nav class="page-missing__links" data-gsap-enter="rise" aria-label="Recovery links">
                                <a class="page-missing__projects editorial-link" href="collections.html" data-page-transition>Explore Collections</a>
                                <a class="page-missing__projects editorial-link" href="search.html" data-page-transition>Search Site</a>
                                <a class="page-missing__projects editorial-link" href="consultation.html" data-page-transition>Book Consultation</a>
                            </nav>
                        </div>
                        <div class="page-missing__footer">
                            <span>Sakumono Estate, Accra · +233 55 209 3382</span>
                            <span>© <span data-current-year>2026</span> TNell Wall Frames</span>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: '404.html',
    title: '404 — Page Not Found',
    description: 'This page could not be found on TNell Wall Frames. Return to the homepage or browse collections.',
    wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-home',
    noIndex: true,
    compactFooter: true,
    mainHtml
  });
}

export function buildCorePages(data) {
  return {
    'index.html': buildIndexPage(data),
    'home-details.html': buildHomeDetailsPage(data),
    'projects.html': buildProjectsPage(data),
    'project-details.html': buildProjectDetailsPage(data),
    'about.html': buildAboutPage(data),
    'blog-list.html': buildBlogListPage(data, false),
    'blog-list-sidebar.html': buildBlogListPage(data, true),
    'blog-single.html': buildBlogSinglePage(data),
    'contacts.html': buildContactsPage(data),
    'pricing.html': buildPricingPage(data),
    'coming-soon.html': buildComingSoonPage(data),
    '404.html': build404Page(data)
  };
}
