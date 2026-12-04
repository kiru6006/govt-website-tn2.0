"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Clock,
  ExternalLink,
  CheckCircle2,
  LayoutGrid,
  List,
  FileText,
  Building2,
  ChevronRight,
  ChevronLeft,
  Layers,
  ShieldCheck,
  MapPin,
  GraduationCap,
  Briefcase,
  Award,
  PhoneCall,
  X,
  RotateCcw,
  Copy,
  Check,
  BookOpen,
  ArrowUpRight,
  ClipboardCheck,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import SearchableSelect from "@/components/ui/SearchableSelect";
import ServiceDossierDrawer, {
  CatalogServiceItem,
} from "@/components/services/ServiceDossierDrawer";
import { INLINE_SERVICE_CATEGORIES } from "@/data/navigation";
import servicesChartersData from "@/data/services.json";

type ServicesTab =
  | "catalog"
  | "cat-cert"
  | "cat-land"
  | "cat-edu"
  | "cat-welf"
  | "cat-agri"
  | "cat-biz"
  | "domains"
  | "checklists";

type SortOrder = "recommended" | "free" | "fastest" | "alpha";

const PAGE_SIZE = 12;

interface CharterRecord {
  id: string;
  title_en: string;
  title_ta: string;
  short_description_en: string;
  short_description_ta: string;
  dept_en: string;
  dept_ta: string;
  who_can_apply_en: string;
  who_can_apply_ta: string;
  eligibility_en: string;
  eligibility_ta: string;
  required_documents: string[];
  application_procedure_en: string;
  application_procedure_ta: string;
  fee: string;
  sla: string;
  application_mode: string;
  official_application_link: string;
  application_tracking_link: string;
  related_gos: string;
  related_office: string;
  grievance_channel: string;
  last_verified_date: string;
  official_source: string;
  items: string[];
}

const CHARTERS = servicesChartersData as CharterRecord[];

function parseSlaDays(slaText: string): number {
  const lower = slaText.toLowerCase();
  if (lower.includes("instant") || lower.includes("at home") || lower.includes("direct")) return 1;
  const match = lower.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 15;
}

function stripCategoryPrefix(label: string): string {
  return label.replace(/^\d+\.\s*/, "").trim();
}

function getDomainIcon(iconName: string) {
  switch (iconName) {
    case "MapPin":
      return MapPin;
    case "GraduationCap":
      return GraduationCap;
    case "Briefcase":
      return Briefcase;
    case "Award":
      return Award;
    case "PhoneCall":
      return PhoneCall;
    case "Building2":
      return Building2;
    default:
      return FileText;
  }
}

const FLAGSHIP_SERVICES: CatalogServiceItem[] = [
  {
    id: "TN-REV-SRV-0014",
    name_en: "Community Certificate",
    name_ta: "சாதிச் சான்றிதழ்",
    department_en: "Revenue and Disaster Management Department",
    department_ta: "வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை",
    domain_id: "cat-cert",
    category_en: "Certificates",
    category_ta: "சான்றிதழ்கள்",
    sla_days: 15,
    sla_label_en: "15 Working Days",
    sla_label_ta: "15 வேலை நாட்கள்",
    fee_label_en: "₹60 (e-Sevai)",
    fee_label_ta: "₹60 (இ-சேவை)",
    is_free: false,
    channel: "Online (e-Sevai)",
    required_docs: CHARTERS[0].required_documents,
    action_url: "https://www.tnesevai.tn.gov.in/",
    track_url: CHARTERS[0].application_tracking_link,
    detail_href: "/services/certificates",
    is_external: true,
    short_description_en: CHARTERS[0].short_description_en,
    short_description_ta: CHARTERS[0].short_description_ta,
    who_can_apply_en: CHARTERS[0].who_can_apply_en,
    who_can_apply_ta: CHARTERS[0].who_can_apply_ta,
    eligibility_en: CHARTERS[0].eligibility_en,
    eligibility_ta: CHARTERS[0].eligibility_ta,
    application_procedure_en: CHARTERS[0].application_procedure_en,
    application_procedure_ta: CHARTERS[0].application_procedure_ta,
    related_gos: CHARTERS[0].related_gos,
    related_office: CHARTERS[0].related_office,
    grievance_channel: CHARTERS[0].grievance_channel,
    last_verified_date: CHARTERS[0].last_verified_date,
    official_source: CHARTERS[0].official_source,
  },
  {
    id: "TN-REV-SRV-0015",
    name_en: "Patta Transfer",
    name_ta: "பட்டா மாறுதல்",
    department_en: "Survey and Settlement / Revenue Administration",
    department_ta: "நில அளவை & நில நிர்வாகத் துறை",
    domain_id: "cat-land",
    category_en: "Land and Property",
    category_ta: "நிலம் & சொத்து",
    sla_days: 30,
    sla_label_en: "30 Working Days",
    sla_label_ta: "30 வேலை நாட்கள்",
    fee_label_en: "₹60–₹460",
    fee_label_ta: "₹60–₹460",
    is_free: false,
    channel: "Online (e-Services)",
    required_docs: CHARTERS[1].required_documents,
    action_url: "https://eservices.tn.gov.in/",
    track_url: CHARTERS[1].application_tracking_link,
    detail_href: "/services/land",
    is_external: true,
    short_description_en: CHARTERS[1].short_description_en,
    short_description_ta: CHARTERS[1].short_description_ta,
    who_can_apply_en: CHARTERS[1].who_can_apply_en,
    who_can_apply_ta: CHARTERS[1].who_can_apply_ta,
    eligibility_en: CHARTERS[1].eligibility_en,
    eligibility_ta: CHARTERS[1].eligibility_ta,
    application_procedure_en: CHARTERS[1].application_procedure_en,
    application_procedure_ta: CHARTERS[1].application_procedure_ta,
    related_gos: CHARTERS[1].related_gos,
    related_office: CHARTERS[1].related_office,
    grievance_channel: CHARTERS[1].grievance_channel,
    last_verified_date: CHARTERS[1].last_verified_date,
    official_source: CHARTERS[1].official_source,
  },
  {
    id: "TN-REV-SRV-0016",
    name_en: "Income Certificate",
    name_ta: "வருமானச் சான்றிதழ்",
    department_en: "Revenue and Disaster Management Department",
    department_ta: "வருவாய் மற்றும் பேரிடர் மேலாண்மைத் துறை",
    domain_id: "cat-cert",
    category_en: "Certificates",
    category_ta: "சான்றிதழ்கள்",
    sla_days: 15,
    sla_label_en: "15 Working Days",
    sla_label_ta: "15 வேலை நாட்கள்",
    fee_label_en: "₹60 (e-Sevai)",
    fee_label_ta: "₹60 (இ-சேவை)",
    is_free: false,
    channel: "Online (e-Sevai)",
    required_docs: [
      "Salary Slip / Employer Certificate or Income Proof",
      "Smart Family Card (Ration Card)",
      "Aadhaar Card of Applicant",
      "Self-Declaration Form",
    ],
    action_url: "https://www.tnesevai.tn.gov.in/",
    track_url: "https://edistricts.tn.gov.in:8443/certificates/",
    detail_href: "/services/certificates",
    is_external: true,
    short_description_en:
      "Official annual family income certificate required for educational scholarships, welfare schemes, and fee concessions.",
    short_description_ta:
      "கல்வி உதவித்தொகை, அரசு நலத்திட்டங்கள் மற்றும் கட்டணச் சலுகைகளுக்கான அதிகாரப்பூர்வ வருமானச் சான்றிதழ்.",
    who_can_apply_en: "Permanent residents and earning family heads in Tamil Nadu.",
    who_can_apply_ta: "தமிழ்நாட்டில் நிரந்தரமாக வசிக்கும் குடும்பத் தலைவர்கள் மற்றும் குடிமக்கள்.",
    eligibility_en: "Valid household residence proof and verifiable income declaration within taluk limits.",
    eligibility_ta: "செல்லுபடியாகும் வசிப்பிடச் சான்று மற்றும் வருமான ஆதார ஆவணம்.",
    application_procedure_en: CHARTERS[0].application_procedure_en,
    application_procedure_ta: CHARTERS[0].application_procedure_ta,
    related_gos: "G.O. Ms. No. 14, Revenue & Disaster Management Dept",
    related_office: "Office of the Zonal Deputy Tahsildar / Taluk Office",
    grievance_channel: CHARTERS[0].grievance_channel,
    last_verified_date: CHARTERS[0].last_verified_date,
    official_source: CHARTERS[0].official_source,
  },
  {
    id: "TN-SOC-SRV-0021",
    name_en: "Old Age Pension (OAP)",
    name_ta: "முதியோர் உதவித்தொகை",
    department_en: "Social Welfare & Women Empowerment / Revenue",
    department_ta: "சமூக நலம் & வருவாய்த் துறை (சமூகப் பாதுகாப்பு)",
    domain_id: "cat-welf",
    category_en: "Social Welfare",
    category_ta: "சமூக நலம்",
    sla_days: 21,
    sla_label_en: "21 Working Days",
    sla_label_ta: "21 வேலை நாட்கள்",
    fee_label_en: "Free / இலவசம்",
    fee_label_ta: "இலவசம் (₹1,200/மாதம்)",
    is_free: true,
    channel: "Online & Assisted (e-Sevai)",
    required_docs: CHARTERS[4].required_documents,
    action_url: "https://www.tnesevai.tn.gov.in/",
    track_url: CHARTERS[4].application_tracking_link,
    detail_href: "/services/social-welfare",
    is_external: true,
    short_description_en: CHARTERS[4].short_description_en,
    short_description_ta: CHARTERS[4].short_description_ta,
    who_can_apply_en: CHARTERS[4].who_can_apply_en,
    who_can_apply_ta: CHARTERS[4].who_can_apply_ta,
    eligibility_en: CHARTERS[4].eligibility_en,
    eligibility_ta: CHARTERS[4].eligibility_ta,
    application_procedure_en: CHARTERS[4].application_procedure_en,
    application_procedure_ta: CHARTERS[4].application_procedure_ta,
    related_gos: CHARTERS[4].related_gos,
    related_office: CHARTERS[4].related_office,
    grievance_channel: CHARTERS[4].grievance_channel,
    last_verified_date: CHARTERS[4].last_verified_date,
    official_source: CHARTERS[4].official_source,
  },
  {
    id: "TN-AGR-SRV-0033",
    name_en: "Uzhavan Fertilizer & Seed Subsidy",
    name_ta: "உழவன் விதை மற்றும் உர மானியம்",
    department_en: "Agriculture and Farmers Welfare Department",
    department_ta: "வேளாண்மை மற்றும் உழவர் நலத்துறை",
    domain_id: "cat-agri",
    category_en: "Agriculture",
    category_ta: "வேளாண்மை",
    sla_days: 7,
    sla_label_en: "7 Working Days",
    sla_label_ta: "7 வேலை நாட்கள்",
    fee_label_en: "Free of Cost",
    fee_label_ta: "இலவசம்",
    is_free: true,
    channel: "Mobile App & AEC",
    required_docs: CHARTERS[2].required_documents,
    action_url: "https://www.tnagrisnet.tn.gov.in/",
    track_url: CHARTERS[2].application_tracking_link,
    detail_href: "/services/agriculture",
    is_external: true,
    short_description_en: CHARTERS[2].short_description_en,
    short_description_ta: CHARTERS[2].short_description_ta,
    who_can_apply_en: CHARTERS[2].who_can_apply_en,
    who_can_apply_ta: CHARTERS[2].who_can_apply_ta,
    eligibility_en: CHARTERS[2].eligibility_en,
    eligibility_ta: CHARTERS[2].eligibility_ta,
    application_procedure_en: CHARTERS[2].application_procedure_en,
    application_procedure_ta: CHARTERS[2].application_procedure_ta,
    related_gos: CHARTERS[2].related_gos,
    related_office: CHARTERS[2].related_office,
    grievance_channel: CHARTERS[2].grievance_channel,
    last_verified_date: CHARTERS[2].last_verified_date,
    official_source: CHARTERS[2].official_source,
  },
  {
    id: "TN-EDU-SRV-0045",
    name_en: "Pudhumai Penn Higher Education Grant",
    name_ta: "புதுமைப் பெண் கல்வி உதவித்தொகை",
    department_en: "Higher Education / School Education Department",
    department_ta: "உயர்கல்வி மற்றும் பள்ளிக் கல்வித்துறை",
    domain_id: "cat-edu",
    category_en: "Education",
    category_ta: "கல்வி",
    sla_days: 10,
    sla_label_en: "10 Days / Monthly DBT",
    sla_label_ta: "10 நாட்கள் / மாதாந்திர வங்கி வரவு",
    fee_label_en: "Free (₹1,000/mo DBT)",
    fee_label_ta: "இலவசம் (மாதம் ₹1,000)",
    is_free: true,
    channel: "Online Portal",
    required_docs: CHARTERS[3].required_documents,
    action_url: "https://www.pudhumaipenn.tn.gov.in/",
    track_url: CHARTERS[3].application_tracking_link,
    detail_href: "/services/education",
    is_external: true,
    short_description_en: CHARTERS[3].short_description_en,
    short_description_ta: CHARTERS[3].short_description_ta,
    who_can_apply_en: CHARTERS[3].who_can_apply_en,
    who_can_apply_ta: CHARTERS[3].who_can_apply_ta,
    eligibility_en: CHARTERS[3].eligibility_en,
    eligibility_ta: CHARTERS[3].eligibility_ta,
    application_procedure_en: CHARTERS[3].application_procedure_en,
    application_procedure_ta: CHARTERS[3].application_procedure_ta,
    related_gos: CHARTERS[3].related_gos,
    related_office: CHARTERS[3].related_office,
    grievance_channel: CHARTERS[3].grievance_channel,
    last_verified_date: CHARTERS[3].last_verified_date,
    official_source: CHARTERS[3].official_source,
  },
];

const DUPLICATE_NAV_IDS = new Set([
  "s-comm",
  "s-inc",
  "s-trans",
  "s-oap",
  "s-uzhavan",
  "s-pudhumai",
]);

function buildUnifiedCatalog(): CatalogServiceItem[] {
  const charterBySlug = new Map<string, CharterRecord>();
  for (const ch of CHARTERS) {
    charterBySlug.set(`/services/${ch.id}`, ch);
  }

  const extras: CatalogServiceItem[] = [];
  for (const domain of INLINE_SERVICE_CATEGORIES) {
    const cleanCatEn = stripCategoryPrefix(domain.label_en);
    const cleanCatTa = stripCategoryPrefix(domain.label_ta);

    for (const srv of domain.services) {
      if (DUPLICATE_NAV_IDS.has(srv.id)) continue;

      const matchedCharter = srv.detail_url ? charterBySlug.get(srv.detail_url) : undefined;
      const feeLower = srv.fee_en.toLowerCase();
      const isFree =
        feeLower.includes("free") ||
        feeLower.includes("/mo") ||
        srv.fee_ta.includes("இலவசம்");

      const safeActionUrl =
        srv.apply_url === "#emergency-help" ? "/grievances" : srv.apply_url;

      const safeDetailHref = srv.detail_url?.startsWith("/services/")
        ? srv.detail_url
        : matchedCharter
        ? `/services/${matchedCharter.id}`
        : undefined;

      extras.push({
        id: `TN-${srv.id.replace(/^s-/, "").toUpperCase()}`,
        name_en: srv.name_en,
        name_ta: srv.name_ta,
        department_en: srv.dept_en,
        department_ta: srv.dept_ta,
        domain_id: domain.id,
        category_en: cleanCatEn,
        category_ta: cleanCatTa,
        sla_days: parseSlaDays(srv.sla_en),
        sla_label_en: srv.sla_en,
        sla_label_ta: srv.sla_ta,
        fee_label_en: srv.fee_en,
        fee_label_ta: srv.fee_ta,
        is_free: isFree,
        channel: safeActionUrl.startsWith("http")
          ? "Online Portal"
          : safeActionUrl.startsWith("tel:")
          ? "Helpline 1100"
          : "Digital Gateway",
        required_docs: matchedCharter
          ? matchedCharter.required_documents
          : [
              "Aadhaar Card / Identity Proof",
              "Smart Family Card or Address Proof",
              "Registered Mobile Number for OTP Verification",
              "Relevant Supporting Application Document",
            ],
        action_url: safeActionUrl,
        track_url: srv.track_url,
        detail_href: safeDetailHref,
        is_external: safeActionUrl.startsWith("http"),
        short_description_en: matchedCharter
          ? matchedCharter.short_description_en
          : `Official Tamil Nadu citizen gateway for ${srv.name_en} delivered under ${srv.dept_en}.`,
        short_description_ta: matchedCharter
          ? matchedCharter.short_description_ta
          : `${srv.dept_ta} மூலம் வழங்கப்படும் ${srv.name_ta} அதிகாரப்பூர்வ பொதுமக்கள் சேவை.`,
        who_can_apply_en: matchedCharter
          ? matchedCharter.who_can_apply_en
          : "Eligible residents, applicants, and service beneficiaries across Tamil Nadu.",
        who_can_apply_ta: matchedCharter
          ? matchedCharter.who_can_apply_ta
          : "தமிழ்நாட்டில் வசிக்கும் தகுதியான குடிமக்கள் மற்றும் விண்ணப்பதாரர்கள்.",
        eligibility_en: matchedCharter
          ? matchedCharter.eligibility_en
          : `Active Aadhaar / e-KYC verification and domain-specific supporting records required by ${srv.dept_en}.`,
        eligibility_ta: matchedCharter
          ? matchedCharter.eligibility_ta
          : `${srv.dept_ta} விதிமுறைகளின்படி செல்லுபடியாகும் அடையாளம் மற்றும் ஆவணங்கள் அவசியம்.`,
        application_procedure_en: matchedCharter
          ? matchedCharter.application_procedure_en
          : `Open the official ${srv.dept_en} portal, authenticate with mobile OTP or e-Sevai credentials, upload supporting documents, and download the acknowledgement receipt.`,
        application_procedure_ta: matchedCharter
          ? matchedCharter.application_procedure_ta
          : `அதிகாரப்பூர்வ ${srv.dept_ta} இணையதளம் அல்லது இ-சேவை மையம் வழியாக விண்ணப்பத்தை சமர்ப்பித்து ஒப்புகைச் சீட்டு பெறவும்.`,
        related_gos: matchedCharter
          ? matchedCharter.related_gos
          : `Tamil Nadu Citizen Charter (${cleanCatEn})`,
        related_office: matchedCharter
          ? matchedCharter.related_office
          : `${srv.dept_en} / Authorized e-Sevai Kendra`,
        grievance_channel: matchedCharter
          ? matchedCharter.grievance_channel
          : "CM Helpline 1100 / mudhalvar.tn.gov.in",
        last_verified_date: "2026-02-15",
        official_source: matchedCharter
          ? matchedCharter.official_source
          : `${srv.dept_en} Official Portal Directory`,
      });
    }
  }

  return [...FLAGSHIP_SERVICES, ...extras];
}

const CATALOG_SERVICES = buildUnifiedCatalog();

const QUICK_FILTER_CHIPS = [
  { id: "free", type: "free" as const, label_en: "Free / Zero Fee", label_ta: "இலவச சேவைகள்" },
  { id: "fast", type: "fast" as const, label_en: "Fast SLA (≤15d)", label_ta: "விரைவு சேவை (≤15 நாட்கள்)" },
  { id: "esevai", query: "e-Sevai", label_en: "e-Sevai Portals", label_ta: "இ-சேவை தளம்" },
  { id: "cert", domain: "cat-cert", label_en: "Certificates", label_ta: "சான்றிதழ்கள்" },
  { id: "land", domain: "cat-land", label_en: "Land & Patta", label_ta: "நிலம் & பட்டா" },
  { id: "edu", domain: "cat-edu", label_en: "Scholarships & DBT", label_ta: "கல்வி உதவித்தொகை" },
] as const;

export default function ServicesPage() {
  const [lang, setLang] = useState<"ta" | "en">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [activeTab, setActiveTab] = useState<ServicesTab>("catalog");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("ALL");
  const [selectedDept, setSelectedDept] = useState("ALL");
  const [sortOrder, setSortOrder] = useState<SortOrder>("recommended");
  const [onlyFree, setOnlyFree] = useState(false);
  const [onlyFastSla, setOnlyFastSla] = useState(false);

  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [currentPage, setCurrentPage] = useState(1);
  const [domainSearch, setDomainSearch] = useState("");
  const [selectedService, setSelectedService] = useState<CatalogServiceItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>({});

  // Sync URL query params on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const domain = params.get("domain");
    const q = params.get("q");
    const tab = params.get("tab");

    if (domain && INLINE_SERVICE_CATEGORIES.some((c) => c.id === domain)) {
      setSelectedDomain(domain);
      setActiveTab(
        domain === "cat-cert" ||
          domain === "cat-land" ||
          domain === "cat-edu" ||
          domain === "cat-welf" ||
          domain === "cat-agri" ||
          domain === "cat-biz"
          ? domain
          : "catalog"
      );
    }
    if (q) setSearchQuery(q);
    if (tab === "domains" || tab === "checklists") setActiveTab(tab);
  }, []);

  // Reset pagination whenever filters or sort change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedDomain, selectedDept, sortOrder, onlyFree, onlyFastSla]);

  const domainCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const srv of CATALOG_SERVICES) {
      counts[srv.domain_id] = (counts[srv.domain_id] || 0) + 1;
    }
    return counts;
  }, []);

  const departmentOptions = useMemo(() => {
    const unique = Array.from(new Set(CATALOG_SERVICES.map((s) => s.department_en))).sort();
    return [
      { value: "ALL", label: lang === "ta" ? "அனைத்து துறைகள்" : "All Departments" },
      ...unique.map((dept) => ({
        value: dept,
        label: dept,
        keywords: dept,
      })),
    ];
  }, [lang]);

  const domainOptions = useMemo(
    () => [
      {
        value: "ALL",
        label: lang === "ta" ? "அனைத்து 14 பிரிவுகள்" : "All 14 Domains",
        badge: String(CATALOG_SERVICES.length),
      },
      ...INLINE_SERVICE_CATEGORIES.map((d) => ({
        value: d.id,
        label: lang === "ta" ? stripCategoryPrefix(d.label_ta) : stripCategoryPrefix(d.label_en),
        badge: String(domainCounts[d.id] || 0),
        keywords: `${d.label_en} ${d.label_ta}`,
      })),
    ],
    [domainCounts, lang]
  );

  const sortOptions = useMemo(
    () => [
      { value: "recommended", label: lang === "ta" ? "வரிசை: பரிந்துரைக்கப்பட்டது" : "Sort: Recommended" },
      { value: "free", label: lang === "ta" ? "இலவச சேவைகள் முதலில்" : "Sort: Free Services First" },
      { value: "fastest", label: lang === "ta" ? "குறைந்த SLA நாட்கள்" : "Sort: Fastest SLA First" },
      { value: "alpha", label: lang === "ta" ? "அகர வரிசை (A–Z)" : "Sort: Name (A–Z)" },
    ],
    [lang]
  );

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CATALOG_SERVICES.filter((srv) => {
      const matchesSearch =
        !q ||
        srv.name_en.toLowerCase().includes(q) ||
        srv.name_ta.toLowerCase().includes(q) ||
        srv.department_en.toLowerCase().includes(q) ||
        srv.department_ta.toLowerCase().includes(q) ||
        srv.category_en.toLowerCase().includes(q) ||
        srv.id.toLowerCase().includes(q) ||
        srv.channel.toLowerCase().includes(q) ||
        srv.required_docs.some((d) => d.toLowerCase().includes(q));

      const matchesDomain = selectedDomain === "ALL" || srv.domain_id === selectedDomain;
      const matchesDept = selectedDept === "ALL" || srv.department_en === selectedDept;
      const matchesFree = !onlyFree || srv.is_free;
      const matchesFast = !onlyFastSla || srv.sla_days <= 15;

      return matchesSearch && matchesDomain && matchesDept && matchesFree && matchesFast;
    });

    if (sortOrder === "free") {
      return [...list].sort((a, b) => Number(b.is_free) - Number(a.is_free) || a.sla_days - b.sla_days);
    }
    if (sortOrder === "fastest") {
      return [...list].sort((a, b) => a.sla_days - b.sla_days || a.name_en.localeCompare(b.name_en));
    }
    if (sortOrder === "alpha") {
      return [...list].sort((a, b) => a.name_en.localeCompare(b.name_en));
    }
    return list;
  }, [searchQuery, selectedDomain, selectedDept, sortOrder, onlyFree, onlyFastSla]);

  const totalPages = Math.max(1, Math.ceil(filteredServices.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedServices = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredServices.slice(start, start + PAGE_SIZE);
  }, [filteredServices, safePage]);

  const rangeStart = filteredServices.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(filteredServices.length, safePage * PAGE_SIZE);

  const freeCount = useMemo(
    () => CATALOG_SERVICES.filter((s) => s.is_free).length,
    []
  );
  const onlineCount = useMemo(
    () => CATALOG_SERVICES.filter((s) => s.channel.toLowerCase().includes("online") || s.is_external).length,
    []
  );

  const filteredDomains = useMemo(() => {
    const q = domainSearch.trim().toLowerCase();
    if (!q) return INLINE_SERVICE_CATEGORIES;
    return INLINE_SERVICE_CATEGORIES.filter(
      (d) =>
        d.label_en.toLowerCase().includes(q) ||
        d.label_ta.toLowerCase().includes(q) ||
        d.services.some(
          (s) =>
            s.name_en.toLowerCase().includes(q) ||
            s.name_ta.toLowerCase().includes(q) ||
            s.dept_en.toLowerCase().includes(q)
        )
    );
  }, [domainSearch]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedDomain !== "ALL" ||
    selectedDept !== "ALL" ||
    onlyFree ||
    onlyFastSla;

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedDomain("ALL");
    setSelectedDept("ALL");
    setOnlyFree(false);
    setOnlyFastSla(false);
    if (activeTab !== "domains" && activeTab !== "checklists") {
      setActiveTab("catalog");
    }
  };

  const handleTabSelect = (tab: ServicesTab) => {
    setActiveTab(tab);
    if (tab === "catalog") {
      setSelectedDomain("ALL");
    } else if (tab.startsWith("cat-")) {
      setSelectedDomain(tab);
    }
  };

  const handleDomainSelect = (domainId: string) => {
    setSelectedDomain(domainId);
    if (
      domainId === "cat-cert" ||
      domainId === "cat-land" ||
      domainId === "cat-edu" ||
      domainId === "cat-welf" ||
      domainId === "cat-agri" ||
      domainId === "cat-biz"
    ) {
      setActiveTab(domainId);
    } else if (domainId === "ALL") {
      setActiveTab("catalog");
    } else {
      setActiveTab("catalog");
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

  const toggleChecklistDoc = (key: string) => {
    setChecklistState((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderPageNumbers = () => {
    const pages: number[] = [];
    const maxButtons = 5;
    let start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, start + maxButtons - 1);
    start = Math.max(1, end - maxButtons + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  const navTabs: Array<{
    id: ServicesTab;
    label_en: string;
    label_ta: string;
    icon: any;
    badge?: number;
  }> = [
    {
      id: "catalog",
      label_en: "All Services",
      label_ta: "அனைத்து சேவைகள்",
      icon: Layers,
      badge: CATALOG_SERVICES.length,
    },
    { id: "cat-cert", label_en: "Certificates", label_ta: "சான்றிதழ்கள்", icon: FileText },
    { id: "cat-land", label_en: "Land & Patta", label_ta: "நிலம் & பட்டா", icon: MapPin },
    { id: "cat-edu", label_en: "Education", label_ta: "கல்வி", icon: GraduationCap },
    { id: "cat-welf", label_en: "Welfare", label_ta: "சமூக நலம்", icon: Award },
  ];

  const utilityTabs: Array<{
    id: ServicesTab;
    label_en: string;
    label_ta: string;
    icon: any;
    badge: number;
  }> = [
    {
      id: "domains",
      label_en: "14 Domains",
      label_ta: "14 பிரிவுகள்",
      icon: LayoutGrid,
      badge: INLINE_SERVICE_CATEGORIES.length,
    },
    {
      id: "checklists",
      label_en: "Checklists",
      label_ta: "ஆவணப் பட்டியல்",
      icon: ClipboardCheck,
      badge: CHARTERS.length,
    },
  ];

  const selectedDomainLabel = useMemo(() => {
    if (selectedDomain === "ALL") return "";
    const found = INLINE_SERVICE_CATEGORIES.find((d) => d.id === selectedDomain);
    if (!found) return selectedDomain;
    return lang === "ta" ? stripCategoryPrefix(found.label_ta) : stripCategoryPrefix(found.label_en);
  }, [selectedDomain, lang]);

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
          aria-label="Citizen Services Overview"
          className="surface-dark relative bg-brand-ink text-white px-4 sm:px-6 py-6 md:py-8 border-b border-slate-800 overflow-hidden"
        >
          <div className="h-[3px] w-full bg-marigold absolute inset-x-0 bottom-0" aria-hidden="true" />
          <div className="absolute inset-0 kolam-dots opacity-25 pointer-events-none" aria-hidden="true" />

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
                  {lang === "ta" ? "பொதுமக்கள் சேவைகள்" : "Citizen Services"}
                </span>
              </div>

              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-xs font-medium text-slate-100">
                <span className="w-2 h-2 rounded-[2px] bg-emerald-400 shrink-0" aria-hidden="true" />
                <span>GIGW 3.0 Verified Service Charter</span>
              </span>
            </div>

            {/* Heading Block */}
            <div data-enter-title="" className="max-w-3xl space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-marigold">
                <span className="w-2 h-2 rounded-[2px] bg-marigold shrink-0" aria-hidden="true" />
                <span>
                  {lang === "ta"
                    ? "தமிழ்நாடு இ-சேவை & குடிமக்கள் சாசனம்"
                    : "Citizen Charter & e-Sevai Gateway"}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {lang === "ta"
                  ? "பொதுமக்கள் சேவை கண்டுபிடிப்பான் 2.0"
                  : "Citizen Service Finder 2.0"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lang === "ta"
                  ? "சட்டப்பூர்வ காலக்கெடு (SLA), அரசு கட்டணம் மற்றும் தேவையான ஆவணங்களுடன் 14 துறைப் பிரிவுகளில் நேரடி விண்ணப்ப இணைப்புகள்."
                  : "Verified statutory SLAs, fee schedules, interactive document checklists, and direct official portals across 14 governance domains."}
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
                  {lang === "ta" ? "பட்டியலிடப்பட்ட சேவைகள்" : "Catalogued Services"}
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-mono text-xl font-bold text-marigold tabular-nums">
                    {CATALOG_SERVICES.length}
                  </span>
                  <span className="text-[11px] text-emerald-300 font-medium">
                    {INLINE_SERVICE_CATEGORIES.length}{" "}
                    {lang === "ta" ? "அதிகாரப்பூர்வ பிரிவுகள்" : "Official Domains"}
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "கட்டணமில்லா சேவைகள்" : "Free / Zero-Fee Services"}
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-mono text-xl font-bold text-white tabular-nums">
                    {freeCount}
                  </span>
                  <span className="text-[11px] text-slate-300">
                    {lang === "ta" ? "நேரடி நலத்திட்டங்கள்" : "Direct Citizen Benefit"}
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "இணையவழி & உடனடி சேவை" : "Online & Direct Portals"}
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-mono text-xl font-bold text-white tabular-nums">
                    {onlineCount}
                  </span>
                  <span className="text-[11px] text-slate-300">e-Sevai & TN Portals</span>
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-300 block">
                  {lang === "ta" ? "சட்டப்பூர்வ வழிகாட்டிகள்" : "Statutory Charters"}
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-mono text-xl font-bold text-marigold tabular-nums">
                    {CHARTERS.length}
                  </span>
                  <span className="text-[11px] text-slate-300">
                    {lang === "ta" ? "முழு ஆவண சரிபார்ப்பு" : "18-Attribute Guides"}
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
          aria-label="Service Directory Views"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Service Domains and Views"
              className="flex items-center gap-1.5 overflow-x-auto scroll-thin py-0.5"
            >
              {navTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive =
                  tab.id === "catalog"
                    ? activeTab === "catalog" && selectedDomain === "ALL"
                    : activeTab === tab.id ||
                      (activeTab === "catalog" && selectedDomain === tab.id);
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

              <span className="h-5 w-px bg-slate-200 mx-1 shrink-0" aria-hidden="true" />

              {utilityTabs.map((tab) => {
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

            {activeTab !== "domains" && activeTab !== "checklists" && (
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
            SECTION 3: WORKSPACE CONTENT
            ===================================================================== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {activeTab === "domains" ? (
            /* -----------------------------------------------------------------
               TAB: 14 SERVICE DOMAINS DIRECTORY
               ----------------------------------------------------------------- */
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-ink">
                    {lang === "ta"
                      ? "14 அதிகாரப்பூர்வ குடிமக்கள் சேவைப் பிரிவுகள்"
                      : "14 Official Citizen Service Domains"}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "ta"
                      ? "எந்தவொரு பிரிவையும் தேர்ந்தெடுத்து அதன் நேரடி சேவைகள் மற்றும் ஆவணங்களைப் பார்க்கவும்."
                      : "Browse department gateways organized by citizen life-events and statutory mandates."}
                  </p>
                </div>

                <div className="relative w-full sm:w-72 shrink-0">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={domainSearch}
                    onChange={(e) => setDomainSearch(e.target.value)}
                    placeholder={
                      lang === "ta" ? "பிரிவு அல்லது சேவை தேடுக..." : "Filter domains or services..."
                    }
                    className="w-full pl-9 pr-8 py-2 text-xs bg-paper focus:bg-white rounded-lg border border-slate-300 focus:border-brand text-ink placeholder:text-slate-400 focus:outline-none"
                  />
                  {domainSearch && (
                    <button
                      type="button"
                      onClick={() => setDomainSearch("")}
                      aria-label="Clear domain filter"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-ink"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDomains.map((domain, idx) => {
                  const Icon = getDomainIcon(domain.iconName);
                  const count = domainCounts[domain.id] || domain.services.length;
                  return (
                    <article
                      key={domain.id}
                      className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 flex flex-col justify-between gap-3 card-lift"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-9 h-9 rounded-lg bg-brand-50 border border-brand/15 text-brand flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <span className="font-mono text-[11px] font-bold text-slate-400 block">
                                {String(idx + 1).padStart(2, "0")} / DOMAIN
                              </span>
                              <h3 className="font-bold text-ink text-sm truncate">
                                {lang === "ta"
                                  ? stripCategoryPrefix(domain.label_ta)
                                  : stripCategoryPrefix(domain.label_en)}
                              </h3>
                            </div>
                          </div>

                          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-brand-50 text-brand border border-brand/20 shrink-0 tabular-nums">
                            {count} {lang === "ta" ? "சேவைகள்" : "services"}
                          </span>
                        </div>

                        <ul className="bg-paper rounded-lg border border-slate-100 p-2.5 space-y-1.5 text-xs">
                          {domain.services.slice(0, 3).map((srv) => (
                            <li
                              key={srv.id}
                              className="flex items-center justify-between gap-2 text-ink"
                            >
                              <span className="truncate">
                                {lang === "ta" ? srv.name_ta : srv.name_en}
                              </span>
                              <span className="font-mono text-[11px] text-slate-500 shrink-0">
                                {lang === "ta" ? srv.sla_ta : srv.sla_en}
                              </span>
                            </li>
                          ))}
                          {domain.services.length > 3 && (
                            <li className="text-[11px] text-brand font-semibold pt-0.5">
                              +{domain.services.length - 3}{" "}
                              {lang === "ta" ? "கூடுதல் சேவைகள்" : "more in catalog"}
                            </li>
                          )}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDomainSelect(domain.id)}
                        className="w-full inline-flex items-center justify-between px-3 py-2 rounded-lg bg-paper hover:bg-brand text-ink hover:text-white border border-slate-200 hover:border-brand text-xs font-bold transition-colors"
                      >
                        <span>
                          {lang === "ta" ? "இந்தப் பிரிவின் சேவைகளைக் காண்க" : "Explore Domain Services"}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          ) : activeTab === "checklists" ? (
            /* -----------------------------------------------------------------
               TAB: STATUTORY DOCUMENT CHECKLISTS (18-ATTRIBUTE CHARTERS)
               ----------------------------------------------------------------- */
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-ink">
                    {lang === "ta"
                      ? "சட்டப்பூர்வ ஆவண சரிபார்ப்பு & குடிமக்கள் சாசனம்"
                      : "Statutory Document Checklists & 18-Attribute Charters"}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "ta"
                      ? "இ-சேவை மையம் செல்லும் முன் தேவையான ஆவணங்களை இங்கேயே சரிபார்க்கவும்."
                      : "Tick off required supporting documents interactively before visiting an e-Sevai Kendra or applying online."}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-brand-50 text-brand border border-brand/20 shrink-0">
                  {CHARTERS.length} {lang === "ta" ? "முதன்மை சாசனங்கள்" : "Master Charters"}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {CHARTERS.map((charter) => {
                  const totalDocs = charter.required_documents.length;
                  const checkedCount = charter.required_documents.filter(
                    (_, i) => checklistState[`${charter.id}-${i}`]
                  ).length;
                  const pct = totalDocs > 0 ? Math.round((checkedCount / totalDocs) * 100) : 0;

                  return (
                    <article
                      key={charter.id}
                      className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between gap-4 card-lift"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-brand-50 text-brand border border-brand/20 inline-block mb-1.5">
                              {lang === "ta" ? charter.dept_ta : charter.dept_en}
                            </span>
                            <h3 className="text-base font-bold text-ink">
                              {lang === "ta" ? charter.title_ta : charter.title_en}
                            </h3>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <Clock className="w-3 h-3" />
                              <span>{charter.sla}</span>
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {lang === "ta"
                            ? charter.short_description_ta
                            : charter.short_description_en}
                        </p>

                        {/* Interactive Checklist */}
                        <div className="bg-paper rounded-xl border border-slate-200 p-3.5 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-ink">
                              {lang === "ta" ? "தேவையான ஆவணங்கள்" : "Required Documents"}
                            </span>
                            <span className="font-mono text-[11px] font-bold text-brand tabular-nums">
                              {checkedCount}/{totalDocs} {lang === "ta" ? "தயார்" : "ready"}
                            </span>
                          </div>

                          <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                pct === 100 ? "bg-emerald-600" : "bg-brand"
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>

                          <div className="space-y-1.5">
                            {charter.required_documents.map((doc, idx) => {
                              const key = `${charter.id}-${idx}`;
                              const isChecked = Boolean(checklistState[key]);
                              return (
                                <label
                                  key={key}
                                  className={`flex items-start gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                                    isChecked
                                      ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                                      : "bg-white border-slate-200 text-ink hover:border-brand/40"
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => toggleChecklistDoc(key)}
                                    className="mt-0.5 rounded border-slate-300 text-brand focus:ring-brand shrink-0"
                                  />
                                  <span
                                    className={`leading-snug ${
                                      isChecked ? "line-through opacity-75" : ""
                                    }`}
                                  >
                                    {doc}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          <div className="bg-paper rounded-lg border border-slate-100 px-3 py-2">
                            <span className="text-[11px] text-slate-500 block">
                              {lang === "ta" ? "அரசு கட்டணம்" : "Statutory Fee"}
                            </span>
                            <span className="font-mono font-bold text-ink">{charter.fee}</span>
                          </div>
                          <div className="bg-paper rounded-lg border border-slate-100 px-3 py-2">
                            <span className="text-[11px] text-slate-500 block">
                              {lang === "ta" ? "அரசாணை / விதி" : "Governing G.O."}
                            </span>
                            <span className="font-mono text-ink truncate block">
                              {charter.related_gos}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <Link
                          href={`/services/${charter.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand text-brand text-xs font-bold transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{lang === "ta" ? "18-அம்ச வழிகாட்டி" : "Full 18-Point Charter"}</span>
                        </Link>
                        <a
                          href={charter.official_application_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-colors"
                        >
                          <span>{lang === "ta" ? "இணையத்தில் விண்ணப்பிக்க" : "Apply Online"}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ) : (
            /* -----------------------------------------------------------------
               TAB: SEARCHABLE SERVICE CATALOG (DEFAULT & DOMAIN-FILTERED)
               ----------------------------------------------------------------- */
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
                          ? "சேவை பெயர், துறை, ஆவணம் அல்லது TN குறியீடு தேடுக..."
                          : "Search by service name, department, required document, channel, or TN ID..."
                      }
                      aria-label={lang === "ta" ? "சேவை தேடல்" : "Search citizen services"}
                      className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm bg-paper focus:bg-white rounded-lg border border-slate-300 focus:border-brand text-ink placeholder:text-slate-400 focus:outline-none transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear service search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-ink hover:bg-slate-100"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full lg:w-auto shrink-0">
                    <SearchableSelect
                      size="sm"
                      value={selectedDomain}
                      onChange={handleDomainSelect}
                      ariaLabel={lang === "ta" ? "பிரிவைத் தேர்ந்தெடுக்கவும்" : "Filter by Service Domain"}
                      searchPlaceholder={lang === "ta" ? "பிரிவு தேடுக..." : "Search domain..."}
                      emptyMessage={lang === "ta" ? "பிரிவு இல்லை" : "No matching domain"}
                      className="w-full sm:w-48"
                      options={domainOptions}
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
                      ariaLabel={lang === "ta" ? "வரிசைப்படுத்து" : "Sort services"}
                      searchPlaceholder={lang === "ta" ? "வரிசை தேடுக..." : "Search sort option..."}
                      emptyMessage={lang === "ta" ? "தேர்வு இல்லை" : "No matching sort option"}
                      className="w-full sm:w-48"
                      options={sortOptions}
                    />
                  </div>
                </div>

                {/* Live Count & Quick / Active Filter Chips */}
                <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-slate-600 tabular-nums">
                    {lang === "ta"
                      ? `${filteredServices.length} சேவைகளில் ${rangeStart}–${rangeEnd}`
                      : `Showing ${rangeStart}–${rangeEnd} of ${filteredServices.length} services`}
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
                              if ("type" in chip && chip.type === "free") setOnlyFree(true);
                              if ("type" in chip && chip.type === "fast") setOnlyFastSla(true);
                              if ("query" in chip) setSearchQuery(chip.query);
                              if ("domain" in chip) handleDomainSelect(chip.domain);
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
                        {selectedDomain !== "ALL" && (
                          <button
                            type="button"
                            onClick={() => handleDomainSelect("ALL")}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-50 text-brand border border-brand/25 text-[11px] font-semibold"
                          >
                            <span>{selectedDomainLabel}</span>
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
                        {onlyFree && (
                          <button
                            type="button"
                            onClick={() => setOnlyFree(false)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-50 text-brand border border-brand/25 text-[11px] font-semibold"
                          >
                            <span>{lang === "ta" ? "இலவச சேவைகள்" : "Free / Zero Fee"}</span>
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        {onlyFastSla && (
                          <button
                            type="button"
                            onClick={() => setOnlyFastSla(false)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-50 text-brand border border-brand/25 text-[11px] font-semibold"
                          >
                            <span>{lang === "ta" ? "விரைவு SLA (≤15d)" : "Fast SLA (≤15d)"}</span>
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
              {filteredServices.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-paper border border-slate-200 mx-auto flex items-center justify-center text-slate-400">
                    <Search className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-ink">
                    {lang === "ta" ? "பொருந்தும் சேவைகள் இல்லை" : "No matching citizen services found"}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    {lang === "ta"
                      ? "தேடல் சொல் அல்லது பிரிவு/துறை வடிப்பான்களை மாற்றி முயற்சிக்கவும்."
                      : "Try adjusting your search keywords or resetting the active domain and department filters."}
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
                  {paginatedServices.map((srv) => {
                    const isActionExternal =
                      srv.action_url.startsWith("http") || srv.action_url.startsWith("tel:");
                    const extraDocs = Math.max(0, srv.required_docs.length - 2);

                    return (
                      <article
                        key={srv.id}
                        className="bg-white rounded-xl border border-slate-200 hover:border-brand p-4 flex flex-col justify-between gap-3 card-lift group"
                      >
                        <div className="space-y-3">
                          {/* Top Row: Badges */}
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-brand-50 text-brand border border-brand/20">
                              {srv.channel}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                              <Clock className="w-3 h-3" />
                              <span>{lang === "ta" ? srv.sla_label_ta : srv.sla_label_en}</span>
                            </span>
                          </div>

                          {/* Title & Department */}
                          <div>
                            <h3 className="font-bold text-ink group-hover:text-brand text-sm leading-snug transition-colors">
                              {lang === "ta" ? srv.name_ta : srv.name_en}
                            </h3>
                            <p className="text-xs font-medium text-slate-500 mt-1 flex items-center gap-1.5 truncate">
                              <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate">
                                {lang === "ta" ? srv.department_ta : srv.department_en}
                              </span>
                            </p>
                          </div>

                          {/* Inset Statutory Plate */}
                          <div className="bg-paper rounded-lg border border-slate-100 p-2.5 space-y-2 text-xs">
                            <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200/70">
                              <span className="text-slate-500 font-medium">
                                {lang === "ta" ? "அரசு கட்டணம்" : "Official Fee"}
                              </span>
                              <span
                                className={`font-mono font-bold tabular-nums ${
                                  srv.is_free ? "text-emerald-700" : "text-ink"
                                }`}
                              >
                                {lang === "ta" ? srv.fee_label_ta : srv.fee_label_en}
                              </span>
                            </div>

                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="font-semibold text-slate-600 text-[11px]">
                                  {lang === "ta" ? "முக்கிய ஆவணங்கள்:" : "Required Documents:"}
                                </span>
                                {extraDocs > 0 && (
                                  <span className="font-mono text-[11px] font-semibold text-brand">
                                    +{extraDocs} {lang === "ta" ? "மேலும்" : "more"}
                                  </span>
                                )}
                              </div>
                              <ul className="space-y-1 text-slate-600 text-xs">
                                {srv.required_docs.slice(0, 2).map((doc, idx) => (
                                  <li key={idx} className="flex items-center gap-1.5 truncate">
                                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                                    <span className="truncate">{doc}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        {/* Card Footer */}
                        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-1 min-w-0">
                            <span className="text-[11px] text-slate-400 font-mono truncate">
                              {srv.id}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyId(srv.id)}
                              aria-label={`Copy ${srv.id}`}
                              className="p-1 rounded hover:bg-paper text-slate-400 hover:text-brand shrink-0 transition-colors"
                            >
                              {copiedId === srv.id ? (
                                <Check className="w-3 h-3 text-emerald-600" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setSelectedService(srv)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-paper hover:bg-brand-50 text-ink hover:text-brand border border-slate-200 hover:border-brand/30 text-xs font-bold transition-colors"
                            >
                              <span>{lang === "ta" ? "வழிகாட்டி" : "Guide"}</span>
                            </button>
                            {isActionExternal ? (
                              <a
                                href={srv.action_url}
                                target={srv.action_url.startsWith("http") ? "_blank" : undefined}
                                rel={
                                  srv.action_url.startsWith("http")
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-colors"
                              >
                                <span>{lang === "ta" ? "விண்ணப்பி" : "Apply"}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <Link
                                href={srv.action_url}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-colors"
                              >
                                <span>{lang === "ta" ? "திறக்க" : "Open"}</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                /* Table View */
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <div className="overflow-x-auto scroll-thin">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-paper border-b border-slate-200 text-slate-500 font-bold">
                          <th className="py-2.5 px-4">{lang === "ta" ? "சேவை & குறியீடு" : "Service & ID"}</th>
                          <th className="py-2.5 px-3">{lang === "ta" ? "பிரிவு & துறை" : "Domain & Department"}</th>
                          <th className="py-2.5 px-3">{lang === "ta" ? "காலக்கெடு (SLA)" : "Statutory SLA"}</th>
                          <th className="py-2.5 px-3">{lang === "ta" ? "கட்டணம்" : "Official Fee"}</th>
                          <th className="py-2.5 px-4 text-right">{lang === "ta" ? "செயல்" : "Actions"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {paginatedServices.map((srv) => {
                          const isActionExternal =
                            srv.action_url.startsWith("http") || srv.action_url.startsWith("tel:");
                          return (
                            <tr
                              key={srv.id}
                              className="hover:bg-paper transition-colors"
                            >
                              <td className="py-3 px-4 min-w-[220px]">
                                <div className="font-bold text-ink">
                                  {lang === "ta" ? srv.name_ta : srv.name_en}
                                </div>
                                <div className="font-mono text-[11px] text-slate-400 mt-0.5">
                                  {srv.id} · {srv.channel}
                                </div>
                              </td>
                              <td className="py-3 px-3 min-w-[200px]">
                                <span className="font-semibold text-brand block">
                                  {lang === "ta" ? srv.category_ta : srv.category_en}
                                </span>
                                <span className="text-slate-500 truncate block max-w-[240px]">
                                  {lang === "ta" ? srv.department_ta : srv.department_en}
                                </span>
                              </td>
                              <td className="py-3 px-3 whitespace-nowrap">
                                <span className="inline-flex items-center gap-1 font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                                  <Clock className="w-3 h-3" />
                                  <span>{lang === "ta" ? srv.sla_label_ta : srv.sla_label_en}</span>
                                </span>
                              </td>
                              <td className="py-3 px-3 whitespace-nowrap">
                                <span
                                  className={`font-mono font-bold ${
                                    srv.is_free ? "text-emerald-700" : "text-ink"
                                  }`}
                                >
                                  {lang === "ta" ? srv.fee_label_ta : srv.fee_label_en}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right whitespace-nowrap">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedService(srv)}
                                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-brand-50 text-ink hover:text-brand border border-slate-200 font-bold transition-colors"
                                  >
                                    {lang === "ta" ? "வழிகாட்டி" : "Guide"}
                                  </button>
                                  {isActionExternal ? (
                                    <a
                                      href={srv.action_url}
                                      target={srv.action_url.startsWith("http") ? "_blank" : undefined}
                                      rel={
                                        srv.action_url.startsWith("http")
                                          ? "noopener noreferrer"
                                          : undefined
                                      }
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold transition-colors"
                                    >
                                      <span>{lang === "ta" ? "விண்ணப்பி" : "Apply"}</span>
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  ) : (
                                    <Link
                                      href={srv.action_url}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold transition-colors"
                                    >
                                      <span>{lang === "ta" ? "திறக்க" : "Open"}</span>
                                      <ArrowUpRight className="w-3 h-3" />
                                    </Link>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Pagination Bar */}
              {totalPages > 1 && (
                <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-mono text-slate-500 tabular-nums">
                    {lang === "ta"
                      ? `பக்கம் ${safePage} / ${totalPages}`
                      : `Page ${safePage} of ${totalPages}`}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand disabled:opacity-45 disabled:pointer-events-none font-semibold text-ink transition-colors"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>{lang === "ta" ? "முந்தைய" : "Previous"}</span>
                    </button>

                    {renderPageNumbers().map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setCurrentPage(num)}
                        aria-current={num === safePage ? "page" : undefined}
                        className={`w-8 h-8 rounded-lg font-mono font-bold transition-colors border ${
                          num === safePage
                            ? "bg-brand-ink text-white border-brand-ink"
                            : "bg-white text-slate-600 border-slate-200 hover:border-brand hover:text-brand"
                        }`}
                      >
                        {num}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand disabled:opacity-45 disabled:pointer-events-none font-semibold text-ink transition-colors"
                    >
                      <span>{lang === "ta" ? "அடுத்த" : "Next"}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Portaled Slide-Over Service Dossier Drawer */}
      <ServiceDossierDrawer
        service={selectedService}
        lang={lang}
        onClose={() => setSelectedService(null)}
        onFilterByDomain={(domainId) => {
          handleDomainSelect(domainId);
          setSelectedService(null);
        }}
      />
    </AppShell>
  );
}
