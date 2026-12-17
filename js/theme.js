// theme.js: picks light or dark mode before the page is drawn.
// 1) Use the visitor's saved choice. 2) If none, follow their computer's setting.
(function () {
    let saved = null;
    try {
        saved = localStorage.getItem('theme');
    } catch (error) {
        // Some private-browsing modes block storage. Fall back to the system setting.
    }
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    document.documentElement.dataset.theme = saved || (prefersLight ? 'light' : 'dark');
})();