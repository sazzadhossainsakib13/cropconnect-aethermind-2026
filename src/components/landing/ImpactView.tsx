"use client";

import Link from "next/link";
import {
  BarChart2,
  CheckCircle2,
  ClipboardCheck,
  Coins,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { tText } from "@/lib/translations";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";

export function ImpactView() {
  const { language } = useDemo();

  const targetCustomers = [
    { en: "Smallholder farmers", bn: "ক্ষুদ্র সবজি চাষি" },
    { en: "Wholesale produce traders", bn: "পাইকারি কৃষি ব্যবসায়ী" },
    { en: "Retail procurement teams", bn: "রিটেল ক্রয় দল" },
    { en: "Equipment & pickup owners", bn: "যন্ত্রপাতি ও গাড়ির মালিক" },
    { en: "Agricultural cooperatives", bn: "কৃষি সমবায় সমিতি" },
  ];

  const revenueStreams = [
    {
      title: {
        en: "Commission on Completed B2B Produce Sales (Hypothesis)",
        bn: "সম্পন্ন বি-টু-বি ফসল বিক্রয়ে কমিশন (অনুমান)",
      },
      assumption: {
        en: "Hypothesis to validate: 1.5%–2.5% coordination fee on settled wholesale lots, keeping farmer planning free.",
        bn: "যাচাইযোগ্য অনুমান: সম্পন্ন পাইকারি চালানের ওপর ১.৫%–২.৫% সমন্বয় ফি; কৃষকের পরিকল্পনা বিনামূল্যে।",
      },
    },
    {
      title: {
        en: "Subscription for Equipment Owners (Hypothesis)",
        bn: "যন্ত্রপাতি মালিকদের সাবস্ক্রিপশন (অনুমান)",
      },
      assumption: {
        en: "Hypothesis to validate: Seasonal or monthly slot-management tier (e.g., BDT 350/month sample) for machinery & pickup providers.",
        bn: "যাচাইযোগ্য অনুমান: ট্রাক্টর ও পিকআপ মালিকদের জন্য মাসিক/মৌসুমী স্লট ম্যানেজমেন্ট ফি।",
      },
    },
    {
      title: {
        en: "Cooperative / Institutional Deployment Fees (Hypothesis)",
        bn: "সমবায় / প্রাতিষ্ঠানিক ডিপ্লয়মেন্ট ফি (অনুমান)",
      },
      assumption: {
        en: "Hypothesis to validate: Cluster coordination seats for NGOs, agri-cooperatives, and regional collection hubs.",
        bn: "যাচাইযোগ্য অনুমান: এনজিও, সমবায় এবং আঞ্চলিক সংগ্রহ কেন্দ্রের জন্য ক্লাস্টার সমন্বয় লাইসেন্স।",
      },
    },
    {
      title: {
        en: "Optional Premium Procurement Analytics Later (Hypothesis)",
        bn: "পরবর্তীতে প্রিমিয়াম ক্রয় বিশ্লেষণ সেবা (অনুমান)",
      },
      assumption: {
        en: "Future phase hypothesis: Regional supply-readiness heatmaps and seasonal volume trends for large food buyers.",
        bn: "ভবিষ্যৎ পর্যায়ের অনুমান: বড় ক্রেতাদের জন্য আঞ্চলিক সরবরাহ প্রস্তুতি ও মৌসুমী বিশ্লেষণ।",
      },
    },
  ];

  const futureIndicators = [
    {
      metric: { en: "Farmer net earnings per kg", bn: "কৃষকের প্রতি কেজি নিট আয়" },
      detail: {
        en: "Net BDT/kg retained after harvest crates, labor, and transport costs.",
        bn: "ক্রেট, মজুরি ও পরিবহন খরচ বাদে প্রতি কেজিতে প্রকৃত আয়।",
      },
    },
    {
      metric: {
        en: "Successfully completed buyer matches",
        bn: "সফলভাবে সম্পন্ন ক্রেতা ম্যাচ",
      },
      detail: {
        en: "Share of planned harvests fulfilled with confirmed buyer collection.",
        bn: "ক্রেতার নিশ্চিত সংগ্রহসহ সম্পন্ন হওয়া পরিকল্পিত ফসলের হার।",
      },
    },
    {
      metric: {
        en: "Equipment booking fulfillment",
        bn: "যন্ত্রপাতি বুকিং সম্পন্নতা",
      },
      detail: {
        en: "Requested tractor, harvester, and mini-pickup slots fulfilled on time.",
        bn: "নির্ধারিত সময়ে সম্পন্ন হওয়া যন্ত্রপাতি ও পিকআপ স্লটের অনুপাত।",
      },
    },
    {
      metric: {
        en: "On-time produce collection",
        bn: "সময়মতো ফসল সংগ্রহ",
      },
      detail: {
        en: "Collection windows met before post-harvest freshness loss.",
        bn: "মান কমে যাওয়ার আগেই সময়মতো পিকআপ সম্পন্ন হওয়ার হার।",
      },
    },
    {
      metric: {
        en: "Smallholder participation",
        bn: "ক্ষুদ্র চাষির অংশগ্রহণ",
      },
      detail: {
        en: "Number of small-scale growers joining cooperative pooled lots.",
        bn: "সমবায় যৌথ লটে অংশগ্রহণকারী ক্ষুদ্র চাষির সংখ্যা।",
      },
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <IllustrativeBanner
        customNote={
          language === "bn"
            ? "এই পাতার সমস্ত বিজনেস মডেল, ইউনিট ইকোনমিক্স ও প্রভাব সূচক ভবিষ্যৎ অনুমান — কোনো বাস্তব পাইলট ফলাফল দাবি করা হয়নি।"
            : "All revenue tiers, unit economics, and impact indicators below are illustrative hypotheses. Field validation is pending."
        }
      />

      {/* Title */}
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4EC] px-3 py-1 text-xs font-semibold text-[#103B2A]">
          <Target className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
          UN SDG 2 • Target 2.3
        </span>
        <h1 className="mt-3 text-3xl font-bold text-[#103B2A] sm:text-4xl">
          {language === "bn"
            ? "বিজনেস মডেল, ইউনিট ইকোনমিক্স ও এসডিজি ২.৩ প্রভাব"
            : "Business Model, Unit Economics & SDG 2.3 Impact"}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4A6355]">
          {language === "bn"
            ? "কমার্শিয়াল টেকসইতা এবং ক্ষুদ্র কৃষকদের জন্য উদ্দেশ্যমূলক প্রভাবের স্বচ্ছ কাঠামো।"
            : "Transparent commercial sustainability and intended smallholder impact framing — strictly distinguishing hypotheses from validated evidence."}
        </p>
      </div>

      {/* Target Customers */}
      <section className="rounded-2xl border border-[#D7E2D8] bg-white p-6">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-[#176B3A]" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#103B2A]">Target Customers</h2>
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {targetCustomers.map((cust) => (
            <span
              key={cust.en}
              className="rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-4 py-2 text-sm font-semibold text-[#103B2A]"
            >
              {tText(cust, language)}
            </span>
          ))}
        </div>
      </section>

      {/* Proposed Revenue Streams */}
      <section className="rounded-2xl border border-[#D7E2D8] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <Coins className="h-5 w-5 text-[#D9A441]" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#103B2A]">
            Proposed Revenue Streams (Hypotheses Requiring Validation)
          </h2>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {revenueStreams.map((stream) => (
            <div
              key={stream.title.en}
              className="rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-5"
            >
              <h3 className="text-base font-bold text-[#103B2A]">
                {tText(stream.title, language)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A6355]">
                {tText(stream.assumption, language)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Unit Economics Preview + SDG 2.3 */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#D7E2D8] bg-white p-6 sm:p-8 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-[#103B2A]">
              Unit Economics Preview (Fictional Hypothesis)
            </h2>
            <span className="rounded-md bg-[#FEF6E6] px-2.5 py-0.5 text-xs font-semibold text-[#6E4B0A] border border-[#E7C67A]">
              Sample Transaction
            </span>
          </div>
          <p className="mt-2 text-xs text-[#4A6355]">
            Illustrative single Gazipur 500 kg Tomato B2B transaction hypothesis —
            not validated financial performance.
          </p>

          <dl className="mt-5 space-y-3 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-5 text-sm tabular-nums">
            <div className="flex justify-between">
              <dt className="text-[#4A6355]">
                Gross Merchandise Value (500 kg × BDT 35)
              </dt>
              <dd className="font-bold text-[#103B2A]">BDT 17,500</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#4A6355]">
                Proposed Service Fee (2.0% hypothesis)
              </dt>
              <dd className="font-bold text-[#176B3A]">BDT 350</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#4A6355]">
                Estimated Operating Expense (SMS / coord hypothesis)
              </dt>
              <dd className="font-semibold text-[#7D5208]">− BDT 120</dd>
            </div>
            <div className="flex justify-between border-t border-[#D7E2D8] pt-3">
              <dt className="font-bold text-[#103B2A]">
                Example Contribution Margin (Hypothesis)
              </dt>
              <dd className="text-lg font-bold text-[#176B3A]">BDT 230</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border border-[#D7E2D8] bg-[#103B2A] p-6 text-white sm:p-8 lg:col-span-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#D9A441]" aria-hidden="true" />
            <h2 className="text-xl font-bold text-white">
              UN SDG Target 2.3 Alignment
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#DCE8DF]">
            SDG Target 2.3 seeks to double the agricultural productivity and
            incomes of small-scale food producers. CropConnect aligns with this
            target by helping smallholders compare net returns after transport
            and harvest expenses, pool small lots to reach larger buyers, and
            schedule equipment before perishable produce spoils.
          </p>
          <p className="mt-4 rounded-xl border border-white/15 bg-white/10 p-3.5 text-xs text-[#D9A441]">
            None of these intended outcomes are claimed as already achieved in
            this preview.
          </p>
        </section>
      </div>

      {/* Future Measurable Indicators */}
      <section className="rounded-2xl border border-[#D7E2D8] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <BarChart2 className="h-5 w-5 text-[#176B3A]" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#103B2A]">
            Future Measurable Indicators (Pilot Placeholders)
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {futureIndicators.map((ind) => (
            <div
              key={ind.metric.en}
              className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4"
            >
              <CheckCircle2 className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
              <h3 className="mt-2 text-sm font-bold text-[#103B2A]">
                {tText(ind.metric, language)}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A6355]">
                {tText(ind.detail, language)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Market Validation Status */}
      <section className="rounded-2xl border border-[#E7C67A] bg-[#FEF6E6] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ClipboardCheck
              className="mt-0.5 h-6 w-6 shrink-0 text-[#7D5208]"
              aria-hidden="true"
            />
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-[#7D5208]">
                Market Validation Status
              </span>
              <h2 className="mt-1 text-xl font-bold text-[#103B2A]">
                Field validation pending.
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#6E4B0A]">
                Genuine farmer, wholesaler, and equipment-owner interview
                findings from Gazipur and surrounding districts will be added
                here once primary field interviews are conducted. No fictional
                testimonials or pilot metrics are shown.
              </p>
            </div>
          </div>

          <Link
            href="/demo/judge"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-xl bg-[#103B2A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#176B3A] focus-ring"
          >
            Open Guided Walkthrough
          </Link>
        </div>
      </section>
    </div>
  );
}
