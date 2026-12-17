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

/* ---------- 5. "Show more" for older jobs (Step 22) ---------- */
const extraJobs = document.querySelectorAll('#experience .is-extra');
const showMoreButton = document.querySelector('.show-more');

if (showMoreButton && extraJobs.length > 0) {
    // Without JavaScript every job stays visible. With it, older jobs start hidden.
    extraJobs.forEach((job) => { job.hidden = true; });
    showMoreButton.hidden = false;

    showMoreButton.addEventListener('click', () => {
        const isOpen = showMoreButton.getAttribute('aria-expanded') === 'true';
        extraJobs.forEach((job) => { job.hidden = isOpen; });
        showMoreButton.setAttribute('aria-expanded', String(!isOpen));
        showMoreButton.textContent = isOpen ? 'Show more' : 'Show less';
    });
}

/* ---------- 6. Project filter buttons ---------- */
const filterBar = document.querySelector('.filters');
const projectItems = document.querySelectorAll('#projects .card-list > li');

if (filterBar) {
    filterBar.hidden = false;

    // One listener on the bar handles every button inside it ("event delegation").
    filterBar.addEventListener('click', (event) => {
        const button = event.target.closest('.filter-btn');
        if (!button) {
            return;
        }
        const filter = button.dataset.filter;

        filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
            btn.setAttribute('aria-pressed', String(btn === button));
        });

        projectItems.forEach((item) => {
            const tags = (item.dataset.tags || '').split(' ');
            item.hidden = filter !== 'all' && !tags.includes(filter);
        });
    });
}

/* ---------- 7. YouTube videos that load only when clicked ---------- */
// A YouTube video ID is exactly 11 letters, numbers, dashes or underscores.
const VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

function playVideo(box, videoId, title) {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
    iframe.title = title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    box.replaceChildren(iframe);
}

document.querySelectorAll('.video').forEach((box) => {
    const videoId = (box.dataset.videoId || '').trim();
    const title = box.dataset.title || 'Project video';

    if (!VIDEO_ID_PATTERN.test(videoId)) {
        const message = document.createElement('p');
        message.className = 'video-empty';
        message.textContent = 'Video coming soon';
        box.replaceChildren(message);
        return;
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'video-play';
    button.setAttribute('aria-label', `Play video: ${title}`);

    const thumbnail = document.createElement('img');
    thumbnail.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    thumbnail.alt = '';
    thumbnail.loading = 'lazy';

    const icon = document.createElement('span');
    icon.className = 'play-icon';
    icon.setAttribute('aria-hidden', 'true');

    button.append(thumbnail, icon);
    button.addEventListener('click', () => playVideo(box, videoId, title), { once: true });
    box.replaceChildren(button);
});