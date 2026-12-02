"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Cpu,
  Handshake,
  Play,
  Sprout,
  Tractor,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { UI_COPY, tText } from "@/lib/translations";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";

export function HowItWorksView() {
  const router = useRouter();
  const { language, setGuidedModeActive, setGuidedStep } = useDemo();

  const journeys = [
    {
      icon: Sprout,
      role: { en: "Farmer Journey", bn: "কৃষকের যাত্রা" },
      steps: [
        { en: "Log harvest intent & quantity", bn: "ফসল তোলার তথ্য ও পরিমাণ যুক্ত" },
        { en: "Compare Plan A vs Plan B net return", bn: "প্ল্যান এ ও বি নিট আয় তুলনা" },
        { en: "Select preferred buyer channel", bn: "পছন্দের ক্রেতা নির্বাচন" },
        { en: "Request equipment or pickup slot", bn: "যন্ত্রপাতি বা পিকআপ স্লট অনুরোধ" },
        { en: "Confirm coordination timeline", bn: "সমন্বয় সময়সূচি চূড়ান্তকরণ" },
      ],
      href: "/demo/harvest",
      cta: { en: "Try Harvest Planner", bn: "ফসল পরিকল্পনা দেখুন" },
    },
    {
      icon: Handshake,
      role: { en: "Buyer Journey", bn: "ক্রেতার যাত্রা" },
      steps: [
        { en: "Browse regional harvest supply", bn: "আঞ্চলিক ফসল সরবরাহ দেখা" },
        { en: "Review available kg & grade", bn: "পরিমাণ ও মান পর্যালোচনা" },
        { en: "Send sample offer & delivery slot", bn: "নমুনা প্রস্তাব ও ডেলিভারি সময় পাঠানো" },
        { en: "Review confirmation status", bn: "সম্মতির অবস্থা পর্যালোচনা" },
      ],
      href: "/demo/buyer",
      cta: { en: "Open Buyer View", bn: "ক্রেতা ইন্টারফেস দেখুন" },
    },
    {
      icon: Tractor,
      role: { en: "Equipment Owner Journey", bn: "যন্ত্রপাতি মালিকের যাত্রা" },
      steps: [
        { en: "Publish calendar availability", bn: "ক্যালেন্ডারে খালি স্লট প্রকাশ" },
        { en: "Receive sample booking request", bn: "নমুনা বুকিং অনুরোধ গ্রহণ" },
        { en: "Approve scheduling concept", bn: "সময়সূচি অনুমোদন ধারণা" },
      ],
      href: "/demo/equipment",
      cta: { en: "Open Equipment Calendar", bn: "যন্ত্রপাতি সময়সূচি দেখুন" },
    },
  ];

  const futureAiModules = [
    {
      title: {
        en: "Harvest Readiness & Spoilage Window Estimation",
        bn: "ফসলের প্রস্তুতি ও পচনশীলতা সময় অনুমান",
      },
      desc: {
        en: "Will combine crop variety, weather forecasts, and local road transit time to suggest safer harvest days.",
        bn: "ভবিষ্যতে আবহাওয়া ও পরিবহন সময় বিশ্লেষণ করে নিরাপদ ফসল তোলার তারিখ সুপারিশ করবে।",
      },
    },
    {
      title: {
        en: "Multi-Farm Cluster Pooling & Route Matching",
        bn: "বহু-খামার ক্লাস্টার একত্রিতকরণ ও রুট ম্যাচিং",
      },
      desc: {
        en: "Will group neighboring 200–500 kg smallholder lots so a single mini-pickup becomes cost-effective for everyone.",
        bn: "পাশাপাশি ক্ষুদ্র চাষিদের ২০০–৫০০ কেজি লট একত্রিত করে একটি মিনি-পিকআপে সাশ্রয়ী পরিবহন নিশ্চিত করবে।",
      },
    },
    {
      title: {
        en: "Expense-Aware Net Return Ranking",
        bn: "খরচ-সচেতন নিট আয় র‍্যাংকিং",
      },
      desc: {
        en: "Will dynamically estimate crate, labor, and transport fees before presenting top selling options.",
        bn: "ক্রেট, মজুরি ও গাড়ি ভাড়া স্বয়ংক্রিয়ভাবে হিসাব করে সেরা বিক্রয় বিকল্প সাজিয়ে দেবে।",
      },
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <IllustrativeBanner />

      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold text-[#103B2A] sm:text-4xl">
          {language === "bn"
            ? "ক্রপকানেক্ট কীভাবে সমন্বয় ঘটায়"
            : "How CropConnect coordinates the harvest chain"}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4A6355]">
          {language === "bn"
            ? "কৃষক, পাইকারি ক্রেতা এবং যন্ত্রপাতির মালিকরা কীভাবে একসাথে ফসল তোলা ও বিক্রয়ের সময়সূচি মেলান—তার সমন্বিত রূপরেখা।"
            : "Explore how farmers, wholesale buyers, and equipment providers align timelines before harvest day."}
        </p>
      </div>

      {/* Role Journeys */}
      <div className="grid gap-6 lg:grid-cols-3">
        {journeys.map((journey) => {
          const Icon = journey.icon;
          return (
            <section
              key={journey.role.en}
              className="flex flex-col justify-between rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EC] text-[#176B3A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="text-lg font-bold text-[#103B2A]">
                    {tText(journey.role, language)}
                  </h2>
                </div>

                <ol className="mt-5 space-y-3">
                  {journey.steps.map((step, index) => (
                    <li
                      key={step.en}
                      className="flex items-start gap-3 text-sm text-[#173326]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F7F9F5] border border-[#D7E2D8] text-xs font-bold text-[#176B3A] tabular-nums">
                        {index + 1}
                      </span>
                      <span className="pt-0.5">{tText(step, language)}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <Link
                href={journey.href}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#176B3A] bg-[#F7F9F5] px-4 py-2 text-xs font-semibold text-[#176B3A] transition-colors hover:bg-[#E6F4EC] focus-ring"
              >
                {tText(journey.cta, language)}
              </Link>
            </section>
          );
        })}
      </div>

      {/* Coordination Timeline Diagram */}
      <section className="rounded-2xl border border-[#D7E2D8] bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#103B2A]">
          {language === "bn"
            ? "সমন্বিত ফসল-থেকে-বাজার টাইমলাইন (নমুনা চিত্র)"
            : "End-to-End Coordination Timeline (Conceptual Diagram)"}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-5">
          {[
            {
              day: "T − 3 Days",
              title: { en: "Harvest Intent", bn: "ফসলের তথ্য" },
              sub: { en: "500 kg Tomato logged", bn: "৫০০ কেজি টমেটো" },
            },
            {
              day: "T − 2 Days",
              title: { en: "Plan Comparison", bn: "প্ল্যান তুলনা" },
              sub: { en: "Plan A vs Plan B net", bn: "প্ল্যান এ বনাম বি" },
            },
            {
              day: "T − 2 Days",
              title: { en: "Buyer Match", bn: "ক্রেতা সমন্বয়" },
              sub: { en: "Pending offer review", bn: "প্রস্তাব পর্যালোচনা" },
            },
            {
              day: "T − 1 Day",
              title: { en: "Equipment Slot", bn: "যন্ত্রপাতি স্লট" },
              sub: { en: "Mini-pickup reserved", bn: "মিনি-পিকআপ স্লট" },
            },
            {
              day: "Harvest Day",
              title: { en: "Coordinated Dispatch", bn: "সমন্বিত প্রেরণ" },
              sub: { en: "06:30 AM crate pickup", bn: "সকাল ৬:৩০ পিকআপ" },
            },
          ].map((node, idx) => (
            <div
              key={node.title.en}
              className="rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-4"
            >
              <span className="text-[11px] font-bold text-[#176B3A] tabular-nums">
                {idx + 1}. {node.day}
              </span>
              <h3 className="mt-1 text-sm font-bold text-[#103B2A]">
                {tText(node.title, language)}
              </h3>
              <p className="mt-1 text-xs text-[#4A6355]">
                {tText(node.sub, language)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Planned Future AI Capabilities */}
      <section className="rounded-2xl border border-[#E7C67A] bg-[#FEF6E6] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#103B2A] text-[#D9A441]">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <span className="text-xs font-bold text-[#6E4B0A]">
                {language === "bn"
                  ? "ভবিষ্যৎ বাস্তবায়ন — বর্তমান প্রিভিউতে সক্রিয় নয়"
                  : "Future Implementation — Not Active in Frontend Preview"}
              </span>
              <h2 className="text-xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "পরবর্তী ধাপে পরিকল্পিত এআই সমন্বয় কাঠামো"
                  : "Planned AI Decision Architecture (Production Roadmap)"}
              </h2>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {futureAiModules.map((mod) => (
            <div
              key={mod.title.en}
              className="rounded-xl border border-[#E7C67A] bg-white p-5"
            >
              <h3 className="text-sm font-bold text-[#103B2A]">
                {tText(mod.title, language)}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A6355]">
                {tText(mod.desc, language)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => {
            setGuidedModeActive(true);
            setGuidedStep(1);
            router.push("/demo/farmer");
          }}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#176B3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#103B2A] focus-ring"
        >
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          <span>{tText(UI_COPY.nav.startGuidedDemo, language)}</span>
        </button>
      </div>
    </div>
  );
}
