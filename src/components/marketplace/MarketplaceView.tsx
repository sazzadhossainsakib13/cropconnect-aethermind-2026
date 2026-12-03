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
import { formatBdt, formatKg } from "@/lib/formatting";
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
  const [minQtyKg, setMinQtyKg] = useState<number>(0);

  const [selectedListing, setSelectedListing] = useState<ProduceListing | null>(
    null
  );
  const [offerOrg, setOfferOrg] = useState("Dhaka Fresh Wholesale Hub (Sample)");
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
      if (item.quantityKg < minQtyKg) return false;
      if (q) {
        const hay = `${item.cropLabel.en} ${item.cropLabel.bn} ${item.districtName} ${item.upazilaName} ${item.farmerName.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [farmerListings, searchQuery, cropFilter, divisionId, districtNameFilter, minQtyKg]);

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
          ? "অনুগ্রহ করে ক্রেতা প্রতিষ্ঠানের নাম লিখুন।"
          : "Please enter a buyer organization name."
      );
      return;
    }
    if (!Number.isFinite(offerPrice) || offerPrice < 10 || offerPrice > 200) {
      setOfferError(
        language === "bn"
          ? "অনুগ্রহ করে ১০ থেকে ২০০ টাকার মধ্যে দর দিন।"
          : "Please enter an indicative offer between BDT 10 and 200/kg."
      );
      return;
    }
    setOfferError(null);
    submitMarketplaceOffer(selectedListing.id, offerPrice, offerOrg.trim());
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <IllustrativeBanner
        customNote={
          language === "bn"
            ? "মার্কেটপ্লেস তালিকা ও ক্রয় প্রস্তাব শুধুমাত্র প্রদর্শনের জন্য। কোনো প্রকৃত অর্ডার বা বার্তা পাঠানো হয় না।"
            : "Marketplace produce listings and buyer-offer previews use fictional sample fixtures. No real offer is transmitted."
        }
      />

      <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#103B2A] sm:text-3xl">
              {language === "bn"
                ? "সমন্বিত কৃষি মার্কেটপ্লেস (নমুনা)"
                : "Coordinated Produce Marketplace (Sample)"}
            </h1>
            <p className="mt-1 text-sm text-[#4A6355]">
              {language === "bn"
                ? "প্রতিটি ফসল তালিকায় দামের পাশাপাশি ফসল তোলার সময়, যন্ত্রপাতির প্রয়োজন ও ক্রেতার শর্ত যুক্ত থাকে।"
                : "Every listing surfaces harvest window, equipment needs, and buyer collection requirements — not just price."}
            </p>
          </div>
          <span className="text-xs font-semibold text-[#176B3A] tabular-nums">
            {filteredListings.length} sample listings shown
          </span>
        </div>

        {/* Search & Filters */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative">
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
                placeholder="Tomato, Gazipur…"
                className="block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] pl-9 pr-3 text-sm text-[#173326] focus-ring"
              />
            </div>
          </div>

          <div>
            <label htmlFor="mp-crop" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "ফসলের ধরন" : "Crop Category"}
            </label>
            <select
              id="mp-crop"
              value={cropFilter}
              onChange={(e) => setCropFilter(e.target.value as "all" | CropId)}
              className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
            >
              <option value="all">All Crops</option>
              <option value="tomato">Tomato</option>
              <option value="brinjal">Brinjal</option>
              <option value="bitter_gourd">Bitter Gourd</option>
              <option value="potato">Potato</option>
            </select>
          </div>

          <div>
            <label htmlFor="mp-division" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "বিভাগ (৮টি)" : "Division (8)"}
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
              <option value="all">All Divisions</option>
              {BD_DIVISIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {formatAdminName(d, language)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="mp-district" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "জেলা (৬৪টি)" : "District (64)"}
            </label>
            <select
              id="mp-district"
              value={districtNameFilter}
              onChange={(e) => setDistrictNameFilter(e.target.value)}
              className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
            >
              <option value="all">All Districts</option>
              {districtOptions.map((dist) => (
                <option key={dist.id} value={dist.name}>
                  {formatAdminName(dist, language)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="mp-qty" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "ন্যূনতম পরিমাণ" : "Min Quantity"}
            </label>
            <select
              id="mp-qty"
              value={minQtyKg}
              onChange={(e) => setMinQtyKg(Number(e.target.value))}
              className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
            >
              <option value={0}>Any volume</option>
              <option value={400}>400+ kg</option>
              <option value={500}>500+ kg</option>
              <option value={1000}>1,000+ kg</option>
            </select>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      {filteredListings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D7E2D8] bg-white p-10 text-center">
          <Package className="mx-auto h-8 w-8 text-[#65A66F]" aria-hidden="true" />
          <p className="mt-3 text-base font-bold text-[#103B2A]">
            No sample produce listings match those filters
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setCropFilter("all");
              setDivisionId("all");
              setDistrictNameFilter("all");
              setMinQtyKg(0);
            }}
            className="mt-4 min-h-[40px] rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
          >
            Reset Marketplace Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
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
                      className="h-48 w-full object-cover sm:h-full"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-5 sm:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <StatusBadge
                          state="illustrative"
                          label={tText(item.sampleTag, language)}
                        />
                        <span className="text-xs font-semibold text-[#4A6355]">
                          {item.grade}
                        </span>
                      </div>
                      <h2 className="mt-2 text-lg font-bold text-[#103B2A]">
                        {tText(item.cropLabel, language)}
                      </h2>
                      <p className="text-xs text-[#4A6355]">
                        {tText(item.farmerName, language)} •{" "}
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {item.upazilaName}, {item.districtName}
                        </span>
                      </p>

                      <div className="mt-3 flex items-baseline justify-between rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] px-3 py-2 tabular-nums">
                        <span className="text-sm font-bold text-[#103B2A]">
                          {formatKg(item.quantityKg, language)}
                        </span>
                        <span className="text-sm font-bold text-[#176B3A]">
                          {item.indicativeMinBdt}–{item.indicativeMaxBdt} BDT/kg
                        </span>
                      </div>

                      <div className="mt-3 space-y-1 text-xs text-[#4A6355]">
                        <p>
                          <strong className="text-[#173326]">Harvest Window:</strong>{" "}
                          {tText(item.harvestWindow, language)}
                        </p>
                        <p className="flex items-start gap-1">
                          <Tractor className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#176B3A]" aria-hidden="true" />
                          <span>{tText(item.equipmentNeed, language)}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E6ECE7] pt-3">
                      {submitted ? (
                        <span className="text-xs font-bold text-[#176B3A]">
                          Offer Previewed: {formatBdt(submitted.offeredPrice, language)}/kg
                        </span>
                      ) : (
                        <span className="text-[11px] text-[#4A6355]">
                          {tText(item.buyerRequirement, language)}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleOpenOffer(item)}
                        className="inline-flex min-h-[40px] shrink-0 items-center rounded-xl bg-[#176B3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                      >
                        Preview Offer
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Produce Detail & Buyer-Offer Preview Modal */}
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
                <span className="text-xs font-bold text-[#176B3A]">
                  {tText(UI_COPY.banners.illustrativeDemo, language)}
                </span>
                <h2 id="mp-modal-title" className="mt-1 text-lg font-bold text-[#103B2A]">
                  {tText(selectedListing.cropLabel, language)} —{" "}
                  {selectedListing.districtName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedListing(null)}
                aria-label="Close produce detail modal"
                className="rounded-lg p-1.5 text-[#4A6355] hover:bg-[#F7F9F5] focus-ring"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 text-xs">
              <div>
                <dt className="text-[#4A6355]">Sample Farmer</dt>
                <dd className="font-bold text-[#103B2A]">
                  {tText(selectedListing.farmerName, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[#4A6355]">Available Volume</dt>
                <dd className="font-bold text-[#103B2A] tabular-nums">
                  {formatKg(selectedListing.quantityKg, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[#4A6355]">Equipment Requirement</dt>
                <dd className="font-semibold text-[#103B2A]">
                  {tText(selectedListing.equipmentNeed, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[#4A6355]">Harvest Window</dt>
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
                  Sample Buyer Organization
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
                  Indicative Offer (BDT/kg)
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
                    Simulated confirmation: Preview offer of{" "}
                    <strong>
                      {formatBdt(
                        marketplaceOffers[selectedListing.id].offeredPrice,
                        language
                      )}
                      /kg
                    </strong>{" "}
                    recorded in temporary UI state only. No real offer was transmitted.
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
                  Submit Sample Offer Preview
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
