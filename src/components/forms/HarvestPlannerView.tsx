"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Handshake,
  Lightbulb,
  MapPin,
  RotateCcw,
  Sprout,
  Truck,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import {
  CROP_GRADES,
  CROP_OPTIONS,
  EQUIPMENT_REQUIREMENT_OPTIONS,
} from "@/data/demo-harvests";
import {
  ILLUSTRATIVE_PLANS,
  PLAN_DIFFERENCE_BDT,
} from "@/data/demo-plans";
import {
  BD_DISTRICTS,
  BD_DIVISIONS,
  BD_SUBDISTRICTS,
  getDistrictById,
  getSubdistrictById,
} from "@/lib/bd-geo";
import { formatBdt, formatDisplayDate, formatKg } from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import { BangladeshLocationSelector } from "@/components/location/BangladeshLocationSelector";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { CropGrade, CropId, EquipmentNeed } from "@/types/demo";
import type { BdLocationSelection } from "@/types/geo";

export function HarvestPlannerView() {
  const {
    language,
    harvestDraft,
    updateHarvestDraft,
    resetHarvestDraft,
    selectedPlanId,
    selectPlan,
  } = useDemo();

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [unionLabel, setUnionLabel] = useState<string>("");
  const [showPlanPreview, setShowPlanPreview] = useState<boolean>(false);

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

  const handleSeePlan = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!Number.isFinite(harvestDraft.quantityKg) || harvestDraft.quantityKg < 50) {
      setErrorMsg(
        language === "bn"
          ? "অনুগ্রহ করে ন্যূনতম ৫০ কেজি আনুমানিক পরিমাণ লিখুন।"
          : "Please enter an estimated quantity of at least 50 kg."
      );
      return;
    }
    if (harvestDraft.quantityKg > 20000) {
      setErrorMsg(
        language === "bn"
          ? "নমুনার জন্য সর্বোচ্চ ২০,০০০ কেজি পর্যন্ত পরিমাণ দিন।"
          : "Enter a sample lot size up to 20,000 kg."
      );
      return;
    }
    if (!harvestDraft.locationSelection.districtId) {
      setErrorMsg(
        language === "bn"
          ? "অনুগ্রহ করে বিভাগ ও জেলা নির্বাচন করুন।"
          : "Please select a Division and District."
      );
      return;
    }
    if (!harvestDraft.earliestDate || !harvestDraft.latestDate) {
      setErrorMsg(
        language === "bn"
          ? "ফসল তোলার শুরুর ও শেষ তারিখ নির্বাচন করুন।"
          : "Select both start and end harvest dates."
      );
      return;
    }
    if (harvestDraft.latestDate < harvestDraft.earliestDate) {
      setErrorMsg(
        language === "bn"
          ? "শেষ তারিখ শুরুর তারিখের আগে হতে পারবে না।"
          : "End date cannot be earlier than start date."
      );
      return;
    }

    setShowPlanPreview(true);
    requestAnimationFrame(() => {
      document
        .getElementById("plan-preview-result")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const cropObj = CROP_OPTIONS.find((c) => c.id === harvestDraft.crop);
  const cropLabel = cropObj
    ? tText(cropObj.label, language)
    : harvestDraft.crop;

  const equipObj = EQUIPMENT_REQUIREMENT_OPTIONS.find(
    (o) => o.id === harvestDraft.equipmentRequirement
  );
  const equipLabel = equipObj
    ? tText(equipObj.label, language)
    : harvestDraft.equipmentRequirement;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <IllustrativeBanner compact />
          <h1 className="mt-2 text-2xl font-bold text-[#103B2A] sm:text-3xl">
            {tText(UI_COPY.harvestForm.pageTitle, language)}
          </h1>
          <p className="mt-1 text-sm text-[#4A6355]">
            {language === "bn"
              ? "ফসল, পরিমাণ, এলাকা ও সম্ভাব্য তারিখ দিয়ে বিক্রয়ের বিকল্প তুলনা দেখুন।"
              : "Enter crop, quantity, Bangladesh location, and harvest dates to see simple selling options."}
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
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#D7E2D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
            {language === "bn" ? "৫০০ কেজি টমেটো নমুনা" : "500 kg Tomato Sample"}
          </button>
          <button
            type="button"
            onClick={applyKapasiaPreset}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#D7E2D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
          >
            <Sprout className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
            {language === "bn" ? "কাপাসিয়া বেগুন নমুনা" : "Kapasia Brinjal Sample"}
          </button>
        </div>
      </div>

      {/* Single Simple Plan Making Form */}
      <form
        noValidate
        onSubmit={handleSeePlan}
        className="space-y-6 rounded-2xl border border-[#D7E2D8] bg-white p-5 shadow-xs sm:p-6"
      >
        {errorMsg ? (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        ) : null}

        {/* Crop, Quantity, Grade */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="crop-select"
              className="block text-xs font-semibold text-[#173326] sm:text-sm"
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
              className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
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
              className="block text-xs font-semibold text-[#173326] sm:text-sm"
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
                value={harvestDraft.quantityKg || ""}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  updateHarvestDraft({
                    quantityKg: Number.isFinite(val) ? val : 0,
                  });
                }}
                className="block min-h-[44px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3.5 py-2 pr-14 text-sm text-[#173326] tabular-nums focus-ring"
              />
              <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-semibold text-[#4A6355]">
                {language === "bn" ? "কেজি" : "kg"}
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="grade-select"
              className="block text-xs font-semibold text-[#173326] sm:text-sm"
            >
              {tText(UI_COPY.harvestForm.cropGrade, language)}
            </label>
            <select
              id="grade-select"
              name="grade"
              value={harvestDraft.grade}
              onChange={(e) =>
                updateHarvestDraft({ grade: e.target.value as CropGrade })
              }
              className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
            >
              {CROP_GRADES.map((g) => (
                <option key={g.id} value={g.id}>
                  {tText(g.label, language)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Bangladesh Location */}
        <div className="border-t border-[#E6ECE7] pt-5">
          <p className="mb-3 flex items-center gap-1.5 text-sm font-bold text-[#103B2A]">
            <MapPin className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
            {language === "bn" ? "এলাকা নির্বাচন করুন" : "Select Location"}
          </p>
          <BangladeshLocationSelector
            value={harvestDraft.locationSelection}
            onChange={handleLocationChange}
            language={language}
            showUnion
            showManualArea
          />
        </div>

        {/* Window & Equipment */}
        <div className="grid gap-4 border-t border-[#E6ECE7] pt-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="earliest-date"
              className="block text-xs font-semibold text-[#173326] sm:text-sm"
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
              className="block text-xs font-semibold text-[#173326] sm:text-sm"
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

          <div>
            <label
              htmlFor="equipment-req"
              className="block text-xs font-semibold text-[#173326] sm:text-sm"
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
              className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
            >
              {EQUIPMENT_REQUIREMENT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {tText(opt.label, language)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECE7] pt-4">
          <p className="text-xs text-[#4A6355]">
            {language === "bn"
              ? "পরিকল্পনা দেখতে নিচের বাটনে চাপ দিন।"
              : "Tap the button to view sample selling options."}
          </p>
          <button
            type="submit"
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#176B3A] px-6 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#103B2A] focus-ring"
          >
            {tText(UI_COPY.harvestForm.compareCta, language)}
          </button>
        </div>
      </form>

      {/* Inline Sample Plan Summary & Comparison (Shown after action) */}
      {showPlanPreview ? (
        <section
          id="plan-preview-result"
          aria-live="polite"
          className="scroll-mt-20 space-y-5 rounded-2xl border-2 border-[#9FD0B2] bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E6ECE7] pb-4">
            <div>
              <span className="inline-block rounded-md border border-[#E7C67A] bg-[#FEF6E6] px-2.5 py-0.5 text-xs font-semibold text-[#6E4B0A]">
                {tText(UI_COPY.banners.illustrativeDemo, language)}
              </span>
              <h2 className="mt-2 text-xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "আপনার ফসলের নমুনা পরিকল্পনা"
                  : "Your Sample Harvest Plan"}
              </h2>
              <p className="mt-0.5 text-sm text-[#4A6355] tabular-nums">
                {cropLabel} ({formatKg(harvestDraft.quantityKg, language)}) •{" "}
                {harvestDraft.upazila ? `${harvestDraft.upazila}, ` : ""}
                {harvestDraft.district}
                {unionLabel ? ` (${unionLabel})` : ""} •{" "}
                {formatDisplayDate(harvestDraft.earliestDate, language)} –{" "}
                {formatDisplayDate(harvestDraft.latestDate, language)} • {equipLabel}
              </p>
            </div>
          </div>

          {!harvestDraft.isDefaultGazipurScenario ? (
            <div
              role="note"
              className="flex items-start gap-2 rounded-xl border border-[#E7C67A] bg-[#FEF6E6] px-4 py-3 text-xs font-medium text-[#6E4B0A]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{tText(UI_COPY.harvestForm.presetNotice, language)}</span>
            </div>
          ) : null}

          {/* Simple Selling Option Comparison */}
          <div className="grid gap-4 md:grid-cols-3">
            {ILLUSTRATIVE_PLANS.map((plan) => {
              const isChosen = selectedPlanId === plan.id;
              return (
                <article
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-xl border p-4 ${
                    isChosen
                      ? "border-2 border-[#176B3A] bg-[#FAFDF9]"
                      : "border-[#D7E2D8] bg-[#F7F9F5]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#103B2A] px-2 py-0.5 text-xs font-bold text-white">
                        {plan.code}
                      </span>
                      <StatusBadge
                        state={plan.buyerState}
                        label={tText(plan.buyerStateLabel, language)}
                      />
                    </div>
                    <h3 className="mt-2.5 text-base font-bold text-[#103B2A]">
                      {tText(plan.title, language)}
                    </h3>
                    <p className="text-xs text-[#4A6355]">
                      {tText(plan.channel, language)}
                    </p>

                    <dl className="mt-3 space-y-1.5 border-t border-[#E2E8E2] pt-3 text-xs tabular-nums">
                      <div className="flex justify-between">
                        <dt className="text-[#4A6355]">
                          {tText(UI_COPY.plansPage.grossLabel, language)}
                        </dt>
                        <dd className="font-semibold text-[#103B2A]">
                          {formatBdt(plan.grossSale, language)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#4A6355]">
                          {language === "bn" ? "মোট খরচ" : "Harvest & Transport"}
                        </dt>
                        <dd className="text-[#7D5208]">
                          − {formatBdt(plan.totalExpense, language)}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-[#E2E8E2] pt-1.5 text-sm">
                        <dt className="font-bold text-[#103B2A]">
                          {tText(UI_COPY.plansPage.netLabel, language)}
                        </dt>
                        <dd className="font-bold text-[#176B3A]">
                          {formatBdt(plan.estimatedNet, language)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectPlan(plan.id)}
                    className={`mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors focus-ring ${
                      isChosen
                        ? "bg-[#103B2A] text-white"
                        : "border border-[#176B3A] bg-white text-[#176B3A] hover:bg-[#E6F4EC]"
                    }`}
                  >
                    {isChosen ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{tText(UI_COPY.common.selectedPlan, language)}</span>
                      </>
                    ) : (
                      <span>{tText(UI_COPY.common.selectPlan, language)}</span>
                    )}
                  </button>
                </article>
              );
            })}
          </div>

          {/* Single Small AI Insight (Sample) */}
          <div className="rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-4 text-xs sm:text-sm">
            <div className="flex items-start gap-2.5">
              <Lightbulb
                className="mt-0.5 h-4 w-4 shrink-0 text-[#176B3A]"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold text-[#103B2A]">
                  {language === "bn"
                    ? "AI পরামর্শ (নমুনা — লাইভ AI নয়)"
                    : "AI insight (sample — no live AI)"}
                </p>
                <p className="mt-1 leading-relaxed text-[#173326]">
                  {language === "bn"
                    ? `নমুনা হিসাবে প্ল্যান এ-তে নিট আয় ${formatBdt(ILLUSTRATIVE_PLANS[0].estimatedNet, "bn")} এবং স্থানীয় বাজারে প্ল্যান বি-তে ${formatBdt(ILLUSTRATIVE_PLANS[1].estimatedNet, "bn")} — পার্থক্য প্রায় ${formatBdt(PLAN_DIFFERENCE_BDT, "bn")}। তবে ফসল তোলার আগে ক্রেতার সম্মতি ও পিকআপ স্লট নিশ্চিত করা দরকার।`
                    : `In this illustrative example, Plan A nets ${formatBdt(ILLUSTRATIVE_PLANS[0].estimatedNet, "en")} versus ${formatBdt(ILLUSTRATIVE_PLANS[1].estimatedNet, "en")} locally — an illustrative ${formatBdt(PLAN_DIFFERENCE_BDT, "en")} difference, depending on pickup slot and buyer confirmation.`}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Next Links */}
          <div className="flex flex-wrap gap-3">
            <Link
              href="/demo/buyer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
            >
              <Handshake className="h-4 w-4" aria-hidden="true" />
              {tText(UI_COPY.nav.buyerOffers, language)}
            </Link>
            <Link
              href="/demo/equipment"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#D7E2D8] bg-white px-4 py-2 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
            >
              <Truck className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
              {tText(UI_COPY.nav.equipment, language)}
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
