"use client";

import Link from "next/link";
import { Sun, Moon, Globe, HelpCircle, FileText } from "lucide-react";
import type { ThemeMode } from "@/hooks/useTheme";

interface UtilityBarProps {
  lang: "ta" | "en";
  setLang: (lang: "ta" | "en") => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  fontSizeRem?: number;
  onDecreaseFont?: () => void;
  onResetFont?: () => void;
  onIncreaseFont?: () => void;
  canDecreaseFont?: boolean;
  canIncreaseFont?: boolean;
}

export default function GovernmentUtilityBar({
  lang,
  setLang,
  theme,
  onToggleTheme,
  fontSizeRem = 1,
  onDecreaseFont,
  onResetFont,
  onIncreaseFont,
  canDecreaseFont = true,
  canIncreaseFont = true,
}: UtilityBarProps) {
  const showFontSizer = Boolean(onDecreaseFont && onResetFont && onIncreaseFont);
  const formattedPercent = `${Math.round(fontSizeRem * 100)}%`;
  const isDark = theme === "dark";
  return (
    <nav
      aria-label="Government Utility Navigation"
      className="surface-dark w-full border-b border-slate-800 bg-slate-950 text-slate-200 text-xs px-4 py-1.5 flex flex-wrap justify-between items-center gap-2 z-40"
    >
      <div className="flex items-center gap-3">
        <span className="font-semibold text-slate-100 flex items-center gap-2">
          <span className="w-2 h-2 rounded-[2px] bg-marigold inline-block" aria-hidden="true"></span>
          {lang === "ta" ? "தமிழ்நாடு அரசு | Government of Tamil Nadu" : "Government of Tamil Nadu | தமிழ்நாடு அரசு"}
        </span>
        <span className="hidden md:inline text-slate-600">|</span>
        <a
          href="#main-content"
          className="text-slate-300 hover:text-white underline underline-offset-4 decoration-slate-600 hover:decoration-white hidden sm:inline focus:outline-none focus:ring-2 focus:ring-marigold"
        >
          {lang === "ta" ? "முதன்மை பகுதிக்கு செல்க" : "Skip to main content"}
        </a>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Text Size Resizer: A- / A / A+ (70% to 160%) */}
        {showFontSizer && (
          <div
            className="font-sizer font-sizer--dark"
            role="group"
            aria-label={`Text size adjustment (${formattedPercent})`}
          >
            <button
              type="button"
              onClick={onDecreaseFont}
              disabled={!canDecreaseFont}
              aria-pressed={fontSizeRem < 1}
              title={`Decrease text size (-10%, min 70%) — Current: ${formattedPercent}`}
              aria-label="Decrease text size"
            >
              A-
            </button>
            <button
              type="button"
              onClick={onResetFont}
              aria-pressed={fontSizeRem === 1}
              title={`Reset text size to 100% — Current: ${formattedPercent}`}
              aria-label="Reset text size to 100%"
            >
              A
            </button>
            <button
              type="button"
              onClick={onIncreaseFont}
              disabled={!canIncreaseFont}
              aria-pressed={fontSizeRem > 1}
              title={`Increase text size (+20%, max 160%) — Current: ${formattedPercent}`}
              aria-label="Increase text size"
            >
              A+
            </button>
          </div>
        )}

        {/* Theme Switch (Light Mode / Dark Mode) */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-pressed={isDark}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-marigold transition-colors ${
            isDark
              ? "bg-brand text-white border-brand font-semibold"
              : "border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white"
          }`}
        >
          {isDark ? <Sun className="w-3.5 h-3.5 text-marigold" /> : <Moon className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">
            {isDark
              ? lang === "ta"
                ? "ஒளி பயன்முறை"
                : "Light Mode"
              : lang === "ta"
              ? "இருண்ட பயன்முறை"
              : "Dark Mode"}
          </span>
        </button>

        {/* Language Switch: English / தமிழ் */}
        <button
          type="button"
          onClick={() => setLang(lang === "ta" ? "en" : "ta")}
          className="flex items-center gap-1 font-semibold text-marigold hover:text-white px-2.5 py-0.5 rounded-md border border-slate-700 hover:border-slate-500 focus:outline-none focus:ring-2 focus:ring-marigold"
          aria-label="Switch Language / மொழியை மாற்றுக"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{lang === "ta" ? "English" : "தமிழ்"}</span>
        </button>

        {/* e-Sevai Kiosk Assisted Mode */}
        <Link
          href="/assisted"
          className="hidden sm:flex items-center gap-1 text-emerald-400 hover:text-emerald-300 px-2.5 py-0.5 rounded-md border border-emerald-800 hover:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-marigold"
          aria-label="Assisted Access Kiosk Mode"
        >
          <span>{lang === "ta" ? "இ-சேவை உதவியாளர்" : "e-Sevai Kiosk"}</span>
        </Link>

        {/* Help & Support Link */}
        <a
          href="#emergency-help"
          className="flex items-center gap-1 hover:text-white px-2 py-0.5 text-slate-300 focus:outline-none focus:ring-2 focus:ring-marigold"
          aria-label="Citizen Help and Helplines"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{lang === "ta" ? "உதவி" : "Help"}</span>
        </a>

        {/* Footer Sitemap Shortcut */}
        <a
          href="#sitemap"
          className="hidden md:flex items-center gap-1 hover:text-white px-2 py-0.5 text-slate-400 focus:outline-none focus:ring-2 focus:ring-marigold"
          aria-label="Go to Sitemap in footer"
        >
          <FileText className="w-3 h-3" />
          <span>{lang === "ta" ? "தள வரைபடம்" : "Sitemap"}</span>
        </a>
      </div>
    </nav>
  );
}
