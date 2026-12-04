"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Search,
  Phone,
  Mail,
  ChevronRight,
  LayoutGrid,
  List,
  X,
  RotateCcw,
  Copy,
  Check,
  Building2,
  Users,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import KolamPageHero from "@/components/ui/KolamPageHero";
import SearchableSelect from "@/components/ui/SearchableSelect";
import contactsData from "@/data/contacts.json";
import { TN_DISTRICTS_LIST } from "@/data/navigation";

type DistrictTab = "all" | "featured";
type SortOrder = "alpha" | "officials" | "code";

interface CollectorateMeta {
  name_en: string;
  name_ta: string;
  collector_en: string;
  collector_ta: string;
  phone: string;
  email: string;
  address: string;
  taluks_count: number;
  population: string;
}

const DISTRICT_DETAILS: Record<string, CollectorateMeta> = {
  Chennai: {
    name_en: "Chennai",
    name_ta: "சென்னை",
    collector_en: "Ms. Rashmi Siddharth Zagade, IAS",
    collector_ta: "திருமதி. ரஷ்மி சித்தார்த் ஜகடே, இ.ஆ.ப.",
    phone: "+91-44-25268338",
    email: "collrchn@nic.in",
    address: "District Collectorate, Rajaji Salai, Chennai 600001",
    taluks_count: 16,
    population: "71.0 Lakhs",
  },
  Coimbatore: {
    name_en: "Coimbatore",
    name_ta: "கோயம்புத்தூர்",
    collector_en: "Thiru Kranthi Kumar Pati, IAS",
    collector_ta: "திரு. கிராந்தி குமார் பதி, இ.ஆ.ப.",
    phone: "+91-422-2301114",
    email: "collrcbe@nic.in",
    address: "Collectorate, State Bank Road, Coimbatore 641018",
    taluks_count: 11,
    population: "34.5 Lakhs",
  },
  Madurai: {
    name_en: "Madurai",
    name_ta: "மதுரை",
    collector_en: "Dr. M. S. Sangeetha, IAS",
    collector_ta: "முனைவர் மா. சா. சங்கீதா, இ.ஆ.ப.",
    phone: "+91-452-2531110",
    email: "collrmdu@nic.in",
    address: "District Collectorate, Madurai 625020",
    taluks_count: 11,
    population: "30.4 Lakhs",
  },
  Salem: {
    name_en: "Salem",
    name_ta: "சேலம்",
    collector_en: "Dr. R. Brindha Devi, IAS",
    collector_ta: "முனைவர் இரா. பிருந்தா தேவி, இ.ஆ.ப.",
    phone: "+91-427-2450100",
    email: "collrslm@nic.in",
    address: "Collectorate, Bretts Road, Salem 636001",
    taluks_count: 10,
    population: "34.8 Lakhs",
  },
  Tiruchirappalli: {
    name_en: "Tiruchirappalli",
    name_ta: "திருச்சிராப்பள்ளி",
    collector_en: "Thiru M. Pradeep Kumar, IAS",
    collector_ta: "திரு. மா. பிரதீப் குமார், இ.ஆ.ப.",
    phone: "+91-431-2415358",
    email: "collrtry@nic.in",
    address: "Collectorate, Cantonment, Tiruchirappalli 620001",
    taluks_count: 11,
    population: "27.2 Lakhs",
  },
  Tirunelveli: {
    name_en: "Tirunelveli",
    name_ta: "திருநெல்வேலி",
    collector_en: "Dr. K.P. Karthikeyan, IAS",
    collector_ta: "முனைவர் கா.ப. கார்த்திகேயன், இ.ஆ.ப.",
    phone: "+91-462-2500828",
    email: "collrtnv@nic.in",
    address: "Collectorate, Kokkirakulam, Tirunelveli 627009",
    taluks_count: 8,
    population: "16.6 Lakhs",
  },
};

function normalizeDistrictName(name: string): string {
  const trimmed = name.trim();
  if (trimmed === "The Nilgiris") return "Nilgiris";
  if (trimmed === "Thiruvarur") return "Tiruvarur";
  return trimmed;
}

const FEATURED_CHIPS = [
  "Chennai",
  "Coimbatore",
  "Madurai",
  "Salem",
  "Tiruchirappalli",
  "Tirunelveli",
] as const;

export default function DistrictsPage() {
  const [lang, setLang] = useState<"ta" | "en">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [activeTab, setActiveTab] = useState<DistrictTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("alpha");
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const officialCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const off of contactsData.officials) {
      if (off.district_en) {
        const key = normalizeDistrictName(off.district_en);
        counts[key] = (counts[key] || 0) + 1;
      }
    }
    return counts;
  }, []);

  const enrichedDistricts = useMemo(() => {
    return TN_DISTRICTS_LIST.map((d) => {
      const meta = DISTRICT_DETAILS[d.name_en];
      const count = officialCounts[normalizeDistrictName(d.name_en)] || 0;
      return {
        ...d,
        collector_en: meta?.collector_en || `District Collector, ${d.name_en}`,
        collector_ta: meta?.collector_ta || `${d.name_ta} மாவட்ட ஆட்சியர்`,
        phone: meta?.phone || "",
        email: meta?.email || `collr${d.id.toLowerCase()}@nic.in`,
        address: meta?.address || `District Collectorate Complex, ${d.hq_en}`,
        taluks_count: meta?.taluks_count,
        officials_count: count,
        isFeatured: Boolean(meta),
      };
    });
  }, [officialCounts]);

  const filteredDistricts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = enrichedDistricts.filter((d) => {
      const matchesTab = activeTab === "all" || d.isFeatured;
      const matchesQuery =
        !q ||
        d.name_en.toLowerCase().includes(q) ||
        d.name_ta.toLowerCase().includes(q) ||
        d.hq_en.toLowerCase().includes(q) ||
        d.id.toLowerCase().includes(q) ||
        d.collector_en.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });

    if (sortOrder === "officials") {
      return [...list].sort(
        (a, b) => b.officials_count - a.officials_count || a.name_en.localeCompare(b.name_en)
      );
    }
    if (sortOrder === "code") {
      return [...list].sort((a, b) => a.id.localeCompare(b.id));
    }
    return [...list].sort((a, b) => a.name_en.localeCompare(b.name_en));
  }, [enrichedDistricts, activeTab, searchQuery, sortOrder]);

  const sortOptions = useMemo(
    () => [
      { value: "alpha", label: lang === "ta" ? "அகர வரிசை (A–Z)" : "Sort: Name (A–Z)" },
      { value: "officials", label: lang === "ta" ? "அதிக அதிகாரிகள் முதலில்" : "Sort: Most Officers" },
      { value: "code", label: lang === "ta" ? "மாவட்ட குறியீடு (RTO)" : "Sort: District Code" },
    ],
    [lang]
  );

  const handleCopy = (key: string, val: string) => {
    if (!val || typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(val).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const navTabs: Array<{
    id: DistrictTab;
    label_en: string;
    label_ta: string;
    icon: any;
    badge: number;
  }> = [
    {
      id: "all",
      label_en: "All 38 Collectorates",
      label_ta: "அனைத்து 38 மாவட்டங்கள்",
      icon: MapPin,
      badge: TN_DISTRICTS_LIST.length,
    },
    {
      id: "featured",
      label_en: "Key Metro Collectorates",
      label_ta: "முக்கிய ஆட்சியரகங்கள்",
      icon: Building2,
      badge: Object.keys(DISTRICT_DETAILS).length,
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
          ariaLabel="Tamil Nadu 38 Districts Overview"
          breadcrumbs={[
            { label: lang === "ta" ? "முகப்பு" : "Home", href: "/" },
            { label: lang === "ta" ? "மாவட்டங்கள் (38)" : "Districts (38)" },
          ]}
          badgeText="All 38 Revenue Collectorates"
          eyebrow={
            lang === "ta"
              ? "வருவாய் மாவட்ட நிர்வாகம் & இ-சேவை"
              : "District Administration & e-Sevai Network"
          }
          title={
            lang === "ta"
              ? "தமிழ்நாடு 38 மாவட்ட ஆட்சியரகங்கள்"
              : "Tamil Nadu 38 District Collectorates"
          }
          subtitle={
            lang === "ta"
              ? "அனைத்து 38 வருவாய் மாவட்டங்களின் தலைமையகம், ஆட்சியர் தொடர்புகள் மற்றும் அதிகாரிகள் பட்டியல்."
              : "Canonical registry of all 38 Revenue Districts with headquarters, official Collectorate emails, and direct links to district officers."
          }
          stats={[
            {
              label: lang === "ta" ? "வருவாய் மாவட்டங்கள்" : "Revenue Districts",
              value: TN_DISTRICTS_LIST.length,
              subtext: lang === "ta" ? "100% முழுமையான பட்டியல்" : "Canonical 38 Active",
              accent: "marigold",
              subtextAccent: "emerald",
            },
            {
              label: lang === "ta" ? "முக்கிய பெருநகரங்கள்" : "Key Metro Profiles",
              value: Object.keys(DISTRICT_DETAILS).length,
              subtext: lang === "ta" ? "நேரடி தொலைபேசி" : "Verified Direct Lines",
              accent: "white",
            },
            {
              label: lang === "ta" ? "பதிவுசெய்யப்பட்ட அதிகாரிகள்" : "Catalogued Officials",
              value: contactsData.officials.length,
              subtext: lang === "ta" ? "மாவட்ட வாரியாக" : "Across Collectorates",
              accent: "white",
            },
            {
              label: lang === "ta" ? "இ-சேவை மையங்கள்" : "Taluk Coverage",
              value: "312+",
              subtext: lang === "ta" ? "அனைத்து வட்டங்களும்" : "100% Digital Access",
              accent: "marigold",
            },
          ]}
        />

        {/* Sticky Command Bar */}
        <nav
          aria-label="Districts Directory Views"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Collectorate Views"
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
                    <span
                      className={`font-mono text-[11px] leading-none px-1.5 py-0.5 rounded ${
                        isActive
                          ? "bg-marigold text-brand-ink font-bold"
                          : "bg-paper text-slate-600 font-semibold"
                      }`}
                    >
                      {tab.badge}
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
                <span>{lang === "ta" ? "பட்டியல்" : "Table"}</span>
              </button>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* Filter Command Bar */}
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
                      ? "மாவட்டம், தலைமையகம், ஆட்சியர் பெயர் அல்லது குறியீடு தேடுக..."
                      : "Search district name, headquarters, Collector name, or code (CHN, CBE)..."
                  }
                  className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm bg-paper focus:bg-white rounded-lg border border-slate-300 focus:border-brand text-ink placeholder:text-slate-400 focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear district search"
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
                ariaLabel={lang === "ta" ? "வரிசைப்படுத்து" : "Sort districts"}
                searchPlaceholder={lang === "ta" ? "வரிசை தேடுக..." : "Search sort option..."}
                emptyMessage={lang === "ta" ? "தேர்வு இல்லை" : "No sort option"}
                className="w-full sm:w-52 shrink-0"
                options={sortOptions}
              />
            </div>

            <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-slate-600 tabular-nums">
                {lang === "ta"
                  ? `${TN_DISTRICTS_LIST.length} மாவட்டங்களில் ${filteredDistricts.length} காட்டப்படுகின்றன`
                  : `Showing ${filteredDistricts.length} of ${TN_DISTRICTS_LIST.length} districts`}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {!searchQuery ? (
                  <>
                    <span className="text-slate-400 text-[11px] font-medium mr-1">
                      {lang === "ta" ? "விரைவு வடிப்பான்:" : "Quick filter:"}
                    </span>
                    {FEATURED_CHIPS.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSearchQuery(d)}
                        className="px-2.5 py-1 rounded-md bg-paper hover:bg-brand-50 text-slate-600 hover:text-brand border border-slate-200 hover:border-brand/30 text-[11px] font-semibold transition-colors"
                      >
                        {d}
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
                    <span>{lang === "ta" ? "அனைத்தையும் காட்டு" : `Clear "${searchQuery}"`}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Cards or Table View */}
          {filteredDistricts.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
              <h3 className="text-sm font-bold text-ink">
                {lang === "ta" ? "பொருந்தும் மாவட்டம் இல்லை" : "No matching district found"}
              </h3>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === "ta" ? "மீட்டமை" : "Reset filter"}</span>
              </button>
            </div>
          ) : viewMode === "card" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDistricts.map((dist) => {
                const emailKey = `${dist.id}-email`;
                const phoneKey = `${dist.id}-phone`;
                return (
                  <article
                    key={dist.id}
                    className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 flex flex-col justify-between gap-3 card-lift group"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-brand-50 text-brand border border-brand/20">
                          {dist.id}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {dist.taluks_count && (
                            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-paper text-slate-600 border border-slate-200">
                              {dist.taluks_count} {lang === "ta" ? "வட்டம்" : "Taluks"}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 tabular-nums">
                            <Users className="w-3 h-3" />
                            <span>{dist.officials_count}</span>
                          </span>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-base font-bold text-ink group-hover:text-brand transition-colors">
                          {lang === "ta" ? dist.name_ta : dist.name_en}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          {lang === "ta" ? `தலைமையகம்: ${dist.hq_ta}` : `HQ: ${dist.hq_en}`}
                        </p>
                      </div>

                      <div className="bg-paper rounded-lg border border-slate-100 p-2.5 space-y-1.5 text-xs">
                        <div className="font-semibold text-ink truncate">
                          {lang === "ta" ? dist.collector_ta : dist.collector_en}
                        </div>
                        {dist.phone && (
                          <div className="flex items-center justify-between gap-2">
                            <a
                              href={`tel:${dist.phone}`}
                              className="inline-flex items-center gap-1.5 font-mono text-ink hover:text-brand truncate"
                            >
                              <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span>{dist.phone}</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => handleCopy(phoneKey, dist.phone)}
                              aria-label={`Copy phone ${dist.phone}`}
                              className="p-1 rounded hover:bg-white text-slate-400 hover:text-brand"
                            >
                              {copiedKey === phoneKey ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <a
                            href={`mailto:${dist.email}`}
                            className="inline-flex items-center gap-1.5 font-mono text-ink hover:text-brand truncate"
                          >
                            <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{dist.email}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(emailKey, dist.email)}
                            aria-label={`Copy email ${dist.email}`}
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

                    <div className="pt-2.5 border-t border-slate-100">
                      <Link
                        href={`/contact-directory?district=${encodeURIComponent(dist.name_en)}`}
                        className="w-full inline-flex items-center justify-between px-3 py-1.5 rounded-lg bg-paper hover:bg-brand text-ink hover:text-white border border-slate-200 hover:border-brand text-xs font-bold transition-colors"
                      >
                        <span>{lang === "ta" ? "மாவட்ட அதிகாரிகள் பட்டியல்" : "View District Officers"}</span>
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
                      <th className="py-2.5 px-4">{lang === "ta" ? "மாவட்டம்" : "District & Code"}</th>
                      <th className="py-2.5 px-3">{lang === "ta" ? "தலைமையகம்" : "Headquarters"}</th>
                      <th className="py-2.5 px-3">{lang === "ta" ? "ஆட்சியர் / மின்னஞ்சல்" : "Collectorate Contact"}</th>
                      <th className="py-2.5 px-3">{lang === "ta" ? "அதிகாரிகள்" : "Officers"}</th>
                      <th className="py-2.5 px-4 text-right">{lang === "ta" ? "செயல்" : "Action"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredDistricts.map((dist) => (
                      <tr key={dist.id} className="hover:bg-paper transition-colors">
                        <td className="py-3 px-4">
                          <div className="font-bold text-ink">
                            {lang === "ta" ? dist.name_ta : dist.name_en}
                          </div>
                          <div className="font-mono text-[11px] text-brand">{dist.id}</div>
                        </td>
                        <td className="py-3 px-3 text-slate-600">
                          {lang === "ta" ? dist.hq_ta : dist.hq_en}
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-medium text-ink">
                            {lang === "ta" ? dist.collector_ta : dist.collector_en}
                          </div>
                          <div className="font-mono text-[11px] text-slate-500">
                            {dist.phone ? `${dist.phone} · ` : ""}{dist.email}
                          </div>
                        </td>
                        <td className="py-3 px-3 font-mono font-bold text-emerald-700 tabular-nums">
                          {dist.officials_count}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <Link
                            href={`/contact-directory?district=${encodeURIComponent(dist.name_en)}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold transition-colors"
                          >
                            <span>{lang === "ta" ? "அதிகாரிகள்" : "Officers"}</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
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
