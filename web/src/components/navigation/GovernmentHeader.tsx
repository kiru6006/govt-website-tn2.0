"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  PhoneCall,
  ExternalLink,
  ArrowRight,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { PRIMARY_NAVIGATION, QUICK_ACCESS_ITEMS } from "@/data/navigation";
import CONTACT_SUBCATEGORIES from "@/data/contacts_subcategories.json";
import DEPARTMENTS_CATALOG from "@/data/departments_catalog.json";

interface GovernmentHeaderProps {
  lang: "ta" | "en";
  onSearch?: (query: string) => void;
  isHomepage?: boolean;
  sidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
}

const quickStripTamilLabels: Record<string, string> = {
  "qa-cert": "சான்றிதழ்கள்",
  "qa-land": "நில ஆவணங்கள்",
  "qa-scholarships": "உதவித்தொகை",
  "qa-employment": "வேலைவாய்ப்பு",
};

const HOMEPAGE_SECTION_GROUPS: Array<{
  id: string;
  title_en: string;
  title_ta: string;
  items: Array<{ href: string; label_en: string; label_ta: string; isEmergency?: boolean }>;
}> = [
  {
    id: "grp-services",
    title_en: "Citizen Services",
    title_ta: "பொதுமக்கள் சேவைகள்",
    items: [
      { href: "#popular-services", label_en: "Popular Services", label_ta: "விரைவு சேவைகள்" },
      { href: "#services-by-category", label_en: "14 Service Categories", label_ta: "14 முதன்மை சேவைப் பிரிவுகள்" },
      { href: "#service-action-panel", label_en: "Service Action Panel", label_ta: "நேரடி சேவை பலகை (AP Pattern)" },
      { href: "#life-situations", label_en: "Life Situation Discovery", label_ta: "வாழ்க்கை சூழல் சேவைகள்" },
    ],
  },
  {
    id: "grp-schemes",
    title_en: "Schemes & Portals",
    title_ta: "நலத்திட்டங்கள் & போர்டல்கள்",
    items: [
      { href: "#welfare-schemes", label_en: "Welfare & Benefits", label_ta: "முக்கிய நலத்திட்டங்கள்" },
      { href: "#egov-portals", label_en: "e-Gov Portal Directory", label_ta: "டிஜிட்டல் மின்-ஆளுமை தளங்கள்" },
    ],
  },
  {
    id: "grp-admin",
    title_en: "Administration & Directory",
    title_ta: "நிர்வாகம் & தொடர்புகள்",
    items: [
      { href: "#governance-admin", label_en: "Constitutional Governance", label_ta: "அரசியலமைப்பு தூண்கள்" },
      { href: "#contact-directory-preview", label_en: "Contact Directory Preview", label_ta: "அரசு தொடர்பு கையேடு" },
      { href: "#districts-departments", label_en: "38 Districts & Departments", label_ta: "38 மாவட்டங்கள் வழிகாட்டி" },
    ],
  },
  {
    id: "grp-notices",
    title_en: "Notices & Helplines",
    title_ta: "அரசாணைகள் & அவசர உதவி",
    items: [
      { href: "#orders-notices", label_en: "Government Orders & Notices", label_ta: "அரசாணைகள் பலகை" },
      { href: "#announcements", label_en: "Jobs & Announcements", label_ta: "ஆட்சேர்ப்பு & செய்திகள்" },
      { href: "#emergency-help", label_en: "24x7 Emergency Helplines", label_ta: "24x7 அவசர உதவி எண்கள்", isEmergency: true },
    ],
  },
];

export default function GovernmentHeader({
  lang,
  onSearch,
  isHomepage = false,
  sidebarCollapsed = false,
  onToggleSidebar,
}: GovernmentHeaderProps) {
  const router = useRouter();
  const [headerSearch, setHeaderSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null);
  const [contactsDropdownOpen, setContactsDropdownOpen] = useState(false);
  const [departmentsDropdownOpen, setDepartmentsDropdownOpen] = useState(false);
  const [sectionsDropdownOpen, setSectionsDropdownOpen] = useState(false);
  const [sectionsQuery, setSectionsQuery] = useState("");
  const [contactsQuery, setContactsQuery] = useState("");
  const [departmentsQuery, setDepartmentsQuery] = useState("");

  const headerRef = useRef<HTMLDivElement>(null);
  const contactsRef = useRef<HTMLDivElement>(null);
  const departmentsRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);

  const basePath = process.env.NODE_ENV === "production" ? (process.env.NEXT_PUBLIC_BASE_PATH || "/govt-website-tn2.0") : "";

  const closeAllDropdowns = () => {
    setContactsDropdownOpen(false);
    setDepartmentsDropdownOpen(false);
    setSectionsDropdownOpen(false);
    setContactsQuery("");
    setDepartmentsQuery("");
    setSectionsQuery("");
  };

  // Close menus on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (contactsRef.current && !contactsRef.current.contains(event.target as Node)) {
        setContactsDropdownOpen(false);
        setContactsQuery("");
      }
      if (departmentsRef.current && !departmentsRef.current.contains(event.target as Node)) {
        setDepartmentsDropdownOpen(false);
        setDepartmentsQuery("");
      }
      if (sectionsRef.current && !sectionsRef.current.contains(event.target as Node)) {
        setSectionsDropdownOpen(false);
        setSectionsQuery("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeAllDropdowns();
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Mobile drawer: lock page scroll while it is open and drop it if the viewport grows to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = headerSearch.trim();
    if (!q) return;
    if (onSearch) {
      onSearch(q);
    } else {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    }
  };

  const renderMenuSearch = (
    query: string,
    setQuery: (val: string) => void,
    placeholder: string
  ) => (
    <div className="p-2 border-b border-slate-100 bg-paper shrink-0">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          autoFocus
          className="w-full pl-8 pr-7 py-1.5 bg-white border border-slate-200 focus:border-brand rounded-md text-xs text-ink placeholder:text-slate-400 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-slate-400 hover:text-ink hover:bg-slate-100"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div ref={headerRef} className={`w-full relative z-30 ${isHomepage ? "bg-white" : "bg-white border-b border-slate-200"}`}>
      {isHomepage ? (
        /* HOMEPAGE: Gazette index — numbered services, then one ink directory capsule */
        <div className="relative w-full border-b border-slate-200">
          <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] bg-marigold" aria-hidden="true" />
          <div className="flex h-12 w-full items-center gap-2 px-3 md:px-4">
            {onToggleSidebar && (
              <button
                type="button"
                onClick={onToggleSidebar}
                title={`Toggle sidebar (Ctrl+B) - Currently ${sidebarCollapsed ? "Collapsed" : "Expanded"}`}
                aria-label={`Toggle left sidebar - currently ${sidebarCollapsed ? "collapsed" : "expanded"}`}
                className="hidden lg:inline-flex items-center justify-center h-8 w-8 rounded-md border border-slate-200 bg-white text-slate-600 hover:text-brand hover:border-slate-400 hover:bg-slate-50 shrink-0 transition-colors"
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="w-4 h-4" />
                ) : (
                  <PanelLeftClose className="w-4 h-4" />
                )}
              </button>
            )}
            <div className="flex-1 min-w-0 flex items-center justify-between lg:justify-center max-sm:overflow-x-auto max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden">
            <div className="flex w-full lg:w-auto justify-between lg:justify-center items-center gap-2 lg:gap-6 xl:gap-8 flex-nowrap">
            <div className="flex min-w-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-md bg-brand-ink text-white text-[13px] leading-none font-semibold whitespace-nowrap shrink-0"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={lang === "ta" ? "முழு மெனுவை திறக்க" : "Open Navigation Menu"}
              >
                <Menu className="w-4 h-4 text-white" />
                <span>{lang === "ta" ? "மெனு" : "Menu"}</span>
              </button>

              <nav
                aria-label={lang === "ta" ? "அடிக்கடி பயன்படும் சேவைகள்" : "Often used services"}
                className="hidden lg:flex items-center min-w-0 flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {QUICK_ACCESS_ITEMS.slice(0, 4).map((item, index) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    title={lang === "ta" ? item.title_ta : item.title_en}
                    className="group inline-flex items-center gap-1.5 h-12 px-2 xl:px-2.5 text-ink hover:text-brand border-b-2 border-transparent hover:border-marigold font-medium text-[13px] leading-none whitespace-nowrap shrink-0"
                  >
                    <span className="font-mono text-[11px] tabular-nums tracking-tight text-marigold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{lang === "ta" ? (quickStripTamilLabels[item.id] ?? item.title_ta) : item.title_en}</span>
                  </Link>
                ))}
                <span className="h-4 w-px bg-slate-200 mx-1.5 xl:mx-2 shrink-0" aria-hidden="true" />
                <Link
                  href="/assisted"
                  title={lang === "ta" ? "இ-சேவை உதவியாளர்" : "e-Sevai Kiosk"}
                  className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-semibold text-xs leading-none whitespace-nowrap shrink-0"
                >
                  <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-500 shrink-0" aria-hidden="true" />
                  <span>{lang === "ta" ? "இ-சேவை மையம்" : "e-Sevai Kiosk"}</span>
                </Link>
              </nav>
            </div>

          <div className="flex flex-nowrap items-center gap-2 shrink-0">
            {/* Ink directory capsule: three menus, then the marigold action */}
            <div className="inline-flex items-stretch h-10 lg:h-8 rounded-md bg-brand-ink text-white">
              {/* In-Page Sections Dropdown: Direct Navigation to Homepage Sections */}
              <div ref={sectionsRef} className="relative hidden h-full sm:block">
                <button
                  type="button"
                  onClick={() => {
                    const next = !sectionsDropdownOpen;
                    closeAllDropdowns();
                    setSectionsDropdownOpen(next);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 h-full px-2.5 xl:px-3 rounded-l-md font-medium text-[13px] leading-none whitespace-nowrap ${
                    sectionsDropdownOpen ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                aria-expanded={sectionsDropdownOpen}
                aria-haspopup="true"
              >
                <span>{lang === "ta" ? "பிரிவுகள்" : "Sections"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-white/50 transition-transform ${
                    sectionsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {sectionsDropdownOpen && (() => {
                const sq = sectionsQuery.trim().toLowerCase();
                const filteredGroups = HOMEPAGE_SECTION_GROUPS.map((grp) => ({
                  ...grp,
                  items: grp.items.filter(
                    (it) =>
                      !sq ||
                      `${it.label_en} ${it.label_ta} ${it.href} ${grp.title_en} ${grp.title_ta}`
                        .toLowerCase()
                        .includes(sq)
                  ),
                })).filter((grp) => grp.items.length > 0);

                return (
                  <div
                    className="absolute right-0 top-full mt-1.5 w-80 bg-white rounded-xl border border-slate-300 z-50 m-panel flex flex-col overflow-hidden"
                    role="menu"
                  >
                    <div className="h-[2px] w-full bg-marigold shrink-0" aria-hidden="true" />
                    <div className="px-3 py-1.5 border-b border-slate-100 flex items-center justify-between bg-slate-50 shrink-0">
                      <span className="text-xs font-bold tracking-wider text-slate-700">
                        {lang === "ta" ? "முகப்பு பக்கப் பிரிவுகள்" : "Homepage Sections Navigation"}
                      </span>
                    </div>
                    {renderMenuSearch(
                      sectionsQuery,
                      setSectionsQuery,
                      lang === "ta" ? "பிரிவுகள் தேடுக..." : "Search sections..."
                    )}
                    <div className="p-2 space-y-2.5 text-xs max-h-72 overflow-y-auto scroll-thin">
                      {filteredGroups.length === 0 ? (
                        <div className="py-4 text-center text-xs text-slate-500">
                          {lang === "ta" ? "பிரிவுகள் இல்லை" : "No matching section"}
                        </div>
                      ) : (
                        filteredGroups.map((grp, grpIdx) => (
                          <div
                            key={grp.id}
                            className={grpIdx > 0 ? "pt-1 border-t border-slate-100" : ""}
                          >
                            <span className="text-xs font-bold tracking-wider text-brand block px-2 pb-1">
                              {lang === "ta" ? grp.title_ta : grp.title_en}
                            </span>
                            <div className="space-y-0.5">
                              {grp.items.map((item) => (
                                <a
                                  key={item.href}
                                  href={item.href}
                                  onClick={closeAllDropdowns}
                                  className={`flex items-center justify-between px-2.5 py-1 rounded transition-colors ${
                                    item.isEmergency
                                      ? "text-red-700 hover:bg-red-50 font-bold"
                                      : "text-slate-700 hover:bg-sky-50 hover:text-brand-deep font-medium"
                                  }`}
                                >
                                  <span>{lang === "ta" ? item.label_ta : item.label_en}</span>
                                  <span
                                    className={`text-xs font-mono ${
                                      item.isEmergency ? "text-red-500" : "text-slate-400"
                                    }`}
                                  >
                                    {item.href}
                                  </span>
                                </a>
                              ))}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>

              {/* Contacts Dropdown (Benchmark 16 Subcategories from reference screenshot) */}
              <div ref={contactsRef} className="relative hidden h-full sm:block">
                <button
                  type="button"
                  onClick={() => {
                    const next = !contactsDropdownOpen;
                    closeAllDropdowns();
                    setContactsDropdownOpen(next);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 h-full px-2.5 xl:px-3 border-l border-white/15 font-medium text-[13px] leading-none whitespace-nowrap ${
                    contactsDropdownOpen ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                aria-expanded={contactsDropdownOpen}
                aria-haspopup="true"
              >
                <span>{lang === "ta" ? "தொடர்புகள்" : "Contacts"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-white/50 transition-transform ${
                    contactsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {contactsDropdownOpen && (() => {
                const cq = contactsQuery.trim().toLowerCase();
                const filteredCats = CONTACT_SUBCATEGORIES.filter(
                  (cat) => !cq || `${cat.label_en} ${cat.label_ta}`.toLowerCase().includes(cq)
                );

                return (
                  <div
                    className="absolute right-0 top-full mt-1.5 w-72 bg-white rounded-xl border border-slate-300 z-50 m-panel flex flex-col overflow-hidden"
                    role="menu"
                  >
                    <div className="h-[2px] w-full bg-marigold shrink-0" aria-hidden="true" />
                    <div className="px-3 py-1.5 border-b border-slate-100 flex items-center justify-between bg-slate-50 shrink-0">
                      <span className="text-xs font-bold tracking-wider text-slate-600">
                        {lang === "ta" ? "அரசு தொடர்பு வழிகாட்டி" : "Official Directory"}
                      </span>
                      <Link
                        href="/contact-directory"
                        onClick={closeAllDropdowns}
                        className="text-xs font-bold text-brand hover:underline"
                      >
                        {lang === "ta" ? "அனைத்தும் →" : "View All →"}
                      </Link>
                    </div>
                    {renderMenuSearch(
                      contactsQuery,
                      setContactsQuery,
                      lang === "ta" ? "தொடர்பு பிரிவு தேடுக..." : "Search contact categories..."
                    )}
                    <div className="py-1 max-h-72 overflow-y-auto scroll-thin">
                      {filteredCats.length === 0 ? (
                        <div className="py-4 px-3 text-center text-xs text-slate-500">
                          {lang === "ta" ? "பிரிவு இல்லை" : "No matching category"}
                        </div>
                      ) : (
                        filteredCats.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/contact-directory?subcat=${cat.id}`}
                            onClick={closeAllDropdowns}
                            className="flex items-center justify-between px-3.5 py-1.5 text-xs text-brand-deep hover:bg-sky-50 hover:text-brand font-semibold transition-colors"
                            role="menuitem"
                          >
                            <span className="truncate">
                              {lang === "ta" ? cat.label_ta : cat.label_en}
                            </span>
                            <span className="text-xs text-slate-400 font-mono ml-2 shrink-0">
                              {cat.count}
                            </span>
                          </Link>
                        ))
                      )}
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono px-3 py-1 border-t border-slate-100 bg-paper">
                      {filteredCats.length} of {CONTACT_SUBCATEGORIES.length}
                    </div>
                  </div>
                );
              })()}
            </div>

              {/* Departments Dropdown (42 Official Departments Catalog) */}
              <div ref={departmentsRef} className="relative hidden h-full sm:block">
                <button
                  type="button"
                  onClick={() => {
                    const next = !departmentsDropdownOpen;
                    closeAllDropdowns();
                    setDepartmentsDropdownOpen(next);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 h-full px-2.5 xl:px-3 border-l border-white/15 font-medium text-[13px] leading-none whitespace-nowrap ${
                    departmentsDropdownOpen ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                  aria-expanded={departmentsDropdownOpen}
                  aria-haspopup="true"
                >
                  <span>{lang === "ta" ? "துறைகள்" : "Departments"}</span>
                  <span className="font-mono text-[11px] tabular-nums text-marigold">42</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-white/50 transition-transform ${
                    departmentsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {departmentsDropdownOpen && (() => {
                const dq = departmentsQuery.trim().toLowerCase();
                const filteredDepts = DEPARTMENTS_CATALOG.filter(
                  (dept) => !dq || dept.name.toLowerCase().includes(dq)
                );

                return (
                  <div
                    className="absolute right-0 top-full mt-1.5 w-80 bg-white rounded-xl border border-slate-300 z-50 m-panel flex flex-col overflow-hidden"
                    role="menu"
                  >
                    <div className="h-[2px] w-full bg-marigold shrink-0" aria-hidden="true" />
                    <div className="px-3 py-1.5 border-b border-slate-100 flex items-center justify-between bg-slate-50 shrink-0">
                      <span className="text-xs font-bold tracking-wider text-slate-700">
                        {lang === "ta" ? "அரசுத் துறைகள் (42)" : "Government Departments (42)"}
                      </span>
                      <Link
                        href="/departments"
                        onClick={closeAllDropdowns}
                        className="text-xs font-bold text-brand hover:underline"
                      >
                        {lang === "ta" ? "அனைத்து துறைகள் →" : "All Departments →"}
                      </Link>
                    </div>
                    {renderMenuSearch(
                      departmentsQuery,
                      setDepartmentsQuery,
                      lang === "ta" ? "துறை தேடுக..." : "Search 42 departments..."
                    )}
                    <div className="py-1 divide-y divide-slate-50 max-h-72 overflow-y-auto scroll-thin">
                      {filteredDepts.length === 0 ? (
                        <div className="py-4 px-3 text-center text-xs text-slate-500">
                          {lang === "ta" ? "துறை இல்லை" : "No matching department"}
                        </div>
                      ) : (
                        filteredDepts.map((dept) => (
                          <a
                            key={dept.dep_id}
                            href={`https://www.tn.gov.in/dept_profile.php?dep_id=${dept.dep_id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeAllDropdowns}
                            className="flex items-center justify-between px-3.5 py-1.5 text-xs text-slate-700 hover:bg-sky-50 hover:text-brand-deep transition-colors group"
                            role="menuitem"
                          >
                            <span className="truncate pr-2">{dept.name}</span>
                            <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-brand shrink-0" />
                          </a>
                        ))
                      )}
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono px-3 py-1 border-t border-slate-100 bg-paper">
                      {filteredDepts.length} of {DEPARTMENTS_CATALOG.length}
                    </div>
                  </div>
                );
              })()}
              </div>

              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-1.5 h-full px-2.5 xl:px-3 rounded-md sm:rounded-l-none sm:rounded-r-md bg-marigold text-ink hover:bg-[#e0a400] font-semibold text-[13px] leading-none whitespace-nowrap shrink-0"
              >
                <span>{lang === "ta" ? "அனைத்து சேவைகள்" : "All Services"}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
          </div>
          </div>
          </div>
        </div>
      ) : (
        /* SUB-PAGES: Full branding + prominent search box */
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col lg:flex-row justify-between items-center gap-3 sm:gap-4 max-w-full">
          <div className="flex items-center justify-between w-full lg:w-auto gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus:ring-2 focus:ring-brand rounded-lg p-0.5 min-w-0"
            >
              <div className="emblem-plate relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center p-0.5 bg-white rounded-full border border-slate-200">
                <img
                  src={`${basePath}/tn-emblem.png`}
                  alt={lang === "ta" ? "தமிழ்நாடு அரசு சின்னம்" : "Government of Tamil Nadu Emblem"}
                  className="w-full h-full object-contain transition-transform group-hover:scale-105"
                  onError={(e) => {
                    if (!e.currentTarget.src.endsWith("/tn-emblem.png")) {
                      e.currentTarget.src = "/tn-emblem.png";
                    }
                  }}
                />
              </div>
              <div className="min-w-0">
                <span className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-ink leading-tight truncate block">
                  {lang === "ta" ? "தமிழ்நாடு அரசு" : "Government of Tamil Nadu"}
                </span>
                <p className="text-xs font-semibold text-brand leading-snug truncate">
                  {lang === "ta" ? "ஒருங்கிணைந்த டிஜிட்டல் தளம் 2.0" : "Unified Digital Portal 2.0"}
                </p>
              </div>
            </Link>
          </div>

          <div className="w-full lg:w-auto flex-1 max-w-xl flex items-center gap-2">
            <form
              onSubmit={handleSearchSubmit}
              className="flex-1 relative flex items-center"
              role="search"
            >
              <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="search"
                value={headerSearch}
                onChange={(e) => setHeaderSearch(e.target.value)}
                placeholder={
                  lang === "ta"
                    ? "சேவை, சான்றிதழ், அரசாணை, அதிகாரி தேடுக..."
                    : "Search service, certificate, G.O., officer..."
                }
                className="w-full pl-9 pr-20 py-1.5 text-xs bg-paper focus:bg-white border border-slate-300 rounded-lg focus:outline-none"
                aria-label="Global Search"
              />
              <button
                type="submit"
                className="absolute right-1 px-2.5 py-1 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-md transition-colors"
              >
                {lang === "ta" ? "தேடு" : "Search"}
              </button>
            </form>

            <Link
              href="/services"
              className="hidden sm:inline-flex btn btn--primary btn--sm"
            >
              <span>{lang === "ta" ? "அனைத்து சேவைகள்" : "All Services"}</span>
            </Link>
          </div>
        </div>
      )}

      {/* =========================================================================
          MOBILE NAVIGATION DRAWER
          ========================================================================= */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
          className="lg:hidden fixed inset-0 z-50 bg-slate-950/60 flex flex-col justify-start m-fade"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="w-full max-w-sm bg-white h-full border-r border-slate-200 flex flex-col overflow-y-auto m-sheet scroll-thin">
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-2.5">
                <div className="emblem-plate w-8 h-8 rounded-full bg-white p-0.5 border border-slate-200 flex items-center justify-center">
                  <img
                    src={`${basePath}/tn-emblem.png`}
                    alt="TN Emblem"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.src = "/tn-emblem.png";
                    }}
                  />
                </div>
                <span className="font-bold text-sm text-slate-900">
                  {lang === "ta" ? "தமிழ்நாடு அரசு 2.0" : "Govt of Tamil Nadu 2.0"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-deep"
                aria-label="Close Mobile Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Category Navigation */}
            <div className="p-4 flex-1 space-y-2">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block p-3 font-bold text-sm text-slate-900 hover:bg-slate-100 rounded-lg"
              >
                {lang === "ta" ? "முகப்பு (Home)" : "Home"}
              </Link>

              {/* Canonical Primary Categories Accordion */}
              {PRIMARY_NAVIGATION.filter((n) => n.id !== "nav-home").map((nav) => {
                const isExpanded = expandedMobileCategory === nav.id;
                return (
                  <div key={nav.id} className="border border-slate-200 rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMobileCategory(isExpanded ? null : nav.id)
                      }
                      className="w-full min-h-11 flex justify-between items-center p-3 text-left bg-slate-50 hover:bg-slate-100 font-bold text-[13px] tracking-wide text-slate-800"
                      aria-expanded={isExpanded}
                    >
                      <span>{lang === "ta" ? nav.label_ta : nav.label_en}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && nav.groups && (
                      <div className="p-3 bg-white space-y-4 border-t border-slate-200 text-xs">
                        {nav.groups.map((grp) => (
                          <div key={grp.group_id} className="space-y-1.5">
                            <span className="font-bold text-brand-deep block text-xs tracking-wider">
                              {lang === "ta" ? grp.group_title_ta : grp.group_title_en}
                            </span>
                            <ul className="space-y-1 pl-2 border-l border-slate-200">
                              {grp.items.map((item) => (
                                <li key={item.id}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-[13px] text-slate-600 hover:text-brand-deep font-medium"
                                  >
                                    {lang === "ta" ? item.title_ta : item.title_en}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <div className="pt-2 border-t border-slate-100">
                          <Link
                            href={nav.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="font-bold text-[13px] text-brand block py-2"
                          >
                            {lang === "ta"
                              ? `${nav.label_ta} முழு விவரம் →`
                              : `View All ${nav.label_en} →`}
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Emergency Numbers Quick Access in Drawer */}
              <div className="mt-6 pt-4 border-t border-slate-200">
                <span className="text-xs font-bold text-slate-500 block mb-2 uppercase">
                  {lang === "ta" ? "அவசர எண்கள் (24x7):" : "Emergency Helplines (24x7):"}
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href="tel:1100"
                    className="flex items-center gap-1.5 p-3 min-h-11 rounded bg-amber-50 text-amber-900 border border-amber-200 font-bold"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-amber-700" />
                    <span>CM 1100</span>
                  </a>
                  <a
                    href="tel:108"
                    className="flex items-center gap-1.5 p-3 min-h-11 rounded bg-red-50 text-red-900 border border-red-200 font-bold"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-red-700" />
                    <span>108 Medical</span>
                  </a>
                  <a
                    href="tel:100"
                    className="flex items-center gap-1.5 p-3 min-h-11 rounded bg-blue-50 text-blue-900 border border-blue-200 font-bold"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-blue-700" />
                    <span>100 Police</span>
                  </a>
                  <a
                    href="tel:181"
                    className="flex items-center gap-1.5 p-3 min-h-11 rounded-md bg-amber-50 text-amber-900 border border-amber-200 font-bold"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-amber-700" />
                    <span>181 Women</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
