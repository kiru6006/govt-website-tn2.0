"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Search,
  ExternalLink,
  Phone,
  Mail,
  ChevronRight,
  LayoutGrid,
  List,
  X,
  RotateCcw,
  Copy,
  Check,
  Layers,
  Globe,
  ShieldCheck,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import KolamPageHero from "@/components/ui/KolamPageHero";
import SearchableSelect from "@/components/ui/SearchableSelect";
import DEPARTMENTS_CATALOG from "@/data/departments_catalog.json";

type DeptTab = "all" | "leadership" | "portals";
type SortOrder = "recommended" | "services" | "alpha";

interface DepartmentInfo {
  id: string;
  name_en: string;
  name_ta: string;
  minister_en: string;
  minister_ta: string;
  secretary_en: string;
  secretary_ta: string;
  office: string;
  phone: string;
  email: string;
  service_count: number;
}

const DEPARTMENTS_DATA: DepartmentInfo[] = [
  {
    id: "DEP-REV",
    name_en: "Revenue and Disaster Management Department",
    name_ta: "வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை",
    minister_en: "Thiru K A. Sengottaiyan",
    minister_ta: "திரு. கே. ஏ. செங்கோட்டையன்",
    secretary_en: "Dr. P. Senthil Kumar, IAS (Principal Secretary)",
    secretary_ta: "முனைவர் பா. செந்தில்குமார், இ.ஆ.ப.",
    office: "Main Secretariat, Fort St. George, Chennai 600009",
    phone: "+91-44-25670845",
    email: "revsec@tn.gov.in",
    service_count: 32,
  },
  {
    id: "DEP-HWY",
    name_en: "Highways and Minor Ports Department",
    name_ta: "நெடுஞ்சாலைகள் மற்றும் சிறு துறைமுகங்கள் துறை",
    minister_en: "Thiru Aadhav Arjuna",
    minister_ta: "திரு. ஆதவ் அர்ஜுனா",
    secretary_en: "Dr. K. Gopal, IAS (Additional Chief Secretary)",
    secretary_ta: "முனைவர் கே. கோபால், இ.ஆ.ப.",
    office: "Secretariat, Fort St. George, Chennai 600009",
    phone: "+91-44-25671802",
    email: "hwaysec@tn.gov.in",
    service_count: 14,
  },
  {
    id: "DEP-PUB",
    name_en: "Public Department (General Administration)",
    name_ta: "பொதுத் துறை (தலைமைச் செயலகம்)",
    minister_en: "Thiru C. Joseph Vijay (Hon'ble Chief Minister)",
    minister_ta: "திரு. சி. ஜோசப் விஜய் (முதலமைச்சர்)",
    secretary_en: "Dr. M. Sai Kumar, IAS (Chief Secretary)",
    secretary_ta: "டாக்டர் எம். சாய்குமார், இ.ஆ.ப. (தலைமைச் செயலாளர்)",
    office: "Secretariat, Fort St. George, Chennai 600009",
    phone: "+91-44-25671555",
    email: "cs@tn.gov.in",
    service_count: 18,
  },
  {
    id: "DEP-IT",
    name_en: "Information Technology and Digital Services",
    name_ta: "தகவல் தொழில்நுட்பவியல் மற்றும் டிஜிட்டல் சேவைகள் துறை",
    minister_en: "Dr Kumar. R",
    minister_ta: "டாக்டர் குமார். ஆர்",
    secretary_en: "Dr. Kumar Jayant, IAS (Principal Secretary)",
    secretary_ta: "முனைவர் குமார் ஜெயந்த், இ.ஆ.ப.",
    office: "Secretariat, Fort St. George, Chennai 600009",
    phone: "+91-44-25670788",
    email: "itsec@tn.gov.in",
    service_count: 24,
  },
  {
    id: "DEP-AGR",
    name_en: "Agriculture and Farmers Welfare Department",
    name_ta: "வேளாண்மை மற்றும் உழவர் நலத்துறை",
    minister_en: "Thiru R. Vinoth",
    minister_ta: "திரு. ஆர். வினோத்",
    secretary_en: "Thiru Apoorva, IAS (Principal Secretary)",
    secretary_ta: "திருமதி. அபூர்வா, இ.ஆ.ப.",
    office: "Secretariat, Fort St. George, Chennai 600009",
    phone: "+91-44-25671345",
    email: "agrisec@tn.gov.in",
    service_count: 28,
  },
  {
    id: "DEP-SOC",
    name_en: "Social Welfare and Women Empowerment",
    name_ta: "சமூக நலம் மற்றும் மகளிர் உரிமைத் துறை",
    minister_en: "Tmt Jagadeshwari. K",
    minister_ta: "திருமதி ஜெகதீஸ்வரி. கே",
    secretary_en: "Tmt. Jayashree Muralidharan, IAS",
    secretary_ta: "திருமதி. ஜெயஸ்ரீ முரளிதரன், இ.ஆ.ப.",
    office: "Secretariat, Fort St. George, Chennai 600009",
    phone: "+91-44-25671600",
    email: "swsec@tn.gov.in",
    service_count: 22,
  },
];

const QUICK_CHIPS = [
  { id: "rev", query: "Revenue", label_en: "Revenue", label_ta: "வருவாய்" },
  { id: "it", query: "Information Technology", label_en: "IT & Digital", label_ta: "தகவல் தொழில்நுட்பம்" },
  { id: "agri", query: "Agriculture", label_en: "Agriculture", label_ta: "வேளாண்மை" },
  { id: "health", query: "Health", label_en: "Health", label_ta: "மக்கள் நல்வாழ்வு" },
  { id: "fin", query: "Finance", label_en: "Finance", label_ta: "நிதித் துறை" },
] as const;

export default function DepartmentsPage() {
  const [lang, setLang] = useState<"ta" | "en">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [activeTab, setActiveTab] = useState<DeptTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("recommended");
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredDepts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = DEPARTMENTS_DATA.filter(
      (dept) =>
        !q ||
        dept.id.toLowerCase().includes(q) ||
        dept.name_en.toLowerCase().includes(q) ||
        dept.name_ta.toLowerCase().includes(q) ||
        dept.minister_en.toLowerCase().includes(q) ||
        dept.minister_ta.toLowerCase().includes(q) ||
        dept.secretary_en.toLowerCase().includes(q)
    );

    if (sortOrder === "services") {
      return [...list].sort((a, b) => b.service_count - a.service_count);
    }
    if (sortOrder === "alpha") {
      return [...list].sort((a, b) => a.name_en.localeCompare(b.name_en));
    }
    return list;
  }, [searchQuery, sortOrder]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = DEPARTMENTS_CATALOG.filter(
      (d) => !q || d.name.toLowerCase().includes(q) || d.code.toLowerCase().includes(q)
    );
    if (sortOrder === "alpha") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [searchQuery, sortOrder]);

  const sortOptions = useMemo(
    () => [
      { value: "recommended", label: lang === "ta" ? "வரிசை: பரிந்துரை" : "Sort: Recommended" },
      { value: "services", label: lang === "ta" ? "அதிக சேவைகள் முதலில்" : "Sort: Most Services" },
      { value: "alpha", label: lang === "ta" ? "அகர வரிசை (A–Z)" : "Sort: Name (A–Z)" },
    ],
    [lang]
  );

  const totalCatalogServices = useMemo(
    () => DEPARTMENTS_DATA.reduce((sum, d) => sum + d.service_count, 0),
    []
  );

  const handleCopy = (key: string, val: string) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(val).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const navTabs: Array<{
    id: DeptTab;
    label_en: string;
    label_ta: string;
    icon: any;
    badge?: number;
  }> = [
    { id: "all", label_en: "All Directory", label_ta: "அனைத்து விவரம்", icon: Layers },
    {
      id: "leadership",
      label_en: "Leadership Profiles",
      label_ta: "தலைமைப் பதவிகள்",
      icon: Building2,
      badge: DEPARTMENTS_DATA.length,
    },
    {
      id: "portals",
      label_en: "42 Web Portals",
      label_ta: "42 துறை தளங்கள்",
      icon: Globe,
      badge: DEPARTMENTS_CATALOG.length,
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
          ariaLabel="Secretariat Departments Overview"
          breadcrumbs={[
            { label: lang === "ta" ? "முகப்பு" : "Home", href: "/" },
            { label: lang === "ta" ? "தலைமைச் செயலகத் துறைகள்" : "Departments" },
          ]}
          badgeText="Fort St. George Secretariat"
          eyebrow={
            lang === "ta"
              ? "தமிழ்நாடு அரசு நிர்வாக அமைப்பு"
              : "Secretariat & Web Profile Index"
          }
          title={
            lang === "ta"
              ? "அரசுத் துறைகள் & இணையதளங்கள்"
              : "Secretariat Departments & Portals"
          }
          subtitle={
            lang === "ta"
              ? "மாண்புமிகு அமைச்சர்கள், அரசு செயலாளர்கள் மற்றும் 42 அரசுத் துறைகளின் அதிகாரப்பூர்வ வலைத்தள இணைப்புகள்."
              : "Cabinet leadership, Principal Secretaries, Secretariat desk contacts, and all 42 verified official department web profiles."
          }
          stats={[
            {
              label: lang === "ta" ? "தலைமைச் செயலகத் துறைகள்" : "Secretariat Departments",
              value: 45,
              subtext: lang === "ta" ? "மாநில நிர்வாகம்" : "Constitutional Wings",
              accent: "marigold",
              subtextAccent: "emerald",
            },
            {
              label: lang === "ta" ? "அதிகாரப்பூர்வ துறை தளங்கள்" : "Verified Web Profiles",
              value: DEPARTMENTS_CATALOG.length,
              subtext: "tn.gov.in Catalog",
              accent: "white",
            },
            {
              label: lang === "ta" ? "தலைமை சுயவிவரங்கள்" : "Leadership Cards",
              value: DEPARTMENTS_DATA.length,
              subtext: lang === "ta" ? "அமைச்சர் & செயலாளர்" : "Ministers & Secretaries",
              accent: "white",
            },
            {
              label: lang === "ta" ? "முதன்மை சேவைகள்" : "Catalogued Services",
              value: `${totalCatalogServices}+`,
              subtext: lang === "ta" ? "நேரடி குடிமக்கள் சேவை" : "Statutory Charters",
              accent: "marigold",
            },
          ]}
        />

        {/* Sticky Command Bar */}
        <nav
          aria-label="Departments Views"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Department Views"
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
                            ? "bg-marigold text-brand-ink font-bold"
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

            {activeTab !== "portals" && (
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
            )}
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Filter Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === "ta"
                      ? "துறை, அமைச்சர், செயலாளர் அல்லது குறியீடு தேடுக..."
                      : "Search departments, Ministers, Secretaries, or codes (ITD, FIN)..."
                  }
                  className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm bg-paper focus:bg-white rounded-lg border border-slate-300 focus:border-brand text-ink placeholder:text-slate-400 focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear department search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-ink hover:bg-slate-100"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <SearchableSelect
                size="sm"
                menuAlign="right"
                value={sortOrder}
                onChange={(v) => setSortOrder(v as SortOrder)}
                ariaLabel={lang === "ta" ? "வரிசைப்படுத்து" : "Sort departments"}
                searchPlaceholder={lang === "ta" ? "வரிசை தேடுக..." : "Search sort option..."}
                emptyMessage={lang === "ta" ? "தேர்வு இல்லை" : "No sort option"}
                className="w-full sm:w-52 shrink-0"
                options={sortOptions}
              />
            </div>

            <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-slate-600 tabular-nums">
                {lang === "ta"
                  ? `${filteredDepts.length} தலைமைப் பதிவுகள் · ${filteredCatalog.length} வலைத்தளங்கள்`
                  : `${filteredDepts.length} leadership profiles · ${filteredCatalog.length} official portals`}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {!searchQuery ? (
                  <>
                    <span className="text-slate-400 text-[11px] font-medium mr-1">
                      {lang === "ta" ? "விரைவு வடிப்பான்:" : "Quick filter:"}
                    </span>
                    {QUICK_CHIPS.map((chip) => (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => setSearchQuery(chip.query)}
                        className="px-2.5 py-1 rounded-md bg-paper hover:bg-brand-50 text-slate-600 hover:text-brand border border-slate-200 hover:border-brand/30 text-[11px] font-semibold transition-colors"
                      >
                        {lang === "ta" ? chip.label_ta : chip.label_en}
                      </button>
                    ))}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-[11px] font-semibold transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{lang === "ta" ? "தேடலை அழி" : `Clear "${searchQuery}"`}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Leadership Section */}
          {activeTab !== "portals" && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-ink">
                  {lang === "ta" ? "முக்கிய தலைமைச் செயலகத் துறைகள்" : "Secretariat Leadership Profiles"}
                </h2>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {filteredDepts.length} / {DEPARTMENTS_DATA.length}
                </span>
              </div>

              {filteredDepts.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-xs text-slate-500">
                  {lang === "ta"
                    ? "பொருந்தும் தலைமைப் பதிவுகள் இல்லை. கீழே 42 துறைப் பட்டியலில் பார்க்கவும்."
                    : "No leadership cards match this filter — check the 42 Official Web Profiles section below."}
                </div>
              ) : viewMode === "card" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredDepts.map((dept) => {
                    const phoneKey = `${dept.id}-phone`;
                    const emailKey = `${dept.id}-email`;
                    return (
                      <article
                        key={dept.id}
                        className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 flex flex-col justify-between gap-3 card-lift group"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-brand-50 text-brand border border-brand/20">
                              {dept.id}
                            </span>
                            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 tabular-nums">
                              {dept.service_count} {lang === "ta" ? "சேவைகள்" : "Services"}
                            </span>
                          </div>

                          <h3 className="text-sm font-bold text-ink group-hover:text-brand leading-snug transition-colors">
                            {lang === "ta" ? dept.name_ta : dept.name_en}
                          </h3>

                          <div className="space-y-2 text-xs">
                            <div className="p-2.5 rounded-lg bg-paper border border-slate-100">
                              <span className="text-[11px] font-medium text-slate-500 block">
                                {lang === "ta" ? "துறை அமைச்சர்" : "Minister In-Charge"}
                              </span>
                              <span className="font-bold text-ink mt-0.5 block">
                                {lang === "ta" ? dept.minister_ta : dept.minister_en}
                              </span>
                            </div>
                            <div className="p-2.5 rounded-lg bg-paper border border-slate-100">
                              <span className="text-[11px] font-medium text-slate-500 block">
                                {lang === "ta" ? "அரசு செயலாளர்" : "Secretary to Government"}
                              </span>
                              <span className="font-bold text-ink mt-0.5 block">
                                {lang === "ta" ? dept.secretary_ta : dept.secretary_en}
                              </span>
                            </div>
                          </div>

                          <div className="bg-paper rounded-lg border border-slate-100 p-2.5 space-y-1.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <a
                                href={`tel:${dept.phone}`}
                                className="inline-flex items-center gap-1.5 font-mono text-ink hover:text-brand truncate"
                              >
                                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span>{dept.phone}</span>
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopy(phoneKey, dept.phone)}
                                aria-label={`Copy phone ${dept.phone}`}
                                className="p-1 rounded hover:bg-white text-slate-400 hover:text-brand"
                              >
                                {copiedKey === phoneKey ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <a
                                href={`mailto:${dept.email}`}
                                className="inline-flex items-center gap-1.5 font-mono text-ink hover:text-brand truncate"
                              >
                                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span className="truncate">{dept.email}</span>
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopy(emailKey, dept.email)}
                                aria-label={`Copy email ${dept.email}`}
                                className="p-1 rounded hover:bg-white text-slate-400 hover:text-brand"
                              >
                                {copiedKey === emailKey ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                          <Link
                            href={`/contact-directory?dept=${encodeURIComponent(dept.name_en.split(" ")[0])}`}
                            className="inline-flex items-center gap-1 font-bold text-brand hover:underline"
                          >
                            <span>{lang === "ta" ? "அதிகாரிகள்" : "Officers"}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href="/services"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold transition-colors"
                          >
                            <span>{lang === "ta" ? "சேவைகள்" : "Services"}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <div className="overflow-x-auto scroll-thin">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-paper border-b border-slate-200 text-slate-500 font-bold">
                          <th className="py-2.5 px-4">{lang === "ta" ? "துறை & குறியீடு" : "Department & Code"}</th>
                          <th className="py-2.5 px-3">{lang === "ta" ? "அமைச்சர்" : "Minister"}</th>
                          <th className="py-2.5 px-3">{lang === "ta" ? "செயலாளர்" : "Secretary"}</th>
                          <th className="py-2.5 px-3">{lang === "ta" ? "தொடர்பு" : "Desk Contact"}</th>
                          <th className="py-2.5 px-4 text-right">{lang === "ta" ? "செயல்" : "Links"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredDepts.map((dept) => (
                          <tr key={dept.id} className="hover:bg-paper transition-colors">
                            <td className="py-3 px-4 min-w-[220px]">
                              <div className="font-bold text-ink">
                                {lang === "ta" ? dept.name_ta : dept.name_en}
                              </div>
                              <div className="font-mono text-[11px] text-brand mt-0.5">
                                {dept.id} · {dept.service_count} services
                              </div>
                            </td>
                            <td className="py-3 px-3 text-ink font-medium">
                              {lang === "ta" ? dept.minister_ta : dept.minister_en}
                            </td>
                            <td className="py-3 px-3 text-slate-600">
                              {lang === "ta" ? dept.secretary_ta : dept.secretary_en}
                            </td>
                            <td className="py-3 px-3 font-mono text-ink whitespace-nowrap">
                              <div>{dept.phone}</div>
                              <div className="text-[11px] text-slate-500">{dept.email}</div>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <Link
                                href={`/contact-directory?dept=${encodeURIComponent(dept.name_en.split(" ")[0])}`}
                                className="px-2.5 py-1 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold transition-colors"
                              >
                                {lang === "ta" ? "அதிகாரிகள்" : "Officers"}
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* 42 Official Web Profiles Catalog */}
          {activeTab !== "leadership" && (
            <section className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-ink flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-brand" />
                    <span>
                      {lang === "ta"
                        ? "அரசுத் துறை அதிகாரப்பூர்வ வலைத்தளங்கள் (42)"
                        : "Official Government Department Web Profiles (42)"}
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "ta"
                      ? "தமிழ்நாடு அரசின் அனைத்து தலைமைச் செயலகத் துறைகளின் அதிகாரப்பூர்வ இணைப்புகள்"
                      : "Direct portals hosted under the official tn.gov.in domain registry."}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>tn.gov.in verified ({filteredCatalog.length})</span>
                </span>
              </div>

              {filteredCatalog.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center">
                  {lang === "ta" ? "துறை இணையதளங்கள் இல்லை." : "No matching department web profiles."}
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  {filteredCatalog.map((dept) => (
                    <a
                      key={dept.dep_id}
                      href={`https://www.tn.gov.in/dept_profile.php?dep_id=${dept.dep_id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 p-3 rounded-lg border border-slate-200 bg-paper hover:bg-brand-50 hover:border-brand text-ink hover:text-brand transition-colors group"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 group-hover:text-brand group-hover:border-brand/30 shrink-0">
                          {dept.code}
                        </span>
                        <span className="font-semibold truncate">{dept.name}</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand shrink-0" />
                    </a>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </AppShell>
  );
}
