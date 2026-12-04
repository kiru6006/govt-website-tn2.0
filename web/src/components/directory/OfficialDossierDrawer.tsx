"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  Phone,
  Mail,
  Building,
  MapPin,
  CheckCircle,
  AlertTriangle,
  Copy,
  Check,
  ExternalLink,
  FileText,
  Calendar,
  Filter,
} from "lucide-react";

export interface OfficialRecord {
  id: string;
  name_en: string;
  name_ta: string;
  designation_en: string;
  designation_ta: string;
  department_en: string;
  department_ta: string;
  district_en: string;
  district_ta: string;
  office_name?: string;
  office?: string;
  office_address?: string;
  address?: string;
  phone: string;
  email: string;
  go_ref: string;
  cadre: string;
  category?: string;
  verified?: boolean;
  verified_on?: string;
  appointment_date?: string;
  source_url?: string;
  notes?: string;
}

interface OfficialDossierDrawerProps {
  official: OfficialRecord | null;
  lang: "en" | "ta";
  onClose: () => void;
  onFilterByDistrict?: (district: string) => void;
}

export function getInitials(name: string): string {
  const cleaned = name
    .replace(/\b(Thiru|Tmt|Selvi|Dr|Hon'ble|Justice|Sri|Smt|Mr|Mrs|Ms)\b\.?/gi, "")
    .replace(/,/g, " ")
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TN";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Right-side flat slide-over dossier drawer for verified government officials.
 */
export default function OfficialDossierDrawer({
  official,
  lang,
  onClose,
  onFilterByDistrict,
}: OfficialDossierDrawerProps) {
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);

  useEffect(() => {
    if (!official) return;
    setCopiedField(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [official, onClose]);

  if (!official) return null;

  const displayName = lang === "ta" ? official.name_ta : official.name_en;
  const displayDesig = lang === "ta" ? official.designation_ta : official.designation_en;
  const displayDept = lang === "ta" ? official.department_ta : official.department_en;
  const displayDistrict = lang === "ta" ? official.district_ta : official.district_en;
  const fullAddress = official.address || official.office_address || official.office || official.office_name;

  const handleCopy = (field: "phone" | "email", value: string) => {
    if (!value || typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(value).catch(() => {});
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 flex justify-end m-fade"
      role="dialog"
      aria-modal="true"
      aria-label={displayName}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full border-l border-slate-200 flex flex-col overflow-hidden m-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navy Header with 3px Marigold Stripe */}
        <div className="surface-dark bg-brand-ink text-white p-5 border-b border-slate-800 relative shrink-0">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-marigold" aria-hidden="true" />
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 text-marigold font-bold text-sm flex items-center justify-center shrink-0">
                {getInitials(official.name_en)}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white/10 border border-white/15 text-slate-200">
                    {official.cadre}
                  </span>
                  {official.verified ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/30 text-emerald-200">
                      <CheckCircle className="w-3 h-3" />
                      <span>{lang === "ta" ? "சரிபார்க்கப்பட்டது" : "Verified"}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/30 text-amber-200">
                      <AlertTriangle className="w-3 h-3" />
                      <span>{lang === "ta" ? "நிலுவையில்" : "Pending"}</span>
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {displayName}
                </h3>
                <p className="text-xs font-medium text-slate-300 mt-0.5 leading-snug">
                  {displayDesig}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={lang === "ta" ? "மூடு" : "Close dossier"}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Dossier Body */}
        <div className="flex-1 overflow-y-auto scroll-thin p-5 space-y-4 text-xs">
          {/* Contact Channels with Copy Actions */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold tracking-wider text-slate-500 block">
              {lang === "ta" ? "அதிகாரப்பூர்வ தொடர்புகள்" : "Official Contact Channels"}
            </span>

            <div className="bg-paper border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 text-brand">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-slate-500 block">
                    {lang === "ta" ? "தொலைபேசி" : "Office Telephone"}
                  </span>
                  <a
                    href={`tel:${official.phone}`}
                    className="font-mono font-bold text-ink hover:text-brand truncate block"
                  >
                    {official.phone || "N/A"}
                  </a>
                </div>
              </div>
              {official.phone && (
                <button
                  type="button"
                  onClick={() => handleCopy("phone", official.phone)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 shrink-0 transition-colors"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">{lang === "ta" ? "நகலெடுக்கப்பட்டது" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>{lang === "ta" ? "நகல்" : "Copy"}</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="bg-paper border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 text-brand">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-slate-500 block">
                    {lang === "ta" ? "மின்னஞ்சல்" : "Official Email"}
                  </span>
                  <a
                    href={`mailto:${official.email}`}
                    className="font-mono font-bold text-ink hover:text-brand truncate block"
                  >
                    {official.email || "N/A"}
                  </a>
                </div>
              </div>
              {official.email && (
                <button
                  type="button"
                  onClick={() => handleCopy("email", official.email)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 shrink-0 transition-colors"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">{lang === "ta" ? "நகலெடுக்கப்பட்டது" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>{lang === "ta" ? "நகல்" : "Copy"}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Jurisdiction & Office */}
          <div className="bg-paper border border-slate-200 rounded-xl p-3.5 space-y-3">
            <div className="flex items-start gap-2.5">
              <Building className="w-4 h-4 text-brand mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-slate-500 block">
                  {lang === "ta" ? "துறை & அலுவலகம்" : "Department & Office"}
                </span>
                <p className="font-bold text-ink mt-0.5">{displayDept}</p>
                {fullAddress && (
                  <p className="text-slate-600 mt-0.5 leading-relaxed">{fullAddress}</p>
                )}
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <MapPin className="w-4 h-4 text-brand shrink-0" />
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-slate-500 block">
                    {lang === "ta" ? "மாவட்ட எல்லை" : "District Jurisdiction"}
                  </span>
                  <p className="font-bold text-ink truncate">{displayDistrict}</p>
                </div>
              </div>
              {onFilterByDistrict && official.district_en && (
                <button
                  type="button"
                  onClick={() => onFilterByDistrict(official.district_en)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-brand text-brand font-semibold text-[11px] shrink-0 transition-colors"
                >
                  <Filter className="w-3 h-3" />
                  <span>
                    {lang === "ta"
                      ? `${official.district_ta} அனைத்தும்`
                      : `View all in ${official.district_en}`}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Statutory G.O. & Metadata */}
          <div className="bg-paper border border-slate-200 rounded-xl p-3.5 space-y-2.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
              <FileText className="w-3.5 h-3.5 text-brand" />
              <span>{lang === "ta" ? "நியமன அரசாணை" : "Statutory Appointment G.O."}</span>
            </div>
            <p className="font-mono text-xs text-ink bg-white px-3 py-2 rounded-lg border border-slate-200 break-words">
              {official.go_ref || "Gazette Master Registry"}
            </p>

            {(official.appointment_date || official.verified_on) && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                {official.appointment_date && (
                  <div className="bg-white rounded-lg border border-slate-200 px-2.5 py-1.5">
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {lang === "ta" ? "நியமன நாள்" : "Appointed"}
                    </span>
                    <span className="font-mono font-semibold text-ink">
                      {official.appointment_date}
                    </span>
                  </div>
                )}
                {official.verified_on && (
                  <div className="bg-white rounded-lg border border-slate-200 px-2.5 py-1.5">
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      {lang === "ta" ? "சரிபார்ப்பு நாள்" : "Verified On"}
                    </span>
                    <span className="font-mono font-semibold text-ink">
                      {official.verified_on}
                    </span>
                  </div>
                )}
              </div>
            )}

            {official.notes && (
              <p className="text-xs text-slate-600 bg-white rounded-lg border border-slate-200 p-2.5 leading-relaxed">
                {official.notes}
              </p>
            )}

            {official.source_url && (
              <a
                href={official.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-1 text-xs pt-1"
              >
                <span>{lang === "ta" ? "அதிகாரப்பூர்வ ஆதாரம்" : "Verify Official Gazette Source"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-paper flex items-center justify-between text-xs shrink-0">
          <span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
            <span className="w-2 h-2 rounded-[2px] bg-emerald-500" aria-hidden="true" />
            <span>GIGW 3.0 Verified Record</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-slate-400 text-ink font-semibold transition-colors"
          >
            {lang === "ta" ? "மூடு" : "Close"}
          </button>
        </div>
      </div>
    </div>
  );
}
