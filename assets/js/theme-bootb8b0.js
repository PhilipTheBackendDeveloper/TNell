(() => {
    document.documentElement.setAttribute('data-enhanced-motion', '');
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        root.setAttribute('data-gsap-boot', '');
        window.setTimeout(() => root.removeAttribute('data-gsap-boot'), 8000);
    }

    let theme;

    try {
        theme = localStorage.getItem('portfolio-theme');
    } catch (error) {
        theme = null;
    }

    document.documentElement.dataset.themePreference = ['light', 'dark'].includes(theme) ? theme : 'system';

    if (theme !== 'light' && theme !== 'dark') {
        theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    document.documentElement.dataset.theme = theme;
})();
