import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('/Users/apple/.npm/_npx/ffe2131771d88588/node_modules/puppeteer-core');
const axePath = '/Users/apple/.npm/_npx/ffe2131771d88588/node_modules/axe-core/axe.min.js';

const PORT = 4179;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR = '/Users/apple/.gemini/antigravity/brain/3e70921d-f898-49ba-8583-5a9d3d500bdd/scratch/after';
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', 'public'], {
  stdio: 'ignore'
});
await new Promise((r) => setTimeout(r, 1000));

let browser;
const report = {
  passed: [],
  failed: [],
  accessibility: {},
  overflowChecks: {},
  screenshots: []
};

async function runTest(name, fn) {
  try {
    await fn();
    report.passed.push(name);
    console.log(`PASS: ${name}`);
  } catch (err) {
    report.failed.push({ name, error: err.message });
    console.error(`FAIL: ${name} -> ${err.message}`);
  }
}

try {
  browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const pageErrors = [];
  const consoleErrors = [];
  const failedRequests = [];

  page.on('pageerror', (e) => pageErrors.push(`${page.url()}: ${e.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(`${page.url()}: ${msg.text()}`);
    }
  });
  page.on('requestfailed', (req) => {
    const u = req.url();
    if (u.startsWith(BASE_URL)) failedRequests.push(`${u} (${req.failure()?.errorText})`);
  });
  page.on('response', (res) => {
    const u = res.url();
    if (u.startsWith(BASE_URL) && res.status() >= 400) {
      failedRequests.push(`${u} -> HTTP ${res.status()}`);
    }
  });

  // Fulfill external requests (Google Fonts) cleanly offline so console remains clean while catching all local 404s
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const url = req.url();
    if (!url.startsWith(BASE_URL)) {
      req.respond({ status: 200, contentType: 'text/css', body: '' });
    } else {
      req.continue();
    }
  });

  const htmlFiles = fs.readdirSync('.').filter((f) => f.endsWith('.html')).sort();

  await runTest(`All ${htmlFiles.length} HTML pages load without local HTTP errors or JS exceptions`, async () => {
    await page.setViewport({ width: 1440, height: 900 });
    for (const file of htmlFiles) {
      await page.goto(`${BASE_URL}/${file}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await new Promise((r) => setTimeout(r, 150));
      const hasMain = await page.evaluate(() => Boolean(document.querySelector('#main-content')));
      assert(hasMain, `${file} missing #main-content`);
      const visibleH1Count = await page.evaluate(
        () => [...document.querySelectorAll('h1')].filter((el) => !el.closest('[hidden]')).length
      );
      assert(visibleH1Count === 1, `${file} expected 1 visible <h1>, got ${visibleH1Count}`);
    }
    assert(pageErrors.length === 0, `Page errors: ${pageErrors.join('; ')}`);
    assert(consoleErrors.length === 0, `Console errors: ${consoleErrors.join('; ')}`);
    assert(failedRequests.length === 0, `Failed local requests: ${failedRequests.join('; ')}`);
  });

  await runTest('Homepage renders TNell hero, before/after slider, and captures screenshots', async () => {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/index.html`, { waitUntil: 'networkidle0', timeout: 20000 });
    await page.waitForSelector('[data-page-loader]', { hidden: true, timeout: 6000 }).catch(() => {});
    await new Promise((r) => setTimeout(r, 700));
    const title = await page.title();
    assert(title.includes('TNell Wall Frames'), `Unexpected title: ${title}`);

    // Test Before/After slider interaction
    await page.evaluate(() => {
      const r = document.querySelector('[data-before-after-range]');
      r.value = '80';
      r.dispatchEvent(new Event('input', { bubbles: true }));
    });
    const splitVal = await page.evaluate(() => document.querySelector('[data-before-after]').style.getPropertyValue('--split'));
    assert(splitVal === '80%', `Before/after split did not update: ${splitVal}`);

    await page.screenshot({ path: `${SCREENSHOT_DIR}/index-desktop.png`, fullPage: false });
    report.screenshots.push('index-desktop.png');
  });

  await runTest('Global Search modal + dedicated search page + XSS safety', async () => {
    await page.goto(`${BASE_URL}/search.html`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-tnell-search-input]');
    await page.type('[data-tnell-search-input]', 'wedding');
    await new Promise((r) => setTimeout(r, 250));
    const status = await page.$eval('[data-tnell-search-status]', (el) => el.textContent);
    assert(status.includes('result') && !status.startsWith('0'), `Search status unexpected: ${status}`);

    // XSS injection test
    await page.$eval('[data-tnell-search-input]', (el) => { el.value = ''; });
    await page.type('[data-tnell-search-input]', '<img src=x onerror=window.__xss=1>');
    await new Promise((r) => setTimeout(r, 200));
    const xssTriggered = await page.evaluate(() => Boolean(window.__xss));
    assert(!xssTriggered, 'XSS executed in search!');
  });

  await runTest('Collections multi-facet filtering, sorting, and URL persistence', async () => {
    await page.goto(`${BASE_URL}/collections.html`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-collections-grid] .tnell-product-card');
    const initialCount = await page.$$eval('[data-collections-grid] .tnell-product-card', (els) => els.length);
    assert(initialCount >= 8, `Expected >=8 collection cards, got ${initialCount}`);

    await page.click('[data-filter-group="finish"] [data-filter-value="Black"]');
    await new Promise((r) => setTimeout(r, 150));
    assert(page.url().includes('finish=Black'), `URL did not persist finish=Black: ${page.url()}`);

    await page.select('[data-collections-sort]', 'name-asc');
    await new Promise((r) => setTimeout(r, 100));
    assert(page.url().includes('sort=name-asc'), 'URL did not persist sort=name-asc');

    await page.click('[data-collections-reset]');
    await new Promise((r) => setTimeout(r, 100));
    const resetCount = await page.$$eval('[data-collections-grid] .tnell-product-card', (els) => els.length);
    assert(resetCount === initialCount, 'Reset did not restore all collection cards');
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 200));
    await page.screenshot({ path: `${SCREENSHOT_DIR}/collections-desktop.png`, fullPage: false });
    report.screenshots.push('collections-desktop.png');
  });

  await runTest('Product details configurator + Enquiry list + WhatsApp URL construction', async () => {
    await page.goto(`${BASE_URL}/product-details.html?item=family-legacy-15`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-product-whatsapp]');

    // Select Natural wood and Glossy and qty 2
    await page.click('[data-product-finishes] button:nth-child(2)');
    await page.click('[data-product-prints] button:nth-child(2)');
    await page.$eval('[data-product-qty]', (el) => {
      el.value = '2';
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.type('[data-product-area]', 'East Legon');

    const waHref = await page.$eval('[data-product-whatsapp]', (el) => el.href);
    assert(waHref.startsWith('https://wa.me/233552093382?text='), `Bad WhatsApp link: ${waHref}`);
    assert(decodeURIComponent(waHref).includes('East Legon') && decodeURIComponent(waHref).includes('Qty: 2'), 'WhatsApp link missing dynamic fields');

    await page.click('[data-product-add-enquiry]');
    const badgeCount = await page.$eval('[data-tnell-enquiry-count]', (el) => el.textContent);
    assert(badgeCount === '2', `Expected enquiry badge 2, got ${badgeCount}`);

    await page.goto(`${BASE_URL}/enquiry-list.html`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-enquiry-whatsapp]');
    const consolidatedHref = await page.$eval('[data-enquiry-whatsapp]', (el) => el.href);
    assert(decodeURIComponent(consolidatedHref).includes('15-Piece Family Legacy Grid'), 'Consolidated enquiry missing item');
  });

  await runTest('Consultation form validation, Ghana phone normalization, and WhatsApp handoff', async () => {
    await page.goto(`${BASE_URL}/consultation.html`, { waitUntil: 'networkidle0' });
    // Prevent window.open from popping up in test
    await page.evaluate(() => { window.open = () => null; });

    // Submit empty first -> should show validation error and keep focus
    await page.click('[data-tnell-consultation-form] button[type="submit"]');
    const errText = await page.$eval('#consult-err-name', (el) => el.textContent);
    assert(errText.length > 0, 'Expected name validation message');

    await page.type('#consult-fullname', 'Kwame Mensah');
    await page.type('#consult-phone', '0552093382');
    await page.type('#consult-location', 'Sakumono');
    await page.type('#consult-notes', 'Need a 6-piece family gallery wall above our living room sofa.');
    await page.click('[data-tnell-consultation-form] button[type="submit"]');

    const normalizedPhone = await page.$eval('#consult-phone', (el) => el.value);
    assert(normalizedPhone === '+233 55 209 3382', `Phone not normalized: ${normalizedPhone}`);
    const launchHref = await page.$eval('[data-whatsapp-launch]', (el) => el.href);
    assert(decodeURIComponent(launchHref).includes('Kwame Mensah') && decodeURIComponent(launchHref).includes('Sakumono'), 'WhatsApp consultation link missing fields');
    await page.screenshot({ path: `${SCREENSHOT_DIR}/consultation-desktop.png`, fullPage: false });
    report.screenshots.push('consultation-desktop.png');
  });

  await runTest('Theme switcher (Light / Dark) and Mobile menu interaction', async () => {
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/index.html`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-page-loader]', { hidden: true, timeout: 6000 }).catch(() => {});
    await new Promise((r) => setTimeout(r, 500));
    const heroBounds = await page.evaluate(() => {
      const bounds = (selector) => {
        const rect = document.querySelector(selector).getBoundingClientRect();
        return { top: rect.top, bottom: rect.bottom };
      };
      return {
        masthead: bounds('.site-masthead'),
        hero: bounds('.feature-slider'),
        title: bounds('.feature-slider__title'),
        actions: bounds('.tnell-hero-actions'),
        dock: bounds('.tnell-mobile-dock'),
        videoSource: document.querySelector('[data-feature-video]')?.dataset.videoSrc,
        videoFilter: getComputedStyle(document.querySelector('[data-feature-video]')).filter
      };
    });
    assert(heroBounds.title.top >= heroBounds.masthead.bottom, 'Mobile hero title overlaps the masthead');
    assert(heroBounds.actions.bottom <= heroBounds.hero.bottom, 'Mobile hero actions overflow the hero');
    assert(heroBounds.actions.bottom <= heroBounds.dock.top, 'Mobile hero actions are obscured by the action dock');
    assert(heroBounds.videoSource === 'assets/video/hero-background.mp4', 'Homepage hero video source is missing');
    assert(heroBounds.videoFilter.includes('grayscale(1)'), `Hero video is not grayscale: ${heroBounds.videoFilter}`);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/index-mobile.png`, fullPage: false });
    report.screenshots.push('index-mobile.png');

    await page.click('[data-menu-toggle]');
    await new Promise((r) => setTimeout(r, 250));
    const expanded = await page.$eval('[data-menu-toggle]', (el) => el.getAttribute('aria-expanded'));
    assert(expanded === 'true', 'Mobile menu did not open');
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 250));
    const closed = await page.$eval('[data-menu-toggle]', (el) => el.getAttribute('aria-expanded'));
    assert(closed === 'false', 'Escape did not close mobile menu');
  });

  await runTest('Projects filter, exhibition slider fallback, FAQ accordion, and theme toggle work', async () => {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/projects.html`, { waitUntil: 'networkidle0' });
    await page.click('[data-project-filter="Wedding"]');
    await new Promise((r) => setTimeout(r, 150));
    const countTxt = await page.$eval('[data-project-count]', (el) => el.textContent);
    assert(countTxt.includes('1 '), `Expected 1 Wedding project, got: ${countTxt}`);

    await page.goto(`${BASE_URL}/slider-prism.html`, { waitUntil: 'networkidle0' });
    const hasSlider = await page.evaluate(() => Boolean(document.querySelector('[data-fullscreen-slider]')));
    assert(hasSlider, 'slider-prism missing fullscreen slider');

    await page.goto(`${BASE_URL}/faq.html`, { waitUntil: 'networkidle0' });
    const faqCount = await page.$$eval('details.studio-pricing__question', (els) => els.length);
    assert(faqCount >= 8, `Expected >=8 FAQs, got ${faqCount}`);

    await page.select('#header-theme', 'light');
    await new Promise((r) => setTimeout(r, 100));
    const theme = await page.evaluate(() => document.documentElement.dataset.theme);
    assert(theme === 'light', `Theme did not switch to light: ${theme}`);
  });

  await runTest('Zero horizontal overflow across 320, 390, 768, 1024, 1440 viewports', async () => {
    const viewports = [320, 390, 768, 1024, 1440];
    const checkPages = ['index.html', 'collections.html', 'projects.html', 'consultation.html', 'about.html'];
    for (const w of viewports) {
      await page.setViewport({ width: w, height: 860 });
      for (const p of checkPages) {
        await page.goto(`${BASE_URL}/${p}`, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('[data-page-loader]', { hidden: true, timeout: 6000 }).catch(() => {});
        await new Promise((r) => setTimeout(r, 200));
        const dims = await page.evaluate(() => ({
          scrollW: document.documentElement.scrollWidth,
          innerW: window.innerWidth
        }));
        report.overflowChecks[`${p}@${w}`] = dims;
        assert(dims.scrollW <= dims.innerW + 1, `Horizontal overflow on ${p} @ ${w}px: scrollW=${dims.scrollW} > innerW=${dims.innerW}`);
      }
    }
  });

  await runTest('WCAG 2.2 AA axe-core automated accessibility check on key pages (Dark & Light modes)', async () => {
    await page.setViewport({ width: 1440, height: 900 });
    const axeSource = fs.readFileSync(axePath, 'utf8');
    const a11yPages = ['index.html', 'collections.html', 'consultation.html', 'projects.html', 'faq.html'];
    for (const themeMode of ['dark', 'light']) {
      for (const p of a11yPages) {
        await page.goto(`${BASE_URL}/${p}`, { waitUntil: 'networkidle0' });
        await page.waitForSelector('[data-page-loader]', { hidden: true, timeout: 6000 }).catch(() => {});
        await page.select('#header-theme', themeMode);
        await new Promise((r) => setTimeout(r, 450));
        await page.evaluate(axeSource);
        const results = await page.evaluate(async () => {
          return await window.axe.run(document, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }
          });
        });
        const seriousOrCritical = results.violations.filter((v) => ['critical', 'serious'].includes(v.impact));
        report.accessibility[`${p}:${themeMode}`] = {
          totalViolations: results.violations.length,
          seriousOrCritical: seriousOrCritical.map((v) => ({ id: v.id, impact: v.impact, count: v.nodes.length, help: v.help }))
        };
        assert(seriousOrCritical.length === 0, `${p} (${themeMode}) had serious/critical axe violations: ${JSON.stringify(seriousOrCritical)}`);
      }
    }
  });

  console.log('\n--- TEST SUMMARY ---');
  console.log(JSON.stringify(report, null, 2));
  if (report.failed.length > 0) process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  server.kill();
}
