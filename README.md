# Quickmatch — Premium Fintech Website

A premium, fully responsive financial-technology website for **Quickmatch** (Proprietor: Santosh Mahra).
Built with hand-crafted HTML, CSS and vanilla JavaScript — no build step required.

## Run / Preview

Open `index.html` directly in a browser, or run the bundled local server:

```powershell
node server.js
```

Then visit **http://localhost:4321**

## Structure

```
Quickmatch/
├─ index.html            # All sections (nav, hero, stats, about, services,
│                        # payments, dashboard, why, tech, insights, contact, footer)
├─ css/styles.css        # Full design system + responsive layout
├─ js/
│  ├─ charts.js          # Custom animated SVG charts (no dependencies)
│  └─ main.js            # Nav, scroll reveal, counters, form validation, modals
├─ assets/
│  ├─ logo/              # Your original logo + processed variants + favicons
│  └─ images/            # Section photography
├─ server.js             # Minimal static preview server
└─ .claude/launch.json   # Preview config
```

## Brand palette

| Role | Hex |
|------|-----|
| Charcoal | `#20262D` |
| Deep Black | `#15191F` |
| Champagne Gold | `#C9A45C` |
| Light Background | `#F6F7F9` |
| Soft Grey | `#E9ECEF` |

## Logo assets

Your **original logo is preserved unchanged** (`assets/logo/quickmatch-logo.webp`). Processed variants
(background removed, dark-mode, standalone symbol, favicons) were generated from it for use on different
backgrounds — the symbol, proportions and typography are untouched.

## Editable placeholder content (⚠ review before going live)

The following are **illustrative placeholders** — replace with verified data:

- **Stats section** metrics (`12+`, `99%`, etc.) — marked "editable placeholder".
- **Dashboard / Solutions** figures, charts and transaction table — all labelled *illustrative demo data*.
- **Insights** article cards — sample editorial content.
- **Social links** in the footer — currently `#`; add your real profile URLs.
- **Contact form** — front-end only. Connect it to an email service, Formspree, or your CRM to receive
  submissions (see `js/main.js` → `contactForm` submit handler).
- **Privacy Policy / Terms** (footer modals) — sample text in `js/main.js`; have reviewed legally.

## Image credits

Section photography is from [Unsplash](https://unsplash.com) (free to use). Swap any `assets/images/*.jpg`
with your own photography when available.
