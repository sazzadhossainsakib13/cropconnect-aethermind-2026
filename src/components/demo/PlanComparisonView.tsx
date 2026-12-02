"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Handshake,
  Lightbulb,
  Scale,
  Truck,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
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

export function PlanComparisonView() {
  const {
    language,
    harvestDraft,
    selectedPlanId,
    selectPlan,
    setGuidedStep,
  } = useDemo();
  const [explanationOpen, setExplanationOpen] = useState(true);

  const cropObj = CROP_OPTIONS.find((c) => c.id === harvestDraft.crop);
  const cropName = cropObj ? tText(cropObj.label, language) : harvestDraft.crop;

  const selectedPlanObj = ILLUSTRATIVE_PLANS.find(
    (p) => p.id === selectedPlanId
  );

  const handleSelectPlan = (planId: "plan-a" | "plan-b" | "plan-c") => {
    selectPlan(planId);
    setGuidedStep(4);
  };

  return (
    <div className="space-y-6">
      <IllustrativeBanner />

      {/* Header + 15-second Headline */}
      <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF6E6] px-3 py-1 text-xs font-semibold text-[#6E4B0A] border border-[#E7C67A]">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              {tText(UI_COPY.plansPage.illustrativeDiff, language)}
            </span>
            <h1 className="mt-3 text-2xl font-bold text-[#103B2A] sm:text-4xl">
              {tText(UI_COPY.plansPage.headline, language)}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#4A6355] sm:text-base">
              {tText(UI_COPY.plansPage.subheadline, language)}
            </p>
          </div>

          <Link
            href="/demo/harvest"
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-4 py-2 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
          >
            {tText(UI_COPY.common.edit, language)}
          </Link>
        </div>

        {/* Harvest Summary Strip */}
        <dl className="mt-6 grid gap-3 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <dt className="text-[11px] font-semibold text-[#4A6355]">
              {tText(UI_COPY.harvestForm.selectCrop, language)}
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-[#103B2A]">
              {cropName} ({harvestDraft.grade})
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold text-[#4A6355]">
              {tText(UI_COPY.harvestForm.estimatedQty, language)}
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-[#103B2A] tabular-nums">
              {formatKg(harvestDraft.quantityKg, language)}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold text-[#4A6355]">
              {tText(UI_COPY.harvestForm.district, language)}
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-[#103B2A]">
              {harvestDraft.upazila}, {harvestDraft.district}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold text-[#4A6355]">
              {tText(UI_COPY.farmerDashboard.harvestWindow, language)}
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-[#103B2A] tabular-nums">
              {formatDisplayDate(harvestDraft.earliestDate, language)} –{" "}
              {formatDisplayDate(harvestDraft.latestDate, language)}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold text-[#4A6355]">
              {tText(UI_COPY.harvestForm.equipmentReq, language)}
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-[#103B2A]">
              {harvestDraft.equipmentRequirement}
            </dd>
          </div>
        </dl>

        {!harvestDraft.isDefaultGazipurScenario ? (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-xl border border-[#E7C67A] bg-[#FEF6E6] px-4 py-2.5 text-xs font-medium text-[#6E4B0A]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{tText(UI_COPY.harvestForm.presetNotice, language)}</span>
          </div>
        ) : null}
      </div>

      {/* Selected Plan Confirmation State (Temporary UI State) */}
      {selectedPlanObj ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col gap-4 rounded-2xl border-2 border-[#176B3A] bg-[#E6F4EC] p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-[#176B3A]"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-bold text-[#103B2A]">
                {language === "bn"
                  ? `${selectedPlanObj.code} (${tText(selectedPlanObj.title, language)}) নির্বাচিত হয়েছে — অস্থায়ী ডেমো অবস্থা`
                  : `${selectedPlanObj.code} — ${tText(selectedPlanObj.title, language)} selected (Temporary Demo State)`}
              </p>
              <p className="mt-0.5 text-xs text-[#173326] tabular-nums">
                {language === "bn"
                  ? `আনুমানিক নিট আয়: ${formatBdt(selectedPlanObj.estimatedNet, language)}। পরবর্তী ধাপে ক্রেতার প্রস্তাব ও যন্ত্রপাতি স্লট পর্যালোচনা করুন।`
                  : `Estimated net: ${formatBdt(selectedPlanObj.estimatedNet, language)}. Continue to confirm the sample buyer offer and equipment slot.`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/demo/buyer"
              onClick={() => setGuidedStep(5)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
            >
              <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
              {language === "bn" ? "ক্রেতার প্রস্তাব দেখুন" : "Review Buyer Offer"}
            </Link>
            <Link
              href="/demo/equipment"
              onClick={() => setGuidedStep(6)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#176B3A] bg-white px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#F7F9F5] focus-ring"
            >
              <Truck className="h-3.5 w-3.5" aria-hidden="true" />
              {language === "bn" ? "যন্ত্রপাতি স্লট দেখুন" : "Check Equipment Slot"}
            </Link>
          </div>
        </div>
      ) : null}

      {/* Side-by-Side Sample Plan Cards */}
      <section aria-label="Sample selling plan comparison cards">
        <div className="grid gap-6 lg:grid-cols-3">
          {ILLUSTRATIVE_PLANS.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition-shadow ${
                  isSelected
                    ? "border-2 border-[#176B3A] ring-2 ring-[#176B3A]/15"
                    : plan.isHighlighted
                      ? "border-[#9FD0B2]"
                      : "border-[#D7E2D8]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#103B2A] px-2.5 py-1 text-xs font-bold text-white">
                      {plan.code}
                    </span>
                    <span className="text-[11px] font-semibold text-[#4A6355]">
                      {language === "bn"
                        ? "কাল্পনিক উদাহরণ"
                        : "Hypothetical Sample"}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-[#103B2A]">
                    {tText(plan.title, language)}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#4A6355]">
                    {tText(plan.channel, language)}
                  </p>

                  {/* Net Return Hero Number */}
                  <div className="mt-5 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4">
                    <p className="text-xs font-semibold text-[#4A6355]">
                      {tText(UI_COPY.plansPage.netLabel, language)}
                    </p>
                    <div className="mt-1 flex items-baseline justify-between gap-2">
                      <p className="text-3xl font-bold text-[#176B3A] tabular-nums">
                        {formatBdt(plan.estimatedNet, language)}
                      </p>
                      <span className="text-xs font-semibold text-[#173326] tabular-nums">
                        {formatBdt(plan.indicativePricePerKg, language)}/kg
                      </span>
                    </div>
                    {plan.id === "plan-a" ? (
                      <p className="mt-1 text-xs font-semibold text-[#6E4B0A] tabular-nums">
                        {language === "bn"
                          ? `প্ল্যান বি-র চেয়ে +${formatBdt(PLAN_DIFFERENCE_BDT, language)} বেশি`
                          : `+${formatBdt(PLAN_DIFFERENCE_BDT, language)} vs Plan B (illustrative)`}
                      </p>
                    ) : null}
                  </div>

                  {/* Expense Breakdown */}
                  <dl className="mt-4 space-y-2 text-sm tabular-nums">
                    <div className="flex items-center justify-between">
                      <dt className="text-[#4A6355]">
                        {language === "bn" ? "নমুনা পরিমাণ" : "Sample Lot"}
                      </dt>
                      <dd className="font-semibold text-[#103B2A]">
                        {formatKg(plan.quantityKg, language)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#4A6355]">
                        {tText(UI_COPY.plansPage.grossLabel, language)}
                      </dt>
                      <dd className="font-semibold text-[#103B2A]">
                        {formatBdt(plan.grossSale, language)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#4A6355]">
                        {tText(UI_COPY.plansPage.harvestCostLabel, language)}
                      </dt>
                      <dd className="text-[#7D5208]">
                        − {formatBdt(plan.harvestCost, language)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#4A6355]">
                        {tText(UI_COPY.plansPage.transportCostLabel, language)}
                      </dt>
                      <dd className="text-[#7D5208]">
                        − {formatBdt(plan.transportCost, language)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#E6ECE7] pt-2">
                      <dt className="font-semibold text-[#173326]">
                        {language === "bn"
                          ? "মোট তোলা ও পরিবহন খরচ"
                          : "Total Harvest & Transport"}
                      </dt>
                      <dd className="font-bold text-[#7D5208]">
                        − {formatBdt(plan.totalExpense, language)}
                      </dd>
                    </div>
                  </dl>

                  {/* Schedule & Confirmation States */}
                  <div className="mt-5 space-y-2.5 border-t border-[#E6ECE7] pt-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-medium text-[#4A6355]">
                        <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {language === "bn" ? "সম্ভাব্য তারিখ" : "Proposed Date"}
                      </span>
                      <span className="font-semibold text-[#103B2A] tabular-nums">
                        {formatDisplayDate(plan.proposedHarvestDate, language)}
                      </span>
                    </div>
                    <p className="text-[#4A6355]">{tText(plan.pickupSlot, language)}</p>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="font-medium text-[#4A6355]">
                        {tText(UI_COPY.plansPage.buyerStateLabel, language)}
                      </span>
                      <StatusBadge
                        state={plan.buyerState}
                        label={tText(plan.buyerStateLabel, language)}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[#4A6355]">
                        {tText(UI_COPY.plansPage.equipmentStateLabel, language)}
                      </span>
                      <StatusBadge
                        state={plan.equipmentState}
                        label={tText(plan.equipmentStateLabel, language)}
                      />
                    </div>
                  </div>

                  {/* Assumptions & Uncertainty */}
                  <div className="mt-4 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3 text-xs text-[#4A6355]">
                    <p className="font-semibold text-[#173326]">
                      {language === "bn"
                        ? "অনুমান ও অনিশ্চয়তা:"
                        : "Assumptions & Uncertainties:"}
                    </p>
                    <p className="mt-1">{tText(plan.uncertaintyNote, language)}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan.id)}
                  aria-pressed={isSelected}
                  className={`mt-5 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-ring ${
                    isSelected
                      ? "bg-[#103B2A] text-white"
                      : "bg-[#176B3A] text-white hover:bg-[#103B2A]"
                  }`}
                >
                  {isSelected
                    ? tText(UI_COPY.common.selectedPlan, language)
                    : `${tText(UI_COPY.common.selectPlan, language)} (${plan.code})`}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Chart + Legend + Expandable Sample Recommendation Panel */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#D7E2D8] bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6ECE7] pb-3">
            <div>
              <h2 className="text-lg font-bold text-[#103B2A]">
                {language === "bn"
                  ? "নিট আয় বনাম খরচ তুলনামূলক চার্ট"
                  : "Net Return vs. Expense Comparison Chart"}
              </h2>
              <p className="text-xs text-[#4A6355]">
                {tText(UI_COPY.banners.illustrativeDemo, language)}
              </p>
            </div>
            <span className="rounded-lg bg-[#E6F4EC] px-2.5 py-1 text-xs font-semibold text-[#103B2A] tabular-nums">
              {tText(UI_COPY.plansPage.illustrativeDiff, language)}
            </span>
          </div>

          <div className="mt-4">
            <NetReturnChart plans={ILLUSTRATIVE_PLANS} language={language} />
          </div>

          {/* Status Legends */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E6ECE7] pt-4">
            <span className="text-xs font-semibold text-[#4A6355] mr-1">
              {language === "bn" ? "অবস্থা নির্দেশক:" : "Status legend:"}
            </span>
            <StatusBadge
              state="confirmed"
              label={language === "bn" ? "নিশ্চিত (নমুনা)" : "Confirmed (Sample)"}
            />
            <StatusBadge
              state="pending"
              label={language === "bn" ? "অনুমোদন বাকি" : "Pending Acceptance"}
            />
            <StatusBadge
              state="tentative"
              label={language === "bn" ? "সম্ভাব্য স্লট" : "Tentative Slot"}
            />
            <StatusBadge
              state="not_required"
              label={language === "bn" ? "প্রয়োজন নেই" : "Not Required"}
            />
          </div>
        </section>

        {/* Hardcoded Sample Recommendation & Expandable Explanation */}
        <section className="rounded-2xl border border-[#D7E2D8] bg-white p-6 lg:col-span-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF6E6] text-[#7D5208] border border-[#E7C67A]">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#7D5208]">
                {language === "bn"
                  ? "নমুনা পরামর্শ প্রিভিউ (হার্ডকোডেড ডেমো)"
                  : "Sample Recommendation Preview (Static Fixture)"}
              </span>
              <h2 className="mt-0.5 text-lg font-bold text-[#103B2A]">
                {language === "bn"
                  ? "কেন শুধু সর্বোচ্চ দাম যথেষ্ট নয়"
                  : "Why slot certainty matters alongside net return"}
              </h2>
            </div>
          </div>

          <blockquote className="mt-4 rounded-xl border border-[#9FD0B2] bg-[#F7F9F5] p-4 text-sm font-medium leading-relaxed text-[#103B2A]">
            “{tText(SAMPLE_RECOMMENDATION_EXPLANATION, language)}”
          </blockquote>

          <div className="mt-4 border-t border-[#E6ECE7] pt-4">
            <button
              type="button"
              onClick={() => setExplanationOpen((prev) => !prev)}
              aria-expanded={explanationOpen}
              className="flex min-h-[40px] w-full items-center justify-between rounded-lg px-2 py-1 text-left text-sm font-semibold text-[#173326] hover:bg-[#F7F9F5] focus-ring"
            >
              <span>
                {language === "bn"
                  ? "বিস্তারিত খরচ ও ঝুঁকি ব্যাখ্যা"
                  : "Expandable cost & risk breakdown"}
              </span>
              {explanationOpen ? (
                <ChevronUp className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
              )}
            </button>

            {explanationOpen ? (
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#4A6355]">
                <li>
                  <strong className="text-[#103B2A]">Plan A (BDT 14,700):</strong>{" "}
                  {language === "bn"
                    ? "মোট বিক্রয় ১৭,৫০০ টাকা হলেও ক্রেট ও পিকআপ খরচ ২,৮০০ টাকা। স্লট নিশ্চিত হলে ৭০০ টাকা বাড়তি আয় সম্ভব।"
                    : "Higher BDT 35/kg wholesale rate yields BDT 17,500 gross, minus BDT 2,800 harvest & pickup costs — +BDT 700 above Plan B if slot confirms."}
                </li>
                <li>
                  <strong className="text-[#103B2A]">Plan B (BDT 14,000):</strong>{" "}
                  {language === "bn"
                    ? "দাম ৩১ টাকা/কেজি হলেও খরচ মাত্র ১,৫০০ টাকা এবং আলাদা পরিবহন স্লটের ঝুঁকি নেই।"
                    : "Lower BDT 31/kg local rate has only BDT 1,500 cost and requires no external equipment booking."}
                </li>
                <li>
                  <strong className="text-[#103B2A]">
                    {language === "bn" ? "ভবিষ্যৎ এআই পরিকল্পনা:" : "Future AI Scope:"}
                  </strong>{" "}
                  {language === "bn"
                    ? "পরবর্তী রিলিজে ডাইনামিক ম্যাচিং ও আবহাওয়া-ভিত্তিক ঝুঁকি স্কোরিং যুক্ত করা হবে; এই প্রিভিউতে কেবল পূর্বনির্ধারিত নমুনা দেখানো হচ্ছে।"
                    : "Automated ranking and dynamic route optimization are planned for the production release."}
                </li>
              </ul>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}
