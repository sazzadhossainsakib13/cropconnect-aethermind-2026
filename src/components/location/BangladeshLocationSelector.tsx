"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronDown, MapPin, Search, X } from "lucide-react";
import {
  BD_DIVISIONS,
  formatAdminName,
  getDistrictById,
  getDistrictsForDivision,
  getDivisionById,
  getSubdistrictById,
  getSubdistrictsForDistrict,
  loadUnionsBySubdistrict,
} from "@/lib/bd-geo";
import type { Language } from "@/types/demo";
import type { BdLocationSelection, BdUnion } from "@/types/geo";

interface SearchableOption {
  id: string;
  label: string;
  secondaryLabel: string;
  badge?: string;
}

interface SearchableSelectProps {
  id: string;
  label: string;
  placeholder: string;
  emptyText: string;
  options: SearchableOption[];
  value: string;
  disabled?: boolean;
  onChange: (id: string) => void;
}

function SearchableSelect({
  id,
  label,
  placeholder,
  emptyText,
  options,
  value,
  disabled = false,
  onChange,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listboxId = `${id}-listbox`;

  const selected = options.find((opt) => opt.id === value);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.secondaryLabel.toLowerCase().includes(q)
    );
  }, [options, query]);

  const closeDropdown = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open]);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [open]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (!disabled) setOpen(true);
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeDropdown();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const chosen = filtered[activeIndex];
      if (chosen) {
        onChange(chosen.id);
        closeDropdown();
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor={id} className="block text-xs font-semibold text-[#173326]">
        {label}
      </label>
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        onClick={() => {
          if (disabled) return;
          if (open) {
            closeDropdown();
          } else {
            setOpen(true);
          }
        }}
        onKeyDown={handleKeyDown}
        className={`mt-1.5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm transition-colors focus-ring ${
          disabled
            ? "cursor-not-allowed border-[#E2E6E3] bg-[#F1F3F1] text-[#7A887E]"
            : "border-[#D7E2D8] bg-white text-[#173326] hover:border-[#176B3A]"
        }`}
      >
        <span className="min-w-0 truncate">
          {selected ? (
            <span className="font-medium text-[#103B2A]">{selected.label}</span>
          ) : (
            <span className="text-[#6B7F72]">{placeholder}</span>
          )}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#4A6355] transition-transform ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          className="absolute z-40 mt-1.5 w-full rounded-xl border border-[#D7E2D8] bg-white p-2 shadow-lg"
          onKeyDown={handleKeyDown}
        >
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-[#6B7F72]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              autoComplete="off"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              placeholder="Search…"
              aria-label={`Search ${label}`}
              className="block min-h-[36px] w-full rounded-lg border border-[#D7E2D8] bg-[#F7F9F5] pl-8 pr-7 text-xs text-[#173326] focus-ring"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-2 text-[#6B7F72] hover:text-[#103B2A]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <ul
            id={listboxId}
            role="listbox"
            className="mt-2 max-h-56 overflow-y-auto overscroll-contain space-y-0.5 text-xs"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-3 text-center text-[#6B7F72]">
                {emptyText}
              </li>
            ) : (
              filtered.map((opt, idx) => {
                const isSelected = opt.id === value;
                const isFocused = idx === activeIndex;
                return (
                  <li key={opt.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(opt.id);
                        closeDropdown();
                      }}
                      className={`flex min-h-[38px] w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                        isSelected
                          ? "bg-[#E6F4EC] font-semibold text-[#103B2A]"
                          : isFocused
                            ? "bg-[#F7F9F5] text-[#103B2A]"
                            : "text-[#173326] hover:bg-[#F7F9F5]"
                      }`}
                    >
                      <span className="min-w-0 truncate">
                        <span>{opt.label}</span>
                        {opt.secondaryLabel !== opt.label ? (
                          <span className="ml-1.5 text-[11px] text-[#6B7F72]">
                            ({opt.secondaryLabel})
                          </span>
                        ) : null}
                      </span>
                      {opt.badge ? (
                        <span className="shrink-0 rounded bg-[#EEF6EF] px-1.5 py-0.5 text-[10px] font-semibold text-[#176B3A]">
                          {opt.badge}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

interface BangladeshLocationSelectorProps {
  value: BdLocationSelection;
  onChange: (next: BdLocationSelection, resolvedUnionName?: string) => void;
  language: Language;
  showUnion?: boolean;
  showManualArea?: boolean;
  compact?: boolean;
}

export function BangladeshLocationSelector({
  value,
  onChange,
  language,
  showUnion = true,
  showManualArea = true,
  compact = false,
}: BangladeshLocationSelectorProps) {
  const uid = useId();
  const [unionState, setUnionState] = useState<{
    subdistrictId: string;
    list: BdUnion[];
  }>({ subdistrictId: "", list: [] });

  const selectedSub = getSubdistrictById(value.subdistrictId);
  const isCityCorp = selectedSub?.kind === "city_corporation";
  const shouldLoadUnions = showUnion && Boolean(value.subdistrictId) && !isCityCorp;

  useEffect(() => {
    if (!shouldLoadUnions) return;
    let cancelled = false;
    const targetSubId = value.subdistrictId;
    loadUnionsBySubdistrict(targetSubId).then((list) => {
      if (!cancelled) {
        setUnionState({ subdistrictId: targetSubId, list });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [shouldLoadUnions, value.subdistrictId]);

  const unions = useMemo(
    () =>
      shouldLoadUnions && unionState.subdistrictId === value.subdistrictId
        ? unionState.list
        : [],
    [shouldLoadUnions, unionState, value.subdistrictId]
  );
  const loadingUnions =
    shouldLoadUnions && unionState.subdistrictId !== value.subdistrictId;

  const divisionOptions = useMemo<SearchableOption[]>(
    () =>
      BD_DIVISIONS.map((d) => ({
        id: d.id,
        label: formatAdminName(d, language),
        secondaryLabel: language === "bn" ? d.name : d.bnName,
      })),
    [language]
  );

  const districtOptions = useMemo<SearchableOption[]>(() => {
    if (!value.divisionId) return [];
    return getDistrictsForDivision(value.divisionId).map((d) => ({
      id: d.id,
      label: formatAdminName(d, language),
      secondaryLabel: language === "bn" ? d.name : d.bnName,
    }));
  }, [value.divisionId, language]);

  const subdistrictOptions = useMemo<SearchableOption[]>(() => {
    if (!value.districtId) return [];
    return getSubdistrictsForDistrict(value.districtId).map((s) => ({
      id: s.id,
      label: formatAdminName(s, language),
      secondaryLabel: language === "bn" ? s.name : s.bnName,
      badge:
        s.kind === "city_corporation"
          ? language === "bn"
            ? "সিটি"
            : "Urban CC"
          : undefined,
    }));
  }, [value.districtId, language]);

  const unionOptions = useMemo<SearchableOption[]>(
    () =>
      unions.map((u) => ({
        id: u.id,
        label: formatAdminName(u, language),
        secondaryLabel: language === "bn" ? u.name : u.bnName,
      })),
    [unions, language]
  );

  const handleDivisionChange = (divisionId: string) => {
    const firstDist = getDistrictsForDivision(divisionId)[0];
    const firstSub = firstDist
      ? getSubdistrictsForDistrict(firstDist.id)[0]
      : undefined;
    onChange({
      divisionId,
      districtId: firstDist?.id ?? "",
      subdistrictId: firstSub?.id ?? "",
      unionId: "",
      manualArea: value.manualArea,
    });
  };

  const handleDistrictChange = (districtId: string) => {
    const dist = getDistrictById(districtId);
    const firstSub = getSubdistrictsForDistrict(districtId)[0];
    onChange({
      divisionId: dist?.divisionId ?? value.divisionId,
      districtId,
      subdistrictId: firstSub?.id ?? "",
      unionId: "",
      manualArea: value.manualArea,
    });
  };

  const handleSubdistrictChange = (subdistrictId: string) => {
    onChange({
      ...value,
      subdistrictId,
      unionId: "",
    });
  };

  const handleUnionChange = (unionId: string) => {
    const u = unions.find((item) => item.id === unionId);
    onChange(
      {
        ...value,
        unionId,
      },
      u ? formatAdminName(u, language) : undefined
    );
  };

  const divObj = getDivisionById(value.divisionId);
  const distObj = getDistrictById(value.districtId);

  return (
    <div className="space-y-3">
      <div
        className={`grid gap-3 ${
          compact
            ? "sm:grid-cols-2 lg:grid-cols-3"
            : showUnion
              ? "sm:grid-cols-2 lg:grid-cols-4"
              : "sm:grid-cols-3"
        }`}
      >
        <SearchableSelect
          id={`${uid}-division`}
          label={language === "bn" ? "বিভাগ (৮টি)" : "Division (8)"}
          placeholder={
            language === "bn" ? "বিভাগ নির্বাচন করুন…" : "Select division…"
          }
          emptyText={
            language === "bn" ? "কোনো বিভাগ পাওয়া যায়নি" : "No matching division"
          }
          options={divisionOptions}
          value={value.divisionId}
          onChange={handleDivisionChange}
        />

        <SearchableSelect
          id={`${uid}-district`}
          label={language === "bn" ? "জেলা (৬৪টি)" : "District (64)"}
          placeholder={
            language === "bn" ? "জেলা নির্বাচন করুন…" : "Select district…"
          }
          emptyText={
            language === "bn" ? "কোনো জেলা পাওয়া যায়নি" : "No matching district"
          }
          options={districtOptions}
          value={value.districtId}
          disabled={!value.divisionId}
          onChange={handleDistrictChange}
        />

        <SearchableSelect
          id={`${uid}-subdistrict`}
          label={
            language === "bn"
              ? "উপজেলা / সিটি কর্পোরেশন"
              : "Upazila / City Corp."
          }
          placeholder={
            language === "bn"
              ? "উপজেলা নির্বাচন করুন…"
              : "Select upazila / city…"
          }
          emptyText={
            language === "bn"
              ? "কোনো উপজেলা পাওয়া যায়নি"
              : "No matching upazila"
          }
          options={subdistrictOptions}
          value={value.subdistrictId}
          disabled={!value.districtId}
          onChange={handleSubdistrictChange}
        />

        {showUnion ? (
          <SearchableSelect
            id={`${uid}-union`}
            label={
              isCityCorp
                ? language === "bn"
                  ? "ওয়ার্ড / নগর এলাকা"
                  : "Urban Ward / Zone"
                : language === "bn"
                  ? "ইউনিয়ন (নথিভুক্ত)"
                  : "Union (Optional)"
            }
            placeholder={
              loadingUnions
                ? language === "bn"
                  ? "লোড হচ্ছে…"
                  : "Loading unions…"
                : isCityCorp
                  ? language === "bn"
                    ? "নিচে এলাকা লিখুন"
                    : "Enter ward below"
                  : unions.length === 0 && value.subdistrictId
                    ? language === "bn"
                      ? "নথিভুক্ত ইউনিয়ন নেই"
                      : "No union records"
                    : language === "bn"
                      ? "ইউনিয়ন নির্বাচন করুন…"
                      : "Select union…"
            }
            emptyText={
              language === "bn"
                ? "এই উপজেলায় ইউনিয়ন পাওয়া যায়নি"
                : "No union records in dataset"
            }
            options={unionOptions}
            value={value.unionId}
            disabled={isCityCorp || loadingUnions || unions.length === 0}
            onChange={handleUnionChange}
          />
        ) : null}
      </div>

      {showManualArea ? (
        <div className="grid gap-3 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-7">
            <label
              htmlFor={`${uid}-manual-area`}
              className="block text-xs font-semibold text-[#173326]"
            >
              {language === "bn"
                ? "গ্রাম / ওয়ার্ড / সংগ্রহ বাজার (ঐচ্ছিক)"
                : "Village / Ward / Local Market (Optional)"}
            </label>
            <input
              id={`${uid}-manual-area`}
              type="text"
              autoComplete="off"
              value={value.manualArea}
              onChange={(e) =>
                onChange({ ...value, manualArea: e.target.value })
              }
              placeholder={
                language === "bn"
                  ? "যেমন: মাওনা বাজার, গ্রাম বা ওয়ার্ড…"
                  : "e.g., Mawna Bazar, Ward 4, or village road…"
              }
              className="mt-1.5 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3.5 py-2 text-sm text-[#173326] focus-ring"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] px-3.5 py-2.5 text-xs text-[#4A6355] sm:col-span-5">
            <MapPin
              className="h-4 w-4 shrink-0 text-[#176B3A]"
              aria-hidden="true"
            />
            <span className="truncate">
              {divObj && distObj
                ? `${formatAdminName(selectedSub, language) || "—"}, ${formatAdminName(distObj, language)}, ${formatAdminName(divObj, language)}`
                : language === "bn"
                  ? "বাংলাদেশের অবস্থান নির্বাচিত হয়নি"
                  : "Select Bangladesh administrative area"}
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
