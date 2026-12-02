"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { DEMO_BUYER_DEMANDS } from "@/data/demo-buyers";
import { BD_DISTRICTS, formatAdminName } from "@/lib/bd-geo";
import { formatBdt, formatKg } from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function BuyerDemandView() {
  const {
    language,
    harvestDraft,
    sentBuyerOffers,
    sendSampleBuyerOffer,
    setGuidedStep,
  } = useDemo();

  const [cropFilter, setCropFilter] = useState<"all" | "tomato" | "brinjal">(
    "all"
  );
  const [districtFilter, setDistrictFilter] = useState<string>("all");
  const [selectedBuyerId, setSelectedBuyerId] = useState<string>(
    DEMO_BUYER_DEMANDS[0].id
  );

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

  const activeBuyer =
    DEMO_BUYER_DEMANDS.find((b) => b.id === selectedBuyerId) ??
    DEMO_BUYER_DEMANDS[0];

  const isOfferSent = Boolean(sentBuyerOffers[activeBuyer.id]);
  const illustrativeGross =
    activeBuyer.indicativePricePerKg * harvestDraft.quantityKg;

  return (
    <div className="space-y-6">
      <IllustrativeBanner
        customNote={
          language === "bn"
            ? "ক্রেতার চাহিদা ও প্রস্তাব পাঠানো শুধুমাত্র প্রদর্শনের জন্য। কোনো প্রকৃত বার্তা, অর্ডার বা লেনদেন সংরক্ষিত হয় না।"
            : "Buyer demand cards and 'Send Offer' actions are interactive demonstration previews. No real messages, orders, or transactions are sent or stored."
        }
      />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#103B2A] sm:text-3xl">
            {language === "bn"
              ? "ক্রেতার চাহিদা ও নমুনা প্রস্তাব"
              : "Buyer Demand & Sample Offers"}
          </h1>
          <p className="mt-1 text-sm text-[#4A6355]">
            {language === "bn"
              ? "জেলা বা ফসল অনুযায়ী ক্রেতা নির্বাচন করুন এবং অস্থায়ী অনুমোদনের অবস্থা পরীক্ষা করুন।"
              : "Filter by crop or Bangladesh district, preview collection terms, and test an illustrative offer submission."}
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
                className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors focus-ring ${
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
            aria-label="Filter buyers by district"
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="min-h-[40px] rounded-xl border border-[#D7E2D8] bg-white px-3 text-xs font-semibold text-[#173326] focus-ring"
          >
            <option value="all">All 64 Districts</option>
            {BD_DISTRICTS.map((dist) => (
              <option key={dist.id} value={dist.name}>
                {formatAdminName(dist, language)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-7">
          {filteredBuyers.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D7E2D8] bg-white p-8 text-center text-sm text-[#4A6355]">
              No sample buyer offers listed for that district filter yet. Select
              Gazipur, Dhaka, or All 64 Districts to inspect sample offers.
            </div>
          ) : (
            filteredBuyers.map((buyer) => {
              const isSelected = buyer.id === activeBuyer.id;
              const sent = Boolean(sentBuyerOffers[buyer.id]);

              return (
                <article
                  key={buyer.id}
                  className={`rounded-2xl border bg-white p-5 transition-shadow ${
                    isSelected
                      ? "border-2 border-[#176B3A] shadow-sm"
                      : "border-[#D7E2D8] hover:border-[#9FD0B2]"
                  }`}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#EEF6EF] px-2 py-0.5 text-[11px] font-semibold text-[#176B3A]">
                          {tText(buyer.cropLabel, language)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4A6355]">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#65A66F]" aria-hidden="true" />
                          {tText(buyer.verificationPlaceholder, language)}
                        </span>
                      </div>

                      <h2 className="mt-2 text-lg font-bold text-[#103B2A]">
                        {tText(buyer.buyerName, language)}
                      </h2>
                      <p className="text-xs text-[#4A6355]">
                        {tText(buyer.buyerCategory, language)} •{" "}
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {tText(buyer.locationLabel, language)}
                        </span>
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-xl font-bold text-[#176B3A] tabular-nums">
                        {formatBdt(buyer.indicativePricePerKg, language)}/kg
                      </p>
                      <div className="mt-1">
                        <StatusBadge
                          state={sent ? "pending" : buyer.offerStatus}
                          label={
                            sent
                              ? tText(UI_COPY.common.offerSentPending, language)
                              : buyer.offerStatus === "pending"
                                ? "Pending Acceptance"
                                : buyer.offerStatus === "tentative"
                                  ? "Tentative Pool"
                                  : "Illustrative Offer"
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <dl className="mt-4 grid gap-3 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3.5 text-xs sm:grid-cols-3">
                    <div>
                      <dt className="font-medium text-[#4A6355]">Required Volume</dt>
                      <dd className="mt-0.5 font-bold text-[#103B2A] tabular-nums">
                        {formatKg(buyer.requiredVolumeKg, language)}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-[#4A6355]">Quality Requirement</dt>
                      <dd className="mt-0.5 font-semibold text-[#103B2A]">
                        {tText(buyer.qualityRequirement, language)}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-[#4A6355]">Delivery Window</dt>
                      <dd className="mt-0.5 font-semibold text-[#103B2A]">
                        {tText(buyer.deliveryWindow, language)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#4A6355]">
                      {tText(buyer.collectionRequirement, language)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedBuyerId(buyer.id)}
                      className={`inline-flex min-h-[40px] shrink-0 items-center rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus-ring ${
                        isSelected
                          ? "bg-[#103B2A] text-white"
                          : "border border-[#176B3A] bg-white text-[#176B3A] hover:bg-[#E6F4EC]"
                      }`}
                    >
                      {isSelected ? "Previewing Offer" : "Preview Offer"}
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>

        <aside className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs lg:sticky lg:top-24 lg:col-span-5">
          <div className="border-b border-[#E6ECE7] pb-4">
            <span className="text-xs font-semibold text-[#176B3A]">
              Farmer Sample Offer Preview
            </span>
            <h2 className="mt-1 text-xl font-bold text-[#103B2A]">
              {tText(activeBuyer.buyerName, language)}
            </h2>
            <p className="mt-0.5 text-xs text-[#4A6355]">
              {tText(activeBuyer.locationLabel, language)}
            </p>
          </div>

          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-[#4A6355]">Your Sample Lot</dt>
              <dd className="font-bold text-[#103B2A] tabular-nums">
                {formatKg(harvestDraft.quantityKg, language)} ({harvestDraft.grade})
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#4A6355]">Indicative Offer Price</dt>
              <dd className="font-bold text-[#176B3A] tabular-nums">
                {formatBdt(activeBuyer.indicativePricePerKg, language)}/kg
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-[#E6ECE7] pt-3">
              <dt className="font-semibold text-[#173326]">
                Illustrative Gross Value
              </dt>
              <dd className="text-lg font-bold text-[#176B3A] tabular-nums">
                {formatBdt(illustrativeGross, language)}
              </dd>
            </div>
          </dl>

          <div className="mt-4 space-y-2 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 text-xs text-[#4A6355]">
            <p className="flex items-start gap-2">
              <PackageCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#176B3A]"
                aria-hidden="true"
              />
              <span>{tText(activeBuyer.collectionRequirement, language)}</span>
            </p>
            <p>{tText(activeBuyer.farmerOfferNote, language)}</p>
          </div>

          {isOfferSent ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 rounded-xl border border-[#E7C67A] bg-[#FEF6E6] p-4 text-xs text-[#6E4B0A]"
            >
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="h-4 w-4 text-[#7D5208]" aria-hidden="true" />
                <span>
                  Simulated State: Sample Offer Sent — Pending Buyer Confirmation
                </span>
              </div>
              <p className="mt-1.5 leading-relaxed">
                Temporary UI confirmation only — no backend order or external
                notification was dispatched.
              </p>
              <Link
                href="/demo/equipment"
                onClick={() => setGuidedStep(6)}
                className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#103B2A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#176B3A] focus-ring"
              >
                <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                Next Step: Schedule Equipment Slot
              </Link>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => sendSampleBuyerOffer(activeBuyer.id)}
              className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#176B3A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#103B2A] focus-ring"
            >
              {tText(UI_COPY.common.sendOffer, language)} (Illustrative)
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
