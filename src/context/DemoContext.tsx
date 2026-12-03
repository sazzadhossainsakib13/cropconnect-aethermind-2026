"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { DEFAULT_HARVEST_DRAFT } from "@/data/demo-harvests";
import { PRODUCE_MARKETPLACE_LISTINGS } from "@/data/demo-crops";
import { DEMO_EQUIPMENT_ITEMS } from "@/data/demo-equipment";
import {
  INITIAL_BOOKING_REQUESTS,
  INITIAL_CUSTOMER_ORDERS,
} from "@/data/demo-roles";
import type {
  CustomerPurchaseRequest,
  DemoRole,
  EquipmentBookingRequest,
  EquipmentItem,
  HarvestPlanDraft,
  Language,
  ProduceListing,
} from "@/types/demo";

interface DemoContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  activeRole: DemoRole | null;
  enterDemoRole: (role: DemoRole) => void;
  exitDemo: () => void;
  harvestDraft: HarvestPlanDraft;
  updateHarvestDraft: (patch: Partial<HarvestPlanDraft>) => void;
  resetHarvestDraft: () => void;
  selectedPlanId: "plan-a" | "plan-b" | "plan-c" | null;
  selectPlan: (id: "plan-a" | "plan-b" | "plan-c") => void;
  sentBuyerOffers: Record<string, boolean>;
  sendSampleBuyerOffer: (buyerId: string) => void;
  marketplaceOffers: Record<string, { offeredPrice: number; buyerOrg: string }>;
  submitMarketplaceOffer: (
    listingId: string,
    offeredPrice: number,
    buyerOrg: string
  ) => void;
  requestedEquipmentSlots: Record<string, string[]>;
  requestEquipmentSlot: (equipmentId: string, date: string) => void;
  farmerListings: ProduceListing[];
  addFarmerListing: (listing: ProduceListing) => void;
  ownerEquipment: EquipmentItem[];
  addOwnerEquipment: (item: EquipmentItem) => void;
  updateOwnerEquipment: (
    id: string,
    patch: Partial<Pick<EquipmentItem, "illustrativeRateBdt" | "availabilityStatus" | "specsSummary">>
  ) => void;
  bookingRequests: EquipmentBookingRequest[];
  updateBookingRequestStatus: (
    id: string,
    status: "pending" | "approved" | "declined"
  ) => void;
  savedProductIds: string[];
  toggleSavedProduct: (listingId: string) => void;
  customerRequests: CustomerPurchaseRequest[];
  submitCustomerPurchaseRequest: (req: CustomerPurchaseRequest) => void;
  cooperativeJoined: boolean;
  setCooperativeJoined: (joined: boolean) => void;
  guidedStep: number;
  setGuidedStep: (step: number) => void;
  guidedModeActive: boolean;
  setGuidedModeActive: (active: boolean) => void;
  resetAllDemoState: () => void;
}

const DemoContext = createContext<DemoContextValue | undefined>(undefined);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [activeRole, setActiveRole] = useState<DemoRole | null>(null);
  const [harvestDraft, setHarvestDraft] = useState<HarvestPlanDraft>(
    DEFAULT_HARVEST_DRAFT
  );
  const [selectedPlanId, setSelectedPlanId] = useState<
    "plan-a" | "plan-b" | "plan-c" | null
  >(null);
  const [sentBuyerOffers, setSentBuyerOffers] = useState<
    Record<string, boolean>
  >({});
  const [marketplaceOffers, setMarketplaceOffers] = useState<
    Record<string, { offeredPrice: number; buyerOrg: string }>
  >({});
  const [requestedEquipmentSlots, setRequestedEquipmentSlots] = useState<
    Record<string, string[]>
  >({});
  const [farmerListings, setFarmerListings] = useState<ProduceListing[]>(
    PRODUCE_MARKETPLACE_LISTINGS
  );
  const [ownerEquipment, setOwnerEquipment] =
    useState<EquipmentItem[]>(DEMO_EQUIPMENT_ITEMS);
  const [bookingRequests, setBookingRequests] = useState<
    EquipmentBookingRequest[]
  >(INITIAL_BOOKING_REQUESTS);
  const [savedProductIds, setSavedProductIds] = useState<string[]>([
    "prod-gazipur-tomato",
  ]);
  const [customerRequests, setCustomerRequests] = useState<
    CustomerPurchaseRequest[]
  >(INITIAL_CUSTOMER_ORDERS);
  const [cooperativeJoined, setCooperativeJoined] = useState<boolean>(true);
  const [guidedStep, setGuidedStep] = useState<number>(1);
  const [guidedModeActive, setGuidedModeActive] = useState<boolean>(false);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "en" ? "bn" : "en"));
  }, []);

  const clearRoleScopedState = useCallback(() => {
    setHarvestDraft(DEFAULT_HARVEST_DRAFT);
    setSelectedPlanId(null);
    setSentBuyerOffers({});
    setMarketplaceOffers({});
    setRequestedEquipmentSlots({});
    setFarmerListings(PRODUCE_MARKETPLACE_LISTINGS);
    setOwnerEquipment(DEMO_EQUIPMENT_ITEMS);
    setBookingRequests(INITIAL_BOOKING_REQUESTS);
    setSavedProductIds(["prod-gazipur-tomato"]);
    setCustomerRequests(INITIAL_CUSTOMER_ORDERS);
    setCooperativeJoined(true);
    setGuidedStep(1);
    setGuidedModeActive(false);
  }, []);

  const enterDemoRole = useCallback(
    (role: DemoRole) => {
      clearRoleScopedState();
      setActiveRole(role);
    },
    [clearRoleScopedState]
  );

  const exitDemo = useCallback(() => {
    clearRoleScopedState();
    setActiveRole(null);
  }, [clearRoleScopedState]);

  const updateHarvestDraft = useCallback(
    (patch: Partial<HarvestPlanDraft>) => {
      setHarvestDraft((prev) => {
        const next = { ...prev, ...patch };
        const isDefault =
          next.crop === DEFAULT_HARVEST_DRAFT.crop &&
          next.quantityKg === DEFAULT_HARVEST_DRAFT.quantityKg &&
          next.district.toLowerCase() === "gazipur" &&
          next.upazila.toLowerCase() === "sreepur";
        return {
          ...next,
          isDefaultGazipurScenario: isDefault,
        };
      });
    },
    []
  );

  const resetHarvestDraft = useCallback(() => {
    setHarvestDraft(DEFAULT_HARVEST_DRAFT);
  }, []);

  const selectPlan = useCallback((id: "plan-a" | "plan-b" | "plan-c") => {
    setSelectedPlanId(id);
  }, []);

  const sendSampleBuyerOffer = useCallback((buyerId: string) => {
    setSentBuyerOffers((prev) => ({ ...prev, [buyerId]: true }));
  }, []);

  const submitMarketplaceOffer = useCallback(
    (listingId: string, offeredPrice: number, buyerOrg: string) => {
      setMarketplaceOffers((prev) => ({
        ...prev,
        [listingId]: { offeredPrice, buyerOrg },
      }));
    },
    []
  );

  const requestEquipmentSlot = useCallback(
    (equipmentId: string, date: string) => {
      setRequestedEquipmentSlots((prev) => {
        const existing = prev[equipmentId] ?? [];
        if (existing.includes(date)) return prev;
        return {
          ...prev,
          [equipmentId]: [...existing, date],
        };
      });
    },
    []
  );

  const addFarmerListing = useCallback((listing: ProduceListing) => {
    setFarmerListings((prev) => [listing, ...prev]);
  }, []);

  const addOwnerEquipment = useCallback((item: EquipmentItem) => {
    setOwnerEquipment((prev) => [item, ...prev]);
  }, []);

  const updateOwnerEquipment = useCallback(
    (
      id: string,
      patch: Partial<
        Pick<
          EquipmentItem,
          "illustrativeRateBdt" | "availabilityStatus" | "specsSummary"
        >
      >
    ) => {
      setOwnerEquipment((prev) =>
        prev.map((eq) => (eq.id === id ? { ...eq, ...patch } : eq))
      );
    },
    []
  );

  const updateBookingRequestStatus = useCallback(
    (id: string, status: "pending" | "approved" | "declined") => {
      setBookingRequests((prev) =>
        prev.map((req) => (req.id === id ? { ...req, status } : req))
      );
    },
    []
  );

  const toggleSavedProduct = useCallback((listingId: string) => {
    setSavedProductIds((prev) =>
      prev.includes(listingId)
        ? prev.filter((id) => id !== listingId)
        : [...prev, listingId]
    );
  }, []);

  const submitCustomerPurchaseRequest = useCallback(
    (req: CustomerPurchaseRequest) => {
      setCustomerRequests((prev) => [req, ...prev]);
    },
    []
  );

  const resetAllDemoState = useCallback(() => {
    clearRoleScopedState();
  }, [clearRoleScopedState]);

  const value = useMemo<DemoContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      activeRole,
      enterDemoRole,
      exitDemo,
      harvestDraft,
      updateHarvestDraft,
      resetHarvestDraft,
      selectedPlanId,
      selectPlan,
      sentBuyerOffers,
      sendSampleBuyerOffer,
      marketplaceOffers,
      submitMarketplaceOffer,
      requestedEquipmentSlots,
      requestEquipmentSlot,
      farmerListings,
      addFarmerListing,
      ownerEquipment,
      addOwnerEquipment,
      updateOwnerEquipment,
      bookingRequests,
      updateBookingRequestStatus,
      savedProductIds,
      toggleSavedProduct,
      customerRequests,
      submitCustomerPurchaseRequest,
      cooperativeJoined,
      setCooperativeJoined,
      guidedStep,
      setGuidedStep,
      guidedModeActive,
      setGuidedModeActive,
      resetAllDemoState,
    }),
    [
      language,
      toggleLanguage,
      activeRole,
      enterDemoRole,
      exitDemo,
      harvestDraft,
      updateHarvestDraft,
      resetHarvestDraft,
      selectedPlanId,
      selectPlan,
      sentBuyerOffers,
      sendSampleBuyerOffer,
      marketplaceOffers,
      submitMarketplaceOffer,
      requestedEquipmentSlots,
      requestEquipmentSlot,
      farmerListings,
      addFarmerListing,
      ownerEquipment,
      addOwnerEquipment,
      updateOwnerEquipment,
      bookingRequests,
      updateBookingRequestStatus,
      savedProductIds,
      toggleSavedProduct,
      customerRequests,
      submitCustomerPurchaseRequest,
      cooperativeJoined,
      guidedStep,
      guidedModeActive,
      resetAllDemoState,
    ]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error("useDemo must be used within a DemoProvider");
  }
  return ctx;
}
