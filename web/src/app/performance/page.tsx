"use client";

import { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import SearchableSelect from "@/components/ui/SearchableSelect";
import {
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  Download,
  LayoutGrid,
  Table as TableIcon,
  ArrowUpRight,
  Search,
  ChevronRight,
  Check,
  X,
  Award,
  TrendingUp,
  Clock,
  Layers,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

interface DepartmentKPI {
  dept_id: string;
  name_en: string;
  name_ta: string;
  total_received: number;
  total_resolved: number;
  total_pending: number;
  total_overdue: number;
  median_resolution_days: number;
  sla_compliance_pct: number;
  top_service: string;
  trend: "+2.4%" | "-1.2%" | "+5.1%" | "0.0%";
}

const DEPARTMENT_METRICS: DepartmentKPI[] = [
  {
    dept_id: "DEP-REV",
    name_en: "Revenue and Disaster Management",
    name_ta: "வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை",
    total_received: 245080,
    total_resolved: 231400,
    total_pending: 13680,
    total_overdue: 1420,
    median_resolution_days: 7.2,
    sla_compliance_pct: 94.4,
    top_service: "Patta / Chitta Sub-division & Certificates",
    trend: "+2.4%",
  },
  {
    dept_id: "DEP-SOC",
    name_en: "Social Welfare and Women Empowerment",
    name_ta: "சமூக நலம் மற்றும் மகளிர் உரிமைத் துறை",
    total_received: 182300,
    total_resolved: 177900,
    total_pending: 4400,
    total_overdue: 320,
    median_resolution_days: 4.8,
    sla_compliance_pct: 97.6,
    top_service: "Pudhumai Penn & Marriage Assistance",
    trend: "+5.1%",
  },
  {
    dept_id: "DEP-MAWS",
    name_en: "Municipal Administration and Water Supply",
    name_ta: "நகராட்சி நிர்வாகம் மற்றும் குடிநீர் வழங்கல் துறை",
    total_received: 198400,
    total_resolved: 183200,
    total_pending: 15200,
    total_overdue: 2150,
    median_resolution_days: 9.1,
    sla_compliance_pct: 92.3,
    top_service: "Drinking Water & Property Tax Assessment",
    trend: "-1.2%",
  },
  {
    dept_id: "DEP-HEALTH",
    name_en: "Health and Family Welfare",
    name_ta: "மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத்துறை",
    total_received: 142600,
    total_resolved: 139800,
    total_pending: 2800,
    total_overdue: 180,
    median_resolution_days: 3.5,
    sla_compliance_pct: 98.1,
    top_service: "CMCHIS Cashless Treatments & Makkalai Thedi Maruthuvam",
    trend: "+2.4%",
  },
  {
    dept_id: "DEP-TNEB",
    name_en: "Energy / TANGEDCO",
    name_ta: "மின்சார வாரியம் (டான்ஜெட்கோ)",
    total_received: 167500,
    total_resolved: 159200,
    total_pending: 8300,
    total_overdue: 980,
    median_resolution_days: 5.6,
    sla_compliance_pct: 95.0,
    top_service: "New LT Connection & Transformer Faults",
    trend: "0.0%",
  },
  {
    dept_id: "DEP-RURAL",
    name_en: "Rural Development and Panchayat Raj",
    name_ta: "ஊரக வளர்ச்சி மற்றும் ஊராட்சித் துறை",
    total_received: 124300,
    total_resolved: 118400,
    total_pending: 5900,
    total_overdue: 620,
    median_resolution_days: 8.4,
    sla_compliance_pct: 93.8,
    top_service: "MGNREGS Job Cards & Rural Housing",
    trend: "+2.4%",
  },
  {
    dept_id: "DEP-EDU",
    name_en: "School Education Department",
    name_ta: "பள்ளிக் கல்வித் துறை",
    total_received: 89400,
    total_resolved: 87100,
    total_pending: 2300,
    total_overdue: 140,
    median_resolution_days: 4.1,
    sla_compliance_pct: 97.4,
    top_service: "Chief Minister Breakfast Scheme & Admission",
    trend: "+5.1%",
  },
  {
    dept_id: "DEP-POLICE",
    name_en: "Home, Prohibition and Excise (Police)",
    name_ta: "உள்துறை (காவல்துறை)",
    total_received: 112000,
    total_resolved: 106500,
    total_pending: 5500,
    total_overdue: 510,
    median_resolution_days: 6.0,
    sla_compliance_pct: 96.2,
    top_service: "Lost Document Report (LDR) & FIR Status",
    trend: "+2.4%",
  },
];

type SlaTier = "all" | "tier1" | "watchlist" | "volume";
type SortOption = "sla" | "received" | "overdue" | "median";

function getBarColor(pct: number): string {
  if (pct >= 95) return "bg-emerald-600";
  if (pct >= 93) return "bg-brand";
  return "bg-amber-500";
}

function getSlaBadgeClass(pct: number): string {
  if (pct >= 95) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  return "bg-amber-50 text-amber-700 border-amber-200";
}

function getTrendBadgeClass(trend: DepartmentKPI["trend"]): string {
  if (trend.startsWith("+")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (trend.startsWith("-")) return "bg-red-50 text-red-700 border-red-200";
  return "bg-paper text-slate-600 border-slate-200";
}

export default function PerformanceReportPage() {
  const [lang, setLang] = useState<"en" | "ta">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [slaTier, setSlaTier] = useState<SlaTier>("all");
  const [searchFilter, setSearchFilter] = useState("");
  const [selectedSort, setSelectedSort] = useState<SortOption>("sla");
  const [selectedDept, setSelectedDept] = useState<DepartmentKPI | null>(null);
  const [csvExported, setCsvExported] = useState(false);

  // Close drawer on Escape
  useEffect(() => {
    if (!selectedDept) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDept(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDept]);

  // Statewide Telemetry
  const {
    totalReceived,
    totalResolved,
    totalPending,
    totalOverdue,
    overallCompliance,
    disposalRate,
    avgMedianDays,
    topPerformer,
    focusDepartment,
    tier1Count,
    watchlistCount,
    highVolumeCount,
    sortedBySla,
  } = useMemo(() => {
    const received = DEPARTMENT_METRICS.reduce((acc, i) => acc + i.total_received, 0);
    const resolved = DEPARTMENT_METRICS.reduce((acc, i) => acc + i.total_resolved, 0);
    const pending = DEPARTMENT_METRICS.reduce((acc, i) => acc + i.total_pending, 0);
    const overdue = DEPARTMENT_METRICS.reduce((acc, i) => acc + i.total_overdue, 0);
    const avgCompliance = (
      DEPARTMENT_METRICS.reduce((acc, i) => acc + i.sla_compliance_pct, 0) /
      DEPARTMENT_METRICS.length
    ).toFixed(1);
    const disposal = ((resolved / Math.max(1, received)) * 100).toFixed(1);
    const medianAvg = (
      DEPARTMENT_METRICS.reduce((acc, i) => acc + i.median_resolution_days, 0) /
      DEPARTMENT_METRICS.length
    ).toFixed(1);
    const bySla = [...DEPARTMENT_METRICS].sort(
      (a, b) => b.sla_compliance_pct - a.sla_compliance_pct
    );
    const byOverdue = [...DEPARTMENT_METRICS].sort((a, b) => b.total_overdue - a.total_overdue);

    return {
      totalReceived: received,
      totalResolved: resolved,
      totalPending: pending,
      totalOverdue: overdue,
      overallCompliance: avgCompliance,
      disposalRate: disposal,
      avgMedianDays: medianAvg,
      topPerformer: bySla[0],
      focusDepartment: byOverdue[0],
      tier1Count: DEPARTMENT_METRICS.filter((d) => d.sla_compliance_pct >= 95).length,
      watchlistCount: DEPARTMENT_METRICS.filter((d) => d.sla_compliance_pct < 95).length,
      highVolumeCount: DEPARTMENT_METRICS.filter((d) => d.total_received >= 150000).length,
      sortedBySla: bySla,
    };
  }, []);

  // Filtered and sorted metrics
  const filteredMetrics = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    return DEPARTMENT_METRICS.filter((item) => {
      if (slaTier === "tier1" && item.sla_compliance_pct < 95) return false;
      if (slaTier === "watchlist" && item.sla_compliance_pct >= 95) return false;
      if (slaTier === "volume" && item.total_received < 150000) return false;

      if (!q) return true;
      return (
        item.dept_id.toLowerCase().includes(q) ||
        item.name_en.toLowerCase().includes(q) ||
        item.name_ta.toLowerCase().includes(q) ||
        item.top_service.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      if (selectedSort === "sla") return b.sla_compliance_pct - a.sla_compliance_pct;
      if (selectedSort === "received") return b.total_received - a.total_received;
      if (selectedSort === "median") return a.median_resolution_days - b.median_resolution_days;
      return b.total_overdue - a.total_overdue;
    });
  }, [searchFilter, slaTier, selectedSort]);

  const handleExportCsv = () => {
    const headers = [
      "Department ID",
      "Department Name",
      "Received",
      "Resolved",
      "Pending",
      "Overdue",
      "Median Resolution (Days)",
      "SLA Compliance (%)",
      "Trend",
      "Top Service",
    ];
    const rows = filteredMetrics.map((d) => [
      d.dept_id,
      `"${d.name_en.replace(/"/g, '""')}"`,
      d.total_received,
      d.total_resolved,
      d.total_pending,
      d.total_overdue,
      d.median_resolution_days,
      d.sla_compliance_pct,
      d.trend,
      `"${d.top_service.replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    if (typeof window !== "undefined") {
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "tn-govt-performance-scorecard-2026.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
    setCsvExported(true);
    setTimeout(() => setCsvExported(false), 2000);
  };

  const tierTabs: Array<{
    id: SlaTier;
    label_en: string;
    label_ta: string;
    count: number;
    icon: any;
  }> = [
    {
      id: "all",
      label_en: "All Departments",
      label_ta: "அனைத்து துறைகள்",
      count: DEPARTMENT_METRICS.length,
      icon: Layers,
    },
    {
      id: "tier1",
      label_en: "Tier-1 Excellence (≥95%)",
      label_ta: "சிறந்த செயல்திறன் (≥95%)",
      count: tier1Count,
      icon: Award,
    },
    {
      id: "watchlist",
      label_en: "Watchlist (<95%)",
      label_ta: "கவனிக்க வேண்டியவை (<95%)",
      count: watchlistCount,
      icon: AlertTriangle,
    },
    {
      id: "volume",
      label_en: "High Volume (≥1.5L)",
      label_ta: "அதிக மனுக்கள் (≥1.5L)",
      count: highVolumeCount,
      icon: TrendingUp,
    },
  ];

  return (
    <AppShell
      activeWorkspace={workspace}
      onWorkspaceChange={setWorkspace}
      lang={lang}
      onLanguageChange={setLang}
    >
      <div className="w-full">
        {/* =====================================================================
            SECTION 1: KOLAM FLAT ARCHITECTURAL HERO
            ===================================================================== */}
        <section
          data-enter=""
          aria-label="Government Performance Overview"
          className="surface-dark relative bg-brand-ink text-white px-4 sm:px-6 py-6 md:py-8 border-b border-slate-800 overflow-hidden"
        >
          <div className="h-[3px] w-full bg-marigold absolute inset-x-0 bottom-0" aria-hidden="true" />
          <div
            className="absolute inset-0 kolam-dots opacity-25 pointer-events-none"
            aria-hidden="true"
          />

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
            {/* Breadcrumb & Telemetry Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 text-slate-300">
                <Link href="/" className="hover:text-white transition-colors">
                  {lang === "ta" ? "முகப்பு" : "Home"}
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-white font-semibold">
                  {lang === "ta" ? "செயல்திறன் அறிக்கை" : "Government Performance"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-xs font-medium text-slate-100">
                  <span className="w-2 h-2 rounded-[2px] bg-emerald-400 shrink-0" aria-hidden="true" />
                  <span>CM Dashboard Verified Telemetry</span>
                </span>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors"
                >
                  {csvExported ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>{lang === "ta" ? "பதிவிறக்கம் ஆனது" : "Exported CSV"}</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5 text-marigold" />
                      <span>{lang === "ta" ? "CSV ஏற்றுமதி" : "Export CSV"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Heading Block */}
            <div data-enter-title="" className="max-w-3xl space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-marigold">
                <span className="w-2 h-2 rounded-[2px] bg-marigold shrink-0" aria-hidden="true" />
                <span>
                  {lang === "ta"
                    ? "மாநில சேவை வழங்கல் கண்காணிப்பு"
                    : "Statewide Service Delivery Telemetry"}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {lang === "ta"
                  ? "துறைவாரியான சேவை & SLA செயல்திறன் அறிக்கை"
                  : "Department Performance & SLA Scorecard"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lang === "ta"
                  ? "38 மாவட்டங்கள் மற்றும் தலைமைச் செயலக துறைகளின் மாதாந்திர நேரடி செயல்திறன் தரவு."
                  : "Key performance indicators verified by the Chief Minister's Dashboard across 38 districts and Secretariat departments."}
              </p>
            </div>

            {/* 6-Column Live Statewide KPI Strip */}
            <div
              data-enter-item=""
              style={{ "--i": 2 } as React.CSSProperties}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-1"
            >
              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "மொத்த மனுக்கள்" : "Received"}
                </span>
                <div className="font-mono text-lg sm:text-xl font-bold text-white mt-0.5 tabular-nums">
                  {totalReceived.toLocaleString("en-IN")}
                </div>
                <span className="text-[11px] text-emerald-300 font-medium">+3.8% MoM</span>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "தீர்வு காணப்பட்டவை" : "Resolved"}
                </span>
                <div className="font-mono text-lg sm:text-xl font-bold text-emerald-300 mt-0.5 tabular-nums">
                  {totalResolved.toLocaleString("en-IN")}
                </div>
                <span className="text-[11px] text-slate-300">{disposalRate}% Disposal Rate</span>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "நிலுவையில் உள்ளவை" : "Pending Queue"}
                </span>
                <div className="font-mono text-lg sm:text-xl font-bold text-white mt-0.5 tabular-nums">
                  {totalPending.toLocaleString("en-IN")}
                </div>
                <span className="text-[11px] text-slate-300">Within SLA window</span>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "தாமதமானவை" : "SLA Overdue"}
                </span>
                <div className="font-mono text-lg sm:text-xl font-bold text-red-300 mt-0.5 tabular-nums">
                  {totalOverdue.toLocaleString("en-IN")}
                </div>
                <span className="text-[11px] text-emerald-300 font-medium">-12.4% Reductions</span>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "சராசரி தீர்வு காலம்" : "Median SLA Time"}
                </span>
                <div className="font-mono text-lg sm:text-xl font-bold text-white mt-0.5 tabular-nums">
                  {avgMedianDays}{" "}
                  <span className="text-xs font-normal text-slate-300">Days</span>
                </div>
                <span className="text-[11px] text-slate-300">Benchmark: 15 Days</span>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "SLA இணக்கம்" : "Statewide SLA %"}
                </span>
                <div className="font-mono text-lg sm:text-xl font-bold text-marigold mt-0.5 tabular-nums">
                  {overallCompliance}%
                </div>
                <span className="text-[11px] text-emerald-300 font-medium">
                  Tier-1 National Rank
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 2: STICKY UNIFIED .tab-flat COMMAND BAR
            ===================================================================== */}
        <nav
          aria-label="Performance Tier Filters"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="SLA Performance Tiers"
              className="flex items-center gap-1.5 overflow-x-auto scroll-thin py-0.5"
            >
              {tierTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = slaTier === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-active={isActive ? "true" : undefined}
                    onClick={() => setSlaTier(tab.id)}
                    className={`tab-flat inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap border ${
                      isActive
                        ? "bg-brand-ink text-white border-brand-ink font-bold"
                        : "bg-white text-slate-700 border-slate-200 font-semibold hover:bg-slate-50 hover:text-ink hover:border-slate-300"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{lang === "ta" ? tab.label_ta : tab.label_en}</span>
                    <span
                      className={`font-mono text-[11px] leading-none px-1.5 py-0.5 rounded ${
                        isActive
                          ? "bg-white/15 text-marigold font-bold"
                          : "bg-paper text-slate-600"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* View Toggle + Export Action */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="inline-flex items-center bg-paper p-0.5 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewMode("cards")}
                  aria-pressed={viewMode === "cards"}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                    viewMode === "cards"
                      ? "bg-white text-brand border border-slate-200 font-bold"
                      : "text-slate-600 hover:text-ink border border-transparent"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>{lang === "ta" ? "அட்டைகள்" : "Cards"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  aria-pressed={viewMode === "table"}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                    viewMode === "table"
                      ? "bg-white text-brand border border-slate-200 font-bold"
                      : "text-slate-600 hover:text-ink border border-transparent"
                  }`}
                >
                  <TableIcon className="w-3.5 h-3.5" />
                  <span>{lang === "ta" ? "பட்டியல்" : "Table"}</span>
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* =====================================================================
            MAIN CONTENT AREA
            ===================================================================== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* SECTION 3: EXECUTIVE BENCHMARK INSIGHTS STRIP */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {/* SLA Benchmark Horizontal Bar Chart */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span className="eyebrow">
                    {lang === "ta" ? "SLA இணக்க ஒப்பீடு" : "SLA Compliance Benchmark"}
                  </span>
                  <h2 className="text-base font-bold text-ink mt-0.5 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-brand" />
                    <span>
                      {lang === "ta"
                        ? "துறைவாரி SLA சதவீத தரவரிசை"
                        : "Department SLA Ranking vs 95% Tier-1 Target"}
                    </span>
                  </h2>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                  Target: ≥ 95.0%
                </span>
              </div>

              <div className="space-y-2.5">
                {sortedBySla.map((dept) => (
                  <button
                    key={dept.dept_id}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className="w-full text-left group rounded-lg px-2 py-1 hover:bg-paper transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[11px] text-slate-400 font-bold shrink-0 w-20">
                          {dept.dept_id}
                        </span>
                        <span className="font-semibold text-ink group-hover:text-brand truncate transition-colors">
                          {lang === "ta" ? dept.name_ta : dept.name_en}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 font-mono">
                        <span className="text-[11px] text-slate-400 hidden sm:inline">
                          {dept.median_resolution_days}d median
                        </span>
                        <span className="font-bold text-ink tabular-nums">
                          {dept.sla_compliance_pct}%
                        </span>
                      </div>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden relative">
                      <div
                        className={`h-full rounded-full ${getBarColor(dept.sla_compliance_pct)} transition-all duration-300`}
                        style={{ width: `${dept.sla_compliance_pct}%` }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Executive Leader & Backlog Focus Spotlights */}
            <div className="flex flex-col gap-4">
              {/* Top Performer */}
              <div className="surface-dark bg-brand-ink text-white rounded-xl border border-slate-800 p-5 relative overflow-hidden flex-1 flex flex-col justify-between gap-3">
                <div className="h-[3px] w-full bg-marigold absolute inset-x-0 top-0" aria-hidden="true" />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-marigold text-brand-ink text-[11px] font-bold">
                      #1 · Top SLA Performer
                    </span>
                    <span className="font-mono text-xs font-bold text-emerald-300">
                      {topPerformer.trend} MoM
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-2.5">
                    {lang === "ta" ? topPerformer.name_ta : topPerformer.name_en}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">{topPerformer.top_service}</p>
                </div>

                <div className="flex items-end justify-between gap-2 pt-3 border-t border-white/10">
                  <div>
                    <span className="text-[11px] text-slate-400 block">SLA Compliance</span>
                    <span className="font-mono text-2xl font-bold text-marigold tabular-nums">
                      {topPerformer.sla_compliance_pct}%
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-slate-400 block">Median Time</span>
                    <span className="font-mono text-sm font-bold text-white">
                      {topPerformer.median_resolution_days} Days
                    </span>
                  </div>
                </div>
              </div>

              {/* Priority Backlog Focus */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold">
                      <AlertTriangle className="w-3 h-3" />
                      Priority Backlog Focus
                    </span>
                    <span className="font-mono text-xs font-bold text-red-700">
                      {focusDepartment.trend}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-ink mt-2.5">
                    {lang === "ta" ? focusDepartment.name_ta : focusDepartment.name_en}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{focusDepartment.top_service}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-[11px] text-slate-500 block">Overdue Cases</span>
                    <span className="font-mono text-base font-bold text-red-700 tabular-nums">
                      {focusDepartment.total_overdue.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDept(focusDepartment)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-50 hover:bg-brand text-brand hover:text-white border border-brand/20 font-semibold transition-colors"
                  >
                    <span>Inspect Breakdown</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: SEARCH & SORT TOOLBAR */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
            <div className="relative flex-1 min-w-0 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder={
                  lang === "ta"
                    ? "துறை குறியீடு, பெயர் அல்லது சேவை தேடுக..."
                    : "Filter by department ID, name, or top citizen service..."
                }
                aria-label="Filter departments"
                className="w-full pl-9 pr-8 py-2 bg-paper focus:bg-white border border-slate-300 focus:border-brand rounded-lg text-xs text-ink placeholder:text-slate-400 focus:outline-none transition-colors"
              />
              {searchFilter && (
                <button
                  type="button"
                  onClick={() => setSearchFilter("")}
                  aria-label="Clear department search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-slate-400 hover:text-ink"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
              <span className="font-mono text-slate-500 tabular-nums">
                {lang === "ta"
                  ? `${DEPARTMENT_METRICS.length} துறைகளில் ${filteredMetrics.length}`
                  : `Showing ${filteredMetrics.length} of ${DEPARTMENT_METRICS.length} departments`}
              </span>

              <div className="flex items-center gap-2">
                <span className="text-slate-500 font-semibold whitespace-nowrap">Sort By:</span>
                <SearchableSelect
                  size="sm"
                  menuAlign="right"
                  value={selectedSort}
                  onChange={(val) => setSelectedSort(val as SortOption)}
                  ariaLabel="Sort Department KPIs"
                  searchPlaceholder={lang === "ta" ? "வரிசை தேடுக..." : "Search sort option..."}
                  emptyMessage={lang === "ta" ? "விருப்பம் இல்லை" : "No matching option"}
                  className="w-56 sm:w-64"
                  options={[
                    { value: "sla", label: "SLA Compliance % (Highest First)" },
                    { value: "received", label: "Volume Received (Highest First)" },
                    { value: "overdue", label: "Overdue Count (Highest First)" },
                    { value: "median", label: "Fastest Resolution (Median Days)" },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* SECTION 5: SCORECARDS (CARDS VS TABLE VIEW) */}
          {filteredMetrics.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
              <p className="text-sm font-bold text-ink">
                {lang === "ta" ? "பொருந்தும் துறைகள் இல்லை" : "No departments match this filter"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchFilter("");
                  setSlaTier("all");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === "ta" ? "வடிப்பான்களை மீட்டமை" : "Reset filters"}</span>
              </button>
            </div>
          ) : viewMode === "cards" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {filteredMetrics.map((dept) => (
                <article
                  key={dept.dept_id}
                  className="bg-white p-4 rounded-xl border border-slate-200 hover:border-brand flex flex-col justify-between gap-3 card-lift group"
                >
                  <div className="space-y-2.5">
                    {/* Header ID, SLA %, Trend */}
                    <div className="flex items-center justify-between gap-1.5 pb-2 border-b border-slate-100">
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-paper text-slate-600 border border-slate-200">
                        {dept.dept_id}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`font-mono text-[11px] px-1.5 py-0.5 rounded border font-bold ${getTrendBadgeClass(
                            dept.trend
                          )}`}
                        >
                          {dept.trend}
                        </span>
                        <span
                          className={`font-mono text-[11px] px-2 py-0.5 rounded border font-bold ${getSlaBadgeClass(
                            dept.sla_compliance_pct
                          )}`}
                        >
                          {dept.sla_compliance_pct}%
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-sm text-ink group-hover:text-brand leading-snug line-clamp-2 transition-colors">
                        {lang === "ta" ? dept.name_ta : dept.name_en}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{dept.top_service}</p>
                    </div>

                    {/* Flat SLA Bar */}
                    <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${getBarColor(dept.sla_compliance_pct)}`}
                        style={{ width: `${dept.sla_compliance_pct}%` }}
                      />
                    </div>

                    {/* Inset Metrics Plate */}
                    <div className="bg-paper rounded-lg border border-slate-100 p-2.5 grid grid-cols-2 gap-2.5 text-xs">
                      <div>
                        <span className="text-[11px] text-slate-500 block">Received</span>
                        <span className="font-mono font-bold text-ink tabular-nums">
                          {dept.total_received.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Resolved</span>
                        <span className="font-mono font-bold text-emerald-700 tabular-nums">
                          {dept.total_resolved.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Pending</span>
                        <span className="font-mono font-bold text-amber-700 tabular-nums">
                          {dept.total_pending.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Median Days</span>
                        <span className="font-mono font-bold text-brand tabular-nums">
                          {dept.median_resolution_days}d
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500">
                      Overdue:{" "}
                      <strong className="font-mono text-red-700 tabular-nums">
                        {dept.total_overdue.toLocaleString("en-IN")}
                      </strong>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedDept(dept)}
                        className="px-2 py-1 rounded-md bg-brand-50 hover:bg-brand text-brand hover:text-white border border-brand/20 font-semibold text-[11px] transition-colors"
                      >
                        Breakdown
                      </button>
                      <Link
                        href={`/services?dept=${encodeURIComponent(dept.name_en)}`}
                        className="text-brand hover:underline font-semibold inline-flex items-center gap-0.5 text-[11px]"
                      >
                        <span>Services</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-paper border-b border-slate-200 text-slate-600 font-bold">
                      <th className="py-3 px-4">Department ID &amp; Name</th>
                      <th className="py-3 px-3 text-right">Received</th>
                      <th className="py-3 px-3 text-right">Resolved</th>
                      <th className="py-3 px-3 text-right">Pending</th>
                      <th className="py-3 px-3 text-right">Overdue</th>
                      <th className="py-3 px-3 text-right">Median Time</th>
                      <th className="py-3 px-3 text-right">SLA %</th>
                      <th className="py-3 px-3 text-center">Trend</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {filteredMetrics.map((dept) => (
                      <tr key={dept.dept_id} className="hover:bg-paper transition-colors">
                        <td className="py-3 px-4 font-sans">
                          <div className="font-bold text-ink">
                            {lang === "ta" ? dept.name_ta : dept.name_en}
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                            {dept.dept_id} · {dept.top_service}
                          </div>
                        </td>
                        <td className="py-3 px-3 text-right font-bold text-ink tabular-nums">
                          {dept.total_received.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-3 text-right text-emerald-700 font-semibold tabular-nums">
                          {dept.total_resolved.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-3 text-right text-amber-700 font-semibold tabular-nums">
                          {dept.total_pending.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-3 text-right text-red-700 font-semibold tabular-nums">
                          {dept.total_overdue.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-3 text-right text-brand font-semibold tabular-nums">
                          {dept.median_resolution_days}d
                        </td>
                        <td className="py-3 px-3 text-right">
                          <span
                            className={`px-2 py-0.5 rounded border text-[11px] font-bold ${getSlaBadgeClass(
                              dept.sla_compliance_pct
                            )}`}
                          >
                            {dept.sla_compliance_pct}%
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span
                            className={`px-2 py-0.5 rounded border text-[11px] font-bold ${getTrendBadgeClass(
                              dept.trend
                            )}`}
                          >
                            {dept.trend}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right font-sans">
                          <button
                            type="button"
                            onClick={() => setSelectedDept(dept)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-50 hover:bg-brand text-brand hover:text-white border border-brand/20 text-xs font-semibold transition-colors"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* =====================================================================
            RIGHT SLIDE-OVER DEPARTMENT BREAKDOWN DRAWER (Portaled to body)
            ===================================================================== */}
        {selectedDept &&
          typeof document !== "undefined" &&
          createPortal(
            <div
              className="fixed inset-0 z-50 bg-slate-950/60 flex justify-end m-fade"
              role="dialog"
              aria-modal="true"
              aria-label={selectedDept.name_en}
              onClick={() => setSelectedDept(null)}
            >
              <div
                className="w-full max-w-md bg-white h-full border-l border-slate-200 flex flex-col overflow-hidden m-sheet-right"
                onClick={(e) => e.stopPropagation()}
              >
              {/* Deep Navy Drawer Header with 3px Marigold Accent */}
              <div className="surface-dark bg-brand-ink text-white p-5 border-b border-slate-800 relative shrink-0">
                <div className="h-[3px] w-full bg-marigold absolute inset-x-0 top-0" aria-hidden="true" />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-white/10 border border-white/15 text-marigold">
                        {selectedDept.dept_id}
                      </span>
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/30 text-emerald-200">
                        {selectedDept.sla_compliance_pct}% SLA Compliance
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {lang === "ta" ? selectedDept.name_ta : selectedDept.name_en}
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Monthly SLA Trend: <strong className="text-white">{selectedDept.trend}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDept(null)}
                    aria-label="Close department breakdown"
                    className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto scroll-thin p-5 space-y-4 text-xs">
                {/* Disposal Ratio Bar */}
                <div className="bg-paper border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between font-bold text-ink">
                    <span>Disposal &amp; SLA Performance</span>
                    <span className="font-mono text-brand">
                      {selectedDept.sla_compliance_pct}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${getBarColor(selectedDept.sla_compliance_pct)}`}
                      style={{ width: `${selectedDept.sla_compliance_pct}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {(
                      (selectedDept.total_resolved / Math.max(1, selectedDept.total_received)) *
                      100
                    ).toFixed(1)}
                    % of total applications resolved with a median cycle of{" "}
                    <strong className="text-ink">{selectedDept.median_resolution_days} days</strong>.
                  </p>
                </div>

                {/* Volume Breakdown Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-paper border border-slate-200 rounded-xl p-3">
                    <span className="text-[11px] text-slate-500 block">Total Received</span>
                    <span className="font-mono text-lg font-bold text-ink tabular-nums">
                      {selectedDept.total_received.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="bg-paper border border-slate-200 rounded-xl p-3">
                    <span className="text-[11px] text-slate-500 block">Resolved On-Time</span>
                    <span className="font-mono text-lg font-bold text-emerald-700 tabular-nums">
                      {selectedDept.total_resolved.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="bg-paper border border-slate-200 rounded-xl p-3">
                    <span className="text-[11px] text-slate-500 block">Pending in SLA</span>
                    <span className="font-mono text-lg font-bold text-amber-700 tabular-nums">
                      {selectedDept.total_pending.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="bg-paper border border-slate-200 rounded-xl p-3">
                    <span className="text-[11px] text-slate-500 block">Overdue Backlog</span>
                    <span className="font-mono text-lg font-bold text-red-700 tabular-nums">
                      {selectedDept.total_overdue.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Top Citizen Service & Timing */}
                <div className="bg-paper border border-slate-200 rounded-xl p-4 space-y-2.5">
                  <span className="text-[11px] font-bold text-slate-500 block">
                    High-Volume Flagship Service
                  </span>
                  <p className="font-bold text-ink text-sm">{selectedDept.top_service}</p>
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand" />
                      Median Resolution
                    </span>
                    <span className="font-mono font-bold text-ink">
                      {selectedDept.median_resolution_days} Days
                    </span>
                  </div>
                </div>

                {/* Quick Navigation Actions */}
                <div className="space-y-2 pt-1">
                  <Link
                    href={`/services?dept=${encodeURIComponent(selectedDept.name_en)}`}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold transition-colors"
                  >
                    <span>Browse Department Citizen Services</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/grievances"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white hover:bg-paper border border-slate-300 text-ink font-semibold transition-colors"
                  >
                    <span>Open 1100 Grievance Escalation</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                </div>
              </div>

              {/* Sticky Drawer Footer */}
              <div className="px-5 py-3.5 border-t border-slate-200 bg-paper flex items-center justify-between text-xs shrink-0">
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>CM Dashboard Audited</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDept(null)}
                  className="px-4 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-slate-400 text-ink font-semibold transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
            document.body
          )}
      </div>
    </AppShell>
  );
}
