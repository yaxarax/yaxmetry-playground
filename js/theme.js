/* Yaxmetry — theme manager (dark / light mode)

Toggles `data-theme="light"|"dark"` on the <html> element.
Prefers the saved localStorage choice, falls back to the system
prefers-color-scheme media query, and persists changes.
No analytics or metrics code is included.
*/

import { t, announce } from "./i18n.js";

const THEME_KEY = 'yaxmetry-theme';
const THEME_ATTR = 'data-theme';

export function getTheme() {
  const html = document.documentElement;
  return html.getAttribute(THEME_ATTR) || 'light';
}

export function setTheme(theme) {
  if (theme !== 'light' && theme !== 'dark') return;
  const html = document.documentElement;
  html.setAttribute(THEME_ATTR, theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    // localStorage may be disabled; ignore
  }
}

export function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch (e) {
    saved = null;
  }

  let theme = 'light';
  if (saved === 'light' || saved === 'dark') {
    theme = saved;
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    theme = 'dark';
  }

  setTheme(theme);

  // Wire up theme switcher buttons if present
  document.querySelectorAll('[data-theme-switch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = getTheme() === 'light' ? 'dark' : 'light';
      setTheme(next);
      updateActiveStyling();
      announce(t(next === 'dark' ? 'theme.dark' : 'theme.light'));
    });
  });

  updateActiveStyling();

  // Listen for system theme changes (only if no manual override saved)
  if (!saved) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
      setTheme(event.matches ? 'dark' : 'light');
      updateActiveStyling();
    });
  }
}

function updateActiveStyling() {
  const theme = getTheme();
  document.querySelectorAll('[data-theme-switch]').forEach((btn) => {
    btn.classList.toggle('toolbar-btn--active', theme === 'dark');
    btn.setAttribute('aria-pressed', theme === 'dark');
    btn.title = theme === 'dark' ? t('theme.light') : t('theme.dark');
  });
}
