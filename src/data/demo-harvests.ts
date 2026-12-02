import type {
  BilingualText,
  CropGrade,
  CropId,
  EquipmentNeed,
  HarvestPlanDraft,
} from "@/types/demo";
import { getDefaultGazipurSelection } from "@/lib/bd-geo";

export const DEFAULT_HARVEST_DRAFT: HarvestPlanDraft = {
  crop: "tomato",
  quantityKg: 500,
  grade: "Grade A",
  district: "Gazipur",
  upazila: "Sreepur",
  localMarket: "Mawna Bazar Collection Point",
  locationSelection: getDefaultGazipurSelection(),
  earliestDate: "2026-12-14",
  latestDate: "2026-12-18",
  equipmentRequirement: "Mini-Pickup & Crates",
  isDefaultGazipurScenario: true,
};

export const CROP_OPTIONS: { id: CropId; label: BilingualText }[] = [
  { id: "tomato", label: { en: "Tomato (BARI Hybrid)", bn: "টমেটো (বারি হাইব্রিড)" } },
  { id: "brinjal", label: { en: "Brinjal (Eggplant)", bn: "বেগুন" } },
  { id: "bitter_gourd", label: { en: "Bitter Gourd", bn: "করলা" } },
  { id: "potato", label: { en: "Potato", bn: "আলু" } },
];

export const CROP_GRADES: { id: CropGrade; label: BilingualText }[] = [
  { id: "Grade A", label: { en: "Grade A — Uniform & Firm", bn: "গ্রেড এ — সমান ও সতেজ" } },
  { id: "Grade B", label: { en: "Grade B — Standard Market", bn: "গ্রেড বি — সাধারণ বাজার মান" } },
  { id: "Mixed", label: { en: "Mixed Harvest Lot", bn: "মিশ্র ফসল লট" } },
];

export const EQUIPMENT_REQUIREMENT_OPTIONS: {
  id: EquipmentNeed;
  label: BilingualText;
}[] = [
  {
    id: "Mini-Pickup & Crates",
    label: {
      en: "Mini-Pickup & Plastic Crates",
      bn: "মিনি-পিকআপ ও প্লাস্টিক ক্রেট",
    },
  },
  {
    id: "Harvester + Transport",
    label: {
      en: "Small Harvester + Pickup Transport",
      bn: "ছোট হার্ভেস্টার + পিকআপ পরিবহন",
    },
  },
  {
    id: "Tractor Only",
    label: {
      en: "Field Tractor Support Only",
      bn: "শুধু মাঠের ট্রাক্টর সহায়তা",
    },
  },
  {
    id: "None (Local Carry)",
    label: {
      en: "None Required (Local Van / Carry)",
      bn: "প্রয়োজন নেই (স্থানীয় ভ্যান / বহন)",
    },
  },
];
