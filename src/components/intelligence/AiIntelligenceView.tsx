"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GitBranch,
  Lightbulb,
  Scale,
  ShieldAlert,
  Sparkles,
  Tractor,
  Users,
  X,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import {
  EXPLAINABLE_AI_FACTORS,
  GROUP_SELLING_CLUSTER,
  GROUP_SELLING_TARGET,
} from "@/data/demo-crops";
import { DEMO_EQUIPMENT_ITEMS } from "@/data/demo-equipment";
import { CROP_OPTIONS } from "@/data/demo-harvests";
import {
  ILLUSTRATIVE_PLANS,
  PLAN_DIFFERENCE_BDT,
  SAMPLE_RECOMMENDATION_EXPLANATION,
} from "@/data/demo-plans";
import { formatBdt, formatDisplayDate, formatKg } from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type {
  EquipmentCalendarSlot,
  EquipmentItem,
  SlotStatus,
} from "@/types/demo";

const NetReturnChart = dynamic(
  () =>
    import("@/components/charts/NetReturnChart").then(
      (mod) => mod.NetReturnChart
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-72 w-full items-center justify-center rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] text-xs font-medium text-[#4A6355]">
        Loading chart…
      </div>
    ),
  }
);

type ModuleTab = "all" | "harvest" | "fairprice" | "group" | "equipment";

export function AiIntelligenceView() {
  const {
    language,
    harvestDraft,
    selectedPlanId,
    selectPlan,
    requestedEquipmentSlots,
    requestEquipmentSlot,
  } = useDemo();

  const [activeTab, setActiveTab] = useState<ModuleTab>("all");
  const [evidenceOpen, setEvidenceOpen] = useState(true);
  const [activeFactorId, setActiveFactorId] = useState<string>(
    EXPLAINABLE_AI_FACTORS[0].id
  );
  const [selectedEquipId, setSelectedEquipId] = useState<string>(
    DEMO_EQUIPMENT_ITEMS[0].id
  );
  const [modalSlot, setModalSlot] = useState<{
    equipment: EquipmentItem;
    slot: EquipmentCalendarSlot;
  } | null>(null);
  const [bookingMessage, setBookingMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!modalSlot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalSlot(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalSlot]);

  const cropObj = CROP_OPTIONS.find((c) => c.id === harvestDraft.crop);
  const cropName = cropObj ? tText(cropObj.label, language) : harvestDraft.crop;
  const activeFactor =
    EXPLAINABLE_AI_FACTORS.find((f) => f.id === activeFactorId) ??
    EXPLAINABLE_AI_FACTORS[0];
  const activeEquip =
    DEMO_EQUIPMENT_ITEMS.find((e) => e.id === selectedEquipId) ??
    DEMO_EQUIPMENT_ITEMS[0];

  const resolveSlotStatus = (
    equipmentId: string,
    slot: EquipmentCalendarSlot
  ): SlotStatus => {
    const requested = requestedEquipmentSlots[equipmentId] ?? [];
    return requested.includes(slot.date) ? "requested" : slot.status;
  };

  const showModule = (mod: Exclude<ModuleTab, "all">) =>
    activeTab === "all" || activeTab === mod;

  const planA = ILLUSTRATIVE_PLANS[0];
  const planB = ILLUSTRATIVE_PLANS[1];

  return (
    <div className="space-y-8">
      <IllustrativeBanner />

      {/* Header */}
      <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C67A] bg-[#FEF6E6] px-3 py-1 text-xs font-semibold text-[#6E4B0A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {tText(UI_COPY.banners.illustrativeDemo, language)}
            </span>
            <h1 className="mt-3 text-2xl font-bold text-[#103B2A] sm:text-3xl">
              {language === "bn"
                ? "নমুনা ফসল ও বাজার বিশ্লেষণ"
                : "Sample Crop & Return Preview"}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4A6355] sm:text-base">
              {language === "bn"
                ? "খরচ বাদ দিয়ে সম্ভাব্য নিট আয় ও যন্ত্রপাতির সময়সূচির নমুনা তুলনা।"
                : "Illustrative net return comparison after harvest and transport expenses."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/demo/harvest"
              className="inline-flex min-h-[40px] items-center rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-4 py-2 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
            >
              {language === "bn" ? "ফসল পরিকল্পনা" : "Plan Making"}
            </Link>
            <Link
              href="/dashboard/farmer"
              className="inline-flex min-h-[40px] items-center rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
            >
              {tText(UI_COPY.nav.farmerDashboard, language)}
            </Link>
          </div>
        </div>

        {/* Module Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap gap-2 border-t border-[#E6ECE7] pt-4"
          role="tablist"
          aria-label="AI Intelligence modules"
        >
          {(
            [
              { id: "all", en: "All 4 Modules", bn: "সকল ৪টি মডিউল" },
              { id: "harvest", en: "A. Harvest Intelligence", bn: "ক. ফসল সময়" },
              { id: "fairprice", en: "B. FairPrice & Net", bn: "খ. ন্যায্যমূল্য ও নিট" },
              { id: "group", en: "C. Group Selling", bn: "গ. যৌথ বিক্রয়" },
              { id: "equipment", en: "D. Equipment Slots", bn: "ঘ. যন্ত্রপাতি" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors focus-ring ${
                activeTab === tab.id
                  ? "bg-[#103B2A] text-white"
                  : "border border-[#D7E2D8] bg-[#F7F9F5] text-[#173326] hover:bg-[#E6F4EC]"
              }`}
            >
              {language === "bn" ? tab.bn : tab.en}
            </button>
          ))}
        </div>

        {!harvestDraft.isDefaultGazipurScenario ? (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-xl border border-[#E7C67A] bg-[#FEF6E6] px-4 py-3 text-xs font-medium text-[#6E4B0A]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{tText(UI_COPY.harvestForm.presetNotice, language)}</span>
          </div>
        ) : null}
      </div>

      {/* MODULE A — HARVEST INTELLIGENCE */}
      {showModule("harvest") ? (
        <section
          aria-labelledby="module-a-heading"
          className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6ECE7] pb-4">
            <div>
              <span className="text-xs font-bold text-[#176B3A]">
                MODULE A • {tText(UI_COPY.banners.illustrativeDemo, language)}
              </span>
              <h2 id="module-a-heading" className="mt-1 text-xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "ফসল তোলার প্রস্তুতি ও সময় সমন্বয় টাইমলাইন"
                  : "Harvest Intelligence — Readiness & Window Alignment"}
              </h2>
            </div>
            <StatusBadge
              state="tentative"
              label={
                language === "bn"
                  ? "সময়সূচি যাচাই বাকি"
                  : "Window Overlap • Slot Pending"
              }
            />
          </div>

          <dl className="mt-5 grid gap-3 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <dt className="text-[11px] font-semibold text-[#4A6355]">Crop</dt>
              <dd className="text-sm font-bold text-[#103B2A]">
                {cropName} ({harvestDraft.grade})
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold text-[#4A6355]">Location</dt>
              <dd className="text-sm font-bold text-[#103B2A]">
                {harvestDraft.upazila}, {harvestDraft.district}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold text-[#4A6355]">Quantity</dt>
              <dd className="text-sm font-bold text-[#103B2A] tabular-nums">
                {formatKg(harvestDraft.quantityKg, language)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold text-[#4A6355]">
                Farmer Harvest Window
              </dt>
              <dd className="text-sm font-bold text-[#103B2A] tabular-nums">
                {formatDisplayDate(harvestDraft.earliestDate, language)} –{" "}
                {formatDisplayDate(harvestDraft.latestDate, language)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold text-[#4A6355]">
                Equipment Requirement
              </dt>
              <dd className="text-sm font-bold text-[#103B2A]">
                {harvestDraft.equipmentRequirement}
              </dd>
            </div>
          </dl>

          {/* Horizontal Alignment Timeline */}
          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold text-[#4A6355]">
              {language === "bn"
                ? "ডিসেম্বর ২০২৬ অনুভূমিক সমন্বয় টাইমলাইন (নমুনা)"
                : "Horizontal Coordination Timeline — December 2026 (Illustrative)"}
            </p>
            <div className="overflow-x-auto">
              <div className="min-w-[600px] space-y-2.5 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 text-xs">
                <div className="grid grid-cols-7 gap-2 border-b border-[#D7E2D8] pb-2 text-center font-semibold text-[#4A6355]">
                  <span>13 Dec</span>
                  <span>14 Dec</span>
                  <span>15 Dec</span>
                  <span>16 Dec</span>
                  <span>17 Dec</span>
                  <span>18 Dec</span>
                  <span>19 Dec</span>
                </div>
                <div className="grid grid-cols-7 items-center gap-2">
                  <div className="col-span-1 text-[11px] text-[#6B7F72]">Pre-cut</div>
                  <div className="col-span-5 rounded-lg bg-[#176B3A] px-3 py-2 font-semibold text-white">
                    {language === "bn"
                      ? "কৃষকের পছন্দ: ১৪–১৮ ডিসেম্বর (৫০০ কেজি টমেটো)"
                      : "Farmer Preferred Harvest Window (14–18 Dec)"}
                  </div>
                  <div className="col-span-1" />
                </div>
                <div className="grid grid-cols-7 items-center gap-2">
                  <div className="col-span-2" />
                  <div className="col-span-2 rounded-lg bg-[#65A66F] px-3 py-2 font-semibold text-[#103B2A]">
                    {language === "bn"
                      ? "ক্রেতা সংগ্রহ: ১৫–১৬ ডিসেম্বর"
                      : "Buyer Collection Window (15–16 Dec)"}
                  </div>
                  <div className="col-span-3" />
                </div>
                <div className="grid grid-cols-7 items-center gap-2">
                  <div className="col-span-2" />
                  <div className="col-span-1 rounded-lg border border-[#E7C67A] bg-[#FEF6E6] px-2 py-2 text-center font-semibold text-[#6E4B0A]">
                    {language === "bn" ? "সম্ভাব্য স্লট" : "Tentative Slot"}
                  </div>
                  <div className="col-span-1 rounded-lg bg-[#E6F4EC] border border-[#9FD0B2] px-2 py-2 text-center font-semibold text-[#103B2A]">
                    {language === "bn" ? "খালি" : "Open"}
                  </div>
                  <div className="col-span-3" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#E7C67A] bg-[#FEF6E6] p-4 text-sm text-[#6E4B0A]">
            <strong className="text-[#103B2A]">
              {language === "bn"
                ? "স্ক্রিপ্টেড নমুনা ব্যাখ্যা:"
                : "Scripted Sample Explanation:"}
            </strong>{" "}
            {language === "bn"
              ? "কৃষকের পছন্দের ফসল তোলার সময় একটি সম্ভাব্য ক্রেতার সংগ্রহ সময়ের সাথে মিলেছে। তবে যন্ত্রপাতির প্রাপ্যতা এখনো নিশ্চিত করা প্রয়োজন।"
              : "The farmer's preferred harvest period overlaps with a possible buyer collection window. Equipment availability still requires confirmation."}
          </div>
        </section>
      ) : null}

      {/* MODULE B — FAIRPRICE AND NET RETURN INTELLIGENCE */}
      {showModule("fairprice") ? (
        <section
          aria-labelledby="module-b-heading"
          className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6ECE7] pb-4">
            <div>
              <span className="text-xs font-bold text-[#176B3A]">
                MODULE B • {tText(UI_COPY.banners.illustrativeDemo, language)}
              </span>
              <h2 id="module-b-heading" className="mt-1 text-xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "ন্যায্যমূল্য ও আনুমানিক নিট আয় তুলনা"
                  : "FairPrice & Net Return Intelligence"}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C67A] bg-[#FEF6E6] px-3 py-1 text-xs font-semibold text-[#6E4B0A] tabular-nums">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              {language === "bn"
                ? `আনুমানিক নিট পার্থক্য: ${formatBdt(PLAN_DIFFERENCE_BDT, language)}`
                : `Illustrative net difference: ${formatBdt(PLAN_DIFFERENCE_BDT, language)}`}
            </span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {[planA, planB].map((plan) => {
                const isSelected = selectedPlanId === plan.id;
                return (
                  <div
                    key={plan.id}
                    className={`flex flex-col justify-between rounded-2xl border p-5 ${
                      isSelected
                        ? "border-2 border-[#176B3A] bg-[#F7F9F5]"
                        : "border-[#D7E2D8] bg-[#F7F9F5]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-[#103B2A] px-2.5 py-0.5 text-xs font-bold text-white">
                          {plan.code}
                        </span>
                        <span className="text-[11px] font-semibold text-[#4A6355]">
                          500 kg Tomato
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-lg font-bold text-[#103B2A]">
                        {tText(plan.title, language)}
                      </h3>

                      <div className="mt-4 rounded-xl border border-[#D7E2D8] bg-white p-3.5 tabular-nums">
                        <p className="text-xs text-[#4A6355]">
                          {tText(UI_COPY.plansPage.netLabel, language)}
                        </p>
                        <div className="mt-1 flex items-baseline justify-between">
                          <span className="text-2xl font-bold text-[#176B3A]">
                            {formatBdt(plan.estimatedNet, language)}
                          </span>
                          <span className="text-xs font-semibold text-[#173326]">
                            {formatBdt(plan.indicativePricePerKg, language)}/kg
                          </span>
                        </div>
                      </div>

                      <dl className="mt-4 space-y-1.5 text-xs tabular-nums">
                        <div className="flex justify-between">
                          <dt className="text-[#4A6355]">Gross Sale</dt>
                          <dd className="font-semibold text-[#103B2A]">
                            {formatBdt(plan.grossSale, language)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-[#4A6355]">
                            Known Harvest + Transport
                          </dt>
                          <dd className="font-semibold text-[#7D5208]">
                            − {formatBdt(plan.totalExpense, language)}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-4 space-y-2 border-t border-[#D7E2D8] pt-3 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#4A6355]">Buyer:</span>
                          <StatusBadge
                            state={plan.buyerState}
                            label={tText(plan.buyerStateLabel, language)}
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#4A6355]">Equipment:</span>
                          <StatusBadge
                            state={plan.equipmentState}
                            label={tText(plan.equipmentStateLabel, language)}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectPlan(plan.id)}
                      className="mt-5 min-h-[42px] w-full rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                    >
                      {isSelected
                        ? tText(UI_COPY.common.selectedPlan, language)
                        : `${tText(UI_COPY.common.selectPlan, language)} (${plan.code})`}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Chart + Evidence */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-[#D7E2D8] bg-[#F7F9F5] p-4">
                <NetReturnChart plans={[planA, planB]} language={language} />
              </div>

              <div className="rounded-xl border border-[#D7E2D8] bg-white p-4">
                <button
                  type="button"
                  onClick={() => setEvidenceOpen((prev) => !prev)}
                  aria-expanded={evidenceOpen}
                  className="flex w-full items-center justify-between text-left text-xs font-bold text-[#103B2A] focus-ring rounded"
                >
                  <span>
                    {language === "bn"
                      ? "উদাহরণ প্রমাণ ও অনিশ্চয়তা প্যানেল"
                      : "Expandable Evidence & Risk Panel (Not Guaranteed)"}
                  </span>
                  {evidenceOpen ? (
                    <ChevronUp className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
                  )}
                </button>
                {evidenceOpen ? (
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4A6355]">
                    {tText(SAMPLE_RECOMMENDATION_EXPLANATION, language)} Neither
                    option is automatically guaranteed by live AI; arithmetic uses
                    static sample figures (17,500 − 2,800 = 14,700 vs. 15,500 −
                    1,500 = 14,000).
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* MODULE C — GROUP SELLING INTELLIGENCE */}
      {showModule("group") ? (
        <section
          aria-labelledby="module-c-heading"
          className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6ECE7] pb-4">
            <div>
              <span className="text-xs font-bold text-[#176B3A]">
                MODULE C • {tText(UI_COPY.banners.illustrativeDemo, language)}
              </span>
              <h2 id="module-c-heading" className="mt-1 text-xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "সমবায় যৌথ বিক্রয় ইন্টেলিজেন্স (ধারণা প্রিভিউ)"
                  : "Group Selling Intelligence — Cooperative Supply Aggregation"}
              </h2>
            </div>
            <StatusBadge
              state="illustrative"
              label={
                language === "bn"
                  ? "পরিমাণ ম্যাচিং ধারণা প্রিভিউ"
                  : "Quantity Matching Concept Preview"
              }
            />
          </div>

          {/* Network Visualization: Farmers -> Cooperative Collection -> Buyer */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-5">
              {GROUP_SELLING_CLUSTER.map((lot) => (
                <div
                  key={lot.id}
                  className="flex items-center justify-between rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-3.5"
                >
                  <div>
                    <p className="text-xs font-bold text-[#176B3A]">
                      {lot.farmerCode} • {tText(lot.location, language)}
                    </p>
                    <p className="text-sm font-bold text-[#103B2A]">
                      {tText(lot.farmerName, language)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-bold text-[#103B2A] tabular-nums">
                      {formatKg(lot.quantityKg, language)}
                    </p>
                    <StatusBadge
                      state={lot.consentStatus === "confirmed" ? "confirmed" : "pending"}
                      label={lot.consentStatus === "confirmed" ? "Consent" : "Pending"}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-[#9FD0B2] bg-[#E6F4EC] p-5 text-center lg:col-span-3">
              <Users className="h-7 w-7 text-[#176B3A]" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-[#176B3A]">
                Cooperative Collection
              </p>
              <p className="mt-1 text-2xl font-bold text-[#103B2A] tabular-nums">
                {formatKg(GROUP_SELLING_TARGET.combinedSupplyKg, language)}
              </p>
              <p className="mt-1 text-xs text-[#173326]">
                {tText(GROUP_SELLING_TARGET.collectionHub, language)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D7E2D8] bg-[#103B2A] p-5 text-white lg:col-span-4">
              <p className="text-xs font-semibold text-[#D9A441]">
                Example Buyer Demand Threshold
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums">
                {formatKg(GROUP_SELLING_TARGET.exampleBuyerDemandKg, language)}
              </p>
              <p className="mt-1 text-sm font-medium text-[#DCE8DF]">
                {tText(GROUP_SELLING_TARGET.buyerName, language)}
              </p>
              <p className="mt-3 border-t border-white/15 pt-3 text-xs leading-relaxed text-[#C6D8CB]">
                {tText(GROUP_SELLING_TARGET.narrative, language)}
              </p>
            </div>
          </div>

          {/* 7 Coordination Factors */}
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-[#103B2A]">
              {language === "bn" ? "বিবেচিত ৭টি শর্ত:" : "Factors considered:"}
            </span>
            {[
              "Available quantities",
              "Harvest windows",
              "Crop quality",
              "Geographic proximity",
              "Farmer consent",
              "Buyer demand",
              "Collection capacity",
            ].map((factor) => (
              <span
                key={factor}
                className="rounded-full border border-[#D7E2D8] bg-[#F7F9F5] px-3 py-1 font-medium text-[#173326]"
              >
                {factor}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {/* MODULE D — EQUIPMENT COORDINATION INTELLIGENCE */}
      {showModule("equipment") ? (
        <section
          aria-labelledby="module-d-heading"
          className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6ECE7] pb-4">
            <div>
              <span className="text-xs font-bold text-[#176B3A]">
                MODULE D • {tText(UI_COPY.banners.illustrativeDemo, language)}
              </span>
              <h2 id="module-d-heading" className="mt-1 text-xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "যন্ত্রপাতি সমন্বয় ও স্লট ক্যালেন্ডার"
                  : "Equipment Coordination Intelligence"}
              </h2>
            </div>
            <Link
              href="/demo/equipment"
              className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
            >
              {language === "bn"
                ? "পূর্ণ যন্ত্রপাতি ওয়ার্কস্পেস খুলুন"
                : "Open Full Equipment Workspace"}
            </Link>
          </div>

          {bookingMessage ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-4 flex items-center gap-2 rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-3.5 text-xs font-medium text-[#103B2A]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#176B3A]" aria-hidden="true" />
              <span>{bookingMessage}</span>
            </div>
          ) : null}

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_EQUIPMENT_ITEMS.map((eq) => {
              const selected = eq.id === activeEquip.id;
              return (
                <button
                  key={eq.id}
                  type="button"
                  onClick={() => setSelectedEquipId(eq.id)}
                  aria-pressed={selected}
                  className={`rounded-xl border p-4 text-left transition-colors focus-ring ${
                    selected
                      ? "border-2 border-[#176B3A] bg-[#E6F4EC]"
                      : "border-[#D7E2D8] bg-[#F7F9F5] hover:bg-white"
                  }`}
                >
                  <span className="text-[11px] font-bold text-[#176B3A]">
                    {tText(eq.typeLabel, language)}
                  </span>
                  <p className="mt-1 text-sm font-bold text-[#103B2A]">
                    {tText(eq.name, language)}
                  </p>
                  <p className="mt-1 text-xs text-[#4A6355] tabular-nums">
                    {formatBdt(eq.illustrativeRateBdt, language)} •{" "}
                    {tText(eq.rateUnit, language)}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 text-sm font-bold text-[#103B2A]">
                <Calendar className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
                {tText(activeEquip.name, language)} —{" "}
                {language === "bn" ? "খালি তারিখে ক্লিক করুন" : "Click an Available slot"}
              </p>
              <span className="text-xs text-[#4A6355]">
                Demo preview only — no persistent booking
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {activeEquip.calendarSlots.map((slot) => {
                const eff = resolveSlotStatus(activeEquip.id, slot);
                const clickable = eff === "available";
                return (
                  <button
                    key={slot.date}
                    type="button"
                    disabled={!clickable}
                    onClick={() =>
                      clickable && setModalSlot({ equipment: activeEquip, slot })
                    }
                    className={`rounded-xl border p-3 text-left text-xs transition-colors focus-ring ${
                      eff === "available"
                        ? "border-[#9FD0B2] bg-white text-[#103B2A] hover:border-[#176B3A] hover:bg-[#E6F4EC] cursor-pointer"
                        : eff === "requested"
                          ? "border-[#E7C67A] bg-[#FEF6E6] text-[#6E4B0A]"
                          : eff === "confirmed"
                            ? "border-[#176B3A] bg-[#176B3A] text-white"
                            : "border-[#E2E6E3] bg-[#EFEFEF] text-[#7A887E]"
                    }`}
                  >
                    <p className="font-bold tabular-nums">
                      {slot.dayNum} {slot.monthShort}
                    </p>
                    <p className="mt-1 text-[11px]">{tText(slot.windowLabel, language)}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* PART 7 — EXPLAINABLE AI EXPERIENCE & PLANNED AI ARCHITECTURE */}
      <section
        aria-labelledby="explainable-ai-heading"
        className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6ECE7] pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#176B3A]">
              <Lightbulb className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
              EXPLAINABLE AI CONCEPT •{" "}
              {tText(UI_COPY.banners.illustrativeDemo, language)}
            </span>
            <h2 id="explainable-ai-heading" className="mt-1 text-xl font-bold text-[#103B2A]">
              {language === "bn"
                ? "ব্যাখ্যাযোগ্য এআই সিদ্ধান্ত প্রবাহ"
                : "Explainable AI Decision Flow"}
            </h2>
          </div>
        </div>

        {/* 5-Stage Pipeline */}
        <div className="mt-5 grid gap-3 sm:grid-cols-5">
          {[
            {
              stage: "1. Farmer Input",
              detail: "500 kg Tomato • Gazipur • 14–18 Dec • Grade A",
            },
            {
              stage: "2. Available Evidence",
              detail: "Market observations, buyer offers, BDT 2,800 vs 1,500 costs",
            },
            {
              stage: "3. Constraints",
              detail: "1,200 kg min order, tentative mini-pickup slot",
            },
            {
              stage: "4. Proposed Plan",
              detail: "Plan A (BDT 14,700) vs Plan B (BDT 14,000)",
            },
            {
              stage: "5. Farmer Confirmation",
              detail: "Human-in-the-loop confirms buyer & slot",
            },
          ].map((node) => (
            <div
              key={node.stage}
              className="rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-3.5"
            >
              <p className="text-xs font-bold text-[#176B3A]">{node.stage}</p>
              <p className="mt-1 text-xs text-[#173326]">{node.detail}</p>
            </div>
          ))}
        </div>

        {/* Interactive Clickable Factors */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-6">
            <p className="text-xs font-semibold text-[#4A6355]">
              {language === "bn"
                ? "প্রতিটি উপাদান কেন গুরুত্বপূর্ণ তা জানতে ক্লিক করুন:"
                : "Click any evidence or constraint factor to inspect why it matters:"}
            </p>
            {EXPLAINABLE_AI_FACTORS.map((factor) => {
              const active = factor.id === activeFactor.id;
              return (
                <button
                  key={factor.id}
                  type="button"
                  onClick={() => setActiveFactorId(factor.id)}
                  aria-pressed={active}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-xs transition-colors focus-ring ${
                    active
                      ? "border-[#176B3A] bg-[#E6F4EC] font-semibold text-[#103B2A]"
                      : "border-[#D7E2D8] bg-[#F7F9F5] text-[#173326] hover:bg-white"
                  }`}
                >
                  <span>{tText(factor.title, language)}</span>
                  <span className="shrink-0 rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-[#176B3A] border border-[#D7E2D8]">
                    {factor.stage === "evidence" ? "Evidence" : "Constraint"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#9FD0B2] bg-[#F7F9F5] p-5 lg:col-span-6">
            <div>
              <span className="text-xs font-bold text-[#176B3A]">
                {activeFactor.stage === "evidence"
                  ? "Available Evidence Detail"
                  : "Coordination Constraint Detail"}
              </span>
              <h3 className="mt-1 text-lg font-bold text-[#103B2A]">
                {tText(activeFactor.title, language)}
              </h3>
              <p className="mt-2 rounded-lg border border-[#D7E2D8] bg-white p-3 text-xs font-medium text-[#173326]">
                {tText(activeFactor.summary, language)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4A6355]">
                <strong className="text-[#103B2A]">Why it matters:</strong>{" "}
                {tText(activeFactor.whyItMatters, language)}
              </p>
            </div>

            <blockquote className="mt-4 rounded-xl border border-[#E7C67A] bg-[#FEF6E6] p-3.5 text-xs font-medium text-[#6E4B0A]">
              “Plan A illustrates a higher estimated net return, but the farmer
              should confirm buyer demand and equipment availability before
              committing.”
            </blockquote>
          </div>
        </div>

        {/* Planned AI Architecture Visualization */}
        <div className="mt-8 rounded-2xl border border-[#D7E2D8] bg-[#103B2A] p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-[#D9A441]" aria-hidden="true" />
              <h3 className="text-base font-bold text-white">
                Planned AI Architecture — Conceptual Production Roadmap
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-[#D9A441]">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              Architecture Documentation Only
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            {[
              {
                layer: "1. Validated Data Layer",
                desc: "Verified crop calendars, district/upazila market observations, buyer orders & equipment slots.",
              },
              {
                layer: "2. Constraint & Feasibility Engine",
                desc: "Checks min volume, harvest overlap, geographic distance & slot conflicts deterministically.",
              },
              {
                layer: "3. Transparent Net Calculator",
                desc: "Computes gross, harvest labor, crate & pickup expenses with explicit uncertainty bounds.",
              },
              {
                layer: "4. Grounded Bangla/English Explainer",
                desc: "Translates deterministic plans into plain farmer-friendly explanations without hallucinated prices.",
              },
            ].map((block) => (
              <div
                key={block.layer}
                className="rounded-xl border border-white/15 bg-white/10 p-4"
              >
                <p className="text-xs font-bold text-[#D9A441]">{block.layer}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#DCE8DF]">
                  {block.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Booking Preview Modal */}
      {modalSlot ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-equip-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Tractor className="h-5 w-5 text-[#176B3A]" aria-hidden="true" />
                <h3 id="ai-equip-modal-title" className="text-base font-bold text-[#103B2A]">
                  Sample Equipment Slot Request
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalSlot(null)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-[#4A6355] hover:bg-[#F7F9F5] focus-ring"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-xs text-[#4A6355]">
              {tText(modalSlot.equipment.name, language)} •{" "}
              {formatDisplayDate(modalSlot.slot.date, language)} (
              {tText(modalSlot.slot.windowLabel, language)})
            </p>
            <p className="mt-2 rounded-lg border border-[#E7C67A] bg-[#FEF6E6] p-3 text-xs text-[#6E4B0A]">
              Demo disclaimer: Submitting updates client-side preview state only;
              no real equipment booking is created.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalSlot(null)}
                className="min-h-[40px] rounded-xl border border-[#D7E2D8] px-4 py-2 text-xs font-semibold text-[#173326] focus-ring"
              >
                {tText(UI_COPY.common.close, language)}
              </button>
              <button
                type="button"
                onClick={() => {
                  requestEquipmentSlot(
                    modalSlot.equipment.id,
                    modalSlot.slot.date
                  );
                  setBookingMessage(
                    `Simulated request recorded for ${tText(modalSlot.equipment.name, language)} on ${formatDisplayDate(modalSlot.slot.date, language)}.`
                  );
                  setModalSlot(null);
                }}
                className="min-h-[40px] rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
              >
                {tText(UI_COPY.common.requestSlot, language)}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
