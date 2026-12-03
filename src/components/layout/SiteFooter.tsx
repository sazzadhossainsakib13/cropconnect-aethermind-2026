"use client";

import Link from "next/link";
import { Sprout } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { UI_COPY, tText } from "@/lib/translations";

export function SiteFooter() {
  const { language } = useDemo();

  return (
    <footer className="border-t border-[#D7E2D8] bg-[#103B2A] text-[#DCE8DF]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#176B3A] text-white">
                <Sprout className="h-5 w-5" aria-hidden="true" />
              </span>
              <span translate="no" className="text-lg font-bold text-white">
                CropConnect
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-[#D9A441]">
              {tText(UI_COPY.brand.tagline, language)}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C6D8CB]">
              {language === "bn"
                ? "বাংলাদেশের ক্ষুদ্র কৃষকদের ফসল তোলার সময়, ক্রেতার চাহিদা, যন্ত্রপাতি স্লট এবং নিট আয় সমন্বয়ে সহায়ক কৃষি-প্রযুক্তি প্ল্যাটফর্ম।"
                : "Harvest-to-market coordination platform helping smallholder farmers align crop readiness, buyer demand, equipment slots, and net returns across Bangladesh."}
            </p>
            <p className="mt-3 text-xs text-[#9BB6A4]">
              {language === "bn"
                ? "জাতিসংঘ এসডিজি ২ (লক্ষ্য ২.৩): ক্ষুদ্র খাদ্য উৎপাদকদের উৎপাদনশীলতা ও আয় বৃদ্ধির সহায়তা।"
                : "Aligned with UN SDG 2, Target 2.3 — Supporting small-scale food producer coordination and net earnings clarity."}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">
              {language === "bn" ? "প্ল্যাটফর্ম ও অভিজ্ঞতা" : "Platform & Strategy"}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="rounded hover:text-white focus-ring">
                  {tText(UI_COPY.nav.home, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/demo/judge"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.startGuidedDemo, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/demo/ai-intelligence"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.aiIntelligence, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.login, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/login/farmer"
                  className="rounded hover:text-white focus-ring"
                >
                  {language === "bn" ? "কৃষক ডেমো লগইন" : "Farmer Demo Login"}
                </Link>
              </li>
              <li>
                <Link
                  href="/login/equipment-owner"
                  className="rounded hover:text-white focus-ring"
                >
                  {language === "bn" ? "যন্ত্রপাতি মালিক লগইন" : "Equipment Owner Login"}
                </Link>
              </li>
              <li>
                <Link
                  href="/login/customer"
                  className="rounded hover:text-white focus-ring"
                >
                  {language === "bn" ? "ক্রেতা / কাস্টমার লগইন" : "Marketplace Customer Login"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-white">
              {language === "bn" ? "ওয়ার্কস্পেস ও মডিউল" : "Workspaces & Modules"}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/demo/farmer"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.demo, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/demo/harvest"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.harvestPlanner, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/demo/plans"
                  className="rounded hover:text-white focus-ring"
                >
                  {language === "bn"
                    ? "বিক্রয় পরিকল্পনা তুলনা"
                    : "Plan Comparison (Plan A vs B)"}
                </Link>
              </li>
              <li>
                <Link
                  href="/marketplace"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.marketplace, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/demo/buyer"
                  className="rounded hover:text-white focus-ring"
                >
                  {language === "bn"
                    ? "ক্রেতার চাহিদা ও প্রস্তাব"
                    : "Buyer Demand & Offers"}
                </Link>
              </li>
              <li>
                <Link
                  href="/demo/equipment"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.equipment, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/demo/cooperative"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.cooperative, language)}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-[#9BB6A4] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {language === "bn"
              ? "ডেমো বিজ্ঞপ্তি: প্রদর্শনের সমস্ত এআই প্রিভিউ, দাম, ক্রেতা ও স্লট সিমুলেটেড নমুনা তথ্য। কোনো লাইভ এআই বা ব্যাকএন্ড চালু নেই।"
              : "Preview notice: Interactive frontend preview with simulated sample data. Live AI, database, and real transactions are not active."}
          </p>
          <p>
            {language === "bn"
              ? "স্থানীয় কৃষি ছবিসমূহ এআই-নির্মিত ডেমো ভিজ্যুয়াল; প্রশাসনিক অবস্থান তথ্য nuhil/bangladesh-geocode (MIT / BBS) থেকে।"
              : "Local visuals are AI-generated assets; BD geo hierarchy sourced from nuhil/bangladesh-geocode (MIT / BBS)."}
          </p>
        </div>
      </div>
    </footer>
  );
}
