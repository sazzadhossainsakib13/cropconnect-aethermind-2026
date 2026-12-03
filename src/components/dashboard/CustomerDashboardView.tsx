"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  ClipboardList,
  History,
  MapPin,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { SAMPLE_CUSTOMER } from "@/data/demo-roles";
import {
  BD_DISTRICTS,
  BD_DIVISIONS,
  formatAdminName,
  getDistrictsForDivision,
} from "@/lib/bd-geo";
import { formatBdt, formatKg } from "@/lib/formatting";
import { tText } from "@/lib/translations";
import {
  DashboardShell,
  type DashboardNavItem,
} from "@/components/dashboard/DashboardShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { CropId, ProduceListing } from "@/types/demo";

type CustomerSection =
  | "browse"
  | "saved"
  | "requests"
  | "history"
  | "profile";

export function CustomerDashboardView() {
  const {
    language,
    farmerListings,
    savedProductIds,
    toggleSavedProduct,
    customerRequests,
    submitCustomerPurchaseRequest,
  } = useDemo();

  const [section, setSection] = useState<CustomerSection>("browse");
  const [searchQuery, setSearchQuery] = useState("");
  const [cropFilter, setCropFilter] = useState<"all" | CropId>("all");
  const [divisionId, setDivisionId] = useState<string>("all");
  const [districtFilter, setDistrictFilter] = useState<string>("all");

  const [detailListing, setDetailListing] = useState<ProduceListing | null>(
    null
  );
  const [offerQty, setOfferQty] = useState<number>(500);
  const [offerPrice, setOfferPrice] = useState<number>(35);
  const [offerDelivery, setOfferDelivery] = useState("Dhaka Receiving Desk");
  const [offerConfirmMsg, setOfferConfirmMsg] = useState<string | null>(null);
  const [offerError, setOfferError] = useState<string | null>(null);

  useEffect(() => {
    if (!detailListing) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDetailListing(null);
        setOfferError(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailListing]);

  const districtOptions = useMemo(() => {
    if (divisionId === "all") return BD_DISTRICTS;
    return getDistrictsForDivision(divisionId);
  }, [divisionId]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const divObj = BD_DIVISIONS.find((d) => d.id === divisionId);
    return farmerListings.filter((item) => {
      if (cropFilter !== "all" && item.crop !== cropFilter) return false;
      if (divObj && item.divisionName.toLowerCase() !== divObj.name.toLowerCase()) {
        return false;
      }
      if (
        districtFilter !== "all" &&
        item.districtName.toLowerCase() !== districtFilter.toLowerCase()
      ) {
        return false;
      }
      if (q) {
        const hay = `${item.cropLabel.en} ${item.cropLabel.bn} ${item.districtName} ${item.upazilaName} ${item.farmerName.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [farmerListings, cropFilter, divisionId, districtFilter, searchQuery]);

  const savedListings = farmerListings.filter((l) =>
    savedProductIds.includes(l.id)
  );

  const navItems: DashboardNavItem[] = [
    {
      id: "browse",
      label: { en: "Browse Marketplace", bn: "মার্কেটপ্লেস দেখুন" },
      icon: ShoppingBag,
      badge: String(farmerListings.length),
    },
    {
      id: "saved",
      label: { en: "Saved Products", bn: "সংরক্ষিত পণ্য" },
      icon: Bookmark,
      badge: String(savedListings.length),
    },
    {
      id: "requests",
      label: { en: "Purchase Requests", bn: "ক্রয় অনুরোধ" },
      icon: ClipboardList,
      badge: String(customerRequests.filter((r) => r.status === "pending").length),
    },
    {
      id: "history",
      label: { en: "Order History Preview", bn: "অর্ডার ইতিহাস" },
      icon: History,
    },
    {
      id: "profile",
      label: { en: "Buyer Profile", bn: "ক্রেতা প্রোফাইল" },
      icon: User,
    },
  ];

  const openDetails = (listing: ProduceListing) => {
    setDetailListing(listing);
    setOfferQty(listing.quantityKg);
    setOfferPrice(listing.indicativeMaxBdt);
    setOfferConfirmMsg(null);
    setOfferError(null);
  };

  const handleSubmitOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detailListing) return;
    if (!Number.isFinite(offerQty) || offerQty < 50) {
      setOfferError(
        language === "bn"
          ? "অনুগ্রহ করে ন্যূনতম ৫০ কেজি পরিমাণ দিন।"
          : "Please request a quantity of at least 50 kg."
      );
      return;
    }
    if (!Number.isFinite(offerPrice) || offerPrice < 10) {
      setOfferError(
        language === "bn"
          ? "অনুগ্রহ করে ন্যূনতম ১০ টাকা/কেজি দর দিন।"
          : "Please enter an offer price of at least BDT 10/kg."
      );
      return;
    }
    if (!offerDelivery.trim()) {
      setOfferError(
        language === "bn"
          ? "অনুগ্রহ করে ডেলিভারি কেন্দ্র লিখুন।"
          : "Please enter a receiving hub or delivery location."
      );
      return;
    }
    setOfferError(null);
    submitCustomerPurchaseRequest({
      id: `ord-demo-${Date.now()}`,
      listingId: detailListing.id,
      cropTitle: detailListing.cropLabel,
      farmerName: detailListing.farmerName,
      quantityKg: offerQty,
      offeredPricePerKg: offerPrice,
      deliveryLocation: `${detailListing.districtName} → ${offerDelivery}`,
      status: "pending",
      createdAtLabel: "Submitted in Demo Session (Simulated)",
    });
    setOfferConfirmMsg(
      `Simulated buyer offer of ${formatBdt(offerPrice, language)}/kg for ${formatKg(offerQty, language)} recorded in temporary UI state (not sent to a server).`
    );
  };

  const renderProductGrid = (items: ProduceListing[]) => (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((item) => {
        const isSaved = savedProductIds.includes(item.id);
        return (
          <article
            key={item.id}
            className="overflow-hidden rounded-2xl border border-[#D7E2D8] bg-white shadow-xs"
          >
            <Image
              src={item.image}
              alt={tText(item.cropLabel, language)}
              width={640}
              height={400}
              className="h-44 w-full object-cover"
            />
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <StatusBadge
                  state="illustrative"
                  label={tText(item.sampleTag, language)}
                />
                <button
                  type="button"
                  onClick={() => toggleSavedProduct(item.id)}
                  aria-pressed={isSaved}
                  aria-label={isSaved ? "Remove from saved products" : "Save product"}
                  className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors focus-ring ${
                    isSaved
                      ? "border-[#176B3A] bg-[#E6F4EC] text-[#103B2A]"
                      : "border-[#D7E2D8] bg-[#F7F9F5] text-[#4A6355] hover:bg-white"
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${isSaved ? "fill-current text-[#176B3A]" : ""}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? "Saved" : "Save"}</span>
                </button>
              </div>

              <h2 className="mt-2 text-lg font-bold text-[#103B2A]">
                {tText(item.cropLabel, language)}
              </h2>
              <p className="text-xs text-[#4A6355]">
                Seller: {tText(item.farmerName, language)} •{" "}
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {item.upazilaName}, {item.districtName}
                </span>
              </p>

              <div className="mt-3 flex items-baseline justify-between rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] px-3 py-2 tabular-nums">
                <span className="text-sm font-bold text-[#103B2A]">
                  {formatKg(item.quantityKg, language)} ({item.grade})
                </span>
                <span className="text-sm font-bold text-[#176B3A]">
                  {item.indicativeMinBdt}–{item.indicativeMaxBdt} BDT/kg
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E6ECE7] pt-3">
                <span className="text-xs text-[#4A6355]">
                  {tText(item.harvestWindow, language)}
                </span>
                <button
                  type="button"
                  onClick={() => openDetails(item)}
                  className="min-h-[38px] rounded-xl bg-[#176B3A] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  Details & Send Offer
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <DashboardShell
      role="customer"
      roleTitle={{ en: "Marketplace Customer Demo", bn: "ক্রেতা / কাস্টমার ডেমো" }}
      userName={SAMPLE_CUSTOMER.name}
      userSubtitle={SAMPLE_CUSTOMER.organization}
      navItems={navItems}
      activeSection={section}
      onSelectSection={(id) => setSection(id as CustomerSection)}
    >
      <div className="space-y-6">
        {section === "browse" ? (
          <>
            <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6">
              <h1 className="text-2xl font-bold text-[#103B2A]">
                Browse Agricultural Marketplace (Sample)
              </h1>
              <p className="mt-1 text-xs text-[#4A6355]">
                Search produce, filter by crop category or 64 Bangladesh districts,
                save lots, and preview buyer offers.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="relative">
                  <label htmlFor="cd-search" className="block text-xs font-semibold text-[#173326]">
                    Search Products
                  </label>
                  <div className="relative mt-1">
                    <Search
                      className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#6B7F72]"
                      aria-hidden="true"
                    />
                    <input
                      id="cd-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tomato, Gazipur…"
                      className="block min-h-[40px] w-full rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] pl-9 pr-3 text-sm focus-ring"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cd-crop" className="block text-xs font-semibold text-[#173326]">
                    Crop Category
                  </label>
                  <select
                    id="cd-crop"
                    value={cropFilter}
                    onChange={(e) => setCropFilter(e.target.value as "all" | CropId)}
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm focus-ring"
                  >
                    <option value="all">All Crops</option>
                    <option value="tomato">Tomato</option>
                    <option value="brinjal">Brinjal</option>
                    <option value="bitter_gourd">Bitter Gourd</option>
                    <option value="potato">Potato</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cd-div" className="block text-xs font-semibold text-[#173326]">
                    Division (8)
                  </label>
                  <select
                    id="cd-div"
                    value={divisionId}
                    onChange={(e) => {
                      setDivisionId(e.target.value);
                      setDistrictFilter("all");
                    }}
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm focus-ring"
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
                  <label htmlFor="cd-dist" className="block text-xs font-semibold text-[#173326]">
                    District (64)
                  </label>
                  <select
                    id="cd-dist"
                    value={districtFilter}
                    onChange={(e) => setDistrictFilter(e.target.value)}
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-[#D7E2D8] bg-white px-3 text-sm focus-ring"
                  >
                    <option value="all">All Districts</option>
                    {districtOptions.map((dist) => (
                      <option key={dist.id} value={dist.name}>
                        {formatAdminName(dist, language)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D7E2D8] bg-white p-10 text-center text-sm text-[#4A6355]">
                No sample products match those filters.
              </div>
            ) : (
              renderProductGrid(filteredProducts)
            )}
          </>
        ) : null}

        {section === "saved" ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6">
              <h1 className="text-xl font-bold text-[#103B2A]">
                Saved Products ({savedListings.length})
              </h1>
            </div>
            {savedListings.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D7E2D8] bg-white p-10 text-center text-sm text-[#4A6355]">
                No products saved yet. Browse the marketplace and click Save.
              </div>
            ) : (
              renderProductGrid(savedListings)
            )}
          </div>
        ) : null}

        {section === "requests" ? (
          <div className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <h1 className="text-xl font-bold text-[#103B2A]">
              Purchase Request Preview (Simulated)
            </h1>
            <div className="space-y-3">
              {customerRequests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-col gap-2 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-bold text-[#103B2A]">
                      {tText(req.cropTitle, language)} • {formatKg(req.quantityKg, language)}
                    </p>
                    <p className="text-xs text-[#4A6355]">
                      Seller: {tText(req.farmerName, language)} • {req.deliveryLocation}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#176B3A] tabular-nums">
                      {formatBdt(req.offeredPricePerKg, language)}/kg
                    </span>
                    <StatusBadge
                      state={req.status === "pending" ? "pending" : "confirmed"}
                      label={
                        req.status === "pending"
                          ? "Pending Confirmation (Demo)"
                          : "Completed Preview"
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {section === "history" ? (
          <div className="space-y-4 rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <h1 className="text-xl font-bold text-[#103B2A]">
              Order History Preview (Sample Data)
            </h1>
            <div className="space-y-3">
              {customerRequests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#103B2A]">
                      {tText(req.cropTitle, language)} —{" "}
                      {formatKg(req.quantityKg, language)}
                    </p>
                    <p className="text-[#4A6355]">{req.createdAtLabel}</p>
                  </div>
                  <span className="font-bold text-[#176B3A] tabular-nums">
                    Total {formatBdt(req.quantityKg * req.offeredPricePerKg, language)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {section === "profile" ? (
          <div className="rounded-2xl border border-[#D7E2D8] bg-white p-6">
            <span className="inline-block rounded-md bg-[#E6F4EC] px-2.5 py-0.5 text-xs font-semibold text-[#103B2A]">
              {tText(SAMPLE_CUSTOMER.sampleBadge, language)}
            </span>
            <h1 className="mt-2 text-xl font-bold text-[#103B2A]">
              {tText(SAMPLE_CUSTOMER.name, language)}
            </h1>
            <p className="text-sm font-medium text-[#173326]">
              {tText(SAMPLE_CUSTOMER.organization, language)}
            </p>
            <p className="mt-1 text-xs text-[#4A6355]">
              {tText(SAMPLE_CUSTOMER.location, language)} •{" "}
              {tText(SAMPLE_CUSTOMER.procurementFocus, language)}
            </p>
          </div>
        ) : null}
      </div>

      {/* Product Details + Seller Preview + Submit Buyer Offer Modal */}
      {detailListing ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cd-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-[#176B3A]">
                  Simulated Produce Detail & Seller Preview
                </span>
                <h2 id="cd-modal-title" className="mt-1 text-lg font-bold text-[#103B2A]">
                  {tText(detailListing.cropLabel, language)} ({detailListing.grade})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDetailListing(null)}
                aria-label="Close product details"
                className="rounded-lg p-1.5 text-[#4A6355] hover:bg-[#F7F9F5] focus-ring"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#E6ECE7] bg-[#F7F9F5] p-4 text-xs">
              <div>
                <dt className="text-[#4A6355]">Farmer / Seller Preview</dt>
                <dd className="font-bold text-[#103B2A]">
                  {tText(detailListing.farmerName, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[#4A6355]">Location</dt>
                <dd className="font-bold text-[#103B2A]">
                  {detailListing.upazilaName}, {detailListing.districtName}
                </dd>
              </div>
              <div>
                <dt className="text-[#4A6355]">Equipment Note</dt>
                <dd className="font-semibold text-[#103B2A]">
                  {tText(detailListing.equipmentNeed, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[#4A6355]">Harvest Window</dt>
                <dd className="font-semibold text-[#103B2A]">
                  {tText(detailListing.harvestWindow, language)}
                </dd>
              </div>
            </dl>

            <form noValidate onSubmit={handleSubmitOffer} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cd-offer-qty" className="block text-xs font-semibold text-[#173326]">
                    Requested Quantity (kg)
                  </label>
                  <input
                    id="cd-offer-qty"
                    type="number"
                    min={50}
                    value={offerQty || ""}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setOfferQty(Number.isFinite(val) ? val : 0);
                    }}
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm tabular-nums focus-ring"
                  />
                </div>
                <div>
                  <label htmlFor="cd-offer-price" className="block text-xs font-semibold text-[#173326]">
                    Offer Price (BDT/kg)
                  </label>
                  <input
                    id="cd-offer-price"
                    type="number"
                    min={10}
                    value={offerPrice || ""}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setOfferPrice(Number.isFinite(val) ? val : 0);
                    }}
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm tabular-nums focus-ring"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cd-offer-dest" className="block text-xs font-semibold text-[#173326]">
                  Receiving Hub / Delivery Point
                </label>
                <input
                  id="cd-offer-dest"
                  type="text"
                  value={offerDelivery}
                  onChange={(e) => setOfferDelivery(e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D7E2D8] px-3 text-sm focus-ring"
                />
              </div>

              {offerError ? (
                <p role="alert" className="text-xs font-semibold text-[#9F2C22]">
                  {offerError}
                </p>
              ) : null}

              {offerConfirmMsg ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2 rounded-xl border border-[#9FD0B2] bg-[#E6F4EC] p-3 text-xs text-[#103B2A]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#176B3A]" aria-hidden="true" />
                  <span>{offerConfirmMsg}</span>
                </div>
              ) : null}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDetailListing(null)}
                  className="min-h-[40px] rounded-xl border border-[#D7E2D8] px-4 py-2 text-xs font-semibold text-[#173326] focus-ring"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-xl bg-[#176B3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#103B2A] focus-ring"
                >
                  Submit Buyer Offer Demo
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </DashboardShell>
  );
}
