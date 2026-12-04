"use client";

import Link from "next/link";
import { Sprout } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { UI_COPY, tText } from "@/lib/translations";

export function SiteFooter() {
  const { language } = useDemo();

  return (
    <footer className="border-t border-[#D7E2D8] bg-[#103B2A] text-[#DCE8DF]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#176B3A] text-white">
                <Sprout className="h-4 w-4" aria-hidden="true" />
              </span>
              <span translate="no" className="text-base font-bold text-white">
                CropConnect
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium text-[#D9A441]">
              {tText(UI_COPY.brand.tagline, language)}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#C6D8CB]">
              {language === "bn"
                ? "বাংলাদেশের কৃষকদের ফসল বিক্রি, ক্রেতা সংযোগ এবং কৃষি যন্ত্রপাতি ভাড়ার সহজ সেবা।"
                : "Simple harvest planning, buyer offers, marketplace listings, and farm equipment scheduling."}
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              {language === "bn" ? "সেবাসমূহ" : "Services"}
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/" className="rounded hover:text-white focus-ring">
                  {tText(UI_COPY.nav.home, language)}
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
                  href="/marketplace"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.marketplace, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/farmer"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.farmerDashboard, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/demo/buyer"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.buyerOffers, language)}
                </Link>
              </li>
              <li>
                <Link
                  href="/demo/harvest"
                  className="rounded hover:text-white focus-ring"
                >
                  {tText(UI_COPY.nav.planMaking, language)}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              {tText(UI_COPY.nav.switchRole, language)}
            </h2>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/login/farmer"
                  className="rounded hover:text-white focus-ring"
                >
                  {language === "bn" ? "কৃষক অ্যাকাউন্ট (নমুনা)" : "Farmer Preview"}
                </Link>
              </li>
              <li>
                <Link
                  href="/login/equipment-owner"
                  className="rounded hover:text-white focus-ring"
                >
                  {language === "bn" ? "যন্ত্রপাতি মালিক (নমুনা)" : "Equipment Owner Preview"}
                </Link>
              </li>
              <li>
                <Link
                  href="/login/customer"
                  className="rounded hover:text-white focus-ring"
                >
                  {language === "bn" ? "মার্কেটপ্লেস ক্রেতা (নমুনা)" : "Buyer Preview"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/15 pt-4 text-[11px] text-[#9BB6A4] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {language === "bn"
              ? "নমুনা তথ্য — লাইভ AI নয়। প্রদর্শনের সমস্ত দাম, প্রস্তাব ও বুকিং কেবল নমুনা।"
              : "Sample data — no live AI. Displayed prices, offers, and bookings are sample data only."}
          </p>
          <p>
            {language === "bn"
              ? "বাংলাদেশ এলাকা তথ্য: nuhil/bangladesh-geocode (MIT / BBS)"
              : "Bangladesh area hierarchy: nuhil/bangladesh-geocode (MIT / BBS)"}
          </p>
        </div>
      </div>
    </footer>
  );
}
