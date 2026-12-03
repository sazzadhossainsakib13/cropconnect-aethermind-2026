"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bell,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Cpu,
  Handshake,
  MapPin,
  PackagePlus,
  Scale,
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
import { formatBdt, formatDisplayDate, formatKg } from "@/lib/formatting";
import { tText } from "@/lib/translations";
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
  | "ai-intelligence"
  | "fairprice"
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

  const navItems: DashboardNavItem[] = [
    {
      id: "my-farm",
      label: { en: "My Farm", bn: "আমার খামার" },
      icon: Sprout,
    },
    {
      id: "harvest-planner",
      label: { en: "Crop / Harvest Planner", bn: "ফসল পরিকল্পনা" },
      icon: ClipboardList,
    },
    {
      id: "ai-intelligence",
      label: { en: "AI Harvest Intelligence", bn: "এআই হারভেস্ট প্রিভিউ" },
      icon: Cpu,
    },
    {
      id: "fairprice",
      label: { en: "FairPrice & Net Return", bn: "ন্যায্যমূল্য ও নিট আয়" },
      icon: Scale,
    },
    {
      id: "produce-listing",
      label: { en: "Produce Listing", bn: "ফসল তালিকাভুক্তি" },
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
      label: { en: "Equipment Booking", bn: "যন্ত্রপাতি বুকিং" },
      icon: Tractor,
    },
    {
      id: "notifications",
      label: { en: "Notifications Preview", bn: "বিজ্ঞপ্তি প্রিভিউ" },
      icon: Bell,
      badge: String(FARMER_SAMPLE_NOTIFICATIONS.length),
    },
    {
      id: "profile",
      label: { en: "Profile Preview", bn: "প্রোফাইল প্রিভিউ" },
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
    if (!Number.isFinite(listMinPrice) || listMinPrice < 5 || !Number.isFinite(listMaxPrice) || listMaxPrice < listMinPrice) {
      setListingError(
        language === "bn"
          ? "অনুগ্রহ করে সঠিক ন্যূনতম ও সর্বোচ্চ দর (ন্যূনতম ৫ টাকা) দিন।"
          : "Please enter valid min/max BDT/kg rates (min >= 5, max >= min)."
      );
      return;
    }
    setListingError(null);
    const chosen = CROP_OPTIONS.find((c) => c.id === listCrop) ?? CROP_OPTIONS[0];
    const divName = getDivisionById(harvestDraft.locationSelection.divisionId)?.name ?? "Dhaka";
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
        en: "Sample farmer listing awaiting buyer coordination",
        bn: "ক্রেতা সমন্বয়ের অপেক্ষায় নমুনা তালিকা",
      },
      image: "/images/hero-tomato-harvest.jpg",
      sampleTag: { en: "Added in Demo Session", bn: "ডেমো সেশনে যুক্ত" },
    });
    setListingCreatedMsg(
      language === "bn"
        ? "নমুনা ফসল তালিকা অস্থায়ী UI স্টেটে যুক্ত হয়েছে (সার্ভারে সংরক্ষিত নয়)।"
        : "Sample produce listing added to temporary demo state (not saved to a backend)."
    );
  };

  return (
    <DashboardShell
      role="farmer"
      roleTitle={{ en: "Farmer Demo", bn: "কৃষক ডেমো" }}
      userName={SAMPLE_FARMER.name}
      userSubtitle={{
        en: `${SAMPLE_FARMER.upazila.en}, ${SAMPLE_FARMER.district.en}`,
        bn: `${SAMPLE_FARMER.upazila.bn}, ${SAMPLE_FARMER.district.bn}`,
      }}
      navItems={navItems}
      activeSection={section}
      onSelectSection={(id) => setSection(id as FarmerSection)}
    >
      <div className="space-y-6">
        {section === "my-farm" ? (
          <>
            <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#176B3A]">
                    {tText(SAMPLE_FARMER.sampleBadge, language)}
                  </span>
                  <h1 className="mt-1 text-2xl font-bold text-[#103B2A]">
                    {language === "bn" ? "আমার খামার ড্যাশবোর্ড" : "My Farm Overview"}
                  </h1>
                  <p className="mt-1 text-sm text-[#4A6355]">
                    {tText(SAMPLE_FARMER.cooperativeNote, language)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSection("harvest-planner")}
                    className="min-h-[40px] rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                  >
                    {language === "bn" ? "ফসল পরিকল্পনা করুন" : "Open Harvest Planner"}
                  </button>
                  <Link
                    href="/demo/ai-intelligence"
                    className="inline-flex min-h-[40px] items-center rounded-xl border border-[#176B3A] bg-white px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
                  >
                    AI Intelligence Center
                  </Link>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4">
                  <p className="text-xs font-semibold text-[#4A6355]">Active Harvest Lot</p>
                  <p className="mt-1 text-lg font-bold text-[#103B2A]">{cropName}</p>
                  <p className="text-sm font-semibold text-[#176B3A] tabular-nums">
                    {formatKg(harvestDraft.quantityKg, language)} • {harvestDraft.grade}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4">
                  <p className="text-xs font-semibold text-[#4A6355]">Harvest Window</p>
                  <p className="mt-1 text-base font-bold text-[#103B2A] tabular-nums">
                    {formatDisplayDate(harvestDraft.earliestDate, language)}
                  </p>
                  <p className="text-xs text-[#4A6355] tabular-nums">
                    to {formatDisplayDate(harvestDraft.latestDate, language)}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4">
                  <p className="text-xs font-semibold text-[#4A6355]">
                    Plan A vs B Net Preview
                  </p>
                  <p className="mt-1 text-lg font-bold text-[#176B3A] tabular-nums">
                    +BDT {PLAN_DIFFERENCE_BDT} difference
                  </p>
                  <button
                    type="button"
                    onClick={() => setSection("fairprice")}
                    className="mt-1 text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
                  >
                    Inspect FairPrice comparison
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
                <h2 className="text-base font-bold text-[#103B2A]">
                  Recent Sample Alerts
                </h2>
                <div className="mt-3 space-y-2.5">
                  {FARMER_SAMPLE_NOTIFICATIONS.slice(0, 2).map((n) => (
                    <div
                      key={n.id}
                      className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3 text-xs"
                    >
                      <p className="font-bold text-[#103B2A]">{tText(n.title, language)}</p>
                      <p className="mt-0.5 text-[#4A6355]">{tText(n.detail, language)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
                <h2 className="text-base font-bold text-[#103B2A]">
                  Next Recommended Step in Flow
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#4A6355]">
                  Farmer → Harvest Planner → AI Intelligence → FairPrice Net Return →
                  Buyer Offer → Equipment Booking.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSection("ai-intelligence")}
                    className="min-h-[38px] rounded-xl bg-[#176B3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                  >
                    Preview AI Intelligence
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection("equipment-booking")}
                    className="min-h-[38px] rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-3.5 py-2 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
                  >
                    Check Equipment Slots
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : null}

        {section === "harvest-planner" ? <HarvestPlannerView /> : null}

        {section === "ai-intelligence" ? (
          <div className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <span className="inline-block rounded-md border border-[#E7C67A] bg-[#FEF6E6] px-2.5 py-0.5 text-xs font-semibold text-[#6E4B0A]">
              AI Feature Preview — Simulated Data, No Live AI
            </span>
            <h1 className="text-2xl font-bold text-[#103B2A]">
              AI Harvest Intelligence Preview
            </h1>
            <p className="text-sm text-[#4A6355]">
              “The farmer&apos;s preferred harvest period (14–18 Dec) overlaps with a
              possible buyer collection window (15 Dec). Equipment availability
              still requires confirmation.”
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-4">
                <p className="text-xs font-bold text-[#103B2A]">
                  Group Selling Concept (Sreepur Cluster)
                </p>
                <p className="mt-1 text-sm text-[#173326]">
                  500 kg + 350 kg + 450 kg = <strong>1,300 kg</strong> combined supply
                  toward a 1,200 kg wholesale order.
                </p>
              </div>
              <div className="rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-4">
                <p className="text-xs font-bold text-[#103B2A]">
                  Explainable AI Pipeline
                </p>
                <p className="mt-1 text-sm text-[#4A6355]">
                  Farmer Input → Evidence → Constraints → Plan Comparison → Farmer
                  Confirmation.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/demo/ai-intelligence"
                className="inline-flex min-h-[42px] items-center rounded-xl bg-[#176B3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
              >
                Open Full AI Intelligence Center
              </Link>
              <Link
                href="/demo/cooperative"
                className="inline-flex min-h-[42px] items-center rounded-xl border border-[#176B3A] bg-white px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
              >
                Inspect Cooperative Pooling View
              </Link>
            </div>
          </div>
        ) : null}

        {section === "fairprice" ? (
          <div className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <span className="inline-block rounded-md border border-[#E7C67A] bg-[#FEF6E6] px-2.5 py-0.5 text-xs font-semibold text-[#6E4B0A]">
              Illustrative Demo — Simulated Data
            </span>
            <h1 className="text-2xl font-bold text-[#103B2A]">
              FairPrice & Net Return Comparison
            </h1>
            <div className="grid gap-4 sm:grid-cols-2">
              {ILLUSTRATIVE_PLANS.slice(0, 2).map((plan) => (
                <div
                  key={plan.id}
                  className="rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-4"
                >
                  <p className="text-xs font-bold text-[#176B3A]">{plan.code}</p>
                  <h2 className="text-base font-bold text-[#103B2A]">
                    {tText(plan.title, language)}
                  </h2>
                  <p className="mt-2 text-2xl font-bold text-[#176B3A] tabular-nums">
                    {formatBdt(plan.estimatedNet, language)} net
                  </p>
                  <p className="text-xs text-[#4A6355] tabular-nums">
                    Gross {formatBdt(plan.grossSale, language)} − Expenses{" "}
                    {formatBdt(plan.totalExpense, language)}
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
                </div>
              ))}
            </div>
            <Link
              href="/demo/plans"
              className="inline-flex min-h-[42px] items-center rounded-xl bg-[#176B3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
            >
              Open Full Plan Comparison & Chart
            </Link>
          </div>
        ) : null}

        {section === "produce-listing" ? (
          <div className="space-y-6">
            <form
              noValidate
              onSubmit={handleCreateDemoListing}
              className="rounded-2xl border border-[#D7E2D8] bg-white p-6"
            >
              <h1 className="text-xl font-bold text-[#103B2A]">
                Publish Sample Produce Listing (Demo State)
              </h1>
              <p className="mt-1 text-xs text-[#4A6355]">
                Adds a fictional listing into temporary client-side marketplace state.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <div>
                  <label htmlFor="fl-crop" className="block text-xs font-semibold text-[#173326]">
                    Crop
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
                    Quantity (kg)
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
                    Grade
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
                    Min BDT/kg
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
                    Max BDT/kg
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
                  Add Sample Produce Listing
                </button>
                <Link
                  href="/marketplace"
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-4 py-2 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
                >
                  View in Marketplace
                </Link>
              </div>
            </form>

            <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6">
              <h2 className="text-base font-bold text-[#103B2A]">
                Active Sample Listings ({farmerListings.length})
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
                      {item.indicativeMinBdt}–{item.indicativeMaxBdt} BDT/kg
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
                Sample Buyer Offers
              </h1>
              <Link
                href="/demo/buyer"
                className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
              >
                Open Full Buyer View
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
                      <p className="text-xs text-[#4A6355]">
                        {tText(buyer.cropLabel, language)} •{" "}
                        {formatKg(buyer.requiredVolumeKg, language)} •{" "}
                        {formatBdt(buyer.indicativePricePerKg, language)}/kg
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge
                        state={sent ? "pending" : buyer.offerStatus}
                        label={sent ? "Offer Sent (Demo)" : "Sample Demand"}
                      />
                      <button
                        type="button"
                        disabled={sent}
                        onClick={() => sendSampleBuyerOffer(buyer.id)}
                        className="min-h-[36px] rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50 hover:bg-[#103B2A] focus-ring"
                      >
                        {sent ? "Pending (Demo)" : "Send Offer (Demo)"}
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
                Equipment Booking Preview
              </h1>
              <Link
                href="/demo/equipment"
                className="text-xs font-semibold text-[#176B3A] hover:underline focus-ring rounded"
              >
                Open Full Equipment Calendar
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {DEMO_EQUIPMENT_ITEMS.map((eq) => {
                const requested = (requestedEquipmentSlots[eq.id] ?? []).includes(
                  "2026-12-16"
                );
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
                      {requested ? "Dec 16 Requested (Demo)" : "Request Dec 16 Sample Slot"}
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
              Notifications Preview (Static Demo)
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
                <dt className="text-xs text-[#4A6355]">Location</dt>
                <dd className="flex items-center gap-1 font-bold text-[#103B2A]">
                  <MapPin className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
                  {tText(SAMPLE_FARMER.upazila, language)},{" "}
                  {tText(SAMPLE_FARMER.district, language)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4A6355]">Local Market</dt>
                <dd className="font-bold text-[#103B2A]">
                  {tText(SAMPLE_FARMER.localMarket, language)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4A6355]">Plot Size</dt>
                <dd className="font-bold text-[#103B2A] tabular-nums">
                  {SAMPLE_FARMER.farmSizeDecimal} decimals
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4A6355]">Data Privacy Note</dt>
                <dd className="text-xs text-[#4A6355]">
                  Fictional sample farmer only — no real personal data stored.
                </dd>
              </div>
            </dl>
          </div>
        ) : null}
      </div>
    </DashboardShell>
  );
}
