/**
 * TNell Wall Frames — Interactive Application Modules
 * Handles centralized catalogue data, site-wide safe search, multi-facet filtering,
 * product configurator, enquiry list, before/after comparison, Ghanaian phone validation,
 * and dynamic WhatsApp consultation handoff across fetch-based page transitions.
 */
(() => {
  'use strict';

  const DATA_URL = 'assets/data/tnell-data.json';
  const WHATSAPP_BASE = 'https://wa.me/233552093382';
  const STORAGE_KEY = 'tnell_enquiry_list_v1';

  let cachedData = null;
  let dataPromise = null;
  let pageAbort = null;

  async function loadData() {
    if (cachedData) return cachedData;
    if (!dataPromise) {
      dataPromise = fetch(DATA_URL, { credentials: 'same-origin' })
        .then((res) => {
          if (!res.ok) throw new Error('Unable to load TNell data');
          return res.json();
        })
        .then((json) => {
          cachedData = json;
          return json;
        })
        .catch((err) => {
          dataPromise = null;
          throw err;
        });
    }
    return dataPromise;
  }

  function normalizeText(value) {
    return String(value || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildWhatsAppUrl(message) {
    return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
  }

  function normalizeGhanaPhone(raw) {
    const cleaned = String(raw || '').replace(/[\s\-().]/g, '');
    if (/^\+233[235]\d{8}$/.test(cleaned)) {
      const local = cleaned.slice(4);
      return { valid: true, normalized: `+233 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}` };
    }
    if (/^233[235]\d{8}$/.test(cleaned)) {
      const local = cleaned.slice(3);
      return { valid: true, normalized: `+233 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}` };
    }
    if (/^0[235]\d{8}$/.test(cleaned)) {
      const local = cleaned.slice(1);
      return { valid: true, normalized: `+233 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}` };
    }
    return { valid: false, normalized: '' };
  }

  function createEl(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (textContent !== undefined) el.textContent = textContent;
    return el;
  }

  /**
   * Safely highlights query tokens inside text using Text nodes and <mark> elements.
   * Never uses innerHTML.
   */
  function appendHighlightedText(parent, text, tokens) {
    const source = String(text || '');
    if (!tokens.length || !source) {
      parent.appendChild(document.createTextNode(source));
      return;
    }

    const escaped = tokens
      .filter((t) => t.length >= 2)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!escaped.length) {
      parent.appendChild(document.createTextNode(source));
      return;
    }

    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(source)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(source.slice(lastIndex, match.index)));
      }
      const mark = document.createElement('mark');
      mark.className = 'tnell-search-mark';
      mark.textContent = match[0];
      parent.appendChild(mark);
      lastIndex = regex.lastIndex;
      if (regex.lastIndex === match.index) regex.lastIndex++;
    }
    if (lastIndex < source.length) {
      parent.appendChild(document.createTextNode(source.slice(lastIndex)));
    }
  }

  /* -------------------------------------------------------------------------
   * Enquiry List State (non-sensitive frame selections only)
   * ---------------------------------------------------------------------- */
  function readEnquiryList() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeEnquiryList(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    updateEnquiryBadges(items);
  }

  function updateEnquiryBadges(items = readEnquiryList()) {
    const total = items.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
    document.querySelectorAll('[data-tnell-enquiry-count]').forEach((badge) => {
      badge.textContent = String(total);
      badge.hidden = total === 0;
    });
  }

  function addToEnquiryList(entry) {
    const items = readEnquiryList();
    const existing = items.find(
      (i) =>
        i.id === entry.id &&
        i.size === entry.size &&
        i.frameFinish === entry.frameFinish &&
        i.printFinish === entry.printFinish
    );
    if (existing) {
      existing.quantity = Math.min(20, (Number(existing.quantity) || 1) + (Number(entry.quantity) || 1));
    } else {
      items.push({
        id: entry.id,
        title: entry.title,
        size: entry.size || 'Custom wall sizing',
        frameFinish: entry.frameFinish || 'Black',
        printFinish: entry.printFinish || 'Matte',
        quantity: Math.min(20, Math.max(1, Number(entry.quantity) || 1))
      });
    }
    writeEnquiryList(items);
    return items;
  }

  /* -------------------------------------------------------------------------
   * Search Index Builder
   * ---------------------------------------------------------------------- */
  function buildSearchIndex(data) {
    const entries = [];
    (data.collections || []).forEach((item) => {
      entries.push({
        title: item.title,
        type: `Collection / ${item.collectionLabel}`,
        url: `product-details.html?item=${encodeURIComponent(item.id)}`,
        description: item.description,
        searchBlob: normalizeText([
          item.title,
          item.collectionLabel,
          item.category,
          item.frameFinish,
          ...(item.availableFinishes || []),
          item.orientation,
          ...(item.spaces || []),
          ...(item.printFinishes || []),
          item.material,
          item.description,
          ...(item.tags || [])
        ].join(' '))
      });
    });

    (data.projects || []).forEach((proj) => {
      entries.push({
        title: proj.title,
        type: `Gallery Project / ${proj.category}`,
        url: `project-details.html?work=${encodeURIComponent(proj.id)}`,
        description: proj.challenge,
        searchBlob: normalizeText([
          proj.title,
          proj.category,
          proj.subtitle,
          proj.location,
          proj.challenge,
          proj.approach,
          proj.specs?.frameProfile,
          proj.specs?.configuration
        ].join(' '))
      });
    });

    (data.services || []).forEach((svc) => {
      entries.push({
        title: svc.title,
        type: 'Service',
        url: svc.href,
        description: svc.summary,
        searchBlob: normalizeText([svc.title, svc.summary, ...(svc.tags || [])].join(' '))
      });
    });

    (data.journal || []).forEach((post) => {
      entries.push({
        title: post.title,
        type: `Journal / ${post.categoryLabel}`,
        url: `blog-single.html?post=${encodeURIComponent(post.id)}`,
        description: post.excerpt,
        searchBlob: normalizeText([post.title, post.categoryLabel, post.excerpt, ...(post.tags || [])].join(' '))
      });
    });

    (data.faqs || []).forEach((faq) => {
      entries.push({
        title: faq.question,
        type: `FAQ / ${faq.category}`,
        url: `faq.html#${encodeURIComponent(faq.id)}`,
        description: faq.answer,
        searchBlob: normalizeText([faq.question, faq.answer, faq.category].join(' '))
      });
    });

    (data.pages || []).forEach((pg) => {
      entries.push({
        title: pg.title,
        type: pg.type || 'Page',
        url: pg.url,
        description: pg.description,
        searchBlob: normalizeText([pg.title, pg.type, pg.description, ...(pg.tags || [])].join(' '))
      });
    });

    return entries;
  }

  function querySearchIndex(index, rawQuery) {
    const clean = normalizeText(String(rawQuery || '').slice(0, 140));
    if (!clean) return { tokens: [], results: index.slice(0, 10) };
    const tokens = clean.split(' ').filter(Boolean);
    const scored = [];

    for (const item of index) {
      if (!tokens.every((tok) => item.searchBlob.includes(tok))) continue;
      const titleNorm = normalizeText(item.title);
      let score = 0;
      if (titleNorm === clean) score += 100;
      else if (titleNorm.includes(clean)) score += 50;
      for (const tok of tokens) {
        if (titleNorm.includes(tok)) score += 15;
      }
      scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return { tokens, results: scored.map((s) => s.item) };
  }

  /* -------------------------------------------------------------------------
   * Global Search Modal + Dedicated Search Page + Sidebar Journal Search
   * ---------------------------------------------------------------------- */
  async function initGlobalSearch(signal) {
    let data;
    try {
      data = await loadData();
    } catch {
      return;
    }
    if (signal.aborted) return;
    const index = buildSearchIndex(data);

    // 1. Upgrade #search-modal
    const modal = document.querySelector('#search-modal');
    if (modal) {
      const input = modal.querySelector('[data-search-query]');
      const message = modal.querySelector('[data-search-message]');
      const resultsBox = modal.querySelector('#search-modal-results');
      if (input && message && resultsBox) {
        const renderModalResults = (rawVal) => {
          const { tokens, results } = querySearchIndex(index, rawVal);
          resultsBox.replaceChildren();

          if (!tokens.length) {
            message.textContent = 'Explore TNell services, frame collections, projects and guides, or type to search.';
          } else if (results.length === 0) {
            message.textContent = 'No matches found. Try "wedding frames", "black frames", "installation", "paper art" or "consultation".';
          } else {
            message.textContent = `${results.length} ${results.length === 1 ? 'result' : 'results'} found. Press Enter to open the full search page.`;
          }

          results.slice(0, 14).forEach((res) => {
            const link = createEl('a', 'search-modal__result');
            link.href = res.url;
            link.setAttribute('data-dismiss', '');

            const titleSpan = document.createElement('span');
            appendHighlightedText(titleSpan, res.title, tokens);

            const typeSpan = createEl('span', 'search-modal__type', res.type);
            link.append(titleSpan, typeSpan);
            resultsBox.appendChild(link);
          });
        };

        let timer = 0;
        input.addEventListener(
          'input',
          () => {
            window.clearTimeout(timer);
            timer = window.setTimeout(() => renderModalResults(input.value), 90);
          },
          { signal }
        );

        input.addEventListener(
          'keydown',
          (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              const q = input.value.trim();
              window.location.href = q ? `search.html?q=${encodeURIComponent(q)}` : 'search.html';
            }
          },
          { signal }
        );

        renderModalResults(input.value);
      }
    }

    // 2. Wire journal sidebar search inputs (fixes inert template input)
    document.querySelectorAll('.journal-sidebar__search-input').forEach((field) => {
      field.addEventListener(
        'keydown',
        (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            const q = field.value.trim();
            window.location.href = q ? `search.html?q=${encodeURIComponent(q)}` : 'search.html';
          }
        },
        { signal }
      );
    });

    // 3. Dedicated search.html controller
    const searchPage = document.querySelector('[data-tnell-search-page]');
    if (searchPage) {
      const form = searchPage.querySelector('[data-tnell-search-form]');
      const input = searchPage.querySelector('[data-tnell-search-input]');
      const clearBtn = searchPage.querySelector('[data-tnell-search-clear]');
      const status = searchPage.querySelector('[data-tnell-search-status]');
      const list = searchPage.querySelector('[data-tnell-search-list]');
      const suggestions = searchPage.querySelectorAll('[data-search-suggestion]');

      const runPageSearch = (rawQuery, pushUrl = false) => {
        const cleanQuery = String(rawQuery || '').slice(0, 140);
        if (input && input.value !== cleanQuery) input.value = cleanQuery;
        if (clearBtn) clearBtn.hidden = !cleanQuery.trim();

        if (pushUrl) {
          const url = new URL(window.location.href);
          if (cleanQuery.trim()) url.searchParams.set('q', cleanQuery.trim());
          else url.searchParams.delete('q');
          window.history.replaceState(window.history.state, '', url.toString());
        }

        const { tokens, results } = querySearchIndex(index, cleanQuery);
        list.replaceChildren();

        if (!tokens.length) {
          status.textContent = `Showing ${results.length} featured pages and collections. Enter a term such as "wedding frames" or "black frames" to filter.`;
        } else if (results.length === 0) {
          status.textContent = `No results found for "${cleanQuery.trim()}". Try another keyword or book a free consultation.`;
        } else {
          status.textContent = `${results.length} ${results.length === 1 ? 'result' : 'results'} for "${cleanQuery.trim()}".`;
        }

        const itemsToRender = tokens.length ? results : index;
        if (!itemsToRender.length) {
          const empty = createEl('div', 'tnell-status-banner');
          const p = createEl('p', '', 'No matching framing collections, projects, or guides were found.');
          p.style.margin = '0 0 12px';
          const cta = createEl('a', 'tnell-btn-solid', 'Book a Free Consultation');
          cta.href = 'consultation.html';
          empty.append(p, cta);
          list.appendChild(empty);
          return;
        }

        itemsToRender.forEach((res) => {
          const card = createEl('article', 'tnell-product-card');
          const body = createEl('div', 'tnell-product-card__body');
          const meta = createEl('div', 'tnell-product-card__meta');
          meta.appendChild(createEl('span', '', res.type));

          const h2 = createEl('h2', 'tnell-product-card__title');
          const a = document.createElement('a');
          a.href = res.url;
          appendHighlightedText(a, res.title, tokens);
          h2.appendChild(a);

          const desc = createEl('p', 'tnell-product-card__desc');
          appendHighlightedText(desc, res.description, tokens);

          const actions = createEl('div', 'tnell-product-card__actions');
          const openBtn = createEl('a', 'tnell-btn-outline', 'Open page');
          openBtn.href = res.url;
          actions.appendChild(openBtn);

          body.append(meta, h2, desc, actions);
          card.appendChild(body);
          list.appendChild(card);
        });
      };

      const initialQ = new URLSearchParams(window.location.search).get('q') || '';
      runPageSearch(initialQ, false);

      let pageTimer = 0;
      input?.addEventListener(
        'input',
        () => {
          window.clearTimeout(pageTimer);
          pageTimer = window.setTimeout(() => runPageSearch(input.value, true), 120);
        },
        { signal }
      );

      form?.addEventListener(
        'submit',
        (e) => {
          e.preventDefault();
          runPageSearch(input?.value || '', true);
        },
        { signal }
      );

      clearBtn?.addEventListener(
        'click',
        () => {
          runPageSearch('', true);
          input?.focus();
        },
        { signal }
      );

      suggestions.forEach((btn) => {
        btn.addEventListener(
          'click',
          () => {
            const term = btn.getAttribute('data-search-suggestion') || '';
            runPageSearch(term, true);
          },
          { signal }
        );
      });
    }
  }

  /* -------------------------------------------------------------------------
   * Interactive Before / After Wall Transformation Slider
   * ---------------------------------------------------------------------- */
  function initBeforeAfter(signal) {
    document.querySelectorAll('[data-before-after]').forEach((root) => {
      const range = root.querySelector('[data-before-after-range]');
      const handle = root.querySelector('[data-before-after-handle]');
      const live = root.querySelector('[data-before-after-live]');

      const setSplit = (pct) => {
        const clamped = Math.max(0, Math.min(100, Number(pct)));
        root.style.setProperty('--split', `${clamped}%`);
        if (range && Number(range.value) !== clamped) range.value = String(clamped);
        if (handle) handle.setAttribute('aria-valuenow', String(Math.round(clamped)));
        if (live) live.textContent = `Showing ${Math.round(clamped)}% framed gallery after view`;
      };

      setSplit(range ? range.value : 52);

      range?.addEventListener('input', () => setSplit(range.value), { signal });

      let dragging = false;
      const updateFromPointer = (clientX) => {
        const rect = root.getBoundingClientRect();
        if (!rect.width) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setSplit(pct);
      };

      root.addEventListener(
        'pointerdown',
        (e) => {
          if (e.target === range) return;
          dragging = true;
          updateFromPointer(e.clientX);
        },
        { signal }
      );
      window.addEventListener(
        'pointermove',
        (e) => {
          if (dragging) updateFromPointer(e.clientX);
        },
        { signal }
      );
      window.addEventListener(
        'pointerup',
        () => {
          dragging = false;
        },
        { signal }
      );
    });
  }

  /* -------------------------------------------------------------------------
   * Collections Multi-Facet Filter & Sort Engine
   * ---------------------------------------------------------------------- */
  async function initCollections(signal) {
    const host = document.querySelector('[data-tnell-collections]');
    if (!host) return;

    let data;
    try {
      data = await loadData();
    } catch {
      return;
    }
    if (signal.aborted) return;

    const items = data.collections || [];
    const grid = host.querySelector('[data-collections-grid]');
    const countEl = host.querySelector('[data-collections-count]');
    const sortSelect = host.querySelector('[data-collections-sort]');
    const resetBtn = host.querySelector('[data-collections-reset]');
    const activeWrap = host.querySelector('[data-collections-active]');
    const filterGroups = host.querySelectorAll('[data-filter-group]');
    const drawerToggle = host.querySelector('[data-filter-drawer-toggle]');
    const filterPanel = host.querySelector('[data-filter-panel]');

    const state = {
      collection: '',
      finish: '',
      orientation: '',
      space: '',
      sort: 'featured'
    };

    const readUrl = () => {
      const params = new URLSearchParams(window.location.search);
      state.collection = params.get('collection') || '';
      state.finish = params.get('finish') || '';
      state.orientation = params.get('orientation') || '';
      state.space = params.get('space') || '';
      state.sort = params.get('sort') || 'featured';
    };

    const writeUrl = () => {
      const url = new URL(window.location.href);
      ['collection', 'finish', 'orientation', 'space', 'sort'].forEach((k) => {
        if (state[k] && !(k === 'sort' && state[k] === 'featured')) url.searchParams.set(k, state[k]);
        else url.searchParams.delete(k);
      });
      window.history.replaceState(window.history.state, '', url.toString());
    };

    const render = () => {
      filterGroups.forEach((group) => {
        const key = group.getAttribute('data-filter-group');
        group.querySelectorAll('[data-filter-value]').forEach((btn) => {
          const val = btn.getAttribute('data-filter-value') || '';
          btn.setAttribute('aria-pressed', String(state[key] === val));
        });
      });

      if (sortSelect) sortSelect.value = state.sort;

      let filtered = items.filter((item) => {
        if (state.collection && item.collection !== state.collection) return false;
        if (state.finish && item.frameFinish !== state.finish && !(item.availableFinishes || []).includes(state.finish)) return false;
        if (state.orientation && item.orientation !== state.orientation) return false;
        if (state.space && !(item.spaces || []).includes(state.space)) return false;
        return true;
      });

      if (state.sort === 'name-asc') {
        filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
      } else if (state.sort === 'name-desc') {
        filtered = [...filtered].sort((a, b) => b.title.localeCompare(a.title));
      }

      if (activeWrap) {
        activeWrap.replaceChildren();
        const activePairs = [
          ['collection', 'Collection'],
          ['finish', 'Finish'],
          ['orientation', 'Orientation'],
          ['space', 'Space']
        ].filter(([k]) => Boolean(state[k]));

        activePairs.forEach(([k, label]) => {
          const chip = createEl('button', 'tnell-filter-pill', `${label}: ${state[k]} ×`);
          chip.type = 'button';
          chip.setAttribute('aria-label', `Clear ${label} filter`);
          chip.addEventListener('click', () => {
            state[k] = '';
            writeUrl();
            render();
          });
          activeWrap.appendChild(chip);
        });
      }

      if (countEl) {
        countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'design' : 'designs'} shown`;
      }

      grid.replaceChildren();
      if (!filtered.length) {
        const empty = createEl('div', 'tnell-status-banner tnell-form-full');
        const msg = createEl('p', '', 'No designs match that exact combination of filters. Reset filters or message us directly for custom sizing.');
        msg.style.margin = '0 0 12px';
        const btn = createEl('button', 'tnell-btn-solid', 'Reset all filters');
        btn.type = 'button';
        btn.addEventListener('click', () => {
          state.collection = '';
          state.finish = '';
          state.orientation = '';
          state.space = '';
          state.sort = 'featured';
          writeUrl();
          render();
        });
        empty.append(msg, btn);
        grid.appendChild(empty);
        return;
      }

      filtered.forEach((item) => {
        const card = createEl('article', 'tnell-product-card');

        const mediaLink = createEl('a', 'tnell-product-card__media');
        mediaLink.href = `product-details.html?item=${encodeURIComponent(item.id)}`;
        const img = document.createElement('img');
        img.className = 'tnell-product-card__img';
        img.src = item.image;
        img.width = 1152;
        img.height = 864;
        img.alt = item.alt;
        img.loading = 'lazy';
        img.decoding = 'async';
        mediaLink.appendChild(img);

        const body = createEl('div', 'tnell-product-card__body');
        const meta = createEl('div', 'tnell-product-card__meta');
        meta.appendChild(createEl('span', '', item.collectionLabel));
        meta.appendChild(createEl('span', '', item.orientation));

        const title = createEl('h2', 'tnell-product-card__title');
        const titleLink = createEl('a', '', item.title);
        titleLink.href = `product-details.html?item=${encodeURIComponent(item.id)}`;
        title.appendChild(titleLink);

        const desc = createEl('p', 'tnell-product-card__desc', item.description);

        const specs = createEl(
          'p',
          'tnell-product-card__specs',
          `Finishes: ${(item.availableFinishes || [item.frameFinish]).join(', ')} · Prints: ${(item.printFinishes || []).join(' / ')} · ${item.priceLabel}`
        );

        const actions = createEl('div', 'tnell-product-card__actions');
        const detailBtn = createEl('a', 'tnell-btn-solid', 'View Details');
        detailBtn.href = `product-details.html?item=${encodeURIComponent(item.id)}`;

        const saveBtn = createEl('button', 'tnell-btn-outline', 'Add to Enquiry');
        saveBtn.type = 'button';
        saveBtn.addEventListener('click', () => {
          addToEnquiryList({
            id: item.id,
            title: item.title,
            size: (item.sizes && item.sizes[0]) || 'Custom wall sizing',
            frameFinish: item.frameFinish,
            printFinish: (item.printFinishes && item.printFinishes[0]) || 'Matte',
            quantity: 1
          });
          saveBtn.textContent = 'Added to Enquiry';
          window.setTimeout(() => {
            saveBtn.textContent = 'Add to Enquiry';
          }, 1600);
        });

        actions.append(detailBtn, saveBtn);
        body.append(meta, title, desc, specs, actions);
        card.append(mediaLink, body);
        grid.appendChild(card);
      });
    };

    filterGroups.forEach((group) => {
      const key = group.getAttribute('data-filter-group');
      group.querySelectorAll('[data-filter-value]').forEach((btn) => {
        btn.addEventListener(
          'click',
          () => {
            const val = btn.getAttribute('data-filter-value') || '';
            state[key] = state[key] === val && val !== '' ? '' : val;
            writeUrl();
            render();
          },
          { signal }
        );
      });
    });

    sortSelect?.addEventListener(
      'change',
      () => {
        state.sort = sortSelect.value || 'featured';
        writeUrl();
        render();
      },
      { signal }
    );

    resetBtn?.addEventListener(
      'click',
      () => {
        state.collection = '';
        state.finish = '';
        state.orientation = '';
        state.space = '';
        state.sort = 'featured';
        writeUrl();
        render();
      },
      { signal }
    );

    drawerToggle?.addEventListener(
      'click',
      () => {
        if (!filterPanel) return;
        const expanded = drawerToggle.getAttribute('aria-expanded') === 'true';
        drawerToggle.setAttribute('aria-expanded', String(!expanded));
        filterPanel.hidden = expanded;
      },
      { signal }
    );

    window.addEventListener(
      'popstate',
      () => {
        readUrl();
        render();
      },
      { signal }
    );

    readUrl();
    render();
  }

  /* -------------------------------------------------------------------------
   * Product Details Configurator
   * ---------------------------------------------------------------------- */
  async function initProductDetails(signal) {
    const host = document.querySelector('[data-tnell-product-detail]');
    if (!host) return;

    let data;
    try {
      data = await loadData();
    } catch {
      return;
    }
    if (signal.aborted) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('item');
    const items = data.collections || [];
    const item = items.find((i) => i.id === slug) || items[0];
    if (!item) return;

    document.title = `${item.title} — TNell Wall Frames`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', item.description);

    const titleEl = host.querySelector('[data-product-title]');
    const catEl = host.querySelector('[data-product-category]');
    const descEl = host.querySelector('[data-product-desc]');
    const matEl = host.querySelector('[data-product-material]');
    const orientEl = host.querySelector('[data-product-orientation]');
    const spacesEl = host.querySelector('[data-product-spaces]');
    const priceEl = host.querySelector('[data-product-price]');
    const mainImg = host.querySelector('[data-product-main-img]');
    const thumbsWrap = host.querySelector('[data-product-thumbs]');
    const sizesWrap = host.querySelector('[data-product-sizes]');
    const finishesWrap = host.querySelector('[data-product-finishes]');
    const printsWrap = host.querySelector('[data-product-prints]');
    const qtyInput = host.querySelector('[data-product-qty]');
    const areaInput = host.querySelector('[data-product-area]');
    const waBtn = host.querySelector('[data-product-whatsapp]');
    const addBtn = host.querySelector('[data-product-add-enquiry]');
    const statusEl = host.querySelector('[data-product-status]');
    const zoomBtn = host.querySelector('[data-product-zoom]');
    const relatedGrid = host.querySelector('[data-product-related]');

    if (titleEl) titleEl.textContent = item.title;
    if (catEl) catEl.textContent = `${item.collectionLabel} / ${item.category}`;
    if (descEl) descEl.textContent = item.description;
    if (matEl) matEl.textContent = item.material;
    if (orientEl) orientEl.textContent = item.orientation;
    if (spacesEl) spacesEl.textContent = (item.spaces || []).join(', ');
    if (priceEl) priceEl.textContent = `${item.priceLabel} (Quoted in GHS / GH₵ after sizing confirmation)`;

    const selection = {
      size: (item.sizes && item.sizes[0]) || 'Custom wall sizing',
      frameFinish: item.frameFinish || 'Black',
      printFinish: (item.printFinishes && item.printFinishes[0]) || 'Matte',
      quantity: 1,
      area: ''
    };

    const syncWhatsapp = () => {
      if (!waBtn) return;
      const areaText = selection.area ? selection.area : '[your area in Accra / Ghana]';
      const msg = `Hi TNell Wall Frames, I'm interested in "${item.title}". Preferred configuration: ${selection.size}, ${selection.frameFinish} wooden frame, ${selection.printFinish} print finish (Qty: ${selection.quantity}). I am located in ${areaText}. I can share a photo of my wall and artwork here.`;
      waBtn.href = buildWhatsAppUrl(msg);
    };

    if (mainImg) {
      mainImg.src = item.image;
      mainImg.alt = item.alt;
    }

    if (thumbsWrap) {
      thumbsWrap.replaceChildren();
      (item.gallery || [item.image]).forEach((src, idx) => {
        const btn = createEl('button', 'tnell-option-btn', `View ${idx + 1}`);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(idx === 0));
        btn.addEventListener(
          'click',
          () => {
            if (mainImg) mainImg.src = src;
            thumbsWrap.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
            btn.setAttribute('aria-pressed', 'true');
          },
          { signal }
        );
        thumbsWrap.appendChild(btn);
      });
    }

    const renderChoiceRow = (wrap, values, key) => {
      if (!wrap) return;
      wrap.replaceChildren();
      values.forEach((val) => {
        const btn = createEl('button', 'tnell-option-btn', val);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(selection[key] === val));
        btn.addEventListener(
          'click',
          () => {
            selection[key] = val;
            wrap.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
            btn.setAttribute('aria-pressed', 'true');
            syncWhatsapp();
          },
          { signal }
        );
        wrap.appendChild(btn);
      });
    };

    renderChoiceRow(sizesWrap, item.sizes || ['Custom sizing'], 'size');
    renderChoiceRow(finishesWrap, item.availableFinishes || [item.frameFinish], 'frameFinish');
    renderChoiceRow(printsWrap, item.printFinishes || ['Matte', 'Glossy'], 'printFinish');

    qtyInput?.addEventListener(
      'input',
      () => {
        selection.quantity = Math.min(20, Math.max(1, parseInt(qtyInput.value, 10) || 1));
        syncWhatsapp();
      },
      { signal }
    );

    areaInput?.addEventListener(
      'input',
      () => {
        selection.area = areaInput.value.trim();
        syncWhatsapp();
      },
      { signal }
    );

    addBtn?.addEventListener(
      'click',
      () => {
        addToEnquiryList({
          id: item.id,
          title: item.title,
          size: selection.size,
          frameFinish: selection.frameFinish,
          printFinish: selection.printFinish,
          quantity: selection.quantity
        });
        if (statusEl) {
          statusEl.textContent = `Added "${item.title}" (${selection.frameFinish}, ${selection.size}) to your enquiry list.`;
          statusEl.hidden = false;
        }
      },
      { signal }
    );

    zoomBtn?.addEventListener(
      'click',
      () => {
        if (!mainImg) return;
        const zoomed = mainImg.style.transform === 'scale(1.35)';
        mainImg.style.transform = zoomed ? '' : 'scale(1.35)';
        mainImg.style.transition = 'transform 0.35s ease';
        zoomBtn.setAttribute('aria-pressed', String(!zoomed));
        zoomBtn.textContent = zoomed ? 'Zoom image' : 'Reset zoom';
      },
      { signal }
    );

    if (relatedGrid) {
      relatedGrid.replaceChildren();
      items
        .filter((other) => other.id !== item.id)
        .slice(0, 3)
        .forEach((rel) => {
          const card = createEl('article', 'tnell-product-card');
          const img = document.createElement('img');
          img.className = 'tnell-product-card__img';
          img.src = rel.image;
          img.width = 1152;
          img.height = 864;
          img.alt = rel.alt;
          img.loading = 'lazy';
          const media = createEl('a', 'tnell-product-card__media');
          media.href = `product-details.html?item=${encodeURIComponent(rel.id)}`;
          media.appendChild(img);

          const body = createEl('div', 'tnell-product-card__body');
          const h3 = createEl('h3', 'tnell-product-card__title');
          const a = createEl('a', '', rel.title);
          a.href = `product-details.html?item=${encodeURIComponent(rel.id)}`;
          h3.appendChild(a);
          const btn = createEl('a', 'tnell-btn-outline', 'Explore design');
          btn.href = `product-details.html?item=${encodeURIComponent(rel.id)}`;
          body.append(createEl('div', 'tnell-product-card__meta', rel.collectionLabel), h3, btn);
          card.append(media, body);
          relatedGrid.appendChild(card);
        });
    }

    syncWhatsapp();
  }

  /* -------------------------------------------------------------------------
   * Enquiry List Page
   * ---------------------------------------------------------------------- */
  async function initEnquiryList(signal) {
    const host = document.querySelector('[data-tnell-enquiry-page]');
    if (!host) return;

    let data;
    try {
      data = await loadData();
    } catch {
      return;
    }
    if (signal.aborted) return;

    const validIds = new Set((data.collections || []).map((c) => c.id));
    const listWrap = host.querySelector('[data-enquiry-items]');
    const emptyBox = host.querySelector('[data-enquiry-empty]');
    const summaryBox = host.querySelector('[data-enquiry-summary]');
    const areaInput = host.querySelector('[data-enquiry-area]');
    const notesInput = host.querySelector('[data-enquiry-notes]');
    const waBtn = host.querySelector('[data-enquiry-whatsapp]');
    const clearBtn = host.querySelector('[data-enquiry-clear]');

    // Clean any discontinued/invalid IDs safely
    const current = readEnquiryList().filter((item) => validIds.has(item.id));
    writeEnquiryList(current);

    const buildConsolidatedMessage = (items) => {
      const area = areaInput?.value.trim() || '[not specified]';
      const notes = notesInput?.value.trim();
      const lines = [
        'Hello TNell Wall Frames. I would like a quotation for the following frame selections:',
        ''
      ];
      items.forEach((item, idx) => {
        lines.push(`${idx + 1}. ${item.title} — Qty: ${item.quantity} | Finish: ${item.frameFinish} | Print: ${item.printFinish} | Size: ${item.size}`);
      });
      lines.push('');
      lines.push(`Location / Area: ${area}`);
      if (notes) lines.push(`Notes: ${notes}`);
      lines.push('Please let me know pricing in GHS and next steps.');
      return lines.join('\n');
    };

    const render = () => {
      const items = readEnquiryList();
      listWrap.replaceChildren();

      if (!items.length) {
        if (emptyBox) emptyBox.hidden = false;
        if (summaryBox) summaryBox.hidden = true;
        return;
      }
      if (emptyBox) emptyBox.hidden = true;
      if (summaryBox) summaryBox.hidden = false;

      items.forEach((item, idx) => {
        const row = createEl('article', 'tnell-product-card');
        const body = createEl('div', 'tnell-product-card__body');
        const title = createEl('h2', 'tnell-product-card__title', item.title);
        const specs = createEl(
          'p',
          'tnell-product-card__desc',
          `Finish: ${item.frameFinish} · Print: ${item.printFinish} · Size: ${item.size}`
        );

        const controls = createEl('div', 'tnell-product-card__actions');
        const minus = createEl('button', 'tnell-option-btn', '−');
        minus.type = 'button';
        minus.setAttribute('aria-label', `Decrease quantity of ${item.title}`);
        const qtySpan = createEl('span', 'tnell-option-btn', `Qty: ${item.quantity}`);
        const plus = createEl('button', 'tnell-option-btn', '+');
        plus.type = 'button';
        plus.setAttribute('aria-label', `Increase quantity of ${item.title}`);
        const remove = createEl('button', 'tnell-btn-outline', 'Remove');
        remove.type = 'button';

        minus.addEventListener('click', () => {
          items[idx].quantity = Math.max(1, (Number(items[idx].quantity) || 1) - 1);
          writeEnquiryList(items);
          render();
        });
        plus.addEventListener('click', () => {
          items[idx].quantity = Math.min(20, (Number(items[idx].quantity) || 1) + 1);
          writeEnquiryList(items);
          render();
        });
        remove.addEventListener('click', () => {
          items.splice(idx, 1);
          writeEnquiryList(items);
          render();
        });

        controls.append(minus, qtySpan, plus, remove);
        body.append(title, specs, controls);
        row.appendChild(body);
        listWrap.appendChild(row);
      });

      if (waBtn) {
        waBtn.href = buildWhatsAppUrl(buildConsolidatedMessage(items));
      }
    };

    areaInput?.addEventListener('input', () => {
      const items = readEnquiryList();
      if (waBtn && items.length) waBtn.href = buildWhatsAppUrl(buildConsolidatedMessage(items));
    }, { signal });

    notesInput?.addEventListener('input', () => {
      const items = readEnquiryList();
      if (waBtn && items.length) waBtn.href = buildWhatsAppUrl(buildConsolidatedMessage(items));
    }, { signal });

    clearBtn?.addEventListener(
      'click',
      () => {
        writeEnquiryList([]);
        render();
      },
      { signal }
    );

    render();
  }

  /* -------------------------------------------------------------------------
   * Consultation & Enquiry Forms (Ghana Phone Validation + WhatsApp Handoff)
   * ---------------------------------------------------------------------- */
  function initConsultationForms(signal) {
    document.querySelectorAll('[data-tnell-consultation-form]').forEach((form) => {
      const statusBox = form.querySelector('[data-consultation-status]');
      const handoffWrap = form.querySelector('[data-whatsapp-handoff]');
      const waLink = form.querySelector('[data-whatsapp-launch]');
      const previewEl = form.querySelector('[data-whatsapp-preview]');

      const clearFieldError = (field) => {
        if (!field) return;
        field.removeAttribute('aria-invalid');
        const errId = field.getAttribute('data-error-target');
        const errEl = errId ? form.querySelector(`#${errId}`) : null;
        if (errEl) errEl.textContent = '';
      };

      const setFieldError = (field, msg) => {
        if (!field) return;
        field.setAttribute('aria-invalid', 'true');
        const errId = field.getAttribute('data-error-target');
        const errEl = errId ? form.querySelector(`#${errId}`) : null;
        if (errEl) errEl.textContent = msg;
      };

      form.addEventListener(
        'input',
        (e) => {
          if (e.target instanceof HTMLElement) clearFieldError(e.target);
        },
        { signal }
      );

      form.addEventListener(
        'submit',
        (e) => {
          e.preventDefault();
          const nameField = form.elements.namedItem('fullName');
          const phoneField = form.elements.namedItem('phone');
          const emailField = form.elements.namedItem('email');
          const locationField = form.elements.namedItem('location');
          const serviceField = form.elements.namedItem('service');
          const spaceField = form.elements.namedItem('space');
          const dimensionsField = form.elements.namedItem('dimensions');
          const notesField = form.elements.namedItem('projectNotes');

          [nameField, phoneField, emailField, locationField, notesField].forEach(clearFieldError);

          let firstInvalid = null;
          const nameVal = (nameField?.value || '').trim();
          if (nameVal.length < 2) {
            setFieldError(nameField, 'Please enter your full name.');
            firstInvalid = firstInvalid || nameField;
          }

          const phoneCheck = normalizeGhanaPhone(phoneField?.value || '');
          if (!phoneCheck.valid) {
            setFieldError(phoneField, 'Enter a valid Ghana phone number (e.g. 055 209 3382 or +233 55 209 3382).');
            firstInvalid = firstInvalid || phoneField;
          } else if (phoneField) {
            phoneField.value = phoneCheck.normalized;
          }

          const emailVal = (emailField?.value || '').trim();
          if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
            setFieldError(emailField, 'Enter a valid email address or leave it blank.');
            firstInvalid = firstInvalid || emailField;
          }

          const locVal = (locationField?.value || '').trim();
          if (locVal.length < 2) {
            setFieldError(locationField, 'Please share your neighbourhood or city (e.g. Sakumono, East Legon, Cantonments).');
            firstInvalid = firstInvalid || locationField;
          }

          const notesVal = (notesField?.value || '').trim();
          if (notesVal.length < 6) {
            setFieldError(notesField, 'Please briefly describe your wall, photos, or framing goal.');
            firstInvalid = firstInvalid || notesField;
          }

          if (firstInvalid) {
            if (statusBox) {
              statusBox.className = 'tnell-status-banner tnell-status-banner--error';
              statusBox.textContent = 'Please check the highlighted fields below. Your entered details have been kept.';
              statusElVisible(statusBox, true);
            }
            firstInvalid.focus();
            return;
          }

          const serviceVal = serviceField?.value || 'Free Wall-Gallery Consultation';
          const spaceVal = spaceField?.value || 'Residential space';
          const dimsVal = (dimensionsField?.value || '').trim();

          const lines = [
            `Hello TNell Wall Frames. I would like to schedule a ${serviceVal}.`,
            `Name: ${nameVal}`,
            `Phone: ${phoneCheck.normalized}`,
            emailVal ? `Email: ${emailVal}` : null,
            `Location: ${locVal}`,
            `Space Type: ${spaceVal}`,
            dimsVal ? `Approximate Wall Size: ${dimsVal}` : null,
            `Project Notes: ${notesVal}`,
            'Please let me know how we can proceed.'
          ].filter(Boolean);

          const fullMsg = lines.join('\n');
          const url = buildWhatsAppUrl(fullMsg);

          if (waLink) waLink.href = url;
          if (previewEl) previewEl.textContent = fullMsg;
          if (handoffWrap) handoffWrap.hidden = false;

          if (statusBox) {
            statusBox.className = 'tnell-status-banner tnell-status-banner--success';
            statusBox.textContent = 'Your WhatsApp consultation message has been prepared. Review and send it in WhatsApp to reach TNell directly.';
            statusElVisible(statusBox, true);
          }

          window.open(url, '_blank', 'noopener');
        },
        { signal }
      );
    });
  }

  function statusElVisible(el, visible) {
    if (el) el.hidden = !visible;
  }

  /* -------------------------------------------------------------------------
   * Stability & Accessibility Guards
   * ---------------------------------------------------------------------- */
  function initStabilityGuards() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll('[data-current-year]').forEach((el) => {
      el.textContent = year;
    });

    // Guarantee loader never locks page past safety window
    window.setTimeout(() => {
      const loader = document.querySelector('[data-page-loader]');
      if (loader) {
        document.documentElement.removeAttribute('data-page-loading');
        const view = document.querySelector('[data-page-view]');
        if (view) view.inert = false;
      }
    }, 3500);
  }

  function mountAll() {
    if (pageAbort) pageAbort.abort();
    pageAbort = new AbortController();
    const { signal } = pageAbort;

    updateEnquiryBadges();
    initStabilityGuards();
    initBeforeAfter(signal);
    initGlobalSearch(signal);
    initCollections(signal);
    initProductDetails(signal);
    initEnquiryList(signal);
    initConsultationForms(signal);
  }

  document.addEventListener('page-transition:leave', () => {
    if (pageAbort) {
      pageAbort.abort();
      pageAbort = null;
    }
  });

  document.addEventListener('page-transition:enter', () => {
    mountAll();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll, { once: true });
  } else {
    mountAll();
  }
})();
