"use client";

import React, { useState } from "react";
import {
  Landmark,
  Award,
  Calendar,
  TrendingUp,
  Layers,
  MapPin,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import KolamPageHero from "@/components/ui/KolamPageHero";

type AboutTab = "all" | "overview" | "symbols" | "economy" | "holidays";

export default function AboutTamilNaduPage() {
  const [lang, setLang] = useState<"en" | "ta">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("public");
  const [activeTab, setActiveTab] = useState<AboutTab>("all");

  const stateSymbols = [
    { label_en: "State Animal", label_ta: "மாநில விலங்கு", value_en: "Nilgiri Tahr", value_ta: "வரையாடு" },
    { label_en: "State Bird", label_ta: "மாநிலப் பறவை", value_en: "Emerald Dove", value_ta: "மரகதப்புறா" },
    { label_en: "State Flower", label_ta: "மாநில மலர்", value_en: "Gloriosa Lily (Kanthal)", value_ta: "செங்காந்தள் மலர்" },
    { label_en: "State Tree", label_ta: "மாநில மரம்", value_en: "Palmyra Palm", value_ta: "பனை மரம்" },
    { label_en: "State Fruit", label_ta: "மாநில கனி", value_en: "Jackfruit", value_ta: "பலாப்பழம்" },
    {
      label_en: "State Song",
      label_ta: "தமிழ்த்தாய் வாழ்த்து",
      value_en: "Tamil Thai Valthu (Manonmaniam Sundaram Pillai)",
      value_ta: "நீராருங் கடலுடுத்த (மனோன்மணீயம் சுந்தரனார்)",
    },
    {
      label_en: "State Emblem",
      label_ta: "மாநில சின்னம்",
      value_en: "Srivilliputhur Andal Temple Gopuram",
      value_ta: "ஸ்ரீவில்லிபுத்தூர் ஆண்டாள் கோவில் கோபுரம்",
    },
    {
      label_en: "State Motto",
      label_ta: "மாநில குறிக்கோள்",
      value_en: "Voice of Truth Alone Triumphs (Vaimaye Vellum)",
      value_ta: "வாய்மையே வெல்லும்",
    },
  ];

  const economicFacts = [
    { metric_en: "GSDP (Nominal)", metric_ta: "மாநில மொத்த உற்பத்தி", value: "₹31.55 Lakh Crore ($380B+)" },
    { metric_en: "Economic Rank", metric_ta: "பொருளாதார நிலை", value: "2nd Largest Economy in India" },
    { metric_en: "Industrial Output", metric_ta: "தொழில்துறை உற்பத்தி", value: "#1 in Factory Count & Auto Hub" },
    { metric_en: "Urbanization Rate", metric_ta: "நகரமயமாக்கல் விகிதம்", value: "48.4% (Most Urbanized Major State)" },
    { metric_en: "Human Development Index (HDI)", metric_ta: "மனித வளர்ச்சி குறியீடு", value: "0.708 (High HDI Category)" },
    { metric_en: "Renewable Energy Capacity", metric_ta: "புதுப்பிக்கத்தக்க எரிசக்தி", value: "Over 20 GW (Wind & Solar Leader)" },
  ];

  const publicHolidays2026 = [
    { date: "15 Jan 2026", occasion_en: "Pongal", occasion_ta: "பொங்கல் திருநாள்" },
    { date: "16 Jan 2026", occasion_en: "Thiruvalluvar Day", occasion_ta: "திருவள்ளுவர் தினம்" },
    { date: "17 Jan 2026", occasion_en: "Uzhavar Thirunal", occasion_ta: "உழவர் திருநாள்" },
    { date: "26 Jan 2026", occasion_en: "Republic Day", occasion_ta: "குடியரசு தினம்" },
    { date: "14 Apr 2026", occasion_en: "Tamil New Year & Dr. B.R. Ambedkar Jayanti", occasion_ta: "தமிழ்ப் புத்தாண்டு & அம்பேத்கர் ஜெயந்தி" },
    { date: "01 May 2026", occasion_en: "May Day", occasion_ta: "மே தினம்" },
    { date: "15 Aug 2026", occasion_en: "Independence Day", occasion_ta: "சுதந்திர தினம்" },
    { date: "02 Oct 2026", occasion_en: "Gandhi Jayanti", occasion_ta: "காந்தி ஜெயந்தி" },
  ];

  const navTabs: Array<{
    id: AboutTab;
    label_en: string;
    label_ta: string;
    icon: any;
    badge?: number;
  }> = [
    { id: "all", label_en: "All Sections", label_ta: "அனைத்து விவரம்", icon: Layers },
    { id: "overview", label_en: "Overview", label_ta: "மாநில சுருக்கம்", icon: Landmark },
    {
      id: "symbols",
      label_en: "State Symbols",
      label_ta: "மாநில சின்னங்கள்",
      icon: Award,
      badge: stateSymbols.length,
    },
    {
      id: "economy",
      label_en: "Economy & Growth",
      label_ta: "பொருளாதாரம்",
      icon: TrendingUp,
      badge: economicFacts.length,
    },
    {
      id: "holidays",
      label_en: "Public Holidays 2026",
      label_ta: "பொது விடுமுறை 2026",
      icon: Calendar,
      badge: publicHolidays2026.length,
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
          ariaLabel="About Tamil Nadu Profile"
          breadcrumbs={[
            { label: lang === "ta" ? "முகப்பு" : "Home", href: "/" },
            { label: lang === "ta" ? "தமிழ்நாடு பற்றி" : "About Tamil Nadu" },
          ]}
          badgeText="Constitutional State Profile"
          eyebrow={
            lang === "ta"
              ? "வாய்மையே வெல்லும் · பண்பாடு & தொழில் வளர்ச்சி"
              : "Vaimaye Vellum · Heritage, Governance & Economy"
          }
          title={
            lang === "ta"
              ? "தமிழ்நாடு மாநில அதிகாரப்பூர்வ விவரக்குறிப்பு"
              : "Profile of Tamil Nadu"
          }
          subtitle={
            lang === "ta"
              ? "தொன்மை வரலாறு, திராவிட கலை கலாச்சாரம், வலுவான சமூக நீதி, 38 மாவட்டங்கள் மற்றும் தொழில் துறை வளர்ச்சி."
              : "Cradle of Sangam heritage, progressive social justice, industrial powerhouse, and 12,525 decentralized village panchayats."
          }
          stats={[
            {
              label: lang === "ta" ? "மாநில மொத்த உற்பத்தி" : "GSDP (Nominal)",
              value: "₹31.55L Cr",
              subtext: "2nd Largest in India",
              accent: "marigold",
              subtextAccent: "emerald",
            },
            {
              label: lang === "ta" ? "வருவாய் மாவட்டங்கள்" : "Revenue Districts",
              value: 38,
              subtext: "312 Taluks · 12,525 Panchayats",
              accent: "white",
            },
            {
              label: lang === "ta" ? "மக்கள் தொகை (மதிப்பீடு)" : "Estimated Population",
              value: "7.64 Cr",
              subtext: "130,058 km² Area",
              accent: "white",
            },
            {
              label: lang === "ta" ? "எழுத்தறிவு விகிதம்" : "Literacy & HDI",
              value: "80.09%",
              subtext: "0.708 High HDI Rank",
              accent: "marigold",
            },
          ]}
        />

        {/* Sticky Command Bar */}
        <nav
          aria-label="About Tamil Nadu Sections"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex items-center gap-1.5 overflow-x-auto scroll-thin py-0.5">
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
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* 1. State Profile Overview */}
          {(activeTab === "all" || activeTab === "overview") && (
            <section className="bg-white p-5 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-2 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-brand">
                  <MapPin className="w-4 h-4" />
                  <span>{lang === "ta" ? "மாநிலத்தின் சிறப்புகள்" : "Land of Heritage & Innovation"}</span>
                </div>
                <p className="text-xs sm:text-sm text-ink leading-relaxed">
                  {lang === "ta"
                    ? "தமிழ்நாடு இந்தியாவின் தென்கோடியில் அமைந்துள்ள முன்னணி மாநிலமாகும். சங்க இலக்கியம், சோழர் கால சிற்பக்கலை, மாமல்லபுரம் கடற்கரை சிற்பங்கள் மற்றும் தஞ்சைப் பெருவுடையார் கோவில் உள்ளிட்ட யுனெஸ்கோ உலக பாரம்பரியத் தளங்களை தன்னகத்தே கொண்டுள்ளது. சென்னை மாநகரம் மாநிலத்தின் தலைநகரமாகவும் இந்தியாவின் சுகாதாரத் தலைநகராகவும் விளங்குகிறது."
                    : "Tamil Nadu, located in the southernmost part of the Indian peninsula, is renowned for its ancient literary tradition dating back over two millennia, world-famous temple architecture, UNESCO World Heritage monuments in Mamallapuram and Thanjavur, and an unyielding commitment to social justice and human development. Chennai serves as the state capital and is widely recognized as the healthcare and automotive manufacturing capital of India."}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === "ta"
                    ? "38 வருவாய் மாவட்டங்கள், 312 வட்டங்கள் மற்றும் 12,525 கிராம ஊராட்சிகளுடன் வலுவான உள்ளாட்சி அமைப்புகளை தமிழ்நாடு கொண்டுள்ளது."
                    : "Administratively organized into 38 districts, 312 taluks, and 12,525 village panchayats, the state operates with deep decentralization and citizen-centric e-governance."}
                </p>
              </div>

              <div className="bg-paper p-4 rounded-xl border border-slate-200 space-y-2.5 text-xs">
                <h3 className="font-bold text-ink pb-2 border-b border-slate-200">
                  {lang === "ta" ? "முக்கிய விவரங்கள்" : "Key Quick Facts"}
                </h3>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Capital:</span>
                  <span className="font-bold text-ink">Chennai (சென்னை)</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Population (est.):</span>
                  <span className="font-mono font-bold text-ink">7.64+ Crores</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Total Area:</span>
                  <span className="font-mono font-bold text-ink">130,058 km²</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Official Language:</span>
                  <span className="font-bold text-ink">Tamil (தமிழ்)</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Literacy Rate:</span>
                  <span className="font-mono font-bold text-emerald-700">80.09%</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Coastline:</span>
                  <span className="font-mono font-bold text-ink">1,076 km</span>
                </div>
              </div>
            </section>
          )}

          {/* 2. Official State Symbols */}
          {(activeTab === "all" || activeTab === "symbols") && (
            <section className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-base font-bold text-ink flex items-center gap-2">
                  <Award className="w-4 h-4 text-brand" />
                  <span>
                    {lang === "ta"
                      ? "அரசு அங்கீகரித்த மாநில சின்னங்கள்"
                      : "Official State Symbols of Tamil Nadu"}
                  </span>
                </h2>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-brand-50 text-brand border border-brand/20">
                  {stateSymbols.length} Official
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {stateSymbols.map((item, idx) => (
                  <div key={idx} className="bg-paper p-3.5 rounded-xl border border-slate-200 text-xs card-lift">
                    <span className="text-[11px] font-bold text-slate-500 block">
                      {lang === "ta" ? item.label_ta : item.label_en}
                    </span>
                    <span className="font-bold text-ink mt-1 block leading-snug">
                      {lang === "ta" ? item.value_ta : item.value_en}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 3. Economic Profile */}
          {(activeTab === "all" || activeTab === "economy") && (
            <section className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-base font-bold text-ink flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brand" />
                  <span>
                    {lang === "ta"
                      ? "பொருளாதார பலம் & தொழில் கட்டமைப்பு"
                      : "Economic Powerhouse & Growth Metrics"}
                  </span>
                </h2>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Macro Telemetry
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {economicFacts.map((fact, idx) => (
                  <div key={idx} className="p-3.5 bg-paper rounded-xl border border-slate-200 text-xs card-lift">
                    <span className="text-[11px] font-bold text-slate-500 block">
                      {lang === "ta" ? fact.metric_ta : fact.metric_en}
                    </span>
                    <span className="font-mono font-bold text-sm text-brand mt-1 block">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 4. Public Holidays Calendar */}
          {(activeTab === "all" || activeTab === "holidays") && (
            <section className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-base font-bold text-ink flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand" />
                  <span>
                    {lang === "ta"
                      ? "அரசு பொது விடுமுறை நாட்கள் (2026)"
                      : "Public Holidays Calendar (2026)"}
                  </span>
                </h2>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-brand-50 text-brand border border-brand/20">
                  Gazette 2026
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {publicHolidays2026.map((h, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl bg-paper border border-slate-200 text-xs card-lift"
                  >
                    <div className="w-12 h-11 rounded-lg bg-brand-ink text-white flex flex-col items-center justify-center font-mono font-bold shrink-0">
                      <span className="text-sm text-marigold leading-none">{h.date.split(" ")[0]}</span>
                      <span className="text-[11px] uppercase mt-0.5">{h.date.split(" ")[1]}</span>
                    </div>
                    <div className="min-w-0">
                      <span className="font-bold text-ink block leading-snug">
                        {lang === "ta" ? h.occasion_ta : h.occasion_en}
                      </span>
                      <span className="text-[11px] text-slate-500">Gazetted Holiday</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </AppShell>
  );
}
