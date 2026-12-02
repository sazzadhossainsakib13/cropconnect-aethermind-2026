import type { BilingualText, SellingPlan } from "@/types/demo";

export const ILLUSTRATIVE_PLANS: SellingPlan[] = [
  {
    id: "plan-a",
    code: "Plan A",
    title: {
      en: "Coordinated Buyer Offer",
      bn: "সমন্বিত ক্রেতা প্রস্তাব",
    },
    channel: {
      en: "Dhaka Fresh Wholesale Hub (Scheduled Pickup)",
      bn: "ঢাকা ফ্রেশ পাইকারি হাব (নির্ধারিত পিকআপ)",
    },
    proposedHarvestDate: "2026-12-15",
    pickupSlot: {
      en: "Morning Slot 06:30–08:30 AM (Tentative)",
      bn: "সকাল ৬:৩০–৮:৩০ পিকআপ স্লট (সম্ভাব্য)",
    },
    indicativePricePerKg: 35,
    quantityKg: 500,
    grossSale: 17500,
    harvestCost: 1100,
    transportCost: 1700,
    totalExpense: 2800,
    estimatedNet: 14700,
    buyerState: "pending",
    equipmentState: "tentative",
    buyerStateLabel: {
      en: "Pending Acceptance",
      bn: "অনুমোদনের অপেক্ষায়",
    },
    equipmentStateLabel: {
      en: "Tentative Slot",
      bn: "সম্ভাব্য স্লট",
    },
    assumptions: [
      {
        en: "Harvest & transport bundle includes crate packing (BDT 1,100) and shared mini-pickup (BDT 1,700).",
        bn: "ফসল তোলা ও পরিবহন খরচে ক্রেট প্যাকিং (১,১০০ টাকা) ও শেয়ার্ড মিনি-পিকআপ (১,৭০০ টাকা) ধরা হয়েছে।",
      },
      {
        en: "Requires Grade A sorting before 06:30 AM pickup window.",
        bn: "সকাল ৬:৩০ পিকআপের আগে গ্রেড এ বাছাই সম্পন্ন করতে হবে।",
      },
    ],
    uncertaintyNote: {
      en: "Mini-pickup slot in Sreepur is currently tentative and buyer acceptance is pending.",
      bn: "শ্রীপুরে মিনি-পিকআপ স্লট এখনো সম্ভাব্য পর্যায়ে এবং ক্রেতার চূড়ান্ত সম্মতি বাকি।",
    },
    isHighlighted: true,
  },
  {
    id: "plan-b",
    code: "Plan B",
    title: {
      en: "Nearby Local Sale",
      bn: "নিকটবর্তী স্থানীয় বিক্রয়",
    },
    channel: {
      en: "Mawna Bazar Direct Mandi Sale",
      bn: "মাওনা বাজার সরাসরি মান্ডি বিক্রয়",
    },
    proposedHarvestDate: "2026-12-14",
    pickupSlot: {
      en: "Local Van Drop-off (No Scheduled Pickup Needed)",
      bn: "স্থানীয় ভ্যান পরিবহন (আলাদা স্লট লাগবে না)",
    },
    indicativePricePerKg: 31,
    quantityKg: 500,
    grossSale: 15500,
    harvestCost: 900,
    transportCost: 600,
    totalExpense: 1500,
    estimatedNet: 14000,
    buyerState: "illustrative",
    equipmentState: "not_required",
    buyerStateLabel: {
      en: "Illustrative Local Demand",
      bn: "নমুনা স্থানীয় চাহিদা",
    },
    equipmentStateLabel: {
      en: "Not Required in Sample",
      bn: "নমুনায় প্রয়োজন নেই",
    },
    assumptions: [
      {
        en: "Lower transport cost (BDT 600 local carry) and basic harvest labor (BDT 900).",
        bn: "কম পরিবহন খরচ (৬০০ টাকা স্থানীয় বহন) ও সাধারণ ফসল তোলার মজুরি (৯০০ টাকা)।",
      },
      {
        en: "Immediate local drop-off without external pickup dependency.",
        bn: "বাইরের পিকআপ স্লটের ওপর নির্ভরতা ছাড়াই সরাসরি স্থানীয় বাজারে বিক্রয়।",
      },
    ],
    uncertaintyNote: {
      en: "Spot price at Mawna Bazar can fluctuate if multiple farms harvest on the same morning.",
      bn: "একই সকালে একাধিক খামার ফসল তুললে মাওনা বাজারে তাৎক্ষণিক দাম ওঠানামা করতে পারে।",
    },
    isHighlighted: false,
  },
  {
    id: "plan-c",
    code: "Plan C",
    title: {
      en: "Cooperative Pooled Dispatch",
      bn: "সমবায় যৌথ প্রেরণ",
    },
    channel: {
      en: "Gazipur Growers Cluster + Regional Aggregator",
      bn: "গাজীপুর চাষি ক্লাস্টার + আঞ্চলিক এগ্রিগেটর",
    },
    proposedHarvestDate: "2026-12-16",
    pickupSlot: {
      en: "Afternoon Cluster Slot 02:00–04:00 PM (Tentative)",
      bn: "বিকেল ২:০০–৪:০০ ক্লাস্টার স্লট (সম্ভাব্য)",
    },
    indicativePricePerKg: 33,
    quantityKg: 500,
    grossSale: 16500,
    harvestCost: 950,
    transportCost: 1150,
    totalExpense: 2100,
    estimatedNet: 14400,
    buyerState: "illustrative",
    equipmentState: "tentative",
    buyerStateLabel: {
      en: "Illustrative Cluster Pool",
      bn: "নমুনা ক্লাস্টার পুল",
    },
    equipmentStateLabel: {
      en: "Shared Slot Tentative",
      bn: "যৌথ স্লট সম্ভাব্য",
    },
    assumptions: [
      {
        en: "Splits 1.5-ton pickup cost across 3 nearby Sreepur tomato plots.",
        bn: "১.৫ টন পিকআপের খরচ শ্রীপুরের ৩টি নিকটবর্তী টমেটো খামারে ভাগ করা হয়।",
      },
    ],
    uncertaintyNote: {
      en: "Depends on two neighboring growers confirming readiness within the same 48-hour window.",
      bn: "একই ৪৮ ঘণ্টার মধ্যে পাশের দুই চাষির ফসল তোলার সম্মতির ওপর নির্ভরশীল।",
    },
    isHighlighted: false,
  },
];

export const PLAN_DIFFERENCE_BDT = 700; // Plan A (14,700) - Plan B (14,000)

export const SAMPLE_RECOMMENDATION_EXPLANATION: BilingualText = {
  en: "Plan A shows a higher illustrative net return, but equipment availability remains unconfirmed. Confirm the buyer and required slot before proceeding.",
  bn: "প্ল্যান এ-তে আনুমানিক নিট আয় বেশি দেখাচ্ছে, তবে যন্ত্রপাতির প্রাপ্যতা এখনো নিশ্চিত নয়। এগোনোর আগে ক্রেতা ও প্রয়োজনীয় স্লট নিশ্চিত করুন।",
};
