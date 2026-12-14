# Yaxmetry Playground

A standalone, framework-free static website shell for testing UI interactions, multi-page/tab navigation, and sample interactive elements before wiring in analytics/metrics logic later.

Built with **plain HTML5, modern CSS (CSS custom properties), and vanilla ES modules** — no React, no Tailwind, no Vite/Webpack, no build step, and no analytics tracker code included yet.

## What's inside

- **4 pages** reachable via shared top navigation:
  - `index.html` — Home / Overview
  - `views/interactive-tests.html` — Buttons (primary/secondary/ghost/outline/danger/toggle), links (internal/anchor/external), burst test triggers
  - `views/tabs-navigation.html` — Accessible ARIA tabs (keyboard nav), accordion panels, modal/drawer dialog
  - `views/forms-actions.html` — Form with text/email/select/checkbox/textarea, submit/reset with sample feedback, status banners
- **Shared event log** on every page showing placeholder test actions (ready for your own tracker integration)
- **CSS**: `css/vars.css` (design tokens), `css/base.css` (reset/typography), `css/layout.css` (header/nav/grid/responsive), `css/components.css` (buttons, forms, tabs, accordion, modal, banners, event log)
- **JS modules** (`type="module"`): `js/main.js` (entry point), `js/nav.js`, `js/tabs.js`, `js/accordion.js`, `js/modal.js`, `js/forms.js`, `js/events.js`

## Running locally

No build tools or `npm install` required.

**Option 1 — open directly**

```bash
open index.html
```

**Option 2 — serve over HTTP (recommended for ES modules)**

```bash
# Python 3
python3 -m http.server 8765
# then visit http://localhost:8765

# Node (if you have npx)
npx serve .
```

All pages are plain static files; any static file server works.

## GitHub Pages deployment

This repository serves plain static files directly from the `main` branch at the site root (`/`). No build pipeline is required.

1. Push the `main` branch to GitHub.
2. In the repository settings → **Pages**, set:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main`
   - **Folder**: `/ (root)`
3. Save. GitHub Pages will build and publish the static site automatically.

> Note: no remote is currently configured in this local clone. Add one with `git remote add origin <your-repo-url>` and `git push -u origin main` when you're ready to publish.

## Scope & next steps

This is a wiring surface only. No tracker or metrics collection code is included by design. When you're ready, integrate `yaxmetry-tracker` (or a custom backend) by hooking into the sample interactions (buttons, links, form submit/reset, modal open/confirm, tab/accordion changes) and sending events to your metrics endpoint. The shared `js/events.js` module exposes a `yaxmetryLog(...)` helper used across pages as a placeholder for that instrumentation.

## Git

Committed on `main`. Working tree is clean:

```
css/          design tokens, base, layout, components
index.html    home / overview
js/           vanilla ES module entry point + features
views/        interactive-tests, tabs-navigation, forms-actions
```
