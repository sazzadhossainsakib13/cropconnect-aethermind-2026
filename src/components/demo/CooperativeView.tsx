"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, MapPin, ShieldAlert, Truck, Users } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { GROUP_SELLING_CLUSTER, GROUP_SELLING_TARGET } from "@/data/demo-crops";
import { getDefaultGazipurSelection } from "@/lib/bd-geo";
import { formatDisplayDate, formatKg } from "@/lib/formatting";
import { tText } from "@/lib/translations";
import { BangladeshLocationSelector } from "@/components/location/BangladeshLocationSelector";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { BdLocationSelection } from "@/types/geo";

export function CooperativeView() {
  const { language } = useDemo();
  const [clusterLocation, setClusterLocation] = useState<BdLocationSelection>(
    getDefaultGazipurSelection()
  );
  const [farmerCConsent, setFarmerCConsent] = useState<"confirmed" | "pending">(
    "pending"
  );
  const [dispatchConfirmed, setDispatchConfirmed] = useState(false);

  const combinedKg =
    farmerCConsent === "confirmed" ? 1300 : 1300; // All 3 planned lots total 1,300 kg; confirmed subset = 850 vs 1,300
  const confirmedSubsetKg = farmerCConsent === "confirmed" ? 1300 : 850;

  return (
    <div className="space-y-6">
      <IllustrativeBanner
        customNote={
          language === "bn"
            ? "সমবায় সমন্বয় পর্দাটি শুধুমাত্র প্রোটোটাইপ ধারণা। এখানে কোনো প্রকৃত অনুমোদন বা প্রশাসনিক অধিকার সক্রিয় নয়।"
            : "Cooperative cluster view is a static concept preview. No real cooperative permissions, verification workflows, or dispatch orders are active."
        }
      />

      {/* Header */}
      <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4EC] px-3 py-1 text-xs font-semibold text-[#103B2A]">
              <Users className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
              {language === "bn"
                ? "স্থানীয় সমবায় ও এগ্রিগেটর সমন্বয়"
                : "Cooperative Coordination View (Concept Preview)"}
            </span>
            <h1 className="mt-3 text-2xl font-bold text-[#103B2A] sm:text-3xl">
              {language === "bn"
                ? "মৌসুমী সমবায় ক্লাস্টার — গাজীপুর টমেটো পুল"
                : "Mawna Growers Cluster — Cooperative Dispatch Preview"}
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-[#4A6355]">
              {language === "bn"
                ? "যেসব ক্ষুদ্র কৃষকের স্মার্টফোন বা ডিজিটাল সুবিধা সীমিত, তাঁদের পক্ষে স্থানীয় সমবায় কর্মী কীভাবে ফসলের পরিমাণ একত্রিত করে বড় ক্রেতার অর্ডার পূরণ করতে পারেন তার নমুনা।"
                : "Demonstrates how a local cooperative operator can log harvests and coordinate pickups on behalf of smallholders with limited digital access."}
            </p>
          </div>

          <Link
            href="/demo/ai-intelligence"
            className="inline-flex min-h-[42px] shrink-0 items-center rounded-xl border border-[#176B3A] bg-[#F7F9F5] px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
          >
            Open AI Group Intelligence
          </Link>
        </div>

        {/* Cluster Location Filter */}
        <div className="mt-6 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4">
          <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-[#103B2A]">
            <MapPin className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
            {language === "bn"
              ? "সমবায় সংগ্রহ কেন্দ্রের প্রশাসনিক এলাকা নির্বাচন করুন:"
              : "Collection-Point Administrative Area (All 64 Districts Supported):"}
          </p>
          <BangladeshLocationSelector
            value={clusterLocation}
            onChange={setClusterLocation}
            language={language}
            showUnion={false}
            compact
          />
        </div>
      </div>

      {/* Supply vs Buyer Requirement Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
          <p className="text-xs font-semibold text-[#4A6355]">
            Planned Cluster Supply (3 Sample Farmers)
          </p>
          <p className="mt-1 text-2xl font-bold text-[#103B2A] tabular-nums">
            {formatKg(combinedKg, language)}
          </p>
          <p className="mt-1 text-xs text-[#4A6355] tabular-nums">
            Confirmed subset: {formatKg(confirmedSubsetKg, language)}
          </p>
        </div>

        <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
          <p className="text-xs font-semibold text-[#4A6355]">
            Target Buyer Order Requirement
          </p>
          <p className="mt-1 text-2xl font-bold text-[#176B3A] tabular-nums">
            {formatKg(GROUP_SELLING_TARGET.exampleBuyerDemandKg, language)}
          </p>
          <p className="mt-1 text-xs text-[#4A6355]">
            {tText(GROUP_SELLING_TARGET.buyerName, language)}
          </p>
        </div>

        <div className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
          <p className="text-xs font-semibold text-[#4A6355]">
            Order Feasibility Status (Demo)
          </p>
          <div className="mt-2">
            <StatusBadge
              state={farmerCConsent === "confirmed" ? "confirmed" : "pending"}
              label={
                farmerCConsent === "confirmed"
                  ? "1,300 kg Meets 1,200 kg Order"
                  : "850 kg Ready • Farmer C Pending"
              }
            />
          </div>
          <p className="mt-2 text-xs text-[#4A6355]">
            Collection capacity: {formatKg(GROUP_SELLING_TARGET.collectionCapacityKg, language)}
          </p>
        </div>
      </div>

      {/* Member Farmer Cluster Table */}
      <section className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6ECE7] pb-4">
          <h2 className="text-lg font-bold text-[#103B2A]">
            Sample Member Farmer Cluster
          </h2>
          <button
            type="button"
            onClick={() =>
              setFarmerCConsent((prev) =>
                prev === "pending" ? "confirmed" : "pending"
              )
            }
            className="inline-flex min-h-[38px] items-center rounded-xl border border-[#176B3A] bg-[#F7F9F5] px-3.5 py-1.5 text-xs font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
          >
            {farmerCConsent === "pending"
              ? "Simulate Farmer C Consent Confirmed"
              : "Reset Farmer C to Pending"}
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6ECE7] text-xs text-[#4A6355]">
                <th className="py-2.5 pr-4 font-semibold">Member</th>
                <th className="py-2.5 pr-4 font-semibold">Location</th>
                <th className="py-2.5 pr-4 font-semibold">Planned Qty</th>
                <th className="py-2.5 pr-4 font-semibold">Harvest Date</th>
                <th className="py-2.5 font-semibold">Verification / Consent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2EE]">
              {GROUP_SELLING_CLUSTER.map((lot) => {
                const status =
                  lot.farmerCode === "Farmer C"
                    ? farmerCConsent
                    : lot.consentStatus;
                return (
                  <tr key={lot.id}>
                    <td className="py-3 pr-4">
                      <p className="font-bold text-[#103B2A]">
                        {lot.farmerCode}: {tText(lot.farmerName, language)}
                      </p>
                      <p className="text-xs text-[#4A6355]">
                        {tText(lot.note, language)}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#4A6355]">
                      {tText(lot.location, language)}
                    </td>
                    <td className="py-3 pr-4 font-bold text-[#176B3A] tabular-nums">
                      {formatKg(lot.quantityKg, language)}
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#173326] tabular-nums">
                      {formatDisplayDate(lot.harvestDate, language)}
                    </td>
                    <td className="py-3">
                      <StatusBadge
                        state={status === "confirmed" ? "confirmed" : "pending"}
                        label={
                          status === "confirmed"
                            ? "Farmer Consent Logged (Demo)"
                            : "Pending Verification Placeholder"
                        }
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Delivery Planning Concept */}
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#176B3A]" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#103B2A]">
                Collection & Delivery Planning Concept
              </p>
              <p className="mt-0.5 text-xs text-[#4A6355]">
                {tText(GROUP_SELLING_TARGET.collectionHub, language)} • Shared
                1.5-ton mini-pickup dispatch reduces per-kg transport burden across
                all 3 farms.
              </p>
            </div>
          </div>

          {dispatchConfirmed ? (
            <span
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] px-4 py-2 text-xs font-bold text-[#103B2A]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
              Simulated Dispatch Plan Previewed
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setDispatchConfirmed(true)}
              className="inline-flex min-h-[42px] shrink-0 items-center rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
            >
              Preview Cluster Dispatch Plan
            </button>
          )}
        </div>

        <p className="mt-4 flex items-center gap-1.5 text-xs text-[#6E4B0A]">
          <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          Note: Role permissions, identity verification, and cooperative billing
          are disabled in this static frontend preview.
        </p>
      </section>
    </div>
  );
}
