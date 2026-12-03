"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileText,
  MapPin,
  Clock,
  ArrowRight,
  Search,
  Building2,
  Users,
  Award,
  FileCheck2,
  PhoneCall,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  CheckCircle,
  GraduationCap,
  Briefcase,
  Download,
  ShieldCheck,
  ShieldAlert,
  Landmark,
  Compass,
  Home as HomeIcon,
  LayoutDashboard,
  BarChart3,
  Activity,
  AlertCircle,
  LayoutGrid,
  List,
} from "lucide-react";

import GovernmentHeader from "@/components/navigation/GovernmentHeader";
import QuickAccessBar from "@/components/navigation/QuickAccessBar";
import FooterSitemap from "@/components/navigation/FooterSitemap";
import StandardHeaderControls from "@/components/navigation/StandardHeaderControls";

import {
  MOST_USED_SERVICES,
  INLINE_SERVICE_CATEGORIES,
  LIFE_SITUATIONS_DATA,
  CONSTITUTIONAL_PILLARS,
  E_GOVERNANCE_PORTALS,
  NOTICE_BOARD_DATA,
  TOURISM_HIGHLIGHTS,
  EMERGENCY_HELPLINES,
  TN_DISTRICTS_LIST,
} from "@/data/navigation";

const iconMap: Record<string, any> = {
  FileText,
  MapPin,
  Clock,
  Award,
  Users,
  FileCheck2,
  PhoneCall,
  Building2,
  GraduationCap,
  Briefcase,
  Landmark,
  ShieldCheck,
  Compass,
};

export default function Home() {
  const [lang, setLang] = useState<"ta" | "en">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [inlineCategoryTab, setInlineCategoryTab] = useState("cat-cert");
  const [popularServicesView, setPopularServicesView] = useState<"card" | "list">("card");
  const [selectedNoticeTab, setSelectedNoticeTab] = useState<"gos" | "notifications" | "circulars" | "tenders" | "recruitment" | "announcements">("gos");
  const [selectedDistrict, setSelectedDistrict] = useState("DIS-03"); // Chennai default
  const [dirSearchQuery, setDirSearchQuery] = useState("");

  // Persist sidebar state & keyboard shortcut Ctrl+B
  useEffect(() => {
    const saved = localStorage.getItem("tngov_sidebar_collapsed");
    if (saved !== null) {
      setSidebarCollapsed(saved === "true");
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setSidebarCollapsed((prev) => {
          const next = !prev;
          localStorage.setItem("tngov_sidebar_collapsed", String(next));
          return next;
        });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Left Sidebar Canonical Navigation (Single source of truth per P0 mandate)
  const publicSidebarNav = [
    {
      href: "/",
      label_en: "Home",
      label_ta: "முகப்பு",
      icon: HomeIcon,
      active: true,
      subsections: [
        { href: "#popular-services", label_en: "Popular Services", label_ta: "விரைவு சேவைகள்" },
        { href: "#welfare-schemes", label_en: "Welfare Schemes", label_ta: "நலத்திட்டங்கள்" },
      ],
    },
    {
      href: "/services",
      label_en: "Citizen Services",
      label_ta: "பொதுமக்கள் சேவைகள்",
      icon: FileText,
      badge: "64+",
      subsections: [
        { href: "#popular-services", label_en: "Priority Services", label_ta: "முக்கிய சேவைகள்" },
        { href: "#services-by-category", label_en: "14 Domains", label_ta: "14 முதன்மை பிரிவுகள்" },
        { href: "#service-action-panel", label_en: "Action Panel", label_ta: "நேரடி நடவடிக்கை பலகை" },
        { href: "#life-situations", label_en: "Life Stages", label_ta: "வாழ்க்கை சூழல்" },
      ],
    },
    {
      href: "/schemes",
      label_en: "Schemes & Benefits",
      label_ta: "திட்டங்கள் & பயன்கள்",
      icon: Award,
      subsections: [
        { href: "#welfare-schemes", label_en: "Flagship Schemes", label_ta: "அரசு திட்டங்கள்" },
        { href: "#egov-portals", label_en: "e-Gov Portals", label_ta: "மின்-ஆளுமை போர்டல்" },
      ],
    },
    {
      href: "/grievances",
      label_en: "Grievances (1100)",
      label_ta: "குறைதீர்ப்பு (1100)",
      icon: ShieldAlert,
      badge: "Track",
      subsections: [
        { href: "#emergency-help", label_en: "CM 1100 Helpline", label_ta: "1100 உதவி மையம்" },
      ],
    },
    {
      href: "/contact-directory",
      label_en: "Contact Directory",
      label_ta: "அரசு தொடர்பு வழிகாட்டி",
      icon: Users,
      badge: "857+",
      subsections: [
        { href: "#contact-directory-preview", label_en: "Directory Search", label_ta: "தொடர்பு தேடல்" },
        { href: "/contact-directory?tab=leadership", label_en: "Ministers Cabinet (35)", label_ta: "அமைச்சரவை (35)" },
      ],
    },
    {
      href: "/departments",
      label_en: "Departments",
      label_ta: "அரசுத் துறைகள்",
      icon: Building2,
      subsections: [
        { href: "#districts-departments", label_en: "Districts & Depts", label_ta: "மாவட்டங்கள் & துறைகள்" },
        { href: "/departments", label_en: "42 Department Profiles", label_ta: "42 துறை விவரங்கள்" },
      ],
    },
    {
      href: "/districts",
      label_en: "Districts (38)",
      label_ta: "மாவட்டங்கள்",
      icon: MapPin,
      subsections: [
        { href: "#districts-departments", label_en: "38 Collectorates", label_ta: "38 ஆட்சியரகங்கள்" },
      ],
    },
    {
      href: "/documents",
      label_en: "Government Orders",
      label_ta: "அரசாணைகள் (G.O.)",
      icon: FileCheck2,
      subsections: [
        { href: "#orders-notices", label_en: "Orders & Notices", label_ta: "அரசாணைகள் பலகை" },
        { href: "#announcements", label_en: "TNPSC Recruitment", label_ta: "வேலைவாய்ப்பு அறிவிப்பு" },
      ],
    },
    { href: "/performance", label_en: "Govt Performance", label_ta: "செயல்திறன் அறிக்கை", icon: BarChart3 },
    {
      href: "/about",
      label_en: "About Tamil Nadu",
      label_ta: "தமிழ்நாடு பற்றி",
      icon: Landmark,
      subsections: [
        { href: "#governance-admin", label_en: "Constitutional Governance", label_ta: "அரசியலமைப்பு கட்டமைப்பு" },
        { href: "#tourism", label_en: "Heritage & Tourism", label_ta: "சுற்றுலா & கலாச்சாரம்" },
      ],
    },
    { href: "#emergency-help", label_en: "Emergency & Help", label_ta: "அவசர உதவி எண்கள்", icon: PhoneCall },
  ];

  const officialSidebarNav = [
    { href: "/", label_en: "Overview Dashboard", label_ta: "கண்காணிப்பு பலகை", icon: LayoutDashboard, active: true },
    { href: "/grievances", label_en: "Grievance Queue", label_ta: "மனு மேலாண்மை வரிசை", icon: ShieldAlert, badge: "Active" },
    { href: "/performance", label_en: "Department KPIs", label_ta: "செயல்திறன் குறிகாட்டிகள்", icon: BarChart3 },
    { href: "/services", label_en: "Service Catalogs", label_ta: "சேவை அட்டவணை", icon: FileText },
    { href: "/schemes", label_en: "Scheme Sanctions", label_ta: "திட்ட ஒப்புதல்கள்", icon: Award },
    { href: "/contact-directory", label_en: "Officer Directory", label_ta: "அலுவலர் வழிகாட்டி", icon: Users },
    { href: "/departments", label_en: "Line Departments", label_ta: "இணைப்புத் துறைகள்", icon: Building2 },
    { href: "/documents", label_en: "Gazette & G.O. Repository", label_ta: "அரசாணை ஆவணங்கள்", icon: FileCheck2 },
    { href: "/contact-directory#approval-queue", label_en: "Maker-Checker Queue", label_ta: "ஒப்புதல் சரிபார்ப்பு", icon: CheckCircle, badge: "Audit" },
    { href: "/about", label_en: "Administrative Manual", label_ta: "நிர்வாகக் குறிப்பேடு", icon: Landmark },
  ];

  const activeSidebarNav = workspace === "official" ? officialSidebarNav : publicSidebarNav;

  const [aiResult, setAiResult] = useState<null | {
    title: string;
    answer: string;
    eligibility?: string;
    docs?: string;
    sla?: number;
    url: string;
    citation: string;
    guardrail: string;
  }>(null);

  const handleSearch = (q: string) => {
    const query = q.trim().toLowerCase();
    if (!query) return;

    if (query.includes("patta") || query.includes("பட்டா") || query.includes("chitta")) {
      setAiResult({
        title: lang === "ta" ? "பட்டா மாறுதல் & நில ஆவணங்கள்" : "Patta Transfer & Land Records",
        answer:
          lang === "ta"
            ? "நில உரிமை மாற்றம் மற்றும் பட்டா மாறுதல் விண்ணப்பம் வருவாய்த் துறை இணையதளத்தில் செய்யப்பட வேண்டும்."
            : "Patta transfer application is processed through the Revenue and Disaster Management e-Services portal.",
        eligibility:
          lang === "ta"
            ? "செல்லுபடியாகும் கிரயப் பத்திரம் அல்லது வாரிசு உரிமை ஆவணம்."
            : "Valid registered sale deed or legal heir certificate.",
        docs:
          lang === "ta"
            ? "கிரயப் பத்திரம், வில்லங்கச் சான்று (EC), ஆதார் அட்டை."
            : "Sale deed, Encumbrance Certificate, Aadhaar.",
        sla: 30,
        url: "/services/land",
        citation: "Revenue Dept Statutory Citizen Charter 2026",
        guardrail: "Zero-Generation Service Grounding",
      });
    } else if (query.includes("community") || query.includes("சாதி") || query.includes("income") || query.includes("வருமான")) {
      setAiResult({
        title: lang === "ta" ? "சான்றிதழ் சேவைகள் (இ-சேவை மையம்)" : "Certificate Services (e-Sevai)",
        answer:
          lang === "ta"
            ? "வருமானம் மற்றும் சாதிச் சான்றிதழ்கள் இ-சேவை மையம் அல்லது இணையதளம் வழியாக 15 நாட்களில் வழங்கப்படுகின்றன."
            : "Community and Income certificates are statutory e-Sevai services delivered in 15 working days.",
        eligibility:
          lang === "ta"
            ? "தமிழ்நாட்டில் நிரந்தரமாக வசிக்கும் தகுதிவாய்ந்த குடிமக்கள்."
            : "Permanent resident of Tamil Nadu belonging to eligible category.",
        docs:
          lang === "ta"
            ? "ஆதார் அட்டை, குடும்ப அட்டை (Ration Card), முந்தைய சான்றிதழ்."
            : "Aadhaar Card, Ration Card, Parent/Self prior certificate.",
        sla: 15,
        url: "/services/certificates",
        citation: "G.O. Ms. No. 14 Revenue & Disaster Management",
        guardrail: "Zero-Generation Service Grounding",
      });
    } else {
      setAiResult({
        title: lang === "ta" ? "அரசு தகவல் உதவி (Citizen Search)" : "Citizen Information Search",
        answer:
          lang === "ta"
            ? `"${q}" தொடர்பான சரிபார்க்கப்பட்ட தகவல்கள் அரசு தொடர்பு கையேடு மற்றும் சேவைத் தொகுப்பில் உள்ளன.`
            : `Verified information matching "${q}" is indexed in the official Contact Directory and Service Catalog.`,
        url: `/search?q=${encodeURIComponent(q)}`,
        citation: "Tamil Nadu Government Master Registry",
        guardrail: "Zero-Generation Service Grounding",
      });
    }
  };

  const currentDistrictData =
    TN_DISTRICTS_LIST.find((d) => d.id === selectedDistrict) || TN_DISTRICTS_LIST[2];

  const currentInlineCategory =
    INLINE_SERVICE_CATEGORIES.find((c) => c.id === inlineCategoryTab) ||
    INLINE_SERVICE_CATEGORIES[0];

  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden flex flex-col font-sans transition-colors bg-paper text-ink">
      {/* =========================================================================
          SECTION 1 & 2: STANDARD UNIFIED TOP BAR + COMPACT PORTAL SUB-NAV
          ========================================================================= */}
      <header className="sticky top-0 md:static shrink-0 relative z-40 bg-white">
        {/* 1. Standard Top Header Bar (Matches AppShell across entire website) */}
        <div className="border-b border-slate-200 bg-white text-ink flex items-center justify-between px-3 md:px-4 py-2 select-none gap-2">
          <div className="flex items-center gap-2 md:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                const next = !sidebarCollapsed;
                setSidebarCollapsed(next);
                localStorage.setItem("tngov_sidebar_collapsed", String(next));
              }}
              title={`Toggle sidebar (Ctrl+B) - Currently ${sidebarCollapsed ? "Collapsed" : "Expanded"}`}
              aria-label={`Toggle left sidebar - currently ${sidebarCollapsed ? "collapsed" : "expanded"}`}
              className="hidden md:inline-flex icon-btn shrink-0"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>

            <Link
              href="/"
              className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-brand rounded min-w-0"
            >
              <div className="emblem-plate w-8 h-8 rounded-full bg-white border border-slate-200 p-0.5 flex items-center justify-center shrink-0">
                <img
                  src={`${process.env.NODE_ENV === "production" ? (process.env.NEXT_PUBLIC_BASE_PATH || "/govt-website-tn2.0") : ""}/tn-emblem.png`}
                  alt="TN Emblem"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = "/tn-emblem.png";
                  }}
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-xs md:text-sm text-brand leading-tight truncate">
                  {lang === "ta" ? "தமிழ்நாடு அரசு" : "Government of Tamil Nadu"}
                </span>
                <span className="text-xs text-slate-500 hidden sm:inline leading-tight truncate">
                  {lang === "ta"
                    ? "டிஜிட்டல் பொது சேவை தளம் 2.0"
                    : "Digital Portal 2.0 | GIGW 3.0 Verified"}
                </span>
              </div>
            </Link>
          </div>

          <StandardHeaderControls
            workspace={workspace}
            onWorkspaceChange={setWorkspace}
            lang={lang}
            onLanguageChange={setLang}
          />
        </div>

        {/* 2. Compact Secondary Strip: Quick Access & Sections/Contacts/Departments Menus */}
        <GovernmentHeader
          lang={lang}
          onSearch={(q) => handleSearch(q)}
          isHomepage={true}
        />

        {/* Quick Access Action Strip (Mobile/Tablet drawer & overflow fallback) */}
        <div className="lg:hidden">
          <QuickAccessBar lang={lang} />
        </div>
      </header>

      {/* 2-COLUMN APPLICATION SHELL: FIXED LEFT SIDEBAR + INDEPENDENTLY SCROLLABLE MAIN CONTENT */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* DESKTOP FIXED LEFT SIDEBAR */}
        <aside
          aria-label="Main Navigation"
          className={`hidden md:flex flex-col flex-shrink-0 h-full min-h-0 overflow-hidden transition-all duration-200 border-r border-slate-200 bg-white text-slate-700 select-none ${
            sidebarCollapsed ? "w-[64px]" : "w-[220px]"
          }`}
        >
          {/* Workspace Indicator & Collapse Toggle */}
          <div
            className={`shrink-0 px-3 py-2 border-b border-slate-100 flex items-center ${
              sidebarCollapsed ? "justify-center" : "justify-between"
            }`}
          >
            {!sidebarCollapsed ? (
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-[2px] ${
                    workspace === "official" ? "bg-marigold" : "bg-emerald-500"
                  }`}
                />
                <span className="text-xs font-bold tracking-wider text-slate-500">
                  {workspace === "official"
                    ? lang === "ta"
                      ? "அரசு பணியகம்"
                      : "Official Space"
                    : lang === "ta"
                    ? "மக்கள் தளம்"
                    : "Citizen Portal"}
                </span>
              </div>
            ) : (
              <span
                className={`w-2 h-2 rounded-[2px] ${
                  workspace === "official" ? "bg-marigold" : "bg-emerald-500"
                }`}
                title={workspace === "official" ? "Official" : "Citizen"}
              />
            )}
            <button
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              title={`Toggle sidebar (Ctrl+B) - Currently ${sidebarCollapsed ? "Collapsed" : "Expanded"}`}
              className="p-1 rounded-md border border-transparent hover:border-slate-200 hover:bg-slate-50 text-slate-500 transition-colors"
              aria-label="Toggle Left Sidebar"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-3.5 h-3.5" />
              ) : (
                <ChevronLeft className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Navigation Links with Section Mapping */}
          <nav className="flex-1 min-h-0 overflow-y-auto overscroll-contain py-2 px-1.5 space-y-1 sidebar-scroll">
            {activeSidebarNav.map((item: any) => {
              const Icon = item.icon;
              return (
                <div key={item.href} className="space-y-0.5">
                  <Link
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    title={sidebarCollapsed ? (lang === "ta" ? item.label_ta : item.label_en) : undefined}
                    className={`side-item flex items-center rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors group ${
                      item.active
                        ? "bg-brand-50 text-brand font-semibold"
                        : "text-slate-600 hover:bg-slate-100 hover:text-ink"
                    } ${sidebarCollapsed ? "justify-center" : "gap-2.5"}`}
                  >
                    <Icon
                      className={`w-4 h-4 flex-shrink-0 ${
                        item.active
                          ? "text-brand"
                          : "text-slate-400 group-hover:text-slate-600"
                      }`}
                    />
                    {!sidebarCollapsed && (
                      <span className="flex-1 truncate">
                        {lang === "ta" ? item.label_ta : item.label_en}
                      </span>
                    )}
                    {!sidebarCollapsed && item.badge && (
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded font-bold ${
                          item.active
                            ? "bg-brand text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>

                  {/* Section In-Page Submenu Links */}
                  {!sidebarCollapsed && item.subsections && item.subsections.length > 0 && (
                    <div className="pl-6 pr-1 py-0.5 space-y-0.5 border-l border-slate-100 ml-3">
                      {item.subsections.map((sub: any, sIdx: number) => (
                        <a
                          key={sIdx}
                          href={sub.href}
                          className="block px-2 py-0.5 text-xs text-slate-500 hover:text-brand hover:bg-slate-50 rounded transition-colors truncate"
                        >
                          › {lang === "ta" ? sub.label_ta : sub.label_en}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Landmark for Screen Readers and Skip-Links */}
        <main id="main-content" className="flex-1 min-w-0 min-h-0 md:overflow-y-auto scroll-smooth focus:outline-none">
          {/* =========================================================================
              SECTION 3: CITIZEN SEARCH HERO (Flat Kolam Architectural Hero)
              ========================================================================= */}
          <section
            id="hero-search"
            data-enter=""
            aria-label="Citizen Search Hero"
            className="surface-dark relative bg-brand-ink text-white py-8 md:py-10 px-4 sm:px-6 border-b border-slate-800 overflow-hidden scroll-mt-20"
          >
            {/* Flat Kolam dot field */}
            <div
              className="absolute inset-0 kolam-dots opacity-35 pointer-events-none"
              aria-hidden="true"
            />

            {/* Animated Kolam geometric line-art (draws once on load, rests under reduced-motion) */}
            <svg
              viewBox="0 0 360 360"
              fill="none"
              aria-hidden="true"
              className="kolam-art pointer-events-none select-none hidden md:block absolute -right-10 top-1/2 -translate-y-1/2 w-[360px] h-[360px] opacity-40"
            >
              <rect
                x="60"
                y="60"
                width="240"
                height="240"
                rx="24"
                stroke="#5e86f0"
                strokeWidth="1.5"
                className="k-line"
                style={{ "--len": 960, "--i": 0 } as React.CSSProperties}
              />
              <rect
                x="60"
                y="60"
                width="240"
                height="240"
                rx="24"
                transform="rotate(45 180 180)"
                stroke="#f5b301"
                strokeWidth="1.5"
                className="k-line"
                style={{ "--len": 960, "--i": 1 } as React.CSSProperties}
              />
              <circle
                cx="180"
                cy="180"
                r="84"
                stroke="#8eabfa"
                strokeWidth="1.5"
                className="k-line"
                style={{ "--len": 530, "--i": 2 } as React.CSSProperties}
              />
              <path
                d="M180 42 C220 110, 250 140, 318 180 C250 220, 220 250, 180 318 C140 250, 110 220, 42 180 C110 140, 140 110, 180 42 Z"
                stroke="#5e86f0"
                strokeWidth="1.5"
                className="k-line"
                style={{ "--len": 900, "--i": 3 } as React.CSSProperties}
              />
              {[
                [180, 96],
                [264, 180],
                [180, 264],
                [96, 180],
                [180, 180],
                [120, 120],
                [240, 120],
                [240, 240],
                [120, 240],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={idx === 4 ? 5 : 3.5}
                  fill={idx % 2 === 0 ? "#f5b301" : "#8eabfa"}
                  className="k-dot"
                  style={{ "--i": idx } as React.CSSProperties}
                />
              ))}
            </svg>

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
              <h2
                data-enter-title=""
                className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight"
              >
                {lang === "ta"
                  ? "அனைத்து அரசு சேவைகளும். ஒரே இடத்தில்."
                  : "All Government Services. One Place."}
              </h2>

              <p
                data-enter-item=""
                style={{ "--i": 1 } as React.CSSProperties}
                className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto"
              >
                {lang === "ta"
                  ? "சான்றிதழ்கள், நில ஆவணங்கள், அரசு நலத்திட்டங்கள், அரசாணைகள் மற்றும் 38 மாவட்டங்களின் சேவைகளை உடனடியாகப் பெறுங்கள்."
                  : "Search or browse statutory certificates, land records, welfare benefits, Government Orders, and verified public administration contacts."}
              </p>

              {/* Single Prominent Global Search Bar */}
              <form
                data-enter-item=""
                style={{ "--i": 2 } as React.CSSProperties}
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSearch(searchQuery);
                }}
                className="relative max-w-2xl mx-auto"
                role="search"
              >
                <label htmlFor="hero-search-input" className="sr-only">
                  {lang === "ta" ? "அரசு சேவைகளைத் தேடுக" : "Search government services"}
                </label>
                <input
                  id="hero-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === "ta"
                      ? "உதாரணம்: வருமானச் சான்றிதழ், பட்டா மாறுதல், மகளிர் உரிமைத் தொகை..."
                      : "e.g., Income Certificate, Patta Transfer, Pudhumai Penn, Collector..."
                  }
                  className="surface-card w-full pl-11 pr-36 py-3 text-ink bg-white rounded-xl border border-white/20 text-xs sm:text-sm focus:outline-none"
                />
                <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
                <button
                  type="submit"
                  className="btn btn--primary btn--sm absolute right-1.5 top-1.5 bottom-1.5"
                >
                  {lang === "ta" ? "தேடுக" : "Search"}
                </button>
              </form>

              {/* Suggested Searches & Quick All Services Link */}
              <div
                data-enter-item=""
                style={{ "--i": 3 } as React.CSSProperties}
                className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs"
              >
                <span className="text-slate-300 font-semibold">
                  {lang === "ta" ? "பிரபலமான தேடல்கள்:" : "Popular Searches:"}
                </span>
                {[
                  { en: "Community Certificate", ta: "சாதிச் சான்றிதழ்" },
                  { en: "Patta Transfer", ta: "பட்டா மாறுதல்" },
                  { en: "Magalir Urimai", ta: "மகளிர் உரிமைத் தொகை" },
                  { en: "Government Orders", ta: "அரசாணைகள்" },
                  { en: "CM Helpline", ta: "முதல்வர் உதவி மையம் 1100" },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      const term = lang === "ta" ? item.ta : item.en;
                      setSearchQuery(term);
                      handleSearch(term);
                    }}
                    className="chip chip--dark"
                  >
                    {lang === "ta" ? item.ta : item.en}
                  </button>
                ))}

                <Link
                  href="/services"
                  className="font-bold text-marigold hover:text-white inline-flex items-center gap-1 ml-2"
                >
                  <span>{lang === "ta" ? "அனைத்து சேவைகள்" : "All Services"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Compact Flat Portal Fact Strip */}
              <div
                data-enter-item=""
                style={{ "--i": 4 } as React.CSSProperties}
                className="pt-4 mt-2 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left max-w-3xl mx-auto"
              >
                {[
                  {
                    stat: "64+",
                    label: lang === "ta" ? "குடிமக்கள் சேவைகள்" : "Citizen Services",
                  },
                  {
                    stat: "42",
                    label: lang === "ta" ? "அரசுத் துறைகள்" : "Secretariat Depts",
                  },
                  {
                    stat: "38",
                    label: lang === "ta" ? "மாவட்ட ஆட்சியரகங்கள்" : "District Collectorates",
                  },
                  {
                    stat: "845+",
                    label: lang === "ta" ? "சரிபார்க்கப்பட்ட தொடர்புகள்" : "Verified Officials",
                  },
                ].map((fact, idx) => (
                  <div
                    key={idx}
                    className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 flex items-baseline gap-2"
                  >
                    <span className="font-mono font-bold text-sm text-marigold">
                      {fact.stat}
                    </span>
                    <span className="text-xs text-slate-200 truncate">{fact.label}</span>
                  </div>
                ))}
              </div>

              {/* AI Grounded Result Card */}
              {aiResult && (
                <div
                  role="region"
                  aria-label="Citizen Search Results"
                  className="surface-card max-w-2xl mx-auto text-left bg-white text-ink rounded-xl p-5 border-2 border-brand m-panel"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
                    <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>{aiResult.title}</span>
                    </div>
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                      {aiResult.guardrail}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed mb-3">{aiResult.answer}</p>
                  {aiResult.eligibility && (
                    <p className="text-xs text-slate-600 mb-1">
                      <strong>{lang === "ta" ? "தகுதி:" : "Eligibility:"}</strong> {aiResult.eligibility}
                    </p>
                  )}
                  {aiResult.docs && (
                    <p className="text-xs text-slate-600 mb-2">
                      <strong>{lang === "ta" ? "தேவையான ஆவணங்கள்:" : "Required Documents:"}</strong> {aiResult.docs}
                    </p>
                  )}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-xs text-slate-500 font-mono">
                      Source: {aiResult.citation}
                    </span>
                    <Link
                      href={aiResult.url}
                      className="link inline-flex items-center gap-1"
                    >
                      <span>{lang === "ta" ? "விண்ணப்பிக்கவும்" : "Proceed to Service"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Quick In-Page Section Jump Navigation Strip */}
          <nav
            aria-label="Homepage Sections Quick Navigation"
            className="sticky top-0 z-30 bg-white border-b border-slate-200 py-2 px-3 sm:px-6"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 overflow-x-auto scroll-thin">
              <span className="text-xs font-bold text-slate-500 shrink-0 hidden sm:inline">
                {lang === "ta" ? "பிரிவுகளுக்கு செல்ல:" : "Jump to Section:"}
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 scroll-thin">
                {[
                  { id: "popular-services", label_en: "Popular Services", label_ta: "விரைவு சேவைகள்" },
                  { id: "services-by-category", label_en: "14 Domains", label_ta: "சேவைப் பிரிவுகள்" },
                  { id: "service-action-panel", label_en: "Action Panel", label_ta: "நேரடி சேவைகள்" },
                  { id: "life-situations", label_en: "Life Stages", label_ta: "வாழ்க்கை சூழல்" },
                  { id: "welfare-schemes", label_en: "Schemes", label_ta: "நலத்திட்டங்கள்" },
                  { id: "governance-admin", label_en: "Governance", label_ta: "அரசு கட்டமைப்பு" },
                  { id: "contact-directory-preview", label_en: "Contacts", label_ta: "தொடர்பு கையேடு" },
                  { id: "districts-departments", label_en: "38 Districts", label_ta: "மாவட்டங்கள்" },
                  { id: "orders-notices", label_en: "G.O.s & Notices", label_ta: "அரசாணைகள்" },
                  { id: "egov-portals", label_en: "e-Gov", label_ta: "மின்-ஆளுமை" },
                  { id: "emergency-help", label_en: "24x7 Helplines", label_ta: "அவசர உதவி" },
                ].map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="chip hover:bg-brand hover:text-white hover:border-brand"
                  >
                    {lang === "ta" ? sec.label_ta : sec.label_en}
                  </a>
                ))}
              </div>
            </div>
          </nav>

        {/* =========================================================================
            SECTION 4: POPULAR SERVICES (QUICK ACCESS SERVICES)
            ========================================================================= */}
        <section
          id="popular-services"
          aria-label="Popular Services"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-10 scroll-mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
            <div>
              <span className="eyebrow">
                {lang === "ta" ? "அடிக்கடி தேவைப்படும் அரசு சேவைகள்" : "High Priority Services"}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                {lang === "ta" ? "விரைவு சேவைகள் (Quick Access Services)" : "Popular Citizen Services"}
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <div className="seg" role="group" aria-label="Services layout view">
                <button
                  type="button"
                  aria-pressed={popularServicesView === "card"}
                  onClick={() => setPopularServicesView("card")}
                  title="Card View (4 Col)"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-pressed={popularServicesView === "list"}
                  onClick={() => setPopularServicesView("list")}
                  title="List View (2 Col)"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
              <Link
                href="/services"
                className="link text-xs inline-flex items-center gap-1"
              >
                <span>{lang === "ta" ? "அனைத்து 250+ சேவைகள்" : "View All 250+ Services"}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {popularServicesView === "card" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {MOST_USED_SERVICES.map((srv) => {
                const IconComp = iconMap[srv.icon] || FileText;
                return (
                  <div
                    key={srv.id}
                    className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 card-lift flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="p-2 rounded-lg bg-brand-50 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                          <IconComp className="w-4 h-4" />
                        </span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {lang === "ta" ? srv.fee_ta : srv.fee_en}
                        </span>
                      </div>

                      <h4 className="font-bold text-sm text-ink group-hover:text-brand line-clamp-1">
                        {lang === "ta" ? srv.title_ta : srv.title_en}
                      </h4>

                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                        {lang === "ta" ? srv.dept_ta : srv.dept_en}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{lang === "ta" ? srv.sla_ta : srv.sla_en}</span>
                      </span>

                      <Link
                        href={srv.href}
                        className="link text-xs inline-flex items-center gap-1"
                      >
                        <span>{lang === "ta" ? "விவரம்" : "Apply"}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {MOST_USED_SERVICES.map((srv) => {
                const IconComp = iconMap[srv.icon] || FileText;
                return (
                  <div
                    key={srv.id}
                    className="bg-white rounded-xl border border-slate-200 hover:border-brand p-3 card-lift flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span className="p-2 rounded-lg bg-brand-50 text-brand group-hover:bg-brand group-hover:text-white transition-colors shrink-0">
                        <IconComp className="w-4 h-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-xs sm:text-sm text-ink group-hover:text-brand truncate">
                          {lang === "ta" ? srv.title_ta : srv.title_en}
                        </h4>
                        <p className="text-xs text-slate-500 truncate">
                          {lang === "ta" ? srv.dept_ta : srv.dept_en} • SLA: {lang === "ta" ? srv.sla_ta : srv.sla_en}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {lang === "ta" ? srv.fee_ta : srv.fee_en}
                      </span>
                      <Link
                        href={srv.href}
                        className="font-bold text-xs text-brand hover:text-brand-deep inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-paper hover:bg-brand-50 border border-slate-200"
                      >
                        <span>Apply</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* =========================================================================
            SECTION 5: BROWSE ALL SERVICES BY CATEGORY
            ========================================================================= */}
        <section
          id="services-by-category"
          aria-label="Browse All Services by Category"
          className="bg-white border-y border-slate-200 py-10 px-4 sm:px-6 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
              <div>
                <span className="eyebrow">
                  {lang === "ta" ? "14 முதன்மை சேவைப் பிரிவுகள்" : "14 Service Domains"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                  {lang === "ta" ? "அனைத்து சேவைப் பிரிவுகள் (Directory)" : "Browse All Services by Category"}
                </h3>
              </div>
              <Link
                href="/services"
                className="link text-xs inline-flex items-center gap-1"
              >
                <span>{lang === "ta" ? "முழு பட்டியல்" : "Service Master"}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              {INLINE_SERVICE_CATEGORIES.map((cat) => {
                const IconComp = iconMap[cat.iconName] || FileText;
                const active = inlineCategoryTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setInlineCategoryTab(cat.id);
                      const el = document.getElementById("service-action-panel");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between card-lift ${
                      active
                        ? "bg-brand-ink text-white border-brand-ink"
                        : "bg-paper hover:bg-brand-50 border-slate-200 text-ink"
                    }`}
                  >
                    <IconComp
                      className={`w-5 h-5 mb-2 ${
                        active ? "text-marigold" : "text-brand"
                      }`}
                    />
                    <div>
                      <span className="font-bold text-xs block leading-tight">
                        {lang === "ta" ? cat.label_ta : cat.label_en}
                      </span>
                      <span
                        className={`text-xs mt-1 block font-medium ${
                          active ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {cat.services.length} {lang === "ta" ? "சேவைகள்" : "Services"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 6: SERVICE ACTION PANEL (INLINE DISCOVERY - AP BENCHMARK)
            ========================================================================= */}
        <section
          id="service-action-panel"
          aria-label="Service Action Panel"
          className="bg-brand-50 border-b border-slate-200 py-10 px-4 sm:px-6 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
              <div>
                <span className="eyebrow">
                  {lang === "ta" ? "நேரடி சேவை நடவடிக்கை பலகை (AP Pattern)" : "Inline Service Action Panel"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight flex items-center gap-2 mt-0.5">
                  <span>
                    {lang === "ta" ? currentInlineCategory.label_ta : currentInlineCategory.label_en}
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-brand text-white">
                    {currentInlineCategory.services.length} {lang === "ta" ? "சேவைகள்" : "Live Services"}
                  </span>
                </h3>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                {lang === "ta"
                  ? "பக்கத்தை விட்டு வெளியேறாமல் நேரடியாக விண்ணப்பிக்கவும் அல்லது நிலையை அறியவும்."
                  : "Apply directly or track application without navigating away."}
              </p>
            </div>

            {/* Inline Service Action Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentInlineCategory.services.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 card-lift flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        SLA: {lang === "ta" ? srv.sla_ta : srv.sla_en}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-600">
                        Fee: {lang === "ta" ? srv.fee_ta : srv.fee_en}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-ink leading-snug">
                      {lang === "ta" ? srv.name_ta : srv.name_en}
                    </h4>

                    <p className="text-xs text-slate-500 mt-1">
                      {lang === "ta" ? srv.dept_ta : srv.dept_en}
                    </p>
                  </div>

                  {/* Direct Actions: Apply + Track + Details */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      href={srv.detail_url}
                      className="link text-xs"
                    >
                      {lang === "ta" ? "விவரக்குறிப்பு" : "Checklist"}
                    </Link>

                    <div className="flex items-center gap-1.5">
                      {srv.track_url && (
                        <a
                          href={srv.track_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 text-xs font-bold rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50"
                        >
                          {lang === "ta" ? "நிலை" : "Track"}
                        </a>
                      )}
                      <a
                        href={srv.apply_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 bg-brand hover:bg-brand-hover text-white rounded-md text-xs font-bold inline-flex items-center gap-1 transition-colors"
                      >
                        <span>{lang === "ta" ? "விண்ணப்பிக்க" : "Apply"}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 7: BROWSE BY LIFE SITUATION (UP BENCHMARK PATTERN)
            ========================================================================= */}
        <section
          id="life-situations"
          aria-label="Browse by Life Situation"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-10 scroll-mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
            <div>
              <span className="eyebrow">
                {lang === "ta" ? "வாழ்க்கை சூழல் வாரியான தேவைகள்" : "Life Situation Discovery"}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                {lang === "ta" ? "குடிமக்கள் சூழல் வாரியாக நலத்திட்டங்கள்" : "Browse by Life Situation"}
              </h3>
            </div>
            <Link
              href="/schemes"
              className="link text-xs inline-flex items-center gap-1"
            >
              <span>{lang === "ta" ? "அனைத்து நலத்திட்டங்கள்" : "View All Schemes"}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LIFE_SITUATIONS_DATA.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="p-4 rounded-xl border border-slate-200 bg-white hover:border-brand card-lift group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <h4 className="font-bold text-sm sm:text-base text-ink group-hover:text-brand">
                      {lang === "ta" ? item.label_ta : item.label_en}
                    </h4>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-50 text-brand">
                      {item.count}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === "ta" ? item.desc_ta : item.desc_en}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 text-xs font-bold text-brand flex items-center justify-between">
                  <span>{lang === "ta" ? "திட்டங்களை காண்க" : "Explore Entitlements"}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 8: GOVERNMENT CONTACT DIRECTORY (P0 MODULE)
            ========================================================================= */}
        <section
          id="contact-directory-preview"
          aria-label="Government Contact Directory"
          className="bg-white border-y border-slate-200 py-10 px-4 sm:px-6 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
              <div>
                <span className="eyebrow">
                  {lang === "ta" ? "அரசு தொடர்பு கையேடு (P0 Module)" : "Public Administration Directory"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                  {lang === "ta" ? "அதிகாரிகள் மற்றும் துறைத் தொடர்புகள்" : "Government Contact Directory"}
                </h3>
              </div>
              <Link
                href="/contact-directory"
                className="link text-xs inline-flex items-center gap-1"
              >
                <span>{lang === "ta" ? "முழு கையேடு தேடல்" : "Full Directory Search"}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quick Filter Search Input */}
            <div className="max-w-2xl mb-6">
              <div className="relative">
                <input
                  type="text"
                  value={dirSearchQuery}
                  onChange={(e) => setDirSearchQuery(e.target.value)}
                  placeholder={
                    lang === "ta"
                      ? "அதிகாரி பெயர், பதவி, துறை அல்லது மாவட்டத்தை உள்ளிடவும்..."
                      : "Search official by Name, Designation, Department, or District..."
                  }
                  className="w-full pl-10 pr-24 py-2.5 text-xs sm:text-sm bg-paper border border-slate-300 rounded-lg focus:outline-none"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <Link
                  href={`/contact-directory?q=${encodeURIComponent(dirSearchQuery)}`}
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-brand hover:bg-brand-hover text-white text-xs font-bold rounded-md flex items-center justify-center transition-colors"
                >
                  {lang === "ta" ? "தேடுக" : "Find"}
                </Link>
              </div>
            </div>

            {/* Quick Category Buttons for Directory */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { title_en: "Ministers", title_ta: "அமைச்சர்கள்", href: "/contact-directory?role=minister", icon: Users },
                { title_en: "Secretaries", title_ta: "அரசுச் செயலாளர்கள்", href: "/contact-directory?role=secretary", icon: Building2 },
                { title_en: "HoDs & Directors", title_ta: "துறைத் தலைவர்கள்", href: "/contact-directory?role=hod", icon: Award },
                { title_en: "District Collectors", title_ta: "மாவட்ட ஆட்சியர்கள்", href: "/contact-directory?designation=Collector", icon: MapPin },
                { title_en: "RTI Officers", title_ta: "RTI அலுவலர்கள்", href: "/contact-directory?role=rti", icon: FileText },
                { title_en: "Helplines", title_ta: "அவசர எண்கள்", href: "#emergency-help", icon: PhoneCall },
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <Link
                    key={idx}
                    href={item.href}
                    className="p-3 bg-paper hover:bg-brand-50 rounded-lg border border-slate-200 hover:border-brand card-lift flex items-center gap-2.5 group"
                  >
                    <IconComp className="w-4 h-4 text-brand shrink-0" />
                    <span className="text-xs font-bold text-ink group-hover:text-brand line-clamp-1">
                      {lang === "ta" ? item.title_ta : item.title_en}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 9: GOVERNMENT & ADMINISTRATION (THREE CONSTITUTIONAL PILLARS)
            ========================================================================= */}
        <section
          id="governance-admin"
          aria-label="Government and Administration"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-10 scroll-mt-20"
        >
          <div className="mb-6 pb-2 border-b border-slate-200">
            <span className="eyebrow">
              {lang === "ta" ? "அரசியலமைப்பு தூண்கள் (Telangana Pattern)" : "Constitutional Governance"}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
              {lang === "ta" ? "அரசு மற்றும் நிர்வாகக் கட்டமைப்பு" : "Government and Administration"}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONSTITUTIONAL_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-bold text-base text-brand-deep mb-2 border-b border-slate-100 pb-2">
                    {lang === "ta" ? pillar.title_ta : pillar.title_en}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {lang === "ta" ? pillar.desc_ta : pillar.desc_en}
                  </p>

                  <div className="space-y-2">
                    {pillar.leadership.map((lead, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-paper border border-slate-100 text-xs">
                        <span className="text-xs font-semibold text-brand block">
                          {lang === "ta" ? lead.role_ta : lead.role_en}
                        </span>
                        <span className="font-bold text-ink">
                          {lang === "ta" ? lead.name_ta : lead.name_en}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  <Link
                    href={pillar.link}
                    className="link text-xs inline-flex items-center gap-1"
                  >
                    <span>{lang === "ta" ? "முழு கட்டமைப்பு" : "View Details"}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 10: DEPARTMENTS AND DISTRICTS (38 DISTRICTS INTERACTIVE EXPLORER)
            ========================================================================= */}
        <section
          id="districts-departments"
          aria-label="Departments and Districts"
          className="bg-white border-y border-slate-200 py-10 px-4 sm:px-6 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
              <div>
                <span className="eyebrow">
                  {lang === "ta" ? "38 மாவட்டங்கள் & 45 துறைகள்" : "District Administration"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                  {lang === "ta" ? "மாவட்டங்கள் மற்றும் நிர்வாக வழிகாட்டி" : "Departments and Districts Explorer"}
                </h3>
              </div>
              <Link
                href="/districts"
                className="link text-xs inline-flex items-center gap-1"
              >
                <span>{lang === "ta" ? "அனைத்து மாவட்ட பக்கங்கள்" : "All District Portals"}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-paper rounded-xl border border-slate-200 p-5 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* District Selector Dropdown */}
              <div className="space-y-2">
                <label htmlFor="final-district-select" className="block text-xs font-bold text-slate-700">
                  {lang === "ta" ? "உங்கள் மாவட்டத்தைத் தேர்ந்தெடுக்கவும்:" : "Select your District:"}
                </label>
                <select
                  id="final-district-select"
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-deep"
                >
                  {TN_DISTRICTS_LIST.map((dist) => (
                    <option key={dist.id} value={dist.id}>
                      {lang === "ta" ? dist.name_ta : dist.name_en}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-slate-500">
                  {lang === "ta"
                    ? "மாவட்ட ஆட்சியரக தொடர்பு மற்றும் இணையதள விவரங்களை உடனடியாக அறியலாம்."
                    : "Instant Collectorate phone, email, and NIC portal access."}
                </p>
              </div>

              {/* District Live Details Card */}
              <div className="md:col-span-2 p-4 bg-white rounded-lg border border-sky-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-deep text-white">
                    {currentDistrictData.id}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900">
                    {lang === "ta" ? currentDistrictData.name_ta : currentDistrictData.name_en}{" "}
                    <span className="text-xs font-semibold text-slate-600">
                      ({lang === "ta" ? currentDistrictData.hq_ta : currentDistrictData.hq_en} HQ)
                    </span>
                  </h4>
                  <p className="text-xs text-slate-700 font-medium">{currentDistrictData.collector_en}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                    <span className="flex items-center gap-1 font-mono font-bold text-brand-deep">
                      <PhoneCall className="w-3.5 h-3.5 text-brand" />
                      <a href={`tel:${currentDistrictData.phone}`}>{currentDistrictData.phone}</a>
                    </span>
                    <span className="text-slate-400">|</span>
                    <span className="font-mono text-slate-600">{currentDistrictData.email}</span>
                  </div>
                </div>

                <a
                  href={currentDistrictData.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-brand-deep hover:bg-brand-ink text-white font-bold text-xs rounded-lg transition-colors inline-flex items-center gap-1 shrink-0"
                >
                  <span>{lang === "ta" ? "மாவட்ட இணையதளம்" : "District Portal"}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 11: GOVERNMENT ORDERS AND DOCUMENTS
            ========================================================================= */}
        <section
          id="orders-notices"
          aria-label="Government Orders and Documents"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-10 scroll-mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
            <div>
              <span className="eyebrow">
                {lang === "ta" ? "அரசாணைகள் & அறிவிப்புகள்" : "Orders & Notice Board"}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                {lang === "ta" ? "சமீபத்திய அரசாணைகள் & ஆவணங்கள்" : "Government Orders and Documents"}
              </h3>
            </div>
            <Link
              href="/documents"
              className="link text-xs inline-flex items-center gap-1"
            >
              <span>{lang === "ta" ? "அனைத்து ஆவணங்கள்" : "Document Archive"}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Notice Board Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-200 pb-2 mb-4 scroll-thin" role="tablist" aria-label="Notice Board Categories">
            {[
              { id: "gos", label_en: "Government Orders", label_ta: "அரசாணைகள் (G.O.)" },
              { id: "notifications", label_en: "Notifications", label_ta: "அறிவிக்கைகள்" },
              { id: "circulars", label_en: "Circulars", label_ta: "சுற்றறிக்கைகள்" },
              { id: "tenders", label_en: "Tenders", label_ta: "ஒப்பந்தப்புள்ளிகள்" },
              { id: "recruitment", label_en: "Recruitment", label_ta: "வேலைவாய்ப்பு அறிவிப்புகள்" },
              { id: "announcements", label_en: "Announcements", label_ta: "செய்திக்குறிப்புகள்" },
            ].map((tab) => {
              const isSelected = selectedNoticeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedNoticeTab(tab.id as any)}
                  className={`tab-flat px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap border ${
                    isSelected
                      ? "bg-brand-ink text-white border-brand-ink"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {lang === "ta" ? tab.label_ta : tab.label_en}
                </button>
              );
            })}
          </div>

          {/* Tab Content Display */}
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl bg-white overflow-hidden">
            {NOTICE_BOARD_DATA[selectedNoticeTab].map((item: any) => (
              <div
                key={item.id}
                className="p-4 bg-white hover:bg-brand-50/40 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-brand-50 text-brand">
                      {item.number}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      {lang === "ta" ? item.dept_ta : item.dept_en}
                    </span>
                  </div>
                  <p className="font-bold text-xs sm:text-sm text-ink leading-snug">
                    {lang === "ta" ? item.title_ta : item.title_en}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0 text-xs">
                  <span className="text-slate-400 font-mono text-xs">{item.date}</span>
                  {item.isExternal ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-50 hover:bg-brand text-brand hover:text-white font-bold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{item.size || "Portal"}</span>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-50 hover:bg-brand text-brand hover:text-white font-bold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{item.size || "Download"}</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 12: E-GOVERNANCE PORTAL DIRECTORY
            ========================================================================= */}
        <section
          id="egov-portals"
          aria-label="e-Governance Portal Directory"
          className="bg-brand-50 border-y border-slate-200 py-10 px-4 sm:px-6 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
              <div>
                <span className="eyebrow">
                  {lang === "ta" ? "டிஜிட்டல் தமிழ்நாடு" : "Digital Tamil Nadu"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                  {lang === "ta" ? "முக்கிய மின்-ஆளுமை இணையதளங்கள்" : "e-Governance Portal Directory"}
                </h3>
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {lang === "ta" ? "சரிபார்க்கப்பட்ட அதிகாரப்பூர்வ தளங்கள்" : "Verified Official Gateways"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {E_GOVERNANCE_PORTALS.map((portal) => (
                <div
                  key={portal.id}
                  className="bg-white rounded-xl border border-slate-200 hover:border-brand p-5 card-lift flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-50 text-brand">
                        {lang === "ta" ? portal.category_ta : portal.category_en}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">TNeGA / NIC</span>
                    </div>

                    <h4 className="font-bold text-sm sm:text-base text-ink group-hover:text-brand">
                      {lang === "ta" ? portal.name_ta : portal.name_en}
                    </h4>

                    <p className="text-xs font-medium text-brand mt-0.5">
                      {lang === "ta" ? portal.dept_ta : portal.dept_en}
                    </p>

                    <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {lang === "ta" ? portal.description_ta : portal.description_en}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400">
                      {new URL(portal.url).hostname}
                    </span>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 bg-brand-50 hover:bg-brand text-brand hover:text-white rounded-md text-xs font-bold transition-colors"
                    >
                      <span>{lang === "ta" ? "தளத்திற்கு செல்க" : "Visit Portal"}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 13: SCHEMES AND BENEFITS
            ========================================================================= */}
        <section
          id="welfare-schemes"
          aria-label="Schemes and Benefits"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-10 scroll-mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
            <div>
              <span className="eyebrow">
                {lang === "ta" ? "அரசு நலத்திட்டங்கள் & உதவிகள்" : "Welfare & Social Security"}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                {lang === "ta" ? "முக்கிய அரசு நலத்திட்டங்கள்" : "Schemes and Benefits"}
              </h3>
            </div>
            <Link
              href="/schemes"
              className="link text-xs inline-flex items-center gap-1"
            >
              <span>{lang === "ta" ? "அனைத்து திட்டங்கள்" : "All Welfare Schemes"}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title_en: "Kalaignar Magalir Urimai Thittam", title_ta: "கலைஞர் மகளிர் உரிமைத் திட்டம்", amount: "₹1,000 / month", dept: "Special Programme Impl.", href: "/schemes" },
              { title_en: "Pudhumai Penn Scheme", title_ta: "புதுமைப் பெண் திட்டம்", amount: "₹1,000 / month", dept: "Higher Education", href: "/schemes" },
              { title_en: "Tamil Pudhalvan Thittam", title_ta: "தமிழ்ப் புதல்வன் திட்டம்", amount: "₹1,000 / month", dept: "Social Welfare", href: "/schemes" },
              { title_en: "Chief Minister Comprehensive Health Insurance", title_ta: "முதலமைச்சர் விரிவான மருத்துவக் காப்பீடு", amount: "₹5 Lakhs / year", dept: "Health & Family Welfare", href: "/schemes" },
            ].map((sch, idx) => (
              <div key={idx} className="p-4 bg-white rounded-xl border border-slate-200 hover:border-brand card-lift flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2 inline-block">
                    {sch.amount}
                  </span>
                  <h4 className="font-bold text-sm text-ink">
                    {lang === "ta" ? sch.title_ta : sch.title_en}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">{sch.dept}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100">
                  <Link href={sch.href} className="link text-xs inline-flex items-center gap-1">
                    <span>{lang === "ta" ? "விவரம்" : "Eligibility"}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 14: ANNOUNCEMENTS AND RECRUITMENT
            ========================================================================= */}
        <section
          id="announcements"
          aria-label="Announcements and Recruitment"
          className="bg-white border-y border-slate-200 py-10 px-4 sm:px-6 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
              <div>
                <span className="eyebrow">
                  {lang === "ta" ? "செய்திகள் & ஆட்சேர்ப்பு" : "Updates & Jobs"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                  {lang === "ta" ? "அரசு செய்திகள் மற்றும் வேலைவாய்ப்பு அறிவிப்புகள்" : "Announcements and Recruitment"}
                </h3>
              </div>
              <a
                href="https://www.tnpsc.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="link text-xs inline-flex items-center gap-1"
              >
                <span>{lang === "ta" ? "டிஎன்பிஎஸ்சி தளம்" : "TNPSC Portal"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-paper rounded-xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-50 text-brand">
                  TNPSC Recruitment
                </span>
                <h4 className="font-bold text-sm text-ink">
                  Combined Civil Services Examination - Group II & IIA (1,240 Posts)
                </h4>
                <p className="text-xs text-slate-600">
                  Online applications invited for Assistant Section Officer, Sub-Registrar, and Municipal Executive Officer posts.
                </p>
                <div className="pt-2 text-xs">
                  <a href="https://www.tnpsc.gov.in/" target="_blank" rel="noopener noreferrer" className="link">
                    View Recruitment Notification →
                  </a>
                </div>
              </div>

              <div className="p-4 bg-paper rounded-xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                  DIPR Press Release
                </span>
                <h4 className="font-bold text-sm text-ink">
                  State Disaster Relief Authority weather alert and advisory for coastal districts
                </h4>
                <p className="text-xs text-slate-600">
                  Fishermen advised not to venture into deep sea. 24x7 district control rooms established.
                </p>
                <div className="pt-2 text-xs">
                  <a href="/documents" className="link">
                    Read Official Advisory →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 15: TOURISM AND CULTURE
            ========================================================================= */}
        <section
          id="tourism"
          aria-label="Tourism and Culture"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-10 scroll-mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
            <div>
              <span className="eyebrow">
                {lang === "ta" ? "கலாச்சாரம் & பாரம்பரியம்" : "Heritage & Tourism"}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                {lang === "ta" ? "தமிழ்நாடு சுற்றுலா & வரலாற்றுச் சிறப்புமிக்க இடங்கள்" : "Tourism and Culture"}
              </h3>
            </div>
            <a
              href="https://www.tamilnadutourism.tn.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="link text-xs inline-flex items-center gap-1"
            >
              <span>{lang === "ta" ? "TTDC சுற்றுலா தளம்" : "Official TTDC Portal"}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOURISM_HIGHLIGHTS.map((spot) => (
              <div
                key={spot.id}
                className="rounded-xl border border-slate-200 hover:border-brand bg-white p-4 card-lift flex flex-col justify-between group"
              >
                <div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200 mb-2 inline-block">
                    {spot.badge}
                  </span>
                  <h4 className="font-bold text-sm sm:text-base text-ink group-hover:text-brand">
                    {lang === "ta" ? spot.title_ta : spot.title_en}
                  </h4>
                  <p className="text-xs font-semibold text-brand mt-0.5">
                    {lang === "ta" ? spot.location_ta : spot.location_en}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {lang === "ta" ? spot.description_ta : spot.description_en}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200">
                  <a
                    href={spot.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link text-xs inline-flex items-center gap-1"
                  >
                    <span>{lang === "ta" ? "சுற்றுலா விவரம்" : "Explore Spot"}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 16: EMERGENCY AND GRIEVANCE HELP (24x7 HELPLINES)
            ========================================================================= */}
        <section
          id="emergency-help"
          aria-label="Emergency and Grievance Help"
          className="bg-white border-t border-slate-200 py-10 px-4 sm:px-6 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="mb-6 pb-2 border-b border-slate-200">
              <span className="text-xs font-bold tracking-wider text-red-600">
                {lang === "ta" ? "அவசர உதவி & குறைதீர்ப்பு" : "24x7 Assistance"}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-0.5">
                {lang === "ta" ? "அரசு அவசர உதவி எண்கள் & பொது மக்கள் குறைதீர்ப்பு" : "Emergency and Grievance Help"}
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {EMERGENCY_HELPLINES.map((hl) => {
                const IconComp = iconMap[hl.icon] || PhoneCall;
                return (
                  <div
                    key={hl.id}
                    className="p-4 rounded-xl border border-slate-200 hover:border-red-400 bg-paper card-lift flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <IconComp className="w-5 h-5 text-red-600" />
                        <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-red-100 text-red-700">
                          24x7
                        </span>
                      </div>
                      <h4 className="font-bold text-xs sm:text-sm text-ink">
                        {lang === "ta" ? hl.title_ta : hl.title_en}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {lang === "ta" ? hl.desc_ta : hl.desc_en}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-200">
                      <a
                        href={`tel:${hl.number}`}
                        className="font-mono text-base font-bold text-brand-deep hover:text-red-700 block tracking-wider"
                      >
                        {hl.number}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        {/* =========================================================================
            SECTION 17: COMPREHENSIVE FOOTER & SITEMAP
            ========================================================================= */}
        <FooterSitemap lang={lang} />
      </main>
      </div>
    </div>
  );
}
