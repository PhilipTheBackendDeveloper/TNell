import { esc, renderPage } from './layout.mjs';

const EXHIBITIONS = [
  {
    filename: 'slider-prism.html',
    title: 'Family Memories',
    themeLabel: 'Family Gallery Exhibition',
    description: 'Curated multi-frame family portrait wall concepts crafted in matte black and natural walnut wood.',
    layout: 'full',
    layoutClass: 'fullscreen-slider--full',
    align: 'left',
    axis: 'horizontal',
    shaderMode: '0',
    collectionHref: 'collections.html?collection=family-portraits'
  },
  {
    filename: 'slider-fluid.html',
    title: 'Abstract Artwork',
    themeLabel: 'Abstract Art Exhibition',
    description: 'Contemporary warm neutral and geometric triptychs framed for calm modern interiors in Ghana.',
    layout: 'full',
    layoutClass: 'fullscreen-slider--full',
    align: 'center',
    axis: 'horizontal',
    shaderMode: '1',
    collectionHref: 'collections.html?collection=abstract-artwork'
  },
  {
    filename: 'slider-grain.html',
    title: 'Monochrome Studies',
    themeLabel: 'Framed Photography Exhibition',
    description: 'Crisp black-and-white portrait and typography gallery walls finished with clean white mounts.',
    layout: 'full',
    layoutClass: 'fullscreen-slider--full',
    align: 'right',
    axis: 'horizontal',
    shaderMode: '2',
    collectionHref: 'collections.html?collection=motivational-artwork'
  },
  {
    filename: 'slider-wave.html',
    title: 'Wedding Milestones',
    themeLabel: 'Wedding & Staircase Exhibition',
    description: 'Precision-stepped wedding portrait gallery installations tailored for staircases and living rooms.',
    layout: 'ribbon',
    layoutClass: 'fullscreen-slider--ribbon',
    align: 'left',
    axis: 'horizontal',
    shaderMode: '3',
    collectionHref: 'collections.html?collection=wedding-portraits'
  },
  {
    filename: 'slider-current.html',
    title: 'Corporate Spaces',
    themeLabel: 'Executive & Showroom Exhibition',
    description: 'Large-format triptychs and coordinated corporate wall displays for Accra offices and developers.',
    layout: 'ribbon',
    layoutClass: 'fullscreen-slider--ribbon fullscreen-slider--vertical',
    align: 'left',
    axis: 'vertical',
    shaderMode: '1',
    collectionHref: 'corporate.html'
  },
  {
    filename: 'slider-echo.html',
    title: 'Signature Walls',
    themeLabel: 'Complete Wall-Gallery Exhibition',
    description: 'Signature Design, Frame, and Install compositions balancing residential living and dining walls.',
    layout: 'marquee',
    layoutClass: 'fullscreen-slider--marquee',
    align: 'left',
    axis: 'horizontal',
    shaderMode: '0',
    collectionHref: 'wall-galleries.html'
  }
];

export function buildExhibitionPages(data) {
  const out = {};

  for (const ex of EXHIBITIONS) {
    const slidesHtml = data.projects
      .map(
        (p, idx) => `
                            <article class="exhibition-slide swiper-slide" aria-label="${esc(p.title)}" data-exhibition-index="${idx}">
                                <img class="exhibition-slide__image" src="${esc(p.image)}" width="1152" height="864" alt="${esc(p.alt)}" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async" data-exhibition-image data-exhibition-title="${esc(p.title)}" data-exhibition-author="TNell Wall Frames Concept" data-exhibition-source="project-details.html?work=${esc(p.id)}">
                                <div class="exhibition-slide__inner container">
                                    <div class="exhibition-slide__copy">
                                        <p class="exhibition-slide__eyebrow">${esc(p.category)} · Illustrative Concept</p>
                                        <h2 class="exhibition-slide__title exhibition-slide__heading-text" data-exhibition-title-text>${esc(p.title)}</h2>
                                        <p class="exhibition-slide__description">${esc(p.challenge)}</p>
                                        <div style="display:flex;flex-wrap:wrap;gap:10px;">
                                            <a class="exhibition-slide__link button button--slider" href="project-details.html?work=${esc(p.id)}" data-page-transition data-magnetic-stationary>Explore case study</a>
                                            <a class="exhibition-slide__link button button--slider" href="${esc(ex.collectionHref)}" data-page-transition>Browse collection</a>
                                        </div>
                                    </div>
                                </div>
                            </article>`
      )
      .join('\n');

    const thumbsHtml = data.projects
      .map(
        (p, idx) => `
                                <button class="fullscreen-slider__thumbnail gallery-pagination__item swiper-slide" type="button" aria-label="Show ${esc(p.title)}" aria-pressed="${idx === 0 ? 'true' : 'false'}" data-exhibition-select="${idx}" data-magnetic-stationary>
                                    <span class="gallery-pagination__preview fullscreen-slider__thumbnail-preview">
                                        <img class="gallery-pagination__image" src="${esc(p.image)}" width="160" height="100" alt="" loading="lazy" decoding="async">
                                    </span>
                                </button>`
      )
      .join('\n');

    const mainHtml = `
                <section class="fullscreen-slider ${ex.layoutClass}" id="main-content" aria-labelledby="exhibition-title" data-fullscreen-slider data-exhibition-layout="${ex.layout}" data-exhibition-align="${ex.align}" data-exhibition-axis="${ex.axis}" data-shader-mode="${ex.shaderMode}">
                    <h1 class="fullscreen-slider__heading" id="exhibition-title">${esc(ex.title)}</h1>
                    <div class="fullscreen-slider__media" aria-hidden="true">
                        <img class="fullscreen-slider__fallback" src="${esc(data.projects[0].image)}" width="1152" height="864" alt="" decoding="async" data-exhibition-fallback>
                        <div class="fullscreen-slider__canvas" data-exhibition-canvas></div>
                    </div>
                    <div class="fullscreen-slider__swiper swiper" data-gsap-enter="mask" data-exhibition-swiper data-directional-slider data-cursor-tone="light">
                        <div class="swiper-wrapper">
                            ${slidesHtml}
                        </div>
                    </div>
                    <div class="fullscreen-slider__footer container">
                        <div class="fullscreen-slider__pagination gallery-pagination__track swiper" role="group" aria-label="Choose a slide" data-exhibition-thumbnails>
                            <div class="fullscreen-slider__filmstrip swiper-wrapper">
                                ${thumbsHtml}
                            </div>
                        </div>
                        <button class="button button--slider fullscreen-slider__autoplay" type="button" aria-label="Pause automatic slide changes" title="Pause automatic slide changes" data-exhibition-autoplay data-magnetic-stationary>
                            <span class="fullscreen-slider__count" aria-hidden="true">
                                <span class="fullscreen-slider__current" data-exhibition-current>01</span>
                                <span class="fullscreen-slider__total">/ 0${data.projects.length}</span>
                            </span>
                        </button>
                    </div>
                    <p class="sr-only" aria-live="polite" data-exhibition-status></p>
                </section>`;

    out[ex.filename] = renderPage({
      data,
      filename: ex.filename,
      title: `${ex.title} — ${ex.themeLabel}`,
      description: ex.description,
      wrapperClass: 'page-wrapper page-wrapper--masthead portfolio-exhibition',
      compactFooter: true,
      mainHtml
    });
  }

  return out;
}
