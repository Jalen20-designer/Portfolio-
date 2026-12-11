import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "./useScrollFrame.js";

const STORAGE_KEY = "portfolio-theme";
const THEME_COLORS = {
  dark: "#221d1c",
  light: "#f3efe9",
};

function readInitialTheme() {
  if (typeof window === "undefined") return "dark";
  const attr = document.documentElement.dataset.theme;
  if (attr === "light" || attr === "dark") return attr;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage unavailable
  }
  return "dark";
}

function applyThemeToDom(nextTheme) {
  const root = document.documentElement;
  root.dataset.theme = nextTheme;
  root.style.colorScheme = nextTheme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", THEME_COLORS[nextTheme] || THEME_COLORS.dark);
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // Storage unavailable
  }
}

export default function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const direction = nextTheme === "light" ? "dawn" : "dusk";
    const root = document.documentElement;

    if (prefersReducedMotion()) {
      applyThemeToDom(nextTheme);
      setTheme(nextTheme);
      return;
    }

    if (typeof document.startViewTransition === "function") {
      const transition = document.startViewTransition(() => {
        root.dataset.themeTransition = direction;
        flushSync(() => {
          applyThemeToDom(nextTheme);
          setTheme(nextTheme);
        });
      });

      transition.finished.finally(() => {
        if (root.dataset.themeTransition === direction) {
          delete root.dataset.themeTransition;
        }
      });
      return;
    }

    // Graceful CSS horizon-sweep fallback for browsers without View Transitions API.
    root.dataset.themeFallback = direction;
    applyThemeToDom(nextTheme);
    setTheme(nextTheme);
    window.setTimeout(() => {
      if (root.dataset.themeFallback === direction) {
        delete root.dataset.themeFallback;
      }
    }, 640);
  }, [theme]);

  return { theme, isLight: theme === "light", toggleTheme };
}
