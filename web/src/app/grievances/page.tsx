"use client";

import React, { useMemo, useState } from "react";
import {
  ShieldAlert,
  Search,
  Clock,
  AlertTriangle,
  User,
  Building,
  PhoneCall,
  CheckCircle,
  AlertCircle,
  CheckCircle2,
  FileCheck,
  Layers,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import KolamPageHero from "@/components/ui/KolamPageHero";
import SearchableSelect from "@/components/ui/SearchableSelect";

type GrievanceStage =
  | "SUBMITTED"
  | "ACKNOWLEDGED"
  | "ASSIGNED"
  | "IN PROGRESS"
  | "AWAITING INFORMATION"
  | "RESOLVED"
  | "CLOSED"
  | "REOPENED";

type GrievanceTab = "track" | "charter" | "worklist";

interface TimelineEvent {
  stage: GrievanceStage;
  label_en: string;
  label_ta: string;
  timestamp: string;
  officer: string;
  department: string;
  remarks_en: string;
  remarks_ta: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

interface GrievanceRecord {
  grievance_id: string;
  citizen_name: string;
  district: string;
  department: string;
  category: string;
  subject_en: string;
  subject_ta: string;
  submission_date: string;
  sla_target_days: number;
  sla_due_date: string;
  current_stage: GrievanceStage;
  sla_status: "OVERDUE (2 Days)" | "COMPLIANT (Within SLA)";
  handling_officer: string;
  handling_office: string;
  priority: "HIGH" | "MEDIUM" | "STANDARD";
  timeline: TimelineEvent[];
}

const SAMPLE_GRIEVANCES: Record<string, GrievanceRecord> = {
  "GRV-TN-2026-08912": {
    grievance_id: "GRV-TN-2026-08912",
    citizen_name: "K. R. Murugan",
    district: "Salem",
    department: "Revenue and Disaster Management",
    category: "Patta / Chitta Name Rectification",
    subject_en: "Delay in Sub-Division Patta Transfer beyond 30 days statutory SLA",
    subject_ta: "30 நாட்களுக்கு மேல் உட்பிரிவு பட்டா மாறுதல் தாமதம்",
    submission_date: "2026-11-02",
    sla_target_days: 15,
    sla_due_date: "2026-11-17",
    current_stage: "IN PROGRESS",
    sla_status: "OVERDUE (2 Days)",
    handling_officer: "Thiru M. Anbarasan, Tahsildar",
    handling_office: "Taluk Office, Salem West",
    priority: "HIGH",
    timeline: [
      {
        stage: "SUBMITTED",
        label_en: "Grievance Registered",
        label_ta: "மனு பதிவு செய்யப்பட்டது",
        timestamp: "2026-11-02 09:30 AM",
        officer: "1100 Helpline Operator (TNCM Cell)",
        department: "CM Special Cell",
        remarks_en: "Registered via CM Helpline 1100 portal with Aadhaar e-KYC.",
        remarks_ta: "1100 போர்ட்டல் மூலம் பதிவு செய்யப்பட்டது.",
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: "ACKNOWLEDGED",
        label_en: "Official Acknowledgment Issued",
        label_ta: "அதிகாரப்பூர்வ ஒப்புதல் அளிக்கப்பட்டது",
        timestamp: "2026-11-02 11:15 AM",
        officer: "Salem Collectorate Nodal Desk",
        department: "Revenue Department",
        remarks_en: "SMS and WhatsApp notification dispatched to registered mobile.",
        remarks_ta: "பதிவுசெய்த கைபேசிக்கு குறுஞ்செய்தி அனுப்பப்பட்டது.",
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: "ASSIGNED",
        label_en: "Assigned to Competent Officer",
        label_ta: "துறை அதிகாரியிடம் ஒப்படைக்கப்பட்டது",
        timestamp: "2026-11-04 02:45 PM",
        officer: "Revenue Divisional Officer (RDO), Salem",
        department: "Revenue Administration",
        remarks_en: "Forwarded to Tahsildar, Salem West for ground verification.",
        remarks_ta: "நேரடி கள ஆய்விற்காக வட்டாட்சியருக்கு அனுப்பப்பட்டது.",
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: "IN PROGRESS",
        label_en: "Field Inquiry & Verification",
        label_ta: "கள ஆய்வு & ஆவண சரிபார்ப்பு",
        timestamp: "2026-11-10 10:00 AM",
        officer: "Thiru M. Anbarasan, Tahsildar",
        department: "Taluk Office, Salem West",
        remarks_en: "Village Administrative Officer (VAO) report completed. Survey pending.",
        remarks_ta: "கிராம நிர்வாக அலுவலர் அறிக்கை பெறப்பட்டது. நில அளவை நிலுவையில் உள்ளது.",
        isCompleted: false,
        isCurrent: true,
      },
      {
        stage: "RESOLVED",
        label_en: "Redressal & Disposal Order",
        label_ta: "மனு மீதான இறுதி ஆணை",
        timestamp: "Pending",
        officer: "Tahsildar / RDO",
        department: "Revenue Department",
        remarks_en: "Action taken report (ATR) to be uploaded with sign-off.",
        remarks_ta: "நடவடிக்கை அறிக்கை சமர்ப்பிக்கப்பட வேண்டும்.",
        isCompleted: false,
        isCurrent: false,
      },
      {
        stage: "CLOSED",
        label_en: "Citizen Feedback & Case Closed",
        label_ta: "மனுதாரர் திருப்தி & முடிவு",
        timestamp: "Pending",
        officer: "Automated IVRS Desk (1100)",
        department: "Quality Assurance",
        remarks_en: "Case closed upon citizen confirmation via OTP or IVRS.",
        remarks_ta: "மனுதாரரின் ஒப்புதலுக்குப் பின் முடிக்கப்படும்.",
        isCompleted: false,
        isCurrent: false,
      },
    ],
  },
  "GRV-TN-2026-07419": {
    grievance_id: "GRV-TN-2026-07419",
    citizen_name: "S. Vasanthi",
    district: "Madurai",
    department: "Social Welfare and Women Empowerment",
    category: "Pudhumai Penn Financial Assistance",
    subject_en: "Monthly incentive ₹1000 bank account credit failure",
    subject_ta: "புதுமைப் பெண் திட்ட வங்கி வரவு சிக்கல்",
    submission_date: "2026-10-25",
    sla_target_days: 10,
    sla_due_date: "2026-11-04",
    current_stage: "RESOLVED",
    sla_status: "COMPLIANT (Within SLA)",
    handling_officer: "District Social Welfare Officer",
    handling_office: "Collectorate Complex, Madurai",
    priority: "STANDARD",
    timeline: [
      {
        stage: "SUBMITTED",
        label_en: "Grievance Registered",
        label_ta: "மனு பதிவு செய்யப்பட்டது",
        timestamp: "2026-10-25 10:00 AM",
        officer: "Self-Service Portal",
        department: "Social Welfare",
        remarks_en: "Submitted online with college bonafide certificate.",
        remarks_ta: "இணையதளம் மூலம் சமர்ப்பிக்கப்பட்டது.",
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: "ASSIGNED",
        label_en: "Assigned to DSWO",
        label_ta: "மாவட்ட அலுவலரிடம் ஒப்படைப்பு",
        timestamp: "2026-10-26 11:30 AM",
        officer: "Nodal Officer",
        department: "Social Welfare",
        remarks_en: "Transferred to PFMS integration team.",
        remarks_ta: "வங்கி சரிபார்ப்பு குழுவிற்கு அனுப்பப்பட்டது.",
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: "RESOLVED",
        label_en: "Resolved & Account Credited",
        label_ta: "தீர்வு காணப்பட்டு வரவு வைக்கப்பட்டது",
        timestamp: "2026-11-02 04:15 PM",
        officer: "DSWO, Madurai",
        department: "Social Welfare",
        remarks_en: "IFSC error corrected in treasury portal. Arrears credited to Canara Bank account.",
        remarks_ta: "வங்கி குறியீட்டு பிழை சரிசெய்யப்பட்டு நிலுவைத் தொகை வரவு வைக்கப்பட்டது.",
        isCompleted: true,
        isCurrent: true,
      },
      {
        stage: "CLOSED",
        label_en: "Closed with Positive Feedback",
        label_ta: "மனுதாரர் ஏற்புடன் நிறைவுற்றது",
        timestamp: "2026-11-03 09:00 AM",
        officer: "1100 IVRS Verification",
        department: "CM Special Cell",
        remarks_en: "Citizen rated service 5/5 on IVRS follow-up call.",
        remarks_ta: "மனுதாரர் திருப்தி தெரிவித்துள்ளார்.",
        isCompleted: true,
        isCurrent: false,
      },
    ],
  },
};

const EIGHT_STAGES: Array<{
  stage: GrievanceStage;
  sla_en: string;
  desc_en: string;
  desc_ta: string;
}> = [
  {
    stage: "SUBMITTED",
    sla_en: "Day 0",
    desc_en: "Petition logged via 1100 toll-free helpline, web portal, or Collectorate camp.",
    desc_ta: "1100 உதவி எண், இணையதளம் அல்லது மாவட்ட முகாம் மூலம் பதிவு.",
  },
  {
    stage: "ACKNOWLEDGED",
    sla_en: "Within 24h",
    desc_en: "Unique tracking token issued with SMS & WhatsApp receipt.",
    desc_ta: "மனு எண் மற்றும் SMS ஒப்புதல் ரசீது உடனடியாக அனுப்பப்படும்.",
  },
  {
    stage: "ASSIGNED",
    sla_en: "1–3 Days",
    desc_en: "Routed automatically to competent Taluk, Municipal, or Dept officer.",
    desc_ta: "சம்பந்தப்பட்ட வட்ட அல்லது துறை அதிகாரிக்கு ஒப்படைக்கப்படும்.",
  },
  {
    stage: "IN PROGRESS",
    sla_en: "3–10 Days",
    desc_en: "Field inspection, VAO verification, and departmental scrutiny.",
    desc_ta: "நேரடி கள ஆய்வு மற்றும் ஆவண சரிபார்ப்பு நடைபெறும்.",
  },
  {
    stage: "AWAITING INFORMATION",
    sla_en: "On Hold",
    desc_en: "Applicant notified when clarifications or missing records are needed.",
    desc_ta: "கூடுதல் ஆவணம் தேவைப்படும் போது மனுதாரருக்கு தகவல்.",
  },
  {
    stage: "RESOLVED",
    sla_en: "≤ 15 Days",
    desc_en: "Speaking order & Action Taken Report (ATR) uploaded with e-Sign.",
    desc_ta: "நடவடிக்கை அறிக்கை (ATR) மற்றும் இறுதி ஆணை பதிவேற்றம்.",
  },
  {
    stage: "CLOSED",
    sla_en: "+2 Days",
    desc_en: "Automated 1100 IVRS satisfaction check & digital archive closeout.",
    desc_ta: "1100 IVRS மூலம் மனுதாரரின் திருப்தி சரிபார்க்கப்பட்டு முடிவு.",
  },
  {
    stage: "REOPENED",
    sla_en: "Priority 7d",
    desc_en: "Escalated to District Collector / Appellate cell if feedback is negative.",
    desc_ta: "தீர்வில் திருப்தி இல்லையெனில் மேல்முறையீட்டு அதிகாரிக்கு மாற்றம்.",
  },
];

export default function GrievanceTrackingPage() {
  const [lang, setLang] = useState<"en" | "ta">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [activeTab, setActiveTab] = useState<GrievanceTab>("track");
  const [searchInput, setSearchInput] = useState("GRV-TN-2026-08912");
  const [searchedId, setSearchedId] = useState("GRV-TN-2026-08912");
  const [selectedRecord, setSelectedRecord] = useState<GrievanceRecord | null>(
    SAMPLE_GRIEVANCES["GRV-TN-2026-08912"]
  );
  const [filterStage, setFilterStage] = useState("ALL");
  const [escalatedId, setEscalatedId] = useState<string | null>(null);

  const handleWorkspaceChange = (ws: "public" | "official") => {
    setWorkspace(ws);
    if (ws === "official") setActiveTab("worklist");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim().toUpperCase();
    setSearchedId(query);
    setSelectedRecord(SAMPLE_GRIEVANCES[query] || null);
    setEscalatedId(null);
  };

  const getStageColor = (stage: GrievanceStage) => {
    switch (stage) {
      case "SUBMITTED":
        return "bg-paper text-slate-700 border-slate-300";
      case "ACKNOWLEDGED":
        return "bg-brand-50 text-brand border-brand/20";
      case "ASSIGNED":
        return "bg-brand-50 text-brand border-brand/25";
      case "IN PROGRESS":
        return "bg-amber-50 text-amber-800 border-amber-300";
      case "AWAITING INFORMATION":
        return "bg-amber-50 text-amber-900 border-amber-300";
      case "RESOLVED":
        return "bg-emerald-50 text-emerald-800 border-emerald-300";
      case "CLOSED":
        return "bg-slate-200 text-slate-800 border-slate-300";
      case "REOPENED":
        return "bg-red-50 text-red-800 border-red-300";
      default:
        return "bg-paper text-slate-700 border-slate-300";
    }
  };

  const worklistRecords = useMemo(() => {
    const all = Object.values(SAMPLE_GRIEVANCES);
    if (filterStage === "ALL") return all;
    return all.filter((r) => r.current_stage === filterStage);
  }, [filterStage]);

  const navTabs: Array<{
    id: GrievanceTab;
    label_en: string;
    label_ta: string;
    icon: any;
    badge?: number;
  }> = [
    { id: "track", label_en: "Track Petition", label_ta: "மனு கண்காணிப்பு", icon: Search },
    {
      id: "charter",
      label_en: "8-Stage SLA Charter",
      label_ta: "8-நிலை SLA விதிமுறைகள்",
      icon: Layers,
      badge: EIGHT_STAGES.length,
    },
    {
      id: "worklist",
      label_en: "Official Worklist",
      label_ta: "அதிகாரப்பூர்வ வரிசை",
      icon: FileCheck,
      badge: Object.keys(SAMPLE_GRIEVANCES).length,
    },
  ];

  return (
    <AppShell
      activeWorkspace={workspace}
      onWorkspaceChange={handleWorkspaceChange}
      lang={lang}
      onLanguageChange={setLang}
    >
      <div className="w-full">
        <KolamPageHero
          ariaLabel="CM Helpline 1100 and Grievance Redressal"
          breadcrumbs={[
            { label: lang === "ta" ? "முகப்பு" : "Home", href: "/" },
            { label: lang === "ta" ? "குறைதீர்ப்பு (1100)" : "Grievance Redressal (1100)" },
          ]}
          badgeText="Mudhalvar Mugavari Verified"
          headerAction={
            <a
              href="tel:1100"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{lang === "ta" ? "1100 அழைக்க" : "Dial 1100 Helpline"}</span>
            </a>
          }
          eyebrow={
            lang === "ta"
              ? "முதலமைச்சரின் முகவரி & 1100 உதவி மையம்"
              : "CM Special Cell · Transparent Citizen Redressal"
          }
          title={
            lang === "ta"
              ? "CM Helpline 1100 & குறைதீர்ப்பு கண்காணிப்பு"
              : "CM Helpline 1100 & Grievance Lifecycle"
          }
          subtitle={
            lang === "ta"
              ? "சட்டப்பூர்வ 15-நாள் காலக்கெடு மற்றும் 8-நிலை வெளிப்படையான நடவடிக்கை கண்காணிப்பு."
              : "Track grievance petitions across 8 statutory redressal stages with real-time handling officer ownership and SLA escalation."
          }
          stats={[
            {
              label: lang === "ta" ? "அவசர உதவி எண்" : "Toll-Free Helpline",
              value: "1100",
              subtext: lang === "ta" ? "24x7 குடிமக்கள் சேவை" : "24x7 Statewide Cell",
              accent: "marigold",
              subtextAccent: "emerald",
            },
            {
              label: lang === "ta" ? "நடவடிக்கை நிலைகள்" : "Lifecycle Stages",
              value: EIGHT_STAGES.length,
              subtext: lang === "ta" ? "IVRS உறுதிப்படுத்தல் வரை" : "Petition to IVRS Closeout",
              accent: "white",
            },
            {
              label: lang === "ta" ? "நிலையான SLA காலக்கெடு" : "Statutory SLA Target",
              value: "15 Days",
              subtext: lang === "ta" ? "மாவட்ட ஆட்சியர் கண்காணிப்பு" : "Collectorate Monitored",
              accent: "white",
            },
            {
              label: lang === "ta" ? "மாதிரி ஆவணங்கள்" : "Tracked Demo Cases",
              value: Object.keys(SAMPLE_GRIEVANCES).length,
              subtext: lang === "ta" ? "உடனடி ஆய்வு தயார்" : "Live ATR Timeline",
              accent: "marigold",
            },
          ]}
        />

        {/* Sticky Command Bar */}
        <nav
          aria-label="Grievance Portal Views"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Grievance Tabs"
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
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {activeTab === "charter" ? (
            /* 8-Stage SLA Charter Tab */
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <h2 className="text-base font-bold text-ink">
                  {lang === "ta"
                    ? "8-நிலை சட்டப்பூர்வ குறைதீர்ப்பு காலக்கெடு"
                    : "Mudhalvar Mugavari 8-Stage Redressal Charter"}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {lang === "ta"
                    ? "ஒவ்வொரு மனுவும் பதிவு முதல் இறுதி IVRS சரிபார்ப்பு வரை பின்பற்றும் நிலைகள்."
                    : "Statutory escalation milestones enforced across Collectorates and Secretariat departments."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {EIGHT_STAGES.map((item, idx) => (
                  <article
                    key={item.stage}
                    className="bg-white rounded-xl border border-slate-200 p-4 space-y-2.5 card-lift"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-brand-50 text-brand border border-brand/20">
                        {String(idx + 1).padStart(2, "0")} · {item.sla_en}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded border ${getStageColor(
                          item.stage
                        )}`}
                      >
                        {item.stage}
                      </span>
                    </div>
                    <p className="text-xs text-ink leading-relaxed font-medium">
                      {lang === "ta" ? item.desc_ta : item.desc_en}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Lookup Form Bar */}
              {activeTab === "track" && (
                <>
                  <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
                    <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-2.5">
                      <div className="relative flex-1 w-full">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={searchInput}
                          onChange={(e) => setSearchInput(e.target.value)}
                          placeholder={
                            lang === "ta"
                              ? "மனு குறிப்பு எண் (எ.கா: GRV-TN-2026-08912)..."
                              : "Enter Grievance Reference (e.g., GRV-TN-2026-08912)..."
                          }
                          className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-paper focus:bg-white border border-slate-300 rounded-lg focus:border-brand text-ink uppercase font-mono focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-5 py-2 bg-brand hover:bg-brand-hover text-white text-xs sm:text-sm font-bold rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 shrink-0"
                      >
                        <Search className="w-4 h-4" />
                        <span>{lang === "ta" ? "மனு நிலையை அறி" : "Track Status"}</span>
                      </button>
                    </form>

                    <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-medium text-slate-400 text-[11px]">
                        {lang === "ta" ? "மாதிரி மனுக்கள்:" : "Sample petitions:"}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchInput("GRV-TN-2026-08912");
                          setSearchedId("GRV-TN-2026-08912");
                          setSelectedRecord(SAMPLE_GRIEVANCES["GRV-TN-2026-08912"]);
                          setEscalatedId(null);
                        }}
                        className="px-2.5 py-1 bg-brand-50 hover:bg-brand text-brand hover:text-white border border-brand/20 rounded-md font-mono text-[11px] font-bold transition-colors"
                      >
                        GRV-TN-2026-08912 (Revenue · In Progress)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchInput("GRV-TN-2026-07419");
                          setSearchedId("GRV-TN-2026-07419");
                          setSelectedRecord(SAMPLE_GRIEVANCES["GRV-TN-2026-07419"]);
                          setEscalatedId(null);
                        }}
                        className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 rounded-md font-mono text-[11px] font-bold transition-colors"
                      >
                        GRV-TN-2026-07419 (Social Welfare · Resolved)
                      </button>
                    </div>
                  </div>

                  {/* Petition Details + Lifecycle Timeline */}
                  {selectedRecord ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      {/* Summary Plate */}
                      <div className="lg:col-span-1 bg-white p-5 rounded-xl border border-slate-200 space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                          <span className="font-mono text-xs font-bold text-slate-500">
                            {selectedRecord.grievance_id}
                          </span>
                          <span
                            className={`text-[11px] px-2.5 py-0.5 rounded-md font-bold border ${getStageColor(
                              selectedRecord.current_stage
                            )}`}
                          >
                            {selectedRecord.current_stage}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-bold text-sm text-ink leading-snug">
                            {lang === "ta" ? selectedRecord.subject_ta : selectedRecord.subject_en}
                          </h3>
                          <span className="inline-block mt-1.5 text-[11px] font-semibold text-brand bg-brand-50 border border-brand/20 px-2 py-0.5 rounded">
                            {selectedRecord.category}
                          </span>
                        </div>

                        <div className="bg-paper rounded-lg border border-slate-100 p-3 space-y-2 text-xs">
                          <div className="flex justify-between gap-2">
                            <span className="text-slate-500">
                              {lang === "ta" ? "மனுதாரர்:" : "Petitioner:"}
                            </span>
                            <span className="font-semibold text-ink">{selectedRecord.citizen_name}</span>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-slate-500">
                              {lang === "ta" ? "மாவட்டம்:" : "District:"}
                            </span>
                            <span className="font-semibold text-ink">{selectedRecord.district}</span>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-slate-500">
                              {lang === "ta" ? "துறை:" : "Department:"}
                            </span>
                            <span className="font-semibold text-ink text-right">
                              {selectedRecord.department}
                            </span>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-slate-500">
                              {lang === "ta" ? "பதிவு தேதி:" : "Registered:"}
                            </span>
                            <span className="font-mono text-ink">{selectedRecord.submission_date}</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center bg-amber-50 p-3 rounded-lg border border-amber-200 text-xs">
                          <span className="font-bold text-amber-900">
                            {lang === "ta" ? "SLA கால வரம்பு:" : "Statutory SLA Due:"}
                          </span>
                          <span className="font-mono font-bold text-amber-900">
                            {selectedRecord.sla_due_date} ({selectedRecord.sla_target_days}d)
                          </span>
                        </div>

                        <div className="pt-2 border-t border-slate-100 text-xs space-y-1">
                          <span className="text-[11px] font-bold text-slate-400 block">
                            {lang === "ta" ? "தற்போதைய பொறுப்பாளர்" : "Current Handling Officer"}
                          </span>
                          <p className="font-bold text-ink">{selectedRecord.handling_officer}</p>
                          <p className="text-slate-500">{selectedRecord.handling_office}</p>
                        </div>

                        <div className="pt-2 border-t border-slate-100 space-y-2">
                          <button
                            type="button"
                            onClick={() => setEscalatedId(selectedRecord.grievance_id)}
                            className="w-full py-2 px-3 bg-paper hover:bg-amber-50 text-ink border border-slate-200 hover:border-amber-300 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                          >
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                            <span>
                              {lang === "ta" ? "தீவிர கவனத்திற்கு கொண்டுசெல்" : "Flag for SLA Escalation"}
                            </span>
                          </button>

                          {escalatedId === selectedRecord.grievance_id && (
                            <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800 flex items-center gap-1.5 font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                              <span>
                                Escalation flag logged with {selectedRecord.district} Collectorate Nodal Cell.
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right Timeline */}
                      <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                          <h2 className="font-bold text-sm text-ink flex items-center gap-2">
                            <Clock className="w-4 h-4 text-brand" />
                            <span>
                              {lang === "ta"
                                ? "நிலை வாரியான காலவரிசை & நடவடிக்கை பதிவு"
                                : "Stage-by-Stage Lifecycle Timeline & ATR Log"}
                            </span>
                          </h2>
                          <span className="font-mono text-xs text-slate-500 tabular-nums">
                            {selectedRecord.timeline.filter((t) => t.isCompleted).length} /{" "}
                            {selectedRecord.timeline.length}{" "}
                            {lang === "ta" ? "நிலைகள்" : "Stages"}
                          </span>
                        </div>

                        <div className="mt-5 relative pl-6 space-y-5 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                          {selectedRecord.timeline.map((step, idx) => (
                            <div key={idx} className="relative">
                              <div
                                className={`absolute -left-6 top-1 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold border-2 ${
                                  step.isCompleted
                                    ? "bg-emerald-600 border-white text-white"
                                    : step.isCurrent
                                    ? "bg-marigold border-white text-brand-ink"
                                    : "bg-paper border-slate-300 text-slate-400"
                                }`}
                              >
                                {step.isCompleted ? <CheckCircle className="w-3 h-3" /> : idx + 1}
                              </div>

                              <div
                                className={`p-3.5 rounded-xl border text-xs ${
                                  step.isCurrent
                                    ? "bg-amber-50 border-amber-300"
                                    : step.isCompleted
                                    ? "bg-paper border-slate-200"
                                    : "bg-white border-dashed border-slate-200 opacity-70"
                                }`}
                              >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-ink">
                                      {lang === "ta" ? step.label_ta : step.label_en}
                                    </span>
                                    <span
                                      className={`text-[11px] px-2 py-0.5 rounded border font-mono font-bold ${getStageColor(
                                        step.stage
                                      )}`}
                                    >
                                      {step.stage}
                                    </span>
                                  </div>
                                  <span className="font-mono text-[11px] text-slate-500">
                                    {step.timestamp}
                                  </span>
                                </div>

                                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600">
                                  <span className="inline-flex items-center gap-1">
                                    <User className="w-3 h-3 text-slate-400" />
                                    <strong className="font-semibold text-ink">{step.officer}</strong>
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <Building className="w-3 h-3 text-slate-400" />
                                    <span>{step.department}</span>
                                  </span>
                                </div>

                                <p className="mt-2 text-ink bg-white p-2.5 rounded-lg border border-slate-200">
                                  {lang === "ta" ? step.remarks_ta : step.remarks_en}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white p-10 rounded-xl border border-slate-200 text-center space-y-3">
                      <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
                      <h3 className="text-base font-bold text-ink">
                        {lang === "ta" ? "மனு கண்டுபிடிக்கப்படவில்லை" : "Grievance Record Not Found"}
                      </h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        {lang === "ta"
                          ? `மனு எண் '${searchedId}' போர்ட்டலில் காணப்படவில்லை. தயவுசெய்து சரியான குறிப்பு எண்ணை உள்ளிடவும்.`
                          : `Reference '${searchedId}' did not match active sample records. Select a sample petition above or dial 1100.`}
                      </p>
                    </div>
                  )}
                </>
              )}

              {/* Official Worklist (shown on worklist tab OR in official workspace) */}
              {(activeTab === "worklist" || workspace === "official") && (
                <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="font-bold text-sm text-ink flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 text-brand" />
                        <span>
                          {lang === "ta"
                            ? "துறைவாரி நிலுவை மனுக்கள் (அதிகாரப்பூர்வ பணிப்பட்டியல்)"
                            : "Department Grievance Worklist (Official Queue)"}
                        </span>
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {lang === "ta"
                          ? "SLA காலக்கெடு அடிப்படையில் மனுக்களை ஆய்வு செய்யவும்."
                          : "Filter pending and resolved petitions by statutory lifecycle stage."}
                      </p>
                    </div>

                    <SearchableSelect
                      size="sm"
                      menuAlign="right"
                      value={filterStage}
                      onChange={setFilterStage}
                      ariaLabel={lang === "ta" ? "நிலையைத் தேர்ந்தெடுக்கவும்" : "Filter by Stage"}
                      searchPlaceholder={lang === "ta" ? "நிலை தேடுக..." : "Search stage..."}
                      emptyMessage={lang === "ta" ? "நிலை இல்லை" : "No matching stage"}
                      className="w-full sm:w-56"
                      options={[
                        { value: "ALL", label: lang === "ta" ? "அனைத்து நிலைகள்" : "All Stages" },
                        { value: "IN PROGRESS", label: "IN PROGRESS" },
                        { value: "RESOLVED", label: "RESOLVED" },
                      ]}
                    />
                  </div>

                  <div className="overflow-x-auto scroll-thin">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-paper border-b border-slate-200 text-slate-500 font-bold">
                          <th className="py-2.5 px-3">Grievance ID</th>
                          <th className="py-2.5 px-3">Petitioner & District</th>
                          <th className="py-2.5 px-3">Subject & Dept</th>
                          <th className="py-2.5 px-3">SLA Status</th>
                          <th className="py-2.5 px-3">Stage</th>
                          <th className="py-2.5 px-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {worklistRecords.map((rec) => (
                          <tr key={rec.grievance_id} className="hover:bg-paper transition-colors">
                            <td className="py-3 px-3 font-mono font-bold text-brand whitespace-nowrap">
                              {rec.grievance_id}
                            </td>
                            <td className="py-3 px-3">
                              <div className="font-bold text-ink">{rec.citizen_name}</div>
                              <div className="text-slate-500">{rec.district}</div>
                            </td>
                            <td className="py-3 px-3 min-w-[240px]">
                              <div className="font-medium text-ink">{rec.subject_en}</div>
                              <div className="text-slate-500">{rec.department}</div>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span
                                className={`px-2 py-0.5 rounded font-bold border ${
                                  rec.sla_status.startsWith("OVERDUE")
                                    ? "bg-red-50 text-red-700 border-red-200"
                                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                                }`}
                              >
                                {rec.sla_status}
                              </span>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span
                                className={`px-2 py-0.5 rounded font-bold border ${getStageColor(
                                  rec.current_stage
                                )}`}
                              >
                                {rec.current_stage}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => {
                                  setSearchInput(rec.grievance_id);
                                  setSearchedId(rec.grievance_id);
                                  setSelectedRecord(rec);
                                  setActiveTab("track");
                                }}
                                className="px-3 py-1 bg-brand hover:bg-brand-hover text-white rounded-lg font-bold transition-colors"
                              >
                                Inspect
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </AppShell>
  );
}
