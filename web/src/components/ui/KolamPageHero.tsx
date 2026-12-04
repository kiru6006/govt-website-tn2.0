import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface KolamHeroStat {
  label: string;
  value: string | number;
  subtext: string;
  accent?: "marigold" | "white";
  subtextAccent?: "emerald" | "slate";
}

export interface KolamHeroBreadcrumb {
  label: string;
  href?: string;
}

interface KolamPageHeroProps {
  ariaLabel: string;
  breadcrumbs: KolamHeroBreadcrumb[];
  badgeText: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  stats: KolamHeroStat[];
  headerAction?: React.ReactNode;
}

/**
 * Shared Kolam Flat architectural hero matching /contact-directory and /services.
 */
export default function KolamPageHero({
  ariaLabel,
  breadcrumbs,
  badgeText,
  eyebrow,
  title,
  subtitle,
  stats,
  headerAction,
}: KolamPageHeroProps) {
  return (
    <section
      data-enter=""
      aria-label={ariaLabel}
      className="surface-dark relative bg-brand-ink text-white px-4 sm:px-6 py-6 md:py-8 border-b border-slate-800 overflow-hidden"
    >
      <div className="h-[3px] w-full bg-marigold absolute inset-x-0 bottom-0" aria-hidden="true" />
      <div className="absolute inset-0 kolam-dots opacity-25 pointer-events-none" aria-hidden="true" />

      {/* Subtle Kolam geometric line-art accent */}
      <svg
        viewBox="0 0 260 260"
        fill="none"
        aria-hidden="true"
        className="kolam-art pointer-events-none select-none hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-30"
      >
        <rect
          x="40"
          y="40"
          width="180"
          height="180"
          rx="18"
          stroke="#5e86f0"
          strokeWidth="1.5"
          className="k-line"
          style={{ "--len": 720, "--i": 0 } as React.CSSProperties}
        />
        <rect
          x="40"
          y="40"
          width="180"
          height="180"
          rx="18"
          transform="rotate(45 130 130)"
          stroke="#f5b301"
          strokeWidth="1.5"
          className="k-line"
          style={{ "--len": 720, "--i": 1 } as React.CSSProperties}
        />
        <circle
          cx="130"
          cy="130"
          r="54"
          stroke="#8eabfa"
          strokeWidth="1.5"
          className="k-line"
          style={{ "--len": 340, "--i": 2 } as React.CSSProperties}
        />
        <circle
          cx="130"
          cy="130"
          r="4"
          fill="#f5b301"
          className="k-dot"
          style={{ "--i": 3 } as React.CSSProperties}
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto space-y-5">
        {/* Breadcrumb & Registry Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-slate-300 flex-wrap">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={`${crumb.label}-${idx}`}>
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
                  {crumb.href && !isLast ? (
                    <Link href={crumb.href} className="hover:text-white transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isLast ? "text-white font-semibold" : "text-slate-300"}>
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {headerAction}
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-xs font-medium text-slate-100">
              <span className="w-2 h-2 rounded-[2px] bg-emerald-400 shrink-0" aria-hidden="true" />
              <span>{badgeText}</span>
            </span>
          </div>
        </div>

        {/* Heading Block */}
        <div data-enter-title="" className="max-w-3xl space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-marigold">
            <span className="w-2 h-2 rounded-[2px] bg-marigold shrink-0" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{title}</h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{subtitle}</p>
        </div>

        {/* 4-Column Telemetry Strip */}
        <div
          data-enter-item=""
          style={{ "--i": 2 } as React.CSSProperties}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1"
        >
          {stats.map((stat, idx) => (
            <div
              key={`${stat.label}-${idx}`}
              className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5"
            >
              <span className="text-[11px] font-medium text-slate-300 block truncate">
                {stat.label}
              </span>
              <div className="flex items-baseline gap-2 mt-0.5 flex-wrap">
                <span
                  className={`font-mono text-xl font-bold tabular-nums ${
                    stat.accent === "white" ? "text-white" : "text-marigold"
                  }`}
                >
                  {stat.value}
                </span>
                <span
                  className={`text-[11px] truncate ${
                    stat.subtextAccent === "emerald"
                      ? "text-emerald-300 font-medium"
                      : "text-slate-300"
                  }`}
                >
                  {stat.subtext}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
