"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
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
} from "lucide-react";
import { QUICK_ACCESS_ITEMS } from "@/data/navigation";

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
};

interface QuickAccessBarProps {
  lang: "ta" | "en";
}

export default function QuickAccessBar({ lang }: QuickAccessBarProps) {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <section
      aria-label="Frequently Used Citizen Services Quick Bar"
      className="w-full max-w-full bg-white border-b border-slate-200 py-2 px-3 sm:px-6 overflow-x-auto scroll-thin"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-start md:justify-center gap-2 sm:gap-2.5 w-max">
        <span className="text-xs font-semibold text-slate-500 whitespace-nowrap pl-1 pr-2.5 border-r border-slate-200 hidden lg:inline">
          {lang === "ta" ? "விரைவு சேவைகள்:" : "Quick Access:"}
        </span>
        {QUICK_ACCESS_ITEMS.map((item) => {
          const IconComp = iconMap[item.iconName] || FileText;
          const targetHref = item.href.startsWith("#") && !onHome ? `/${item.href}` : item.href;
          return (
            <Link
              key={item.id}
              href={targetHref}
              className="chip hover:border-brand hover:text-brand"
            >
              <IconComp className="w-3.5 h-3.5 text-brand shrink-0" />
              <span>{lang === "ta" ? item.title_ta : item.title_en}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
