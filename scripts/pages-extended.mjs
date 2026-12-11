import { esc, renderPage } from './layout.mjs';

function buildCollectionsPage(data) {
  const collections = [
    { val: '', label: 'All Collections' },
    { val: 'family-portraits', label: 'Family Portraits' },
    { val: 'wedding-portraits', label: 'Wedding Portraits' },
    { val: 'gallery-wall-sets', label: 'Gallery-Wall Sets' },
    { val: 'abstract-artwork', label: 'Abstract Art' },
    { val: 'african-inspired', label: 'African-Inspired' },
    { val: 'motivational-artwork', label: 'Motivational' },
    { val: 'lux-glossy', label: 'Lux Glossy' },
    { val: 'paper-art', label: 'Paper Art' }
  ];
  const finishes = ['', 'Black', 'Natural wood', 'Gold', 'White'];
  const orientations = ['', 'Portrait', 'Landscape', 'Square'];
  const spaces = ['', 'Living room', 'Staircase', 'Bedroom', 'Dining room', 'Hallway', 'Office', 'Corporate space'];

  const makePills = (group, arr, emptyLabel = 'All') =>
    arr
      .map((item) => {
        const val = typeof item === 'string' ? item : item.val;
        const label = typeof item === 'string' ? (item || emptyLabel) : item.label;
        return `<button class="tnell-filter-pill" type="button" data-filter-value="${esc(val)}" aria-pressed="${val === '' ? 'true' : 'false'}">${esc(label)}</button>`;
      })
      .join('\n                                        ');

  const mainHtml = `
                <section class="projects-intro" id="main-content" aria-labelledby="collections-title">
                    <div class="container">
                        <div class="projects-intro__edition">
                            <span>TNell Wall Frames / Collections &amp; Catalogue</span>
                            <span>Quotation-Based in GHS (GH₵)</span>
                        </div>
                        <h1 class="projects-intro__title" data-gsap-enter="title" id="collections-title">Curated<br>collections<span class="projects-intro__dot">.</span></h1>
                        <div class="projects-intro__bottom" data-gsap-enter="rise">
                            <span class="projects-intro__count">${data.collections.length} Core Concepts</span>
                            <p class="projects-intro__description">Filter by collection, wooden frame finish, orientation, or room space. Every design is custom-sized to your wall and quoted transparently in Ghana Cedis (GHS / GH₵). Visuals shown are illustrative concepts.</p>
                            <a class="editorial-link" href="enquiry-list.html" data-page-transition>View Enquiry List</a>
                        </div>
                    </div>
                </section>

                <section aria-label="Filterable frame and wall-art catalogue" data-tnell-collections>
                    <div class="container">
                        <div class="tnell-filter-panel">
                            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
                                <span class="eyebrow">Filter Catalogue</span>
                                <button class="tnell-btn-outline" type="button" data-filter-drawer-toggle aria-expanded="true" aria-controls="tnell-filter-controls">Toggle Filters</button>
                            </div>
                            <div id="tnell-filter-controls" data-filter-panel>
                                <div class="tnell-filter-groups">
                                    <div data-filter-group="collection">
                                        <span class="tnell-filter-group__label">Collection</span>
                                        <div class="tnell-filter-pills">
                                            ${makePills('collection', collections)}
                                        </div>
                                    </div>
                                    <div data-filter-group="finish">
                                        <span class="tnell-filter-group__label">Frame Finish</span>
                                        <div class="tnell-filter-pills">
                                            ${makePills('finish', finishes)}
                                        </div>
                                    </div>
                                    <div data-filter-group="orientation">
                                        <span class="tnell-filter-group__label">Orientation</span>
                                        <div class="tnell-filter-pills">
                                            ${makePills('orientation', orientations)}
                                        </div>
                                    </div>
                                    <div data-filter-group="space">
                                        <span class="tnell-filter-group__label">Room / Space</span>
                                        <div class="tnell-filter-pills">
                                            ${makePills('space', spaces)}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="tnell-filter-toolbar">
                                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
                                    <strong data-collections-count aria-live="polite">${data.collections.length} designs shown</strong>
                                    <div data-collections-active style="display:flex;flex-wrap:wrap;gap:6px;"></div>
                                </div>
                                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
                                    <label for="collections-sort" class="eyebrow" style="margin:0;">Sort:</label>
                                    <select id="collections-sort" class="ui-input" data-collections-sort style="width:auto;min-width:170px;padding:8px 14px;">
                                        <option value="featured">Featured order</option>
                                        <option value="name-asc">Name: A to Z</option>
                                        <option value="name-desc">Name: Z to A</option>
                                    </select>
                                    <button class="tnell-btn-outline" type="button" data-collections-reset>Reset all</button>
                                </div>
                            </div>
                        </div>

                        <div class="tnell-catalogue-grid" data-collections-grid>
                            <noscript>
                                <p>Enable JavaScript to use interactive filtering, or <a href="consultation.html">book a consultation directly</a>.</p>
                            </noscript>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'collections.html',
    title: 'Frame & Wall Art Collections',
    description: 'Browse TNell Wall Frames collections in Accra: family portrait grids, wedding frames, abstract triptychs, African-inspired art, Lux Glossy, and Paper Art.',
    mainHtml
  });
}

function buildProductDetailsPage(data) {
  const first = data.collections[0];
  const mainHtml = `
                <section class="tnell-product-detail" id="main-content" aria-labelledby="product-title" data-tnell-product-detail>
                    <div class="container">
                        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:28px;">
                            <a class="editorial-link" href="collections.html" data-page-transition>← Back to Collections</a>
                            <span class="tnell-concept-badge">Illustrative Design Concept · Custom-Quoted in GHS</span>
                        </div>

                        <div class="tnell-product-detail__grid">
                            <div>
                                <div style="position:relative;overflow:hidden;border-radius:16px;border:1px solid var(--art-line);background:var(--surface-color);">
                                    <img data-product-main-img src="${esc(first.image)}" width="1152" height="864" alt="${esc(first.alt)}" style="width:100%;height:auto;display:block;aspect-ratio:4/3;object-fit:cover;">
                                </div>
                                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;">
                                    <div class="tnell-swatch-row" data-product-thumbs></div>
                                    <button class="tnell-btn-outline" type="button" data-product-zoom aria-pressed="false">Zoom image</button>
                                </div>
                            </div>

                            <div style="display:flex;flex-direction:column;gap:20px;">
                                <div>
                                    <p class="eyebrow" data-product-category>${esc(first.collectionLabel)}</p>
                                    <h1 id="product-title" data-product-title style="font-size:clamp(32px,3.6vw,50px);line-height:1.05;margin:8px 0 12px;">${esc(first.title)}</h1>
                                    <p data-product-desc style="font-size:16px;line-height:1.6;color:var(--art-muted);margin:0;">${esc(first.description)}</p>
                                </div>

                                <div class="tnell-status-banner" style="margin:0;">
                                    <strong data-product-price>${esc(first.priceLabel)}</strong>
                                </div>

                                <div>
                                    <span class="tnell-filter-group__label">01 / Select Frame Finish</span>
                                    <div class="tnell-swatch-row" data-product-finishes></div>
                                </div>

                                <div>
                                    <span class="tnell-filter-group__label">02 / Select Sizing / Set Configuration</span>
                                    <div class="tnell-swatch-row" data-product-sizes></div>
                                </div>

                                <div>
                                    <span class="tnell-filter-group__label">03 / Select Print Finish</span>
                                    <div class="tnell-swatch-row" data-product-prints></div>
                                </div>

                                <div class="tnell-form-grid">
                                    <div class="input-group">
                                        <label class="ui-label" for="product-qty">04 / Quantity</label>
                                        <input class="ui-input" id="product-qty" type="number" min="1" max="20" value="1" data-product-qty>
                                    </div>
                                    <div class="input-group">
                                        <label class="ui-label" for="product-area">05 / Your Area (optional)</label>
                                        <input class="ui-input" id="product-area" type="text" placeholder="e.g. East Legon, Sakumono" data-product-area>
                                    </div>
                                </div>

                                <div class="tnell-hero-actions" style="margin-top:4px;">
                                    <a class="tnell-btn-solid" data-product-whatsapp href="${esc(data.brand.whatsappUrl)}" target="_blank" rel="noopener">Request Quote on WhatsApp</a>
                                    <button class="tnell-btn-outline" type="button" data-product-add-enquiry>Add to Enquiry List</button>
                                </div>

                                <p class="tnell-status-banner tnell-status-banner--success" data-product-status hidden role="status"></p>

                                <dl class="studio-about__facts" style="margin-top:8px;">
                                    <div class="studio-about__fact">
                                        <dt class="studio-about__term">Frame Material</dt>
                                        <dd class="studio-about__value" data-product-material>${esc(first.material)}</dd>
                                    </div>
                                    <div class="studio-about__fact">
                                        <dt class="studio-about__term">Orientation</dt>
                                        <dd class="studio-about__value" data-product-orientation>${esc(first.orientation)}</dd>
                                    </div>
                                    <div class="studio-about__fact">
                                        <dt class="studio-about__term">Recommended Spaces</dt>
                                        <dd class="studio-about__value" data-product-spaces>${esc(first.spaces.join(', '))}</dd>
                                    </div>
                                    <div class="studio-about__fact">
                                        <dt class="studio-about__term">Glazing &amp; Mounting Note</dt>
                                        <dd class="studio-about__value">Frames are wood-structured (not glass frames); exact glazing protection and wall-mounting inclusions are confirmed on quotation.</dd>
                                    </div>
                                </dl>
                            </div>
                        </div>

                        <div style="margin-top:72px;padding-top:42px;border-top:1px solid var(--art-line);">
                            <h2 style="font-size:clamp(26px,3vw,38px);margin:0 0 24px;">Related Framing Concepts</h2>
                            <div class="tnell-catalogue-grid" style="padding:0;" data-product-related></div>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'product-details.html',
    title: 'Frame Configuration & Details',
    description: 'Configure frame finish, size, print finish, and quantity for a TNell Wall Frames quotation via WhatsApp.',
    mainHtml
  });
}

function buildServiceSubpage(data, { filename, title, kicker, lead, bullets, steps, ctaLabel, ctaHref, image, alt }) {
  const mainHtml = `
                <section class="studio-heading studio-heading--editorial" id="main-content" aria-labelledby="svc-title">
                    <div class="container" data-text-wave-group>
                        <p class="section-kicker">${esc(kicker)}</p>
                        <h1 class="studio-heading__title" data-gsap-enter="title" id="svc-title">${esc(title)}</h1>
                        <div class="studio-heading__bottom" data-gsap-enter="rise">
                            <p class="studio-heading__description">${esc(lead)}</p>
                            <a class="editorial-link" href="${esc(ctaHref)}" data-page-transition>${esc(ctaLabel)}</a>
                        </div>
                    </div>
                </section>

                <section class="studio-about" aria-label="${esc(title)} details">
                    <div class="container">
                        <div class="studio-about__composition">
                            <figure class="studio-about__figure">
                                <div class="studio-about__mount" data-gsap-scroll="mask" data-image-effect="journal">
                                    <img class="studio-about__image" src="${esc(image)}" width="1152" height="864" alt="${esc(alt)}" decoding="async">
                                </div>
                                <figcaption class="studio-about__caption">
                                    <span>Illustrative design concept · TNell Wall Frames</span>
                                </figcaption>
                            </figure>
                            <div class="studio-about__copy">
                                <p class="section-kicker">What Is Included</p>
                                <h2 class="studio-about__title">Structured for calm, reliable results.</h2>
                                <ul style="display:flex;flex-direction:column;gap:12px;padding-left:20px;margin:16px 0 28px;line-height:1.6;">
                                    ${bullets.map((b) => `<li>${esc(b)}</li>`).join('\n                                    ')}
                                </ul>
                                <div class="tnell-hero-actions">
                                    <a class="tnell-btn-solid" href="consultation.html" data-page-transition>Book Free Consultation</a>
                                    <a class="tnell-btn-outline" href="${esc(data.brand.whatsappUrl)}?text=${encodeURIComponent(`Hello TNell Wall Frames, I'd like to enquire about ${title}.`)}" target="_blank" rel="noopener">Enquire on WhatsApp</a>
                                </div>
                            </div>
                        </div>

                        <div class="studio-about__approach">
                            <p class="section-kicker">Process Steps</p>
                            <div class="studio-about__steps">
                                ${steps
                                  .map(
                                    (st, i) => `
                                <article class="studio-about__step">
                                    <span class="section-kicker">0${i + 1}</span>
                                    <h3 class="studio-about__step-title">${esc(st.title)}</h3>
                                    <p class="studio-about__step-text">${esc(st.desc)}</p>
                                </article>`
                                  )
                                  .join('\n')}
                            </div>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename,
    title,
    description: `${title} by TNell Wall Frames in Sakumono Estate, Accra. ${lead}`,
    mainHtml
  });
}

function buildServicesOverviewPage(data) {
  const cards = data.services
    .map(
      (s, i) => `
                            <article class="commission-card${i === 0 ? ' commission-card--featured' : ''}">
                                <div class="commission-card__top">
                                    <span class="section-kicker">${esc(s.shortTitle)}</span>
                                    <span class="commission-card__badge">Accra &amp; Ghana</span>
                                </div>
                                <h2 class="commission-card__title">${esc(s.title)}</h2>
                                <p class="commission-card__description">${esc(s.summary)}</p>
                                <a class="commission-card__link editorial-link" href="${esc(s.href)}" data-page-transition>Explore ${esc(s.title)}</a>
                            </article>`
    )
    .join('\n');

  const mainHtml = `
                <section class="studio-heading studio-heading--editorial" id="main-content" aria-labelledby="services-title">
                    <div class="container">
                        <p class="section-kicker">TNell Wall Frames / Services</p>
                        <h1 class="studio-heading__title" id="services-title">Design. Frame.<br>Install.</h1>
                        <div class="studio-heading__bottom">
                            <p class="studio-heading__description">We take responsibility for the complete wall journey—from layout planning and wooden frame production to site measurement and laser-leveled mounting.</p>
                            <a class="editorial-link" href="consultation.html" data-page-transition>Schedule a free consultation</a>
                        </div>
                    </div>
                </section>
                <section class="studio-pricing" aria-label="Core service lines">
                    <div class="container">
                        <div class="studio-pricing__cards" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));">
                            ${cards}
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'services.html',
    title: 'Framing & Wall-Gallery Services',
    description: 'Explore TNell Wall Frames services in Ghana: Wall Gallery Design, Custom Picture Framing, Professional Installation, and Corporate Framing.',
    mainHtml
  });
}

function buildConsultationPage(data) {
  const mainHtml = `
                <section class="studio-heading studio-heading--editorial" id="main-content" aria-labelledby="consult-title">
                    <div class="container">
                        <p class="section-kicker">TNell Wall Frames / Free Wall-Gallery Consultation</p>
                        <h1 class="studio-heading__title" id="consult-title">Book your<br>consultation.</h1>
                        <div class="studio-heading__bottom">
                            <p class="studio-heading__description">Share your location, room type, and framing goals below. Completing this form prepares an organized WhatsApp brief ready to send directly to our Accra studio (${esc(data.brand.phoneDisplay)}).</p>
                            <span class="section-kicker">Sakumono Estate · +233 55 209 3382</span>
                        </div>
                    </div>
                </section>

                <section class="studio-contacts" aria-label="Consultation booking form">
                    <div class="container">
                        <div class="studio-contacts__layout">
                            <div class="studio-contacts__form">
                                <h2 class="studio-contacts__title" style="margin-top:0;">Project details</h2>
                                <form class="correspondence-form" data-tnell-consultation-form novalidate>
                                    <div class="tnell-form-grid">
                                        <div class="input-group">
                                            <label class="ui-label" for="consult-fullname">01 / Full name <span aria-hidden="true">*</span></label>
                                            <input class="ui-input" id="consult-fullname" name="fullName" autocomplete="name" maxlength="100" placeholder="Your full name" required data-error-target="consult-err-name">
                                            <span class="tnell-field-error" id="consult-err-name" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="consult-phone">02 / Phone / WhatsApp <span aria-hidden="true">*</span></label>
                                            <input class="ui-input" id="consult-phone" name="phone" type="tel" autocomplete="tel" maxlength="25" placeholder="055 209 3382 or +233..." required data-error-target="consult-err-phone">
                                            <span class="tnell-field-error" id="consult-err-phone" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="consult-location">03 / Location / Neighbourhood <span aria-hidden="true">*</span></label>
                                            <input class="ui-input" id="consult-location" name="location" maxlength="100" placeholder="e.g. East Legon, Sakumono, Airport Residential" required data-error-target="consult-err-location">
                                            <span class="tnell-field-error" id="consult-err-location" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="consult-service">04 / Preferred service</label>
                                            <select class="ui-input" id="consult-service" name="service">
                                                <option value="Free Wall-Gallery Consultation">Free Wall-Gallery Consultation</option>
                                                <option value="Custom Picture Framing">Custom Picture Framing</option>
                                                <option value="Wall Gallery Design & Installation">Wall Gallery Design &amp; Installation</option>
                                                <option value="Corporate / Office Framing">Corporate / Office Framing</option>
                                            </select>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="consult-space">05 / Space type</label>
                                            <select class="ui-input" id="consult-space" name="space">
                                                <option value="Living room">Living room</option>
                                                <option value="Staircase / Hallway">Staircase / Hallway</option>
                                                <option value="Bedroom / Dining room">Bedroom / Dining room</option>
                                                <option value="Executive Office / Corporate">Executive Office / Corporate</option>
                                            </select>
                                        </div>
                                        <div class="input-group">
                                            <label class="ui-label" for="consult-dims">06 / Approx. wall dimensions (optional)</label>
                                            <input class="ui-input" id="consult-dims" name="dimensions" maxlength="80" placeholder="e.g. 3m × 2.4m">
                                        </div>
                                        <div class="input-group tnell-form-full">
                                            <label class="ui-label" for="consult-email">07 / Email (optional)</label>
                                            <input class="ui-input" id="consult-email" name="email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com" data-error-target="consult-err-email">
                                            <span class="tnell-field-error" id="consult-err-email" aria-live="polite"></span>
                                        </div>
                                        <div class="input-group tnell-form-full">
                                            <label class="ui-label" for="consult-notes">08 / Tell us about your wall &amp; photos <span aria-hidden="true">*</span></label>
                                            <textarea class="ui-input ui-input--textarea" id="consult-notes" name="projectNotes" rows="5" maxlength="1500" placeholder="Describe the photos or artwork you want to frame, desired frame colours (black, walnut, white, champagne gold), or whether you need site measurement." required data-error-target="consult-err-notes"></textarea>
                                            <span class="tnell-field-error" id="consult-err-notes" aria-live="polite"></span>
                                        </div>
                                    </div>
                                    <div class="correspondence-form__footer">
                                        <p class="correspondence-form__note">Once WhatsApp opens, please attach a clear photo of your blank wall or your artwork and press Send.</p>
                                        <button class="tnell-btn-solid" type="submit">Open Consultation in WhatsApp</button>
                                    </div>
                                    <div data-consultation-status hidden role="status"></div>
                                    <div class="tnell-status-banner" data-whatsapp-handoff hidden>
                                        <p style="margin:0 0 10px;font-weight:600;">Prepared consultation brief:</p>
                                        <pre data-whatsapp-preview style="white-space:pre-wrap;font-family:inherit;font-size:13px;margin:0 0 12px;"></pre>
                                        <a class="tnell-btn-solid" data-whatsapp-launch href="${esc(data.brand.whatsappUrl)}" target="_blank" rel="noopener">Launch WhatsApp Conversation</a>
                                    </div>
                                </form>
                            </div>
                            <aside class="studio-contacts__details">
                                <p class="studio-contacts__label">What Happens Next</p>
                                <h3 class="studio-contacts__aside-title">Three calm steps<br>to your finished wall.</h3>
                                <dl class="studio-contacts__facts">
                                    <div class="studio-contacts__fact">
                                        <dt class="studio-contacts__term">1. Share Wall &amp; Photos</dt>
                                        <dd class="studio-contacts__value">Send a quick photo of your wall and your portrait or artwork goals on WhatsApp.</dd>
                                    </div>
                                    <div class="studio-contacts__fact">
                                        <dt class="studio-contacts__term">2. Layout &amp; GHS Quote</dt>
                                        <dd class="studio-contacts__value">We recommend sizing, layout spacing, and frame finish with a transparent quotation in Ghana Cedis.</dd>
                                    </div>
                                    <div class="studio-contacts__fact">
                                        <dt class="studio-contacts__term">3. Production &amp; Install</dt>
                                        <dd class="studio-contacts__value">Your wooden frames are crafted and professionally aligned and mounted at an agreed schedule.</dd>
                                    </div>
                                </dl>
                            </aside>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'consultation.html',
    title: 'Book a Free Wall-Gallery Consultation',
    description: 'Schedule a free wall-gallery consultation with TNell Wall Frames in Accra. Get custom sizing advice, GHS quotation, and installation planning via WhatsApp.',
    mainHtml
  });
}

function buildSearchPage(data) {
  const suggestions = ['Wedding frames', 'Black frames', 'Family gallery', 'Office artwork', 'Abstract art', 'Installation', 'Paper art', 'Consultation'];
  const mainHtml = `
                <section class="studio-heading studio-heading--editorial" id="main-content" aria-labelledby="search-title" data-tnell-search-page>
                    <div class="container">
                        <p class="section-kicker">TNell Wall Frames / Site Search</p>
                        <h1 class="studio-heading__title" id="search-title">Search<br>TNell.</h1>

                        <form data-tnell-search-form style="display:flex;flex-wrap:wrap;gap:12px;margin:28px 0 18px;max-width:760px;">
                            <label class="sr-only" for="page-search-input">Search collections, projects, services, and guides</label>
                            <input class="ui-input" id="page-search-input" type="search" placeholder="Search wedding frames, black frames, family gallery, corporate, installation..." autocomplete="off" data-tnell-search-input style="flex:1 1 280px;">
                            <button class="tnell-btn-solid" type="submit">Search</button>
                            <button class="tnell-btn-outline" type="button" data-tnell-search-clear hidden>Clear</button>
                        </form>

                        <div class="tnell-filter-pills" style="margin-bottom:24px;" aria-label="Suggested searches">
                            ${suggestions.map((s) => `<button class="tnell-filter-pill" type="button" data-search-suggestion="${esc(s)}">${esc(s)}</button>`).join('\n                            ')}
                        </div>

                        <p role="status" aria-live="polite" data-tnell-search-status style="font-weight:600;margin-bottom:18px;">Loading search index...</p>
                        <div class="tnell-catalogue-grid" style="padding-top:12px;" data-tnell-search-list></div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'search.html',
    title: 'Search Collections, Projects & Guides',
    description: 'Search TNell Wall Frames collections, wall-gallery concepts, framing services, FAQs, and guides.',
    mainHtml
  });
}

function buildFaqPage(data) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer }
    }))
  };

  const mainHtml = `
                <section class="studio-heading studio-heading--editorial" id="main-content" aria-labelledby="faq-title">
                    <div class="container">
                        <p class="section-kicker">TNell Wall Frames / Frequently Asked Questions</p>
                        <h1 class="studio-heading__title" id="faq-title">Questions<br>&amp; answers.</h1>
                        <div class="studio-heading__bottom">
                            <p class="studio-heading__description">Clear details on our wooden frames, matte and glossy prints, consultation process, delivery, and professional mounting in Accra.</p>
                            <a class="editorial-link" href="consultation.html" data-page-transition>Ask our team directly</a>
                        </div>
                    </div>
                </section>
                <section class="studio-pricing" aria-label="Frequently asked questions">
                    <div class="container">
                        <div style="max-width:900px;">
                            ${data.faqs
                              .map(
                                (f) => `
                            <details class="studio-pricing__question" id="${esc(f.id)}" open>
                                <summary class="studio-pricing__summary">${esc(f.question)}</summary>
                                <p class="studio-pricing__answer">${esc(f.answer)}</p>
                            </details>`
                              )
                              .join('\n')}
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'faq.html',
    title: 'Frequently Asked Questions',
    description: 'Answers about TNell Wall Frames wood materials, matte and glossy prints, free consultations, pricing in GHS, and wall installation in Ghana.',
    extraSchema: `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`,
    mainHtml
  });
}

function buildEnquiryListPage(data) {
  const mainHtml = `
                <section class="studio-heading studio-heading--editorial" id="main-content" aria-labelledby="enquiry-title" data-tnell-enquiry-page>
                    <div class="container">
                        <p class="section-kicker">TNell Wall Frames / Saved Selections</p>
                        <h1 class="studio-heading__title" id="enquiry-title">Your enquiry<br>list.</h1>
                        <p class="studio-heading__description" style="max-width:600px;margin-top:16px;">Review the frame designs, finishes, and quantities you selected, then send a single structured quotation request to TNell Wall Frames on WhatsApp.</p>

                        <div class="tnell-status-banner" data-enquiry-empty hidden style="margin-top:32px;max-width:640px;">
                            <p style="margin:0 0 14px;">Your enquiry list is currently empty. Browse our frame collections or book a custom wall consultation directly.</p>
                            <div class="tnell-hero-actions" style="margin-top:0;">
                                <a class="tnell-btn-solid" href="collections.html" data-page-transition>Browse Collections</a>
                                <a class="tnell-btn-outline" href="consultation.html" data-page-transition>Book Consultation</a>
                            </div>
                        </div>

                        <div data-enquiry-summary hidden style="margin-top:32px;">
                            <div class="tnell-catalogue-grid" style="padding:0 0 32px;" data-enquiry-items></div>

                            <div class="tnell-status-banner" style="max-width:760px;">
                                <h2 style="font-size:24px;margin:0 0 16px;">Send consolidated WhatsApp quotation request</h2>
                                <div class="tnell-form-grid" style="margin-bottom:18px;">
                                    <div class="input-group">
                                        <label class="ui-label" for="enquiry-area">01 / Your area in Accra / Ghana</label>
                                        <input class="ui-input" id="enquiry-area" type="text" placeholder="e.g. Sakumono, Cantonments, Tema" data-enquiry-area>
                                    </div>
                                    <div class="input-group">
                                        <label class="ui-label" for="enquiry-notes">02 / Installation or delivery note (optional)</label>
                                        <input class="ui-input" id="enquiry-notes" type="text" placeholder="e.g. Need wall measurement and mounting" data-enquiry-notes>
                                    </div>
                                </div>
                                <div class="tnell-hero-actions" style="margin-top:0;">
                                    <a class="tnell-btn-solid" data-enquiry-whatsapp href="${esc(data.brand.whatsappUrl)}" target="_blank" rel="noopener">Send Enquiry via WhatsApp</a>
                                    <button class="tnell-btn-outline" type="button" data-enquiry-clear>Clear List</button>
                                </div>
                                <p style="font-size:12px;color:var(--art-muted);margin:12px 0 0;">Opening WhatsApp lets you review your list, attach photos, and send the message directly to +233 55 209 3382.</p>
                            </div>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename: 'enquiry-list.html',
    title: 'Saved Enquiry List',
    description: 'Review your selected TNell Wall Frames designs and request a unified GHS quotation on WhatsApp.',
    noIndex: true,
    mainHtml
  });
}

function buildInfoOrLegalPage(data, { filename, title, kicker, lead, sections, noIndex = false }) {
  const mainHtml = `
                <section class="studio-heading studio-heading--editorial" id="main-content" aria-labelledby="info-title">
                    <div class="container">
                        <p class="section-kicker">${esc(kicker)}</p>
                        <h1 class="studio-heading__title" id="info-title">${esc(title)}</h1>
                        <p class="studio-heading__description" style="max-width:680px;margin-top:18px;">${esc(lead)}</p>
                    </div>
                </section>
                <section style="padding:24px 0 84px;">
                    <div class="container" style="max-width:860px;display:flex;flex-direction:column;gap:28px;">
                        ${sections
                          .map(
                            (sec) => `
                        <article style="padding-bottom:24px;border-bottom:1px solid var(--art-line);">
                            <h2 style="font-size:24px;margin:0 0 10px;">${esc(sec.heading)}</h2>
                            <p style="font-size:16px;line-height:1.65;color:var(--art-muted);margin:0;">${esc(sec.body)}</p>
                        </article>`
                          )
                          .join('\n')}
                        <div class="tnell-hero-actions">
                            <a class="tnell-btn-solid" href="consultation.html" data-page-transition>Book Consultation</a>
                            <a class="tnell-btn-outline" href="contacts.html" data-page-transition>Contact Studio</a>
                        </div>
                    </div>
                </section>`;

  return renderPage({
    data,
    filename,
    title,
    description: lead,
    noIndex,
    mainHtml
  });
}

export function buildExtendedPages(data) {
  return {
    'collections.html': buildCollectionsPage(data),
    'product-details.html': buildProductDetailsPage(data),
    'services.html': buildServicesOverviewPage(data),
    'wall-galleries.html': buildServiceSubpage(data, {
      filename: 'wall-galleries.html',
      title: 'Wall Gallery Design',
      kicker: 'TNell Services / 01 Design',
      lead: 'Bespoke multi-frame wall layouts for living rooms, staircases, dining rooms, bedrooms, and hallways in Accra.',
      ctaLabel: 'Browse 6-piece & 15-piece sets',
      ctaHref: 'collections.html?collection=gallery-wall-sets',
      image: 'assets/img/tnell/supplied-family-gallery.webp',
      alt: 'Illustrative design concept: fifteen-piece black framed family portrait grid above a cream sofa',
      bullets: [
        'Proportional layout recommendations matched to your sofa width, staircase angle, or wall span.',
        'Coordinated frame sizing and spacing so multiple family or wedding photos look intentional.',
        'Guidance on portrait, landscape, and square orientation mixes before printing begins.',
        'Seamless handoff from layout approval to custom framing and mounted installation.'
      ],
      steps: [
        { title: 'Send Wall Photo', desc: 'Share a straight-on photograph and rough width of your wall via WhatsApp or our consultation form.' },
        { title: 'Approve Layout', desc: 'Confirm frame count, wood finish, and print style alongside an itemized quotation in GHS.' },
        { title: 'Framed & Hung', desc: 'We craft the set and coordinate precision-leveled mounting on site.' }
      ]
    }),
    'custom-framing.html': buildServiceSubpage(data, {
      filename: 'custom-framing.html',
      title: 'Custom Picture Framing',
      kicker: 'TNell Services / 02 Frame',
      lead: 'Crafted wooden picture frames in custom dimensions with matte or glossy print finishes and clean mounting options.',
      ctaLabel: 'Explore frame finishes',
      ctaHref: 'collections.html',
      image: 'assets/img/tnell/supplied-frame-detail.webp',
      alt: 'Illustrative design concept: close-up of layered timber frame profiles and a protective acrylic glazing panel',
      bullets: [
        'Wood frame construction (frames are crafted from timber, not glass frame structures) in black, natural walnut, white, and champagne gold.',
        'Choice of matte or glossy print finishes based on room daylight and preference.',
        'Custom sizing for personal photographs, wedding portraits, certificates, and large-format art.',
        'Important transparency note: protective glazing details for specific orders are confirmed directly by TNell during quotation.'
      ],
      steps: [
        { title: 'Choose Finish & Print', desc: 'Select matte black, walnut, white, or champagne gold and pick matte or glossy print finish.' },
        { title: 'Print Preview Check', desc: 'Our team confirms image resolution and crop proportions before printing.' },
        { title: 'Precision Assembly', desc: 'Your wooden frame and mount are finished cleanly and inspected before delivery.' }
      ]
    }),
    'installation.html': buildServiceSubpage(data, {
      filename: 'installation.html',
      title: 'Professional Wall Installation',
      kicker: 'TNell Services / 03 Install',
      lead: 'Site measurement visits, laser alignment, balanced reveal spacing, and secure mounting so your frames sit level the first time.',
      ctaLabel: 'See delivery & install info',
      ctaHref: 'delivery-installation.html',
      image: 'assets/img/tnell/supplied-installation.webp',
      alt: 'Illustrative design concept: installers carefully aligning a framed gallery wall',
      bullets: [
        'Optional pre-production site visits in Accra for exact wall measurements.',
        'Precision laser leveling and consistent spacing between multi-frame gallery pieces.',
        'Appropriate wall-anchor hardware matched to concrete, block, or plaster walls.',
        'Installation availability and fees are confirmed clearly on your quotation before booking.'
      ],
      steps: [
        { title: 'Site Measurement', desc: 'Confirm wall dimensions, furniture centering, and viewing height.' },
        { title: 'Laser Alignment', desc: 'Project level guide lines for grids, triptychs, and stepped staircase runs.' },
        { title: 'Clean Mounting', desc: 'Hang, level-check, and clean the installation zone before sign-off.' }
      ]
    }),
    'corporate.html': buildServiceSubpage(data, {
      filename: 'corporate.html',
      title: 'Corporate & Executive Solutions',
      kicker: 'TNell Services / 04 Commercial',
      lead: 'Coordinated framing, large-format artwork, and on-site installation for executive offices, property showrooms, hospitality, and developers in Ghana.',
      ctaLabel: 'Request commercial quote',
      ctaHref: 'consultation.html',
      image: 'assets/img/tnell/supplied-office-gallery.webp',
      alt: 'Illustrative design concept: coordinated framed gallery wall in a warm executive office',
      bullets: [
        'Large-format statement triptychs and coordinated room-by-room framing schedules.',
        'Suitable for executive suites, boardrooms, show homes, and recreation spaces.',
        'On-site walkthroughs and scheduled installation coordinated around your handover timeline.',
        'Commercial quotations prepared transparently in Ghana Cedis (GHS / GH₵).'
      ],
      steps: [
        { title: 'Walkthrough & Brief', desc: 'Review architectural plans or walk the office/showroom space with TNell.' },
        { title: 'Commercial Proposal', desc: 'Receive a unified frame finish schedule and GHS quotation.' },
        { title: 'Scheduled Install', desc: 'Batch production, safe delivery, and leveled installation across rooms.' }
      ]
    }),
    'consultation.html': buildConsultationPage(data),
    'search.html': buildSearchPage(data),
    'faq.html': buildFaqPage(data),
    'enquiry-list.html': buildEnquiryListPage(data),
    'delivery-installation.html': buildInfoOrLegalPage(data, {
      filename: 'delivery-installation.html',
      title: 'Delivery & Installation Information',
      kicker: 'TNell Support / Logistics & Care',
      lead: 'Clear expectations on how TNell Wall Frames schedules production, transports finished wooden frames, and coordinates wall mounting.',
      sections: [
        {
          heading: '1. Production Turnaround Confirmation',
          body: 'Because custom frame sizes, multi-frame gallery sets, and print approvals vary by order, TNell confirms your exact production and delivery window in writing once your print preview and quotation are approved—rather than applying a single unverified timeframe to complex installations.'
        },
        {
          heading: '2. Delivery Zones & Large-Piece Transport',
          body: 'TNell operates from Sakumono Estate, Accra. Local Accra/Tema delivery and outer-region dispatch arrangements—along with whether dedicated handling is required for large-format frames—are agreed transparently on your quotation.'
        },
        {
          heading: '3. Installation Scheduling & Scope',
          body: 'Professional installation can be booked alongside your frame order or quoted separately depending on location and wall count. Our team confirms arrival windows in advance and advises immediately if traffic or scheduling adjustments arise.'
        },
        {
          heading: '4. Preparing Your Wall',
          body: 'Before installation day, ensure the wall area and furniture beneath are accessible. Tell us in advance if walls are freshly painted, tiled, drywall, or concrete so our team brings suitable anchors.'
        }
      ]
    }),
    'privacy.html': buildInfoOrLegalPage(data, {
      filename: 'privacy.html',
      title: 'Privacy Policy (Client Draft)',
      kicker: 'TNell Legal / Draft Pending Management Review',
      lead: 'Draft website privacy notice describing how this site currently handles enquiry inputs and locally stored enquiry-list selections. Requires formal review and approval by TNell Wall Frames before public launch.',
      noIndex: true,
      sections: [
        {
          heading: '1. Information You Provide',
          body: 'When you complete a consultation form on this website, your browser formats your name, phone number, area, and project notes locally into a WhatsApp URL so you can review and send it directly to TNell Wall Frames (+233 55 209 3382). This static site does not transmit or store sensitive consultation records on a backend database.'
        },
        {
          heading: '2. Local Browser Storage',
          body: 'Your chosen light/dark appearance preference ("portfolio-theme") and any non-sensitive frame selections saved to your Enquiry List ("tnell_enquiry_list_v1") are stored only in your own browser localStorage and can be cleared at any time.'
        },
        {
          heading: '3. Customer Photographs & Consent',
          body: 'Photographs you share via WhatsApp for printing and framing are used to prepare your order. TNell does not publish private customer, family, or wedding photographs on its website or social channels without explicit permission from the client.'
        }
      ]
    }),
    'terms.html': buildInfoOrLegalPage(data, {
      filename: 'terms.html',
      title: 'Terms & Conditions (Client Draft)',
      kicker: 'TNell Legal / Draft Pending Management Review',
      lead: 'Draft preview terms governing quotations, custom framing approvals, and installation bookings. Requires formal confirmation of commercial policies by TNell Wall Frames prior to production launch.',
      noIndex: true,
      sections: [
        {
          heading: '1. Quotations in Ghana Cedis (GHS / GH₵)',
          body: 'All frame designs and gallery-wall services shown on this site are quoted in Ghana Cedis (GHS / GH₵) according to final dimensions, frame count, finish selection, print type, delivery distance, and installation requirements.'
        },
        {
          heading: '2. Print Previews & Custom Orders',
          body: 'Custom-sized frames and printed customer photographs enter production after the customer confirms layout proportions, frame colour, and print preview details.'
        },
        {
          heading: '3. Illustrative Concept Imagery Notice',
          body: 'Concept interior renders displayed in this preview illustrate TNell framing styles and gallery layouts. They are not presented as real completed customer installations until replaced with client-approved photographs.'
        }
      ]
    })
  };
}
