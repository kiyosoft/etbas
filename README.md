# ETBAS website

React + Vite. Each language is pre-rendered to HTML, so the page shows before any script runs.

- `npm install`, then `npm run dev` to work on it
- `npm run build` for a site at the root of its own domain (output in `dist`)
- `npm run build:test` for the GitHub Pages test site (hidden from search engines)
- `npm run deploy:test` builds and publishes the test site

Wording: `src/data/translations.json` (English text, then Amharic and Somali) and `src/data/content.jsx`.
Photos: `src/images`. Smaller copies are made at build time.
