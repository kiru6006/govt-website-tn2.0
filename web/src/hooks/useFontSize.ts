"use client";

import { useState, useEffect, useCallback } from "react";

export const DEFAULT_FONT_REM = 1;
export const MIN_FONT_REM = 0.7;
export const MAX_FONT_REM = 1.6;
export const STEP_UP_REM = 0.2;
export const STEP_DOWN_REM = 0.1;

const STORAGE_KEY = "tngov_font_size_rem";
const SYNC_EVENT = "tngov:font-size-change";

function roundTenths(value: number): number {
  return Math.round(value * 10) / 10;
}

function clampFontRem(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_FONT_REM;
  return roundTenths(Math.min(MAX_FONT_REM, Math.max(MIN_FONT_REM, value)));
}

function applyRootFontScale(rem: number) {
  if (typeof document === "undefined") return;
  const formatted = rem.toFixed(1);
  document.documentElement.style.setProperty("--font-scale", formatted);
  document.documentElement.dataset.fontRem = formatted;
}

export function useFontSize() {
  const [fontSizeRem, setFontSizeRem] = useState<number>(DEFAULT_FONT_REM);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        const parsed = clampFontRem(parseFloat(saved));
        setFontSizeRem(parsed);
        applyRootFontScale(parsed);
      } else {
        applyRootFontScale(DEFAULT_FONT_REM);
      }
    } catch {
      applyRootFontScale(DEFAULT_FONT_REM);
    }

    const handleSync = (event: Event) => {
      const detail = (event as CustomEvent<number>).detail;
      if (typeof detail === "number") {
        const next = clampFontRem(detail);
        setFontSizeRem(next);
        applyRootFontScale(next);
      }
    };

    window.addEventListener(SYNC_EVENT, handleSync);
    return () => window.removeEventListener(SYNC_EVENT, handleSync);
  }, []);

  const updateFontRem = useCallback((nextRaw: number) => {
    const next = clampFontRem(nextRaw);
    setFontSizeRem(next);
    applyRootFontScale(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next.toFixed(1));
    } catch {
      // Ignore storage failures in restricted contexts
    }
    window.dispatchEvent(new CustomEvent<number>(SYNC_EVENT, { detail: next }));
  }, []);

  const increaseFontSize = useCallback(() => {
    setFontSizeRem((prev) => {
      const next = clampFontRem(prev + STEP_UP_REM);
      applyRootFontScale(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next.toFixed(1));
      } catch {
        // Ignore storage failures
      }
      queueMicrotask(() => {
        window.dispatchEvent(new CustomEvent<number>(SYNC_EVENT, { detail: next }));
      });
      return next;
    });
  }, []);

  const decreaseFontSize = useCallback(() => {
    setFontSizeRem((prev) => {
      const next = clampFontRem(prev - STEP_DOWN_REM);
      applyRootFontScale(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next.toFixed(1));
      } catch {
        // Ignore storage failures
      }
      queueMicrotask(() => {
        window.dispatchEvent(new CustomEvent<number>(SYNC_EVENT, { detail: next }));
      });
      return next;
    });
  }, []);

  const resetFontSize = useCallback(() => {
    updateFontRem(DEFAULT_FONT_REM);
  }, [updateFontRem]);

  return {
    fontSizeRem,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    canIncrease: fontSizeRem < MAX_FONT_REM,
    canDecrease: fontSizeRem > MIN_FONT_REM,
    isDefault: fontSizeRem === DEFAULT_FONT_REM,
  };
}
