# Yaxmetry Playground

A standalone, framework-free static website shell for testing UI interactions, multi-page/tab navigation, text/form elements, an editor/scratchpad, and dynamic external script loading — before wiring in analytics/metrics logic later.

Built with **plain HTML5, modern CSS (CSS custom properties), and vanilla ES modules** — no React, no Vue, no Tailwind, no Vite/Webpack, no `npm` build steps, and no analytics tracker code included.

This project is **vibecoded**.

## Features

- **8 pages** reachable via shared top navigation:
  - `index.html` — Home / Overview
  - `page-2.html` — Component Playground (buttons, badges, counter, accordion)
  - `page-3.html` — Content & Typography (headings, lists, blockquotes, long-form text)
  - `views/interactive-tests.html` — Button variants (primary/secondary/ghost/outline/danger/toggle), links (internal/anchor/external), burst test triggers
  - `views/tabs-navigation.html` — Accessible ARIA tabs (keyboard nav), accordion panels, modal/drawer dialog
  - `views/forms-actions.html` — Form with text/email/url/password/number/range/color/date/select/checkbox/textarea/radios, submit/reset with validation feedback, status banners
  - `views/script-loader.html` — Dynamically load, reload (with cache-bust), and unload an external `<script>` by URL, with status/log output
  - `views/editor-scratchpad.html` — Lightweight notes/JSON/Markdown scratchpad with draft save (localStorage), line/character count, format/beautify, presets, copy-to-clipboard, clear
- **Theme toggle** — Dark / Light mode, persisted in `localStorage`, respects `prefers-color-scheme`
- **Language toggle** — English / German (DE/EN), dictionary-driven `data-i18n` attributes, persisted in `localStorage`
- **Accessible tabs** — ARIA `tablist`/`tab`/`tabpanel`, roving tabindex, arrow-key navigation, active states
- **Shared event log** on every page showing placeholder test actions (ready for your own tracker integration)
- **CSS**: `css/vars.css` (design tokens incl. dark-mode overrides), `css/base.css` (reset/typography), `css/layout.css` (header/nav/grid/responsive), `css/components.css` (buttons, forms, tabs, accordion, modal, banners, event log, editor, counter)
- **JS modules** (`type="module"`): `js/main.js` (entry point), `js/nav.js`, `js/tabs.js`, `js/accordion.js`, `js/modal.js`, `js/forms.js`, `js/events.js`, `js/script-loader.js`, `js/i18n.js`, `js/theme.js`, `js/counter.js`, `js/editor.js`

## File Layout

```
yaxmetry-playground/
├── index.html              # Home / Overview
├── page-2.html             # Component Playground
├── page-3.html             # Content & Typography
├── README.md
├── css/
│   ├── vars.css            # Design tokens (colors, spacing, type, shadows, motion)
│   ├── base.css            # Reset, typography, base utilities
│   ├── layout.css          # Header, nav, grid, cards, footer, responsive breakpoints
│   └── components.css      # Buttons, forms, tabs, accordion, modal, banners, event log, editor, loader
├── js/
│   ├── main.js             # Module entry point, wires up all features
│   ├── nav.js              # Active-page highlighting, ARIA announcer
│   ├── tabs.js             # Accessible ARIA tab widget
│   ├── accordion.js        # Collapsible accordion panels
│   ├── modal.js            # Modal/drawer dialog with focus management
│   ├── forms.js            # Form validation, submit/reset feedback, range slider
│   ├── events.js           # Event log, data-yax-trigger wiring, status banners
│   ├── script-loader.js    # Dynamic <script> load / reload / unload by URL
│   ├── i18n.js             # DE/EN dictionary, translations, locale persistence
│   ├── theme.js            # Dark/light mode, system preference, persistence
│   ├── counter.js          # Counter/stepper test element
│   └── editor.js           # Editor/scratchpad with draft save, format, copy, presets
└── views/
    ├── interactive-tests.html
    ├── tabs-navigation.html
    ├── forms-actions.html
    ├── script-loader.html
    └── editor-scratchpad.html
```

## Running Locally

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

## Responsive Design

The layout adapts across viewports (375px mobile, 768px tablet, desktop):

- Header stacks vertically below 641px, returns to row layout above
- Grid collapses to single column below 480px
- Button groups stack vertically below 480px
- Tab lists, forms, editor, and script-loader controls wrap or scale to fit narrow screens
- `overflow-x: hidden` on `html`/`body` prevents horizontal page overflow
- Long URLs and log entries wrap instead of overflowing

## GitHub Pages Deployment

This repository serves plain static files directly from the `main` branch at the site root (`/`). No build pipeline is required.

1. Push the `main` branch to GitHub.
2. In the repository settings → **Pages**, set:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main`
   - **Folder**: `/ (root)`
3. Save. GitHub Pages will build and publish the static site automatically.

> Note: no remote is currently configured in this local clone. Add one with `git remote add origin <your-repo-url>` and `git push -u origin main` when you're ready to publish.

## Scope & Boundaries

- **No analytics tracker or metrics code** is included by design. This is a wiring surface only.
- **No frameworks, bundlers, or build steps** — pure static HTML/CSS/JS ready for GitHub Pages.
- When you're ready, integrate `yaxmetry-tracker` (or a custom backend) by hooking into the sample interactions (buttons, links, form submit/reset, modal open/confirm, tab/accordion changes, editor actions, script loader events) and sending events to your metrics endpoint. The shared `js/events.js` module exposes a `yaxmetryLog(...)` helper used across pages as a placeholder for that instrumentation.

## Git

Committed on `main`. Working tree is clean:

```
css/          design tokens, base, layout, components
index.html    home / overview
page-2.html   component playground
page-3.html   content & typography
js/           vanilla ES module entry point + features
views/        5 view pages
README.md     project documentation
```

## License

This project is licensed under the [MIT License](./LICENSE).
