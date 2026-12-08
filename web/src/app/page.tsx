"use client";

import { useState, useEffect, useRef } from "react";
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
  Sprout,
  HeartHandshake,
  HeartPulse,
  Accessibility,
  Layers,
  Scale,
  Globe,
  Mail,
  Flame,
  Siren,
  Ambulance,
  HelpCircle,
} from "lucide-react";

import GovernmentHeader from "@/components/navigation/GovernmentHeader";
import QuickAccessBar from "@/components/navigation/QuickAccessBar";
import FooterSitemap from "@/components/navigation/FooterSitemap";
import StandardHeaderControls from "@/components/navigation/StandardHeaderControls";
import SearchableSelect from "@/components/ui/SearchableSelect";
import BackToTop from "@/components/ui/BackToTop";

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

const JUMP_SECTIONS = [
  { id: "popular-services", label_en: "Popular Services", label_ta: "விரைவு சேவைகள்" },
  { id: "services-by-category", label_en: "14 Domains", label_ta: "சேவைப் பிரிவுகள்" },
  { id: "service-action-panel", label_en: "Action Panel", label_ta: "நேரடி சேவைகள்" },
  { id: "life-situations", label_en: "Life Stages", label_ta: "வாழ்க்கை சூழல்" },
  { id: "contact-directory-preview", label_en: "Contacts", label_ta: "தொடர்பு கையேடு" },
  { id: "governance-admin", label_en: "Governance", label_ta: "அரசு கட்டமைப்பு" },
  { id: "districts-departments", label_en: "38 Districts", label_ta: "மாவட்டங்கள்" },
  { id: "orders-notices", label_en: "G.O.s & Notices", label_ta: "அரசாணைகள்" },
  { id: "egov-portals", label_en: "e-Gov", label_ta: "மின்-ஆளுமை" },
  { id: "welfare-schemes", label_en: "Schemes", label_ta: "நலத்திட்டங்கள்" },
  { id: "announcements", label_en: "Updates & Jobs", label_ta: "செய்திகள்" },
  { id: "tourism", label_en: "Tourism", label_ta: "சுற்றுலா" },
  { id: "emergency-help", label_en: "24x7 Helplines", label_ta: "அவசர உதவி" },
] as const;

const POPULAR_GROUPS = [
  { id: "all", label_en: "All", label_ta: "அனைத்தும்" },
  { id: "cert", label_en: "Certificates", label_ta: "சான்றிதழ்கள்" },
  { id: "land", label_en: "Land & Property", label_ta: "நிலம் & சொத்து" },
  { id: "welfare", label_en: "Welfare & DBT", label_ta: "நலத்திட்டங்கள்" },
  { id: "utility", label_en: "Utilities & Licences", label_ta: "பயன்பாடுகள் & உரிமங்கள்" },
] as const;

type PopularGroupId = (typeof POPULAR_GROUPS)[number]["id"];

const POPULAR_GROUP_OF: Record<string, PopularGroupId> = {
  "mus-comm": "cert",
  "mus-inc": "cert",
  "mus-birth": "cert",
  "mus-patta": "land",
  "mus-ec": "land",
  "mus-kmu": "welfare",
  "mus-pudhumai": "welfare",
  "mus-oap": "welfare",
  "mus-ration": "utility",
  "mus-tneb": "utility",
  "mus-dl": "utility",
  "mus-go": "utility",
};

const LIFE_SITUATION_META: Record<
  string,
  { icon: any; channel_en: string; channel_ta: string }
> = {
  "life-students": {
    icon: GraduationCap,
    channel_en: "DBT & Skills",
    channel_ta: "உதவித்தொகை & திறன்",
  },
  "life-farmers": {
    icon: Sprout,
    channel_en: "Subsidies & Power",
    channel_ta: "மானியம் & மின்சாரம்",
  },
  "life-women": {
    icon: HeartHandshake,
    channel_en: "Monthly DBT",
    channel_ta: "மாதாந்திர உரிமைத்தொகை",
  },
  "life-seniors": {
    icon: HeartPulse,
    channel_en: "Pension & Health",
    channel_ta: "ஓய்வூதியம் & மருத்துவம்",
  },
  "life-pwd": {
    icon: Accessibility,
    channel_en: "Allowance & Aid",
    channel_ta: "உதவித்தொகை & உபகரணங்கள்",
  },
  "life-entrepreneurs": {
    icon: Briefcase,
    channel_en: "Single Window",
    channel_ta: "ஒற்றைச் சாளரம்",
  },
};

export default function Home() {
  const [lang, setLang] = useState<"ta" | "en">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Sync persisted sidebar collapse state & Ctrl+B shortcut across routes
  useEffect(() => {
    const saved = localStorage.getItem("tngov_sidebar_collapsed");
    if (saved !== null) {
      setSidebarCollapsed(saved === "true");
    }
  }, []);

  useEffect(() => {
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
  const [searchQuery, setSearchQuery] = useState("");
  const [inlineCategoryTab, setInlineCategoryTab] = useState("cat-cert");
  const [popularServicesView, setPopularServicesView] = useState<"card" | "list">("card");
  const [popularFilter, setPopularFilter] = useState<PopularGroupId>("all");
  const [selectedNoticeTab, setSelectedNoticeTab] = useState<"gos" | "notifications" | "circulars" | "tenders" | "recruitment" | "announcements">("gos");
  const [selectedDistrict, setSelectedDistrict] = useState("DIS-03"); // Chennai default
  const [dirSearchQuery, setDirSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState<string>("popular-services");

  const mainRef = useRef<HTMLElement>(null);
  const jumpNavRef = useRef<HTMLElement>(null);
  const jumpPillsRef = useRef<HTMLDivElement>(null);
  const pillClickLockRef = useRef<{ id: string; until: number } | null>(null);

  // Scroll-spy for the sticky "Jump to Section:" pill bar (supports desktop <main> scroll & mobile window scroll)
  useEffect(() => {
    let rafId = 0;
    const validIds = new Set<string>(JUMP_SECTIONS.map((s) => s.id));

    const updateActiveSection = () => {
      if (pillClickLockRef.current && Date.now() < pillClickLockRef.current.until) {
        setActiveSection(pillClickLockRef.current.id);
        return;
      }

      const mainEl = mainRef.current;
      const thresholdY = (jumpNavRef.current ? jumpNavRef.current.getBoundingClientRect().bottom : 140) + 28;

      const entries: { id: string; top: number }[] = [];
      for (const sec of JUMP_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          entries.push({ id: sec.id, top: el.getBoundingClientRect().top });
        }
      }
      if (entries.length === 0) return;

      const useMainScroll = !!mainEl && mainEl.scrollHeight > mainEl.clientHeight + 2;
      const atBottom = useMainScroll
        ? mainEl.scrollTop + mainEl.clientHeight >= mainEl.scrollHeight - 40
        : window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;

      let nextId: string;
      if (atBottom) {
        nextId = entries.reduce((best, cur) => (cur.top > best.top ? cur : best), entries[0]).id;
      } else {
        const passed = entries.filter((entry) => entry.top <= thresholdY);
        if (passed.length > 0) {
          nextId = passed.reduce((best, cur) => (cur.top > best.top ? cur : best), passed[0]).id;
        } else {
          nextId = entries.reduce((best, cur) => (cur.top < best.top ? cur : best), entries[0]).id;
        }
      }

      setActiveSection((prev) => (prev === nextId ? prev : nextId));
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveSection);
    };

    const clearClickLock = () => {
      pillClickLockRef.current = null;
    };

    const handleHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (validIds.has(hashId)) {
        pillClickLockRef.current = { id: hashId, until: Date.now() + 1000 };
        setActiveSection(hashId);
      } else {
        scheduleUpdate();
      }
    };

    const mainEl = mainRef.current;
    mainEl?.addEventListener("scroll", scheduleUpdate, { passive: true });
    mainEl?.addEventListener("wheel", clearClickLock, { passive: true });
    mainEl?.addEventListener("touchstart", clearClickLock, { passive: true });
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("wheel", clearClickLock, { passive: true });
    window.addEventListener("touchstart", clearClickLock, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", handleHash);

    if (window.location.hash) {
      handleHash();
    } else {
      updateActiveSection();
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      mainEl?.removeEventListener("scroll", scheduleUpdate);
      mainEl?.removeEventListener("wheel", clearClickLock);
      mainEl?.removeEventListener("touchstart", clearClickLock);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("wheel", clearClickLock);
      window.removeEventListener("touchstart", clearClickLock);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", handleHash);
    };
  }, []);

  // Keep the highlighted pill visible horizontally inside the jump bar without scrolling the page vertically
  useEffect(() => {
    const container = jumpPillsRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>(`[data-section-pill="${activeSection}"]`);
    if (!activeEl) return;

    const cRect = container.getBoundingClientRect();
    const eRect = activeEl.getBoundingClientRect();
    if (eRect.left < cRect.left || eRect.right > cRect.right) {
      const targetLeft = container.scrollLeft + (eRect.left - cRect.left) - (cRect.width - eRect.width) / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [activeSection]);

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
    <div className="home-mobile min-h-screen lg:h-screen lg:overflow-hidden flex flex-col font-sans transition-colors bg-paper text-ink">
      {/* =========================================================================
          SECTION 1 & 2: STANDARD UNIFIED TOP BAR + COMPACT PORTAL SUB-NAV
          ========================================================================= */}
      <header role="banner" className="shrink-0 relative z-40 lg:static bg-white">
        {/* 1. Standard Top Header Bar (Matches AppShell across entire website) */}
        <div className="border-b border-slate-200 bg-white text-ink flex flex-wrap items-center justify-between px-3 md:px-4 py-2 select-none gap-2">
          <div className="flex items-center gap-2 md:gap-3 min-w-0 max-sm:w-full">
            <Link
              href="/"
              className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-brand rounded min-w-0 max-lg:min-h-11"
            >
              <div className="emblem-plate w-10 h-10 md:w-8 md:h-8 rounded-full bg-white border border-slate-200 p-0.5 flex items-center justify-center shrink-0">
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
                <span className="font-bold text-sm text-brand leading-tight truncate">
                  {lang === "ta" ? "தமிழ்நாடு அரசு" : "Government of Tamil Nadu"}
                </span>
                <span className="text-xs text-slate-500 leading-tight truncate">
                  {lang === "ta"
                    ? "டிஜிட்டல் பொது சேவை தளம் 2.0"
                    : "Digital Portal 2.0 | GIGW 3.0 Verified"}
                </span>
              </div>
            </Link>
          </div>

          <div className="home-topbar-controls w-full sm:w-auto sm:ml-auto">
            <StandardHeaderControls
              workspace={workspace}
              onWorkspaceChange={setWorkspace}
              lang={lang}
              onLanguageChange={setLang}
            />
          </div>
        </div>

        {/* 2. Compact Secondary Strip: Quick Access & Sections/Contacts/Departments Menus */}
        <GovernmentHeader
          lang={lang}
          onSearch={(q) => handleSearch(q)}
          isHomepage={true}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={() => {
            const next = !sidebarCollapsed;
            setSidebarCollapsed(next);
            localStorage.setItem("tngov_sidebar_collapsed", String(next));
          }}
        />

        {/* Quick Access Action Strip (Mobile/Tablet drawer & overflow fallback) */}
        <div className="lg:hidden">
          <QuickAccessBar lang={lang} />
        </div>
      </header>

      {/* 2-COLUMN APPLICATION SHELL: FIXED LEFT SIDEBAR + INDEPENDENTLY SCROLLABLE MAIN CONTENT */}
      <div className="flex-1 flex lg:min-h-0 lg:overflow-hidden">
        {/* DESKTOP FIXED LEFT SIDEBAR */}
        <aside
          aria-label="Main Navigation"
          className={`hidden lg:flex flex-col flex-shrink-0 h-full min-h-0 overflow-hidden transition-all duration-200 border-r border-slate-200 bg-white text-slate-700 select-none ${
            sidebarCollapsed ? "w-[64px]" : "w-[224px]"
          }`}
        >
          {/* Workspace Indicator Badge */}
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

          {/* Sidebar Footer Info (matches AppShell across subpages) */}
          {!sidebarCollapsed ? (
            <div className="shrink-0 p-3 border-t border-slate-100 text-xs text-slate-400 bg-slate-50/50">
              <p className="font-semibold text-slate-600">
                {lang === "ta" ? "அரசு உதவி எண்" : "Government Helpline"}
              </p>
              <p className="font-mono text-slate-700 font-bold mt-0.5">
                1800-425-1333 / 1100
              </p>
              <p className="text-xs text-slate-400 mt-1">
                TNeGA & NIC Standards
              </p>
            </div>
          ) : (
            <div className="shrink-0 p-2 border-t border-slate-100 flex justify-center text-slate-400">
              <HelpCircle className="w-4 h-4" />
            </div>
          )}
        </aside>

        {/* Main Content Landmark for Screen Readers and Skip-Links */}
        <main
          ref={mainRef}
          id="main-content"
          className="flex-1 min-w-0 min-h-0 lg:overflow-y-auto scroll-smooth focus:outline-none"
        >
          {/* =========================================================================
              SECTION 3: CITIZEN SEARCH HERO (Flat Kolam Architectural Hero)
              ========================================================================= */}
          <section
            id="hero-search"
            data-enter=""
            aria-label="Citizen Search Hero"
            className="surface-dark relative w-full bg-brand-ink text-white py-8 sm:py-10 border-b border-slate-800 overflow-hidden scroll-mt-20 lg:scroll-mt-14"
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
              className="kolam-art pointer-events-none select-none hidden lg:block absolute -right-10 top-1/2 -translate-y-1/2 w-[360px] h-[360px] opacity-40"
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

            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center space-y-4">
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
                  className="surface-card w-full pl-11 pr-28 sm:pr-36 py-3.5 sm:py-3 text-ink bg-white rounded-xl border border-white/20 text-base sm:text-sm focus:outline-none"
                />
                <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-4 sm:top-3" />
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
                <span className="text-slate-300 font-semibold max-sm:w-full">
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
                  className="font-bold text-marigold hover:text-white inline-flex items-center gap-1 ml-2 max-lg:min-h-11"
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
                    className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 flex items-center sm:items-baseline gap-2"
                  >
                    <span className="font-mono font-bold text-sm text-marigold shrink-0">
                      {fact.stat}
                    </span>
                    <span className="text-xs leading-tight text-slate-200 sm:truncate">{fact.label}</span>
                  </div>
                ))}
              </div>

              {/* AI Grounded Result Card */}
              {aiResult && (
                <div
                  role="region"
                  aria-label="Citizen Search Results"
                  className="surface-card max-w-2xl mx-auto text-left bg-white text-ink rounded-xl p-4 border border-brand flex flex-col gap-3 m-panel"
                >
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-[15px] font-bold leading-5 text-ink">{aiResult.title}</h4>
                        <p className="text-xs font-mono text-slate-500 truncate">{aiResult.citation}</p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-800">
                      {aiResult.guardrail}
                    </span>
                  </div>
                  <p className="text-[13px] text-slate-600 leading-relaxed">{aiResult.answer}</p>
                  {(aiResult.eligibility || aiResult.docs) && (
                    <div className="flex flex-col gap-1.5 rounded-lg border border-slate-200 bg-paper p-3 text-xs text-slate-700">
                      {aiResult.eligibility && (
                        <p>
                          <strong className="text-ink">{lang === "ta" ? "தகுதி:" : "Eligibility:"}</strong> {aiResult.eligibility}
                        </p>
                      )}
                      {aiResult.docs && (
                        <p>
                          <strong className="text-ink">{lang === "ta" ? "தேவையான ஆவணங்கள்:" : "Required Documents:"}</strong> {aiResult.docs}
                        </p>
                      )}
                    </div>
                  )}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                      <FileCheck2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                      <span>{lang === "ta" ? "சரிபார்க்கப்பட்ட அரசு தகவல்" : "Verified Charter Entry"}</span>
                    </span>
                    <Link
                      href={aiResult.url}
                      className="inline-flex h-11 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors hover:bg-brand"
                    >
                      <span>{lang === "ta" ? "விண்ணப்பிக்கவும்" : "Proceed"}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
              </div>
            </div>
          </section>

          {/* Quick In-Page Section Jump Navigation Strip */}
          <nav
            ref={jumpNavRef}
            aria-label="Homepage Sections Quick Navigation"
            className="sticky top-0 z-30 w-full bg-white border-b border-slate-200 py-2 sm:py-2.5"
          >
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 overflow-x-auto scroll-thin">
              <span className="text-xs font-bold text-slate-500 shrink-0 hidden sm:inline">
                {lang === "ta" ? "பிரிவுகளுக்கு செல்ல:" : "Jump to Section:"}
              </span>
              <div
                ref={jumpPillsRef}
                className="flex items-center gap-1.5 overflow-x-auto py-0.5 scroll-thin"
              >
                {JUMP_SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      data-section-pill={sec.id}
                      data-active={isActive ? "true" : undefined}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => {
                        pillClickLockRef.current = { id: sec.id, until: Date.now() + 1000 };
                        setActiveSection(sec.id);
                      }}
                      className={`tab-flat inline-flex items-center px-3 py-1.5 rounded-lg text-xs whitespace-nowrap border ${
                        isActive
                          ? "bg-brand-ink text-white border-brand-ink font-bold"
                          : "bg-white text-slate-700 border-slate-200 font-medium hover:bg-slate-50 hover:text-ink hover:border-slate-300"
                      }`}
                    >
                      {lang === "ta" ? sec.label_ta : sec.label_en}
                    </a>
                  );
                })}
              </div>
            </div>
          </nav>

        {/* =========================================================================
            SECTION 4: POPULAR SERVICES (QUICK ACCESS SERVICES)
            ========================================================================= */}
        <section
          id="popular-services"
          aria-label="Popular Services"
          className="w-full bg-paper border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {(() => {
            const visibleServices =
              popularFilter === "all"
                ? MOST_USED_SERVICES
                : MOST_USED_SERVICES.filter((s) => POPULAR_GROUP_OF[s.id] === popularFilter);
            const countFor = (id: string) =>
              id === "all" ? MOST_USED_SERVICES.length : MOST_USED_SERVICES.filter((s) => POPULAR_GROUP_OF[s.id] === id).length;
            const indexOf = (id: string) => MOST_USED_SERVICES.findIndex((s) => s.id === id) + 1;

            return (
              <>
                {/* Header */}
                <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
                  <div className="min-w-0">
                    <span className="eyebrow">
                      {lang === "ta" ? "அடிக்கடி தேவைப்படும் அரசு சேவைகள்" : "High Priority Services"}
                    </span>
                    <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                      <span>
                        {lang === "ta" ? "விரைவு சேவைகள் (Quick Access Services)" : "Popular Citizen Services"}
                      </span>
                      <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                        {MOST_USED_SERVICES.length} {lang === "ta" ? "சேவைகள்" : "Priority"}
                      </span>
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                      {lang === "ta"
                        ? "அதிகம் பயன்படுத்தப்படும் 12 சேவைகள் — கட்டணம் மற்றும் கால அளவுடன்."
                        : "The 12 services citizens use most, with the fee and turnaround shown up front."}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2 self-start sm:self-end">
                    <div className="seg !p-[2px]" role="group" aria-label={lang === "ta" ? "சேவைப் பட்டியல் தோற்றம்" : "Services layout"}>
                      <button
                        type="button"
                        aria-pressed={popularServicesView === "card"}
                        onClick={() => setPopularServicesView("card")}
                        className="inline-flex !min-h-0 max-lg:!min-h-10 h-[calc(30px*var(--font-scale)-6px)] items-center gap-1.5 !px-2.5 !text-[calc(11px*var(--font-scale))] leading-none font-semibold"
                      >
                        <LayoutGrid className="h-3.5 w-3.5" />
                        <span>{lang === "ta" ? "அட்டை" : "Cards"}</span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={popularServicesView === "list"}
                        onClick={() => setPopularServicesView("list")}
                        className="inline-flex !min-h-0 max-lg:!min-h-10 h-[calc(30px*var(--font-scale)-6px)] items-center gap-1.5 !px-2.5 !text-[calc(11px*var(--font-scale))] leading-none font-semibold"
                      >
                        <List className="h-3.5 w-3.5" />
                        <span>{lang === "ta" ? "பட்டியல்" : "List"}</span>
                      </button>
                    </div>
                    <Link
                      href="/services"
                      className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap"
                    >
                      <span>{lang === "ta" ? "அனைத்து 250+ சேவைகள்" : "All 250+ Services"}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Filter tabs */}
                <div
                  role="tablist"
                  aria-label={lang === "ta" ? "சேவை வகை" : "Service type"}
                  className="mb-4 flex gap-1.5 overflow-x-auto scroll-thin"
                >
                  {POPULAR_GROUPS.map((g) => {
                    const isActive = popularFilter === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        data-active={isActive ? "true" : undefined}
                        onClick={() => setPopularFilter(g.id)}
                        className={`tab-flat inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs ${
                          isActive
                            ? "border-brand-ink bg-brand-ink font-bold text-white"
                            : "border-slate-200 bg-white font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-ink"
                        }`}
                      >
                        <span>{lang === "ta" ? g.label_ta : g.label_en}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[11px] leading-none ${
                            isActive ? "bg-white/15 font-bold text-marigold" : "bg-paper font-semibold text-slate-600"
                          }`}
                        >
                          {countFor(g.id)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {popularServicesView === "card" ? (
                  <div className="card-hscroll grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {visibleServices.map((srv) => {
                      const title = lang === "ta" ? srv.title_ta : srv.title_en;
                      const dept = lang === "ta" ? srv.dept_ta : srv.dept_en;
                      const sla = lang === "ta" ? srv.sla_ta : srv.sla_en;
                      const fee = lang === "ta" ? srv.fee_ta : srv.fee_en;
                      const free = /^free/i.test(srv.fee_en);
                      const external = srv.href.startsWith("http");
                      const Icon = iconMap[srv.icon] || FileText;
                      return (
                        <Link
                          key={srv.id}
                          href={srv.href}
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          aria-label={
                            lang === "ta"
                              ? `${title}க்கு விண்ணப்பிக்க${external ? ". துறை இணையதளம் திறக்கும்" : ""}`
                              : `Apply for ${title}${external ? ". Opens the department website" : ""}`
                          }
                          className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                              <Icon className="h-4 w-4" />
                            </div>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                              {external && <ExternalLink className="h-3 w-3" aria-hidden="true" />}
                              {String(indexOf(srv.id)).padStart(2, "0")}
                            </span>
                          </div>

                          <div className="min-w-0">
                            <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-ink group-hover:text-brand">{title}</h4>
                            <p className="mt-1 truncate text-[13px] text-slate-600">{dept}</p>
                          </div>

                          <div className="mt-auto flex flex-wrap items-center gap-1.5">
                            <span
                              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-bold ${
                                free
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                  : "border-slate-200 bg-paper text-ink"
                              }`}
                            >
                              {fee}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-paper px-2 py-0.5 text-xs font-semibold text-slate-700">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {sla}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-brand">
                              <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {external
                                  ? lang === "ta" ? "நேரடி தளம்" : "Official Portal"
                                  : lang === "ta" ? "இ-சேவை விவரம்" : "Online Service"}
                              </span>
                            </span>
                            <span className="inline-flex h-10 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors group-hover:bg-brand">
                              <span>
                                {external
                                  ? lang === "ta" ? "திறக்க" : "Open"
                                  : lang === "ta" ? "விண்ணப்பிக்க" : "Apply"}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <div className="hidden grid-cols-[2.5rem_minmax(0,1fr)_10rem_10rem_8rem] items-center gap-3 border-b border-slate-200 bg-paper px-4 py-2 text-[11px] font-bold uppercase tracking-wide text-slate-500 md:grid">
                      <span aria-hidden="true" />
                      <span>{lang === "ta" ? "சேவை" : "Service"}</span>
                      <span>{lang === "ta" ? "கட்டணம்" : "Fee"}</span>
                      <span>{lang === "ta" ? "காலம்" : "Takes"}</span>
                      <span className="text-right">{lang === "ta" ? "செயல்" : "Action"}</span>
                    </div>
                    <ul className="divide-y divide-slate-100">
                      {visibleServices.map((srv) => {
                        const title = lang === "ta" ? srv.title_ta : srv.title_en;
                        const dept = lang === "ta" ? srv.dept_ta : srv.dept_en;
                        const sla = lang === "ta" ? srv.sla_ta : srv.sla_en;
                        const fee = lang === "ta" ? srv.fee_ta : srv.fee_en;
                        const free = /^free/i.test(srv.fee_en);
                        const external = srv.href.startsWith("http");
                        const Icon = iconMap[srv.icon] || FileText;
                        return (
                          <li
                            key={srv.id}
                            className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 px-4 py-3 hover:bg-slate-50 md:grid-cols-[2.5rem_minmax(0,1fr)_10rem_10rem_8rem]"
                          >
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <h4 className="max-sm:line-clamp-2 sm:truncate text-[15px] font-bold leading-5 text-ink">{title}</h4>
                              <p className="truncate text-[13px] text-slate-600">{dept}</p>
                            </div>
                            <span className={`col-start-2 text-[13px] font-bold md:col-start-auto ${free ? "text-emerald-800" : "text-ink"}`}>
                              {fee}
                            </span>
                            <span className="col-start-2 inline-flex items-center gap-1 text-[13px] font-semibold text-slate-700 md:col-start-auto">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              {sla}
                            </span>
                            <Link
                              href={srv.href}
                              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                              aria-label={
                                lang === "ta"
                                  ? `${title}க்கு விண்ணப்பிக்க${external ? ". துறை இணையதளம் திறக்கும்" : ""}`
                                  : `Apply for ${title}${external ? ". Opens the department website" : ""}`
                              }
                              className="col-start-2 inline-flex h-11 lg:h-8 items-center justify-center gap-1.5 justify-self-start rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white hover:bg-brand md:col-start-auto md:justify-self-end"
                            >
                              <span>{lang === "ta" ? "விண்ணப்பிக்க" : "Apply"}</span>
                              {external ? <ExternalLink className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </>
            );
          })()}
          </div>
        </section>

        {/* =========================================================================
            SECTION 5: BROWSE ALL SERVICES BY CATEGORY
            ========================================================================= */}
        <section
          id="services-by-category"
          aria-label="Browse All Services by Category"
          className="w-full bg-white border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "14 முதன்மை சேவைப் பிரிவுகள்" : "14 Service Domains"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "அனைத்து சேவைப் பிரிவுகள் (Directory)" : "Browse All Services by Category"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    {INLINE_SERVICE_CATEGORIES.length} {lang === "ta" ? "பிரிவுகள்" : "Domains"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "எந்தவொரு சேவைப் பிரிவையும் தேர்ந்தெடுத்து கீழேயுள்ள நேரடி சேவை பலகையில் உடனடியாக விண்ணப்பிக்கவும்."
                    : "Select a domain below to load its statutory services and checklists in the live action panel."}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "முழு பட்டியல்" : "Service Master"}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="card-hscroll grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
              {INLINE_SERVICE_CATEGORIES.map((cat, idx) => {
                const IconComp = iconMap[cat.iconName] || FileText;
                const active = inlineCategoryTab === cat.id;
                const cleanLabel = (lang === "ta" ? cat.label_ta : cat.label_en).replace(/^\d+\.\s*/, "");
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
                    className={`group card-lift flex flex-col justify-between gap-3 rounded-xl border p-3 sm:p-4 text-left transition-colors ${
                      active
                        ? "border-brand-ink bg-brand-ink text-white"
                        : "border-slate-200 bg-white text-ink hover:border-brand"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          active
                            ? "border-white/15 bg-white/10 text-marigold"
                            : "border-brand/15 bg-brand-50 text-brand"
                        }`}
                      >
                        <IconComp className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-[11px] font-bold ${
                          active ? "text-marigold" : "text-slate-400"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span
                      className={`text-[13px] font-bold leading-snug line-clamp-2 break-words ${
                        active ? "text-white" : "text-ink group-hover:text-brand"
                      }`}
                    >
                      {cleanLabel}
                    </span>
                    <span
                      className={`inline-flex self-start items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                        active
                          ? "border-white/15 bg-white/10 text-slate-200"
                          : "border-slate-200 bg-paper text-slate-600"
                      }`}
                    >
                      {cat.services.length} {lang === "ta" ? "சேவைகள்" : "Services"}
                    </span>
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
          className="w-full bg-brand-50 border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "நேரடி சேவை நடவடிக்கை பலகை (AP Pattern)" : "Inline Service Action Panel"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? currentInlineCategory.label_ta : currentInlineCategory.label_en}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    {currentInlineCategory.services.length} {lang === "ta" ? "சேவைகள்" : "Live Services"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "பக்கத்தை விட்டு வெளியேறாமல் நேரடியாக விண்ணப்பிக்கவும் அல்லது நிலையை அறியவும்."
                    : "Apply directly or track your application status without leaving the homepage."}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "அனைத்து சேவைப் பட்டியல்" : "Full Service Charter"}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Inline Service Action Cards */}
            <div className="card-hscroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentInlineCategory.services.map((srv, idx) => {
                const CatIcon = iconMap[currentInlineCategory.iconName] || FileText;
                const name = lang === "ta" ? srv.name_ta : srv.name_en;
                const dept = lang === "ta" ? srv.dept_ta : srv.dept_en;
                const fee = lang === "ta" ? srv.fee_ta : srv.fee_en;
                const sla = lang === "ta" ? srv.sla_ta : srv.sla_en;
                const free = /free|இலவச|கட்டணமில்லை/i.test(srv.fee_en + srv.fee_ta);
                return (
                  <article
                    key={srv.id}
                    className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                        <CatIcon className="h-4 w-4" />
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-ink">{name}</h4>
                      <p className="mt-1 truncate text-[13px] text-slate-600">{dept}</p>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-bold ${
                          free ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-paper text-ink"
                        }`}
                      >
                        {fee}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-paper px-2 py-0.5 text-xs font-semibold text-slate-700">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {sla}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <Link
                        href={srv.detail_url}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-brand max-lg:min-h-11"
                      >
                        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === "ta" ? "ஆவணப் பட்டியல்" : "Checklist"}</span>
                      </Link>

                      <div className="flex items-center gap-1.5">
                        {srv.track_url && (
                          <a
                            href={srv.track_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={lang === "ta" ? `${name} நிலை அறிய` : `Track ${name}`}
                            className="inline-flex h-11 lg:h-8 items-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-slate-400 hover:text-ink"
                          >
                            {lang === "ta" ? "நிலை" : "Track"}
                          </a>
                        )}
                        <a
                          href={srv.apply_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={
                            lang === "ta"
                              ? `${name}க்கு விண்ணப்பிக்க. துறை இணையதளம் திறக்கும்`
                              : `Apply for ${name}. Opens the department website`
                          }
                          className="inline-flex h-11 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors hover:bg-brand"
                        >
                          <span>{lang === "ta" ? "விண்ணப்பிக்க" : "Apply"}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 7: BROWSE BY LIFE SITUATION (UP BENCHMARK PATTERN)
            ========================================================================= */}
        <section
          id="life-situations"
          aria-label="Browse by Life Situation"
          className="w-full bg-paper border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "வாழ்க்கை சூழல் வாரியான தேவைகள்" : "Life Situation Discovery"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "குடிமக்கள் சூழல் வாரியாக நலத்திட்டங்கள்" : "Browse by Life Situation"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    {LIFE_SITUATIONS_DATA.length} {lang === "ta" ? "வாழ்க்கைச் சூழல்கள்" : "Life Stages"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "மாணவர்கள், விவசாயிகள், பெண்கள், முதியோர் மற்றும் தொழில்முனைவோருக்கான ஒருங்கிணைந்த அரசு திட்டங்கள்."
                    : "Entitlements and Direct Benefit Transfers grouped around the citizen groups they serve."}
                </p>
              </div>
              <Link
                href="/schemes"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "அனைத்து நலத்திட்டங்கள்" : "View All Schemes"}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="card-hscroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LIFE_SITUATIONS_DATA.map((item, idx) => {
              const meta = LIFE_SITUATION_META[item.id];
              const SituationIcon = meta?.icon || Users;
              const label = lang === "ta" ? item.label_ta : item.label_en;
              const desc = lang === "ta" ? item.desc_ta : item.desc_en;
              const schemeCount =
                lang === "ta" ? item.count.replace(/\s*Schemes$/i, " திட்டங்கள்") : item.count;
              const channel = lang === "ta" ? meta?.channel_ta : meta?.channel_en;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                      <SituationIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-ink group-hover:text-brand">
                      {label}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
                      {desc}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-800 tabular-nums">
                      {schemeCount}
                    </span>
                    {channel && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-paper px-2 py-0.5 text-xs font-semibold text-slate-700">
                        <Layers className="h-3 w-3" aria-hidden="true" />
                        {channel}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-brand">
                      <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === "ta" ? "தகுதி & பலன்கள்" : "Eligibility & DBT"}</span>
                    </span>

                    <span className="inline-flex h-10 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors group-hover:bg-brand">
                      <span>{lang === "ta" ? "திட்டங்கள்" : "Explore"}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 8: GOVERNMENT CONTACT DIRECTORY (P0 MODULE)
            ========================================================================= */}
        <section
          id="contact-directory-preview"
          aria-label="Government Contact Directory"
          className="w-full bg-white border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "அரசு தொடர்பு கையேடு (P0 Module)" : "Public Administration Directory"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "அதிகாரிகள் மற்றும் துறைத் தொடர்புகள்" : "Government Contact Directory"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    845+ {lang === "ta" ? "தொடர்புகள்" : "Verified"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "அமைச்சர்கள், அரசுச் செயலாளர்கள், துறைத் தலைவர்கள் மற்றும் 38 மாவட்ட ஆட்சியரக அதிகாரப்பூர்வ தொடர்புகள்."
                    : "Verified Secretariat, directorate, Collectorate, and RTI officer contacts across Tamil Nadu."}
                </p>
              </div>
              <Link
                href="/contact-directory"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "முழு கையேடு தேடல்" : "Full Directory Search"}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Quick Filter Search Input */}
            <div className="max-w-2xl mb-4">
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
                  className="w-full pl-10 pr-28 py-3.5 lg:py-2.5 text-base sm:text-sm bg-paper border border-slate-200 rounded-xl focus:border-brand focus:outline-none text-ink"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-4 lg:top-3 pointer-events-none" aria-hidden="true" />
                <Link
                  href={`/contact-directory?q=${encodeURIComponent(dirSearchQuery)}`}
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-brand-ink hover:bg-brand text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 justify-center transition-colors"
                >
                  <span>{lang === "ta" ? "தேடுக" : "Find"}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Quick Category Cards for Directory */}
            <div className="card-hscroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title_en: "Council of Ministers",
                  title_ta: "அமைச்சர்கள்",
                  desc_en: "Cabinet portfolios, Secretariat chambers & PA desk contacts",
                  desc_ta: "அமைச்சரவை பொறுப்புகள் மற்றும் தலைமைச் செயலக அலுவலகத் தொடர்புகள்",
                  count_en: "35 Ministers",
                  count_ta: "35 அமைச்சர்கள்",
                  scope_en: "Secretariat",
                  scope_ta: "தலைமைச் செயலகம்",
                  href: "/contact-directory?role=minister",
                  icon: Users,
                },
                {
                  title_en: "Secretaries to Government",
                  title_ta: "அரசுச் செயலாளர்கள்",
                  desc_en: "IAS Principal & Additional Chief Secretaries heading 45 departments",
                  desc_ta: "45 அரசுத் துறைகளின் முதன்மை மற்றும் கூடுதல் தலைமைச் செயலாளர்கள்",
                  count_en: "45 Secretaries",
                  count_ta: "45 செயலாளர்கள்",
                  scope_en: "IAS Cadre",
                  scope_ta: "இ.ஆ.ப. நிலை",
                  href: "/contact-directory?role=secretary",
                  icon: Building2,
                },
                {
                  title_en: "HoDs & Directorates",
                  title_ta: "துறைத் தலைவர்கள்",
                  desc_en: "Commissioners, Managing Directors & state executive directorates",
                  desc_ta: "ஆணையர்கள், மேலாண்மை இயக்குநர்கள் மற்றும் இயக்ககங்கள்",
                  count_en: "68+ Directorates",
                  count_ta: "68+ இயக்ககங்கள்",
                  scope_en: "State HoDs",
                  scope_ta: "துறைத் தலைமை",
                  href: "/contact-directory?role=hod",
                  icon: Award,
                },
                {
                  title_en: "District Collectors",
                  title_ta: "மாவட்ட ஆட்சியர்கள்",
                  desc_en: "Collectorate control rooms, DROs & district NIC gateways",
                  desc_ta: "38 மாவட்ட ஆட்சியரக தொலைபேசி எண்கள் மற்றும் இணையதளங்கள்",
                  count_en: "38 Collectors",
                  count_ta: "38 ஆட்சியர்கள்",
                  scope_en: "All Districts",
                  scope_ta: "38 மாவட்டங்கள்",
                  href: "/contact-directory?designation=Collector",
                  icon: MapPin,
                },
                {
                  title_en: "RTI Information Officers",
                  title_ta: "RTI தகவல் அலுவலர்கள்",
                  desc_en: "Designated Public Information Officers & appellate authorities",
                  desc_ta: "தகவல் அறியும் உரிமைச் சட்ட பொதுத் தகவல் மற்றும் மேல்முறையீட்டு அலுவலர்கள்",
                  count_en: "PIO Registry",
                  count_ta: "PIO பதிவேடு",
                  scope_en: "RTI Act 2005",
                  scope_ta: "தகவல் உரிமை",
                  href: "/contact-directory?role=rti",
                  icon: FileText,
                },
                {
                  title_en: "24x7 Emergency & Helplines",
                  title_ta: "அவசர உதவி எண்கள்",
                  desc_en: "CM Helpline 1100, medical 108, police 100 & disaster control rooms",
                  desc_ta: "முதல்வர் உதவி மையம் 1100, மருத்துவம் 108 மற்றும் பேரிடர் கட்டுப்பாடு",
                  count_en: "8 Toll-Free",
                  count_ta: "8 இலவச எண்கள்",
                  scope_en: "24x7 Active",
                  scope_ta: "24x7 சேவை",
                  href: "#emergency-help",
                  icon: PhoneCall,
                },
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <Link
                    key={idx}
                    href={item.href}
                    className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                        <IconComp className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-ink group-hover:text-brand">
                        {lang === "ta" ? item.title_ta : item.title_en}
                      </h4>
                      <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
                        {lang === "ta" ? item.desc_ta : item.desc_en}
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-800 tabular-nums">
                        {lang === "ta" ? item.count_ta : item.count_en}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-paper px-2 py-0.5 text-xs font-semibold text-slate-700">
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        {lang === "ta" ? item.scope_ta : item.scope_en}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-brand">
                        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === "ta" ? "சரிபார்க்கப்பட்ட பட்டியல்" : "Verified Roster"}</span>
                      </span>
                      <span className="inline-flex h-10 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors group-hover:bg-brand">
                        <span>{lang === "ta" ? "பார்க்க" : "Browse"}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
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
          className="w-full bg-paper border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "அரசியலமைப்பு தூண்கள் (Telangana Pattern)" : "Constitutional Governance"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "அரசு மற்றும் நிர்வாகக் கட்டமைப்பு" : "Government and Administration"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    {CONSTITUTIONAL_PILLARS.length} {lang === "ta" ? "தூண்கள்" : "Pillars"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "செயலாட்சி, சட்டமன்றம் மற்றும் நீதித்துறை ஆகிய மூன்று அரசியலமைப்புத் தூண்களின் தலைமை விவரங்கள்."
                    : "Executive, legislative, and judicial branches leading Tamil Nadu's constitutional administration."}
                </p>
              </div>
              <Link
                href="/departments"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "அனைத்து 45 துறைகள்" : "All 45 Departments"}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="card-hscroll grid grid-cols-1 md:grid-cols-3 gap-4">
            {CONSTITUTIONAL_PILLARS.map((pillar, pIdx) => {
              const PillarIcon =
                pillar.id === "pillar-exec"
                  ? Landmark
                  : pillar.id === "pillar-leg"
                  ? Building2
                  : Scale;
              return (
                <Link
                  key={pillar.id}
                  href={pillar.link}
                  className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                      <PillarIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                      {String(pIdx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-[15px] font-bold leading-5 text-ink group-hover:text-brand">
                      {lang === "ta" ? pillar.title_ta : pillar.title_en}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
                      {lang === "ta" ? pillar.desc_ta : pillar.desc_en}
                    </p>
                  </div>

                  <div className="mt-auto divide-y divide-slate-200/80 rounded-lg border border-slate-200 bg-paper">
                    {pillar.leadership.map((lead, idx) => (
                      <div key={idx} className="flex items-baseline justify-between gap-2 px-3 py-2 text-xs">
                        <span className="font-semibold text-slate-600 shrink-0">
                          {lang === "ta" ? lead.role_ta : lead.role_en}
                        </span>
                        <span className="font-bold text-ink text-right truncate">
                          {lang === "ta" ? lead.name_ta : lead.name_en}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-brand">
                      <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === "ta" ? "அரசியலமைப்புப் பிரிவு" : "Constitutional Wing"}</span>
                    </span>
                    <span className="inline-flex h-10 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors group-hover:bg-brand">
                      <span>{lang === "ta" ? "விவரம்" : "Details"}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 10: DEPARTMENTS AND DISTRICTS (38 DISTRICTS INTERACTIVE EXPLORER)
            ========================================================================= */}
        <section
          id="districts-departments"
          aria-label="Departments and Districts"
          className="w-full bg-white border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "38 மாவட்டங்கள் & 45 துறைகள்" : "District Administration"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "மாவட்டங்கள் மற்றும் நிர்வாக வழிகாட்டி" : "Departments and Districts Explorer"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    {TN_DISTRICTS_LIST.length} {lang === "ta" ? "மாவட்டங்கள்" : "Districts"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "எந்தவொரு மாவட்டத்தையும் தேர்ந்தெடுத்து ஆட்சியரக தொலைபேசி, மின்னஞ்சல் மற்றும் இணையதளத்தை உடனடியாக அறியவும்."
                    : "Select any of the 38 districts to view its Collectorate helpline, official NIC email, and portal."}
                </p>
              </div>
              <Link
                href="/districts"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "அனைத்து மாவட்ட பக்கங்கள்" : "All District Portals"}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              {/* District Selector Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                    01
                  </span>
                </div>

                <div className="space-y-2">
                  <label htmlFor="final-district-select" className="block text-[15px] font-bold leading-5 text-ink">
                    {lang === "ta" ? "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்" : "Select your District"}
                  </label>
                  <SearchableSelect
                    id="final-district-select"
                    size="md"
                    value={selectedDistrict}
                    onChange={setSelectedDistrict}
                    ariaLabel={lang === "ta" ? "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்" : "Select your District"}
                    searchPlaceholder={lang === "ta" ? "மாவட்டம், தலைநகரம் தேடுக..." : "Search 38 districts or HQ..."}
                    emptyMessage={lang === "ta" ? "மாவட்டம் கிடைக்கவில்லை" : "No matching district"}
                    options={TN_DISTRICTS_LIST.map((dist) => ({
                      value: dist.id,
                      label: lang === "ta" ? dist.name_ta : dist.name_en,
                      sublabel: lang === "ta" ? dist.hq_ta : dist.hq_en,
                      badge: dist.id,
                      keywords: `${dist.name_en} ${dist.name_ta} ${dist.hq_en} ${dist.hq_ta} ${dist.id}`,
                    }))}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <ShieldCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    <span>{lang === "ta" ? "38 தலைநகரங்கள்" : "38 Collectorates"}</span>
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-500">DIS-01..38</span>
                </div>
              </div>

              {/* District Live Details Card */}
              <article className="group card-lift md:col-span-2 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800">
                      {currentDistrictData.id}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-slate-400">02</span>
                  </div>
                </div>

                <div className="min-w-0">
                  <h4 className="text-[15px] font-bold leading-5 text-ink">
                    {lang === "ta" ? currentDistrictData.name_ta : currentDistrictData.name_en}{" "}
                    <span className="text-xs font-semibold text-slate-500">
                      ({lang === "ta" ? currentDistrictData.hq_ta : currentDistrictData.hq_en} HQ)
                    </span>
                  </h4>
                  <p className="mt-1 text-[13px] text-slate-600">{currentDistrictData.collector_en}</p>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-1.5">
                  <a
                    href={`tel:${currentDistrictData.phone}`}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-800 hover:border-emerald-400 max-lg:min-h-10"
                  >
                    <PhoneCall className="h-3 w-3" aria-hidden="true" />
                    <span>{currentDistrictData.phone}</span>
                  </a>
                  <a
                    href={`mailto:${currentDistrictData.email}`}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-slate-200 bg-paper px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700 hover:border-slate-400 hover:text-ink max-lg:min-h-10"
                  >
                    <Mail className="h-3 w-3" aria-hidden="true" />
                    <span className="min-w-0 break-all">{currentDistrictData.email}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <Link
                    href="/districts"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-brand max-lg:min-h-11"
                  >
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === "ta" ? "38 ஆட்சியரகப் பட்டியல்" : "Collectorate Directory"}</span>
                  </Link>
                  <a
                    href={currentDistrictData.portal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors hover:bg-brand"
                  >
                    <span>{lang === "ta" ? "மாவட்ட இணையதளம்" : "District Portal"}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 11: GOVERNMENT ORDERS AND DOCUMENTS
            ========================================================================= */}
        <section
          id="orders-notices"
          aria-label="Government Orders and Documents"
          className="w-full bg-paper border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "அரசாணைகள் & அறிவிப்புகள்" : "Orders & Notice Board"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "சமீபத்திய அரசாணைகள் & ஆவணங்கள்" : "Government Orders and Documents"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    {Object.values(NOTICE_BOARD_DATA).reduce((acc, arr) => acc + arr.length, 0)}{" "}
                    {lang === "ta" ? "ஆவணங்கள்" : "Gazetted"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "துறை வாரியான அரசாணைகள் (G.O.), சுற்றறிக்கைகள், ஒப்பந்தப்புள்ளிகள் மற்றும் அறிவிக்கைகள்."
                    : "Official Secretariat Government Orders, circulars, tenders, and recruitment notices."}
                </p>
              </div>
              <Link
                href="/documents"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "அனைத்து ஆவணங்கள்" : "Document Archive"}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Notice Board Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto mb-4 scroll-thin" role="tablist" aria-label="Notice Board Categories">
            {[
              { id: "gos", label_en: "Government Orders", label_ta: "அரசாணைகள் (G.O.)" },
              { id: "notifications", label_en: "Notifications", label_ta: "அறிவிக்கைகள்" },
              { id: "circulars", label_en: "Circulars", label_ta: "சுற்றறிக்கைகள்" },
              { id: "tenders", label_en: "Tenders", label_ta: "ஒப்பந்தப்புள்ளிகள்" },
              { id: "recruitment", label_en: "Recruitment", label_ta: "வேலைவாய்ப்பு அறிவிப்புகள்" },
              { id: "announcements", label_en: "Announcements", label_ta: "செய்திக்குறிப்புகள்" },
            ].map((tab) => {
              const isSelected = selectedNoticeTab === tab.id;
              const tabCount = NOTICE_BOARD_DATA[tab.id as keyof typeof NOTICE_BOARD_DATA]?.length || 0;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-active={isSelected ? "true" : undefined}
                  onClick={() => setSelectedNoticeTab(tab.id as any)}
                  className={`tab-flat inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap border ${
                    isSelected
                      ? "bg-brand-ink text-white border-brand-ink font-bold"
                      : "bg-white text-slate-700 border-slate-200 font-semibold hover:bg-slate-50 hover:text-ink hover:border-slate-300"
                  }`}
                >
                  <span>{lang === "ta" ? tab.label_ta : tab.label_en}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[11px] leading-none ${
                      isSelected ? "bg-white/15 font-bold text-marigold" : "bg-paper font-semibold text-slate-600"
                    }`}
                  >
                    {tabCount}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Cards */}
          <div className="grid grid-cols-1 gap-4">
            {NOTICE_BOARD_DATA[selectedNoticeTab].map((item: any, idx: number) => (
              <article
                key={item.id}
                className="group card-lift rounded-xl border border-slate-200 bg-white p-4 hover:border-brand flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-800">
                        {item.number}
                      </span>
                      <span className="inline-flex items-center rounded-md border border-slate-200 bg-paper px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                        {item.date}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {lang === "ta" ? item.dept_ta : item.dept_en}
                      </span>
                    </div>
                    <h4 className="text-[15px] font-bold leading-5 text-ink">
                      {lang === "ta" ? item.title_ta : item.title_en}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 border-t md:border-t-0 border-slate-100 pt-3 md:pt-0">
                  <span className="font-mono text-[11px] font-bold text-slate-400">
                    {item.size || String(idx + 1).padStart(2, "0")}
                  </span>
                  {item.isExternal ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors hover:bg-brand"
                    >
                      <span>{lang === "ta" ? "திறக்க" : "Open Portal"}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex h-11 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors hover:bg-brand"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === "ta" ? "பதிவிறக்கம்" : "Download"}</span>
                    </Link>
                  )}
                </div>
              </article>
            ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 12: E-GOVERNANCE PORTAL DIRECTORY
            ========================================================================= */}
        <section
          id="egov-portals"
          aria-label="e-Governance Portal Directory"
          className="w-full bg-white border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "டிஜிட்டல் தமிழ்நாடு" : "Digital Tamil Nadu"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "முக்கிய மின்-ஆளுமை இணையதளங்கள்" : "e-Governance Portal Directory"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    {E_GOVERNANCE_PORTALS.length} {lang === "ta" ? "தளங்கள்" : "Gateways"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "டிஎன்இஜிஏ (TNeGA) மற்றும் என்ஐசி (NIC) மூலம் இயக்கப்படும் அதிகாரப்பூர்வ இணைய சேவை தளங்கள்."
                    : "Verified TNeGA and NIC flagship portals for online certificates, land records, PDS, and permits."}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "அனைத்து மின்-சேவைகள்" : "All Digital Services"}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="card-hscroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {E_GOVERNANCE_PORTALS.map((portal, idx) => {
                const PortalIcon =
                  portal.id === "egov-patta"
                    ? MapPin
                    : portal.id === "egov-guidance"
                    ? Briefcase
                    : portal.id === "egov-cctns"
                    ? ShieldCheck
                    : portal.id === "egov-cmda"
                    ? Building2
                    : Globe;
                const host = new URL(portal.url).hostname.replace(/^www\./, "");
                return (
                  <a
                    key={portal.id}
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                        <PortalIcon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-ink group-hover:text-brand">
                        {lang === "ta" ? portal.name_ta : portal.name_en}
                      </h4>
                      <p className="mt-0.5 truncate text-xs font-semibold text-slate-500">
                        {lang === "ta" ? portal.dept_ta : portal.dept_en}
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
                        {lang === "ta" ? portal.description_ta : portal.description_en}
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-800">
                        {lang === "ta" ? portal.category_ta : portal.category_en}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-paper px-2 py-0.5 text-xs font-semibold text-slate-700">
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        TNeGA / NIC
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <span className="truncate font-mono text-xs font-medium text-slate-500 group-hover:text-brand">
                        {host}
                      </span>
                      <span className="inline-flex h-10 lg:h-8 shrink-0 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors group-hover:bg-brand">
                        <span>{lang === "ta" ? "திறக்க" : "Visit"}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 13: SCHEMES AND BENEFITS
            ========================================================================= */}
        <section
          id="welfare-schemes"
          aria-label="Schemes and Benefits"
          className="w-full bg-paper border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "அரசு நலத்திட்டங்கள் & உதவிகள்" : "Welfare & Social Security"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "முக்கிய அரசு நலத்திட்டங்கள்" : "Schemes and Benefits"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    4 {lang === "ta" ? "முதன்மைத் திட்டங்கள்" : "Flagships"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "மாதாந்திர வங்கி வரவு (DBT) மற்றும் கட்டணமில்லா மருத்துவக் காப்பீடு வழங்கும் மாநிலத் திட்டங்கள்."
                    : "Flagship monthly Direct Benefit Transfer and cashless healthcare entitlements."}
                </p>
              </div>
              <Link
                href="/schemes"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "அனைத்து திட்டங்கள்" : "All Welfare Schemes"}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="card-hscroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title_en: "Kalaignar Magalir Urimai Thittam",
                title_ta: "கலைஞர் மகளிர் உரிமைத் திட்டம்",
                amount_en: "₹1,000 / month",
                amount_ta: "மாதம் ₹1,000",
                mode_en: "Direct DBT",
                mode_ta: "வங்கி வரவு",
                dept_en: "Special Programme Impl.",
                dept_ta: "சிறப்புத் திட்ட செயலாக்கம்",
                href: "/schemes#women",
                icon: HeartHandshake,
              },
              {
                title_en: "Pudhumai Penn Scheme",
                title_ta: "புதுமைப் பெண் திட்டம்",
                amount_en: "₹1,000 / month",
                amount_ta: "மாதம் ₹1,000",
                mode_en: "Higher Ed DBT",
                mode_ta: "கல்லூரி உதவி",
                dept_en: "Higher Education",
                dept_ta: "உயர்கல்வித் துறை",
                href: "/schemes#students",
                icon: GraduationCap,
              },
              {
                title_en: "Tamil Pudhalvan Thittam",
                title_ta: "தமிழ்ப் புதல்வன் திட்டம்",
                amount_en: "₹1,000 / month",
                amount_ta: "மாதம் ₹1,000",
                mode_en: "Student DBT",
                mode_ta: "மாணவர் உதவி",
                dept_en: "Social Welfare",
                dept_ta: "சமூக நலத்துறை",
                href: "/schemes#students",
                icon: Award,
              },
              {
                title_en: "CM Comprehensive Health Insurance",
                title_ta: "முதலமைச்சர் விரிவான மருத்துவக் காப்பீடு",
                amount_en: "₹5 Lakhs / year",
                amount_ta: "ஆண்டுக்கு ₹5 லட்சம்",
                mode_en: "Cashless Cover",
                mode_ta: "கட்டணமில்லா சிகிச்சை",
                dept_en: "Health & Family Welfare",
                dept_ta: "மக்கள் நல்வாழ்வுத் துறை",
                href: "/schemes#seniors",
                icon: HeartPulse,
              },
            ].map((sch, idx) => {
              const SchemeIcon = sch.icon;
              return (
                <Link
                  key={idx}
                  href={sch.href}
                  className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                      <SchemeIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-ink group-hover:text-brand">
                      {lang === "ta" ? sch.title_ta : sch.title_en}
                    </h4>
                    <p className="mt-1 truncate text-[13px] text-slate-600">
                      {lang === "ta" ? sch.dept_ta : sch.dept_en}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-800">
                      {lang === "ta" ? sch.amount_ta : sch.amount_en}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-paper px-2 py-0.5 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {lang === "ta" ? sch.mode_ta : sch.mode_en}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-brand">
                      <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === "ta" ? "தகுதி விவரம்" : "Eligibility"}</span>
                    </span>
                    <span className="inline-flex h-10 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors group-hover:bg-brand">
                      <span>{lang === "ta" ? "பார்க்க" : "Explore"}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 14: ANNOUNCEMENTS AND RECRUITMENT
            ========================================================================= */}
        <section
          id="announcements"
          aria-label="Announcements and Recruitment"
          className="w-full bg-white border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "செய்திகள் & ஆட்சேர்ப்பு" : "Updates & Jobs"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "அரசு செய்திகள் மற்றும் வேலைவாய்ப்பு அறிவிப்புகள்" : "Announcements and Recruitment"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    2 {lang === "ta" ? "அறிவிப்புகள்" : "Bulletins"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "டிஎன்பிஎஸ்சி (TNPSC) தேர்வு அறிவிக்கைகள் மற்றும் செய்தி மக்கள் தொடர்புத் துறை வெளியீடுகள்."
                    : "Active TNPSC recruitment notifications and official public advisories from DIPR."}
                </p>
              </div>
              <a
                href="https://www.tnpsc.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "டிஎன்பிஎஸ்சி தளம்" : "TNPSC Portal"}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="card-hscroll grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="https://www.tnpsc.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    01
                  </span>
                </div>

                <div className="min-w-0">
                  <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-ink group-hover:text-brand">
                    {lang === "ta"
                      ? "ஒருங்கிணைந்த குடிமைப் பணிகள் தேர்வு — குரூப் II & IIA (1,240 பணியிடங்கள்)"
                      : "Combined Civil Services Examination — Group II & IIA (1,240 Posts)"}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
                    {lang === "ta"
                      ? "உதவிப் பிரிவு அலுவலர், சார்பதிவாளர் மற்றும் நகராட்சி ஆணையர் பணியிடங்களுக்கான இணையவழி விண்ணப்பங்கள் வரவேற்கப்படுகின்றன."
                      : "Online applications invited for Assistant Section Officer, Sub-Registrar, and Municipal Executive Officer posts."}
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-800">
                    {lang === "ta" ? "டிஎன்பிஎஸ்சி ஆட்சேர்ப்பு" : "TNPSC Recruitment"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-paper px-2 py-0.5 text-xs font-semibold text-slate-700">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {lang === "ta" ? "1,240 பணியிடங்கள்" : "1,240 Vacancies"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-brand">
                    <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === "ta" ? "அறிவிக்கை எண் 02/2026" : "Advt No. 02/2026"}</span>
                  </span>
                  <span className="inline-flex h-10 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors group-hover:bg-brand">
                    <span>{lang === "ta" ? "அறிவிக்கை" : "Notification"}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </a>

              <Link
                href="/documents"
                className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-amber-800">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                    02
                  </span>
                </div>

                <div className="min-w-0">
                  <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-ink group-hover:text-brand">
                    {lang === "ta"
                      ? "கடலோர மாவட்டங்களுக்கான மாநிலப் பேரிடர் மேலாண்மை வானிலை முன்னெச்சரிக்கை"
                      : "State Disaster Relief Authority weather alert and advisory for coastal districts"}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
                    {lang === "ta"
                      ? "மீனவர்கள் ஆழ்கடல் பகுதிக்குச் செல்ல வேண்டாம் என அறிவுறுத்தப்படுகிறார்கள். 24x7 மாவட்டக் கட்டுப்பாட்டு அறைகள் செயல்பாட்டில் உள்ளன."
                      : "Fishermen advised not to venture into deep sea. 24x7 district control rooms established across coastal taluks."}
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-800">
                    {lang === "ta" ? "செய்திக்குறிப்பு" : "DIPR Press Release"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-paper px-2 py-0.5 text-xs font-semibold text-slate-700">
                    <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                    {lang === "ta" ? "24x7 கட்டுப்பாட்டு அறை" : "24x7 Control Rooms"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-brand">
                    <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === "ta" ? "செய்தி மக்கள் தொடர்பு (DIPR)" : "SDMA & DIPR Bulletin"}</span>
                  </span>
                  <span className="inline-flex h-10 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors group-hover:bg-brand">
                    <span>{lang === "ta" ? "முன்னெச்சரிக்கை" : "Read Advisory"}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 15: TOURISM AND CULTURE
            ========================================================================= */}
        <section
          id="tourism"
          aria-label="Tourism and Culture"
          className="w-full bg-paper border-b border-slate-200 py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="eyebrow">
                  {lang === "ta" ? "கலாச்சாரம் & பாரம்பரியம்" : "Heritage & Tourism"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "தமிழ்நாடு சுற்றுலா & வரலாற்றுச் சிறப்புமிக்க இடங்கள்" : "Tourism and Culture"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800 tabular-nums">
                    {TOURISM_HIGHLIGHTS.length} {lang === "ta" ? "சுற்றுலாத் தலங்கள்" : "Heritage Sites"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "யுனெஸ்கோ உலகப் பாரம்பரியச் சின்னங்கள், மலை ரயில் மற்றும் வரலாற்றுத் திருக்கோயில்கள்."
                    : "UNESCO World Heritage monuments, hill stations, and historic temple circuits curated by TTDC."}
                </p>
              </div>
              <a
                href="https://www.tamilnadutourism.tn.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "TTDC சுற்றுலா தளம்" : "Official TTDC Portal"}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="card-hscroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOURISM_HIGHLIGHTS.map((spot, idx) => {
              const SpotIcon = spot.id === "tour-nilgiris" ? Compass : Landmark;
              return (
                <a
                  key={spot.id}
                  href={spot.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-brand"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-50 text-brand">
                      <SpotIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-ink group-hover:text-brand">
                      {lang === "ta" ? spot.title_ta : spot.title_en}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
                      {lang === "ta" ? spot.description_ta : spot.description_en}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-800">
                      {spot.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-paper px-2 py-0.5 text-xs font-semibold text-slate-700 max-w-full">
                      <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">{lang === "ta" ? spot.location_ta : spot.location_en}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-brand">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === "ta" ? "TTDC வழிகாட்டி" : "TTDC Guide"}</span>
                    </span>
                    <span className="inline-flex h-10 lg:h-8 items-center gap-1.5 rounded-lg bg-brand-ink px-3 text-xs font-semibold text-white transition-colors group-hover:bg-brand">
                      <span>{lang === "ta" ? "பார்க்க" : "Explore"}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              );
            })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 16: EMERGENCY AND GRIEVANCE HELP (24x7 HELPLINES)
            ========================================================================= */}
        <section
          id="emergency-help"
          aria-label="Emergency and Grievance Help"
          className="w-full bg-white py-8 sm:py-10 scroll-mt-20 lg:scroll-mt-14"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-red-700">
                  <span className="h-1.5 w-1.5 rounded-[2px] bg-red-600" aria-hidden="true" />
                  {lang === "ta" ? "அவசர உதவி & குறைதீர்ப்பு" : "24x7 Assistance"}
                </span>
                <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  <span>
                    {lang === "ta" ? "அரசு அவசர உதவி எண்கள் & பொது மக்கள் குறைதீர்ப்பு" : "Emergency and Grievance Help"}
                  </span>
                  <span className="rounded-md border border-red-200 bg-red-50 px-2 py-0.5 font-mono text-[11px] font-bold text-red-800 tabular-nums">
                    {EMERGENCY_HELPLINES.length} {lang === "ta" ? "இலவச எண்கள்" : "Helplines"}
                  </span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {lang === "ta"
                    ? "மருத்துவம், காவல்துறை, தீயணைப்பு, பெண்கள் பாதுகாப்பு மற்றும் முதல்வர் உதவி மையம் 1100 கட்டணமில்லா எண்கள்."
                    : "24x7 toll-free emergency response, disaster control rooms, and CM Helpline 1100 redressal."}
                </p>
              </div>
              <Link
                href="/grievances"
                className="inline-flex h-[calc(30px*var(--font-scale))] max-lg:min-h-11 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-[calc(11px*var(--font-scale))] leading-none font-semibold text-slate-700 hover:border-slate-400 hover:text-ink transition-colors whitespace-nowrap self-start sm:self-end"
              >
                <span>{lang === "ta" ? "குறைதீர்ப்பு தளம்" : "Grievance Redressal"}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="card-hscroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EMERGENCY_HELPLINES.map((hl, idx) => {
                const HelplineIcon =
                  hl.id === "hl-108"
                    ? Ambulance
                    : hl.id === "hl-101"
                    ? Flame
                    : hl.id === "hl-100"
                    ? Siren
                    : hl.id === "hl-181"
                    ? HeartHandshake
                    : hl.id === "hl-1098"
                    ? Users
                    : hl.id === "hl-1077"
                    ? ShieldAlert
                    : hl.id === "hl-1930"
                    ? ShieldCheck
                    : PhoneCall;
                return (
                  <a
                    key={hl.id}
                    href={`tel:${hl.number}`}
                    className="group card-lift flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-red-500"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-700">
                        <HelplineIcon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-ink group-hover:text-red-700">
                        {lang === "ta" ? hl.title_ta : hl.title_en}
                      </h4>
                      <p className="mt-1 line-clamp-2 text-[13px] text-slate-600">
                        {lang === "ta" ? hl.desc_ta : hl.desc_en}
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-bold text-red-800">
                        24x7
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-paper px-2 py-0.5 text-xs font-semibold text-slate-700">
                        <PhoneCall className="h-3 w-3" aria-hidden="true" />
                        {lang === "ta" ? "கட்டணமில்லா அழைப்பு" : "Toll-Free"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <span className="font-mono text-base font-bold tracking-wider text-ink">
                        {hl.number}
                      </span>
                      <span className="inline-flex h-10 lg:h-8 items-center gap-1.5 rounded-lg bg-red-600 px-3 text-xs font-semibold text-white transition-colors group-hover:bg-red-700">
                        <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === "ta" ? "அழைக்க" : "Call"}</span>
                      </span>
                    </div>
                  </a>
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
      <BackToTop lang={lang} />
    </div>
  );
}
