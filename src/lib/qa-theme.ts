"use client";

import { useCallback, useLayoutEffect, useState } from "react";

/**
 * Light / dark theme for the Q&A dashboard only. The choice is stored per browser; with no
 * saved choice it follows the OS setting. The theme is a class on <html> (`qa-dark`) so it
 * also reaches dialogs portalled to <body>; the colour overrides live in globals.css
 * ("Q&A dashboard dark theme").
 */
import { QA_THEME_KEY, type QaTheme } from "@/lib/qa-theme-script";

function preferred(): QaTheme {
  try {
    const t = localStorage.getItem(QA_THEME_KEY);
    if (t === "dark" || t === "light") return t;
  } catch {}
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function useQaTheme() {
  const [theme, setTheme] = useState<QaTheme>("light");

  // apply on mount (covers client-side navigation, where the inline script doesn't run)
  // and remove on unmount so the rest of the site stays light
  useLayoutEffect(() => {
    const t = preferred();
    setTheme(t);
    document.documentElement.classList.toggle("qa-dark", t === "dark");
    return () => document.documentElement.classList.remove("qa-dark");
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next: QaTheme = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("qa-dark", next === "dark");
      try {
        localStorage.setItem(QA_THEME_KEY, next);
      } catch {}
      return next;
    });
  }, []);

  return { theme, toggle };
}
