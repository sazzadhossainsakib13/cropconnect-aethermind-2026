"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ClipboardCheck,
  Handshake,
  Home,
  LayoutDashboard,
  Sprout,
  Store,
  Tractor,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { CROP_OPTIONS } from "@/data/demo-harvests";
import { ILLUSTRATIVE_PLANS } from "@/data/demo-plans";
import {
  formatAdminName,
  getDistrictById,
  getSubdistrictById,
} from "@/lib/bd-geo";
import {
  formatBdt,
  formatCount,
  formatDisplayDate,
  formatKg,
} from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";

export function LandingView() {
  const { language, harvestDraft, sentBuyerOffers, farmerListings } = useDemo();
  const sentCount = Object.values(sentBuyerOffers).filter(Boolean).length;

  const cropObj = CROP_OPTIONS.find((c) => c.id === harvestDraft.crop);
  const cropName = cropObj ? tText(cropObj.label, language) : harvestDraft.crop;
  const distObj = getDistrictById(harvestDraft.locationSelection.districtId);
  const subObj = getSubdistrictById(harvestDraft.locationSelection.subdistrictId);
  const displayUpazila = subObj ? formatAdminName(subObj, language) : harvestDraft.upazila;
  const displayDistrict = distObj ? formatAdminName(distObj, language) : harvestDraft.district;
  const planA = ILLUSTRATIVE_PLANS[0];

  const services = [
    {
      href: "/#today-summary",
      icon: Home,
      title: UI_COPY.nav.home,
      hint: {
        en: "Today's summary",
        bn: "আজকের ফসল সারসংক্ষেপ",
      },
      accent: false,
    },
    {
      href: "/demo/equipment",
      icon: Tractor,
      title: UI_COPY.nav.equipment,
      hint: {
        en: "Tractor, pickup & pump",
        bn: "ট্রাক্টর, পিকআপ ও পাম্প",
      },
      accent: false,
    },
    {
      href: "/marketplace",
      icon: Store,
      title: UI_COPY.nav.marketplace,
      hint: {
        en: `${formatCount(farmerListings.length, "en")} sample listings`,
        bn: `${formatCount(farmerListings.length, "bn")}টি নমুনা ফসল তালিকা`,
      },
      accent: false,
    },
    {
      href: "/dashboard/farmer",
      icon: LayoutDashboard,
      title: UI_COPY.nav.farmerDashboard,
      hint: {
        en: "My crop, offers & slots",
        bn: "আমার ফসল ও প্রস্তাব",
      },
      accent: true,
    },
    {
      href: "/demo/buyer",
      icon: Handshake,
      title: UI_COPY.nav.buyerOffers,
      hint: {
        en: `${formatCount(2 + sentCount, "en")} active buyer offers`,
        bn: `${formatCount(2 + sentCount, "bn")}টি নমুনা ক্রেতার প্রস্তাব`,
      },
      accent: false,
    },
    {
      href: "/demo/harvest",
      icon: ClipboardCheck,
      title: UI_COPY.nav.planMaking,
      hint: {
        en: "Plan harvest & selling",
        bn: "সহজে বিক্রয় পরিকল্পনা",
      },
      accent: false,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Direct Farmer-First Welcome */}
      <section className="space-y-1.5">
        <h1 className="text-2xl font-bold leading-snug text-[#103B2A] sm:text-3xl">
          {tText(UI_COPY.hero.headline, language)}
        </h1>
        <p className="text-sm text-[#4A6355] sm:text-base">
          {tText(UI_COPY.hero.supporting, language)}
        </p>
      </section>

      {/* Six Main Service Tiles */}
      <section
        aria-label={language === "bn" ? "মূল সেবাসমূহ" : "Main services"}
        className="mt-5 grid grid-cols-1 gap-3 min-[340px]:grid-cols-2 sm:gap-4 lg:grid-cols-3"
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Link
              key={service.title.en}
              href={service.href}
              className={`group flex min-h-[104px] flex-col justify-between rounded-2xl border p-4 shadow-xs transition-colors focus-ring sm:min-h-[120px] sm:p-5 ${
                service.accent
                  ? "border-[#176B3A] bg-[#176B3A] text-white hover:bg-[#103B2A]"
                  : "border-[#D7E2D8] bg-white text-[#103B2A] hover:border-[#176B3A] hover:bg-[#FAFDF9]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    service.accent
                      ? "bg-white/15 text-white"
                      : "bg-[#E6F4EC] text-[#176B3A]"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowRight
                  className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                    service.accent ? "text-white/80" : "text-[#4A6355]"
                  }`}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-3">
                <p
                  className={`text-sm font-bold sm:text-base ${
                    service.accent ? "text-white" : "text-[#103B2A]"
                  }`}
                >
                  {tText(service.title, language)}
                </p>
                <p
                  className={`mt-0.5 text-xs ${
                    service.accent ? "text-[#DCE8DF]" : "text-[#4A6355]"
                  }`}
                >
                  {tText(service.hint, language)}
                </p>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Single Compact Useful Harvest Summary */}
      <section
        id="today-summary"
        aria-label={language === "bn" ? "আমার আসন্ন ফসলের তথ্য" : "Upcoming harvest summary"}
        className="mt-6 scroll-mt-20 rounded-2xl border border-[#D7E2D8] bg-white p-4 shadow-xs sm:p-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#176B3A]">
                <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
                {language === "bn" ? "আসন্ন ফসল (নমুনা)" : "Upcoming Harvest (Sample)"}
              </span>
              <span className="rounded-md border border-[#E7C67A] bg-[#FEF6E6] px-2 py-0.5 text-[11px] font-medium text-[#6E4B0A]">
                {tText(UI_COPY.banners.illustrativeDemo, language)}
              </span>
            </div>

            <p className="text-base font-bold text-[#103B2A] tabular-nums">
              {cropName} ({formatKg(harvestDraft.quantityKg, language)}) —{" "}
              {displayUpazila}, {displayDistrict}
            </p>

            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4A6355] tabular-nums">
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
                {formatDisplayDate(harvestDraft.earliestDate, language)} –{" "}
                {formatDisplayDate(harvestDraft.latestDate, language)}
              </span>
              <span>
                {language === "bn"
                  ? `সম্ভাব্য নিট (প্ল্যান এ): ${formatBdt(planA.estimatedNet, language)}`
                  : `Sample Net (Plan A): ${formatBdt(planA.estimatedNet, language)}`}
              </span>
            </p>
          </div>

          <Link
            href="/demo/harvest"
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-xl border border-[#176B3A] bg-[#E6F4EC] px-4 py-2 text-xs font-bold text-[#103B2A] transition-colors hover:bg-[#176B3A] hover:text-white focus-ring"
          >
            {language === "bn" ? "ফসল পরিকল্পনা দেখুন" : "Open Plan Making"}
          </Link>
        </div>
      </section>
    </div>
  );
}
