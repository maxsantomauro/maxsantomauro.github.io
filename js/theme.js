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

// main.js: every interactive feature on the site.
// Loaded with "defer", so all the HTML exists before this runs.
'use strict';

/* ---------- 1. Footer year (Step 20) ---------- */
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

/* ---------- 2. Light/dark toggle ---------- */
const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');

function showThemeLabel() {
    const isLight = root.dataset.theme === 'light';
    themeButton.textContent = isLight ? 'Dark mode' : 'Light mode';
    themeButton.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
}

if (themeButton) {
    showThemeLabel();
    themeButton.addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        root.dataset.theme = next;
        try {
            localStorage.setItem('theme', next);
        } catch (error) {
            // Storage blocked: the choice still works until the page is closed.
        }
        showThemeLabel();
    });
}

/* ---------- 3. Mouse spotlight ---------- */
const spotlight = document.querySelector('.spotlight');
const hasMouse = window.matchMedia('(pointer: fine)').matches;

if (spotlight && hasMouse) {
    window.addEventListener('pointermove', (event) => {
        spotlight.style.setProperty('--x', `${event.clientX}px`);
        spotlight.style.setProperty('--y', `${event.clientY}px`);
    }, { passive: true });
}

/* ---------- 4. Highlight the nav link of the section on screen ---------- */
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

function setActiveLink(id) {
    navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', isActive);
        if (isActive) {
            link.setAttribute('aria-current', 'true');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

// Watch a thin band across the middle of the screen. Whichever section crosses it is "active".
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
        }
    });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach((section) => sectionObserver.observe(section));

