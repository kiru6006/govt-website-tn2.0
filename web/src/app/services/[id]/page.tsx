import Link from "next/link";
import servicesData from "@/data/services.json";
import {
  Clock,
  CheckCircle2,
  ExternalLink,
  FileText,
  Building2,
  Search,
  HelpCircle,
  PhoneCall,
  Calendar,
  ArrowLeft,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import KolamPageHero from "@/components/ui/KolamPageHero";

export function generateStaticParams() {
  return servicesData.map((service) => ({
    id: service.id,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = servicesData.find((s) => s.id === id) || servicesData[0];

  return (
    <AppShell activeWorkspace="public" lang="en">
      <div className="w-full">
        <KolamPageHero
          ariaLabel={`${service.title_en} Statutory Service Charter`}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Citizen Services", href: "/services" },
            { label: service.title_en },
          ]}
          badgeText="18-Attribute Statutory Charter"
          headerAction={
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Services</span>
            </Link>
          }
          eyebrow={`${service.dept_en} · ${service.dept_ta}`}
          title={`${service.title_en} (${service.title_ta})`}
          subtitle={service.short_description_en}
          stats={[
            {
              label: "Statutory SLA",
              value: service.sla,
              subtext: "Right to Services Mandate",
              accent: "marigold",
              subtextAccent: "emerald",
            },
            {
              label: "Official Fee",
              value: service.fee.split("(")[0].trim(),
              subtext: service.fee,
              accent: "white",
            },
            {
              label: "Required Documents",
              value: service.required_documents.length,
              subtext: "Mandatory Checklist Items",
              accent: "white",
            },
            {
              label: "Last Audited",
              value: service.last_verified_date,
              subtext: service.official_source,
              accent: "marigold",
            },
          ]}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* Action Command Strip */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <a
              href={service.official_application_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm transition-colors"
            >
              <span>Apply / Open Official Service</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="flex flex-wrap items-center gap-2">
              {service.application_tracking_link && (
                <a
                  href={service.application_tracking_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-paper hover:bg-brand-50 border border-slate-200 hover:border-brand text-ink hover:text-brand font-bold text-xs transition-colors"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Check Application Status</span>
                </a>
              )}

              <a
                href="#documents-checklist"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-paper hover:bg-brand-50 border border-slate-200 hover:border-brand text-ink hover:text-brand font-bold text-xs transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Documents Checklist</span>
              </a>

              <Link
                href="/districts"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-paper hover:bg-brand-50 border border-slate-200 hover:border-brand text-ink hover:text-brand font-bold text-xs transition-colors"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>38 Collectorates</span>
              </Link>

              <Link
                href="/grievances"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold text-xs transition-colors"
              >
                <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>Raise Grievance (1100)</span>
              </Link>
            </div>
          </div>

          {/* 18-Attribute Specification Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left Column: Eligibility & Procedure */}
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5">
                <h2 className="text-sm font-bold text-brand">
                  Who Can Apply · யார் விண்ணப்பிக்கலாம்?
                </h2>
                <p className="text-xs text-ink leading-relaxed font-medium">
                  {service.who_can_apply_en}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">{service.who_can_apply_ta}</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5">
                <h2 className="text-sm font-bold text-brand">
                  Statutory Eligibility · தகுதி வரம்பு
                </h2>
                <p className="text-xs text-ink leading-relaxed font-medium">
                  {service.eligibility_en}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">{service.eligibility_ta}</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5">
                <h2 className="text-sm font-bold text-brand">
                  Application Procedure · விண்ணப்பிக்கும் முறை
                </h2>
                <p className="text-xs text-ink leading-relaxed font-medium">
                  {service.application_procedure_en}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {service.application_procedure_ta}
                </p>
              </div>
            </div>

            {/* Right Column: Required Documents & Delivery Specs */}
            <div id="documents-checklist" className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-brand">
                    Required Documents · தேவையான ஆவணங்கள்
                  </h2>
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {service.required_documents.length} Items
                  </span>
                </div>
                <ul className="space-y-2 text-xs">
                  {service.required_documents.map((doc, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 p-2.5 rounded-lg bg-paper border border-slate-100 text-ink"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="font-medium leading-snug">{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3 text-xs">
                <h2 className="text-sm font-bold text-brand">
                  Governance & Statutory Delivery
                </h2>
                <div className="bg-paper rounded-lg border border-slate-100 p-3 space-y-2.5">
                  <div>
                    <span className="font-bold text-slate-500 block text-[11px]">
                      Application Mode
                    </span>
                    <span className="font-semibold text-ink">{service.application_mode}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 block text-[11px]">
                      Statutory Government Order (G.O.)
                    </span>
                    <span className="font-mono font-semibold text-ink">{service.related_gos}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 block text-[11px]">
                      Competent Government Office
                    </span>
                    <span className="font-semibold text-ink">{service.related_office}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 block text-[11px] flex items-center gap-1">
                      <PhoneCall className="w-3 h-3 text-brand" />
                      <span>Citizen Grievance Redressal Channel</span>
                    </span>
                    <span className="font-semibold text-amber-800">{service.grievance_channel}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Audit Footer Card */}
          <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Calendar className="w-3.5 h-3.5 text-brand" />
              <span>
                Last Verified Date: <strong className="text-ink">{service.last_verified_date}</strong>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                Source: <strong className="text-ink">{service.official_source}</strong>
              </span>
            </span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
