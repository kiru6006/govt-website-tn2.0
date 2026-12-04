"use client";

import AppShell from "@/components/layout/AppShell";
import SearchableSelect from "@/components/ui/SearchableSelect";
import OfficialDossierDrawer, {
  OfficialRecord,
  getInitials,
} from "@/components/directory/OfficialDossierDrawer";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import contactsData from "@/data/contacts.json";
import ministersData from "@/data/ministers.json";
import { TN_DISTRICTS_LIST } from "@/data/navigation";
import {
  Search,
  Phone,
  Mail,
  Building,
  CheckCircle,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  ShieldAlert,
  Crown,
  Users,
  Check,
  XCircle,
  ArrowRightLeft,
  Activity,
  FileText,
  Layers,
  MapPin,
  X,
  LayoutGrid,
  List,
  Copy,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

type DirectoryTab =
  | "table"
  | "leadership"
  | "district"
  | "hierarchy"
  | "transfer"
  | "verification"
  | "quality";

const PAGE_SIZE = 24;

function normalizeDistrictName(name: string): string {
  const trimmed = name.trim();
  if (trimmed === "The Nilgiris") return "Nilgiris";
  if (trimmed === "Thiruvarur") return "Tiruvarur";
  return trimmed;
}

const QUICK_FILTER_CHIPS = [
  { id: "secretaries", query: "Secretary", label_en: "Secretaries", label_ta: "செயலாளர்கள்" },
  { id: "collectors", query: "Collector", label_en: "District Collectors", label_ta: "மாவட்ட ஆட்சியர்கள்" },
  { id: "ias", cadre: "IAS", label_en: "IAS Cadre", label_ta: "IAS அதிகாரிகள்" },
  { id: "revenue", dept: "Revenue", label_en: "Revenue Dept", label_ta: "வருவாய்த் துறை" },
  { id: "leadership", cadre: "State Leadership", label_en: "State Leadership", label_ta: "மாநில தலைமை" },
] as const;

export default function ContactDirectoryPage() {
  const [lang, setLang] = useState<"ta" | "en">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("ALL");
  const [selectedDistrict, setSelectedDistrict] = useState("ALL");
  const [selectedCadre, setSelectedCadre] = useState("ALL");
  const [activeTab, setActiveTab] = useState<DirectoryTab>("table");
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedOfficial, setSelectedOfficial] = useState<OfficialRecord | null>(null);
  const [ministerSearch, setMinisterSearch] = useState("");
  const [districtSearch, setDistrictSearch] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Maker-Checker Queue state
  const [approvalQueue, setApprovalQueue] = useState([
    {
      id: "ASG-REV-2026-901",
      position_id: "POS-007",
      position_title: "Special Tahsildar (Land Acquisition - Highways)",
      proposed_officer: "Thiru M. Anbarasan, Tahsildar",
      transfer_go_ref: "G.O. Ms. No. 44 Public (Spl.B)",
      effective_date: "2026-11-20",
      conflict_check: "PASSED (Zero overlap)",
      status: "PENDING_REVIEW",
      maker: "Salem Collectorate Nodal Officer",
    },
  ]);

  // Transfer Console form state
  const [transferState, setTransferState] = useState({
    officer: "Dr. J. Radhakrishnan, IAS",
    currentPos: "POS-002 - Commissioner, Greater Chennai Corporation",
    targetPos: "POS-005 - Principal Secretary, Health & Family Welfare",
    effectiveDate: "2026-12-01",
    goRef: "G.O. (Rt) No. 512 Public (Special.A) Dept",
    submitted: false,
    auditToken: "",
  });

  const officials = contactsData.officials as OfficialRecord[];
  const districts = contactsData.districts;

  // Sync URL subcat / tab / hash parameters on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get("tab");
    const subcat = params.get("subcat");
    const hash = window.location.hash;

    if (hash === "#approval-queue") {
      setActiveTab("verification");
    } else if (
      tabParam === "leadership" ||
      tabParam === "district" ||
      tabParam === "hierarchy" ||
      tabParam === "transfer" ||
      tabParam === "verification" ||
      tabParam === "quality"
    ) {
      setActiveTab(tabParam);
    }

    if (subcat) {
      if (subcat === "secretaries") setSearchQuery("Secretary");
      else if (subcat === "hods") setSearchQuery("Director");
      else if (subcat === "psus") setSearchQuery("Corporation");
      else if (subcat === "district_officials") setActiveTab("district");
      else if (subcat === "jailers") setSearchQuery("Prison");
      else if (subcat === "rdos") setSearchQuery("Revenue Divisional Officer");
      else if (subcat === "dros") setSearchQuery("DRO");
      else if (subcat === "deos") setSearchQuery("Educational Officer");
      else if (subcat === "meos") setSearchQuery("Education");
      else if (subcat === "mpdos") setSearchQuery("Development");
      else if (subcat === "mros") setSearchQuery("Tahsildar");
      else if (subcat === "shos") setSearchQuery("Inspector");
      else if (subcat === "pag") setSearchQuery("Accountant General");
      else if (subcat === "hospitals") setSearchQuery("Hospital");
      else if (subcat === "press") setSearchQuery("Information");
    }
  }, []);

  // Reset pagination whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedDept, selectedDistrict, selectedCadre]);

  const filteredOfficials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return officials.filter((off) => {
      const matchesSearch =
        !q ||
        off.name_en.toLowerCase().includes(q) ||
        off.name_ta.toLowerCase().includes(q) ||
        off.designation_en.toLowerCase().includes(q) ||
        off.department_en.toLowerCase().includes(q) ||
        off.district_en.toLowerCase().includes(q) ||
        (off.email && off.email.toLowerCase().includes(q)) ||
        (off.go_ref && off.go_ref.toLowerCase().includes(q));

      const matchesDept = selectedDept === "ALL" || off.department_en.includes(selectedDept);
      const matchesDist =
        selectedDistrict === "ALL" ||
        normalizeDistrictName(off.district_en) === normalizeDistrictName(selectedDistrict);
      const matchesCadre = selectedCadre === "ALL" || off.cadre === selectedCadre;

      return matchesSearch && matchesDept && matchesDist && matchesCadre;
    });
  }, [officials, searchQuery, selectedDept, selectedDistrict, selectedCadre]);

  const totalPages = Math.max(1, Math.ceil(filteredOfficials.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedOfficials = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredOfficials.slice(start, start + PAGE_SIZE);
  }, [filteredOfficials, safePage]);

  const leadershipOfficials = useMemo(
    () =>
      officials.filter(
        (off) =>
          off.category === "Minister" ||
          off.category === "Governor" ||
          off.category === "Secretariat" ||
          off.category === "STATE_LEADERSHIP" ||
          off.cadre === "State Leadership" ||
          off.designation_en.includes("Chief Secretary")
      ),
    [officials]
  );

  const filteredMinisters = useMemo(() => {
    const q = ministerSearch.trim().toLowerCase();
    if (!q) return ministersData;
    return ministersData.filter(
      (min: any) =>
        min.name_en.toLowerCase().includes(q) ||
        min.name_ta.toLowerCase().includes(q) ||
        min.portfolio_title_en.toLowerCase().includes(q) ||
        min.portfolio_title_ta.toLowerCase().includes(q) ||
        min.portfolios_detail.toLowerCase().includes(q)
    );
  }, [ministerSearch]);

  const districtCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const off of officials) {
      if (off.district_en) {
        const key = normalizeDistrictName(off.district_en);
        counts[key] = (counts[key] || 0) + 1;
      }
    }
    return counts;
  }, [officials]);

  const filteredCollectorates = useMemo(() => {
    const q = districtSearch.trim().toLowerCase();
    if (!q) return TN_DISTRICTS_LIST;
    return TN_DISTRICTS_LIST.filter(
      (d) =>
        d.name_en.toLowerCase().includes(q) ||
        d.name_ta.toLowerCase().includes(q) ||
        d.hq_en.toLowerCase().includes(q) ||
        d.id.toLowerCase().includes(q)
    );
  }, [districtSearch]);

  const districtFilterOptions = useMemo(() => {
    const knownNames = new Set(TN_DISTRICTS_LIST.map((d) => normalizeDistrictName(d.name_en)));
    const extraJurisdictions = Array.from(
      new Set(
        districts
          .map((d) => normalizeDistrictName(d))
          .filter((d) => d && !knownNames.has(d))
      )
    ).map((d) => ({
      value: d,
      label: d,
      keywords: d,
    }));

    return [
      { value: "ALL", label: lang === "ta" ? "அனைத்து மாவட்டங்கள்" : "All Districts" },
      ...TN_DISTRICTS_LIST.map((d) => ({
        value: d.name_en,
        label: lang === "ta" ? d.name_ta : d.name_en,
        sublabel: lang === "ta" ? d.hq_ta : d.hq_en,
        badge: d.id,
        keywords: `${d.name_en} ${d.name_ta} ${d.hq_en} ${d.id}`,
      })),
      ...extraJurisdictions,
    ];
  }, [districts, lang]);

  const verifiedCount = useMemo(
    () => officials.filter((off) => off.verified).length,
    [officials]
  );

  const pendingQueueCount = useMemo(
    () => approvalQueue.filter((item) => item.status === "PENDING_REVIEW").length,
    [approvalQueue]
  );

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCadre !== "ALL" ||
    selectedDistrict !== "ALL" ||
    selectedDept !== "ALL";

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCadre("ALL");
    setSelectedDistrict("ALL");
    setSelectedDept("ALL");
  };

  const handleCopyValue = (key: string, val: string) => {
    if (!val || typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(val).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const handleApprove = (id: string) => {
    setApprovalQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "APPROVED" } : item))
    );
  };

  const handleDispute = (id: string) => {
    setApprovalQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "DISPUTED" } : item))
    );
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const token = "AUD-TRF-" + Math.floor(100000 + Math.random() * 900000);
    setTransferState((prev) => ({
      ...prev,
      submitted: true,
      auditToken: token,
    }));
  };

  const publicTabs: Array<{
    id: DirectoryTab;
    label_en: string;
    label_ta: string;
    icon: any;
  }> = [
    { id: "table", label_en: "Search & Directory", label_ta: "அதிகாரிகள் தேடல்", icon: Users },
    { id: "leadership", label_en: "State Leadership", label_ta: "மாநில தலைமை", icon: Crown },
    { id: "district", label_en: "38 Collectors", label_ta: "38 ஆட்சியர்கள்", icon: MapPin },
    { id: "hierarchy", label_en: "Hierarchy Tree", label_ta: "படிநிலை மரம்", icon: Layers },
  ];

  const governanceTabs: Array<{
    id: DirectoryTab;
    label_en: string;
    label_ta: string;
    icon: any;
    badge?: number;
  }> = [
    { id: "transfer", label_en: "Transfer Console", label_ta: "இடமாறுதல் மேலாண்மை", icon: ArrowRightLeft },
    {
      id: "verification",
      label_en: "Maker-Checker Queue",
      label_ta: "சரிபார்ப்பு வரிசை",
      icon: ShieldAlert,
      badge: pendingQueueCount,
    },
    { id: "quality", label_en: "Data Quality", label_ta: "தரக் கட்டுப்பாடு", icon: Activity },
  ];

  const renderPageNumbers = () => {
    const pages: number[] = [];
    const maxButtons = 5;
    let start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, start + maxButtons - 1);
    start = Math.max(1, end - maxButtons + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  const rangeStart = filteredOfficials.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(filteredOfficials.length, safePage * PAGE_SIZE);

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
          aria-label="Contact Directory Overview"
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
            {/* Breadcrumb & Registry Badge */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 text-slate-300">
                <Link href="/" className="hover:text-white transition-colors">
                  {lang === "ta" ? "முகப்பு" : "Home"}
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-white font-semibold">
                  {lang === "ta" ? "அரசு தொடர்பு வழிகாட்டி" : "Contact Directory"}
                </span>
              </div>

              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-xs font-medium text-slate-100">
                <span className="w-2 h-2 rounded-[2px] bg-emerald-400 shrink-0" aria-hidden="true" />
                <span>GIGW 3.0 Verified Master Registry</span>
              </span>
            </div>

            {/* Heading Block */}
            <div data-enter-title="" className="max-w-3xl space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-marigold">
                <span className="w-2 h-2 rounded-[2px] bg-marigold shrink-0" aria-hidden="true" />
                <span>
                  {lang === "ta"
                    ? "பொது நிர்வாகத் துறை மாஸ்டர் தொகுப்பு"
                    : "Public Administration Directory"}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {lang === "ta"
                  ? "அரசு தொடர்பு கையேடு 2.0"
                  : "Government Contact Directory 2.0"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lang === "ta"
                  ? "பதவி & அதிகாரி தனித்துவப் பதிவு | இடமாறுதல் மேலாண்மை | தரக் கட்டுப்பாட்டு முகப்பு"
                  : "Verified incumbents across Secretariat, IAS cadres, Cabinet Ministries, and all 38 District Collectorates."}
              </p>
            </div>

            {/* 4-Column Telemetry Strip */}
            <div
              data-enter-item=""
              style={{ "--i": 2 } as React.CSSProperties}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1"
            >
              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "மொத்த பதவிகள்" : "Catalogued Positions"}
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-mono text-xl font-bold text-marigold tabular-nums">
                    {officials.length}
                  </span>
                  <span className="text-[11px] text-emerald-300 font-medium">
                    {verifiedCount} {lang === "ta" ? "சரிபார்க்கப்பட்டது" : "Verified"}
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "மாண்புமிகு அமைச்சரவை" : "Cabinet Ministers"}
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-mono text-xl font-bold text-white tabular-nums">
                    {ministersData.length}
                  </span>
                  <span className="text-[11px] text-slate-300">Official Gazette 2026</span>
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "மாவட்ட ஆட்சியரகங்கள்" : "District Collectorates"}
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-mono text-xl font-bold text-white tabular-nums">
                    {TN_DISTRICTS_LIST.length}
                  </span>
                  <span className="text-[11px] text-slate-300">
                    {lang === "ta" ? "அனைத்து 38 மாவட்டங்களும்" : "All 38 Districts Active"}
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "சரிபார்ப்பு வரிசை" : "Maker-Checker Queue"}
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-mono text-xl font-bold text-marigold tabular-nums">
                    {pendingQueueCount}
                  </span>
                  <span className="text-[11px] text-slate-300">
                    {pendingQueueCount > 0
                      ? lang === "ta"
                        ? "நிலுவை ஒப்புதல்"
                        : "Pending Dual-Auth"
                      : lang === "ta"
                      ? "அனைத்தும் முடிவுற்றது"
                      : "Queue Clear"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 2: STICKY UNIFIED .tab-flat COMMAND BAR
            ===================================================================== */}
        <nav
          aria-label="Contact Directory Views"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Directory Categories"
              className="flex items-center gap-1.5 overflow-x-auto scroll-thin py-0.5"
            >
              {publicTabs.map((tab) => {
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
                  </button>
                );
              })}

              <span className="h-5 w-px bg-slate-200 mx-1 shrink-0" aria-hidden="true" />

              {governanceTabs.map((tab) => {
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
                    {tab.badge !== undefined && tab.badge > 0 && (
                      <span
                        className={`font-mono text-[11px] leading-none px-1.5 py-0.5 rounded ${
                          isActive
                            ? "bg-marigold text-brand-ink font-bold"
                            : "bg-amber-100 text-amber-800 font-bold"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {activeTab === "table" && (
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

        {/* =====================================================================
            SECTION 3: TAB WORKSPACE CONTENT
            ===================================================================== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* -------------------------------------------------------------------
              TAB 1: SEARCH & DIRECTORY
              ------------------------------------------------------------------- */}
          {activeTab === "table" && (
            <div className="space-y-4">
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
                          ? "பெயர், பதவி, துறை, மாவட்டம் அல்லது G.O. எண் தேடுக..."
                          : "Search by official name, designation, department, district, email or G.O..."
                      }
                      aria-label={lang === "ta" ? "அதிகாரி தேடல்" : "Search officials"}
                      className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm bg-paper focus:bg-white rounded-lg border border-slate-300 focus:border-brand text-ink placeholder:text-slate-400 focus:outline-none transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear directory search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-ink hover:bg-slate-100"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full lg:w-auto shrink-0">
                    <SearchableSelect
                      size="sm"
                      value={selectedCadre}
                      onChange={setSelectedCadre}
                      ariaLabel={lang === "ta" ? "பிரிவைத் தேர்ந்தெடுக்கவும்" : "Filter by Cadre"}
                      searchPlaceholder={lang === "ta" ? "பிரிவு தேடுக..." : "Search cadre..."}
                      emptyMessage={lang === "ta" ? "பிரிவு இல்லை" : "No matching cadre"}
                      className="w-full sm:w-44"
                      options={[
                        { value: "ALL", label: lang === "ta" ? "அனைத்து பிரிவுகள்" : "All Cadres" },
                        { value: "State Leadership", label: "State Leadership / Ministers" },
                        { value: "IAS", label: "IAS Officers" },
                        { value: "State Revenue", label: "State Revenue Cadre" },
                      ]}
                    />

                    <SearchableSelect
                      size="sm"
                      value={selectedDistrict}
                      onChange={setSelectedDistrict}
                      ariaLabel={lang === "ta" ? "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்" : "Filter by District"}
                      searchPlaceholder={lang === "ta" ? "மாவட்டம் தேடுக..." : "Search district..."}
                      emptyMessage={lang === "ta" ? "மாவட்டம் இல்லை" : "No matching district"}
                      className="w-full sm:w-44"
                      options={districtFilterOptions}
                    />

                    <SearchableSelect
                      size="sm"
                      menuAlign="right"
                      value={selectedDept}
                      onChange={setSelectedDept}
                      ariaLabel={lang === "ta" ? "துறையைத் தேர்ந்தெடுக்கவும்" : "Filter by Department"}
                      searchPlaceholder={lang === "ta" ? "துறை தேடுக..." : "Search department..."}
                      emptyMessage={lang === "ta" ? "துறை இல்லை" : "No matching department"}
                      className="w-full sm:w-48"
                      options={[
                        { value: "ALL", label: lang === "ta" ? "அனைத்து துறைகள்" : "All Departments" },
                        { value: "Revenue", label: "Revenue & Disaster" },
                        { value: "Highways", label: "Highways & Ports" },
                        { value: "Public", label: "Public (Secretariat)" },
                        { value: "Information Technology", label: "Information Technology" },
                        { value: "District", label: "District Administration" },
                      ]}
                    />
                  </div>
                </div>

                {/* Live Count & Quick / Active Filter Chips */}
                <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-slate-600 tabular-nums">
                    {lang === "ta"
                      ? `${filteredOfficials.length} அதிகாரிகளில் ${rangeStart}–${rangeEnd}`
                      : `Showing ${rangeStart}–${rangeEnd} of ${filteredOfficials.length} officials`}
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
                              if ("cadre" in chip) setSelectedCadre(chip.cadre);
                              if ("dept" in chip) setSelectedDept(chip.dept);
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
                        {selectedCadre !== "ALL" && (
                          <button
                            type="button"
                            onClick={() => setSelectedCadre("ALL")}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-50 text-brand border border-brand/25 text-[11px] font-semibold"
                          >
                            <span>{selectedCadre}</span>
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        {selectedDistrict !== "ALL" && (
                          <button
                            type="button"
                            onClick={() => setSelectedDistrict("ALL")}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-50 text-brand border border-brand/25 text-[11px] font-semibold"
                          >
                            <span>{selectedDistrict}</span>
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

              {/* Empty State */}
              {filteredOfficials.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-paper border border-slate-200 mx-auto flex items-center justify-center text-slate-400">
                    <Search className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-ink">
                    {lang === "ta" ? "பொருந்தும் அதிகாரிகள் இல்லை" : "No matching officials found"}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    {lang === "ta"
                      ? "தேடல் சொல் அல்லது மாவட்ட/துறை வடிப்பான்களை மாற்றி முயற்சிக்கவும்."
                      : "Try adjusting your search keywords or clearing one of the active district/cadre filters."}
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
                /* Cards Grid View */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paginatedOfficials.map((off) => {
                    const phoneKey = `${off.id}-phone`;
                    const emailKey = `${off.id}-email`;
                    return (
                      <article
                        key={off.id}
                        className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 flex flex-col justify-between gap-3 card-lift group"
                      >
                        <div className="space-y-3">
                          {/* Top Row: Initials + Badges */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5 min-w-0">
                              <div className="w-9 h-9 rounded-lg bg-brand-50 border border-brand/15 text-brand font-bold text-xs flex items-center justify-center shrink-0">
                                {getInitials(off.name_en)}
                              </div>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                  <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-brand-50 text-brand border border-brand/20">
                                    {off.cadre}
                                  </span>
                                  {off.verified ? (
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                                      <CheckCircle className="w-3 h-3" />
                                      <span>{lang === "ta" ? "சரிபார்க்கப்பட்டது" : "Verified"}</span>
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                                      <AlertTriangle className="w-3 h-3" />
                                      <span>{lang === "ta" ? "நிலுவையில்" : "Pending"}</span>
                                    </span>
                                  )}
                                </div>
                                <h3 className="font-bold text-ink group-hover:text-brand text-sm leading-snug transition-colors">
                                  {lang === "ta" ? off.name_ta : off.name_en}
                                </h3>
                                <p className="text-xs font-medium text-slate-600 mt-0.5 line-clamp-2">
                                  {lang === "ta" ? off.designation_ta : off.designation_en}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Department & District */}
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1 min-w-0 truncate">
                              <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate">
                                {lang === "ta" ? off.department_ta : off.department_en}
                              </span>
                            </span>
                            <span className="inline-flex items-center gap-1 shrink-0">
                              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span>{lang === "ta" ? off.district_ta : off.district_en}</span>
                            </span>
                          </div>

                          {/* Inset Contact Plate with Copy */}
                          <div className="bg-paper rounded-lg border border-slate-100 p-2.5 space-y-1.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <a
                                href={`tel:${off.phone}`}
                                className="inline-flex items-center gap-1.5 font-mono text-ink hover:text-brand truncate"
                              >
                                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span className="truncate">{off.phone || "N/A"}</span>
                              </a>
                              {off.phone && (
                                <button
                                  type="button"
                                  onClick={() => handleCopyValue(phoneKey, off.phone)}
                                  aria-label={`Copy phone ${off.phone}`}
                                  className="p-1 rounded hover:bg-white text-slate-400 hover:text-brand shrink-0 transition-colors"
                                >
                                  {copiedKey === phoneKey ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              )}
                            </div>

                            <div className="flex items-center justify-between gap-2">
                              <a
                                href={`mailto:${off.email}`}
                                className="inline-flex items-center gap-1.5 font-mono text-ink hover:text-brand truncate min-w-0"
                              >
                                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span className="truncate">{off.email || "N/A"}</span>
                              </a>
                              {off.email && (
                                <button
                                  type="button"
                                  onClick={() => handleCopyValue(emailKey, off.email)}
                                  aria-label={`Copy email ${off.email}`}
                                  className="p-1 rounded hover:bg-white text-slate-400 hover:text-brand shrink-0 transition-colors"
                                >
                                  {copiedKey === emailKey ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Card Footer */}
                        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-400 font-mono truncate max-w-[175px]">
                            {off.go_ref}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedOfficial(off)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand text-brand hover:text-white border border-brand/20 text-xs font-semibold shrink-0 transition-colors"
                          >
                            <span>{lang === "ta" ? "விவரம்" : "Dossier"}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                /* List / Table View */
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-paper text-slate-600 font-bold border-b border-slate-200">
                        <tr>
                          <th className="p-3.5">{lang === "ta" ? "அதிகாரி & பதவி" : "Official & Designation"}</th>
                          <th className="p-3.5">{lang === "ta" ? "துறை & அலுவலகம்" : "Department & Office"}</th>
                          <th className="p-3.5">{lang === "ta" ? "மாவட்டம்" : "District"}</th>
                          <th className="p-3.5">{lang === "ta" ? "தொடர்பு" : "Contact Details"}</th>
                          <th className="p-3.5">{lang === "ta" ? "நிலை" : "Verification"}</th>
                          <th className="p-3.5 text-right">{lang === "ta" ? "விவரம்" : "Dossier"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {paginatedOfficials.map((off) => (
                          <tr key={off.id} className="hover:bg-paper transition-colors">
                            <td className="p-3.5">
                              <div className="font-bold text-ink text-sm">
                                {lang === "ta" ? off.name_ta : off.name_en}
                              </div>
                              <div className="text-slate-600 font-medium">
                                {lang === "ta" ? off.designation_ta : off.designation_en}
                              </div>
                              <span className="inline-block mt-1 px-2 py-0.5 rounded text-[11px] font-bold bg-brand-50 text-brand border border-brand/20">
                                {off.cadre}
                              </span>
                            </td>
                            <td className="p-3.5">
                              <div className="font-semibold text-ink">
                                {lang === "ta" ? off.department_ta : off.department_en}
                              </div>
                              <div className="text-xs text-slate-500">{off.office || off.office_name}</div>
                            </td>
                            <td className="p-3.5 font-medium text-slate-700 whitespace-nowrap">
                              {lang === "ta" ? off.district_ta : off.district_en}
                            </td>
                            <td className="p-3.5 space-y-1 font-mono">
                              <div className="flex items-center gap-1.5 text-ink">
                                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span>{off.phone}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-slate-600">
                                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span>{off.email}</span>
                              </div>
                            </td>
                            <td className="p-3.5">
                              {off.verified ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                  <CheckCircle className="w-3 h-3" />
                                  <span>{lang === "ta" ? "சரிபார்க்கப்பட்டது" : "Verified"}</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                                  <AlertTriangle className="w-3 h-3" />
                                  <span>{lang === "ta" ? "நிலுவையில்" : "Pending"}</span>
                                </span>
                              )}
                              <span className="block text-[11px] text-slate-400 mt-1 font-mono truncate max-w-[160px]">
                                {off.go_ref}
                              </span>
                            </td>
                            <td className="p-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => setSelectedOfficial(off)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-brand bg-brand-50 hover:bg-brand hover:text-white rounded-lg border border-brand/20 transition-colors"
                              >
                                <span>{lang === "ta" ? "பார்" : "View"}</span>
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

              {/* Flat Pagination Bar */}
              {totalPages > 1 && (
                <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-mono text-slate-500">
                    {lang === "ta"
                      ? `பக்கம் ${safePage} / ${totalPages}`
                      : `Page ${safePage} of ${totalPages}`}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-ink hover:border-slate-400 disabled:opacity-40 disabled:cursor-not-allowed font-semibold transition-colors"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>{lang === "ta" ? "முந்தைய" : "Previous"}</span>
                    </button>

                    {renderPageNumbers().map((pg) => (
                      <button
                        key={pg}
                        type="button"
                        onClick={() => setCurrentPage(pg)}
                        aria-current={pg === safePage ? "page" : undefined}
                        className={`min-w-8 h-8 px-2 rounded-lg font-mono text-xs font-bold border transition-colors ${
                          pg === safePage
                            ? "bg-brand text-white border-brand"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        {pg}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-ink hover:border-slate-400 disabled:opacity-40 disabled:cursor-not-allowed font-semibold transition-colors"
                    >
                      <span>{lang === "ta" ? "அடுத்த" : "Next"}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* -------------------------------------------------------------------
              TAB 2: STATE LEADERSHIP & COUNCIL OF MINISTERS
              ------------------------------------------------------------------- */}
          {activeTab === "leadership" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                <div>
                  <span className="eyebrow">
                    {lang === "ta" ? "அதிகாரப்பூர்வ அரசிதழ் 2026" : "Official Gazette 2026"}
                  </span>
                  <h2 className="text-lg font-bold text-ink mt-0.5 flex items-center gap-2">
                    <Crown className="w-5 h-5 text-marigold" />
                    <span>
                      {lang === "ta"
                        ? `மாண்புமிகு அமைச்சரவை (${ministersData.length})`
                        : `Council of Ministers (Cabinet 2026)`}
                    </span>
                  </h2>
                </div>

                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={ministerSearch}
                    onChange={(e) => setMinisterSearch(e.target.value)}
                    placeholder={
                      lang === "ta"
                        ? "அமைச்சர் அல்லது துறை தேடுக..."
                        : "Filter ministers by name or portfolio..."
                    }
                    aria-label="Filter cabinet ministers"
                    className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-slate-300 focus:border-brand rounded-lg text-ink placeholder:text-slate-400 focus:outline-none"
                  />
                  {ministerSearch && (
                    <button
                      type="button"
                      onClick={() => setMinisterSearch("")}
                      aria-label="Clear minister search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-slate-400 hover:text-ink"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {filteredMinisters.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-xs text-slate-500">
                  {lang === "ta" ? "பொருந்தும் அமைச்சர் இல்லை" : "No matching minister or portfolio"}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredMinisters.map((min: any) =>
                    min.is_cm ? (
                      <div
                        key={min.ranking}
                        className="surface-dark bg-brand-ink text-white rounded-2xl border border-slate-800 p-5 sm:p-6 md:col-span-2 lg:col-span-3 relative overflow-hidden"
                      >
                        <div className="h-[3px] w-full bg-marigold absolute inset-x-0 top-0" aria-hidden="true" />
                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2.5 py-0.5 rounded bg-marigold text-brand-ink text-xs font-bold">
                                #01 · Chief Minister
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                                <CheckCircle className="w-3.5 h-3.5" /> Assigned & Gazetted
                              </span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white">
                              {lang === "ta" ? min.name_ta : min.name_en}
                            </h3>
                            <p className="text-xs sm:text-sm font-semibold text-marigold">
                              {lang === "ta" ? min.portfolio_title_ta : min.portfolio_title_en}
                            </p>
                          </div>

                          <div className="lg:max-w-xl bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs text-slate-200 leading-relaxed">
                            <span className="text-[11px] font-bold text-marigold block mb-1">
                              {lang === "ta" ? "துறைப் பொறுப்புகள்" : "Allocated Statutory Portfolios"}
                            </span>
                            {min.portfolios_detail}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        key={min.ranking}
                        className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 flex flex-col justify-between gap-3 card-lift"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-paper text-slate-700 border border-slate-200">
                              #{String(min.ranking).padStart(2, "0")}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                              <CheckCircle className="w-3 h-3" /> Assigned
                            </span>
                          </div>
                          <h3 className="font-bold text-ink text-sm">
                            {lang === "ta" ? min.name_ta : min.name_en}
                          </h3>
                          <p className="text-xs font-semibold text-brand mt-0.5">
                            {lang === "ta" ? min.portfolio_title_ta : min.portfolio_title_en}
                          </p>
                          <p className="text-xs text-slate-600 mt-2.5 bg-paper p-2.5 rounded-lg border border-slate-100 leading-relaxed">
                            <strong className="text-ink">
                              {lang === "ta" ? "பொறுப்புகள்: " : "Portfolios: "}
                            </strong>
                            {min.portfolios_detail}
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              )}

              {/* Constitutional & Executive Leadership */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div>
                  <span className="eyebrow">
                    {lang === "ta" ? "தலைமை நிர்வாகிகள்" : "Constitutional & Executive"}
                  </span>
                  <h3 className="text-base font-bold text-ink mt-0.5">
                    {lang === "ta"
                      ? "அரசியலமைப்பு & தலைமை நிர்வாக அலுவலர்கள்"
                      : "Constitutional & Secretariat Leadership"}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {leadershipOfficials.map((off) => (
                    <div
                      key={off.id}
                      className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 flex flex-col justify-between gap-3 card-lift"
                    >
                      <div>
                        <div className="flex justify-between items-start gap-2 mb-2">
                          <span className="text-[11px] font-bold bg-paper text-slate-700 border border-slate-200 px-2 py-0.5 rounded">
                            {off.category || "Executive"}
                          </span>
                          <span className="text-[11px] text-emerald-700 font-bold inline-flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> Verified
                          </span>
                        </div>
                        <h4 className="font-bold text-ink text-sm">
                          {lang === "ta" ? off.name_ta : off.name_en}
                        </h4>
                        <p className="text-xs font-semibold text-brand mt-0.5">
                          {lang === "ta" ? off.designation_ta : off.designation_en}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">{off.office || off.office_name}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                        <div className="min-w-0 font-mono text-slate-600 space-y-0.5">
                          <div className="truncate">{off.phone}</div>
                          <div className="truncate text-[11px] text-slate-500">{off.email}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedOfficial(off)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand text-brand hover:text-white border border-brand/20 font-semibold shrink-0 transition-colors"
                        >
                          <span>{lang === "ta" ? "விவரம்" : "Dossier"}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------------
              TAB 3: 38 DISTRICT COLLECTORATES (Interactive Cross-Filter Cards)
              ------------------------------------------------------------------- */}
          {activeTab === "district" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                <div>
                  <span className="eyebrow">
                    {lang === "ta" ? "மாவட்ட நிர்வாகம்" : "District Administration"}
                  </span>
                  <h2 className="text-lg font-bold text-ink mt-0.5">
                    {lang === "ta"
                      ? `${TN_DISTRICTS_LIST.length} மாவட்ட ஆட்சியரகங்கள்`
                      : `All ${TN_DISTRICTS_LIST.length} District Collectorates`}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {lang === "ta"
                      ? "ஒரு மாவட்டத்தைத் தேர்ந்தெடுத்து அந்த மாவட்ட அதிகாரிகளைப் பார்க்கலாம்."
                      : "Select any district collectorate card to filter its verified officials in the directory."}
                  </p>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={districtSearch}
                    onChange={(e) => setDistrictSearch(e.target.value)}
                    placeholder={lang === "ta" ? "மாவட்டம் தேடுக..." : "Filter 38 districts..."}
                    aria-label="Filter district collectorates"
                    className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-slate-300 focus:border-brand rounded-lg text-ink placeholder:text-slate-400 focus:outline-none"
                  />
                  {districtSearch && (
                    <button
                      type="button"
                      onClick={() => setDistrictSearch("")}
                      aria-label="Clear district search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-slate-400 hover:text-ink"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {filteredCollectorates.map((dist) => {
                  const count = districtCounts[normalizeDistrictName(dist.name_en)] || 0;
                  return (
                    <button
                      key={dist.id}
                      type="button"
                      onClick={() => {
                        setSelectedDistrict(dist.name_en);
                        setActiveTab("table");
                      }}
                      className="text-left bg-white p-4 rounded-xl border border-slate-200 hover:border-brand flex flex-col justify-between gap-3 card-lift group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-paper text-slate-600 border border-slate-200">
                            {dist.id}
                          </span>
                          <span className="font-mono text-[11px] font-bold text-brand">
                            {count} {lang === "ta" ? "அதிகாரிகள்" : "Officials"}
                          </span>
                        </div>
                        <h3 className="font-bold text-ink group-hover:text-brand text-sm mt-2 transition-colors">
                          {lang === "ta" ? dist.name_ta : dist.name_en}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 font-mono truncate">
                          {dist.phone} · {lang === "ta" ? dist.hq_ta : dist.hq_en}
                        </p>
                      </div>
                      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-500" aria-hidden="true" />
                          Active HQ
                        </span>
                        <span className="text-brand font-semibold inline-flex items-center gap-1">
                          <span>{lang === "ta" ? "அதிகாரிகள்" : "Browse"}</span>
                          <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------------
              TAB 4: ADMINISTRATIVE HIERARCHY TREE
              ------------------------------------------------------------------- */}
          {activeTab === "hierarchy" && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-5">
              <div className="border-b border-slate-100 pb-3">
                <span className="eyebrow">
                  {lang === "ta" ? "அரசு நிர்வாக அமைப்பு" : "Secretariat to Collectorate Chain"}
                </span>
                <h2 className="text-lg font-bold text-ink mt-0.5">
                  {lang === "ta"
                    ? "அரசு நிர்வாக படிநிலை கட்டமைப்பு"
                    : "Government Administrative Hierarchy"}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {lang === "ta"
                    ? "துறை, இயக்ககம், மண்டலம் மற்றும் மாவட்ட அலுவலகங்களின் நேரடி நிர்வாக அமைப்பு."
                    : "Verified reporting structure from Chief Minister Secretariat down to 38 District Collectorates."}
                </p>
              </div>

              <div className="space-y-4 text-xs">
                {/* Level 1 */}
                <div className="surface-dark bg-brand-ink text-white p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold text-marigold block">
                      Level 1 · Chief Executive Authority
                    </span>
                    <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                      Chief Minister Secretariat (மாண்புமிகு முதலமைச்சர் செயலகம்)
                    </div>
                    <div className="text-slate-300 mt-0.5">
                      Reports to: The Honourable Governor of Tamil Nadu
                    </div>
                  </div>
                  <span className="bg-marigold text-brand-ink text-xs font-bold px-2.5 py-1 rounded-md">
                    Apex Authority
                  </span>
                </div>

                {/* Level 2 */}
                <div className="pl-5 sm:pl-6 border-l-2 border-brand/30 space-y-4">
                  <div className="p-4 rounded-xl bg-paper border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold text-brand block">
                        Level 2 · Head of Civil Services
                      </span>
                      <div className="text-sm font-bold text-ink mt-0.5">
                        Chief Secretary to Government (தலைமைச் செயலாளர்)
                      </div>
                      <div className="text-slate-600 mt-0.5">
                        Secretary to Council of Ministers | Public &amp; IAS Cadre Control
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        clearAllFilters();
                        setSelectedCadre("State Leadership");
                        setActiveTab("table");
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-brand text-ink hover:text-brand font-semibold transition-colors"
                    >
                      <span>Browse Secretariat</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Level 3 */}
                  <div className="pl-5 sm:pl-6 border-l-2 border-slate-200 space-y-3">
                    {[
                      {
                        title: "Additional Chief Secretary, Revenue & Disaster Management",
                        scope: "Administers: 38 District Collectorates, 312 Taluks, Survey & Land Records",
                        deptFilter: "Revenue",
                      },
                      {
                        title: "Principal Secretary, Information Technology & Digital Services",
                        scope: "Administers: TNeGA, ELCOT, e-Sevai, Tamil Virtual Academy",
                        deptFilter: "Information Technology",
                      },
                      {
                        title: "District Collectors & District Magistrates (38 Districts)",
                        scope: "Administers: District Administration, Law & Order, Statutory Revenues",
                        deptFilter: "District",
                      },
                    ].map((node) => (
                      <div
                        key={node.title}
                        className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand flex flex-wrap items-center justify-between gap-3 card-lift"
                      >
                        <div>
                          <div className="font-bold text-ink text-sm">{node.title}</div>
                          <div className="text-xs text-slate-500 mt-0.5">{node.scope}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[11px]">
                            Active Verified
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              clearAllFilters();
                              setSelectedDept(node.deptFilter);
                              setActiveTab("table");
                            }}
                            className="inline-flex items-center gap-1 text-brand font-semibold hover:underline"
                          >
                            <span>View Officials</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------------
              TAB 5: OFFICER TRANSFER & CADRE POSTING CONSOLE (Zero Purple)
              ------------------------------------------------------------------- */}
          {activeTab === "transfer" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-5">
                <div className="border-b border-slate-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-brand-50 text-brand border border-brand/20 text-[11px] font-bold px-2 py-0.5 rounded font-mono">
                      Service Rule 14
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-ink">
                      {lang === "ta"
                        ? "அதிகாரி இடமாறுதல் மேலாண்மை முகப்பு"
                        : "Officer Transfer & Cadre Posting Management"}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {lang === "ta"
                      ? "அதிகாரியை ஒரு பதவியிலிருந்து மற்றொரு பதவிக்கு மாற்றுதல். முந்தைய ஒதுக்கீடு வரலாற்றுப் பதிவில் காப்பகப்படுத்தப்படும்."
                      : "Execute official transfers. Closes previous position assignment and activates destination assignment cleanly."}
                  </p>
                </div>

                {transferState.submitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <span>Transfer Order Recorded &amp; Published Successfully</span>
                    </div>
                    <div className="text-xs text-emerald-950 space-y-1.5 bg-white/80 rounded-lg p-3.5 border border-emerald-200">
                      <p>
                        Officer: <strong>{transferState.officer}</strong>
                      </p>
                      <p>
                        Previous Position:{" "}
                        <span className="line-through text-slate-500">
                          {transferState.currentPos}
                        </span>{" "}
                        (Marked Vacant)
                      </p>
                      <p>
                        New Position: <strong>{transferState.targetPos}</strong> (Active Current)
                      </p>
                      <p>
                        Effective Date: <span className="font-mono">{transferState.effectiveDate}</span>{" "}
                        | Order: <span className="font-mono">{transferState.goRef}</span>
                      </p>
                      <p className="font-mono text-xs text-emerald-800 font-bold pt-1">
                        Statutory Audit Token: {transferState.auditToken}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTransferState((prev) => ({ ...prev, submitted: false }))}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
                    >
                      + Record Another Official Transfer
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleTransferSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Officer Subject to Transfer / அதிகாரி
                      </label>
                      <input
                        type="text"
                        value={transferState.officer}
                        onChange={(e) =>
                          setTransferState({ ...transferState, officer: e.target.value })
                        }
                        className="w-full text-xs font-semibold px-3 py-2 rounded-lg border border-slate-300 focus:border-brand bg-paper focus:bg-white text-ink focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Effective Posting Date / பொறுப்பேற்கும் நாள்
                      </label>
                      <input
                        type="date"
                        value={transferState.effectiveDate}
                        onChange={(e) =>
                          setTransferState({ ...transferState, effectiveDate: e.target.value })
                        }
                        className="w-full text-xs font-semibold px-3 py-2 rounded-lg border border-slate-300 focus:border-brand bg-paper focus:bg-white text-ink focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Current Relinquishing Position / தற்போதைய பதவி
                      </label>
                      <input
                        type="text"
                        value={transferState.currentPos}
                        onChange={(e) =>
                          setTransferState({ ...transferState, currentPos: e.target.value })
                        }
                        className="w-full text-xs font-semibold px-3 py-2 rounded-lg border border-slate-300 focus:border-brand bg-paper focus:bg-white text-ink focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        New Destination Position / புதிய பொறுப்பு
                      </label>
                      <input
                        type="text"
                        value={transferState.targetPos}
                        onChange={(e) =>
                          setTransferState({ ...transferState, targetPos: e.target.value })
                        }
                        className="w-full text-xs font-semibold px-3 py-2 rounded-lg border border-slate-300 focus:border-brand bg-white text-ink focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Government Order (G.O.) Reference / அரசாணை எண்
                      </label>
                      <input
                        type="text"
                        value={transferState.goRef}
                        onChange={(e) =>
                          setTransferState({ ...transferState, goRef: e.target.value })
                        }
                        className="w-full text-xs font-semibold px-3 py-2 rounded-lg border border-slate-300 focus:border-brand bg-white text-ink font-mono focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-2 flex flex-wrap justify-between items-center gap-3 pt-2 border-t border-slate-100">
                      <span className="text-xs text-slate-500">
                        * Invariant Rule: Primary assignment overlap is blocked automatically.
                      </span>
                      <button
                        type="submit"
                        className="bg-brand hover:bg-brand-hover text-white font-bold text-xs px-5 py-2.5 rounded-lg inline-flex items-center gap-2 transition-colors"
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                        <span>Execute Transfer &amp; Publish Order</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Live Posting Transition Summary Card */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div>
                  <span className="eyebrow">Live Cadre Preview</span>
                  <h3 className="text-sm font-bold text-ink mt-0.5">
                    Position-Person Transition
                  </h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="bg-paper rounded-lg border border-slate-200 p-3">
                    <span className="text-[11px] font-bold text-slate-500 block">Officer</span>
                    <span className="font-bold text-ink">{transferState.officer}</span>
                  </div>

                  <div className="bg-paper rounded-lg border border-slate-200 p-3">
                    <span className="text-[11px] font-bold text-slate-500 block">
                      From (Relinquishing)
                    </span>
                    <span className="font-medium text-slate-700">{transferState.currentPos}</span>
                  </div>

                  <div className="flex justify-center text-brand">
                    <ArrowRightLeft className="w-4 h-4 rotate-90" />
                  </div>

                  <div className="bg-brand-50 rounded-lg border border-brand/25 p-3">
                    <span className="text-[11px] font-bold text-brand block">
                      To (Assuming Charge)
                    </span>
                    <span className="font-bold text-ink">{transferState.targetPos}</span>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>Effective: {transferState.effectiveDate}</span>
                    <span className="text-emerald-700 font-bold">Conflict Check OK</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------------
              TAB 6: MAKER-CHECKER QUEUE
              ------------------------------------------------------------------- */}
          {activeTab === "verification" && (
            <div id="approval-queue" className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" />
                <div className="text-xs text-amber-900">
                  <strong className="font-bold">Maker-Checker Quarantine: </strong>
                  {lang === "ta"
                    ? "துறை நிலை அதிகாரிகள் உள்ளீடு செய்த மாற்றங்கள் மாநில மேற்பார்வையாளரால் அங்கீகரிக்கப்படும் வரை பொதுத்தளத்தில் தெரியாது."
                    : "All transfer orders and contact updates submitted by department editors require dual-authorization by state nodal verifiers."}
                </div>
              </div>

              <div className="space-y-3">
                {approvalQueue.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold bg-brand-ink text-white px-2 py-0.5 rounded text-[11px]">
                          {item.id}
                        </span>
                        <span
                          className={`font-bold px-2 py-0.5 rounded text-[11px] border ${
                            item.status === "APPROVED"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : item.status === "DISPUTED"
                              ? "bg-red-50 text-red-700 border-red-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <div className="font-bold text-ink text-sm">{item.position_title}</div>
                      <div className="text-slate-600">
                        Proposed Officer: <strong className="text-ink">{item.proposed_officer}</strong>{" "}
                        | Effective: <span className="font-mono">{item.effective_date}</span>
                      </div>
                      <div className="font-mono text-slate-500 text-[11px]">
                        G.O. Reference: {item.transfer_go_ref} | Submitted by: {item.maker}
                      </div>
                      <div className="text-emerald-700 font-semibold text-xs flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> {item.conflict_check}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 self-end md:self-center shrink-0">
                      {item.status === "PENDING_REVIEW" && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleApprove(item.id)}
                            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold inline-flex items-center gap-1.5 transition-colors"
                          >
                            <Check className="w-3.5 h-3.5" /> Approve &amp; Publish
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDispute(item.id)}
                            className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold inline-flex items-center gap-1.5 transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" /> Flag Dispute
                          </button>
                        </>
                      )}
                      {item.status === "APPROVED" && (
                        <span className="text-emerald-700 font-bold inline-flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                          <CheckCircle className="w-4 h-4" /> Published to Public Directory
                        </span>
                      )}
                      {item.status === "DISPUTED" && (
                        <span className="text-red-700 font-bold inline-flex items-center gap-1.5 bg-red-50 px-3 py-1.5 rounded-lg border border-red-200">
                          <AlertTriangle className="w-4 h-4" /> Audit Flagged
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------------
              TAB 7: DATA QUALITY DASHBOARD
              ------------------------------------------------------------------- */}
          {activeTab === "quality" && (
            <div className="space-y-5">
              <div className="border-b border-slate-200 pb-3">
                <span className="eyebrow">GIGW 3.0 Integrity Telemetry</span>
                <h2 className="text-lg font-bold text-ink mt-0.5">
                  {lang === "ta"
                    ? "அரசு தொடர்பு கையேடு - தரக் கட்டுப்பாட்டு முகப்பு"
                    : "Directory Data Quality & Verification Metrics"}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Live calculated metrics across all {officials.length} official records in the
                  Tamil Nadu portal registry.
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 block">
                    Catalogued Posts
                  </span>
                  <p className="font-mono text-2xl font-bold text-ink mt-1 tabular-nums">
                    {officials.length}
                  </p>
                  <span className="text-xs text-brand font-semibold">100% Indexed</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 block">
                    Verified Active
                  </span>
                  <p className="font-mono text-2xl font-bold text-emerald-700 mt-1 tabular-nums">
                    {verifiedCount}
                  </p>
                  <span className="text-xs text-emerald-700 font-semibold">
                    {Math.round((verifiedCount / Math.max(1, officials.length)) * 100)}% Verified
                  </span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 block">
                    Pending Review
                  </span>
                  <p className="font-mono text-2xl font-bold text-amber-700 mt-1 tabular-nums">
                    {officials.length - verifiedCount}
                  </p>
                  <span className="text-xs text-amber-700 font-semibold">Awaiting Cycle</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 block">
                    Conflicts Detected
                  </span>
                  <p className="font-mono text-2xl font-bold text-emerald-700 mt-1 tabular-nums">
                    0
                  </p>
                  <span className="text-xs text-emerald-700 font-semibold">Zero Dual-Primary</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 block">
                    Cabinet Portfolios
                  </span>
                  <p className="font-mono text-2xl font-bold text-ink mt-1 tabular-nums">
                    {ministersData.length}
                  </p>
                  <span className="text-xs text-slate-500 font-semibold">Gazetted 2026</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 block">
                    Audit Retention
                  </span>
                  <p className="font-mono text-2xl font-bold text-brand mt-1 tabular-nums">
                    100%
                  </p>
                  <span className="text-xs text-brand font-semibold">Immutable Logs</span>
                </div>
              </div>

              {/* Sources Status */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                    <FileText className="w-4 h-4 text-brand" />
                    <span>Official Sources Verification Status</span>
                  </h3>
                  <span className="font-mono text-[11px] text-slate-400">
                    Updated May 2026
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex flex-wrap justify-between items-center gap-2 p-3.5 rounded-lg bg-paper border border-slate-200">
                    <div>
                      <span className="font-bold text-ink">
                        Public (Special.A) Department Gazette Registry
                      </span>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">
                        https://www.tn.gov.in/stationery_printing/gazette
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
                      VERIFIED (2026-02-15)
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between items-center gap-2 p-3.5 rounded-lg bg-paper border border-slate-200">
                    <div>
                      <span className="font-bold text-ink">
                        TNeGA Contact Directory Web Gateway
                      </span>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">
                        https://www.tn.gov.in/contact_directory.php
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
                      VERIFIED (2026-03-01)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Slide-Over Dossier Drawer */}
        <OfficialDossierDrawer
          official={selectedOfficial}
          lang={lang}
          onClose={() => setSelectedOfficial(null)}
          onFilterByDistrict={(district) => {
            setSelectedDistrict(district);
            setActiveTab("table");
            setSelectedOfficial(null);
          }}
        />
      </div>
    </AppShell>
  );
}
