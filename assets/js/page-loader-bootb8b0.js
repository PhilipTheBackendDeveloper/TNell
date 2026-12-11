// Keep the page accessible even if the main application cannot start.
(() => {
    const host = document.querySelector('[data-page-loader]');
    if (!host) return;

    const controller = new AbortController();
    const release = () => {
        document.documentElement.removeAttribute('data-page-loading');
        const page = document.querySelector('[data-page-view]');
        if (page) page.inert = false;
        host.dispatchEvent(new Event('page-loader:timeout'));
        host.remove();
        clearTimeout(timer);
        controller.abort();
    };
    const timer = window.setTimeout(release, 8000);

    host.dataset.startedAt = String(performance.now());
    host.hidden = false;
    document.documentElement.setAttribute('data-page-loading', '');
    host.addEventListener('page-loader:dispose', () => {
        clearTimeout(timer);
        controller.abort();
    }, { once: true, signal: controller.signal });
    window.addEventListener('pageshow', (event) => {
        if (event.persisted) release();
    }, { signal: controller.signal });
})();
