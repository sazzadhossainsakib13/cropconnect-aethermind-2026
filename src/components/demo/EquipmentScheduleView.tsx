"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Tractor,
  Users,
  X,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { DEMO_EQUIPMENT_ITEMS } from "@/data/demo-equipment";
import { getDefaultGazipurSelection } from "@/lib/bd-geo";
import { formatBdt, formatDisplayDate } from "@/lib/formatting";
import { UI_COPY, tText } from "@/lib/translations";
import { BangladeshLocationSelector } from "@/components/location/BangladeshLocationSelector";
import { IllustrativeBanner } from "@/components/ui/IllustrativeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type {
  EquipmentCalendarSlot,
  EquipmentCategory,
  EquipmentItem,
  SlotStatus,
} from "@/types/demo";
import type { BdLocationSelection } from "@/types/geo";

export function EquipmentScheduleView() {
  const { language, requestedEquipmentSlots, requestEquipmentSlot } = useDemo();

  const [typeFilter, setTypeFilter] = useState<"all" | EquipmentCategory>(
    "all"
  );
  const [serviceLocation, setServiceLocation] = useState<BdLocationSelection>(
    getDefaultGazipurSelection()
  );
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string>(
    DEMO_EQUIPMENT_ITEMS[0].id
  );
  const [modalBooking, setModalBooking] = useState<{
    equipment: EquipmentItem;
    slot: EquipmentCalendarSlot;
  } | null>(null);
  const [bookingNotes, setBookingNotes] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const filteredEquipment = DEMO_EQUIPMENT_ITEMS.filter((item) =>
    typeFilter === "all" ? true : item.type === typeFilter
  );

  const activeEquipment =
    DEMO_EQUIPMENT_ITEMS.find((e) => e.id === selectedEquipmentId) ??
    DEMO_EQUIPMENT_ITEMS[0];

  useEffect(() => {
    if (!modalBooking) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalBooking(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalBooking]);

  const resolveSlotStatus = (
    equipmentId: string,
    slot: EquipmentCalendarSlot
  ): SlotStatus => {
    const userRequested = requestedEquipmentSlots[equipmentId] ?? [];
    if (userRequested.includes(slot.date)) {
      return "requested";
    }
    return slot.status;
  };

  const handleConfirmDemoRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalBooking) return;
    requestEquipmentSlot(modalBooking.equipment.id, modalBooking.slot.date);
    setSubmittedNotice(
      language === "bn"
        ? `${tText(modalBooking.equipment.name, language)} (${formatDisplayDate(modalBooking.slot.date, language)})-এর জন্য নমুনা বুকিং অনুরোধ UI-তে যুক্ত হয়েছে (ব্যাকএন্ড সংরক্ষিত নয়)।`
        : `Sample booking request recorded in demo UI for ${tText(modalBooking.equipment.name, language)} on ${formatDisplayDate(modalBooking.slot.date, language)} (not persisted to a backend).`
    );
    setBookingNotes("");
    setModalBooking(null);
  };

  const slotChipStyles: Record<SlotStatus, string> = {
    available:
      "border-[#9FD0B2] bg-[#E6F4EC] text-[#103B2A] hover:border-[#176B3A] hover:bg-[#d5ecde] cursor-pointer",
    unavailable:
      "border-[#E2E6E3] bg-[#F1F3F1] text-[#7A887E] cursor-not-allowed",
    requested:
      "border-[#E7C67A] bg-[#FEF6E6] text-[#6E4B0A] cursor-default",
    confirmed:
      "border-[#176B3A] bg-[#176B3A] text-white cursor-default",
  };

  const requestedForActive = requestedEquipmentSlots[activeEquipment.id] ?? [];

  return (
    <div className="space-y-6">
      <IllustrativeBanner
        customNote={
          language === "bn"
            ? "যন্ত্রপাতির ক্যালেন্ডার ও বুকিং অনুরোধ শুধুমাত্র প্রোটোটাইপ প্রদর্শনের জন্য। কোনো স্থায়ী বুকিং তৈরি হয় না।"
            : "Equipment rates, owners, service areas, and booking slots are illustrative sample fixtures. Submitting a request does not create a real booking."
        }
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#103B2A] sm:text-3xl">
            {language === "bn"
              ? "যন্ত্রপাতি মালিক ও সময়সূচি ওয়ার্কস্পেস"
              : "Equipment Owner Workspace & Scheduling"}
          </h1>
          <p className="mt-1 text-sm text-[#4A6355]">
            {language === "bn"
              ? "সেবা এলাকা নির্ধারণ করুন এবং খালি (Available) তারিখে ক্লিক করে নমুনা বুকিং প্রিভিউ দেখুন।"
              : "Configure service area, review farmer coordination requests, and click Available dates for booking previews."}
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter equipment by category"
        >
          {(
            [
              { id: "all", en: "All Types", bn: "সকল ধরন" },
              { id: "Transport Vehicle", en: "Transport", bn: "পরিবহন" },
              { id: "Tractor", en: "Tractor", bn: "ট্রাক্টর" },
              { id: "Irrigation Pump", en: "Pump", bn: "সেচ পাম্প" },
              { id: "Harvester", en: "Harvester", bn: "হার্ভেস্টার" },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setTypeFilter(f.id)}
              aria-pressed={typeFilter === f.id}
              className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors focus-ring ${
                typeFilter === f.id
                  ? "bg-[#176B3A] text-white"
                  : "border border-[#D7E2D8] bg-white text-[#173326] hover:bg-[#E6F4EC]"
              }`}
            >
              {language === "bn" ? f.bn : f.en}
            </button>
          ))}
        </div>
      </div>

      {/* Service Area Selector */}
      <section className="rounded-2xl border border-[#D7E2D8] bg-white p-5">
        <p className="mb-3 flex items-center gap-1.5 text-xs font-bold text-[#103B2A]">
          <MapPin className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
          {language === "bn"
            ? "যন্ত্রপাতি সেবা এলাকা (বাংলাদেশ প্রশাসনিক তালিকা):"
            : "Service Area Selection (All 64 Districts Supported):"}
        </p>
        <BangladeshLocationSelector
          value={serviceLocation}
          onChange={setServiceLocation}
          language={language}
          showUnion={false}
          showManualArea={false}
          compact
        />
      </section>

      {submittedNotice ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-2xl border border-[#9FD0B2] bg-[#E6F4EC] p-4 text-sm font-medium text-[#103B2A]"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#176B3A]"
            aria-hidden="true"
          />
          <span>{submittedNotice}</span>
        </div>
      ) : null}

      {/* Equipment Profile Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {filteredEquipment.map((eq) => {
          const isSelected = eq.id === activeEquipment.id;
          return (
            <article
              key={eq.id}
              className={`overflow-hidden rounded-2xl border bg-white shadow-xs transition-shadow ${
                isSelected
                  ? "border-2 border-[#176B3A]"
                  : "border-[#D7E2D8] hover:border-[#9FD0B2]"
              }`}
            >
              <div className="grid sm:grid-cols-12">
                <div className="relative sm:col-span-5">
                  <Image
                    src={eq.image}
                    alt={tText(eq.imageAlt, language)}
                    width={640}
                    height={480}
                    className="h-48 w-full object-cover sm:h-full"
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
                          eq.availabilityStatus === "available"
                            ? "confirmed"
                            : "tentative"
                        }
                        label={
                          eq.availabilityStatus === "available"
                            ? language === "bn"
                              ? "খালি স্লট আছে"
                              : "Slots Available"
                            : eq.availabilityStatus === "tentative"
                              ? language === "bn"
                                ? "সম্ভাব্য স্লট"
                                : "Tentative Slot"
                              : language === "bn"
                                ? "সীমিত প্রাপ্যতা"
                                : "Limited Slots"
                        }
                      />
                    </div>

                    <h2 className="mt-2 text-lg font-bold text-[#103B2A]">
                      {tText(eq.name, language)}
                    </h2>
                    <p className="mt-1 text-xs text-[#4A6355]">
                      {tText(eq.sampleOwner, language)} •{" "}
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {tText(eq.upazila, language)}, {tText(eq.district, language)}
                      </span>
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#4A6355]">
                      {tText(eq.specsSummary, language)}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECE7] pt-3">
                    <div>
                      <p className="text-base font-bold text-[#176B3A] tabular-nums">
                        {formatBdt(eq.illustrativeRateBdt, language)}
                      </p>
                      <p className="text-[11px] text-[#4A6355]">
                        {tText(eq.rateUnit, language)} (illustrative)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedEquipmentId(eq.id)}
                      className={`inline-flex min-h-[40px] items-center rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus-ring ${
                        isSelected
                          ? "bg-[#103B2A] text-white"
                          : "border border-[#176B3A] bg-white text-[#176B3A] hover:bg-[#E6F4EC]"
                      }`}
                    >
                      {tText(UI_COPY.common.viewDetails, language)}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Availability Calendar + Booking Status Timeline & Farmer Coordination */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs lg:col-span-8">
          <div className="flex flex-col gap-3 border-b border-[#E6ECE7] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EC] text-[#176B3A]">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#103B2A]">
                  {tText(activeEquipment.name, language)}
                </h2>
                <p className="text-xs text-[#4A6355]">
                  Click any Available date below to preview a simulated booking request.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="rounded-md border border-[#9FD0B2] bg-[#E6F4EC] px-2 py-1 text-[#103B2A]">
                Available
              </span>
              <span className="rounded-md border border-[#E2E6E3] bg-[#F1F3F1] px-2 py-1 text-[#7A887E]">
                Unavailable
              </span>
              <span className="rounded-md border border-[#E7C67A] bg-[#FEF6E6] px-2 py-1 text-[#6E4B0A]">
                Requested
              </span>
              <span className="rounded-md border border-[#176B3A] bg-[#176B3A] px-2 py-1 text-white">
                Confirmed Sample
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {activeEquipment.calendarSlots.map((slot) => {
              const effectiveStatus = resolveSlotStatus(activeEquipment.id, slot);
              const isClickable = effectiveStatus === "available";
              return (
                <button
                  key={slot.date}
                  type="button"
                  disabled={!isClickable}
                  onClick={() => {
                    if (isClickable) {
                      setModalBooking({ equipment: activeEquipment, slot });
                    }
                  }}
                  className={`flex min-h-[96px] flex-col justify-between rounded-xl border p-3.5 text-left transition-colors focus-ring ${slotChipStyles[effectiveStatus]}`}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium opacity-80">
                      {slot.dayShort}
                    </span>
                    <span className="text-base font-bold tabular-nums">
                      {slot.dayNum} {slot.monthShort}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold">
                    {tText(slot.windowLabel, language)}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Booking Status Timeline + Farmer Coordination Opportunities */}
        <aside className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs lg:col-span-4">
          <h2 className="text-base font-bold text-[#103B2A]">
            Booking Status Timeline (Sample)
          </h2>
          <ol className="space-y-3 text-xs">
            <li className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3">
              <p className="font-bold text-[#176B3A]">1. Request Received</p>
              <p className="mt-0.5 text-[#4A6355]">
                {requestedForActive.length > 0
                  ? `${requestedForActive.length} simulated date request(s) queued`
                  : "Gazipur Plan A farmer requests Dec 15 morning pickup"}
              </p>
            </li>
            <li className="rounded-xl border border-[#E7C67A] bg-[#FEF6E6] p-3">
              <p className="font-bold text-[#6E4B0A]">2. Owner Slot Review</p>
              <p className="mt-0.5 text-[#6E4B0A]">
                Tentative — waiting to align with Sreepur 3-farm cluster
              </p>
            </li>
            <li className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-3">
              <p className="font-bold text-[#103B2A]">3. Dispatch Concept</p>
              <p className="mt-0.5 text-[#4A6355]">
                Shared trip reduces idle return runs & splits fuel cost
              </p>
            </li>
          </ol>

          <div className="rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-4 text-xs">
            <p className="flex items-center gap-1.5 font-bold text-[#103B2A]">
              <Users className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
              Farmer Coordination Opportunity
            </p>
            <p className="mt-1 text-[#173326]">
              3 neighboring Sreepur tomato farms (1,300 kg total) need one 1.5-ton
              covered pickup on 15–16 Dec.
            </p>
          </div>
        </aside>
      </div>

      {/* Booking Preview Modal */}
      {modalBooking ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F4EC] text-[#176B3A]">
                  <Tractor className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="booking-modal-title"
                    className="text-base font-bold text-[#103B2A]"
                  >
                    Sample Booking Request Preview
                  </h3>
                  <p className="text-xs text-[#4A6355]">
                    {tText(UI_COPY.banners.illustrativeDemo, language)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalBooking(null)}
                aria-label="Close booking preview"
                className="rounded-lg p-1.5 text-[#4A6355] hover:bg-[#F7F9F5] focus-ring"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleConfirmDemoRequest} className="mt-5 space-y-4">
              <dl className="space-y-2 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#4A6355]">Equipment:</dt>
                  <dd className="font-bold text-[#103B2A]">
                    {tText(modalBooking.equipment.name, language)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#4A6355]">Selected Date:</dt>
                  <dd className="font-bold text-[#176B3A] tabular-nums">
                    {formatDisplayDate(modalBooking.slot.date, language)} (
                    {tText(modalBooking.slot.windowLabel, language)})
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#4A6355]">Illustrative Rate:</dt>
                  <dd className="font-bold text-[#103B2A] tabular-nums">
                    {formatBdt(modalBooking.equipment.illustrativeRateBdt, language)}
                  </dd>
                </div>
              </dl>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-semibold text-[#173326]"
                >
                  Pickup Spot / Field Note (Optional Demo)
                </label>
                <input
                  id="booking-notes"
                  name="bookingNotes"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g., Sreepur feeder road collection point…"
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  className="mt-1.5 block min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 py-2 text-sm text-[#173326] focus-ring"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalBooking(null)}
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-[#D7E2D8] bg-white px-4 py-2 text-xs font-semibold text-[#173326] hover:bg-[#F7F9F5] focus-ring"
                >
                  {tText(UI_COPY.common.close, language)}
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center rounded-xl bg-[#176B3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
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
