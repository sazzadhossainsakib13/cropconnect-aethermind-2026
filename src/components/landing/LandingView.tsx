"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Cpu,
  Handshake,
  Layers,
  MapPin,
  Play,
  Scale,
  Sparkles,
  Sprout,
  Tractor,
  Truck,
  Users,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { UI_COPY, tText } from "@/lib/translations";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";

export function LandingView() {
  const { language } = useDemo();
  const [heroScenario, setHeroScenario] = useState<"plan-a" | "plan-b">("plan-a");

  const coordinationChallenges = [
    {
      icon: CalendarClock,
      title: {
        en: "Harvest timing without buyer readiness",
        bn: "ক্রেতার প্রস্তুতি না জেনে ফসল তোলা",
      },
      body: {
        en: "Perishable crops like tomatoes lose quality within hours if harvested before buyer pickup and transport slots align.",
        bn: "পরিবহন ও ক্রেতার সময় নিশ্চিত না করে টমেটোর মতো পচনশীল ফসল তুললে কয়েক ঘণ্টার মধ্যেই মান কমে যায়।",
      },
    },
    {
      icon: Scale,
      title: {
        en: "High quoted price vs. real farmer net",
        bn: "দেখানো দামের আড়ালে প্রকৃত নিট আয়",
      },
      body: {
        en: "A higher selling price per kg does not guarantee better net return once crates, labor, transport, and waiting risk are subtracted.",
        bn: "ক্রেট, মজুরি ও পরিবহন খরচ বাদ দিলে বেশি কেজি দামের বাজার সবসময় বেশি নিট আয় দেয় না।",
      },
    },
    {
      icon: Users,
      title: {
        en: "Small-lot & machinery fragmentation",
        bn: "ক্ষুদ্র লট ও যন্ত্রপাতির বিচ্ছিন্নতা",
      },
      body: {
        en: "Individual 350–500 kg harvests struggle to fill 1.2-ton wholesale buyer orders or justify pickup vans without group pooling.",
        bn: "৩৫০–৫০০ কেজির একক লটে ১.২ টনের পাইকারি অর্ডার পূরণ বা আলাদা পিকআপ ভাড়া সাশ্রয়ী হয় না।",
      },
    },
  ];

  const aiPillars = [
    {
      code: "Module A",
      icon: CalendarClock,
      title: { en: "Harvest Intelligence", bn: "হারভেস্ট ইন্টেলিজেন্স" },
      desc: {
        en: "Maps crop readiness against buyer collection windows and equipment constraints.",
        bn: "ফসলের প্রস্তুতির সাথে ক্রেতার সংগ্রহ সময় ও যন্ত্রপাতির সীমাবদ্ধতা মিলিয়ে দেখে।",
      },
    },
    {
      code: "Module B",
      icon: Scale,
      title: { en: "FairPrice & Net Return", bn: "ন্যায্যমূল্য ও নিট আয়" },
      desc: {
        en: "Exposes harvest and transport deductions so farmers compare realistic take-home cash.",
        bn: "তোলা ও পরিবহন খরচ বাদ দিয়ে বাস্তবসম্মত নিট আয়ের তুলনা দেখায়।",
      },
    },
    {
      code: "Module C",
      icon: Users,
      title: { en: "Group Selling Pooling", bn: "যৌথ বিক্রয় সমন্বয়" },
      desc: {
        en: "Shows how 3 neighboring Sreepur farms (1,300 kg) can satisfy a 1,200 kg wholesale order.",
        bn: "শ্রীপুরের ৩টি খামার একত্রিত হয়ে (১,৩০০ কেজি) কীভাবে ১,২০০ কেজির পাইকারি অর্ডার পূরণ করে তা দেখায়।",
      },
    },
    {
      code: "Module D",
      icon: Tractor,
      title: { en: "Equipment Coordination", bn: "যন্ত্রপাতি সমন্বয়" },
      desc: {
        en: "Surfaces tractor, harvester, pump, and mini-pickup slot states before harvest day.",
        bn: "ফসল কাটার আগেই ট্রাক্টর, হার্ভেস্টার, পাম্প ও মিনি-পিকআপ স্লটের অবস্থা দেখায়।",
      },
    },
  ];

  const journeySteps = [
    {
      num: "01",
      icon: ClipboardList,
      title: { en: "Plan Harvest", bn: "ফসল পরিকল্পনা" },
      desc: {
        en: "Select crop, 500 kg lot, Gazipur administrative location, and harvest window.",
        bn: "ফসল, ৫০০ কেজি পরিমাণ, গাজীপুরের প্রশাসনিক অবস্থান ও সময়সীমা দিন।",
      },
    },
    {
      num: "02",
      icon: Handshake,
      title: { en: "Align Buyer & Group", bn: "ক্রেতা ও যৌথ সরবরাহ" },
      desc: {
        en: "Review direct wholesale demand or pool neighboring crates into larger orders.",
        bn: "সরাসরি পাইকারি চাহিদা দেখুন অথবা পাশের চাষিদের সাথে লট একত্রিত করুন।",
      },
    },
    {
      num: "03",
      icon: Truck,
      title: { en: "Check Equipment Slot", bn: "যন্ত্রপাতি স্লট যাচাই" },
      desc: {
        en: "Verify pickup, tractor, or harvester calendar slots before cutting produce.",
        bn: "ফসল কাটার আগেই পিকআপ, ট্রাক্টর বা হার্ভেস্টার স্লট নিশ্চিত করুন।",
      },
    },
    {
      num: "04",
      icon: BarChart3,
      title: { en: "Choose Net-Best Plan", bn: "সেরা নিট প্ল্যান বাছাই" },
      desc: {
        en: "Compare Plan A vs Plan B expenses, uncertainties, and net returns transparently.",
        bn: "প্ল্যান এ বনাম বি-এর খরচ, ঝুঁকি ও নিট আয় পাশাপাশি দেখে সিদ্ধান্ত নিন।",
      },
    },
  ];

  const targetUsers = [
    {
      role: { en: "Smallholder Farmers", bn: "ক্ষুদ্র সবজি চাষি" },
      focus: {
        en: "See net return after expenses and avoid cutting crops without confirmed collection.",
        bn: "খরচ বাদে নিট আয় দেখুন এবং সংগ্রহ নিশ্চিত না করে ফসল কাটার ঝুঁকি কমান।",
      },
      href: "/demo/farmer",
      cta: { en: "Farmer Workspace", bn: "কৃষক ওয়ার্কস্পেস" },
    },
    {
      role: { en: "Wholesale & Retail Buyers", bn: "পাইকারি ও রিটেল ক্রেতা" },
      focus: {
        en: "Browse regional harvest supply across all 64 districts and preview purchase offers.",
        bn: "৬৪ জেলার নমুনা ফসল সরবরাহ দেখুন এবং ক্রয় প্রস্তাবের প্রিভিউ করুন।",
      },
      href: "/marketplace",
      cta: { en: "Browse Marketplace", bn: "মার্কেটপ্লেস দেখুন" },
    },
    {
      role: { en: "Equipment Owners", bn: "যন্ত্রপাতির মালিক" },
      focus: {
        en: "Publish tractor, pump, harvester, and mini-pickup slots to reduce idle days.",
        bn: "ট্রাক্টর, পাম্প, হার্ভেস্টার ও মিনি-পিকআপের খালি স্লট প্রকাশ করুন।",
      },
      href: "/demo/equipment",
      cta: { en: "Equipment Workspace", bn: "যন্ত্রপাতি স্লট" },
    },
    {
      role: { en: "Local Cooperatives", bn: "স্থানীয় সমবায় ও এগ্রিগেটর" },
      focus: {
        en: "Coordinate member farmer clusters on behalf of growers with limited digital access.",
        bn: "সীমিত ডিজিটাল সুবিধার চাষিদের পক্ষে যৌথ সংগ্রহ ও ডেলিভারি সমন্বয় করুন।",
      },
      href: "/demo/cooperative",
      cta: { en: "Cooperative View", bn: "সমবায় ড্যাশবোর্ড" },
    },
  ];

  return (
    <div className="bg-[#F7F9F5]">
      {/* HERO SECTION */}
      <section className="relative border-b border-[#D7E2D8] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Side */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D7E2D8] bg-[#F7F9F5] px-3 py-1 text-xs font-medium text-[#173326]">
                <Sprout className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
                <span>
                  {language === "bn"
                    ? "কৃষি / এগ্রিটেক • এআই ফসল-থেকে-বাজার সমন্বয় প্ল্যাটফর্ম"
                    : "Agriculture / Agritech • AI Harvest-to-Market Coordination"}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#103B2A] sm:text-5xl sm:leading-[1.1]">
                {tText(UI_COPY.hero.headline, language)}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A6355] sm:text-lg">
                {tText(UI_COPY.hero.supporting, language)}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/demo/ai-intelligence"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#176B3A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#103B2A] focus-ring"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{tText(UI_COPY.hero.primaryCta, language)}</span>
                </Link>

                <Link
                  href="/demo/judge"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-6 py-3 text-sm font-semibold text-[#173326] transition-colors hover:border-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
                >
                  <Play className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
                  <span>{tText(UI_COPY.hero.secondaryCta, language)}</span>
                </Link>
              </div>

              <p className="mt-6 border-t border-[#E6ECE7] pt-4 text-xs leading-relaxed text-[#4A6355]">
                {language === "bn"
                  ? "বিচ্ছিন্ন কৃষি সিদ্ধান্ত থেকে সমন্বিত ফসল-থেকে-বাজার পরিকল্পনায় রূপান্তর। নিচের সমস্ত সংখ্যা কাল্পনিক নমুনা — কোনো লাইভ এআই সক্রিয় নয়।"
                  : "From disconnected agricultural decisions to coordinated harvest-to-market planning. All preview figures use fictional Gazipur sample data — no live AI."}
              </p>
            </motion.div>

            {/* Right Side: Interactive Product Preview */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-2xl border border-[#D7E2D8] bg-[#103B2A] shadow-md">
                <div className="relative">
                  <Image
                    src="/images/hero-tomato-harvest.jpg"
                    alt={
                      language === "bn"
                        ? "গাজীপুরে বাঁশের ঝুড়িতে তাজা টমেটো সংগ্রহের সকালবেলার দৃশ্য"
                        : "Freshly harvested Gazipur tomatoes packed in woven bamboo baskets during morning harvest"
                    }
                    width={1280}
                    height={720}
                    priority
                    className="h-56 w-full object-cover sm:h-64"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#103B2A]/90 px-3.5 py-2 text-xs text-white backdrop-blur-xs">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <MapPin className="h-3.5 w-3.5 text-[#D9A441]" aria-hidden="true" />
                      {language === "bn"
                        ? "গাজীপুর • টমেটো • ৫০০ কেজি (নমুনা)"
                        : "Gazipur • Tomato • 500 kg (Fictional Sample)"}
                    </span>
                    <span className="rounded-md bg-[#FEF6E6] px-2 py-0.5 text-[11px] font-semibold text-[#6E4B0A]">
                      {language === "bn"
                        ? "সিমুলেটেড এআই প্রিভিউ"
                        : "Simulated AI Preview"}
                    </span>
                  </div>
                </div>

                <div className="bg-white p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6ECE7] pb-3">
                    <div>
                      <p className="text-xs font-semibold text-[#176B3A]">
                        {tText(UI_COPY.banners.illustrativeDemo, language)}
                      </p>
                      <p className="text-sm font-bold text-[#103B2A]">
                        {language === "bn"
                          ? "বিক্রয় পরিকল্পনা ও সমন্বয় প্রিভিউ"
                          : "Selling Plan & Coordination Preview"}
                      </p>
                    </div>
                    <div
                      className="flex rounded-lg border border-[#D7E2D8] bg-[#F7F9F5] p-0.5 text-xs"
                      role="group"
                      aria-label="Toggle sample selling alternative"
                    >
                      <button
                        type="button"
                        onClick={() => setHeroScenario("plan-a")}
                        aria-pressed={heroScenario === "plan-a"}
                        className={`rounded-md px-2.5 py-1 font-semibold transition-colors focus-ring ${
                          heroScenario === "plan-a"
                            ? "bg-[#176B3A] text-white"
                            : "text-[#173326]"
                        }`}
                      >
                        Plan A
                      </button>
                      <button
                        type="button"
                        onClick={() => setHeroScenario("plan-b")}
                        aria-pressed={heroScenario === "plan-b"}
                        className={`rounded-md px-2.5 py-1 font-semibold transition-colors focus-ring ${
                          heroScenario === "plan-b"
                            ? "bg-[#176B3A] text-white"
                            : "text-[#173326]"
                        }`}
                      >
                        Plan B
                      </button>
                    </div>
                  </div>

                  {heroScenario === "plan-a" ? (
                    <div className="mt-3 space-y-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-[#9FD0B2] bg-[#F7F9F5] p-3.5">
                        <div>
                          <p className="text-xs font-semibold text-[#103B2A]">
                            {language === "bn"
                              ? "প্ল্যান এ — সমন্বিত ক্রেতা (৳৩৫/কেজি)"
                              : "Plan A — Coordinated Buyer (BDT 35/kg)"}
                          </p>
                          <p className="mt-0.5 text-xs text-[#4A6355] tabular-nums">
                            {language === "bn"
                              ? "মোট ৳১৭,৫০০ − খরচ ৳২,৮০০"
                              : "Gross BDT 17,500 − Expenses BDT 2,800"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-[#176B3A] tabular-nums">
                            {language === "bn" ? "৳১৪,৭০০" : "BDT 14,700"}
                          </p>
                          <p className="text-[11px] font-semibold text-[#6E4B0A]">
                            {language === "bn"
                              ? "আনুমানিক নিট (+৳৭০০ পার্থক্য)"
                              : "Est. Net (+BDT 700 vs Plan B)"}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <StatusBadge
                          state="pending"
                          label={
                            language === "bn"
                              ? "ক্রেতা: অনুমোদন বাকি"
                              : "Buyer Demand: Pending Confirmation"
                          }
                        />
                        <StatusBadge
                          state="tentative"
                          label={
                            language === "bn"
                              ? "যন্ত্রপাতি: পিকআপ স্লট সম্ভাব্য"
                              : "Equipment: Mini-Pickup Tentative"
                          }
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 space-y-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-3.5">
                        <div>
                          <p className="text-xs font-semibold text-[#103B2A]">
                            {language === "bn"
                              ? "প্ল্যান বি — স্থানীয় বাজার (৳৩১/কেজি)"
                              : "Plan B — Local Market Sale (BDT 31/kg)"}
                          </p>
                          <p className="mt-0.5 text-xs text-[#4A6355] tabular-nums">
                            {language === "bn"
                              ? "মোট ৳১৫,৫০০ − খরচ ৳১,৫০০"
                              : "Gross BDT 15,500 − Expenses BDT 1,500"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-[#173326] tabular-nums">
                            {language === "bn" ? "৳১৪,০০০" : "BDT 14,000"}
                          </p>
                          <p className="text-[11px] font-medium text-[#4A6355]">
                            {language === "bn"
                              ? "আনুমানিক নিট আয়"
                              : "Estimated Net Return"}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <StatusBadge
                          state="illustrative"
                          label={
                            language === "bn"
                              ? "ক্রেতা: স্থানীয় নমুনা"
                              : "Buyer: Illustrative Local Option"
                          }
                        />
                        <StatusBadge
                          state="not_required"
                          label={
                            language === "bn"
                              ? "যন্ত্রপাতি: আলাদা স্লট লাগবে না"
                              : "Equipment: Not Required"
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1 & 2. COORDINATION PROBLEM & HOW CROPCONNECT ADDRESSES IT */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#103B2A] sm:text-3xl">
              {language === "bn"
                ? "সমস্যা: শুধু বেশি দাম দেখালেই কৃষকের প্রকৃত লাভ বাড়ে না"
                : "From disconnected agricultural decisions to coordinated harvest-to-market planning"}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4A6355]">
              {language === "bn"
                ? "সাধারণ মার্কেটপ্লেস শুধু ক্রেতা আর পণ্যের তালিকা দেখায়। ক্রপকানেক্ট ফসলের প্রস্তুতি, ক্রেতার চাহিদা, যন্ত্রপাতি ও খরচ একসাথে যুক্ত করে।"
                : "Traditional marketplaces list produce and contacts in isolation. CropConnect connects harvest timing, buyer volume, machinery slots, and expenses in one place."}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {coordinationChallenges.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title.en}
                className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EC] text-[#176B3A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#103B2A]">
                  {tText(item.title, language)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A6355]">
                  {tText(item.body, language)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. FOUR-PART PROPOSED AI INTELLIGENCE SYSTEM */}
      <section className="border-y border-[#D7E2D8] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C67A] bg-[#FEF6E6] px-3 py-1 text-xs font-semibold text-[#6E4B0A]">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                {tText(UI_COPY.banners.illustrativeDemo, language)}
              </span>
              <h2 className="mt-3 text-2xl font-bold text-[#103B2A] sm:text-3xl">
                {language === "bn"
                  ? "চারটি সমন্বিত এআই ইন্টেলিজেন্স মডিউল (প্রস্তাবিত)"
                  : "Four-part proposed AI coordination intelligence"}
              </h2>
            </div>
            <Link
              href="/demo/ai-intelligence"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-[#176B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103B2A] focus-ring"
            >
              {tText(UI_COPY.hero.primaryCta, language)}
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aiPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.code}
                  className="rounded-2xl border border-[#D7E2D8] bg-[#F7F9F5] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#176B3A]">
                      {pillar.code}
                    </span>
                    <Icon className="h-5 w-5 text-[#176B3A]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#103B2A]">
                    {tText(pillar.title, language)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A6355]">
                    {tText(pillar.desc, language)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HARVEST-TO-MARKET JOURNEY */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#103B2A] sm:text-3xl">
              {language === "bn"
                ? "ফসল তোলা থেকে বাজার পর্যন্ত সমন্বয় যাত্রা"
                : "The coordinated harvest-to-market journey"}
            </h2>
            <p className="mt-2 text-sm text-[#4A6355]">
              {language === "bn"
                ? "সম্পূর্ণ ৬৪ জেলা ও ৪৯৫ উপজেলা ভিত্তিক অবস্থান নির্বাচনসহ চার ধাপের অভিজ্ঞতা।"
                : "Supported across all 8 divisions, 64 districts, and 495+ upazilas of Bangladesh."}
            </p>
          </div>
          <Link
            href="/demo/harvest"
            className="inline-flex min-h-[42px] items-center rounded-xl border border-[#176B3A] bg-white px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
          >
            {tText(UI_COPY.nav.harvestPlanner, language)}
          </Link>
        </div>

        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {journeySteps.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.num}
                className="rounded-2xl border border-[#D7E2D8] bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#176B3A] tabular-nums">
                    {step.num}
                  </span>
                  <Icon className="h-5 w-5 text-[#176B3A]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-base font-bold text-[#103B2A]">
                  {tText(step.title, language)}
                </h3>
                <p className="mt-2 text-sm text-[#4A6355]">
                  {tText(step.desc, language)}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 5, 6, 7, 8. SELLING PLAN + BUYER COORDINATION + GROUP SELLING + EQUIPMENT */}
      <section className="border-y border-[#D7E2D8] bg-white">
        <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
          {/* Interactive Selling Plan Preview */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold text-[#103B2A] sm:text-3xl">
                {language === "bn"
                  ? "৫০০ কেজি টমেটো: প্ল্যান এ বনাম প্ল্যান বি"
                  : "500 kg Tomato in Gazipur: gross price vs. farmer net return"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A6355]">
                {language === "bn"
                  ? "প্ল্যান এ-তে কেজি প্রতি ৩৫ টাকা দর হলেও ক্রেট ও পরিবহন খরচ ২,৮০০ টাকা। প্ল্যান বি-তে দর ৩১ টাকা হলেও খরচ ১,৫০০ টাকা—ফলে আনুমানিক পার্থক্য মাত্র ৭০০ টাকা এবং প্ল্যান এ-তে স্লট নিশ্চিত করা বাকি।"
                  : "Plan A offers BDT 35/kg (BDT 17,500 gross) minus BDT 2,800 expenses = BDT 14,700 net. Plan B local sale nets BDT 14,000 with zero pickup slot risk — an illustrative BDT 700 difference."}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/demo/plans"
                  className="inline-flex min-h-[42px] items-center rounded-xl bg-[#176B3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  {language === "bn" ? "বিস্তারিত তুলনা দেখুন" : "Open Net Return Comparison"}
                </Link>
                <Link
                  href="/demo/buyer"
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-4 py-2 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
                >
                  {language === "bn" ? "ক্রেতার চাহিদা দেখুন" : "View Buyer Demand"}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-x-auto rounded-2xl border border-[#D7E2D8] bg-[#F7F9F5] p-5">
                <table className="w-full min-w-[440px] text-left text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-[#D7E2D8] text-xs text-[#4A6355]">
                      <th className="py-2 pr-4 font-semibold">
                        {language === "bn" ? "উপাদান (কাল্পনিক)" : "Factor (Simulated Sample)"}
                      </th>
                      <th className="py-2 pr-4 font-semibold text-[#176B3A]">
                        Plan A (Coordinated)
                      </th>
                      <th className="py-2 font-semibold text-[#103B2A]">
                        Plan B (Local Sale)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2EBE3]">
                    <tr>
                      <td className="py-2.5 pr-4">Unit Price / Gross</td>
                      <td className="py-2.5 pr-4 font-semibold">BDT 35/kg • BDT 17,500</td>
                      <td className="py-2.5">BDT 31/kg • BDT 15,500</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4">Harvest & Transport Cost</td>
                      <td className="py-2.5 pr-4 text-[#7D5208]">− BDT 2,800</td>
                      <td className="py-2.5 text-[#4A6355]">− BDT 1,500</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="py-3 pr-4 font-bold text-[#103B2A]">
                        Estimated Farmer Net
                      </td>
                      <td className="py-3 pr-4 text-base font-bold text-[#176B3A]">
                        BDT 14,700
                      </td>
                      <td className="py-3 text-base font-bold text-[#173326]">
                        BDT 14,000
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Group Selling + Equipment Scheduling Preview */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#D7E2D8] bg-[#F7F9F5] p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#176B3A]">
                  {language === "bn" ? "যৌথ বিক্রয় সম্ভাবনা" : "Group Selling Opportunity"}
                </span>
                <StatusBadge
                  state="illustrative"
                  label={language === "bn" ? "ধারণা প্রিভিউ" : "Concept Preview"}
                />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "৫০০ + ৩৫০ + ৪৫০ = ১,৩০০ কেজি যৌথ সরবরাহ"
                  : "500 + 350 + 450 = 1,300 kg pooled supply"}
              </h3>
              <p className="mt-2 text-sm text-[#4A6355]">
                {language === "bn"
                  ? "শ্রীপুরের তিনজন চাষি একত্রে ফসল সংগ্রহ করলে ১,২০০ কেজির বড় পাইকারি ক্রেতার চাহিদা পূরণ ও পরিবহন খরচ ভাগ করা সম্ভব।"
                  : "Pooling three nearby Gazipur growers meets a 1,200 kg wholesale threshold that a single 500 kg farm could not serve alone."}
              </p>
              <Link
                href="/demo/cooperative"
                className="mt-5 inline-flex min-h-[40px] items-center rounded-xl border border-[#176B3A] bg-white px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
              >
                {language === "bn"
                  ? "সমবায় সমন্বয় দেখুন"
                  : "Open Cooperative Coordination"}
              </Link>
            </div>

            <div className="rounded-2xl border border-[#D7E2D8] bg-[#F7F9F5] p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#176B3A]">
                  {language === "bn" ? "যন্ত্রপাতি ও পরিবহন" : "Equipment Scheduling"}
                </span>
                <StatusBadge
                  state="tentative"
                  label={language === "bn" ? "নমুনা ক্যালেন্ডার" : "Sample Calendar"}
                />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "ট্রাক্টর, হার্ভেস্টার, সেচ পাম্প ও মিনি-পিকআপ"
                  : "Tractor, Harvester, Irrigation Pump & Pickup Slots"}
              </h3>
              <p className="mt-2 text-sm text-[#4A6355]">
                {language === "bn"
                  ? "ফসল তোলার আগেই খালি, অনুরোধকৃত এবং নিশ্চিত যন্ত্রপাতির সময়সূচি দেখুন যাতে পিকআপ আটকে না যায়।"
                  : "Check open, requested, and confirmed equipment slots ahead of harvest so buyer pickup windows never stall."}
              </p>
              <Link
                href="/demo/equipment"
                className="mt-5 inline-flex min-h-[40px] items-center rounded-xl border border-[#176B3A] bg-white px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
              >
                {language === "bn"
                  ? "যন্ত্রপাতি সময়সূচি দেখুন"
                  : "Explore Equipment Calendar"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. TARGET USERS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[#103B2A] sm:text-3xl">
          {language === "bn"
            ? "যাদের জন্য ক্রপকানেক্ট নির্মিত"
            : "Built for every stakeholder in Bangladesh's harvest chain"}
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {targetUsers.map((item) => (
            <div
              key={item.role.en}
              className="flex flex-col justify-between rounded-2xl border border-[#D7E2D8] bg-white p-5 shadow-xs"
            >
              <div>
                <h3 className="text-base font-bold text-[#103B2A]">
                  {tText(item.role, language)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A6355]">
                  {tText(item.focus, language)}
                </p>
              </div>
              <Link
                href={item.href}
                className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#D7E2D8] bg-[#F7F9F5] px-3 py-2 text-xs font-semibold text-[#176B3A] transition-colors hover:border-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
              >
                {tText(item.cta, language)}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 10 & 11. BUSINESS MODEL + SDG 2.3 IMPACT MEASUREMENT */}
      <section className="border-t border-[#D7E2D8] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#D7E2D8] bg-[#103B2A] p-6 text-white sm:p-8">
              <span className="inline-block rounded-full bg-[#176B3A] px-3 py-1 text-xs font-semibold text-[#D9A441]">
                UN SDG 2 • Target 2.3
              </span>
              <h2 className="mt-4 text-2xl font-bold text-white">
                {language === "bn"
                  ? "এসডিজি ২.৩ প্রভাব ও ভবিষ্যৎ পরিমাপ সূচক"
                  : "SDG 2.3 impact & future field measurement"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#DCE8DF]">
                {language === "bn"
                  ? "আমরা কোনো কাল্পনিক পাইলট সাফল্য দাবি করছি না। মাঠ পর্যায়ের পাইলট যাচাই এখনো বাকি।"
                  : "CropConnect reports no fabricated field metrics. Field validation is pending — future pilots will measure net earnings per kg, completed buyer matches, and on-time pickup fulfillment."}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#DCE8DF]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#65A66F]" aria-hidden="true" />
                  <span>Farmer net realization per kg (baseline vs. coordinated)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#65A66F]" aria-hidden="true" />
                  <span>Equipment booking & buyer pickup fulfillment rates</span>
                </li>
              </ul>
              <Link
                href="/impact"
                className="mt-6 inline-flex min-h-[42px] items-center rounded-xl bg-[#D9A441] px-4 py-2 text-xs font-semibold text-[#103B2A] hover:bg-[#e7b659] focus-ring"
              >
                {language === "bn"
                  ? "বিজনেস মডেল ও প্রভাব দেখুন"
                  : "Explore Business Model & Unit Economics"}
              </Link>
            </div>

            <div className="rounded-2xl border border-[#D7E2D8] bg-[#F7F9F5] p-6 sm:p-8">
              <span className="inline-block rounded-full border border-[#D7E2D8] bg-white px-3 py-1 text-xs font-semibold text-[#176B3A]">
                {language === "bn"
                  ? "বাণিজ্যিক টেকসই কাঠামো (অনুমান)"
                  : "Business Model Hypotheses (To Be Validated)"}
              </span>
              <h2 className="mt-4 text-2xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "কৃষকের পরিকল্পনা বিনামূল্যে রেখে রাজস্ব মডেল"
                  : "Keeping farmer planning accessible while monetizing B2B coordination"}
              </h2>
              <div className="mt-4 space-y-3 text-sm text-[#4A6355]">
                <div className="rounded-xl border border-[#D7E2D8] bg-white p-3.5">
                  <strong className="text-[#103B2A]">
                    B2B Produce Commission (Hypothesis):
                  </strong>{" "}
                  Small fee on completed wholesale settlements.
                </div>
                <div className="rounded-xl border border-[#D7E2D8] bg-white p-3.5">
                  <strong className="text-[#103B2A]">
                    Equipment Owner Subscription (Hypothesis):
                  </strong>{" "}
                  Calendar & dispatch tooling for machinery owners.
                </div>
                <div className="rounded-xl border border-[#D7E2D8] bg-white p-3.5">
                  <strong className="text-[#103B2A]">
                    Cooperative / Institutional Licensing (Hypothesis):
                  </strong>{" "}
                  Cluster coordination seats for co-ops and retail procurement teams.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. GUIDED DEMO CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <IllustrativeBanner />
        <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#9FD0B2] bg-[#E6F4EC] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-[#103B2A] sm:text-2xl">
              {language === "bn"
                ? "৯০ সেকেন্ডের গাইডেড প্রোডাক্ট ডেমো শুরু করুন"
                : "Experience the 90-second Guided Product Walkthrough"}
            </h2>
            <p className="mt-1 text-sm text-[#173326]">
              {language === "bn"
                ? "কোনো লগইন ছাড়াই ৬টি ধাপে গাজীপুর টমেটো কেস, এআই ব্যাখ্যা, প্ল্যান তুলনা এবং যৌথ বিক্রয় দেখুন।"
                : "Walk through 6 cohesive scenes covering Gazipur's 500 kg tomato story, explainable AI, Plan A vs B, group selling, and impact KPIs."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/demo/judge"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-[#176B3A] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#103B2A] focus-ring"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{tText(UI_COPY.nav.startGuidedDemo, language)}</span>
            </Link>
            <Link
              href="/demo/ai-intelligence"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl border border-[#176B3A] bg-white px-5 py-3 text-sm font-semibold text-[#176B3A] hover:bg-[#F7F9F5] focus-ring"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>{tText(UI_COPY.nav.aiIntelligence, language)}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
