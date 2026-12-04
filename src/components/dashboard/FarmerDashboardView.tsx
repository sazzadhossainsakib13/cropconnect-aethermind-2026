"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bell,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Handshake,
  Lightbulb,
  MapPin,
  PackagePlus,
  Sprout,
  Tractor,
  User,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { SAMPLE_FARMER } from "@/data/demo-farmers";
import { CROP_OPTIONS } from "@/data/demo-harvests";
import { DEMO_BUYER_DEMANDS } from "@/data/demo-buyers";
import { DEMO_EQUIPMENT_ITEMS } from "@/data/demo-equipment";
import { ILLUSTRATIVE_PLANS, PLAN_DIFFERENCE_BDT } from "@/data/demo-plans";
import { FARMER_SAMPLE_NOTIFICATIONS } from "@/data/demo-roles";
import { getDivisionById } from "@/lib/bd-geo";
import {
  formatBdt,
  formatCount,
  formatDisplayDate,
  formatKg,
} from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import {
  DashboardShell,
  type DashboardNavItem,
} from "@/components/dashboard/DashboardShell";
import { HarvestPlannerView } from "@/components/forms/HarvestPlannerView";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { CropGrade, CropId } from "@/types/demo";

type FarmerSection =
  | "my-farm"
  | "harvest-planner"
  | "produce-listing"
  | "buyer-offers"
  | "equipment-booking"
  | "notifications"
  | "profile";

export function FarmerDashboardView() {
  const {
    language,
    harvestDraft,
    farmerListings,
    addFarmerListing,
    sentBuyerOffers,
    sendSampleBuyerOffer,
    requestedEquipmentSlots,
    requestEquipmentSlot,
  } = useDemo();

  const [section, setSection] = useState<FarmerSection>("my-farm");

  // Demo Produce Listing Form State
  const [listCrop, setListCrop] = useState<CropId>("tomato");
  const [listQty, setListQty] = useState<number>(500);
  const [listGrade, setListGrade] = useState<CropGrade>("Grade A");
  const [listMinPrice, setListMinPrice] = useState<number>(31);
  const [listMaxPrice, setListMaxPrice] = useState<number>(35);
  const [listingCreatedMsg, setListingCreatedMsg] = useState<string | null>(
    null
  );
  const [listingError, setListingError] = useState<string | null>(null);

  const sentCount = Object.values(sentBuyerOffers).filter(Boolean).length;
  const pendingOfferCount = DEMO_BUYER_DEMANDS.length - sentCount;

  const navItems: DashboardNavItem[] = [
    {
      id: "my-farm",
      label: { en: "My Farm", bn: "আমার খামার" },
      icon: Sprout,
    },
    {
      id: "harvest-planner",
      label: { en: "Plan Making", bn: "ফসল পরিকল্পনা" },
      icon: ClipboardList,
    },
    {
      id: "produce-listing",
      label: { en: "Produce Listing", bn: "ফসল বিক্রি তালিকা" },
      icon: PackagePlus,
      badge: String(farmerListings.length),
    },
    {
      id: "buyer-offers",
      label: { en: "Buyer Offers", bn: "ক্রেতার প্রস্তাব" },
      icon: Handshake,
      badge: String(DEMO_BUYER_DEMANDS.length),
    },
    {
      id: "equipment-booking",
      label: { en: "Equipment", bn: "যন্ত্রপাতি" },
      icon: Tractor,
    },
    {
      id: "notifications",
      label: { en: "Notifications", bn: "বার্তা ও বিজ্ঞপ্তি" },
      icon: Bell,
      badge: String(FARMER_SAMPLE_NOTIFICATIONS.length),
    },
    {
      id: "profile",
      label: { en: "Profile", bn: "প্রোফাইল" },
      icon: User,
    },
  ];

  const cropObj = CROP_OPTIONS.find((c) => c.id === harvestDraft.crop);
  const cropName = cropObj ? tText(cropObj.label, language) : harvestDraft.crop;

  const handleCreateDemoListing = (e: React.FormEvent) => {
    e.preventDefault();
    setListingCreatedMsg(null);
    if (!Number.isFinite(listQty) || listQty < 50) {
      setListingError(
        language === "bn"
          ? "অনুগ্রহ করে ন্যূনতম ৫০ কেজি পরিমাণ দিন।"
          : "Please enter a quantity of at least 50 kg."
      );
      return;
    }
    if (
      !Number.isFinite(listMinPrice) ||
      listMinPrice < 5 ||
      !Number.isFinite(listMaxPrice) ||
      listMaxPrice < listMinPrice
    ) {
      setListingError(
        language === "bn"
          ? "অনুগ্রহ করে সঠিক ন্যূনতম ও সর্বোচ্চ দর (ন্যূনতম ৫ টাকা) দিন।"
          : "Please enter valid min/max BDT/kg rates (min >= 5, max >= min)."
      );
      return;
    }
    setListingError(null);
    const chosen =
      CROP_OPTIONS.find((c) => c.id === listCrop) ?? CROP_OPTIONS[0];
    const divName =
      getDivisionById(harvestDraft.locationSelection.divisionId)?.name ??
      "Dhaka";
    addFarmerListing({
      id: `prod-demo-${Date.now()}`,
      crop: listCrop,
      cropLabel: chosen.label,
      category: { en: "Fresh Vegetables", bn: "তাজা সবজি" },
      farmerName: SAMPLE_FARMER.name,
      divisionName: divName,
      districtName: harvestDraft.district || "Gazipur",
      upazilaName: harvestDraft.upazila || "Sreepur",
      quantityKg: listQty,
      grade: listGrade,
      indicativeMinBdt: listMinPrice,
      indicativeMaxBdt: listMaxPrice,
      harvestWindow: {
        en: `${formatDisplayDate(harvestDraft.earliestDate, "en")} – ${formatDisplayDate(harvestDraft.latestDate, "en")}`,
        bn: `${formatDisplayDate(harvestDraft.earliestDate, "bn")} – ${formatDisplayDate(harvestDraft.latestDate, "bn")}`,
      },
      equipmentNeed: {
        en: harvestDraft.equipmentRequirement,
        bn: harvestDraft.equipmentRequirement,
      },
      buyerRequirement: {
        en: "Sample listing open for buyer offers",
        bn: "ক্রেতার প্রস্তাবের জন্য নমুনা তালিকা",
      },
      image: "/images/hero-tomato-harvest.jpg",
      sampleTag: { en: "Added (Sample)", bn: "নতুন (নমুনা)" },
    });
    setListingCreatedMsg(
      language === "bn"
        ? "নমুনা ফসল তালিকা যুক্ত হয়েছে (কেবল প্রদর্শনের জন্য)।"
        : "Sample produce listing added in temporary UI state."
    );
  };

  return (
    <DashboardShell
      role="farmer"
      roleTitle={{ en: "Farmer Workspace", bn: "কৃষক অ্যাকাউন্ট" }}
      userName={SAMPLE_FARMER.name}
      userSubtitle={{
        en: `${SAMPLE_FARMER.upazila.en}, ${SAMPLE_FARMER.district.en}`,
        bn: `${SAMPLE_FARMER.upazila.bn}, ${SAMPLE_FARMER.district.bn}`,
      }}
      navItems={navItems}
      activeSection={section}
      onSelectSection={(id) => setSection(id as FarmerSection)}
    >
      <div className="space-y-5">
        {section === "my-farm" ? (
          <>
            {/* Essential Farmer Overview First */}
            <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5 shadow-xs sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-block rounded-md border border-[#E7C67A] bg-[#FEF6E6] px-2 py-0.5 text-[11px] font-semibold text-[#6E4B0A]">
                    {tText(UI_COPY.banners.illustrativeDemo, language)}
                  </span>
                  <h1 className="mt-1.5 text-xl font-bold text-[#103B2A] sm:text-2xl">
                    {language === "bn"
                      ? "আমার খামার — আজকের সংক্ষেপ"
                      : "My Farm Overview"}
                  </h1>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSection("harvest-planner")}
                    className="min-h-[40px] rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                  >
                    {language === "bn"
                      ? "নতুন পরিকল্পনা করুন"
                      : "Plan Making"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection("produce-listing")}
                    className="min-h-[40px] rounded-xl border border-[#176B3A] bg-white px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
                  >
                    {language === "bn" ? "ফসল বিক্রয় পোস্ট" : "Post Produce"}
                  </button>
                </div>
              </div>

              {/* 4 Essential Cards: My Crop, Upcoming Harvest, Active Listing, Pending Offer */}
              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                <div className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3.5 sm:p-4">
                  <p className="text-xs font-semibold text-[#4A6355]">
                    {tText(UI_COPY.farmerDashboard.cropSummary, language)}
                  </p>
                  <p className="mt-1 text-base font-bold text-[#103B2A] sm:text-lg">
                    {cropName}
                  </p>
                  <p className="text-xs font-semibold text-[#176B3A] tabular-nums">
                    {formatKg(harvestDraft.quantityKg, language)}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3.5 sm:p-4">
                  <p className="text-xs font-semibold text-[#4A6355]">
                    {tText(UI_COPY.farmerDashboard.activePlanTitle, language)}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#103B2A] tabular-nums sm:text-base">
                    {formatDisplayDate(harvestDraft.earliestDate, language)}
                  </p>
                  <p className="text-xs text-[#4A6355] tabular-nums">
                    – {formatDisplayDate(harvestDraft.latestDate, language)}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3.5 sm:p-4">
                  <p className="text-xs font-semibold text-[#4A6355]">
                    {language === "bn" ? "সক্রিয় তালিকা" : "Active Listings"}
                  </p>
                  <p className="mt-1 text-base font-bold text-[#103B2A] tabular-nums sm:text-lg">
                    {language === "bn"
                      ? `${formatCount(farmerListings.length, "bn")}টি`
                      : `${farmerListings.length}`}
                  </p>
                  <Link
                    href="/marketplace"
                    className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
                  >
                    {language === "bn" ? "মার্কেটপ্লেস দেখুন" : "View Marketplace"}
                  </Link>
                </div>

                <div className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3.5 sm:p-4">
                  <p className="text-xs font-semibold text-[#4A6355]">
                    {tText(UI_COPY.farmerDashboard.pendingOffers, language)}
                  </p>
                  <p className="mt-1 text-base font-bold text-[#176B3A] tabular-nums sm:text-lg">
                    {language === "bn"
                      ? `${formatCount(pendingOfferCount, "bn")}টি (${formatBdt(35, "bn")}/কেজি)`
                      : `${pendingOfferCount} (${formatBdt(35, "en")}/kg)`}
                  </p>
                  <Link
                    href="/demo/buyer"
                    className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
                  >
                    {language === "bn" ? "প্রস্তাব দেখুন" : "See Offers"}
                  </Link>
                </div>
              </div>
            </div>

            {/* Compact Sample Comparison & Quick Alert */}
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#176B3A]">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {language === "bn"
                      ? "বিক্রয় তুলনা (নমুনা তথ্য)"
                      : "Sample Selling Comparison"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#173326] tabular-nums">
                  {language === "bn"
                    ? `প্ল্যান এ-তে সম্ভাব্য নিট আয় ${formatBdt(ILLUSTRATIVE_PLANS[0].estimatedNet, "bn")} এবং স্থানীয় বাজারে ${formatBdt(ILLUSTRATIVE_PLANS[1].estimatedNet, "bn")} (পার্থক্য ${formatBdt(PLAN_DIFFERENCE_BDT, "bn")})।`
                    : `Sample Plan A nets ${formatBdt(ILLUSTRATIVE_PLANS[0].estimatedNet, "en")} vs. ${formatBdt(ILLUSTRATIVE_PLANS[1].estimatedNet, "en")} locally (${formatBdt(PLAN_DIFFERENCE_BDT, "en")} diff).`}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSection("buyer-offers")}
                    className="min-h-[38px] rounded-xl bg-[#176B3A] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                  >
                    {tText(UI_COPY.nav.buyerOffers, language)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection("equipment-booking")}
                    className="min-h-[38px] rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-3.5 py-1.5 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
                  >
                    {tText(UI_COPY.nav.equipment, language)}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
                <h2 className="text-sm font-bold text-[#103B2A]">
                  {language === "bn" ? "সাম্প্রতিক বিজ্ঞপ্তি (নমুনা)" : "Recent Alerts (Sample)"}
                </h2>
                <div className="mt-3 space-y-2">
                  {FARMER_SAMPLE_NOTIFICATIONS.slice(0, 2).map((n) => (
                    <div
                      key={n.id}
                      className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3 text-xs"
                    >
                      <p className="font-bold text-[#103B2A]">
                        {tText(n.title, language)}
                      </p>
                      <p className="mt-0.5 text-[#4A6355]">
                        {tText(n.detail, language)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : null}

        {section === "harvest-planner" ? <HarvestPlannerView /> : null}

        {section === "produce-listing" ? (
          <div className="space-y-6">
            <form
              noValidate
              onSubmit={handleCreateDemoListing}
              className="rounded-2xl border border-[#D7E2D8] bg-white p-6"
            >
              <h1 className="text-xl font-bold text-[#103B2A]">
                {language === "bn"
                  ? "বিক্রির জন্য ফসল যোগ করুন (নমুনা)"
                  : "Post Produce Listing (Sample)"}
              </h1>
              <p className="mt-1 text-xs text-[#4A6355]">
                {language === "bn"
                  ? "নমুনা হিসেবে মার্কেটপ্লেস তালিকায় ফসল যোগ করুন (সার্ভারে সংরক্ষিত নয়)।"
                  : "Adds a sample listing into temporary local state."}
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <div>
                  <label htmlFor="fl-crop" className="block text-xs font-semibold text-[#173326]">
                    {language === "bn" ? "ফসল" : "Crop"}
                  </label>
                  <select
                    id="fl-crop"
                    value={listCrop}
                    onChange={(e) => setListCrop(e.target.value as CropId)}
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm focus-ring"
                  >
                    {CROP_OPTIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {tText(c.label, language)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="fl-qty" className="block text-xs font-semibold text-[#173326]">
                    {language === "bn" ? "পরিমাণ (কেজি)" : "Quantity (kg)"}
                  </label>
                  <input
                    id="fl-qty"
                    type="number"
                    min={50}
                    value={listQty || ""}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setListQty(Number.isFinite(val) ? val : 0);
                    }}
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm tabular-nums focus-ring"
                  />
                </div>
                <div>
                  <label htmlFor="fl-grade" className="block text-xs font-semibold text-[#173326]">
                    {language === "bn" ? "মান / গ্রেড" : "Grade"}
                  </label>
                  <select
                    id="fl-grade"
                    value={listGrade}
                    onChange={(e) => setListGrade(e.target.value as CropGrade)}
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm focus-ring"
                  >
                    <option value="Grade A">Grade A</option>
                    <option value="Grade B">Grade B</option>
                    <option value="Mixed">Mixed</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="fl-min" className="block text-xs font-semibold text-[#173326]">
                    {language === "bn" ? "সর্বনিম্ন দর (টাকা)" : "Min BDT/kg"}
                  </label>
                  <input
                    id="fl-min"
                    type="number"
                    min={5}
                    value={listMinPrice || ""}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setListMinPrice(Number.isFinite(val) ? val : 0);
                    }}
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm tabular-nums focus-ring"
                  />
                </div>
                <div>
                  <label htmlFor="fl-max" className="block text-xs font-semibold text-[#173326]">
                    {language === "bn" ? "সর্বোচ্চ দর (টাকা)" : "Max BDT/kg"}
                  </label>
                  <input
                    id="fl-max"
                    type="number"
                    min={5}
                    value={listMaxPrice || ""}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setListMaxPrice(Number.isFinite(val) ? val : 0);
                    }}
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm tabular-nums focus-ring"
                  />
                </div>
              </div>

              {listingError ? (
                <p role="alert" className="mt-3 text-xs font-semibold text-[#9F2C22]">
                  {listingError}
                </p>
              ) : null}

              {listingCreatedMsg ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-3 text-xs font-medium text-[#103B2A]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
                  <span>{listingCreatedMsg}</span>
                </div>
              ) : null}

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="min-h-[42px] rounded-xl bg-[#176B3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  {language === "bn" ? "তালিকায় যোগ করুন" : "Add Sample Listing"}
                </button>
                <Link
                  href="/marketplace"
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-4 py-2 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
                >
                  {tText(UI_COPY.nav.marketplace, language)}
                </Link>
              </div>
            </form>

            <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6">
              <h2 className="text-base font-bold text-[#103B2A]">
                {language === "bn"
                  ? `সক্রিয় ফসল তালিকা (${farmerListings.length})`
                  : `Active Sample Listings (${farmerListings.length})`}
              </h2>
              <div className="mt-3 space-y-2.5">
                {farmerListings.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#103B2A]">
                        {tText(item.cropLabel, language)} ({item.grade})
                      </p>
                      <p className="text-[#4A6355]">
                        {item.upazilaName}, {item.districtName} •{" "}
                        {formatKg(item.quantityKg, language)}
                      </p>
                    </div>
                    <span className="font-bold text-[#176B3A] tabular-nums">
                      {item.indicativeMinBdt}–{item.indicativeMaxBdt}{" "}
                      {language === "bn" ? "টাকা/কেজি" : "BDT/kg"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {section === "buyer-offers" ? (
          <div className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-xl font-bold text-[#103B2A]">
                {tText(UI_COPY.nav.buyerOffers, language)}
              </h1>
              <Link
                href="/demo/buyer"
                className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
              >
                {language === "bn" ? "সব ক্রেতা দেখুন" : "View All Buyer Offers"}
              </Link>
            </div>

            <div className="space-y-3">
              {DEMO_BUYER_DEMANDS.map((buyer) => {
                const sent = Boolean(sentBuyerOffers[buyer.id]);
                return (
                  <div
                    key={buyer.id}
                    className="flex flex-col gap-3 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#103B2A]">
                        {tText(buyer.buyerName, language)}
                      </p>
                      <p className="text-xs text-[#4A6355] tabular-nums">
                        {tText(buyer.cropLabel, language)} •{" "}
                        {formatKg(buyer.requiredVolumeKg, language)} •{" "}
                        {formatBdt(buyer.indicativePricePerKg, language)}/
                        {language === "bn" ? "কেজি" : "kg"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge
                        state={sent ? "pending" : buyer.offerStatus}
                        label={
                          sent
                            ? tText(UI_COPY.common.offerSentPending, language)
                            : language === "bn"
                              ? "নমুনা চাহিদা"
                              : "Sample Offer"
                        }
                      />
                      <button
                        type="button"
                        disabled={sent}
                        onClick={() => sendSampleBuyerOffer(buyer.id)}
                        className="min-h-[36px] rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50 hover:bg-[#103B2A] focus-ring"
                      >
                        {sent
                          ? language === "bn"
                            ? "পাঠানো হয়েছে"
                            : "Sent"
                          : tText(UI_COPY.common.sendOffer, language)}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {section === "equipment-booking" ? (
          <div className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-xl font-bold text-[#103B2A]">
                {tText(UI_COPY.nav.equipment, language)}
              </h1>
              <Link
                href="/demo/equipment"
                className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
              >
                {language === "bn" ? "সব যন্ত্রপাতি দেখুন" : "View All Equipment"}
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {DEMO_EQUIPMENT_ITEMS.map((eq) => {
                const requested = (
                  requestedEquipmentSlots[eq.id] ?? []
                ).includes("2026-12-16");
                return (
                  <div
                    key={eq.id}
                    className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4"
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
                    <button
                      type="button"
                      disabled={requested}
                      onClick={() => requestEquipmentSlot(eq.id, "2026-12-16")}
                      className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-60 hover:bg-[#103B2A] focus-ring"
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {requested
                        ? language === "bn"
                          ? "১৬ ডিসে অনুরোধকৃত"
                          : "Dec 16 Requested"
                        : language === "bn"
                          ? "১৬ ডিসে ভাড়ার অনুরোধ"
                          : "Request Dec 16 Slot"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {section === "notifications" ? (
          <div className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <h1 className="text-xl font-bold text-[#103B2A]">
              {language === "bn" ? "বার্তা ও বিজ্ঞপ্তি (নমুনা)" : "Notifications (Sample)"}
            </h1>
            <div className="space-y-3">
              {FARMER_SAMPLE_NOTIFICATIONS.map((n) => (
                <div
                  key={n.id}
                  className={`rounded-xl border p-4 ${
                    n.tone === "gold"
                      ? "border-[#E7C67A] bg-[#FEF6E6]"
                      : "border-[#9FD0B2] bg-[#E6F4EC]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#103B2A]">
                      {tText(n.title, language)}
                    </p>
                    <span className="text-[11px] font-medium text-[#4A6355]">
                      {tText(n.timeLabel, language)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#173326]">
                    {tText(n.detail, language)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {section === "profile" ? (
          <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <span className="inline-block rounded-md bg-[#E6F4EC] px-2.5 py-0.5 text-xs font-semibold text-[#103B2A]">
              {tText(SAMPLE_FARMER.sampleBadge, language)}
            </span>
            <h1 className="mt-2 text-xl font-bold text-[#103B2A]">
              {tText(SAMPLE_FARMER.name, language)}
            </h1>
            <dl className="mt-4 grid gap-4 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#4A6355]">
                  {language === "bn" ? "এলাকা" : "Location"}
                </dt>
                <dd className="flex items-center gap-1 font-bold text-[#103B2A]">
                  <MapPin className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
                  {tText(SAMPLE_FARMER.upazila, language)},{" "}
                  {tText(SAMPLE_FARMER.district, language)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4A6355]">
                  {language === "bn" ? "স্থানীয় বাজার" : "Local Market"}
                </dt>
                <dd className="font-bold text-[#103B2A]">
                  {tText(SAMPLE_FARMER.localMarket, language)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4A6355]">
                  {language === "bn" ? "জমির পরিমাণ" : "Plot Size"}
                </dt>
                <dd className="font-bold text-[#103B2A] tabular-nums">
                  {language === "bn"
                    ? `${SAMPLE_FARMER.farmSizeDecimal} শতাংশ`
                    : `${SAMPLE_FARMER.farmSizeDecimal} decimals`}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4A6355]">
                  {language === "bn" ? "তথ্য নোট" : "Preview Note"}
                </dt>
                <dd className="text-xs text-[#4A6355]">
                  {tText(UI_COPY.banners.illustrativeDemo, language)}
                </dd>
              </div>
            </dl>
          </div>
        ) : null}
      </div>
    </DashboardShell>
  );
}
