import type { BdLocationSelection } from "@/types/geo";

export type Language = "en" | "bn";

export type DemoRole = "farmer" | "equipment_owner" | "customer";

export interface BilingualText {
  en: string;
  bn: string;
}

export type ConfirmationState =
  | "confirmed"
  | "pending"
  | "tentative"
  | "not_required"
  | "illustrative";

export type CropId = "tomato" | "potato" | "brinjal" | "bitter_gourd";

export type CropGrade = "Grade A" | "Grade B" | "Mixed";

export type EquipmentCategory =
  | "Tractor"
  | "Irrigation Pump"
  | "Harvester"
  | "Transport Vehicle";

export type EquipmentNeed =
  | "Mini-Pickup & Crates"
  | "Harvester + Transport"
  | "Tractor Only"
  | "None (Local Carry)";

export interface FarmerProfile {
  id: string;
  name: BilingualText;
  roleLabel: BilingualText;
  district: BilingualText;
  upazila: BilingualText;
  localMarket: BilingualText;
  farmSizeDecimal: number;
  primaryCrop: CropId;
  cooperativeNote: BilingualText;
  sampleBadge: BilingualText;
}

export interface EquipmentOwnerProfile {
  id: string;
  name: BilingualText;
  businessName: BilingualText;
  roleLabel: BilingualText;
  location: BilingualText;
  fleetSummary: BilingualText;
  sampleBadge: BilingualText;
}

export interface CustomerProfile {
  id: string;
  name: BilingualText;
  organization: BilingualText;
  roleLabel: BilingualText;
  location: BilingualText;
  procurementFocus: BilingualText;
  sampleBadge: BilingualText;
}

export interface HarvestPlanDraft {
  crop: CropId;
  quantityKg: number;
  grade: CropGrade;
  district: string;
  upazila: string;
  localMarket: string;
  locationSelection: BdLocationSelection;
  earliestDate: string;
  latestDate: string;
  equipmentRequirement: EquipmentNeed;
  isDefaultGazipurScenario: boolean;
}

export interface SellingPlan {
  id: "plan-a" | "plan-b" | "plan-c";
  code: string;
  title: BilingualText;
  channel: BilingualText;
  proposedHarvestDate: string;
  pickupSlot: BilingualText;
  indicativePricePerKg: number;
  quantityKg: number;
  grossSale: number;
  harvestCost: number;
  transportCost: number;
  totalExpense: number;
  estimatedNet: number;
  buyerState: ConfirmationState;
  equipmentState: ConfirmationState;
  buyerStateLabel: BilingualText;
  equipmentStateLabel: BilingualText;
  assumptions: BilingualText[];
  uncertaintyNote: BilingualText;
  isHighlighted: boolean;
}

export interface MarketPriceSnapshot {
  id: string;
  crop: CropId;
  cropLabel: BilingualText;
  marketName: BilingualText;
  indicativeLowBdt: number;
  indicativeHighBdt: number;
  unitLabel: BilingualText;
  note: BilingualText;
}

export interface BuyerDemandItem {
  id: string;
  buyerName: BilingualText;
  buyerCategory: BilingualText;
  locationLabel: BilingualText;
  divisionName: string;
  districtName: string;
  crop: CropId;
  cropLabel: BilingualText;
  requiredVolumeKg: number;
  qualityRequirement: BilingualText;
  deliveryWindow: BilingualText;
  indicativePricePerKg: number;
  verificationPlaceholder: BilingualText;
  offerStatus: ConfirmationState;
  collectionRequirement: BilingualText;
  farmerOfferNote: BilingualText;
}

export type SlotStatus = "available" | "unavailable" | "requested" | "confirmed";

export interface EquipmentCalendarSlot {
  date: string;
  dayShort: string;
  dayNum: string;
  monthShort: string;
  status: SlotStatus;
  windowLabel: BilingualText;
}

export interface EquipmentItem {
  id: string;
  name: BilingualText;
  type: EquipmentCategory;
  typeLabel: BilingualText;
  image: string;
  imageAlt: BilingualText;
  sampleOwner: BilingualText;
  divisionName: string;
  district: BilingualText;
  districtEn: string;
  upazila: BilingualText;
  illustrativeRateBdt: number;
  rateUnit: BilingualText;
  availabilityStatus: "available" | "tentative" | "limited";
  specsSummary: BilingualText;
  calendarSlots: EquipmentCalendarSlot[];
}

export interface EquipmentBookingRequest {
  id: string;
  equipmentId: string;
  equipmentName: BilingualText;
  farmerName: BilingualText;
  location: BilingualText;
  requestedDate: string;
  purpose: BilingualText;
  illustrativeFeeBdt: number;
  status: "pending" | "approved" | "declined";
}

export interface EquipmentRentalHistoryItem {
  id: string;
  equipmentName: BilingualText;
  farmerName: BilingualText;
  date: string;
  duration: BilingualText;
  hypotheticalEarningBdt: number;
  statusLabel: BilingualText;
}

export interface CustomerPurchaseRequest {
  id: string;
  listingId: string;
  cropTitle: BilingualText;
  farmerName: BilingualText;
  quantityKg: number;
  offeredPricePerKg: number;
  deliveryLocation: string;
  status: "pending" | "sample_confirmed";
  createdAtLabel: string;
}

export interface GuidedStepInfo {
  stepNumber: number;
  route: string;
  title: BilingualText;
  summary: BilingualText;
}

export interface CooperativeFarmerLot {
  id: string;
  farmerCode: string;
  farmerName: BilingualText;
  location: BilingualText;
  cropLabel: BilingualText;
  quantityKg: number;
  grade: CropGrade;
  harvestDate: string;
  consentStatus: "confirmed" | "pending";
  note: BilingualText;
}

export interface ProduceListing {
  id: string;
  crop: CropId;
  cropLabel: BilingualText;
  category: BilingualText;
  farmerName: BilingualText;
  divisionName: string;
  districtName: string;
  upazilaName: string;
  quantityKg: number;
  grade: CropGrade;
  indicativeMinBdt: number;
  indicativeMaxBdt: number;
  harvestWindow: BilingualText;
  equipmentNeed: BilingualText;
  buyerRequirement: BilingualText;
  image: string;
  sampleTag: BilingualText;
}
