"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Award,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  LayoutGrid,
  List,
  X,
  RotateCcw,
  Copy,
  Check,
  Building2,
  Users,
  Sparkles,
  FileText,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import KolamPageHero from "@/components/ui/KolamPageHero";
import SearchableSelect from "@/components/ui/SearchableSelect";
import schemesData from "@/data/schemes.json";

type SchemeTab = "ALL" | "women" | "education" | "health" | "agri" | "welfare";
type SortOrder = "recommended" | "alpha";

interface SchemeRecord {
  id: string;
  name_en: string;
  name_ta: string;
  category: string;
  category_ta?: string;
  dept_en: string;
  dept_ta: string;
  target_beneficiaries: string;
  eligibility: string;
  benefits: string;
  required_docs: string;
  application_method: string;
  official_url: string;
  responsible_office: string;
  status: string;
}

const SCHEMES = schemesData as SchemeRecord[];

const QUICK_FILTER_CHIPS = [
  { id: "dbt", query: "₹1,000", label_en: "₹1,000/mo DBT", label_ta: "₹1,000 மாதாந்திர உதவி" },
  { id: "women", category: "Women & Social Security", label_en: "Women Heads", label_ta: "பெண்கள் நலன்" },
  { id: "students", category: "Education & Youth", label_en: "Students", label_ta: "மாணவர்கள்" },
  { id: "health", query: "Free", label_en: "Free Healthcare", label_ta: "இலவச மருத்துவம்" },
  { id: "farmers", category: "Agriculture & Farmers Welfare", label_en: "Farmers", label_ta: "விவசாயிகள்" },
  { id: "seniors", category: "Social Welfare & Pensions", label_en: "Senior Citizens", label_ta: "முதியோர்" },
] as const;

export default function SchemesPage() {
  const [lang, setLang] = useState<"ta" | "en">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [activeTab, setActiveTab] = useState<SchemeTab>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedDept, setSelectedDept] = useState("ALL");
  const [sortOrder, setSortOrder] = useState<SortOrder>("recommended");
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Support homepage Life Situation hash links (#students, #farmers, #women, #seniors, #disability)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (hash === "students") {
      setActiveTab("education");
      setSelectedCategory("Education & Youth");
    } else if (hash === "farmers") {
      setActiveTab("agri");
      setSelectedCategory("Agriculture & Farmers Welfare");
    } else if (hash === "women") {
      setActiveTab("women");
      setSelectedCategory("Women & Social Security");
    } else if (hash === "seniors") {
      setActiveTab("welfare");
      setSelectedCategory("Social Welfare & Pensions");
    } else if (hash === "disability") {
      setSearchQuery("Pension");
    }
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(SCHEMES.map((s) => s.category))).sort(),
    []
  );

  const departments = useMemo(
    () => Array.from(new Set(SCHEMES.map((s) => s.dept_en))).sort(),
    []
  );

  const categoryOptions = useMemo(
    () => [
      {
        value: "ALL",
        label: lang === "ta" ? "அனைத்து பிரிவுகள்" : "All Categories",
        badge: String(SCHEMES.length),
      },
      ...categories.map((cat) => ({
        value: cat,
        label: cat,
        keywords: cat,
      })),
    ],
    [categories, lang]
  );

  const departmentOptions = useMemo(
    () => [
      { value: "ALL", label: lang === "ta" ? "அனைத்து துறைகள்" : "All Departments" },
      ...departments.map((d) => ({ value: d, label: d, keywords: d })),
    ],
    [departments, lang]
  );

  const sortOptions = useMemo(
    () => [
      { value: "recommended", label: lang === "ta" ? "வரிசை: முதன்மை திட்டங்கள்" : "Sort: Flagship Priority" },
      { value: "alpha", label: lang === "ta" ? "அகர வரிசை (A–Z)" : "Sort: Name (A–Z)" },
    ],
    [lang]
  );

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SCHEMES.filter((sch) => {
      const matchesSearch =
        !q ||
        sch.id.toLowerCase().includes(q) ||
        sch.name_en.toLowerCase().includes(q) ||
        sch.name_ta.toLowerCase().includes(q) ||
        sch.dept_en.toLowerCase().includes(q) ||
        sch.dept_ta.toLowerCase().includes(q) ||
        sch.benefits.toLowerCase().includes(q) ||
        sch.eligibility.toLowerCase().includes(q) ||
        sch.target_beneficiaries.toLowerCase().includes(q);

      const matchesCat = selectedCategory === "ALL" || sch.category === selectedCategory;
      const matchesDept = selectedDept === "ALL" || sch.dept_en === selectedDept;

      let matchesTab = true;
      if (activeTab === "women") matchesTab = sch.category.includes("Women");
      else if (activeTab === "education")
        matchesTab = sch.category.includes("Education") || sch.category.includes("Employment");
      else if (activeTab === "health") matchesTab = sch.category.includes("Health");
      else if (activeTab === "agri") matchesTab = sch.category.includes("Agriculture");
      else if (activeTab === "welfare") matchesTab = sch.category.includes("Social Welfare");

      return matchesSearch && matchesCat && matchesDept && matchesTab;
    });

    if (sortOrder === "alpha") {
      return [...list].sort((a, b) => a.name_en.localeCompare(b.name_en));
    }
    return list;
  }, [searchQuery, selectedCategory, selectedDept, activeTab, sortOrder]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "ALL" ||
    selectedDept !== "ALL" ||
    activeTab !== "ALL";

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("ALL");
    setSelectedDept("ALL");
    setActiveTab("ALL");
  };

  const handleTabSelect = (tab: SchemeTab) => {
    setActiveTab(tab);
    if (tab === "ALL") {
      setSelectedCategory("ALL");
    }
  };

  const handleCopyId = (id: string) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(id).catch(() => {});
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  const dbtCount = useMemo(
    () => SCHEMES.filter((s) => s.benefits.includes("₹") || s.benefits.includes("100%")).length,
    []
  );

  const navTabs: Array<{
    id: SchemeTab;
    label_en: string;
    label_ta: string;
    icon: any;
    badge?: number;
  }> = [
    {
      id: "ALL",
      label_en: "All Schemes",
      label_ta: "அனைத்து திட்டங்கள்",
      icon: Award,
      badge: SCHEMES.length,
    },
    { id: "women", label_en: "Women & Security", label_ta: "மகளிர் நலம்", icon: Users },
    { id: "education", label_en: "Education & Youth", label_ta: "கல்வி & திறன்", icon: Sparkles },
    { id: "health", label_en: "Healthcare", label_ta: "மருத்துவம்", icon: ShieldCheck },
    { id: "agri", label_en: "Agriculture", label_ta: "வேளாண்மை", icon: Building2 },
    { id: "welfare", label_en: "Pensions", label_ta: "ஓய்வூதியம்", icon: FileText },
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
          ariaLabel="Welfare Schemes Overview"
          breadcrumbs={[
            { label: lang === "ta" ? "முகப்பு" : "Home", href: "/" },
            { label: lang === "ta" ? "திட்டங்கள் & பயன்கள்" : "Schemes & Benefits" },
          ]}
          badgeText="DBT & Welfare Charter 2026"
          eyebrow={
            lang === "ta"
              ? "தமிழ்நாடு அரசு சமூகப் பாதுகாப்பு & நலத்திட்டங்கள்"
              : "Welfare Entitlements & DBT Gateways"
          }
          title={
            lang === "ta"
              ? "அரசு நலத்திட்டங்கள் & பயன்கள் 2.0"
              : "Government Schemes & Welfare Benefits"
          }
          subtitle={
            lang === "ta"
              ? "மகளிர், மாணவர்கள், விவசாயிகள், நோயாளிகள் மற்றும் முதியோர்களுக்கான தகுதி வரம்பு, ஆவணங்கள் மற்றும் விண்ணப்ப இணைப்புகள்."
              : "Verified flagship schemes with direct cash benefits, eligibility thresholds, document checklists, and official department portals."
          }
          stats={[
            {
              label: lang === "ta" ? "செயலில் உள்ள திட்டங்கள்" : "Active Flagship Schemes",
              value: SCHEMES.length,
              subtext: lang === "ta" ? "100% சரிபார்க்கப்பட்டது" : "All Active Status",
              accent: "marigold",
              subtextAccent: "emerald",
            },
            {
              label: lang === "ta" ? "நலத்திட்டப் பிரிவுகள்" : "Welfare Categories",
              value: categories.length,
              subtext: lang === "ta" ? "வாழ்க்கை நிலை வாரியாக" : "Life-Stage Coverage",
              accent: "white",
            },
            {
              label: lang === "ta" ? "நேரடி பணப்பயன் / மானியம்" : "Direct Benefit / Subsidy",
              value: dbtCount,
              subtext: lang === "ta" ? "வங்கி வரவு & 100% மானியம்" : "DBT & 100% Subsidy",
              accent: "white",
            },
            {
              label: lang === "ta" ? "செயலாக்கத் துறைகள்" : "Implementing Depts",
              value: departments.length,
              subtext: lang === "ta" ? "மாநில அளவில்" : "Statewide Administration",
              accent: "marigold",
            },
          ]}
        />

        {/* Sticky Unified .tab-flat Command Bar */}
        <nav
          aria-label="Schemes Views"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Scheme Categories"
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
                    onClick={() => handleTabSelect(tab.id)}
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

        {/* Workspace Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* Filter Command Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === "ta"
                      ? "திட்டப் பெயர், துறை, பயன்கள், தகுதி தேடுக..."
                      : "Search by scheme name, benefit (₹1,000), eligibility, department, or SCH ID..."
                  }
                  aria-label={lang === "ta" ? "திட்டங்கள் தேடல்" : "Search welfare schemes"}
                  className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm bg-paper focus:bg-white rounded-lg border border-slate-300 focus:border-brand text-ink placeholder:text-slate-400 focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear scheme search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-ink hover:bg-slate-100"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full lg:w-auto shrink-0">
                <SearchableSelect
                  size="sm"
                  value={selectedCategory}
                  onChange={(val) => {
                    setSelectedCategory(val);
                    setActiveTab("ALL");
                  }}
                  ariaLabel={lang === "ta" ? "பிரிவைத் தேர்ந்தெடுக்கவும்" : "Filter by Category"}
                  searchPlaceholder={lang === "ta" ? "பிரிவு தேடுக..." : "Search category..."}
                  emptyMessage={lang === "ta" ? "பிரிவு இல்லை" : "No matching category"}
                  className="w-full sm:w-48"
                  options={categoryOptions}
                />

                <SearchableSelect
                  size="sm"
                  value={selectedDept}
                  onChange={setSelectedDept}
                  ariaLabel={lang === "ta" ? "துறையைத் தேர்ந்தெடுக்கவும்" : "Filter by Department"}
                  searchPlaceholder={lang === "ta" ? "துறை தேடுக..." : "Search department..."}
                  emptyMessage={lang === "ta" ? "துறை இல்லை" : "No matching department"}
                  className="w-full sm:w-48"
                  options={departmentOptions}
                />

                <SearchableSelect
                  size="sm"
                  menuAlign="right"
                  value={sortOrder}
                  onChange={(v) => setSortOrder(v as SortOrder)}
                  ariaLabel={lang === "ta" ? "வரிசைப்படுத்து" : "Sort schemes"}
                  searchPlaceholder={lang === "ta" ? "வரிசை தேடுக..." : "Search sort option..."}
                  emptyMessage={lang === "ta" ? "தேர்வு இல்லை" : "No sort option"}
                  className="w-full sm:w-48"
                  options={sortOptions}
                />
              </div>
            </div>

            {/* Live Count & Quick / Active Filter Chips */}
            <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-slate-600 tabular-nums">
                {lang === "ta"
                  ? `${SCHEMES.length} திட்டங்களில் ${filteredSchemes.length} காட்டப்படுகின்றன`
                  : `Showing ${filteredSchemes.length} of ${SCHEMES.length} schemes`}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {!hasActiveFilters ? (
                  <>
                    <span className="text-slate-400 text-[11px] font-medium mr-1">
                      {lang === "ta" ? "விரைவு வடிப்பான்:" : "Quick filter:"}
                    </span>
                    {QUICK_FILTER_CHIPS.map((chip) => (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => {
                          clearAllFilters();
                          if ("query" in chip) setSearchQuery(chip.query);
                          if ("category" in chip) setSelectedCategory(chip.category);
                        }}
                        className="px-2.5 py-1 rounded-md bg-paper hover:bg-brand-50 text-slate-600 hover:text-brand border border-slate-200 hover:border-brand/30 text-[11px] font-semibold transition-colors"
                      >
                        {lang === "ta" ? chip.label_ta : chip.label_en}
                      </button>
                    ))}
                  </>
                ) : (
                  <>
                    {searchQuery.trim() && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-50 text-brand border border-brand/25 text-[11px] font-semibold"
                      >
                        <span>"{searchQuery.trim()}"</span>
                        <X className="w-3 h-3" />
                      </button>
                    )}
                    {selectedCategory !== "ALL" && (
                      <button
                        type="button"
                        onClick={() => setSelectedCategory("ALL")}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-50 text-brand border border-brand/25 text-[11px] font-semibold"
                      >
                        <span>{selectedCategory}</span>
                        <X className="w-3 h-3" />
                      </button>
                    )}
                    {selectedDept !== "ALL" && (
                      <button
                        type="button"
                        onClick={() => setSelectedDept("ALL")}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-50 text-brand border border-brand/25 text-[11px] font-semibold"
                      >
                        <span>{selectedDept}</span>
                        <X className="w-3 h-3" />
                      </button>
                    )}
                    {activeTab !== "ALL" && (
                      <button
                        type="button"
                        onClick={() => setActiveTab("ALL")}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-50 text-brand border border-brand/25 text-[11px] font-semibold"
                      >
                        <span>{navTabs.find((t) => t.id === activeTab)?.label_en}</span>
                        <X className="w-3 h-3" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-[11px] font-semibold transition-colors"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{lang === "ta" ? "அனைத்தையும் அழி" : "Clear all"}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Empty State vs Cards vs Table */}
          {filteredSchemes.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
              <div className="w-11 h-11 rounded-xl bg-paper border border-slate-200 mx-auto flex items-center justify-center text-slate-400">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-ink">
                {lang === "ta" ? "பொருந்தும் திட்டங்கள் இல்லை" : "No matching schemes found"}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {lang === "ta"
                  ? "தேடல் சொல் அல்லது பிரிவு/துறை வடிப்பான்களை மாற்றி முயற்சிக்கவும்."
                  : "Try clearing one of the category or department filters to view active schemes."}
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === "ta" ? "அனைத்து வடிப்பான்களையும் மீட்டமை" : "Reset all filters"}</span>
              </button>
            </div>
          ) : viewMode === "card" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSchemes.map((sch) => (
                <article
                  key={sch.id}
                  className="bg-white rounded-xl border border-slate-200 hover:border-brand p-5 flex flex-col justify-between gap-3.5 card-lift group"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-brand-50 text-brand border border-brand/20">
                        {lang === "ta" ? sch.category_ta || sch.category : sch.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        <ShieldCheck className="w-3 h-3" />
                        <span>{sch.status}</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-ink group-hover:text-brand text-base leading-snug transition-colors">
                        {lang === "ta" ? sch.name_ta : sch.name_en}
                      </h3>
                      <p className="text-xs font-medium text-slate-500 mt-1 flex items-center gap-1.5 truncate">
                        <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{lang === "ta" ? sch.dept_ta : sch.dept_en}</span>
                      </p>
                    </div>

                    {/* Key Benefit Highlight */}
                    <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                      <span className="text-[11px] font-bold tracking-wider text-emerald-800 block mb-0.5">
                        {lang === "ta" ? "வழங்கப்படும் பயன்" : "Key Benefit"}
                      </span>
                      <p className="text-xs font-bold text-emerald-800 leading-relaxed">
                        {sch.benefits}
                      </p>
                    </div>

                    {/* Inset Eligibility & Docs Plate */}
                    <div className="bg-paper rounded-lg border border-slate-100 p-3 space-y-1.5 text-xs">
                      <p className="text-ink leading-relaxed">
                        <strong className="text-slate-600 font-semibold">
                          {lang === "ta" ? "தகுதி: " : "Eligibility: "}
                        </strong>
                        {sch.eligibility}
                      </p>
                      <p className="text-slate-600 leading-relaxed">
                        <strong className="text-slate-600 font-semibold">
                          {lang === "ta" ? "ஆவணங்கள்: " : "Documents: "}
                        </strong>
                        {sch.required_docs}
                      </p>
                      <p className="text-slate-500 leading-relaxed truncate">
                        <strong className="text-slate-600 font-semibold">
                          {lang === "ta" ? "முறை: " : "Channel: "}
                        </strong>
                        {sch.application_method}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="inline-flex items-center gap-1.5 min-w-0">
                      <span className="font-mono text-[11px] text-slate-400">{sch.id}</span>
                      <button
                        type="button"
                        onClick={() => handleCopyId(sch.id)}
                        aria-label={`Copy ${sch.id}`}
                        className="p-1 rounded hover:bg-paper text-slate-400 hover:text-brand transition-colors"
                      >
                        {copiedId === sch.id ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                      <span className="text-[11px] text-slate-500 truncate max-w-[180px]">
                        {sch.responsible_office.split(",")[0]}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <Link
                        href={`/contact-directory?department=${encodeURIComponent(sch.dept_en.split("&")[0].trim())}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-paper hover:bg-brand-50 text-ink hover:text-brand border border-slate-200 font-bold transition-colors"
                      >
                        <span>{lang === "ta" ? "அதிகாரி" : "Officer"}</span>
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                      <a
                        href={sch.official_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold transition-colors"
                      >
                        <span>{lang === "ta" ? "விண்ணப்பி" : "Apply"}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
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
                      <th className="py-2.5 px-4">{lang === "ta" ? "திட்டம் & குறியீடு" : "Scheme & ID"}</th>
                      <th className="py-2.5 px-3">{lang === "ta" ? "பிரிவு & துறை" : "Category & Department"}</th>
                      <th className="py-2.5 px-3">{lang === "ta" ? "முக்கிய பயன்" : "Key Benefit"}</th>
                      <th className="py-2.5 px-4 text-right">{lang === "ta" ? "செயல்" : "Actions"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredSchemes.map((sch) => (
                      <tr key={sch.id} className="hover:bg-paper transition-colors">
                        <td className="py-3 px-4 min-w-[240px]">
                          <div className="font-bold text-ink">
                            {lang === "ta" ? sch.name_ta : sch.name_en}
                          </div>
                          <div className="font-mono text-[11px] text-slate-400 mt-0.5">{sch.id}</div>
                        </td>
                        <td className="py-3 px-3 min-w-[200px]">
                          <span className="font-semibold text-brand block">
                            {lang === "ta" ? sch.category_ta || sch.category : sch.category}
                          </span>
                          <span className="text-slate-500">
                            {lang === "ta" ? sch.dept_ta : sch.dept_en}
                          </span>
                        </td>
                        <td className="py-3 px-3 min-w-[260px] text-ink font-medium">
                          {sch.benefits}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <Link
                              href={`/contact-directory?department=${encodeURIComponent(sch.dept_en.split("&")[0].trim())}`}
                              className="px-2.5 py-1 rounded-lg bg-white hover:bg-brand-50 text-ink hover:text-brand border border-slate-200 font-bold transition-colors"
                            >
                              {lang === "ta" ? "அதிகாரி" : "Officer"}
                            </Link>
                            <a
                              href={sch.official_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold transition-colors"
                            >
                              <span>{lang === "ta" ? "விண்ணப்பி" : "Apply"}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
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
