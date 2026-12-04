"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  FileText,
  Award,
  Users,
  MapPin,
  ChevronRight,
  LayoutGrid,
  List,
  X,
  RotateCcw,
  Layers,
  ExternalLink,
} from "lucide-react";
import servicesData from "@/data/services.json";
import schemesData from "@/data/schemes.json";
import documentsData from "@/data/documents.json";
import contactsData from "@/data/contacts.json";
import { TN_DISTRICTS_LIST } from "@/data/navigation";
import AppShell from "@/components/layout/AppShell";
import KolamPageHero from "@/components/ui/KolamPageHero";

type SearchScope = "ALL" | "SERVICE" | "SCHEME" | "DOCUMENT" | "CONTACT" | "DISTRICT";

const QUICK_QUERY_CHIPS = [
  "Community Certificate",
  "Patta",
  "Collector",
  "Pudhumai Penn",
  "Demand 21",
] as const;

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [lang, setLang] = useState<"ta" | "en">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<SearchScope>("ALL");
  const [viewMode, setViewMode] = useState<"card" | "list">("card");

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  const q = query.trim().toLowerCase();

  const matchedServices = useMemo(
    () =>
      servicesData.filter(
        (s) =>
          !q ||
          s.title_en.toLowerCase().includes(q) ||
          s.title_ta.toLowerCase().includes(q) ||
          s.dept_en.toLowerCase().includes(q) ||
          s.items.some((item) => item.toLowerCase().includes(q))
      ),
    [q]
  );

  const matchedSchemes = useMemo(
    () =>
      schemesData.filter(
        (sch) =>
          !q ||
          sch.name_en.toLowerCase().includes(q) ||
          sch.name_ta.toLowerCase().includes(q) ||
          sch.benefits.toLowerCase().includes(q) ||
          sch.dept_en.toLowerCase().includes(q)
      ),
    [q]
  );

  const matchedDocs = useMemo(
    () =>
      documentsData.filter(
        (doc) =>
          !q ||
          doc.id.toLowerCase().includes(q) ||
          doc.subject_en.toLowerCase().includes(q) ||
          doc.subject_ta.toLowerCase().includes(q) ||
          doc.dept_en.toLowerCase().includes(q)
      ),
    [q]
  );

  const matchedContacts = useMemo(
    () =>
      contactsData.officials.filter(
        (off) =>
          !q ||
          off.name_en.toLowerCase().includes(q) ||
          off.name_ta.toLowerCase().includes(q) ||
          off.designation_en.toLowerCase().includes(q) ||
          off.department_en.toLowerCase().includes(q) ||
          off.district_en.toLowerCase().includes(q)
      ),
    [q]
  );

  const matchedDistricts = useMemo(
    () =>
      TN_DISTRICTS_LIST.filter(
        (dist) =>
          !q ||
          dist.name_en.toLowerCase().includes(q) ||
          dist.name_ta.toLowerCase().includes(q) ||
          dist.hq_en.toLowerCase().includes(q) ||
          dist.id.toLowerCase().includes(q)
      ),
    [q]
  );

  const totalResults =
    matchedServices.length +
    matchedSchemes.length +
    matchedDocs.length +
    matchedContacts.length +
    matchedDistricts.length;

  const scopeTabs: Array<{
    id: SearchScope;
    label_en: string;
    label_ta: string;
    icon: any;
    count: number;
  }> = [
    { id: "ALL", label_en: "All Results", label_ta: "அனைத்தும்", icon: Layers, count: totalResults },
    {
      id: "SERVICE",
      label_en: "Services",
      label_ta: "சேவைகள்",
      icon: FileText,
      count: matchedServices.length,
    },
    {
      id: "SCHEME",
      label_en: "Schemes",
      label_ta: "திட்டங்கள்",
      icon: Award,
      count: matchedSchemes.length,
    },
    {
      id: "DOCUMENT",
      label_en: "Orders",
      label_ta: "அரசாணைகள்",
      icon: FileText,
      count: matchedDocs.length,
    },
    {
      id: "CONTACT",
      label_en: "Contacts",
      label_ta: "அதிகாரிகள்",
      icon: Users,
      count: matchedContacts.length,
    },
    {
      id: "DISTRICT",
      label_en: "Districts",
      label_ta: "மாவட்டங்கள்",
      icon: MapPin,
      count: matchedDistricts.length,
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
          ariaLabel="Unified Citizen Search"
          breadcrumbs={[
            { label: lang === "ta" ? "முகப்பு" : "Home", href: "/" },
            { label: lang === "ta" ? "ஒருங்கிணைந்த தேடல்" : "Unified Search" },
          ]}
          badgeText="5 Master Datasets Indexed"
          eyebrow={
            lang === "ta"
              ? "சேவைகள் · திட்டங்கள் · அரசாணைகள் · அதிகாரிகள்"
              : "Federated Search Across Official Registries"
          }
          title={
            lang === "ta"
              ? "ஒருங்கிணைந்த அரசுத் தேடல் 2.0"
              : "Unified Citizen Search"
          }
          subtitle={
            lang === "ta"
              ? "சேவைகள், நலத்திட்டங்கள், அரசாணைகள், அரசு அதிகாரிகள் மற்றும் 38 மாவட்டங்களை ஒரே இடத்தில் தேடுங்கள்."
              : "Instant federated discovery across statutory service charters, flagship schemes, G.O. archives, officials, and all 38 districts."
          }
          stats={[
            {
              label: lang === "ta" ? "மொத்த பொருத்தங்கள்" : "Total Matches",
              value: totalResults,
              subtext: q ? `Query: "${query.trim()}"` : "Full Portal Index",
              accent: "marigold",
              subtextAccent: "emerald",
            },
            {
              label: lang === "ta" ? "சேவைகள் & திட்டங்கள்" : "Charters & Schemes",
              value: matchedServices.length + matchedSchemes.length,
              subtext: "Statutory & Welfare",
              accent: "white",
            },
            {
              label: lang === "ta" ? "அதிகாரிகள் தொடர்பு" : "Matched Officials",
              value: matchedContacts.length,
              subtext: "Directory Entries",
              accent: "white",
            },
            {
              label: lang === "ta" ? "ஆவணங்கள் & மாவட்டங்கள்" : "G.O.s & Districts",
              value: matchedDocs.length + matchedDistricts.length,
              subtext: "Publications & 38 Collectorates",
              accent: "marigold",
            },
          ]}
        />

        {/* Sticky Scope Bar */}
        <nav
          aria-label="Search Scope Tabs"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Search Dataset Filters"
              className="flex items-center gap-1.5 overflow-x-auto scroll-thin py-0.5"
            >
              {scopeTabs.map((tab) => {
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
                    <span
                      className={`font-mono text-[11px] leading-none px-1.5 py-0.5 rounded ${
                        isActive
                          ? "bg-marigold text-brand-ink font-bold"
                          : "bg-paper text-slate-600 font-semibold"
                      }`}
                    >
                      {tab.count}
                    </span>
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
                <span>{lang === "ta" ? "பட்டியல்" : "List"}</span>
              </button>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* Search Input & Quick Suggestions */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "ta"
                    ? "சாதிச் சான்றிதழ், உதவித்தொகை, அரசாணை எண், மாவட்ட ஆட்சியர்..."
                    : "Search anything: Community Certificate, Patta, Pudhumai Penn, Collector, Demand 21..."
                }
                className="w-full pl-9 pr-9 py-2.5 text-xs sm:text-sm bg-paper focus:bg-white rounded-lg border border-slate-300 focus:border-brand text-ink placeholder:text-slate-400 focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-ink hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-slate-400 text-[11px] font-medium mr-1">
                  {lang === "ta" ? "பிரபல தேடல்கள்:" : "Popular queries:"}
                </span>
                {QUICK_QUERY_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors ${
                      query.toLowerCase() === chip.toLowerCase()
                        ? "bg-brand-50 text-brand border-brand/30"
                        : "bg-paper hover:bg-brand-50 text-slate-600 hover:text-brand border-slate-200"
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {(query || activeTab !== "ALL") && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveTab("ALL");
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-paper text-ink border border-slate-300 text-[11px] font-semibold"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{lang === "ta" ? "மீட்டமை" : "Reset search"}</span>
                </button>
              )}
            </div>
          </div>

          {totalResults === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
              <h3 className="text-sm font-bold text-ink">
                {lang === "ta" ? "முடிவுகள் எதுவும் இல்லை" : `No matches found for "${query}"`}
              </h3>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === "ta" ? "அனைத்தையும் காண்க" : "Show all records"}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Services */}
              {(activeTab === "ALL" || activeTab === "SERVICE") && matchedServices.length > 0 && (
                <section className="space-y-3">
                  <h2 className="text-sm font-bold text-ink flex items-center justify-between">
                    <span>{lang === "ta" ? "அரசு சேவைகள்" : "Citizen Services"}</span>
                    <span className="font-mono text-xs text-slate-500">
                      {matchedServices.length}
                    </span>
                  </h2>
                  <div
                    className={
                      viewMode === "card"
                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5"
                        : "grid grid-cols-1 lg:grid-cols-2 gap-3"
                    }
                  >
                    {matchedServices.map((srv) => (
                      <div
                        key={srv.id}
                        className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 flex flex-col justify-between gap-2.5 card-lift group"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs mb-1.5">
                            <span className="font-mono font-bold text-[11px] bg-brand-50 text-brand border border-brand/20 px-2 py-0.5 rounded">
                              {srv.id}
                            </span>
                            <span className="font-bold text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                              SLA: {srv.sla}
                            </span>
                          </div>
                          <h3 className="text-sm font-bold text-ink group-hover:text-brand truncate transition-colors">
                            {lang === "ta" ? srv.title_ta : srv.title_en}
                          </h3>
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {lang === "ta" ? srv.dept_ta : srv.dept_en}
                          </p>
                        </div>
                        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                          <span className="font-mono text-ink font-bold">{srv.fee}</span>
                          <Link
                            href={`/services/${srv.id}`}
                            className="inline-flex items-center gap-1 font-bold text-brand hover:underline"
                          >
                            <span>{lang === "ta" ? "விவரம்" : "Open Charter"}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Schemes */}
              {(activeTab === "ALL" || activeTab === "SCHEME") && matchedSchemes.length > 0 && (
                <section className="space-y-3">
                  <h2 className="text-sm font-bold text-ink flex items-center justify-between">
                    <span>{lang === "ta" ? "அரசு திட்டங்கள்" : "Government Schemes"}</span>
                    <span className="font-mono text-xs text-slate-500">{matchedSchemes.length}</span>
                  </h2>
                  <div
                    className={
                      viewMode === "card"
                        ? "grid grid-cols-1 md:grid-cols-2 gap-3.5"
                        : "grid grid-cols-1 lg:grid-cols-2 gap-3"
                    }
                  >
                    {matchedSchemes.map((sch) => (
                      <div
                        key={sch.id}
                        className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 flex items-center justify-between gap-3 card-lift group"
                      >
                        <div className="min-w-0 flex-1">
                          <span className="text-[11px] font-bold bg-brand-50 text-brand border border-brand/20 px-2 py-0.5 rounded inline-block">
                            {sch.category}
                          </span>
                          <h3 className="text-sm font-bold text-ink group-hover:text-brand truncate mt-1.5">
                            {lang === "ta" ? sch.name_ta : sch.name_en}
                          </h3>
                          <p className="text-xs text-slate-500 truncate mt-0.5">{sch.benefits}</p>
                        </div>
                        <a
                          href={sch.official_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold shrink-0"
                        >
                          <span>{lang === "ta" ? "விண்ணப்பி" : "Apply"}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Documents */}
              {(activeTab === "ALL" || activeTab === "DOCUMENT") && matchedDocs.length > 0 && (
                <section className="space-y-3">
                  <h2 className="text-sm font-bold text-ink flex items-center justify-between">
                    <span>{lang === "ta" ? "அரசாணைகள்" : "Government Orders"}</span>
                    <span className="font-mono text-xs text-slate-500">{matchedDocs.length}</span>
                  </h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    {matchedDocs.map((doc) => (
                      <div
                        key={doc.id}
                        className="bg-white rounded-xl border border-slate-200 hover:border-brand p-3.5 flex items-center justify-between gap-3 card-lift group"
                      >
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-[11px] font-bold text-brand bg-brand-50 border border-brand/20 px-2 py-0.5 rounded inline-block">
                            {doc.id}
                          </span>
                          <h3 className="text-sm font-bold text-ink group-hover:text-brand truncate mt-1">
                            {lang === "ta" ? doc.subject_ta : doc.subject_en}
                          </h3>
                          <p className="text-xs text-slate-500 truncate">
                            {doc.dept_en} · {doc.date}
                          </p>
                        </div>
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold shrink-0"
                        >
                          PDF
                        </a>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Contacts */}
              {(activeTab === "ALL" || activeTab === "CONTACT") && matchedContacts.length > 0 && (
                <section className="space-y-3">
                  <h2 className="text-sm font-bold text-ink flex items-center justify-between">
                    <span>{lang === "ta" ? "அதிகாரிகள் தொடர்பு" : "Government Contacts"}</span>
                    <span className="font-mono text-xs text-slate-500">
                      {matchedContacts.length}
                    </span>
                  </h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    {matchedContacts.slice(0, 20).map((off) => (
                      <div
                        key={off.id}
                        className="bg-white rounded-xl border border-slate-200 hover:border-brand p-3.5 flex items-center justify-between gap-3 card-lift group"
                      >
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-bold text-ink group-hover:text-brand truncate">
                            {lang === "ta" ? off.name_ta : off.name_en}
                          </h3>
                          <p className="text-xs text-slate-600 font-medium truncate">
                            {lang === "ta" ? off.designation_ta : off.designation_en}
                          </p>
                          <p className="text-xs text-slate-400 font-mono truncate">
                            {off.department_en} · {off.phone}
                          </p>
                        </div>
                        <Link
                          href={`/contact-directory?q=${encodeURIComponent(off.name_en)}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline shrink-0"
                        >
                          <span>{lang === "ta" ? "காண்க" : "View"}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Districts */}
              {(activeTab === "ALL" || activeTab === "DISTRICT") && matchedDistricts.length > 0 && (
                <section className="space-y-3">
                  <h2 className="text-sm font-bold text-ink flex items-center justify-between">
                    <span>{lang === "ta" ? "மாவட்டங்கள்" : "District Collectorates"}</span>
                    <span className="font-mono text-xs text-slate-500">
                      {matchedDistricts.length}
                    </span>
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                    {matchedDistricts.map((dist) => (
                      <Link
                        key={dist.id}
                        href={`/contact-directory?district=${encodeURIComponent(dist.name_en)}`}
                        className="p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-brand-50 hover:border-brand font-semibold text-ink hover:text-brand transition-colors flex items-center justify-between text-xs"
                      >
                        <span className="truncate">
                          {lang === "ta" ? dist.name_ta : dist.name_en}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper flex items-center justify-center p-8 text-slate-500 font-medium text-sm">
          Loading Search Portal...
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
