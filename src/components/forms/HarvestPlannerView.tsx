"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  MapPin,
  RotateCcw,
  Sprout,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import {
  CROP_GRADES,
  CROP_OPTIONS,
  EQUIPMENT_REQUIREMENT_OPTIONS,
} from "@/data/demo-harvests";
import {
  BD_DISTRICTS,
  BD_DIVISIONS,
  BD_SUBDISTRICTS,
  getDistrictById,
  getSubdistrictById,
} from "@/lib/bd-geo";
import { formatDisplayDate, formatKg } from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import { BangladeshLocationSelector } from "@/components/location/BangladeshLocationSelector";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import type { CropGrade, CropId, EquipmentNeed } from "@/types/demo";
import type { BdLocationSelection } from "@/types/geo";

export function HarvestPlannerView() {
  const router = useRouter();
  const {
    language,
    harvestDraft,
    updateHarvestDraft,
    resetHarvestDraft,
    setGuidedStep,
  } = useDemo();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [unionLabel, setUnionLabel] = useState<string>("");

  const handleLocationChange = (
    nextLoc: BdLocationSelection,
    resolvedUnionName?: string
  ) => {
    const dist = getDistrictById(nextLoc.districtId);
    const sub = getSubdistrictById(nextLoc.subdistrictId);
    if (resolvedUnionName !== undefined) {
      setUnionLabel(resolvedUnionName);
    } else if (!nextLoc.unionId) {
      setUnionLabel("");
    }

    updateHarvestDraft({
      locationSelection: nextLoc,
      district: dist?.name ?? harvestDraft.district,
      upazila: sub?.name ?? "",
      localMarket: nextLoc.manualArea || resolvedUnionName || sub?.name || "",
    });
  };

  const applyKapasiaPreset = () => {
    const dhakaDiv = BD_DIVISIONS.find((d) => d.name === "Dhaka");
    const gazipurDist = BD_DISTRICTS.find(
      (d) => d.divisionId === dhakaDiv?.id && d.name === "Gazipur"
    );
    const kapasiaSub = BD_SUBDISTRICTS.find(
      (s) => s.districtId === gazipurDist?.id && s.name === "Kapasia"
    );
    updateHarvestDraft({
      crop: "brinjal",
      quantityKg: 350,
      grade: "Grade A",
      district: "Gazipur",
      upazila: "Kapasia",
      localMarket: "Kapasia Central Haat",
      locationSelection: {
        divisionId: dhakaDiv?.id ?? "",
        districtId: gazipurDist?.id ?? "",
        subdistrictId: kapasiaSub?.id ?? "",
        unionId: "",
        manualArea: "Kapasia Central Haat",
      },
      equipmentRequirement: "Tractor Only",
    });
    setUnionLabel("");
    setErrorMsg(null);
  };

  const validateCurrentStep = (targetStep: number): boolean => {
    setErrorMsg(null);
    if (step === 1 && targetStep > 1) {
      if (!Number.isFinite(harvestDraft.quantityKg) || harvestDraft.quantityKg < 50) {
        setErrorMsg(
          language === "bn"
            ? "অনুগ্রহ করে ন্যূনতম ৫০ কেজি আনুমানিক পরিমাণ লিখুন।"
            : "Please enter an estimated quantity of at least 50 kg."
        );
        return false;
      }
      if (harvestDraft.quantityKg > 20000) {
        setErrorMsg(
          language === "bn"
            ? "নমুনা ডেমোর জন্য ২০,০০০ কেজির নিচে পরিমাণ দিন।"
            : "For this smallholder demo, enter a lot size up to 20,000 kg."
        );
        return false;
      }
    }
    if (step === 2 && targetStep > 2) {
      if (!harvestDraft.locationSelection.districtId) {
        setErrorMsg(
          language === "bn"
            ? "অনুগ্রহ করে অন্তত বিভাগ ও জেলা নির্বাচন করুন।"
            : "Please select at least a Division and District."
        );
        return false;
      }
    }
    if (step === 3 && targetStep > 3) {
      if (!harvestDraft.earliestDate || !harvestDraft.latestDate) {
        setErrorMsg(
          language === "bn"
            ? "শুরুর এবং শেষ উভয় তারিখ নির্বাচন করুন।"
            : "Select both an earliest and latest preferred harvest date."
        );
        return false;
      }
      if (harvestDraft.latestDate < harvestDraft.earliestDate) {
        setErrorMsg(
          language === "bn"
            ? "শেষ তারিখ শুরুর তারিখের আগে হতে পারবে না।"
            : "Latest preferred date cannot be earlier than the earliest date."
        );
        return false;
      }
    }
    return true;
  };

  const goToStep = (next: 1 | 2 | 3 | 4) => {
    if (next > step && !validateCurrentStep(next)) return;
    setErrorMsg(null);
    setStep(next);
  };

  const handleProceedToPlans = () => {
    setGuidedStep(3);
    router.push("/demo/plans");
  };

  const cropLabel =
    CROP_OPTIONS.find((c) => c.id === harvestDraft.crop)?.label ?? {
      en: harvestDraft.crop,
      bn: harvestDraft.crop,
    };

  const stepHeaders = [
    { num: 1 as const, label: UI_COPY.harvestForm.step1 },
    { num: 2 as const, label: UI_COPY.harvestForm.step2 },
    { num: 3 as const, label: UI_COPY.harvestForm.step3 },
    { num: 4 as const, label: UI_COPY.harvestForm.step4 },
  ];

  return (
    <div className="space-y-6">
      <IllustrativeBanner />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#103B2A] sm:text-3xl">
            {tText(UI_COPY.harvestForm.pageTitle, language)}
          </h1>
          <p className="mt-1 text-sm text-[#4A6355]">
            {language === "bn"
              ? "বাংলাদেশের ৬৪ জেলা ও ৪৯৫+ উপজেলা থেকে অবস্থান নির্বাচন করে ফসলের পরিকল্পনা করুন।"
              : "Plan crop readiness with full Bangladesh division/district/upazila selection using client-side state."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              resetHarvestDraft();
              setUnionLabel("");
              setErrorMsg(null);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D7E2D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
            {language === "bn"
              ? "গাজীপুর ৫০০ কেজি টমেটো নমুনা"
              : "Gazipur 500 kg Tomato Preset"}
          </button>
          <button
            type="button"
            onClick={applyKapasiaPreset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D7E2D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
          >
            <Sprout className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
            {language === "bn"
              ? "কাপাসিয়া ৩৫০ কেজি বেগুন নমুনা"
              : "Kapasia 350 kg Brinjal Preset"}
          </button>
        </div>
      </div>

      {/* Stepper Bar */}
      <nav
        aria-label={language === "bn" ? "ফর্মের ধাপসমূহ" : "Harvest planner steps"}
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {stepHeaders.map((item) => {
          const active = step === item.num;
          const done = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => goToStep(item.num)}
              aria-current={active ? "step" : undefined}
              className={`flex min-h-[46px] items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors focus-ring ${
                active
                  ? "border-[#176B3A] bg-[#176B3A] text-white"
                  : done
                    ? "border-[#9FD0B2] bg-[#E6F4EC] text-[#103B2A]"
                    : "border-[#D7E2D8] bg-white text-[#4A6355] hover:bg-[#F7F9F5]"
              }`}
            >
              {done ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#176B3A]" aria-hidden="true" />
              ) : null}
              <span className="truncate">{tText(item.label, language)}</span>
            </button>
          );
        })}
      </nav>

      {!harvestDraft.isDefaultGazipurScenario ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-[#E7C67A] bg-[#FEF6E6] px-4 py-3 text-xs font-medium text-[#6E4B0A]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{tText(UI_COPY.harvestForm.presetNotice, language)}</span>
        </div>
      ) : null}

      {/* Form Card */}
      <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs sm:p-8">
        {errorMsg ? (
          <div
            role="alert"
            className="mb-5 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="space-y-5">
            <h2 className="text-lg font-bold text-[#103B2A]">
              {tText(UI_COPY.harvestForm.step1, language)}
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="crop-select"
                  className="block text-sm font-semibold text-[#173326]"
                >
                  {tText(UI_COPY.harvestForm.selectCrop, language)}
                </label>
                <select
                  id="crop-select"
                  name="crop"
                  value={harvestDraft.crop}
                  onChange={(e) =>
                    updateHarvestDraft({ crop: e.target.value as CropId })
                  }
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3.5 py-2 text-sm text-[#173326] focus-ring"
                >
                  {CROP_OPTIONS.map((crop) => (
                    <option key={crop.id} value={crop.id}>
                      {tText(crop.label, language)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quantity-input"
                  className="block text-sm font-semibold text-[#173326]"
                >
                  {tText(UI_COPY.harvestForm.estimatedQty, language)}
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="quantity-input"
                    name="quantityKg"
                    type="number"
                    inputMode="numeric"
                    min={50}
                    max={20000}
                    autoComplete="off"
                    value={harvestDraft.quantityKg}
                    onChange={(e) =>
                      updateHarvestDraft({
                        quantityKg: Number(e.target.value) || 0,
                      })
                    }
                    className="block min-h-[44px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3.5 py-2 pr-14 text-sm text-[#173326] tabular-nums focus-ring"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-semibold text-[#4A6355]">
                    {language === "bn" ? "কেজি" : "kg"}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#173326]">
                {tText(UI_COPY.harvestForm.cropGrade, language)}
              </span>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {CROP_GRADES.map((grade) => {
                  const selected = harvestDraft.grade === grade.id;
                  return (
                    <label
                      key={grade.id}
                      className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                        selected
                          ? "border-[#176B3A] bg-[#E6F4EC] font-semibold text-[#103B2A]"
                          : "border-[#D7E2D8] bg-[#F7F9F5] text-[#173326] hover:bg-white"
                      }`}
                    >
                      <input
                        type="radio"
                        name="cropGrade"
                        value={grade.id}
                        checked={selected}
                        onChange={() =>
                          updateHarvestDraft({ grade: grade.id as CropGrade })
                        }
                        className="h-4 w-4 accent-[#176B3A]"
                      />
                      <span>{tText(grade.label, language)}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-5">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#103B2A]">
                <MapPin className="h-5 w-5 text-[#176B3A]" aria-hidden="true" />
                {tText(UI_COPY.harvestForm.step2, language)}
              </h2>
              <p className="mt-1 text-xs text-[#4A6355]">
                {language === "bn"
                  ? "৮টি বিভাগ, ৬৪টি জেলা, ৪৯৫টি উপজেলা, ১২টি সিটি কর্পোরেশন ও ৪,৫৪০টি ইউনিয়নের সমন্বিত ডেটা।"
                  : "Covers all 8 divisions, 64 districts, 495 upazilas, 12 city corporations, and 4,540 union records (static local bundle)."}
              </p>
            </div>

            <BangladeshLocationSelector
              value={harvestDraft.locationSelection}
              onChange={handleLocationChange}
              language={language}
              showUnion
              showManualArea
            />
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-5">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#103B2A]">
              <CalendarDays className="h-5 w-5 text-[#176B3A]" aria-hidden="true" />
              {tText(UI_COPY.harvestForm.step3, language)}
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="earliest-date"
                  className="block text-sm font-semibold text-[#173326]"
                >
                  {tText(UI_COPY.harvestForm.earliestDate, language)}
                </label>
                <input
                  id="earliest-date"
                  name="earliestDate"
                  type="date"
                  value={harvestDraft.earliestDate}
                  onChange={(e) =>
                    updateHarvestDraft({ earliestDate: e.target.value })
                  }
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3.5 py-2 text-sm text-[#173326] focus-ring"
                />
              </div>

              <div>
                <label
                  htmlFor="latest-date"
                  className="block text-sm font-semibold text-[#173326]"
                >
                  {tText(UI_COPY.harvestForm.latestDate, language)}
                </label>
                <input
                  id="latest-date"
                  name="latestDate"
                  type="date"
                  value={harvestDraft.latestDate}
                  onChange={(e) =>
                    updateHarvestDraft({ latestDate: e.target.value })
                  }
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3.5 py-2 text-sm text-[#173326] focus-ring"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="equipment-req"
                className="block text-sm font-semibold text-[#173326]"
              >
                {tText(UI_COPY.harvestForm.equipmentReq, language)}
              </label>
              <select
                id="equipment-req"
                name="equipmentRequirement"
                value={harvestDraft.equipmentRequirement}
                onChange={(e) =>
                  updateHarvestDraft({
                    equipmentRequirement: e.target.value as EquipmentNeed,
                  })
                }
                className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3.5 py-2 text-sm text-[#173326] focus-ring"
              >
                {EQUIPMENT_REQUIREMENT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {tText(opt.label, language)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#103B2A]">
                {tText(UI_COPY.harvestForm.step4, language)}
              </h2>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
              >
                {tText(UI_COPY.common.edit, language)}
              </button>
            </div>

            <dl className="grid gap-4 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-[#4A6355]">
                  {tText(UI_COPY.harvestForm.selectCrop, language)}
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#103B2A]">
                  {tText(cropLabel, language)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#4A6355]">
                  {tText(UI_COPY.harvestForm.estimatedQty, language)}
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#103B2A] tabular-nums">
                  {formatKg(harvestDraft.quantityKg, language)} ({harvestDraft.grade})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#4A6355]">
                  {tText(UI_COPY.harvestForm.district, language)}
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#103B2A]">
                  {harvestDraft.upazila ? `${harvestDraft.upazila}, ` : ""}
                  {harvestDraft.district}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#4A6355]">
                  {tText(UI_COPY.harvestForm.localMarket, language)}
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#103B2A]">
                  {[unionLabel, harvestDraft.locationSelection.manualArea]
                    .filter(Boolean)
                    .join(" • ") || harvestDraft.localMarket}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#4A6355]">
                  {tText(UI_COPY.farmerDashboard.harvestWindow, language)}
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#103B2A] tabular-nums">
                  {formatDisplayDate(harvestDraft.earliestDate, language)} –{" "}
                  {formatDisplayDate(harvestDraft.latestDate, language)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#4A6355]">
                  {tText(UI_COPY.harvestForm.equipmentReq, language)}
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#103B2A]">
                  {harvestDraft.equipmentRequirement}
                </dd>
              </div>
            </dl>

            <div className="rounded-xl border border-[#E7C67A] bg-[#FEF6E6] p-4 text-xs leading-relaxed text-[#6E4B0A]">
              <strong>
                {tText(UI_COPY.banners.illustrativeDemo, language)}:
              </strong>{" "}
              {tText(UI_COPY.harvestForm.presetNotice, language)}
            </div>
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECE7] pt-5">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => goToStep((step - 1) as 1 | 2 | 3 | 4)}
              className="inline-flex min-h-[44px] items-center rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-5 py-2.5 text-sm font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
            >
              {tText(UI_COPY.common.back, language)}
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => goToStep((step + 1) as 1 | 2 | 3 | 4)}
              className="inline-flex min-h-[44px] items-center rounded-xl bg-[#176B3A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#103B2A] focus-ring"
            >
              {tText(UI_COPY.common.next, language)}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleProceedToPlans}
              className="inline-flex min-h-[46px] items-center rounded-xl bg-[#176B3A] px-6 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#103B2A] focus-ring"
            >
              {tText(UI_COPY.harvestForm.compareCta, language)}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
