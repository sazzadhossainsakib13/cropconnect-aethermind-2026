"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  MapPin,
  Package,
  Search,
  Tractor,
  X,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import {
  BD_DISTRICTS,
  BD_DIVISIONS,
  formatAdminName,
  getDistrictsForDivision,
} from "@/lib/bd-geo";
import { formatBdt, formatCount, formatKg } from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { CropId, ProduceListing } from "@/types/demo";

export function MarketplaceView() {
  const { language, farmerListings, marketplaceOffers, submitMarketplaceOffer } =
    useDemo();

  const [searchQuery, setSearchQuery] = useState("");
  const [cropFilter, setCropFilter] = useState<"all" | CropId>("all");
  const [divisionId, setDivisionId] = useState<string>("all");
  const [districtNameFilter, setDistrictNameFilter] = useState<string>("all");

  const [selectedListing, setSelectedListing] = useState<ProduceListing | null>(
    null
  );
  const [offerOrg, setOfferOrg] = useState(
    language === "bn" ? "ঢাকা ফ্রেশ পাইকারি কেন্দ্র (নমুনা)" : "Dhaka Fresh Hub (Sample)"
  );
  const [offerPrice, setOfferPrice] = useState<number>(35);
  const [offerError, setOfferError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedListing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedListing(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedListing]);

  const districtOptions = useMemo(() => {
    if (divisionId === "all") return BD_DISTRICTS;
    return getDistrictsForDivision(divisionId);
  }, [divisionId]);

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const divObj = BD_DIVISIONS.find((d) => d.id === divisionId);
    return farmerListings.filter((item) => {
      if (cropFilter !== "all" && item.crop !== cropFilter) return false;
      if (divObj && item.divisionName.toLowerCase() !== divObj.name.toLowerCase()) {
        return false;
      }
      if (
        districtNameFilter !== "all" &&
        item.districtName.toLowerCase() !== districtNameFilter.toLowerCase()
      ) {
        return false;
      }
      if (q) {
        const hay = `${item.cropLabel.en} ${item.cropLabel.bn} ${item.districtName} ${item.upazilaName} ${item.farmerName.en} ${item.farmerName.bn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [farmerListings, searchQuery, cropFilter, divisionId, districtNameFilter]);

  const handleOpenOffer = (listing: ProduceListing) => {
    setSelectedListing(listing);
    setOfferPrice(listing.indicativeMaxBdt);
    setOfferError(null);
  };

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedListing) return;
    if (!offerOrg.trim()) {
      setOfferError(
        language === "bn"
          ? "অনুগ্রহ করে ক্রেতা বা প্রতিষ্ঠানের নাম লিখুন।"
          : "Please enter a buyer name."
      );
      return;
    }
    if (!Number.isFinite(offerPrice) || offerPrice < 10 || offerPrice > 200) {
      setOfferError(
        language === "bn"
          ? "অনুগ্রহ করে ১০ থেকে ২০০ টাকার মধ্যে দর দিন।"
          : "Please enter a sample price between BDT 10 and 200/kg."
      );
      return;
    }
    setOfferError(null);
    submitMarketplaceOffer(selectedListing.id, offerPrice, offerOrg.trim());
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <IllustrativeBanner compact />
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#103B2A] sm:text-3xl">
              {tText(UI_COPY.nav.marketplace, language)}
            </h1>
            <p className="mt-1 text-sm text-[#4A6355]">
              {language === "bn"
                ? "খামারের ফসল খুঁজুন এবং নমুনা ক্রয় প্রস্তাব পাঠান।"
                : "Browse sample farm produce across Bangladesh and send a sample offer."}
            </p>
          </div>
          <span className="text-xs font-semibold text-[#176B3A] tabular-nums">
            {language === "bn"
              ? `${formatCount(filteredListings.length, "bn")}টি নমুনা ফসল`
              : `${filteredListings.length} sample listings`}
          </span>
        </div>
      </div>

      {/* Simple Search & Location Filters */}
      <div className="rounded-2xl border border-[#D7E2D8] bg-white p-4 shadow-xs">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="mp-search" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "ফসল বা এলাকা খুঁজুন" : "Search crop or area"}
            </label>
            <div className="relative mt-1">
              <Search
                className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#6B7F72]"
                aria-hidden="true"
              />
              <input
                id="mp-search"
                type="text"
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === "bn" ? "টমেটো, গাজীপুর…" : "Tomato, Gazipur…"}
                className="block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] pl-9 pr-3 text-sm text-[#173326] focus-ring"
              />
            </div>
          </div>

          <div>
            <label htmlFor="mp-crop" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "ফসল" : "Crop"}
            </label>
            <select
              id="mp-crop"
              value={cropFilter}
              onChange={(e) => setCropFilter(e.target.value as "all" | CropId)}
              className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
            >
              <option value="all">{language === "bn" ? "সকল ফসল" : "All Crops"}</option>
              <option value="tomato">{language === "bn" ? "টমেটো" : "Tomato"}</option>
              <option value="brinjal">{language === "bn" ? "বেগুন" : "Brinjal"}</option>
              <option value="bitter_gourd">{language === "bn" ? "করলা" : "Bitter Gourd"}</option>
              <option value="potato">{language === "bn" ? "আলু" : "Potato"}</option>
            </select>
          </div>

          <div>
            <label htmlFor="mp-division" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "বিভাগ (৮)" : "Division (8)"}
            </label>
            <select
              id="mp-division"
              value={divisionId}
              onChange={(e) => {
                setDivisionId(e.target.value);
                setDistrictNameFilter("all");
              }}
              className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
            >
              <option value="all">{language === "bn" ? "সকল বিভাগ" : "All Divisions"}</option>
              {BD_DIVISIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {formatAdminName(d, language)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="mp-district" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "জেলা (৬৪)" : "District (64)"}
            </label>
            <select
              id="mp-district"
              value={districtNameFilter}
              onChange={(e) => setDistrictNameFilter(e.target.value)}
              className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
            >
              <option value="all">{language === "bn" ? "সকল জেলা" : "All Districts"}</option>
              {districtOptions.map((dist) => (
                <option key={dist.id} value={dist.name}>
                  {formatAdminName(dist, language)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      {filteredListings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D7E2D8] bg-white p-10 text-center">
          <Package className="mx-auto h-8 w-8 text-[#65A66F]" aria-hidden="true" />
          <p className="mt-3 text-base font-bold text-[#103B2A]">
            {language === "bn"
              ? "এই ফিল্টারে কোনো ফসল পাওয়া যায়নি।"
              : "No produce listings match these filters."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setCropFilter("all");
              setDivisionId("all");
              setDistrictNameFilter("all");
            }}
            className="mt-4 min-h-[40px] rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
          >
            {language === "bn" ? "সব ফসল দেখুন" : "Reset Filters"}
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredListings.map((item) => {
            const submitted = marketplaceOffers[item.id];
            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#D7E2D8] bg-white shadow-xs"
              >
                <div className="grid sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <Image
                      src={item.image}
                      alt={tText(item.cropLabel, language)}
                      width={640}
                      height={480}
                      className="h-44 w-full object-cover sm:h-full"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-5 sm:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <StatusBadge
                          state="illustrative"
                          label={
                            language === "bn" ? "নমুনা ফসল" : "Sample Lot"
                          }
                        />
                        <span className="text-xs font-semibold text-[#4A6355]">
                          {item.grade}
                        </span>
                      </div>

                      <h2 className="mt-2 text-lg font-bold text-[#103B2A]">
                        {tText(item.cropLabel, language)}
                      </h2>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-[#4A6355]">
                        <MapPin className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
                        <span>
                          {item.upazilaName}, {item.districtName} •{" "}
                          {tText(item.farmerName, language)}
                        </span>
                      </p>

                      <div className="mt-3 flex items-baseline justify-between rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] px-3 py-2 tabular-nums">
                        <span className="text-sm font-bold text-[#103B2A]">
                          {formatKg(item.quantityKg, language)}
                        </span>
                        <span className="text-sm font-bold text-[#176B3A]">
                          {item.indicativeMinBdt}–{item.indicativeMaxBdt}{" "}
                          {language === "bn" ? "টাকা/কেজি" : "BDT/kg"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E6ECE7] pt-3">
                      <span className="text-xs text-[#4A6355]">
                        {submitted
                          ? language === "bn"
                            ? `প্রস্তাবিত: ${formatBdt(submitted.offeredPrice, language)}/কেজি`
                            : `Offered: ${formatBdt(submitted.offeredPrice, language)}/kg`
                          : tText(item.harvestWindow, language)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenOffer(item)}
                        className="inline-flex min-h-[40px] shrink-0 items-center rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                      >
                        {language === "bn" ? "বিস্তারিত ও প্রস্তাব" : "View & Offer"}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Offer Modal */}
      {selectedListing ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mp-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#176B3A]">
                  {tText(UI_COPY.banners.illustrativeDemo, language)}
                </span>
                <h2
                  id="mp-modal-title"
                  className="mt-1 text-xl font-bold text-[#103B2A]"
                >
                  {tText(selectedListing.cropLabel, language)} ({selectedListing.grade})
                </h2>
                <p className="text-xs text-[#4A6355]">
                  {selectedListing.upazilaName}, {selectedListing.districtName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedListing(null)}
                aria-label={tText(UI_COPY.common.close, language)}
                className="rounded-lg p-1.5 text-[#4A6355] hover:bg-[#F7F9F5] focus-ring"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 text-xs">
              <div>
                <dt className="text-[#4A6355]">
                  {language === "bn" ? "কৃষক (নমুনা)" : "Sample Farmer"}
                </dt>
                <dd className="font-bold text-[#103B2A]">
                  {tText(selectedListing.farmerName, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[#4A6355]">
                  {language === "bn" ? "পরিমাণ" : "Available Volume"}
                </dt>
                <dd className="font-bold text-[#103B2A] tabular-nums">
                  {formatKg(selectedListing.quantityKg, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[#4A6355]">
                  {language === "bn" ? "যন্ত্রপাতির প্রয়োজন" : "Equipment Note"}
                </dt>
                <dd className="flex items-center gap-1 font-semibold text-[#103B2A]">
                  <Tractor className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
                  <span>{tText(selectedListing.equipmentNeed, language)}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[#4A6355]">
                  {language === "bn" ? "ফসল তোলার সময়" : "Harvest Window"}
                </dt>
                <dd className="font-semibold text-[#103B2A]">
                  {tText(selectedListing.harvestWindow, language)}
                </dd>
              </div>
            </dl>

            <form noValidate onSubmit={handleOfferSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="offer-org"
                  className="block text-xs font-semibold text-[#173326]"
                >
                  {language === "bn" ? "ক্রেতার নাম (নমুনা)" : "Sample Buyer Name"}
                </label>
                <input
                  id="offer-org"
                  type="text"
                  autoComplete="off"
                  value={offerOrg}
                  onChange={(e) => setOfferOrg(e.target.value)}
                  className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 py-2 text-sm text-[#173326] focus-ring"
                />
              </div>

              <div>
                <label
                  htmlFor="offer-price"
                  className="block text-xs font-semibold text-[#173326]"
                >
                  {language === "bn"
                    ? "প্রস্তাবিত দর (টাকা/কেজি)"
                    : "Sample Offer (BDT/kg)"}
                </label>
                <input
                  id="offer-price"
                  type="number"
                  min={10}
                  max={200}
                  value={offerPrice || ""}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setOfferPrice(Number.isFinite(val) ? val : 0);
                  }}
                  className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 py-2 text-sm text-[#173326] tabular-nums focus-ring"
                />
              </div>

              {offerError ? (
                <p role="alert" className="text-xs font-semibold text-[#9F2C22]">
                  {offerError}
                </p>
              ) : null}

              {marketplaceOffers[selectedListing.id] ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2 rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-3 text-xs text-[#103B2A]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#176B3A]" aria-hidden="true" />
                  <span>
                    {language === "bn"
                      ? `নমুনা প্রস্তাব (${formatBdt(marketplaceOffers[selectedListing.id].offeredPrice, language)}/কেজি) অস্থায়ীভাবে যুক্ত হয়েছে।`
                      : `Sample offer (${formatBdt(marketplaceOffers[selectedListing.id].offeredPrice, language)}/kg) saved in temporary UI state only.`}
                  </span>
                </div>
              ) : null}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedListing(null)}
                  className="min-h-[42px] rounded-xl border border-[#D7E2D8] px-4 py-2 text-xs font-semibold text-[#173326] focus-ring"
                >
                  {tText(UI_COPY.common.close, language)}
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] rounded-xl bg-[#176B3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  {tText(UI_COPY.common.sendOffer, language)}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
