"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Coins,
  History,
  Pencil,
  PlusCircle,
  Tractor,
  User,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { DEMO_EQUIPMENT_ITEMS } from "@/data/demo-equipment";
import {
  SAMPLE_EQUIPMENT_OWNER,
  SAMPLE_RENTAL_HISTORY,
} from "@/data/demo-roles";
import {
  getDefaultGazipurSelection,
  getDistrictById,
  getDivisionById,
  getSubdistrictById,
} from "@/lib/bd-geo";
import { formatBdt, formatDisplayDate } from "@/lib/formatting";
import { tText } from "@/lib/translations";
import {
  DashboardShell,
  type DashboardNavItem,
} from "@/components/dashboard/DashboardShell";
import { BangladeshLocationSelector } from "@/components/location/BangladeshLocationSelector";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { EquipmentCategory, EquipmentItem } from "@/types/demo";
import type { BdLocationSelection } from "@/types/geo";

type OwnerSection =
  | "my-equipment"
  | "add-equipment"
  | "calendar"
  | "requests"
  | "history"
  | "earnings"
  | "profile";

const IMAGE_BY_TYPE: Record<EquipmentCategory, string> = {
  Tractor: "/images/equipment-tractor.jpg",
  "Irrigation Pump": "/images/equipment-pump.jpg",
  Harvester: "/images/equipment-harvester.jpg",
  "Transport Vehicle": "/images/equipment-transport.jpg",
};

export function EquipmentOwnerDashboardView() {
  const {
    language,
    ownerEquipment,
    addOwnerEquipment,
    updateOwnerEquipment,
    bookingRequests,
    updateBookingRequestStatus,
  } = useDemo();

  const [section, setSection] = useState<OwnerSection>("my-equipment");
  const [selectedEqId, setSelectedEqId] = useState<string>(
    ownerEquipment[0]?.id ?? DEMO_EQUIPMENT_ITEMS[0].id
  );
  const [editingItem, setEditingItem] = useState<EquipmentItem | null>(null);
  const [editRate, setEditRate] = useState<number>(1700);
  const [editStatus, setEditStatus] = useState<"available" | "tentative" | "limited">("available");
  const [editSpecs, setEditSpecs] = useState<string>("");

  // Add Equipment Demo Form State
  const [newName, setNewName] = useState("");
  const [newType, setNewType] = useState<EquipmentCategory>("Tractor");
  const [newRate, setNewRate] = useState<number>(1500);
  const [newSpecs, setNewSpecs] = useState("");
  const [newLocation, setNewLocation] = useState<BdLocationSelection>(
    getDefaultGazipurSelection()
  );
  const [addedNotice, setAddedNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!editingItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setEditingItem(null);
        setFormError(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [editingItem]);

  const pendingCount = bookingRequests.filter((r) => r.status === "pending").length;
  const approvedCount = bookingRequests.filter((r) => r.status === "approved").length;

  const navItems: DashboardNavItem[] = [
    {
      id: "my-equipment",
      label: { en: "My Equipment", bn: "আমার যন্ত্রপাতি" },
      icon: Tractor,
      badge: String(ownerEquipment.length),
    },
    {
      id: "add-equipment",
      label: { en: "Add Equipment Demo", bn: "যন্ত্রপাতি যোগ (ডেমো)" },
      icon: PlusCircle,
    },
    {
      id: "calendar",
      label: { en: "Availability Calendar", bn: "সময়সূচি ক্যালেন্ডার" },
      icon: Calendar,
    },
    {
      id: "requests",
      label: { en: "Booking Requests", bn: "ভাড়ার অনুরোধ" },
      icon: ClipboardCheck,
      badge: String(pendingCount),
    },
    {
      id: "history",
      label: { en: "Rental History Preview", bn: "ভাড়ার ইতিহাস" },
      icon: History,
    },
    {
      id: "earnings",
      label: { en: "Earnings Overview", bn: "আনুমানিক আয়" },
      icon: Coins,
    },
    {
      id: "profile",
      label: { en: "Profile Preview", bn: "প্রোফাইল প্রিভিউ" },
      icon: User,
    },
  ];

  const activeCalendarEq =
    ownerEquipment.find((e) => e.id === selectedEqId) ?? ownerEquipment[0];

  const handleOpenEdit = (item: EquipmentItem) => {
    setFormError(null);
    setEditingItem(item);
    setEditRate(item.illustrativeRateBdt);
    setEditStatus(item.availabilityStatus);
    setEditSpecs(item.specsSummary.en);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    if (!Number.isFinite(editRate) || editRate < 100) {
      setFormError(
        language === "bn"
          ? "অনুগ্রহ করে ন্যূনতম ১০০ টাকা নমুনা ভাড়া দিন।"
          : "Please enter an illustrative rate of at least BDT 100."
      );
      return;
    }
    setFormError(null);
    updateOwnerEquipment(editingItem.id, {
      illustrativeRateBdt: editRate,
      availabilityStatus: editStatus,
      specsSummary: {
        en: editSpecs || editingItem.specsSummary.en,
        bn: editSpecs || editingItem.specsSummary.bn,
      },
    });
    setEditingItem(null);
  };

  const handleAddEquipment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newName.trim();
    if (!cleanName) {
      setFormError(
        language === "bn"
          ? "অনুগ্রহ করে যন্ত্রপাতির শিরোনাম লিখুন।"
          : "Please enter an equipment title."
      );
      return;
    }
    if (!Number.isFinite(newRate) || newRate < 100) {
      setFormError(
        language === "bn"
          ? "অনুগ্রহ করে ন্যূনতম ১০০ টাকা নমুনা ভাড়া দিন।"
          : "Please enter an illustrative rate of at least BDT 100."
      );
      return;
    }
    setFormError(null);
    const div = getDivisionById(newLocation.divisionId);
    const dist = getDistrictById(newLocation.districtId);
    const sub = getSubdistrictById(newLocation.subdistrictId);

    addOwnerEquipment({
      id: `eq-demo-${Date.now()}`,
      name: { en: cleanName, bn: cleanName },
      type: newType,
      typeLabel: { en: newType, bn: newType },
      image: IMAGE_BY_TYPE[newType],
      imageAlt: { en: cleanName, bn: cleanName },
      sampleOwner: SAMPLE_EQUIPMENT_OWNER.name,
      divisionName: div?.name ?? "Dhaka",
      district: {
        en: dist?.name ?? "Gazipur",
        bn: dist?.bnName ?? "গাজীপুর",
      },
      districtEn: dist?.name ?? "Gazipur",
      upazila: {
        en: sub?.name ?? "Sreepur",
        bn: sub?.bnName ?? "শ্রীপুর",
      },
      illustrativeRateBdt: newRate,
      rateUnit: { en: "per session (demo)", bn: "প্রতি সেশন (ডেমো)" },
      availabilityStatus: "available",
      specsSummary: {
        en: newSpecs.trim() || "Added in temporary client-side demo session.",
        bn: newSpecs.trim() || "অস্থায়ী ডেমো সেশনে যুক্ত যন্ত্রপাতি।",
      },
      calendarSlots: DEMO_EQUIPMENT_ITEMS[1].calendarSlots,
    });

    setNewName("");
    setNewSpecs("");
    setAddedNotice(
      `Added "${cleanName}" to temporary demo state (not saved to a backend).`
    );
    setSection("my-equipment");
  };

  const baseHistoryBdt = SAMPLE_RENTAL_HISTORY.reduce(
    (sum, h) => sum + h.hypotheticalEarningBdt,
    0
  );
  const approvedRequestsBdt = bookingRequests
    .filter((r) => r.status === "approved")
    .reduce((sum, r) => sum + r.illustrativeFeeBdt, 0);

  return (
    <DashboardShell
      role="equipment_owner"
      roleTitle={{ en: "Equipment Owner Demo", bn: "যন্ত্রপাতি মালিক ডেমো" }}
      userName={SAMPLE_EQUIPMENT_OWNER.name}
      userSubtitle={SAMPLE_EQUIPMENT_OWNER.location}
      navItems={navItems}
      activeSection={section}
      onSelectSection={(id) => setSection(id as OwnerSection)}
    >
      <div className="space-y-6">
        {addedNotice ? (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-4 text-xs font-semibold text-[#103B2A]"
          >
            <CheckCircle2 className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
            <span>{addedNotice}</span>
          </div>
        ) : null}

        {section === "my-equipment" ? (
          <>
            <div className="flex flex-col gap-4 rounded-2xl border border-[#D7E2D8] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs font-semibold text-[#176B3A]">
                  {tText(SAMPLE_EQUIPMENT_OWNER.sampleBadge, language)}
                </span>
                <h1 className="mt-1 text-2xl font-bold text-[#103B2A]">
                  My Equipment Fleet
                </h1>
                <p className="mt-1 text-sm text-[#4A6355]">
                  {tText(SAMPLE_EQUIPMENT_OWNER.fleetSummary, language)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSection("add-equipment")}
                  className="min-h-[40px] rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  + Add Equipment Demo
                </button>
                <Link
                  href="/demo/equipment"
                  className="inline-flex min-h-[40px] items-center rounded-xl border border-[#176B3A] bg-white px-4 py-2 text-xs font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
                >
                  Public Schedule View
                </Link>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {ownerEquipment.map((eq) => (
                <article
                  key={eq.id}
                  className="overflow-hidden rounded-2xl border border-[#D7E2D8] bg-white shadow-xs"
                >
                  <Image
                    src={eq.image}
                    alt={tText(eq.imageAlt, language)}
                    width={640}
                    height={400}
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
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
                            ? "Available"
                            : eq.availabilityStatus === "tentative"
                              ? "Tentative"
                              : "Limited"
                        }
                      />
                    </div>
                    <h2 className="mt-2 text-lg font-bold text-[#103B2A]">
                      {tText(eq.name, language)}
                    </h2>
                    <p className="mt-1 text-xs text-[#4A6355]">
                      {tText(eq.upazila, language)}, {tText(eq.district, language)} •{" "}
                      <strong className="text-[#176B3A] tabular-nums">
                        {formatBdt(eq.illustrativeRateBdt, language)}
                      </strong>{" "}
                      ({tText(eq.rateUnit, language)})
                    </p>
                    <p className="mt-2 text-xs text-[#4A6355]">
                      {tText(eq.specsSummary, language)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E6ECE7] pt-3">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(eq)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#D7E2D8] bg-[#F7F9F5] px-3 py-1.5 text-xs font-semibold text-[#173326] hover:bg-[#E6F4EC] focus-ring"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit Listing Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedEqId(eq.id);
                          setSection("calendar");
                        }}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                      >
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        Calendar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {editingItem ? (
              <form
                noValidate
                onSubmit={handleSaveEdit}
                className="rounded-2xl border-2 border-[#176B3A] bg-white p-6 shadow-md"
              >
                <h2 className="text-lg font-bold text-[#103B2A]">
                  Edit Equipment Listing Preview: {tText(editingItem.name, language)}
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="eq-edit-rate" className="block text-xs font-semibold text-[#173326]">
                      Illustrative Rate (BDT)
                    </label>
                    <input
                      id="eq-edit-rate"
                      type="number"
                      min={100}
                      value={editRate || ""}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setEditRate(Number.isFinite(val) ? val : 0);
                      }}
                      className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm tabular-nums focus-ring"
                    />
                  </div>
                  <div>
                    <label htmlFor="eq-edit-status" className="block text-xs font-semibold text-[#173326]">
                      Availability Status
                    </label>
                    <select
                      id="eq-edit-status"
                      value={editStatus}
                      onChange={(e) =>
                        setEditStatus(
                          e.target.value as "available" | "tentative" | "limited"
                        )
                      }
                      className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm focus-ring"
                    >
                      <option value="available">Available</option>
                      <option value="tentative">Tentative</option>
                      <option value="limited">Limited</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="eq-edit-specs" className="block text-xs font-semibold text-[#173326]">
                      Specifications Note
                    </label>
                    <input
                      id="eq-edit-specs"
                      type="text"
                      value={editSpecs}
                      onChange={(e) => setEditSpecs(e.target.value)}
                      className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm focus-ring"
                    />
                  </div>
                </div>
                {formError && editingItem ? (
                  <p role="alert" className="mt-3 text-xs font-semibold text-[#9F2C22]">
                    {formError}
                  </p>
                ) : null}
                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="min-h-[40px] rounded-xl border border-[#D7E2D8] px-4 py-2 text-xs font-semibold text-[#173326] focus-ring"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                  >
                    Save Preview Changes
                  </button>
                </div>
              </form>
            ) : null}
          </>
        ) : null}

        {section === "add-equipment" ? (
          <form
            noValidate
            onSubmit={handleAddEquipment}
            className="space-y-5 rounded-2xl border border-[#D7E2D8] bg-white p-6"
          >
            <div>
              <span className="text-xs font-semibold text-[#176B3A]">
                Simulated Demo Form — No Backend Persistence
              </span>
              <h1 className="mt-1 text-2xl font-bold text-[#103B2A]">
                Add Equipment Demo Form
              </h1>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="new-eq-name" className="block text-xs font-semibold text-[#173326]">
                  Equipment Title
                </label>
                <input
                  id="new-eq-name"
                  type="text"
                  required
                  placeholder="e.g., 40 HP Power Tiller…"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm focus-ring"
                />
              </div>
              <div>
                <label htmlFor="new-eq-type" className="block text-xs font-semibold text-[#173326]">
                  Category
                </label>
                <select
                  id="new-eq-type"
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as EquipmentCategory)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm focus-ring"
                >
                  <option value="Tractor">Tractor</option>
                  <option value="Irrigation Pump">Irrigation Pump</option>
                  <option value="Harvester">Harvester</option>
                  <option value="Transport Vehicle">Transport Vehicle</option>
                </select>
              </div>
              <div>
                <label htmlFor="new-eq-rate" className="block text-xs font-semibold text-[#173326]">
                  Illustrative Rate (BDT)
                </label>
                <input
                  id="new-eq-rate"
                  type="number"
                  min={100}
                  value={newRate || ""}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setNewRate(Number.isFinite(val) ? val : 0);
                  }}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm tabular-nums focus-ring"
                />
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#173326]">
                Service Location (64 Bangladesh Districts)
              </p>
              <BangladeshLocationSelector
                value={newLocation}
                onChange={setNewLocation}
                language={language}
                showUnion={false}
                showManualArea={false}
                compact
              />
            </div>

            <div>
              <label htmlFor="new-eq-specs" className="block text-xs font-semibold text-[#173326]">
                Capacity / Condition Summary
              </label>
              <input
                id="new-eq-specs"
                type="text"
                placeholder="e.g., Suitable for vegetable crate haulage…"
                value={newSpecs}
                onChange={(e) => setNewSpecs(e.target.value)}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm focus-ring"
              />
            </div>

            {formError && section === "add-equipment" ? (
              <p role="alert" className="text-xs font-semibold text-[#9F2C22]">
                {formError}
              </p>
            ) : null}

            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-[#176B3A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#103B2A] focus-ring"
            >
              Add Sample Equipment to Fleet
            </button>
          </form>
        ) : null}

        {section === "calendar" ? (
          <div className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-xl font-bold text-[#103B2A]">
                Equipment Availability Calendar
              </h1>
              <select
                aria-label="Select equipment unit"
                value={activeCalendarEq.id}
                onChange={(e) => setSelectedEqId(e.target.value)}
                className="min-h-[40px] rounded-xl border border-[#D7E2D8] bg-white px-3 text-xs font-semibold focus-ring"
              >
                {ownerEquipment.map((eq) => (
                  <option key={eq.id} value={eq.id}>
                    {tText(eq.name, language)}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {activeCalendarEq.calendarSlots.map((slot) => (
                <div
                  key={slot.date}
                  className={`rounded-xl border p-3.5 text-xs ${
                    slot.status === "available"
                      ? "border-[#9FD0B2] bg-[#E6F4EC] text-[#103B2A]"
                      : slot.status === "requested"
                        ? "border-[#E7C67A] bg-[#FEF6E6] text-[#6E4B0A]"
                        : slot.status === "confirmed"
                          ? "border-[#176B3A] bg-[#176B3A] text-white"
                          : "border-[#E2E6E3] bg-[#F1F3F1] text-[#7A887E]"
                  }`}
                >
                  <p className="font-bold tabular-nums">
                    {slot.dayNum} {slot.monthShort}
                  </p>
                  <p className="mt-1">{tText(slot.windowLabel, language)}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {section === "requests" ? (
          <div className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-xl font-bold text-[#103B2A]">
                Rental Booking Requests (Pending: {pendingCount} • Approved:{" "}
                {approvedCount})
              </h1>
              <span className="text-xs text-[#4A6355]">
                Simulated owner actions only
              </span>
            </div>

            <div className="space-y-3">
              {bookingRequests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-col gap-3 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge
                        state={
                          req.status === "approved"
                            ? "confirmed"
                            : req.status === "pending"
                              ? "pending"
                              : "not_required"
                        }
                        label={
                          req.status === "approved"
                            ? "Approved (Demo)"
                            : req.status === "pending"
                              ? "Pending Review"
                              : "Declined (Demo)"
                        }
                      />
                      <span className="text-xs font-semibold text-[#176B3A] tabular-nums">
                        {formatDisplayDate(req.requestedDate, language)} •{" "}
                        {formatBdt(req.illustrativeFeeBdt, language)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-[#103B2A]">
                      {tText(req.equipmentName, language)}
                    </p>
                    <p className="text-xs text-[#4A6355]">
                      {tText(req.farmerName, language)} ({tText(req.location, language)}) —{" "}
                      {tText(req.purpose, language)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => updateBookingRequestStatus(req.id, "approved")}
                      className="min-h-[36px] rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                    >
                      Approve (Demo)
                    </button>
                    <button
                      type="button"
                      onClick={() => updateBookingRequestStatus(req.id, "declined")}
                      className="min-h-[36px] rounded-lg border border-[#D7E2D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#173326] hover:bg-[#EEF2EE] focus-ring"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {section === "history" ? (
          <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <h1 className="text-xl font-bold text-[#103B2A]">
              Rental History Preview (Sample Records)
            </h1>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6ECE7] text-xs text-[#4A6355]">
                    <th className="py-2 pr-4">Equipment</th>
                    <th className="py-2 pr-4">Farmer</th>
                    <th className="py-2 pr-4">Date</th>
                    <th className="py-2 pr-4">Hypothetical Fee</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2EE] tabular-nums">
                  {SAMPLE_RENTAL_HISTORY.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 pr-4 font-semibold text-[#103B2A]">
                        {tText(row.equipmentName, language)}
                      </td>
                      <td className="py-3 pr-4 text-xs text-[#4A6355]">
                        {tText(row.farmerName, language)}
                      </td>
                      <td className="py-3 pr-4 text-xs">
                        {formatDisplayDate(row.date, language)}
                      </td>
                      <td className="py-3 pr-4 font-bold text-[#176B3A]">
                        {formatBdt(row.hypotheticalEarningBdt, language)}
                      </td>
                      <td className="py-3 text-xs">
                        <StatusBadge
                          state="illustrative"
                          label={tText(row.statusLabel, language)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {section === "earnings" ? (
          <div className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <span className="inline-block rounded-md border border-[#E7C67A] bg-[#FEF6E6] px-2.5 py-0.5 text-xs font-semibold text-[#6E4B0A]">
              Hypothetical Earnings Preview — Simulated Data Only
            </span>
            <h1 className="text-2xl font-bold text-[#103B2A]">
              Equipment Earnings Overview (Sample)
            </h1>
            <div className="grid gap-4 sm:grid-cols-3 tabular-nums">
              <div className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4">
                <p className="text-xs text-[#4A6355]">Sample Completed Trips</p>
                <p className="mt-1 text-2xl font-bold text-[#103B2A]">
                  {formatBdt(baseHistoryBdt, language)}
                </p>
              </div>
              <div className="rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4">
                <p className="text-xs text-[#4A6355]">Approved Demo Bookings</p>
                <p className="mt-1 text-2xl font-bold text-[#176B3A]">
                  {formatBdt(approvedRequestsBdt, language)}
                </p>
              </div>
              <div className="rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-4">
                <p className="text-xs text-[#103B2A]">Combined Hypothetical Total</p>
                <p className="mt-1 text-2xl font-bold text-[#176B3A]">
                  {formatBdt(baseHistoryBdt + approvedRequestsBdt, language)}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {section === "profile" ? (
          <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <span className="inline-block rounded-md bg-[#E6F4EC] px-2.5 py-0.5 text-xs font-semibold text-[#103B2A]">
              {tText(SAMPLE_EQUIPMENT_OWNER.sampleBadge, language)}
            </span>
            <h1 className="mt-2 text-xl font-bold text-[#103B2A]">
              {tText(SAMPLE_EQUIPMENT_OWNER.name, language)}
            </h1>
            <p className="text-sm text-[#4A6355]">
              {tText(SAMPLE_EQUIPMENT_OWNER.businessName, language)} •{" "}
              {tText(SAMPLE_EQUIPMENT_OWNER.location, language)}
            </p>
          </div>
        ) : null}
      </div>
    </DashboardShell>
  );
}
