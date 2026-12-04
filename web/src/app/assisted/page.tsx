"use client";

import React, { useState } from "react";
import {
  UserCheck,
  CheckCircle,
  Printer,
  Shield,
  FileText,
  CreditCard,
  QrCode,
  CheckSquare,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import KolamPageHero from "@/components/ui/KolamPageHero";
import servicesData from "@/data/services.json";

export default function AssistedAccessPage() {
  const [lang, setLang] = useState<"ta" | "en">("en");
  const [workspace, setWorkspace] = useState<"public" | "official">("official");
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const [citizenId, setCitizenId] = useState("3304 8812 9014");
  const [citizenName, setCitizenName] = useState("முத்துக்கருப்பன் பழனிவேல் (P. Muthukaruppan)");
  const [citizenMobile, setCitizenMobile] = useState("98410 12345");
  const [citizenDistrict, setCitizenDistrict] = useState("Madurai (மதுரை)");
  const [selectedService, setSelectedService] = useState(servicesData[0].items[0]);
  const [selectedDept, setSelectedDept] = useState(servicesData[0].dept_en);
  const [sla, setSla] = useState(servicesData[0].sla);
  const [fee, setFee] = useState("₹60");
  const [receiptNumber, setReceiptNumber] = useState("TN-ESEVAI-2026-89421");
  const [submissionDate, setSubmissionDate] = useState("17-11-2026 11:30 AM");

  const handleNextStep = () => {
    if (step === 3) {
      const randomToken = "TN-ESEVAI-2026-" + Math.floor(10000 + Math.random() * 90000);
      setReceiptNumber(randomToken);
      const now = new Date();
      setSubmissionDate(now.toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" }));
    }
    setStep((prev) => Math.min(4, prev + 1) as 1 | 2 | 3 | 4);
  };

  const handleReset = () => {
    setStep(1);
  };

  const stepsMeta = [
    { num: 1 as const, en: "1. Citizen Verification", ta: "1. குடிமக்கள் சரிபார்ப்பு", icon: UserCheck },
    { num: 2 as const, en: "2. Service Selection", ta: "2. சேவை தேர்வு", icon: FileText },
    { num: 3 as const, en: "3. Doc Sighting", ta: "3. ஆவண சரிபார்ப்பு", icon: CheckSquare },
    { num: 4 as const, en: "4. Receipt", ta: "4. ஒப்புதல் ரசீது", icon: QrCode },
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
          ariaLabel="Assisted Access Operator Console"
          breadcrumbs={[
            { label: lang === "ta" ? "முகப்பு" : "Home", href: "/" },
            { label: lang === "ta" ? "இ-சேவை மையம்" : "e-Sevai Assisted Console" },
          ]}
          badgeText="TNeGA Gateway Connected"
          eyebrow={
            lang === "ta"
              ? "தமிழ்நாடு மின் ஆளுமை முகமை (TNeGA) · ஆபரேட்டர் முகப்பு"
              : "e-Sevai Kiosk Operator Workflow"
          }
          title={
            lang === "ta"
              ? "உதவி பெறும் சேவை மையம் (இ-சேவை முகப்பு)"
              : "Assisted Access Operator Console"
          }
          subtitle={
            lang === "ta"
              ? "குடிமக்கள் அடையாள சரிபார்ப்பு, சேவை தேர்வு, அசல் ஆவண சரிபார்ப்பு மற்றும் உடனடி QR ஒப்புகைச் சீட்டு உருவாக்கம்."
              : "Four-step statutory intake console for authorized e-Sevai Kendra operators with Aadhaar attestation and official QR acknowledgement."
          }
          stats={[
            {
              label: lang === "ta" ? "மைய குறியீடு" : "Active Kiosk ID",
              value: "CHE-042",
              subtext: "Guindy Nodal Kendra",
              accent: "marigold",
              subtextAccent: "emerald",
            },
            {
              label: lang === "ta" ? "தற்போதைய படி" : "Workflow Progress",
              value: `Step ${step} / 4`,
              subtext: lang === "ta" ? "சரிபார்ப்பு ஓட்டம்" : "Guided Intake Flow",
              accent: "white",
            },
            {
              label: lang === "ta" ? "தேர்ந்தெடுக்கப்பட்ட சேவை" : "Selected Fee",
              value: fee,
              subtext: `SLA: ${sla}`,
              accent: "white",
            },
            {
              label: lang === "ta" ? "ஒப்புதல் நிலை" : "Session Token",
              value: receiptNumber.slice(-5),
              subtext: "Operator: M. Senthilkumar",
              accent: "marigold",
            },
          ]}
        />

        {/* Sticky 4-Step Progress Bar */}
        <nav
          aria-label="Assisted workflow progress"
          className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5"
        >
          <div className="max-w-7xl mx-auto flex items-center gap-1.5 overflow-x-auto scroll-thin py-0.5">
            {stepsMeta.map((s) => {
              const Icon = s.icon;
              const isActive = step === s.num;
              const isCompleted = step > s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => {
                    if (s.num <= step) setStep(s.num);
                  }}
                  data-active={isActive ? "true" : undefined}
                  className={`tab-flat inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap border ${
                    isActive
                      ? "bg-brand-ink text-white border-brand-ink font-bold"
                      : isCompleted
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200 font-bold"
                      : "bg-white text-slate-500 border-slate-200 font-semibold"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === "ta" ? s.ta : s.en}</span>
                  {isCompleted && (
                    <span className="font-mono text-[11px] bg-emerald-600 text-white px-1.5 py-0.5 rounded leading-none">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Main Form Work Area */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* Step 1 */}
          {step === 1 && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col gap-5">
              <div className="border-b border-slate-100 pb-3 flex justify-between items-center gap-3">
                <div>
                  <h2 className="text-lg font-bold text-ink">
                    {lang === "ta"
                      ? "படி 1: குடிமக்கள் விபரம் மற்றும் ஆதார் சரிபார்ப்பு"
                      : "Step 1: Citizen Profile & Identity Verification"}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "ta"
                      ? "ஆதார் அட்டை, ஸ்மார்ட் குடும்ப அட்டை அல்லது மொபைல் எண் மூலம் விபரங்களை உள்ளிடுக."
                      : "Enter Aadhaar, Smart Ration Card, or Citizen Mobile number to fetch profile."}
                  </p>
                </div>
                <Shield className="w-7 h-7 text-brand shrink-0" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-ink mb-1">
                    {lang === "ta" ? "ஆதார் எண் / குடும்ப அட்டை எண்" : "Aadhaar No / Smart Card ID"}
                  </label>
                  <input
                    type="text"
                    value={citizenId}
                    onChange={(e) => setCitizenId(e.target.value)}
                    className="w-full text-sm font-mono font-semibold px-3 py-2 rounded-lg border border-slate-300 bg-paper focus:bg-white text-ink focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink mb-1">
                    {lang === "ta" ? "குடிமகன் பெயர் (முழு பெயர்)" : "Citizen Full Name"}
                  </label>
                  <input
                    type="text"
                    value={citizenName}
                    onChange={(e) => setCitizenName(e.target.value)}
                    className="w-full text-sm font-semibold px-3 py-2 rounded-lg border border-slate-300 bg-paper focus:bg-white text-ink focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink mb-1">
                    {lang === "ta"
                      ? "தொடர்பு மொபைல் எண் (SMS கண்காணிப்புக்கு)"
                      : "Citizen Mobile (For SMS Alerts)"}
                  </label>
                  <input
                    type="text"
                    value={citizenMobile}
                    onChange={(e) => setCitizenMobile(e.target.value)}
                    className="w-full text-sm font-mono font-semibold px-3 py-2 rounded-lg border border-slate-300 bg-paper focus:bg-white text-ink focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink mb-1">
                    {lang === "ta" ? "வருவாய் மாவட்டம்" : "Revenue District"}
                  </label>
                  <input
                    type="text"
                    value={citizenDistrict}
                    onChange={(e) => setCitizenDistrict(e.target.value)}
                    className="w-full text-sm font-semibold px-3 py-2 rounded-lg border border-slate-300 bg-paper focus:bg-white text-ink focus:border-brand focus:outline-none"
                  />
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-center gap-3 text-xs text-amber-900">
                <UserCheck className="w-5 h-5 text-amber-700 shrink-0" />
                <div>
                  <span className="font-bold">
                    {lang === "ta" ? "ஆபரேட்டர் சான்றளிப்பு: " : "Operator Attestation: "}
                  </span>
                  {lang === "ta"
                    ? "விண்ணப்பதாரரின் அசல் ஆதார் அடையாள ஆவணத்தை நேரில் சரிபார்த்துள்ளேன்."
                    : "I confirm that I have physically verified the applicant's original identity card."}
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-5 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  <span>{lang === "ta" ? "அடுத்த படி: சேவை தேர்வு" : "Next: Service Selection"}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col gap-5">
              <div className="border-b border-slate-100 pb-3 flex justify-between items-center gap-3">
                <div>
                  <h2 className="text-lg font-bold text-ink">
                    {lang === "ta"
                      ? "படி 2: அரசு சேவை மற்றும் சான்றிதழ் தேர்வு"
                      : "Step 2: Choose Statutory Service"}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "ta"
                      ? "விண்ணப்பதாரருக்கு தேவையான சேவையை பட்டியலிலிருந்து தேர்ந்தெடுக்கவும்."
                      : "Select the government statutory certificate or service requested."}
                  </p>
                </div>
                <FileText className="w-7 h-7 text-brand shrink-0" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {servicesData.map((cat) => (
                  <div key={cat.id} className="border border-slate-200 rounded-xl p-3.5 bg-paper">
                    <div className="text-xs font-bold text-ink mb-2 flex items-center justify-between gap-2">
                      <span>{lang === "ta" ? cat.title_ta : cat.title_en}</span>
                      <span className="font-mono text-[11px] bg-brand-50 text-brand border border-brand/20 px-2 py-0.5 rounded shrink-0">
                        SLA: {cat.sla}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {cat.items.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setSelectedService(item);
                            setSelectedDept(cat.dept_en);
                            setSla(cat.sla);
                            setFee(
                              item.includes("Patta") || item.includes("Crop") ? "₹0 (Free)" : "₹60"
                            );
                          }}
                          className={`text-left text-xs font-semibold px-3 py-2 rounded-lg border transition-colors ${
                            selectedService === item
                              ? "bg-brand text-white border-brand font-bold"
                              : "bg-white text-ink border-slate-200 hover:border-brand"
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] text-emerald-800 font-bold block">
                    {lang === "ta" ? "தேர்ந்தெடுக்கப்பட்ட சேவை" : "Selected Service"}
                  </span>
                  <p className="text-sm font-bold text-emerald-800">{selectedService}</p>
                  <p className="text-xs text-emerald-700 font-medium">
                    Department: {selectedDept} · SLA: {sla}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[11px] text-emerald-800 font-bold block">
                    {lang === "ta" ? "அரசு கட்டணம்" : "Statutory Fee"}
                  </span>
                  <p className="font-mono text-base font-bold text-emerald-800">{fee}</p>
                </div>
              </div>

              <div className="flex justify-between pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="bg-paper hover:bg-slate-200 border border-slate-200 text-ink font-bold text-xs px-4 py-2 rounded-lg inline-flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{lang === "ta" ? "பின்செல்" : "Back"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-5 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  <span>
                    {lang === "ta" ? "அடுத்த படி: ஆவண சரிபார்ப்பு" : "Next: Document Sighting"}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col gap-5">
              <div className="border-b border-slate-100 pb-3 flex justify-between items-center gap-3">
                <div>
                  <h2 className="text-lg font-bold text-ink">
                    {lang === "ta"
                      ? "படி 3: அசல் ஆவணங்கள் சரிபார்ப்பு பட்டியல்"
                      : "Step 3: Original Documents Sighting Checklist"}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "ta"
                      ? "விண்ணப்பத்துடன் இணைக்கப்பட வேண்டிய கட்டாய ஆவணங்களை சரிபார்க்கவும்."
                      : "Check off required physical documents presented by citizen at the kiosk."}
                  </p>
                </div>
                <CheckCircle className="w-7 h-7 text-emerald-600 shrink-0" />
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    label_ta: "அசல் ஆதார் அட்டை சமர்ப்பிக்கப்பட்டு பயோமெட்ரிக் சரிபார்க்கப்பட்டது",
                    label_en: "Original Aadhaar Card presented & verified",
                  },
                  {
                    label_ta: "முகவரி சான்று (ஸ்மார்ட் குடும்ப அட்டை / மின் கட்டண ரசீது)",
                    label_en: "Proof of Residence (Smart Card / TANGEDCO EB Bill)",
                  },
                  {
                    label_ta: "வருமான சான்று / சுய அறிவிப்பு படிவம் பூர்த்தி செய்யப்பட்டு கையொப்பமிடப்பட்டது",
                    label_en: "Income self-declaration signed by applicant",
                  },
                  {
                    label_ta: "பாஸ்போர்ட் அளவு புகைப்படம் பெறப்பட்டு ஸ்கேன் செய்யப்பட்டது",
                    label_en: "Applicant passport photograph scanned",
                  },
                ].map((doc, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-paper hover:border-brand cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 mt-0.5 text-brand rounded border-slate-300 focus:ring-brand shrink-0"
                    />
                    <div className="text-xs font-semibold text-ink">
                      <p>{lang === "ta" ? doc.label_ta : doc.label_en}</p>
                      <span className="text-[11px] text-emerald-700 font-bold">
                        ✓ Sighted in Original
                      </span>
                    </div>
                  </label>
                ))}
              </div>

              <div className="bg-brand-50 border border-brand/20 rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-brand" />
                  <span className="text-xs font-bold text-ink">
                    {lang === "ta"
                      ? `கட்டணம் செலுத்தும் முறை: ரொக்கம் / UPI (${fee})`
                      : `Payment Mode: Cash / UPI (${fee} Received)`}
                  </span>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                  Paid Verified
                </span>
              </div>

              <div className="flex justify-between pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="bg-paper hover:bg-slate-200 border border-slate-200 text-ink font-bold text-xs px-4 py-2 rounded-lg inline-flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{lang === "ta" ? "பின்செல்" : "Back"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm px-5 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>
                    {lang === "ta"
                      ? "விண்ணப்பத்தை சமர்ப்பித்து ரசீது உருவாக்குக"
                      : "Submit & Generate Official Receipt"}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <div className="flex flex-col gap-4">
              <div className="bg-white rounded-xl border-2 border-slate-800 p-6 sm:p-8 flex flex-col gap-6 print:border-none">
                <div className="border-b-2 border-slate-800 pb-4 flex flex-wrap justify-between items-start gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl border-2 border-slate-800 flex items-center justify-center font-bold text-xs text-ink shrink-0">
                      TN GOV
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-ink tracking-tight">
                        தமிழ்நாடு மின் ஆளுமை முகமை (TNeGA)
                      </h3>
                      <p className="text-xs font-bold text-slate-600">
                        Tamil Nadu e-Governance Agency · e-Sevai Kiosk Acknowledgement
                      </p>
                      <p className="text-xs text-slate-500 font-mono">
                        Center: Guindy Kiosk (TN-ESEVAI-CHE-042) · Operator: M. Senthilkumar
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="inline-block bg-brand-ink text-white text-xs font-bold px-2.5 py-1 rounded font-mono">
                      OFFICIAL STATUTORY RECEIPT
                    </span>
                    <p className="text-xs font-bold text-ink mt-1 font-mono">{receiptNumber}</p>
                    <p className="text-xs text-slate-500 font-mono">{submissionDate}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-paper p-3.5 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-500 block">
                      Applicant Details / விண்ணப்பதாரர்
                    </span>
                    <p className="font-bold text-ink text-sm">{citizenName}</p>
                    <p className="text-slate-600 font-mono">ID / Aadhaar: {citizenId}</p>
                    <p className="text-slate-600 font-mono">Mobile: {citizenMobile}</p>
                    <p className="text-slate-600">District: {citizenDistrict}</p>
                  </div>

                  <div className="bg-paper p-3.5 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-500 block">
                      Service Particulars / சேவை விவரம்
                    </span>
                    <p className="font-bold text-brand text-sm">{selectedService}</p>
                    <p className="text-slate-600">Department: {selectedDept}</p>
                    <p className="text-slate-600">
                      Statutory SLA Target: <span className="font-bold text-emerald-700">{sla}</span>
                    </p>
                    <p className="text-slate-600 font-mono">
                      Fee Received: {fee} (Receipt #{receiptNumber.slice(-5)})
                    </p>
                  </div>
                </div>

                <div className="bg-paper border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <QrCode className="w-12 h-12 text-ink shrink-0" />
                    <div className="text-xs">
                      <p className="font-bold text-ink">
                        QR Code for Instant SMS & Portal Tracking
                      </p>
                      <p className="text-slate-500">
                        Scan or visit <span className="font-mono text-brand">tngov.tn.gov.in/status</span>
                      </p>
                      <p className="text-emerald-700 font-bold mt-0.5">
                        ✓ Digital Token Signature Validated
                      </p>
                    </div>
                  </div>

                  <div className="text-right border-l border-slate-300 pl-4">
                    <span className="text-[11px] text-slate-400 font-bold block mb-3">
                      Authorized Operator Seal
                    </span>
                    <div className="text-xs font-mono font-bold text-ink border-b border-dashed border-slate-400 pb-1">
                      [TNeGA-DIGITAL-SIGN]
                    </div>
                    <span className="text-[11px] text-slate-500">e-Sevai Officer TN-042</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 italic text-center border-t border-slate-200 pt-3">
                  * Official digital acknowledgment receipt under the Tamil Nadu Right to Services Act.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-white hover:bg-paper border border-slate-200 text-ink font-bold text-xs px-4 py-2 rounded-lg inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>
                    {lang === "ta"
                      ? "புதிய விண்ணப்பம் தொடங்குக"
                      : "Process Another Citizen Application"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="bg-brand hover:bg-brand-hover text-white font-bold text-xs px-5 py-2 rounded-lg inline-flex items-center gap-2 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>
                    {lang === "ta"
                      ? "ரசீதை அச்சிடுக (Print Receipt)"
                      : "Print Acknowledgement Receipt"}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
