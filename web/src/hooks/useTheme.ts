"use client";

import { useState, useEffect, useCallback } from "react";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "tngov_theme_mode";
const SYNC_EVENT = "tngov:theme-change";

function applyRootTheme(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.dataset.theme = mode;
  root.classList.toggle("dark", mode === "dark");
  void root.offsetHeight;
  requestAnimationFrame(() => {
    root.classList.remove("theme-switching");
  });
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>("light");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const initial: ThemeMode = saved === "dark" ? "dark" : "light";
      setThemeState(initial);
      applyRootTheme(initial);
    } catch {
      applyRootTheme("light");
    }

    const handleSync = (event: Event) => {
      const detail = (event as CustomEvent<ThemeMode>).detail;
      if (detail === "light" || detail === "dark") {
        setThemeState(detail);
        applyRootTheme(detail);
      }
    };

    window.addEventListener(SYNC_EVENT, handleSync);
    return () => window.removeEventListener(SYNC_EVENT, handleSync);
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    applyRootTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    window.dispatchEvent(new CustomEvent<ThemeMode>(SYNC_EVENT, { detail: next }));
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      applyRootTheme(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      queueMicrotask(() => {
        window.dispatchEvent(new CustomEvent<ThemeMode>(SYNC_EVENT, { detail: next }));
      });
      return next;
    });
  }, []);

  return {
    theme,
    isDark: theme === "dark",
    setTheme,
    toggleTheme,
  };
}
