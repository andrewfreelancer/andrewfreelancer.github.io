# Repository Agent Instructions

## Project overview

This is a static GitHub Pages portfolio for Andrew Nelson. It uses plain HTML, CSS, and JavaScript with no package manager or build step.

- English page: `index.html`
- Romanian page: `ro/index.html`
- Shared styles: `assets/style.css`
- Shared behavior: `assets/main.js`
- Shared images, fonts, and favicon: `assets/`
- Search discovery: `robots.txt` and `sitemap.xml`

## General workflow

- Make small, accessible changes that preserve the existing visual design and copy tone.
- Prefer semantic HTML and vanilla JavaScript. Do not introduce a framework or dependency unless the request clearly requires it.
- Keep changes compatible with static hosting. Use root-relative asset paths such as `/assets/...`.
- Preserve the two-language structure. When changing visible content or navigation, update both `index.html` and `ro/index.html`.
- Keep SEO metadata in both pages aligned: title, description, canonical URL, Open Graph fields, and `hreflang` links.
- Do not invent or change business information, portfolio projects, email addresses, or links without source information.
- Reuse existing CSS variables and component patterns; do not duplicate an existing style for a one-off change.
- Preserve responsive behavior across desktop, tablet, and mobile widths.
- Avoid unnecessary JavaScript. Use it only for progressive enhancements and keep core content usable without it.

## HTML and content

- Use one descriptive `h1` per page and preserve section heading hierarchy.
- Include descriptive `alt` text for meaningful images. Keep decorative images marked as `alt=""`.
- Use a `lang` attribute matching the page language: `en` or `ro`.
- Preserve skip links, landmarks, visible focus states, labels, and keyboard-operable controls.
- Keep the Romanian copy natural and consistent with the existing Romanian page rather than using a direct word-for-word style.
- Preserve the privacy dialog behavior and do not add analytics or advertising cookies.

## CSS

- Work in `assets/style.css` and extend the existing custom properties before adding new colors.
- Respect light/dark themes, including `prefers-color-scheme`, the `data-theme` override, and `prefers-reduced-motion`.
- Keep the typography and Pixelify Sans/monospace visual character consistent.
- Test the existing responsive breakpoints at 1050px and 600px, plus nearby widths.
- Keep layout changes stable; avoid fixed heights where content should grow.

## JavaScript

- Work in `assets/main.js`.
- Keep null-safe DOM interactions and graceful handling for unavailable browser APIs or blocked storage.
- Preserve theme and privacy preferences stored in `localStorage`.
- Do not run or animate typewriter effects for users who prefer reduced motion.
- Keep the script compatible with older evergreen browsers used by GitHub Pages visitors.

## Validation

There is no automated test suite or build command. Before completing a change:

1. Start a local static server and open both language pages.
2. Check desktop and mobile layouts, theme switching, navigation, links, and local image/font loading.
3. Confirm no console errors and no broken asset requests.
4. Verify `index.html` and `ro/index.html` remain structurally parallel.
5. Inspect the final diff for accidental unrelated changes.

Useful commands:

```sh
python3 -m http.server 8000
curl -I http://localhost:8000/
curl -I http://localhost:8000/ro/
```
