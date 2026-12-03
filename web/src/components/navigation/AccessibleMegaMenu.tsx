"use client";

import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { NavCategoryGroup } from "@/data/navigation";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  groups?: NavCategoryGroup[];
  viewAllHref: string;
  viewAllText: string;
  lang: "ta" | "en";
}

export default function AccessibleMegaMenu({
  isOpen,
  onClose,
  groups,
  viewAllHref,
  viewAllText,
  lang,
}: MegaMenuProps) {
  if (!isOpen || !groups || groups.length === 0) return null;

  return (
    <div
      role="menu"
      aria-orientation="vertical"
      className="absolute top-full left-0 w-full bg-white border-t border-slate-200 border-b-2 border-b-brand py-6 px-4 sm:px-8 z-50 m-panel"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          onClose();
        }
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {groups.map((grp) => (
            <div key={grp.group_id} className="space-y-3">
              <h4 className="text-xs font-bold tracking-wider text-brand-deep border-b border-slate-200 pb-1.5 flex items-center justify-between">
                <span>{lang === "ta" ? grp.group_title_ta : grp.group_title_en}</span>
                <span className="w-1.5 h-1.5 rounded-[2px] bg-marigold"></span>
              </h4>
              <ul className="space-y-2 text-xs">
                {grp.items.map((item) => (
                  <li key={item.id}>
                    {item.isExternal ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="group flex flex-col p-1.5 rounded hover:bg-brand-50 transition-colors focus:outline-none focus:ring-1 focus:ring-brand-deep"
                      >
                        <div className="font-bold text-slate-800 group-hover:text-brand-deep flex items-center justify-between">
                          <span>{lang === "ta" ? item.title_ta : item.title_en}</span>
                          <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-brand" />
                        </div>
                        {item.description_en && (
                          <span className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                            {lang === "ta" ? item.description_ta : item.description_en}
                          </span>
                        )}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="group flex flex-col p-1.5 rounded hover:bg-brand-50 transition-colors focus:outline-none focus:ring-1 focus:ring-brand-deep"
                      >
                        <div className="font-bold text-slate-800 group-hover:text-brand-deep flex items-center justify-between">
                          <span>{lang === "ta" ? item.title_ta : item.title_en}</span>
                          {item.badge_en && (
                            <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-sky-100 text-brand-deep font-semibold">
                              {lang === "ta" ? item.badge_ta : item.badge_en}
                            </span>
                          )}
                        </div>
                        {item.description_en && (
                          <span className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                            {lang === "ta" ? item.description_ta : item.description_en}
                          </span>
                        )}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-3 border-t border-slate-200 flex justify-between items-center text-xs">
          <span className="text-slate-500">
            {lang === "ta"
              ? "அரசாங்கத் துறைகள் மற்றும் சேவைகள் சரிபார்க்கப்பட்ட அதிகாரப்பூர்வ இணைப்புகள்"
              : "Official verified government services and department portals"}
          </span>
          <Link
            href={viewAllHref}
            onClick={onClose}
            className="link inline-flex items-center gap-1"
          >
            <span>{viewAllText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
