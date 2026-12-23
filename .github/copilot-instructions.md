# Copilot instructions

## Repository context

This repository is a static, bilingual freelance portfolio hosted on GitHub Pages. It has no framework, package manifest, build pipeline, or test runner.

Primary files:

- `index.html`: English page
- `ro/index.html`: Romanian page
- `assets/style.css`: shared responsive styles and themes
- `assets/main.js`: theme, privacy notice, typewriter, and footer-year behavior
- `assets/`: logos, favicon, and fonts

## Instructions

- Prefer plain HTML, CSS, and JavaScript changes that can be served directly.
- Keep the English and Romanian pages in sync for structure, navigation, SEO metadata, and feature coverage.
- Preserve the portfolio's warm, thoughtful, independent tone and the existing pixel/technical visual style.
- Reuse existing CSS variables and components. Use root-relative paths for repository assets.
- Maintain accessibility: semantic structure, matching page language, headings, alt text, skip navigation, keyboard controls, visible focus, and reduced-motion support.
- Preserve local-storage theme and privacy preferences. Handle storage failures without breaking the page.
- Do not add analytics, advertising, external runtime dependencies, or tracking cookies.
- Do not change personal details, project descriptions, or links unless requested or supported by repository content.
- Keep page metadata, canonical URLs, Open Graph tags, and `hreflang` tags valid for both locales.
- Keep responsive behavior intact at existing breakpoints and check both languages after edits.

## Validation

Use a local static server; there is no build or automated test suite.

```sh
python3 -m http.server 8000
```

Review both `/` and `/ro/`, then check console output, asset requests, responsive layouts, theme switching, privacy controls, links, and the final diff.
