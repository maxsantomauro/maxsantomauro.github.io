# Portfolio Website

A personal portfolio site built from scratch with **HTML, CSS and JavaScript**: no frameworks, no libraries, no build tools. It's hosted free on **GitHub Pages** and served over **HTTPS**.

- **Live site:** https://maxsantomauro.github.io
- **Source code:** https://github.com/maxsantomauro/maxsantomauro.github.io

![Screenshot of the portfolio website](screenshot.png)

## What it shows

| Skill | Where it is in the site |
|---|---|
| Semantic HTML | `<header>`, `<nav>`, `<main>`, one labelled `<section>` for each resume area, ordered lists for timelines |
| Responsive CSS | Mobile-first layout: Flexbox for the two-column page, CSS Grid for the cards, a sticky sidebar on desktop and sticky section titles on phones |
| CSS custom properties | Light and dark themes switch with one attribute on `<html>` |
| JavaScript | Light/dark toggle saved in `localStorage`, active menu link with `IntersectionObserver`, project filter buttons (event delegation), a "Show more" list, a mouse-following spotlight, and YouTube videos that load only when clicked |
| Security | HTTPS with Enforce HTTPS, a Content Security Policy with no inline scripts or styles, `rel="noopener noreferrer"` on external links, YouTube's privacy-enhanced player, no third-party fonts or trackers |
| Accessibility | Skip link, visible focus outlines, `aria-pressed` and `aria-expanded` on toggles, reduced-motion support |
| Git and GitHub | One commit per build step, a feature branch for the JavaScript merged with a pull request, deployed with GitHub Pages |

## Files

| File | What it does |
|---|---|
| `index.html` | All page content |
| `css/style.css` | Layout, colors, light and dark themes |
| `js/theme.js` | Picks the theme before the page is drawn |
| `js/main.js` | Every interactive feature |
| `404.html` | Page shown for an address that doesn't exist |

## Run it locally

1. Clone https://github.com/maxsantomauro/maxsantomauro.github.io
2. In Visual Studio 2022: **File → Open → Web Site…** → pick the folder → right-click `index.html` → **View in Browser**.

## Course

Built as the project for CS 2910 (Secure Mobile Cloud Computing), UCCS, Fall 2026.
