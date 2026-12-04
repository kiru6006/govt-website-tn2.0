"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  FileText,
  Download,
  CheckCircle,
  AlertCircle,
  Calendar,
  Building,
  LayoutGrid,
  List,
  X,
  RotateCcw,
  Copy,
  Check,
  BookOpen,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import KolamPageHero from "@/components/ui/KolamPageHero";
import SearchableSelect from "@/components/ui/SearchableSelect";
import docsData from "@/data/documents.json";

type DocTab = "ALL" | "GO" | "POLICY" | "ACT";

const QUICK_CHIPS = [
  { id: "ocr", type: "ocr" as const, label_en: "OCR Indexed Only", label_ta: "OCR ஆவணங்கள்" },
  { id: "2026", year: "2026", label_en: "2026 Editions", label_ta: "2026 பதிப்புகள்" },
  { id: "demand21", query: "Demand No. 21", label_en: "Demand No. 21", label_ta: "கோரிக்கை எண் 21" },
] as const;

export default function DocumentsPage() {
  const [lang, setLang] = useState<"ta" | "en">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [activeTab, setActiveTab] = useState<DocTab>("ALL");
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState("ALL");
  const [selectedType, setSelectedType] = useState("ALL");
  const [onlyOcr, setOnlyOcr] = useState(false);
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return docsData.filter((doc) => {
      const matchesSearch =
        !q ||
        doc.subject_en.toLowerCase().includes(q) ||
        doc.subject_ta.toLowerCase().includes(q) ||
        doc.id.toLowerCase().includes(q) ||
        doc.dept_en.toLowerCase().includes(q) ||
        doc.dept_ta.toLowerCase().includes(q);
      const matchesYear = selectedYear === "ALL" || doc.year === selectedYear;
      const matchesType = selectedType === "ALL" || doc.type.includes(selectedType);
      const matchesOcr = !onlyOcr || doc.is_machine_readable;

      let matchesTab = true;
      if (activeTab === "GO") matchesTab = doc.type.includes("Government Order");
      else if (activeTab === "POLICY") matchesTab = doc.type.includes("Policy Note");
      else if (activeTab === "ACT") matchesTab = doc.type.includes("Act");

      return matchesSearch && matchesYear && matchesType && matchesOcr && matchesTab;
    });
  }, [search, selectedYear, selectedType, onlyOcr, activeTab]);

  const ocrCount = useMemo(
    () => docsData.filter((d) => d.is_machine_readable).length,
    []
  );

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedYear !== "ALL" ||
    selectedType !== "ALL" ||
    onlyOcr ||
    activeTab !== "ALL";

  const clearAllFilters = () => {
    setSearch("");
    setSelectedYear("ALL");
    setSelectedType("ALL");
    setOnlyOcr(false);
    setActiveTab("ALL");
  };

  const handleCopy = (id: string) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(id).catch(() => {});
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  const navTabs: Array<{
    id: DocTab;
    label_en: string;
    label_ta: string;
    icon: any;
    badge?: number;
  }> = [
    {
      id: "ALL",
      label_en: "All Publications",
      label_ta: "அனைத்து ஆவணங்கள்",
      icon: FileText,
      badge: docsData.length,
    },
    {
      id: "GO",
      label_en: "Government Orders",
      label_ta: "அரசாணைகள் (G.O.)",
      icon: BookOpen,
    },
    {
      id: "POLICY",
      label_en: "Policy Notes",
      label_ta: "கொள்கை விளக்கக் குறிப்பு",
      icon: FileText,
    },
    {
      id: "ACT",
      label_en: "Acts & Statutes",
      label_ta: "சட்டங்கள்",
      icon: CheckCircle,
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
        <KolamPageHero
          ariaLabel="Government Orders and Documents Repository"
          breadcrumbs={[
            { label: lang === "ta" ? "முகப்பு" : "Home", href: "/" },
            { label: lang === "ta" ? "அரசாணைகள்" : "Government Orders" },
          ]}
          badgeText="OCR Indexed GIGW Archive"
          eyebrow={
            lang === "ta"
              ? "அதிகாரப்பூர்வ அரசாணை & சட்டக் களஞ்சியம்"
              : "Gazette, G.O. & Policy Note Repository"
          }
          title={
            lang === "ta"
              ? "அரசு ஆணைகள் & ஆவணங்கள் களஞ்சியம்"
              : "Government Orders & Publications"
          }
          subtitle={
            lang === "ta"
              ? "டிஜிட்டல் ஆவணங்கள் தேடல் மற்றும் பதிவிறக்கம் (G.O. Ms, Gazettes, Policy Notes 2024–2026)."
              : "Searchable statutory Government Orders (G.O. Ms), Legislative Policy Notes, and State Acts with machine-readable OCR verification."
          }
          stats={[
            {
              label: lang === "ta" ? "மொத்த ஆவணங்கள்" : "Indexed Publications",
              value: docsData.length,
              subtext: lang === "ta" ? "அதிகாரப்பூர்வ ஆவணங்கள்" : "Official Releases",
              accent: "marigold",
              subtextAccent: "emerald",
            },
            {
              label: lang === "ta" ? "OCR எண்ணிம ஆவணம்" : "OCR Machine-Readable",
              value: ocrCount,
              subtext: `${Math.round((ocrCount / docsData.length) * 100)}% Searchable PDF`,
              accent: "white",
            },
            {
              label: lang === "ta" ? "சமீபத்திய பதிப்பு" : "Latest Edition",
              value: "2026",
              subtext: lang === "ta" ? "2024–2026 காப்பகம்" : "2024–2026 Archive",
              accent: "white",
            },
            {
              label: lang === "ta" ? "அணுகல் தரம்" : "Accessibility Compliance",
              value: "GIGW 3.0",
              subtext: lang === "ta" ? "நேரடி PDF பதிவிறக்கம்" : "Direct PDF Downloads",
              accent: "marigold",
            },
          ]}
        />

        {/* Sticky Command Bar */}
        <nav
          aria-label="Documents Views"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Document Categories"
              className="flex items-center gap-1.5 overflow-x-auto scroll-thin py-0.5"
            >
              {navTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-active={isActive ? "true" : undefined}
                    onClick={() => setActiveTab(tab.id)}
                    className={`tab-flat inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap border ${
                      isActive
                        ? "bg-brand-ink text-white border-brand-ink font-bold"
                        : "bg-white text-slate-700 border-slate-200 font-semibold hover:bg-slate-50 hover:text-ink hover:border-slate-300"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{lang === "ta" ? tab.label_ta : tab.label_en}</span>
                    {tab.badge !== undefined && (
                      <span
                        className={`font-mono text-[11px] leading-none px-1.5 py-0.5 rounded ${
                          isActive
                            ? "bg-white/15 text-marigold font-bold"
                            : "bg-paper text-slate-600 font-semibold"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center bg-paper p-0.5 rounded-lg border border-slate-200 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode("card")}
                aria-pressed={viewMode === "card"}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  viewMode === "card"
                    ? "bg-white text-brand border border-slate-200 font-bold"
                    : "text-slate-600 hover:text-ink border border-transparent"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{lang === "ta" ? "அட்டைகள்" : "Cards"}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  viewMode === "list"
                    ? "bg-white text-brand border border-slate-200 font-bold"
                    : "text-slate-600 hover:text-ink border border-transparent"
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>{lang === "ta" ? "பட்டியல்" : "Table"}</span>
              </button>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* Filter Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={
                    lang === "ta"
                      ? "கோரிக்கை எண் 21, அரசாணை எண், துறை தேடுக..."
                      : "Search by G.O. ID (TN-GO-...), subject, department, or Demand 21..."
                  }
                  className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm bg-paper focus:bg-white rounded-lg border border-slate-300 focus:border-brand text-ink placeholder:text-slate-400 focus:outline-none transition-colors"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear documents search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-ink hover:bg-slate-100"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full lg:w-auto shrink-0">
                <SearchableSelect
                  size="sm"
                  value={selectedYear}
                  onChange={setSelectedYear}
                  ariaLabel={lang === "ta" ? "ஆண்டைத் தேர்ந்தெடுக்கவும்" : "Filter by Year"}
                  searchPlaceholder={lang === "ta" ? "ஆண்டு தேடுக..." : "Search year..."}
                  emptyMessage={lang === "ta" ? "ஆண்டு இல்லை" : "No matching year"}
                  className="w-full sm:w-40"
                  options={[
                    { value: "ALL", label: lang === "ta" ? "அனைத்து ஆண்டுகள்" : "All Years" },
                    { value: "2026", label: "2026" },
                    { value: "2025", label: "2025" },
                    { value: "2024", label: "2024" },
                  ]}
                />

                <SearchableSelect
                  size="sm"
                  menuAlign="right"
                  value={selectedType}
                  onChange={setSelectedType}
                  ariaLabel={lang === "ta" ? "ஆவண வகையைத் தேர்ந்தெடுக்கவும்" : "Filter by Document Type"}
                  searchPlaceholder={lang === "ta" ? "ஆவண வகை தேடுக..." : "Search type..."}
                  emptyMessage={lang === "ta" ? "வகை இல்லை" : "No matching type"}
                  className="w-full sm:w-52"
                  options={[
                    { value: "ALL", label: lang === "ta" ? "அனைத்து ஆவண வகைகள்" : "All Document Types" },
                    { value: "Policy Note", label: "Policy Note" },
                    { value: "Government Order", label: "Government Order (G.O.)" },
                    { value: "Act", label: "Act / Statute" },
                  ]}
                />
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-slate-600 tabular-nums">
                {lang === "ta"
                  ? `${docsData.length} ஆவணங்களில் ${filtered.length} காட்டப்படுகின்றன`
                  : `Showing ${filtered.length} of ${docsData.length} publications`}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {!hasActiveFilters ? (
                  <>
                    <span className="text-slate-400 text-[11px] font-medium mr-1">
                      {lang === "ta" ? "விரைவு வடிப்பான்:" : "Quick filter:"}
                    </span>
                    {QUICK_CHIPS.map((chip) => (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => {
                          clearAllFilters();
                          if ("type" in chip && chip.type === "ocr") setOnlyOcr(true);
                          if ("year" in chip) setSelectedYear(chip.year);
                          if ("query" in chip) setSearch(chip.query);
                        }}
                        className="px-2.5 py-1 rounded-md bg-paper hover:bg-brand-50 text-slate-600 hover:text-brand border border-slate-200 hover:border-brand/30 text-[11px] font-semibold transition-colors"
                      >
                        {lang === "ta" ? chip.label_ta : chip.label_en}
                      </button>
                    ))}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-[11px] font-semibold transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{lang === "ta" ? "அனைத்தையும் அழி" : "Clear all"}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
              <h3 className="text-sm font-bold text-ink">
                {lang === "ta" ? "பொருந்தும் ஆவணங்கள் இல்லை" : "No matching documents found"}
              </h3>
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === "ta" ? "வடிப்பான்களை மீட்டமை" : "Reset filters"}</span>
              </button>
            </div>
          ) : viewMode === "card" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((doc) => (
                <article
                  key={doc.id}
                  className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 flex flex-col justify-between gap-3.5 card-lift group"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-brand-50 text-brand border border-brand/20">
                          {doc.id}
                        </span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-paper text-slate-600 border border-slate-200">
                          {doc.type}
                        </span>
                      </div>

                      {doc.is_machine_readable ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          <CheckCircle className="w-3 h-3" />
                          <span>OCR Indexed</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          <AlertCircle className="w-3 h-3" />
                          <span>Scanned</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-ink group-hover:text-brand leading-snug transition-colors">
                      {lang === "ta" ? doc.subject_ta : doc.subject_en}
                    </h3>

                    <div className="bg-paper rounded-lg border border-slate-100 p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5 min-w-0">
                        <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate font-medium">
                          {lang === "ta" ? doc.dept_ta : doc.dept_en}
                        </span>
                      </span>
                      <div className="flex items-center gap-3 font-mono text-[11px] shrink-0">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>{doc.date}</span>
                        </span>
                        <span className="font-bold text-ink">{doc.file_size}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(doc.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-brand transition-colors"
                    >
                      {copiedId === doc.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">{lang === "ta" ? "நகல்" : "Copied ID"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{lang === "ta" ? "குறியீடு நகல்" : "Copy Ref ID"}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold text-xs transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{lang === "ta" ? "பதிவிறக்கு (PDF)" : "Download PDF"}</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto scroll-thin">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-paper border-b border-slate-200 text-slate-500 font-bold">
                      <th className="py-2.5 px-4">{lang === "ta" ? "ஆவண எண்" : "Publication ID"}</th>
                      <th className="py-2.5 px-3">{lang === "ta" ? "பொருள் & துறை" : "Subject & Department"}</th>
                      <th className="py-2.5 px-3">{lang === "ta" ? "தேதி & அளவு" : "Date & Size"}</th>
                      <th className="py-2.5 px-3">{lang === "ta" ? "நிலை" : "Format"}</th>
                      <th className="py-2.5 px-4 text-right">{lang === "ta" ? "பதிவிறக்கம்" : "Action"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filtered.map((doc) => (
                      <tr key={doc.id} className="hover:bg-paper transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-brand whitespace-nowrap">
                          <div>{doc.id}</div>
                          <div className="text-[11px] font-sans text-slate-500">{doc.type}</div>
                        </td>
                        <td className="py-3 px-3 min-w-[260px]">
                          <div className="font-bold text-ink">
                            {lang === "ta" ? doc.subject_ta : doc.subject_en}
                          </div>
                          <div className="text-slate-500">
                            {lang === "ta" ? doc.dept_ta : doc.dept_en}
                          </div>
                        </td>
                        <td className="py-3 px-3 font-mono whitespace-nowrap">
                          <div className="text-ink">{doc.date}</div>
                          <div className="text-[11px] text-slate-500">{doc.file_size}</div>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          {doc.is_machine_readable ? (
                            <span className="font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                              OCR Indexed
                            </span>
                          ) : (
                            <span className="font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                              Scanned
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold transition-colors"
                          >
                            <Download className="w-3 h-3" />
                            <span>PDF</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
