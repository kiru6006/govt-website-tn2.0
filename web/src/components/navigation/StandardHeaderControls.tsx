"use client";

import React from "react";
import { Sun, Moon, PhoneCall } from "lucide-react";
import { useFontSize } from "@/hooks/useFontSize";
import { useTheme } from "@/hooks/useTheme";

interface StandardHeaderControlsProps {
  workspace: "public" | "official";
  onWorkspaceChange: (mode: "public" | "official") => void;
  lang: "en" | "ta";
  onLanguageChange: (lang: "en" | "ta") => void;
}

export default function StandardHeaderControls({
  workspace,
  onWorkspaceChange,
  lang,
  onLanguageChange,
}: StandardHeaderControlsProps) {
  const { isDark, toggleTheme } = useTheme();
  const {
    fontSizeRem,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    canIncrease: canIncreaseFont,
    canDecrease: canDecreaseFont,
  } = useFontSize();

  const formattedPercent = `${Math.round(fontSizeRem * 100)}%`;

  return (
    <div className="flex items-center gap-1.5 shrink-0">
      {/* 1. Workspace Switcher (Citizen | Official) — frozen width 196px (172px on xs), equal 1fr cells, 30px height */}
      <div
        className="seg seg--compact grid-cols-2 w-[172px] sm:w-[196px]"
        role="group"
        aria-label="Workspace mode"
      >
        <button
          type="button"
          className="text-[10px] sm:text-[11px]"
          aria-pressed={workspace === "public"}
          onClick={() => onWorkspaceChange("public")}
        >
          {lang === "ta" ? "பொதுமக்கள்" : "Citizen"}
        </button>
        <button
          type="button"
          className="text-[10px] sm:text-[11px]"
          aria-pressed={workspace === "official"}
          onClick={() => onWorkspaceChange("official")}
        >
          {lang === "ta" ? "அலுவலர்" : "Official"}
        </button>
      </div>

      {/* 2. Language Toggle (EN | தமிழ்) — frozen width 96px (88px on xs), equal 1fr cells, 30px height */}
      <div
        className="seg seg--compact grid-cols-2 w-[88px] sm:w-[96px]"
        role="group"
        aria-label="Language toggle"
      >
        <button
          type="button"
          aria-pressed={lang === "en"}
          onClick={() => onLanguageChange("en")}
        >
          EN
        </button>
        <button
          type="button"
          aria-pressed={lang === "ta"}
          onClick={() => onLanguageChange("ta")}
        >
          தமிழ்
        </button>
      </div>

      {/* 3. Font Size Pill (A- | A | A+, 70% to 160%) — frozen width 84px, equal 28px cells, 30px height */}
      <div
        className="hidden sm:inline-grid grid-cols-3 w-[84px] h-[30px] font-sizer font-sizer--light font-sizer--compact"
        role="group"
        aria-label={`Font scale (${formattedPercent})`}
      >
        <button
          type="button"
          onClick={decreaseFontSize}
          disabled={!canDecreaseFont}
          aria-pressed={fontSizeRem < 1}
          title={`Decrease text size (-10%, min 70%) — Current: ${formattedPercent}`}
          aria-label="Decrease text size"
        >
          A-
        </button>
        <button
          type="button"
          onClick={resetFontSize}
          aria-pressed={fontSizeRem === 1}
          title={`Reset text size to 100% — Current: ${formattedPercent}`}
          aria-label="Reset text size to 100%"
        >
          A
        </button>
        <button
          type="button"
          onClick={increaseFontSize}
          disabled={!canIncreaseFont}
          aria-pressed={fontSizeRem > 1}
          title={`Increase text size (+20%, max 160%) — Current: ${formattedPercent}`}
          aria-label="Increase text size"
        >
          A+
        </button>
      </div>

      {/* 4. Light / Dark Mode Toggle — frozen width 74px (30px on xs), 30px height */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isDark}
        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className="inline-flex items-center justify-center gap-1.5 h-[30px] w-[30px] sm:w-[76px] shrink-0 rounded-md border border-slate-200 bg-white hover:border-slate-400 text-[11px] leading-none font-semibold text-slate-700 hover:text-ink transition-colors whitespace-nowrap"
      >
        {isDark ? (
          <>
            <Sun className="w-3.5 h-3.5 text-marigold shrink-0" />
            <span className="hidden sm:inline">{lang === "ta" ? "ஒளி" : "Light"}</span>
          </>
        ) : (
          <>
            <Moon className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span className="hidden sm:inline">{lang === "ta" ? "இருள்" : "Dark"}</span>
          </>
        )}
      </button>

      {/* 5. Emergency 1100 CM Helpline Pill — frozen width 132px, 30px height */}
      <a
        href="tel:1100"
        className="hidden xl:inline-flex items-center justify-center gap-1.5 h-[30px] w-[132px] shrink-0 bg-red-50 hover:bg-red-100 text-red-700 text-[11px] leading-none font-bold rounded-md border border-red-200 transition-colors whitespace-nowrap"
      >
        <PhoneCall className="w-3.5 h-3.5 shrink-0" />
        <span>1100 CM Helpline</span>
      </a>
    </div>
  );
}
