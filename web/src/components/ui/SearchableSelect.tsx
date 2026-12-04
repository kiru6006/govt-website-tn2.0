"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { ChevronDown, Search, Check, X } from "lucide-react";

export interface SearchableOption {
  value: string;
  label: string;
  sublabel?: string;
  badge?: string;
  keywords?: string;
}

export interface SearchableSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SearchableOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  ariaLabel?: string;
  size?: "sm" | "md";
  className?: string;
  menuAlign?: "left" | "right";
}

/**
 * Reusable Kolam-Flat searchable dropdown/combobox replacement for native <select> elements.
 */
export default function SearchableSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select an option...",
  searchPlaceholder = "Search options...",
  emptyMessage = "No matching options",
  ariaLabel,
  size = "md",
  className = "",
  menuAlign = "left",
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) || null,
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => {
      const haystack = `${opt.label} ${opt.sublabel || ""} ${opt.badge || ""} ${opt.value} ${opt.keywords || ""}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [options, query]);

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    setQuery("");
    if (restoreFocus) {
      setTimeout(() => {
        triggerRef.current?.focus();
      }, 20);
    }
  };

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handleMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        closeMenu(false);
      }
    };
    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [open]);

  // Focus search input and initialize highlight when opening
  useEffect(() => {
    if (!open) return;
    const selectedIdx = filteredOptions.findIndex((opt) => opt.value === value);
    setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : 0);

    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  // Reset highlighted index to first match whenever query changes
  useEffect(() => {
    if (!open) return;
    setHighlightedIndex(0);
  }, [query, open]);

  // Keep keyboard-highlighted option scrolled into view
  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeItem = listRef.current.querySelector<HTMLElement>(
      `[data-option-index="${highlightedIndex}"]`
    );
    activeItem?.scrollIntoView({ block: "nearest" });
  }, [highlightedIndex, open]);

  const selectOption = (opt: SearchableOption) => {
    onChange(opt.value);
    closeMenu(true);
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(true);
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closeMenu(true);
      return;
    }
    if (filteredOptions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % filteredOptions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev - 1 + filteredOptions.length) % filteredOptions.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      const chosen = filteredOptions[highlightedIndex];
      if (chosen) selectOption(chosen);
    }
  };

  const sizeClasses =
    size === "sm"
      ? "min-h-[34px] px-3 py-1.5 text-xs font-medium"
      : "min-h-[42px] px-3.5 py-2 text-xs sm:text-sm font-semibold";

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel || placeholder}
        onClick={() => (open ? closeMenu(false) : setOpen(true))}
        onKeyDown={handleTriggerKeyDown}
        className={`w-full inline-flex items-center justify-between gap-2 bg-white border rounded-lg text-ink transition-colors focus:outline-none ${sizeClasses} ${
          open ? "border-brand ring-2 ring-brand/15" : "border-slate-300 hover:border-slate-400"
        }`}
      >
        <span className="min-w-0 flex items-center gap-2 truncate">
          <span className={selectedOption ? "truncate text-ink" : "truncate text-slate-400"}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          {selectedOption?.badge && (
            <span className="font-mono text-[11px] leading-none px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
              {selectedOption.badge}
            </span>
          )}
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform ${
            open ? "rotate-180 text-brand" : "text-slate-500"
          }`}
        />
      </button>

      {open && (
        <div
          onKeyDown={handleMenuKeyDown}
          className={`absolute top-full mt-1.5 z-50 bg-white border border-slate-300 rounded-xl overflow-hidden m-panel w-full min-w-[230px] ${
            menuAlign === "right" ? "right-0" : "left-0"
          }`}
        >
          <div className="h-[2px] w-full bg-marigold" aria-hidden="true" />

          {/* Search Bar */}
          <div className="p-2 border-b border-slate-100 bg-paper">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="w-full pl-8 pr-9 py-2.5 lg:py-1.5 bg-white border border-slate-200 focus:border-brand rounded-md text-base lg:text-xs text-ink placeholder:text-slate-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-2 lg:p-0.5 rounded text-slate-400 hover:text-ink hover:bg-slate-100"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Filtered Listbox */}
          <div
            ref={listRef}
            role="listbox"
            className="max-h-60 overflow-y-auto scroll-thin p-1.5 space-y-0.5"
          >
            {filteredOptions.length === 0 ? (
              <div className="py-4 px-3 text-center text-xs text-slate-500">
                {emptyMessage}
              </div>
            ) : (
              filteredOptions.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isHighlighted = idx === highlightedIndex;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-option-index={idx}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    onClick={() => selectOption(opt)}
                    className={`w-full text-left flex items-center justify-between gap-2 px-2.5 py-2.5 lg:py-1.5 rounded-lg text-[13px] lg:text-xs transition-colors ${
                      isSelected
                        ? "bg-brand-50 text-brand font-semibold"
                        : isHighlighted
                        ? "bg-slate-100 text-ink"
                        : "text-slate-700 hover:bg-slate-50 hover:text-ink"
                    }`}
                  >
                    <span className="min-w-0 flex-1 flex flex-col">
                      <span className="truncate">{opt.label}</span>
                      {opt.sublabel && (
                        <span className="text-[11px] text-slate-500 truncate font-normal">
                          {opt.sublabel}
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-1.5">
                      {opt.badge && (
                        <span
                          className={`font-mono text-[11px] px-1.5 py-0.5 rounded ${
                            isSelected
                              ? "bg-brand-100 text-brand"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {opt.badge}
                        </span>
                      )}
                      {isSelected && <Check className="w-3.5 h-3.5 text-brand shrink-0" />}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {options.length > 6 && (
            <div className="text-[11px] text-slate-400 font-mono px-2.5 py-1 border-t border-slate-100 bg-paper flex items-center justify-between">
              <span>
                {filteredOptions.length} of {options.length}
              </span>
              <span>↑↓ Enter</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
