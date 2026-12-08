# Mridda (mridda.com)

Static site: plain HTML, CSS and a little JS. No build step. Hosted on Netlify (publish directory: the repository root).

## Preview

    python3 -m http.server 8000

## Files

- `index.html`, `marketing.html`, `websites.html`, `signage.html`, `market.html`, `404.html`
- `assets/config.js`: WhatsApp number and email
- `assets/styles.css`, `assets/main.js`
- The header, footer and contact block are repeated in each page. Change them everywhere.

Market is parked: `market.html` is kept but not linked, and marked noindex.

## Rules

- Palette: indigo #194281, madder #B23A2E, turmeric #D9A21B, neem #2C7A66, kora #F0F1F3.
- Logo: `assets/logo.png` (no tagline). Russo One headings, Montserrat body (loaded from Google Fonts).
- Plain and restrained: no all-caps labels, card grids or decorative numbering.
- No analytics or tracking pixels. No invented results or client names.

## Subdomain

`signage.mridda.com` serves `signage.html` (rule in `netlify.toml`, link handling in `assets/main.js`).
