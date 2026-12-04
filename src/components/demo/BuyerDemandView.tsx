"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Handshake,
  MapPin,
  PackageCheck,
  Truck,
  X,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { DEMO_BUYER_DEMANDS } from "@/data/demo-buyers";
import { BD_DISTRICTS, formatAdminName } from "@/lib/bd-geo";
import { formatBdt, formatKg } from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { BuyerDemandItem } from "@/types/demo";

export function BuyerDemandView() {
  const { language, harvestDraft, sentBuyerOffers, sendSampleBuyerOffer } =
    useDemo();

  const [cropFilter, setCropFilter] = useState<"all" | "tomato" | "brinjal">(
    "all"
  );
  const [districtFilter, setDistrictFilter] = useState<string>("all");
  const [activeBuyer, setActiveBuyer] = useState<BuyerDemandItem | null>(null);

  useEffect(() => {
    if (!activeBuyer) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveBuyer(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeBuyer]);

  const filteredBuyers = DEMO_BUYER_DEMANDS.filter((buyer) => {
    if (cropFilter !== "all" && buyer.crop !== cropFilter) return false;
    if (
      districtFilter !== "all" &&
      buyer.districtName.toLowerCase() !== districtFilter.toLowerCase()
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <IllustrativeBanner compact />
          <h1 className="mt-2 text-2xl font-bold text-[#103B2A] sm:text-3xl">
            {tText(UI_COPY.nav.buyerOffers, language)}
          </h1>
          <p className="mt-1 text-sm text-[#4A6355]">
            {language === "bn"
              ? "ফসল ও ক্রেতার দর দেখে নমুনা প্রস্তাব পাঠান।"
              : "Review sample buyer demand and send a simulated response."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter buyers by crop">
            {(
              [
                { id: "all", en: "All Crops", bn: "সকল ফসল" },
                { id: "tomato", en: "Tomato", bn: "টমেটো" },
                { id: "brinjal", en: "Brinjal", bn: "বেগুন" },
              ] as const
            ).map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setCropFilter(filter.id)}
                aria-pressed={cropFilter === filter.id}
                className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors focus-ring ${
                  cropFilter === filter.id
                    ? "bg-[#176B3A] text-white"
                    : "border border-[#D7E2D8] bg-white text-[#173326] hover:bg-[#E6F4EC]"
                }`}
              >
                {language === "bn" ? filter.bn : filter.en}
              </button>
            ))}
          </div>

          <select
            aria-label={language === "bn" ? "জেলা অনুযায়ী খুঁজুন" : "Filter buyers by district"}
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="min-h-[38px] rounded-xl border border-[#D7E2D8] bg-white px-3 text-xs font-semibold text-[#173326] focus-ring"
          >
            <option value="all">
              {language === "bn" ? "সকল জেলা (৬৪)" : "All Districts (64)"}
            </option>
            {BD_DISTRICTS.map((dist) => (
              <option key={dist.id} value={dist.name}>
                {formatAdminName(dist, language)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Straightforward List of Offers */}
      {filteredBuyers.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D7E2D8] bg-white p-10 text-center">
          <Handshake className="mx-auto h-8 w-8 text-[#65A66F]" aria-hidden="true" />
          <p className="mt-3 text-base font-bold text-[#103B2A]">
            {language === "bn"
              ? "এই ফিল্টারে কোনো ক্রেতার প্রস্তাব পাওয়া যায়নি।"
              : "No buyer offers match this filter."}
          </p>
          <button
            type="button"
            onClick={() => {
              setCropFilter("all");
              setDistrictFilter("all");
            }}
            className="mt-4 min-h-[40px] rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
          >
            {language === "bn" ? "সব প্রস্তাব দেখুন" : "Reset Filters"}
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredBuyers.map((buyer) => {
            const sent = Boolean(sentBuyerOffers[buyer.id]);
            return (
              <article
                key={buyer.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D7E2D8] bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-md bg-[#EEF6EF] px-2 py-0.5 text-[11px] font-semibold text-[#176B3A]">
                        {tText(buyer.cropLabel, language)}
                      </span>
                      <h2 className="mt-2 text-lg font-bold text-[#103B2A]">
                        {tText(buyer.buyerName, language)}
                      </h2>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-[#4A6355]">
                        <MapPin className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
                        <span>{tText(buyer.locationLabel, language)}</span>
                      </p>
                    </div>

                    <div className="text-right tabular-nums">
                      <p className="text-lg font-bold text-[#176B3A]">
                        {formatBdt(buyer.indicativePricePerKg, language)}
                        <span className="text-xs font-medium">
                          /{language === "bn" ? "কেজি" : "kg"}
                        </span>
                      </p>
                      <div className="mt-1">
                        <StatusBadge
                          state={sent ? "pending" : buyer.offerStatus}
                          label={
                            sent
                              ? tText(UI_COPY.common.offerSentPending, language)
                                : buyer.offerStatus === "pending"
                                  ? language === "bn"
                                    ? "অপেক্ষমাণ"
                                    : "Pending"
                                  : buyer.offerStatus === "tentative"
                                    ? language === "bn"
                                      ? "সম্ভাব্য অর্ডার"
                                      : "Tentative"
                                    : language === "bn"
                                      ? "নমুনা প্রস্তাব"
                                      : "Sample Offer"
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3 text-xs">
                    <div>
                      <dt className="text-[#4A6355]">
                        {language === "bn" ? "প্রয়োজনীয় পরিমাণ" : "Quantity"}
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#103B2A] tabular-nums">
                        {formatKg(buyer.requiredVolumeKg, language)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#4A6355]">
                        {language === "bn" ? "ডেলিভারি সময়" : "Delivery Window"}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#103B2A]">
                        {tText(buyer.deliveryWindow, language)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E6ECE7] pt-3">
                  <span className="text-[11px] text-[#4A6355]">
                    {tText(buyer.qualityRequirement, language)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveBuyer(buyer)}
                    className={`inline-flex min-h-[40px] shrink-0 items-center rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus-ring ${
                      sent
                        ? "border border-[#176B3A] bg-[#E6F4EC] text-[#103B2A]"
                        : "bg-[#176B3A] text-white hover:bg-[#103B2A]"
                    }`}
                  >
                    {sent
                      ? language === "bn"
                        ? "প্রস্তাব দেখুন"
                        : "View Response"
                      : language === "bn"
                        ? "দেখুন ও উত্তর দিন"
                        : "View / Respond"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Respond / Detail Modal */}
      {activeBuyer ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="buyer-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#176B3A]">
                  {tText(UI_COPY.banners.illustrativeDemo, language)}
                </span>
                <h2
                  id="buyer-modal-title"
                  className="mt-1 text-lg font-bold text-[#103B2A]"
                >
                  {tText(activeBuyer.buyerName, language)}
                </h2>
                <p className="text-xs text-[#4A6355]">
                  {tText(activeBuyer.locationLabel, language)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveBuyer(null)}
                aria-label={tText(UI_COPY.common.close, language)}
                className="rounded-lg p-1.5 text-[#4A6355] hover:bg-[#F7F9F5] focus-ring"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-4 space-y-2.5 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 text-sm tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#4A6355]">
                  {language === "bn" ? "আপনার ফসলের পরিমাণ" : "Your Sample Lot"}
                </dt>
                <dd className="font-bold text-[#103B2A]">
                  {formatKg(harvestDraft.quantityKg, language)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4A6355]">
                  {language === "bn" ? "সম্ভাব্য দর" : "Sample Price"}
                </dt>
                <dd className="font-bold text-[#176B3A]">
                  {formatBdt(activeBuyer.indicativePricePerKg, language)}/
                  {language === "bn" ? "কেজি" : "kg"}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#D7E2D8] pt-2">
                <dt className="font-semibold text-[#173326]">
                  {language === "bn" ? "সম্ভাব্য মোট মূল্য" : "Illustrative Total"}
                </dt>
                <dd className="text-base font-bold text-[#176B3A]">
                  {formatBdt(
                    activeBuyer.indicativePricePerKg * harvestDraft.quantityKg,
                    language
                  )}
                </dd>
              </div>
            </dl>

            <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#E6ECE7] bg-white p-3 text-xs text-[#4A6355]">
              <PackageCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#176B3A]"
                aria-hidden="true"
              />
              <span>{tText(activeBuyer.collectionRequirement, language)}</span>
            </div>

            {sentBuyerOffers[activeBuyer.id] ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-3.5 text-xs text-[#103B2A]"
              >
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
                  <span>
                    {language === "bn"
                      ? "নমুনা প্রস্তাব পাঠানো হয়েছে (কেবল প্রিভিউ)"
                      : "Sample response recorded in demo UI only"}
                  </span>
                </div>
                <Link
                  href="/demo/equipment"
                  className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#103B2A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#176B3A] focus-ring"
                >
                  <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {language === "bn" ? "যন্ত্রপাতি দেখুন" : "Check Equipment"}
                  </span>
                </Link>
              </div>
            ) : null}

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveBuyer(null)}
                className="min-h-[42px] rounded-xl border border-[#D7E2D8] px-4 py-2 text-xs font-semibold text-[#173326] focus-ring"
              >
                {tText(UI_COPY.common.close, language)}
              </button>
              {!sentBuyerOffers[activeBuyer.id] ? (
                <button
                  type="button"
                  onClick={() => sendSampleBuyerOffer(activeBuyer.id)}
                  className="min-h-[42px] rounded-xl bg-[#176B3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  {tText(UI_COPY.common.sendOffer, language)}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
