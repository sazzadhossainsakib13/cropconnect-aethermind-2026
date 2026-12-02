"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Calendar,
  ClipboardPlus,
  Cpu,
  Handshake,
  MapPin,
  Package,
  Sprout,
  Tractor,
  Users,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import {
  MARKET_PRICE_SNAPSHOTS,
  SAMPLE_FARMER,
} from "@/data/demo-farmers";
import { CROP_OPTIONS } from "@/data/demo-harvests";
import { DEMO_BUYER_DEMANDS } from "@/data/demo-buyers";
import { DEMO_EQUIPMENT_ITEMS } from "@/data/demo-equipment";
import { GROUP_SELLING_TARGET } from "@/data/demo-crops";
import { PLAN_DIFFERENCE_BDT } from "@/data/demo-plans";
import { formatBdt, formatDisplayDate, formatKg } from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";

type WorkspacePreviewState = "active" | "pending" | "empty";

export function FarmerWorkspaceView() {
  const {
    language,
    harvestDraft,
    selectedPlanId,
    sentBuyerOffers,
    requestedEquipmentSlots,
  } = useDemo();
  const [previewState, setPreviewState] =
    useState<WorkspacePreviewState>("active");

  const cropMeta = CROP_OPTIONS.find((c) => c.id === harvestDraft.crop);
  const cropLabel = cropMeta ? tText(cropMeta.label, language) : harvestDraft.crop;

  const sentCount = Object.values(sentBuyerOffers).filter(Boolean).length;
  const requestedSlotCount = Object.values(requestedEquipmentSlots).reduce(
    (acc, dates) => acc + dates.length,
    0
  );

  return (
    <div className="space-y-6">
      <IllustrativeBanner />

      {/* Welcome Header */}
      <div className="flex flex-col gap-5 rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-[#E6F4EC] px-2.5 py-0.5 text-xs font-semibold text-[#103B2A]">
              {tText(SAMPLE_FARMER.sampleBadge, language)}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4A6355]">
              <MapPin className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
              {harvestDraft.upazila || tText(SAMPLE_FARMER.upazila, language)},{" "}
              {harvestDraft.district || tText(SAMPLE_FARMER.district, language)}
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-[#103B2A] sm:text-3xl">
            {language === "bn"
              ? `স্বাগতম, ${tText(SAMPLE_FARMER.name, language)}`
              : `Welcome, ${tText(SAMPLE_FARMER.name, language)}`}
          </h1>
          <p className="mt-1 text-sm text-[#4A6355]">
            {tText(SAMPLE_FARMER.roleLabel, language)} •{" "}
            {tText(SAMPLE_FARMER.cooperativeNote, language)}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Link
            href="/demo/harvest"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#176B3A] bg-white px-4 py-2.5 text-sm font-semibold text-[#176B3A] transition-colors hover:bg-[#E6F4EC] focus-ring"
          >
            <ClipboardPlus className="h-4 w-4" aria-hidden="true" />
            {tText(UI_COPY.farmerDashboard.createHarvestPlan, language)}
          </Link>
          <Link
            href="/demo/ai-intelligence"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#176B3A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#103B2A] focus-ring"
          >
            <Cpu className="h-4 w-4" aria-hidden="true" />
            {tText(UI_COPY.nav.aiIntelligence, language)}
          </Link>
        </div>
      </div>

      {/* State Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D7E2D8] bg-white px-4 py-3">
        <span className="text-xs font-semibold text-[#4A6355]">
          {language === "bn"
            ? "ডেমো অবস্থার প্রিভিউ পরিবর্তন করুন:"
            : "Inspect UI state mode (static simulated data):"}
        </span>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Workspace state preview">
          {(
            [
              { id: "active", en: "Active Harvest Plan", bn: "সক্রিয় পরিকল্পনা" },
              { id: "pending", en: "Pending Coordination", bn: "অপেক্ষমাণ সমন্বয়" },
              { id: "empty", en: "Empty Plan State", bn: "খালি অবস্থা" },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setPreviewState(mode.id)}
              aria-pressed={previewState === mode.id}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-ring ${
                previewState === mode.id
                  ? "bg-[#103B2A] text-white"
                  : "border border-[#D7E2D8] bg-[#F7F9F5] text-[#173326] hover:bg-[#E6F4EC]"
              }`}
            >
              {language === "bn" ? mode.bn : mode.en}
            </button>
          ))}
        </div>
      </div>

      {previewState === "empty" ? (
        <div className="rounded-2xl border border-dashed border-[#9FD0B2] bg-white p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4EC] text-[#176B3A]">
            <Sprout className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-[#103B2A]">
            {language === "bn"
              ? "এখনো কোনো ফসল পরিকল্পনা যোগ করা হয়নি (নমুনা খালি অবস্থা)"
              : "No active harvest plan yet (Sample Empty State)"}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#4A6355]">
            {language === "bn"
              ? "ক্রেতার চাহিদা এবং যন্ত্রপাতির স্লট দেখতে আপনার প্রথম ফসলের বিবরণ ও সময়সীমা যোগ করুন।"
              : "Log your expected crop quantity, Bangladesh administrative location, and harvest window to compare realistic selling options."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/demo/harvest"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#176B3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103B2A] focus-ring"
            >
              <ClipboardPlus className="h-4 w-4" aria-hidden="true" />
              {tText(UI_COPY.farmerDashboard.createHarvestPlan, language)}
            </Link>
            <button
              type="button"
              onClick={() => setPreviewState("active")}
              className="inline-flex min-h-[44px] items-center rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-4 py-2.5 text-sm font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
            >
              {language === "bn" ? "সক্রিয় নমুনায় ফিরুন" : "Restore Active Sample"}
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* 1. Harvest Overview KPIs */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A6355]">
                  {language === "bn" ? "সক্রিয় জমি ও ফসল" : "Active Plot & Crop"}
                </span>
                <Package className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-lg font-bold text-[#103B2A]">{cropLabel}</p>
              <p className="mt-0.5 text-sm font-semibold text-[#176B3A] tabular-nums">
                {formatKg(harvestDraft.quantityKg, language)} • {harvestDraft.grade} (
                {SAMPLE_FARMER.farmSizeDecimal} dec. plot)
              </p>
            </div>

            <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A6355]">
                  {tText(UI_COPY.farmerDashboard.harvestWindow, language)}
                </span>
                <Calendar className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-base font-bold text-[#103B2A] tabular-nums">
                {formatDisplayDate(harvestDraft.earliestDate, language)}
              </p>
              <p className="mt-0.5 text-xs text-[#4A6355] tabular-nums">
                {language === "bn" ? "পর্যন্ত: " : "through "}
                {formatDisplayDate(harvestDraft.latestDate, language)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A6355]">
                  {tText(UI_COPY.farmerDashboard.pendingOffers, language)}
                </span>
                <Handshake className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-lg font-bold text-[#103B2A] tabular-nums">
                {language === "bn"
                  ? `${2 + sentCount}টি নমুনা প্রস্তাব`
                  : `${2 + sentCount} Sample Offers`}
              </p>
              <div className="mt-1">
                <StatusBadge
                  state={sentCount > 0 ? "pending" : "illustrative"}
                  label={
                    sentCount > 0
                      ? language === "bn"
                        ? "প্রস্তাব পাঠানো হয়েছে (ডেমো)"
                        : "Offer Sent (Demo)"
                      : language === "bn"
                        ? "পর্যালোচনার জন্য প্রস্তুত"
                        : "Ready for Review"
                  }
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A6355]">
                  {tText(UI_COPY.farmerDashboard.equipmentPreview, language)}
                </span>
                <Tractor className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-sm font-bold text-[#103B2A]">
                {harvestDraft.equipmentRequirement}
              </p>
              <div className="mt-1.5">
                <StatusBadge
                  state={requestedSlotCount > 0 ? "pending" : "tentative"}
                  label={
                    requestedSlotCount > 0
                      ? language === "bn"
                        ? `${requestedSlotCount}টি স্লট অনুরোধকৃত`
                        : `${requestedSlotCount} Slot Requested`
                      : language === "bn"
                        ? "১৫ ডিসে. স্লট সম্ভাব্য (সংঘর্ষ ঝুঁকি)"
                        : "Dec 15 Tentative Conflict"
                  }
                />
              </div>
            </div>
          </div>

          {/* 2. AI Intelligence Preview + 3. Group Selling Preview */}
          <div className="grid gap-6 lg:grid-cols-12">
            <section className="rounded-2xl border border-[#9FD0B2] bg-[#E6F4EC] p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#103B2A]">
                  {tText(UI_COPY.banners.illustrativeDemo, language)}
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-[#6E4B0A] border border-[#E7C67A] tabular-nums">
                  +BDT {PLAN_DIFFERENCE_BDT} Sample Diff
                </span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "এআই ইন্টেলিজেন্স প্রিভিউ — আসন্ন টমেটো ফসল"
                  : "AI Intelligence Preview — Upcoming 500 kg Tomato"}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#9FD0B2] bg-white p-3.5">
                  <p className="text-xs font-semibold text-[#176B3A]">
                    Plan A • Coordinated Buyer
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#103B2A] tabular-nums">
                    BDT 14,700 net
                  </p>
                  <p className="text-xs text-[#4A6355]">
                    Uncertainty: Mini-pickup slot tentative
                  </p>
                </div>
                <div className="rounded-xl border border-[#D7E2D8] bg-white p-3.5">
                  <p className="text-xs font-semibold text-[#4A6355]">
                    Plan B • Local Market Sale
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#103B2A] tabular-nums">
                    BDT 14,000 net
                  </p>
                  <p className="text-xs text-[#4A6355]">
                    No external pickup dependency
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/demo/ai-intelligence"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  Open AI Intelligence Center
                </Link>
                <Link
                  href="/demo/plans"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#176B3A] bg-white px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#F7F9F5] focus-ring"
                >
                  <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                  {tText(UI_COPY.farmerDashboard.compareSellingPlans, language)}
                </Link>
              </div>
            </section>

            {/* Group Selling Preview */}
            <section className="flex flex-col justify-between rounded-2xl border border-[#D7E2D8] bg-white p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[#176B3A]">
                    <Users className="h-4 w-4" aria-hidden="true" />
                    {language === "bn" ? "যৌথ বিক্রয় প্রিভিউ" : "Group Selling Preview"}
                  </span>
                  <StatusBadge state="illustrative" label="3-Farm Cluster" />
                </div>
                <h2 className="mt-2 text-lg font-bold text-[#103B2A]">
                  {language === "bn"
                    ? "১,৩০০ কেজি সম্মিলিত সরবরাহ (নমুনা)"
                    : "1,300 kg Proposed Cluster Supply"}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4A6355]">
                  Your 500 kg + 2 nearby Sreepur farms (350 kg + 450 kg) exceeds
                  the {formatKg(GROUP_SELLING_TARGET.exampleBuyerDemandKg, language)}{" "}
                  order minimum of {tText(GROUP_SELLING_TARGET.buyerName, language)}.
                </p>
              </div>

              <Link
                href="/demo/cooperative"
                className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-xl border border-[#176B3A] bg-[#F7F9F5] px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
              >
                {language === "bn"
                  ? "সমবায় ক্লাস্টার দেখুন"
                  : "Open Cooperative Cluster View"}
              </Link>
            </section>
          </div>

          {/* Alerts Banner */}
          <div
            role="status"
            className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
              previewState === "pending"
                ? "border-[#E7C67A] bg-[#FEF6E6]"
                : "border-[#D7E2D8] bg-white"
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  previewState === "pending" ? "text-[#7D5208]" : "text-[#176B3A]"
                }`}
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-bold text-[#103B2A]">
                  {previewState === "pending"
                    ? "Pending Coordination: Dec 15 Sreepur mini-pickup has a tentative slot conflict — confirm before harvesting."
                    : selectedPlanId
                      ? `Selected Sample Plan: ${selectedPlanId.toUpperCase()} (Temporary UI State)`
                      : "Simulated Prototype Active: All figures and alerts below are illustrative sample data."}
                </p>
              </div>
            </div>
          </div>

          {/* Buyer Demand Preview + Equipment + Market Snapshots */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <section className="rounded-2xl border border-[#D7E2D8] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#E6ECE7] pb-3">
                  <h2 className="text-lg font-bold text-[#103B2A]">
                    {tText(UI_COPY.farmerDashboard.pendingOffers, language)}
                  </h2>
                  <Link
                    href="/demo/buyer"
                    className="rounded text-xs font-semibold text-[#176B3A] hover:underline focus-ring"
                  >
                    {language === "bn" ? "সব ক্রেতা দেখুন" : "Open Buyer View"}
                  </Link>
                </div>

                <div className="mt-4 space-y-3">
                  {DEMO_BUYER_DEMANDS.slice(0, 3).map((buyer) => (
                    <div
                      key={buyer.id}
                      className="flex flex-col gap-2 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#103B2A]">
                          {tText(buyer.buyerName, language)}
                        </p>
                        <p className="text-xs text-[#4A6355]">
                          {tText(buyer.cropLabel, language)} •{" "}
                          {formatKg(buyer.requiredVolumeKg, language)} •{" "}
                          {tText(buyer.deliveryWindow, language)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-[#176B3A] tabular-nums">
                          {formatBdt(buyer.indicativePricePerKg, language)}/kg
                        </span>
                        <StatusBadge
                          state={
                            sentBuyerOffers[buyer.id]
                              ? "pending"
                              : buyer.offerStatus
                          }
                          label={
                            sentBuyerOffers[buyer.id]
                              ? language === "bn"
                                ? "প্রস্তাব পাঠানো হয়েছে"
                                : "Offer Sent (Demo)"
                              : buyer.offerStatus === "pending"
                                ? "Pending Acceptance"
                                : "Illustrative"
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-[#D7E2D8] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#E6ECE7] pb-3">
                  <h2 className="text-lg font-bold text-[#103B2A]">
                    {tText(UI_COPY.farmerDashboard.equipmentPreview, language)}
                  </h2>
                  <Link
                    href="/demo/equipment"
                    className="rounded text-xs font-semibold text-[#176B3A] hover:underline focus-ring"
                  >
                    {language === "bn" ? "সময়সূচি দেখুন" : "Open Equipment Schedule"}
                  </Link>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {DEMO_EQUIPMENT_ITEMS.slice(0, 2).map((eq) => (
                    <div
                      key={eq.id}
                      className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4"
                    >
                      <p className="text-xs font-semibold text-[#176B3A]">
                        {tText(eq.typeLabel, language)}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#103B2A]">
                        {tText(eq.name, language)}
                      </p>
                      <p className="mt-1 text-xs text-[#4A6355] tabular-nums">
                        {formatBdt(eq.illustrativeRateBdt, language)} •{" "}
                        {tText(eq.rateUnit, language)}
                      </p>
                      <div className="mt-2.5">
                        <StatusBadge
                          state={
                            eq.availabilityStatus === "available"
                              ? "confirmed"
                              : "tentative"
                          }
                          label={
                            eq.availabilityStatus === "available"
                              ? "Dec 14 & 15 Open (Sample)"
                              : "Dec 15 Tentative Conflict"
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="lg:col-span-5">
              <section className="rounded-2xl border border-[#D7E2D8] bg-white p-5 sm:p-6">
                <div className="border-b border-[#E6ECE7] pb-3">
                  <h2 className="text-lg font-bold text-[#103B2A]">
                    {tText(UI_COPY.farmerDashboard.marketSnapshot, language)}
                  </h2>
                  <p className="mt-1 text-xs text-[#4A6355]">
                    Static illustrative price benchmarks — not live market feeds.
                  </p>
                </div>

                <div className="mt-4 space-y-3">
                  {MARKET_PRICE_SNAPSHOTS.map((snap) => (
                    <div
                      key={snap.id}
                      className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-[#103B2A]">
                            {tText(snap.cropLabel, language)}
                          </p>
                          <p className="text-xs text-[#4A6355]">
                            {tText(snap.marketName, language)}
                          </p>
                        </div>
                        <p className="text-sm font-bold text-[#176B3A] tabular-nums">
                          {snap.indicativeLowBdt}–{snap.indicativeHighBdt}{" "}
                          <span className="text-xs font-medium">
                            {tText(snap.unitLabel, language)}
                          </span>
                        </p>
                      </div>
                      <p className="mt-1.5 text-xs text-[#4A6355]">
                        {tText(snap.note, language)}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
