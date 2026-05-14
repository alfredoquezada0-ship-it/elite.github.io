/* ============================================================
   MODULE — Theme toggle (dark ↔ light)
   Persists preference to localStorage; respects system preference
   on first visit with no stored preference.
   ============================================================ */

const STORAGE_KEY = 'hamilsohn-theme';
const DARK  = 'dark';
const LIGHT = 'light';

export function initTheme() {
  applyTheme(getSavedTheme());

  const btn = document.getElementById('js-theme-toggle');
  if (btn) {
    btn.addEventListener('click', toggleTheme);
    btn.setAttribute('aria-label', getLabel());
  }
}

function toggleTheme() {
  const next = getActive() === DARK ? LIGHT : DARK;
  applyTheme(next);
  localStorage.setItem(STORAGE_KEY, next);

  const btn = document.getElementById('js-theme-toggle');
  if (btn) btn.setAttribute('aria-label', getLabel());
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

function getActive() {
  return document.documentElement.getAttribute('data-theme') || DARK;
}

function getLabel() {
  return getActive() === DARK
    ? 'Cambiar a modo claro'
    : 'Cambiar a modo oscuro';
}

function getSavedTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return saved;
  // Respect OS preference on first visit
  return window.matchMedia('(prefers-color-scheme: light)').matches ? LIGHT : DARK;
}
