"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  X,
  Clock,
  ExternalLink,
  CheckCircle2,
  FileText,
  Building2,
  Copy,
  Check,
  Filter,
  ArrowUpRight,
  PhoneCall,
  Calendar,
  BookOpen,
} from "lucide-react";

export interface CatalogServiceItem {
  id: string;
  name_en: string;
  name_ta: string;
  department_en: string;
  department_ta: string;
  domain_id: string;
  category_en: string;
  category_ta: string;
  sla_days: number;
  sla_label_en: string;
  sla_label_ta: string;
  fee_label_en: string;
  fee_label_ta: string;
  is_free: boolean;
  channel: string;
  required_docs: string[];
  action_url: string;
  track_url?: string;
  detail_href?: string;
  is_external?: boolean;
  short_description_en: string;
  short_description_ta: string;
  who_can_apply_en: string;
  who_can_apply_ta: string;
  eligibility_en: string;
  eligibility_ta: string;
  application_procedure_en: string;
  application_procedure_ta: string;
  related_gos: string;
  related_office: string;
  grievance_channel: string;
  last_verified_date: string;
  official_source: string;
}

interface ServiceDossierDrawerProps {
  service: CatalogServiceItem | null;
  lang: "en" | "ta";
  onClose: () => void;
  onFilterByDomain?: (domainId: string) => void;
}

/**
 * Portaled slide-over dossier drawer with interactive document checklist and statutory charter specs.
 */
export default function ServiceDossierDrawer({
  service,
  lang,
  onClose,
  onFilterByDomain,
}: ServiceDossierDrawerProps) {
  const [mounted, setMounted] = useState(false);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!service) return;
    setCheckedDocs({});
    setCopiedId(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [service, onClose]);

  if (!mounted || !service) return null;

  const displayName = lang === "ta" ? service.name_ta : service.name_en;
  const displayDept = lang === "ta" ? service.department_ta : service.department_en;
  const displayCategory = lang === "ta" ? service.category_ta : service.category_en;
  const displaySla = lang === "ta" ? service.sla_label_ta : service.sla_label_en;
  const displayFee = lang === "ta" ? service.fee_label_ta : service.fee_label_en;
  const displayDesc = lang === "ta" ? service.short_description_ta : service.short_description_en;
  const displayWho = lang === "ta" ? service.who_can_apply_ta : service.who_can_apply_en;
  const displayEligibility = lang === "ta" ? service.eligibility_ta : service.eligibility_en;
  const displayProcedure =
    lang === "ta" ? service.application_procedure_ta : service.application_procedure_en;

  const docs = service.required_docs;
  const readyCount = docs.filter((_, idx) => checkedDocs[idx]).length;
  const readyPct = docs.length > 0 ? Math.round((readyCount / docs.length) * 100) : 0;

  const isActionExternal =
    service.action_url.startsWith("http") || service.action_url.startsWith("tel:");
  const hasFullCharterPage = Boolean(service.detail_href?.startsWith("/services/"));

  const handleToggleDoc = (idx: number) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopyServiceId = () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(service.id).catch(() => {});
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1500);
  };

  const drawerMarkup = (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 flex justify-end m-fade"
      role="dialog"
      aria-modal="true"
      aria-label={displayName}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full border-l border-slate-200 flex flex-col overflow-hidden m-sheet-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navy Header with 3px Marigold Accent */}
        <div className="surface-dark bg-brand-ink text-white p-5 border-b border-slate-800 relative shrink-0">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-marigold" aria-hidden="true" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-2">
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-white/10 border border-white/15 text-marigold">
                  {service.id}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white/10 border border-white/15 text-slate-200">
                  {service.channel}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/30 text-emerald-200">
                  <Clock className="w-3 h-3" />
                  <span>{displaySla}</span>
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                {displayName}
              </h3>
              <p className="text-xs font-medium text-slate-300 mt-1 leading-snug">
                {displayDept}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={lang === "ta" ? "மூடு" : "Close service guide"}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Dossier Content */}
        <div className="flex-1 overflow-y-auto scroll-thin p-5 space-y-4 text-xs">
          {/* 3-Tile Quick Specs */}
          <div className="bg-paper border border-slate-200 rounded-xl p-3 grid grid-cols-3 gap-2">
            <div className="min-w-0">
              <span className="text-[11px] font-medium text-slate-500 block">
                {lang === "ta" ? "காலக்கெடு" : "Statutory SLA"}
              </span>
              <span className="font-mono font-bold text-ink mt-0.5 block truncate">
                {displaySla}
              </span>
            </div>
            <div className="min-w-0 border-l border-slate-200 pl-2">
              <span className="text-[11px] font-medium text-slate-500 block">
                {lang === "ta" ? "கட்டணம்" : "Official Fee"}
              </span>
              <span
                className={`font-mono font-bold mt-0.5 block truncate ${
                  service.is_free ? "text-emerald-700" : "text-ink"
                }`}
              >
                {displayFee}
              </span>
            </div>
            <div className="min-w-0 border-l border-slate-200 pl-2">
              <span className="text-[11px] font-medium text-slate-500 block">
                {lang === "ta" ? "பிரிவு" : "Domain"}
              </span>
              <span className="font-semibold text-ink mt-0.5 block truncate">
                {displayCategory}
              </span>
            </div>
          </div>

          {/* Overview */}
          <p className="text-slate-600 leading-relaxed">{displayDesc}</p>

          {/* Interactive Document Readiness Checklist */}
          <div className="bg-paper border border-slate-200 rounded-xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-brand" />
                <span>
                  {lang === "ta"
                    ? "தேவையான ஆவணங்கள் (சரிபார்ப்பு பட்டியல்)"
                    : "Required Documents Checklist"}
                </span>
              </span>
              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-brand tabular-nums">
                {readyCount}/{docs.length} {lang === "ta" ? "தயார்" : "ready"}
              </span>
            </div>

            <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  readyPct === 100 ? "bg-emerald-600" : "bg-brand"
                }`}
                style={{ width: `${readyPct}%` }}
              />
            </div>

            <div className="space-y-1.5 pt-0.5">
              {docs.map((doc, idx) => {
                const checked = Boolean(checkedDocs[idx]);
                return (
                  <label
                    key={`${service.id}-doc-${idx}`}
                    className={`flex items-start gap-2.5 p-2 rounded-lg border cursor-pointer transition-colors ${
                      checked
                        ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                        : "bg-white border-slate-200 text-ink hover:border-brand/40"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleDoc(idx)}
                      className="mt-0.5 rounded border-slate-300 text-brand focus:ring-brand shrink-0"
                    />
                    <span className={`leading-snug ${checked ? "line-through opacity-75" : ""}`}>
                      {doc}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Who Can Apply & Eligibility & Procedure */}
          <div className="space-y-2.5">
            <div className="bg-paper border border-slate-200 rounded-xl p-3">
              <span className="text-[11px] font-bold text-slate-500 block mb-1">
                {lang === "ta" ? "யார் விண்ணப்பிக்கலாம்?" : "Who Can Apply"}
              </span>
              <p className="text-ink leading-relaxed">{displayWho}</p>
            </div>

            <div className="bg-paper border border-slate-200 rounded-xl p-3">
              <span className="text-[11px] font-bold text-slate-500 block mb-1">
                {lang === "ta" ? "தகுதி வரம்பு" : "Statutory Eligibility"}
              </span>
              <p className="text-ink leading-relaxed">{displayEligibility}</p>
            </div>

            <div className="bg-paper border border-slate-200 rounded-xl p-3">
              <span className="text-[11px] font-bold text-slate-500 block mb-1">
                {lang === "ta" ? "விண்ணப்பிக்கும் முறை" : "Application Procedure"}
              </span>
              <p className="text-ink leading-relaxed">{displayProcedure}</p>
            </div>
          </div>

          {/* Governance & Statutory Metadata */}
          <div className="bg-paper border border-slate-200 rounded-xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-slate-500">
                {lang === "ta" ? "சேவை குறியீடு" : "Service Registry ID"}
              </span>
              <div className="inline-flex items-center gap-1.5">
                <span className="font-mono font-bold text-ink">{service.id}</span>
                <button
                  type="button"
                  onClick={handleCopyServiceId}
                  aria-label="Copy Service ID"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-200 hover:border-brand text-[11px] font-semibold text-slate-600 hover:text-brand transition-colors"
                >
                  {copiedId ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-700">{lang === "ta" ? "நகல்" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>{lang === "ta" ? "நகல்" : "Copy"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2 pt-2 border-t border-slate-200">
              <Building2 className="w-3.5 h-3.5 text-brand mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 block">
                  {lang === "ta" ? "தகுதி வாய்ந்த அலுவலகம்" : "Competent Office"}
                </span>
                <span className="font-semibold text-ink">{service.related_office}</span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <FileText className="w-3.5 h-3.5 text-brand mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 block">
                  {lang === "ta" ? "அரசாணை & சட்டம்" : "Statutory G.O. Reference"}
                </span>
                <span className="font-mono text-ink">{service.related_gos}</span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <PhoneCall className="w-3.5 h-3.5 text-brand mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[11px] text-slate-500 block">
                  {lang === "ta" ? "குறைதீர்ப்பு சேவை" : "Grievance Channel"}
                </span>
                <span className="font-semibold text-ink">{service.grievance_channel}</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200">
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                <Calendar className="w-3 h-3" />
                <span>
                  {lang === "ta" ? "சரிபார்க்கப்பட்டது:" : "Verified:"} {service.last_verified_date}
                </span>
              </span>

              {onFilterByDomain && (
                <button
                  type="button"
                  onClick={() => onFilterByDomain(service.domain_id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-brand text-brand font-semibold text-[11px] transition-colors"
                >
                  <Filter className="w-3 h-3" />
                  <span>
                    {lang === "ta"
                      ? `${displayCategory} அனைத்தும்`
                      : `View all in ${displayCategory}`}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Footer CTAs */}
        <div className="p-4 border-t border-slate-200 bg-paper shrink-0 space-y-2">
          {isActionExternal ? (
            <a
              href={service.action_url}
              target={service.action_url.startsWith("http") ? "_blank" : undefined}
              rel={service.action_url.startsWith("http") ? "noopener noreferrer" : undefined}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold text-xs transition-colors"
            >
              <span>
                {lang === "ta" ? "அதிகாரப்பூர்வ இணையதளத்தில் விண்ணப்பிக்க" : "Apply on Official Portal"}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <Link
              href={service.action_url}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold text-xs transition-colors"
            >
              <span>
                {lang === "ta" ? "தொடர்புடைய பக்கத்திற்குச் செல்ல" : "Open Official Gateway"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}

          <div className="flex items-center gap-2">
            {service.track_url && (
              <a
                href={service.track_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand text-ink hover:text-brand font-semibold text-xs transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{lang === "ta" ? "நிலை அறிய" : "Track Status"}</span>
              </a>
            )}
            {hasFullCharterPage && service.detail_href && (
              <Link
                href={service.detail_href}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand text-ink hover:text-brand font-semibold text-xs transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-brand" />
                <span>{lang === "ta" ? "முழு வழிகாட்டி" : "Full Charter Page"}</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(drawerMarkup, document.body);
}
