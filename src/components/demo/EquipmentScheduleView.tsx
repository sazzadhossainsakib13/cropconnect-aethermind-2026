"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Search,
  Tractor,
  X,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { DEMO_EQUIPMENT_ITEMS } from "@/data/demo-equipment";
import { BD_DISTRICTS, formatAdminName } from "@/lib/bd-geo";
import { formatBdt, formatDisplayDate } from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type {
  EquipmentCalendarSlot,
  EquipmentCategory,
  EquipmentItem,
  SlotStatus,
} from "@/types/demo";

export function EquipmentScheduleView() {
  const { language, requestedEquipmentSlots, requestEquipmentSlot } = useDemo();

  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | EquipmentCategory>(
    "all"
  );
  const [districtFilter, setDistrictFilter] = useState<string>("all");

  const [detailEquipment, setDetailEquipment] = useState<EquipmentItem | null>(
    null
  );
  const [selectedSlotDate, setSelectedSlotDate] = useState<string>("");
  const [bookingNotes, setBookingNotes] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!detailEquipment) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDetailEquipment(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailEquipment]);

  const resolveSlotStatus = (
    equipmentId: string,
    slot: EquipmentCalendarSlot
  ): SlotStatus => {
    const userRequested = requestedEquipmentSlots[equipmentId] ?? [];
    if (userRequested.includes(slot.date)) return "requested";
    return slot.status;
  };

  const filteredEquipment = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEMO_EQUIPMENT_ITEMS.filter((item) => {
      if (typeFilter !== "all" && item.type !== typeFilter) return false;
      if (
        districtFilter !== "all" &&
        item.districtEn.toLowerCase() !== districtFilter.toLowerCase()
      ) {
        return false;
      }
      if (q) {
        const hay = `${item.name.en} ${item.name.bn} ${item.typeLabel.en} ${item.typeLabel.bn} ${item.district.en} ${item.district.bn} ${item.upazila.en} ${item.upazila.bn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, typeFilter, districtFilter]);

  const handleOpenDetails = (eq: EquipmentItem) => {
    setDetailEquipment(eq);
    const firstAvailable = eq.calendarSlots.find(
      (s) => resolveSlotStatus(eq.id, s) === "available"
    );
    setSelectedSlotDate(firstAvailable?.date ?? eq.calendarSlots[0]?.date ?? "");
    setBookingNotes("");
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detailEquipment || !selectedSlotDate) return;
    requestEquipmentSlot(detailEquipment.id, selectedSlotDate);
    setSubmittedNotice(
      language === "bn"
        ? `${tText(detailEquipment.name, language)} (${formatDisplayDate(selectedSlotDate, language)})-এর জন্য নমুনা ভাড়ার অনুরোধ পাঠানো হয়েছে (প্রকৃত বুকিং নয়)।`
        : `Sample rental request recorded for ${tText(detailEquipment.name, language)} on ${formatDisplayDate(selectedSlotDate, language)} (simulation only).`
    );
    setDetailEquipment(null);
  };

  const slotChipStyles: Record<SlotStatus, string> = {
    available:
      "border-[#9FD0B2] bg-[#E6F4EC] text-[#103B2A] hover:border-[#176B3A]",
    unavailable:
      "border-[#E2E6E3] bg-[#F1F3F1] text-[#7A887E] cursor-not-allowed",
    requested:
      "border-[#E7C67A] bg-[#FEF6E6] text-[#6E4B0A] cursor-default",
    confirmed:
      "border-[#176B3A] bg-[#176B3A] text-white cursor-default",
  };

  return (
    <div className="space-y-5">
      <div>
        <IllustrativeBanner compact />
        <h1 className="mt-2 text-2xl font-bold text-[#103B2A] sm:text-3xl">
          {tText(UI_COPY.nav.equipment, language)}
        </h1>
        <p className="mt-1 text-sm text-[#4A6355]">
          {language === "bn"
            ? "ট্রাক্টর, মিনি-পিকআপ, পাম্প বা হার্ভেস্টার বেছে নিয়ে নমুনা ভাড়ার অনুরোধ করুন।"
            : "Browse sample tractors, pickups, pumps, and harvesters and test a simulated rental request."}
        </p>
      </div>

      {/* Simple Search & Filters */}
      <div className="rounded-2xl border border-[#D7E2D8] bg-white p-4 shadow-xs">
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="eq-search" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "যন্ত্রপাতি বা এলাকা খুঁজুন" : "Search machinery or area"}
            </label>
            <div className="relative mt-1">
              <Search
                className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#6B7F72]"
                aria-hidden="true"
              />
              <input
                id="eq-search"
                type="text"
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === "bn" ? "ট্রাক্টর, শ্রীপুর…" : "Tractor, Sreepur…"}
                className="block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] pl-9 pr-3 text-sm text-[#173326] focus-ring"
              />
            </div>
          </div>

          <div>
            <label htmlFor="eq-type" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "যন্ত্রপাতির ধরন" : "Equipment Type"}
            </label>
            <select
              id="eq-type"
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as "all" | EquipmentCategory)
              }
              className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
            >
              <option value="all">{language === "bn" ? "সকল ধরন" : "All Types"}</option>
              <option value="Tractor">{language === "bn" ? "ট্রাক্টর" : "Tractor"}</option>
              <option value="Transport Vehicle">{language === "bn" ? "পরিবহন" : "Transport Vehicle"}</option>
              <option value="Irrigation Pump">{language === "bn" ? "সেচ পাম্প" : "Irrigation Pump"}</option>
              <option value="Harvester">{language === "bn" ? "হার্ভেস্টার" : "Harvester"}</option>
            </select>
          </div>

          <div>
            <label htmlFor="eq-district" className="block text-xs font-semibold text-[#173326]">
              {language === "bn" ? "জেলা (৬৪)" : "District (64)"}
            </label>
            <select
              id="eq-district"
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm text-[#173326] focus-ring"
            >
              <option value="all">
                {language === "bn" ? "সকল জেলা (৬৪)" : "All Districts"}
              </option>
              {BD_DISTRICTS.map((d) => (
                <option key={d.id} value={d.name}>
                  {formatAdminName(d, language)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {submittedNotice ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-4 text-xs font-medium text-[#103B2A] sm:text-sm"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#176B3A]"
            aria-hidden="true"
          />
          <span>{submittedNotice}</span>
        </div>
      ) : null}

      {/* Equipment Cards */}
      {filteredEquipment.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D7E2D8] bg-white p-10 text-center">
          <Tractor className="mx-auto h-8 w-8 text-[#65A66F]" aria-hidden="true" />
          <p className="mt-3 text-base font-bold text-[#103B2A]">
            {language === "bn"
              ? "এই ফিল্টারে কোনো যন্ত্রপাতি পাওয়া যায়নি।"
              : "No sample equipment matches those filters."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setTypeFilter("all");
              setDistrictFilter("all");
            }}
            className="mt-4 min-h-[40px] rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
          >
            {language === "bn" ? "ফিল্টার মুছুন" : "Reset Filters"}
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredEquipment.map((eq) => {
            const reqCount = (requestedEquipmentSlots[eq.id] ?? []).length;
            return (
              <article
                key={eq.id}
                className="overflow-hidden rounded-2xl border border-[#D7E2D8] bg-white shadow-xs"
              >
                <div className="grid sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <Image
                      src={eq.image}
                      alt={tText(eq.imageAlt, language)}
                      width={640}
                      height={480}
                      className="h-44 w-full object-cover sm:h-full"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-5 sm:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-[#EEF6EF] px-2 py-0.5 text-[11px] font-semibold text-[#176B3A]">
                          {tText(eq.typeLabel, language)}
                        </span>
                        <StatusBadge
                          state={
                            reqCount > 0
                              ? "pending"
                              : eq.availabilityStatus === "available"
                                ? "confirmed"
                                : "tentative"
                          }
                          label={
                            reqCount > 0
                              ? language === "bn"
                                ? `${reqCount}টি অনুরোধকৃত`
                                : `${reqCount} Requested`
                              : eq.availabilityStatus === "available"
                                ? language === "bn"
                                  ? "খালি আছে"
                                  : "Available"
                                : language === "bn"
                                  ? "সীমিত"
                                  : "Limited"
                          }
                        />
                      </div>

                      <h2 className="mt-2 text-base font-bold text-[#103B2A] sm:text-lg">
                        {tText(eq.name, language)}
                      </h2>
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#4A6355]">
                        <MapPin className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
                        <span>
                          {tText(eq.upazila, language)}, {tText(eq.district, language)}
                        </span>
                      </p>
                      <p className="mt-2 text-xs text-[#4A6355]">
                        {tText(eq.specsSummary, language)}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECE7] pt-3">
                      <div className="tabular-nums">
                        <p className="text-base font-bold text-[#176B3A]">
                          {formatBdt(eq.illustrativeRateBdt, language)}
                        </p>
                        <p className="text-[11px] text-[#4A6355]">
                          {tText(eq.rateUnit, language)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenDetails(eq)}
                        className="inline-flex min-h-[40px] items-center rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#103B2A] focus-ring"
                      >
                        {tText(UI_COPY.common.requestSlot, language)}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Rental Request Modal with Calendar Slots */}
      {detailEquipment ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#176B3A]">
                  {tText(UI_COPY.banners.illustrativeDemo, language)}
                </span>
                <h2
                  id="booking-modal-title"
                  className="mt-1 text-lg font-bold text-[#103B2A]"
                >
                  {tText(detailEquipment.name, language)}
                </h2>
                <p className="text-xs text-[#4A6355]">
                  {tText(detailEquipment.sampleOwner, language)} •{" "}
                  {formatBdt(detailEquipment.illustrativeRateBdt, language)} (
                  {tText(detailEquipment.rateUnit, language)})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailEquipment(null)}
                aria-label={tText(UI_COPY.common.close, language)}
                className="rounded-lg p-1.5 text-[#4A6355] hover:bg-[#F7F9F5] focus-ring"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="mt-4 space-y-4">
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#173326]">
                  <Calendar className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
                  {language === "bn" ? "পছন্দের দিন বেছে নিন:" : "Choose an available date:"}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {detailEquipment.calendarSlots.map((slot) => {
                    const status = resolveSlotStatus(detailEquipment.id, slot);
                    const disabled = status !== "available";
                    const picked = selectedSlotDate === slot.date && !disabled;
                    return (
                      <button
                        key={slot.date}
                        type="button"
                        disabled={disabled}
                        onClick={() => setSelectedSlotDate(slot.date)}
                        className={`rounded-xl border p-2.5 text-left text-xs transition-colors focus-ring ${
                          picked
                            ? "border-2 border-[#176B3A] bg-[#E6F4EC] font-bold text-[#103B2A]"
                            : slotChipStyles[status]
                        }`}
                      >
                        <div className="font-bold tabular-nums">
                          {formatDisplayDate(slot.date, language)}
                        </div>
                        <div className="mt-0.5 text-[11px] opacity-85">
                          {tText(slot.windowLabel, language)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-semibold text-[#173326]"
                >
                  {language === "bn"
                    ? "কাজের বিবরণ বা নোট (ঐচ্ছিক)"
                    : "Note or farm pickup point (optional)"}
                </label>
                <input
                  id="booking-notes"
                  type="text"
                  autoComplete="off"
                  placeholder={
                    language === "bn"
                      ? "যেমন: শ্রীপুর মাওনা মোড় থেকে পিকআপ"
                      : "e.g., Pickup at Sreepur"
                  }
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 py-2 text-sm text-[#173326] focus-ring"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDetailEquipment(null)}
                  className="min-h-[42px] rounded-xl border border-[#D7E2D8] px-4 py-2 text-xs font-semibold text-[#173326] focus-ring"
                >
                  {tText(UI_COPY.common.close, language)}
                </button>
                <button
                  type="submit"
                  disabled={!selectedSlotDate}
                  className="min-h-[42px] rounded-xl bg-[#176B3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] disabled:opacity-50 focus-ring"
                >
                  {tText(UI_COPY.common.requestSlot, language)}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
