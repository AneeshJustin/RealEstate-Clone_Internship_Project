const THEME_KEY = "re_theme";

export function getStoredTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") return stored;
  return null;
}

export function getSystemTheme() {
  return window.matchMedia?.("(prefers-color-scheme: light)")?.matches ? "light" : "dark";
}

export function applyTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  // Also keep a class-based toggle for Tailwind `dark:` and other styling.
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
}

export function setStoredTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

export function initTheme() {
  const initial = getStoredTheme() ?? getSystemTheme();
  applyTheme(initial);
  return initial;
}
