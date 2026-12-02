"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Handshake,
  HelpCircle,
  MapPin,
  RotateCcw,
  Scale,
  Sprout,
  Target,
  Truck,
  Users,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { GROUP_SELLING_CLUSTER, GROUP_SELLING_TARGET } from "@/data/demo-crops";
import { ILLUSTRATIVE_PLANS, PLAN_DIFFERENCE_BDT } from "@/data/demo-plans";
import { formatBdt, formatDisplayDate, formatKg } from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface JudgeSceneMeta {
  num: 1 | 2 | 3 | 4 | 5 | 6;
  title: { en: string; bn: string };
  durationHint: string;
  pitchTip: { en: string; bn: string };
}

const SCENES: JudgeSceneMeta[] = [
  {
    num: 1,
    title: { en: "1. The Problem", bn: "১. মূল সমস্যা" },
    durationHint: "~15s",
    pitchTip: {
      en: "Frame why a Gazipur farmer with 500 kg of tomatoes cannot judge selling options on headline price alone.",
      bn: "গাজীপুরের ৫০০ কেজি টমেটো চাষি কেন শুধু দেখানো দামের ওপর ভিত্তি করে সিদ্ধান্ত নিতে পারেন না তা তুলে ধরুন।",
    },
  },
  {
    num: 2,
    title: { en: "2. Harvest Plan", bn: "২. ফসল পরিকল্পনা" },
    durationHint: "~15s",
    pitchTip: {
      en: "Show structured capture of district/upazila, crop, 500 kg lot, and earliest-to-latest harvest window.",
      bn: "গাজীপুর জেলা-উপজেলা, ৫০০ কেজি টমেটো এবং ফসল তোলার সময়সীমা নির্ধারণ দেখান।",
    },
  },
  {
    num: 3,
    title: { en: "3. Explainable AI", bn: "৩. ব্যাখ্যাযোগ্য এআই" },
    durationHint: "~15s",
    pitchTip: {
      en: "Contrast a simple produce marketplace against CropConnect's Input → Evidence → Constraints → Plan flow.",
      bn: "সাধারণ মার্কেটপ্লেসের বদলে ইনপুট → প্রমাণ → সীমাবদ্ধতা → প্ল্যান তুলনার পার্থক্য বোঝান।",
    },
  },
  {
    num: 4,
    title: { en: "4. Compare Plans", bn: "৪. প্ল্যান তুলনা" },
    durationHint: "~15s",
    pitchTip: {
      en: "Highlight Plan A (BDT 14,700 net) vs Plan B (BDT 14,000 net) — BDT 700 difference plus pending slot risk.",
      bn: "প্ল্যান এ (১৪,৭০০ টাকা) বনাম প্ল্যান বি (১৪,০০০ টাকা) — ৭০০ টাকা পার্থক্য ও অপেক্ষমাণ ঝুঁকি দেখান।",
    },
  },
  {
    num: 5,
    title: { en: "5. Group Selling", bn: "৫. যৌথ বিক্রয়" },
    durationHint: "~15s",
    pitchTip: {
      en: "Demonstrate pooling 500 + 350 + 450 = 1,300 kg to unlock a 1,200 kg wholesale buyer threshold.",
      bn: "৫০০ + ৩৫০ + ৪৫০ = ১,৩০০ কেজি একত্রিত করে কীভাবে ১,২০০ কেজি বড় ক্রেতার চাহিদা পূরণ হয় তা দেখান।",
    },
  },
  {
    num: 6,
    title: { en: "6. Coordinate & Impact", bn: "৬. সমন্বয় ও প্রভাব" },
    durationHint: "~15s",
    pitchTip: {
      en: "Close with buyer & equipment slot previews, transaction coordination, and honest SDG 2.3 future KPIs.",
      bn: "ক্রেতা ও যন্ত্রপাতি স্লট প্রিভিউ এবং এসডিজি ২.৩ ভবিষ্যৎ প্রভাব সূচক দিয়ে শেষ করুন।",
    },
  },
];

export function JudgeDemoView() {
  const {
    language,
    harvestDraft,
    selectedPlanId,
    selectPlan,
    sentBuyerOffers,
    sendSampleBuyerOffer,
    requestedEquipmentSlots,
    requestEquipmentSlot,
    resetAllDemoState,
  } = useDemo();

  const [scene, setScene] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [showTip, setShowTip] = useState(true);

  const currentMeta = SCENES[scene - 1];
  const progressPct = Math.round((scene / 6) * 100);
  const planA = ILLUSTRATIVE_PLANS[0];
  const planB = ILLUSTRATIVE_PLANS[1];

  const handleReset = () => {
    resetAllDemoState();
    setScene(1);
  };

  return (
    <div className="space-y-6">
      <IllustrativeBanner />

      {/* Top Judge Control Header */}
      <section className="rounded-2xl border border-[#D7E2D8] bg-[#103B2A] p-5 text-white shadow-sm sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#D9A441] px-2.5 py-0.5 text-xs font-bold text-[#103B2A]">
                90-Second Product Walkthrough
              </span>
              <span className="text-xs font-medium text-[#DCE8DF] tabular-nums">
                Scene {scene} of 6 • {currentMeta.durationHint}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              {tText(currentMeta.title, language)}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowTip((prev) => !prev)}
              aria-pressed={showTip}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20 focus-ring"
            >
              <HelpCircle className="h-3.5 w-3.5 text-[#D9A441]" aria-hidden="true" />
              {language === "bn" ? "প্রেজেন্টেশন নোট" : "Presenter Tip"}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-[#DCE8DF] hover:bg-white/10 hover:text-white focus-ring"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {tText(UI_COPY.common.resetDemo, language)}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-[#D9A441] transition-[width] duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
            {SCENES.map((item) => {
              const active = item.num === scene;
              const visited = item.num < scene;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setScene(item.num)}
                  aria-current={active ? "step" : undefined}
                  className={`min-h-[40px] rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors focus-ring ${
                    active
                      ? "bg-white font-bold text-[#103B2A]"
                      : visited
                        ? "bg-[#176B3A] text-white"
                        : "bg-white/10 text-[#DCE8DF] hover:bg-white/15"
                  }`}
                >
                  <span className="block truncate">{tText(item.title, language)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {showTip ? (
          <div
            aria-live="polite"
            className="mt-4 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs text-[#DCE8DF]"
          >
            <strong className="text-[#D9A441]">Walkthrough Context: </strong>
            {tText(currentMeta.pitchTip, language)}
          </div>
        ) : null}
      </section>

      {/* Scene Content Stage */}
      <section className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs sm:p-8">
        {scene === 1 ? (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF6E6] px-3 py-1 text-xs font-semibold text-[#6E4B0A] border border-[#E7C67A]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                Gazipur Fictional Farmer Scenario
              </span>
              <h2 className="text-2xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "৫০০ কেজি টমেটো পাকার পথে — কিন্তু ক্রেতা ও পরিবহন অনিশ্চিত"
                  : "500 kg of Gazipur tomatoes nearing harvest — with fragmented choices"}
              </h2>
              <p className="text-sm leading-relaxed text-[#4A6355]">
                {language === "bn"
                  ? "শ্রীপুরের নমুনা কৃষক মোঃ রফিকুল ইসলামের সামনে দুটি বিকল্প: বেশি দামে ঢাকার পাইকারি অফার (যেখানে ক্রেট ও পিকআপ নিশ্চিত নয়), অথবা কম খরচে স্থানীয় মাওনা বাজারে বিক্রি।"
                  : "Fictional farmer Md. Rafiqul Islam in Sreepur, Gazipur expects 500 kg of Grade A tomatoes. He sees an attractive BDT 35/kg wholesale quote, yet faces unconfirmed pickup timing, crate costs, and a safer BDT 31/kg local market alternative."}
              </p>
              <ul className="space-y-2 text-sm text-[#173326]">
                <li className="flex items-center gap-2">
                  <Sprout className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
                  <span>Crop & Volume: <strong>500 kg Tomato (Grade A)</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
                  <span>Location: <strong>Sreepur, Gazipur (Mawna Bazar)</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
                  <span>Constraint: <strong>Mini-pickup slot & buyer acceptance unconfirmed</strong></span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-[#D7E2D8] bg-[#F7F9F5] p-5 lg:col-span-5">
              <p className="text-xs font-bold text-[#176B3A]">Core Question</p>
              <p className="mt-2 text-lg font-bold text-[#103B2A]">
                “Which selling plan actually leaves more net cash after expenses — and can we fulfill the pickup on time?”
              </p>
              <p className="mt-3 text-xs text-[#4A6355]">
                Traditional marketplaces only list price and contacts; CropConnect coordinates readiness, logistics, and net return.
              </p>
            </div>
          </div>
        ) : null}

        {scene === 2 ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "ধাপ ২: ফসল তোলার পরিকল্পনা ও প্রশাসনিক অবস্থান"
                  : "Scene 2: Structured Harvest Plan (Gazipur Sample)"}
              </h2>
              <Link
                href="/demo/harvest"
                className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
              >
                Open Interactive 4-Step Planner
              </Link>
            </div>

            <dl className="grid gap-4 rounded-2xl border border-[#D7E2D8] bg-[#F7F9F5] p-5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs font-semibold text-[#4A6355]">Location (BD Geo Hierarchy)</dt>
                <dd className="mt-1 text-base font-bold text-[#103B2A]">
                  Dhaka Div → {harvestDraft.district} → {harvestDraft.upazila}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#4A6355]">Crop & Quality</dt>
                <dd className="mt-1 text-base font-bold text-[#103B2A]">
                  Tomato ({harvestDraft.grade})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#4A6355]">Estimated Volume</dt>
                <dd className="mt-1 text-base font-bold text-[#176B3A] tabular-nums">
                  {formatKg(harvestDraft.quantityKg, language)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#4A6355]">Preferred Harvest Window</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#103B2A] tabular-nums">
                  <Calendar className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
                  {formatDisplayDate(harvestDraft.earliestDate, language)} –{" "}
                  {formatDisplayDate(harvestDraft.latestDate, language)}
                </dd>
              </div>
            </dl>
          </div>
        ) : null}

        {scene === 3 ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "ধাপ ৩: প্রস্তাবিত এআই কীভাবে সিদ্ধান্তে সহায়তা করবে"
                  : "Scene 3: Explainable AI Decision-Support vs. Plain Marketplaces"}
              </h2>
              <Link
                href="/demo/ai-intelligence"
                className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
              >
                Open Full AI Intelligence Center
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-4">
              {[
                {
                  step: "1. Farmer Inputs",
                  text: "500 kg Tomato, Gazipur, 14–18 Dec, Mini-pickup needed",
                },
                {
                  step: "2. Evidence",
                  text: "BDT 35 vs 31/kg quotes; BDT 2,800 vs 1,500 logistics expenses",
                },
                {
                  step: "3. Constraints",
                  text: "Tentative Dec 15 pickup slot; 1,200 kg wholesale pool minimum",
                },
                {
                  step: "4. Plan Comparison",
                  text: "Transparent net comparison + risk note (human decides)",
                },
              ].map((card) => (
                <div
                  key={card.step}
                  className="rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-4"
                >
                  <p className="text-xs font-bold text-[#176B3A]">{card.step}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#173326]">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-[#E7C67A] bg-[#FEF6E6] p-4 text-xs text-[#6E4B0A]">
              <Cpu className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <strong>Difference from a simple marketplace:</strong> Instead of
                showing only who pays BDT 35/kg, CropConnect links harvest window,
                expenses, buyer commitment, and equipment slot before the farmer
                harvests.
              </span>
            </div>
          </div>
        ) : null}

        {scene === 4 ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "ধাপ ৪: প্ল্যান এ বনাম প্ল্যান বি তুলনা"
                  : "Scene 4: Plan A vs. Plan B (Illustrative BDT 700 Difference)"}
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C67A] bg-[#FEF6E6] px-3 py-1 text-xs font-bold text-[#6E4B0A] tabular-nums">
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                Illustrative Difference: {formatBdt(PLAN_DIFFERENCE_BDT, language)}
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {[planA, planB].map((plan) => {
                const chosen = selectedPlanId === plan.id;
                return (
                  <div
                    key={plan.id}
                    className={`rounded-2xl border p-5 ${
                      chosen
                        ? "border-2 border-[#176B3A] bg-[#E6F4EC]"
                        : "border-[#D7E2D8] bg-[#F7F9F5]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-[#103B2A] px-2 py-0.5 text-xs font-bold text-white">
                        {plan.code}
                      </span>
                      <span className="text-xs font-semibold text-[#173326] tabular-nums">
                        {formatBdt(plan.indicativePricePerKg, language)}/kg
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-[#103B2A]">
                      {tText(plan.title, language)}
                    </h3>
                    <p className="mt-2 text-2xl font-bold text-[#176B3A] tabular-nums">
                      {formatBdt(plan.estimatedNet, language)}{" "}
                      <span className="text-xs font-medium text-[#4A6355]">
                        net ({formatBdt(plan.grossSale, language)} −{" "}
                        {formatBdt(plan.totalExpense, language)})
                      </span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <StatusBadge
                        state={plan.buyerState}
                        label={tText(plan.buyerStateLabel, language)}
                      />
                      <StatusBadge
                        state={plan.equipmentState}
                        label={tText(plan.equipmentStateLabel, language)}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => selectPlan(plan.id)}
                      className="mt-4 min-h-[40px] w-full rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                    >
                      {chosen ? "Selected in Demo" : `Select ${plan.code} (Demo)`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {scene === 5 ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "ধাপ ৫: ক্ষুদ্র চাষিদের যৌথ বিক্রয় শক্তি"
                  : "Scene 5: Group Selling Unlocks Larger Buyers (1,300 kg vs. 1,200 kg Demand)"}
              </h2>
              <Link
                href="/demo/cooperative"
                className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
              >
                Open Cooperative View
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {GROUP_SELLING_CLUSTER.map((lot) => (
                <div
                  key={lot.id}
                  className="rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-4"
                >
                  <p className="text-xs font-bold text-[#176B3A]">{lot.farmerCode}</p>
                  <p className="mt-1 text-sm font-bold text-[#103B2A]">
                    {tText(lot.farmerName, language)}
                  </p>
                  <p className="text-xs text-[#4A6355]">{tText(lot.location, language)}</p>
                  <p className="mt-2 text-xl font-bold text-[#103B2A] tabular-nums">
                    {formatKg(lot.quantityKg, language)}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#9FD0B2] bg-[#E6F4EC] p-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Users className="h-7 w-7 text-[#176B3A]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-[#103B2A] tabular-nums">
                    Combined Cluster Supply: {formatKg(GROUP_SELLING_TARGET.combinedSupplyKg, language)} → Meets{" "}
                    {formatKg(GROUP_SELLING_TARGET.exampleBuyerDemandKg, language)} Buyer Order
                  </p>
                  <p className="text-xs text-[#173326]">
                    {tText(GROUP_SELLING_TARGET.narrative, language)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {scene === 6 ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#103B2A]">
              {language === "bn"
                ? "ধাপ ৬: ক্রেতা ও যন্ত্রপাতি সমন্বয় এবং ভবিষ্যৎ প্রভাব"
                : "Scene 6: Coordinate Execution & Future Impact Measurement"}
            </h2>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#176B3A]">
                  <Handshake className="h-4 w-4" aria-hidden="true" />
                  Buyer Offer Preview
                </div>
                <p className="mt-2 text-sm font-bold text-[#103B2A]">
                  Dhaka Fresh Wholesale Hub
                </p>
                <p className="mt-1 text-xs text-[#4A6355]">
                  500 kg Tomato • BDT 35/kg • 15 Dec Morning
                </p>
                <button
                  type="button"
                  onClick={() => sendSampleBuyerOffer("buyer-dhaka-fresh")}
                  className="mt-4 min-h-[38px] w-full rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  {sentBuyerOffers["buyer-dhaka-fresh"]
                    ? "Pending Confirmation (Demo)"
                    : "Preview Send Offer"}
                </button>
              </div>

              <div className="rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#176B3A]">
                  <Truck className="h-4 w-4" aria-hidden="true" />
                  Equipment Request Preview
                </div>
                <p className="mt-2 text-sm font-bold text-[#103B2A]">
                  1.5-Ton Covered Mini-Pickup
                </p>
                <p className="mt-1 text-xs text-[#4A6355]">
                  Sreepur, Gazipur • 14 Dec Open Slot (BDT 1,700)
                </p>
                <button
                  type="button"
                  onClick={() =>
                    requestEquipmentSlot("eq-transport-sreepur", "2026-12-14")
                  }
                  className="mt-4 min-h-[38px] w-full rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  {(requestedEquipmentSlots["eq-transport-sreepur"] ?? []).includes(
                    "2026-12-14"
                  )
                    ? "Slot Requested (Demo)"
                    : "Request Sample Dec 14 Slot"}
                </button>
              </div>

              <div className="rounded-xl border border-[#D7E2D8] bg-[#103B2A] p-5 text-white">
                <div className="flex items-center gap-2 text-xs font-bold text-[#D9A441]">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  Future Impact KPIs (SDG 2.3)
                </div>
                <ul className="mt-3 space-y-1.5 text-xs text-[#DCE8DF]">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#65A66F]" aria-hidden="true" />
                    Farmer net earnings per kg
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#65A66F]" aria-hidden="true" />
                    Completed buyer pickup fulfillment
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#65A66F]" aria-hidden="true" />
                    Equipment slot completion rate
                  </li>
                </ul>
                <p className="mt-3 text-[11px] text-[#D9A441]">
                  Status: Field validation pending (no fabricated results).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-4">
              <p className="text-xs font-medium text-[#103B2A]">
                Walkthrough complete! Explore the full AI Intelligence Center or Impact & Unit Economics page next.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/demo/ai-intelligence"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#176B3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  AI Intelligence Center
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/impact"
                  className="inline-flex min-h-[38px] items-center rounded-lg border border-[#176B3A] bg-white px-3.5 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#F7F9F5] focus-ring"
                >
                  Impact & Business Model
                </Link>
              </div>
            </div>
          </div>
        ) : null}

        {/* Scene Footer Previous / Next Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-[#E6ECE7] pt-5">
          <button
            type="button"
            disabled={scene === 1}
            onClick={() => setScene((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4 | 5 | 6) : prev))}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-4 py-2 text-xs font-semibold text-[#173326] disabled:cursor-not-allowed disabled:opacity-45 hover:bg-[#E6F4EC] focus-ring"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            {tText(UI_COPY.common.back, language)}
          </button>

          {scene < 6 ? (
            <button
              type="button"
              onClick={() => setScene((prev) => (prev < 6 ? ((prev + 1) as 1 | 2 | 3 | 4 | 5 | 6) : prev))}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#176B3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
            >
              {tText(UI_COPY.common.next, language)}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#103B2A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#176B3A] focus-ring"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Restart 90s Walkthrough
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
