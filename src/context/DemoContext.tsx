"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { DEFAULT_HARVEST_DRAFT } from "@/data/demo-harvests";
import type { HarvestPlanDraft, Language } from "@/types/demo";

interface DemoContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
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
  const [cooperativeJoined, setCooperativeJoined] = useState<boolean>(true);
  const [guidedStep, setGuidedStep] = useState<number>(1);
  const [guidedModeActive, setGuidedModeActive] = useState<boolean>(false);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "en" ? "bn" : "en"));
  }, []);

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

  const resetAllDemoState = useCallback(() => {
    setHarvestDraft(DEFAULT_HARVEST_DRAFT);
    setSelectedPlanId(null);
    setSentBuyerOffers({});
    setMarketplaceOffers({});
    setRequestedEquipmentSlots({});
    setCooperativeJoined(true);
    setGuidedStep(1);
    setGuidedModeActive(false);
  }, []);

  const value = useMemo<DemoContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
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
