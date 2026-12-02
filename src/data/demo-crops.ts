import type {
  BilingualText,
  CooperativeFarmerLot,
  ProduceListing,
} from "@/types/demo";

export const GROUP_SELLING_CLUSTER: CooperativeFarmerLot[] = [
  {
    id: "lot-farmer-a",
    farmerCode: "Farmer A",
    farmerName: {
      en: "Md. Rafiqul Islam (Sample)",
      bn: "মোঃ রফিকুল ইসলাম (নমুনা)",
    },
    location: {
      en: "Mawna, Sreepur, Gazipur",
      bn: "মাওনা, শ্রীপুর, গাজীপুর",
    },
    cropLabel: { en: "Tomato (Grade A)", bn: "টমেটো (গ্রেড এ)" },
    quantityKg: 500,
    grade: "Grade A",
    harvestDate: "2026-12-15",
    consentStatus: "confirmed",
    note: {
      en: "Primary 25 crates ready by 06:30 AM",
      bn: "সকাল ৬:৩০-এর মধ্যে ২৫টি ক্রেট প্রস্তুত",
    },
  },
  {
    id: "lot-farmer-b",
    farmerCode: "Farmer B",
    farmerName: {
      en: "Sufia Begum (Sample)",
      bn: "সুফিয়া বেগম (নমুনা)",
    },
    location: {
      en: "Bormi, Sreepur, Gazipur",
      bn: "বরমী, শ্রীপুর, গাজীপুর",
    },
    cropLabel: { en: "Tomato (Grade A)", bn: "টমেটো (গ্রেড এ)" },
    quantityKg: 350,
    grade: "Grade A",
    harvestDate: "2026-12-15",
    consentStatus: "confirmed",
    note: {
      en: "1.8 km from Mawna collection shed",
      bn: "মাওনা সংগ্রহ কেন্দ্র থেকে ১.৮ কিমি দূরে",
    },
  },
  {
    id: "lot-farmer-c",
    farmerCode: "Farmer C",
    farmerName: {
      en: "Harun-or-Rashid (Sample)",
      bn: "হারুন-অর-রশিদ (নমুনা)",
    },
    location: {
      en: "Telihati, Sreepur, Gazipur",
      bn: "তেলিহাটি, শ্রীপুর, গাজীপুর",
    },
    cropLabel: { en: "Tomato (Grade A)", bn: "টমেটো (গ্রেড এ)" },
    quantityKg: 450,
    grade: "Grade A",
    harvestDate: "2026-12-16",
    consentStatus: "pending",
    note: {
      en: "Pending final harvest-morning confirmation",
      bn: "ফসল তোলার সকালের চূড়ান্ত সম্মতি বাকি",
    },
  },
];

export const GROUP_SELLING_TARGET = {
  combinedSupplyKg: 1300,
  exampleBuyerDemandKg: 1200,
  buyerName: {
    en: "Tongi Culinary & Retail Pool (Sample Buyer)",
    bn: "টঙ্গী রিটেল ও কুলিনারি পুল (নমুনা ক্রেতা)",
  },
  collectionHub: {
    en: "Mawna Bazar Cooperative Collection Shed, Gazipur",
    bn: "মাওনা বাজার সমবায় সংগ্রহ কেন্দ্র, গাজীপুর",
  },
  collectionCapacityKg: 1500,
  narrative: {
    en: "Individually, a 350–500 kg lot cannot fill a 1.2-ton wholesale order or justify a dedicated Dhaka truck. Pooling three nearby Sreepur growers yields 1,300 kg — surpassing the 1,200 kg buyer threshold while sharing transport expenses.",
    bn: "এককভাবে ৩৫০–৫০০ কেজি লটে ১.২ টনের পাইকারি অর্ডার পূরণ বা আলাদা ট্রাক ভাড়া করা কঠিন। শ্রীপুরের তিনটি নিকটবর্তী খামার একত্রিত হলে ১,৩০০ কেজি সরবরাহ তৈরি হয়—যা ১,২০০ কেজি ক্রেতার চাহিদা পূরণ করে ও পরিবহন খরচ কমায়।",
  },
};

export const EXPLAINABLE_AI_FACTORS: {
  id: string;
  stage: "evidence" | "constraint";
  title: BilingualText;
  summary: BilingualText;
  whyItMatters: BilingualText;
}[] = [
  {
    id: "ev-market-obs",
    stage: "evidence",
    title: {
      en: "Timestamped Market Observations",
      bn: "সময়-নির্ধারিত বাজার পর্যবেক্ষণ",
    },
    summary: {
      en: "Mawna local benchmark BDT 29–32/kg vs Dhaka hub BDT 34–37/kg (Sample)",
      bn: "মাওনা স্থানীয় দর ২৯–৩২ টাকা/কেজি বনাম ঢাকা হাব ৩৪–৩৭ টাকা/কেজি (নমুনা)",
    },
    whyItMatters: {
      en: "Prevents comparing stale weekly averages against real pickup-day buyer offers.",
      bn: "পুরোনো গড় দামের বদলে ফসল তোলার দিনের প্রাসঙ্গিক দামের সাথে তুলনা করতে সাহায্য করে।",
    },
  },
  {
    id: "ev-expenses",
    stage: "evidence",
    title: {
      en: "Known Harvest & Transport Expenses",
      bn: "ফসল তোলা ও পরিবহন খরচ",
    },
    summary: {
      en: "Plan A: BDT 2,800 (crates + mini-pickup) vs Plan B: BDT 1,500 local carry",
      bn: "প্ল্যান এ: ২,৮০০ টাকা (ক্রেট + পিকআপ) বনাম প্ল্যান বি: ১,৫০০ টাকা স্থানীয় বহন",
    },
    whyItMatters: {
      en: "Separates headline selling price from actual take-home net income.",
      bn: "দেখানো দামের বদলে খরচ বাদ দিয়ে প্রকৃত নিট আয় বুঝতে সাহায্য করে।",
    },
  },
  {
    id: "ev-equipment",
    stage: "evidence",
    title: {
      en: "Equipment & Transport Availability",
      bn: "যন্ত্রপাতি ও পরিবহনের প্রাপ্যতা",
    },
    summary: {
      en: "1.5-ton Sreepur mini-pickup currently tentative for Dec 15 morning slot",
      bn: "১৫ ডিসেম্বরের সকালে শ্রীপুরের ১.৫ টন মিনি-পিকআপ স্লট এখনো সম্ভাব্য",
    },
    whyItMatters: {
      en: "Picking a higher-price offer fails if no pickup vehicle is free when tomatoes ripen.",
      bn: "ফসল পাকার দিনে গাড়ি না থাকলে বেশি দামের প্রস্তাবও বাস্তবায়ন করা যায় না।",
    },
  },
  {
    id: "con-min-volume",
    stage: "constraint",
    title: {
      en: "Buyer Minimum Order Volume",
      bn: "ক্রেতার ন্যূনতম অর্ডার পরিমাণ",
    },
    summary: {
      en: "Wholesale pool needs 1,200 kg; single 500 kg farm requires cooperative grouping",
      bn: "পাইকারি পুলে ১,২০০ কেজি প্রয়োজন; একক ৫০০ কেজির সাথে সমবায় একত্রিতকরণ দরকার",
    },
    whyItMatters: {
      en: "Surfaces when solo farmers should invite neighbors rather than losing large-buyer access.",
      bn: "বড় ক্রেতার চাহিদা পূরণে কখন পাশের চাষিদের সাথে যুক্ত হওয়া জরুরি তা চিহ্নিত করে।",
    },
  },
  {
    id: "con-unconfirmed",
    stage: "constraint",
    title: {
      en: "Unconfirmed Buyer & Slot Commitments",
      bn: "অনিশ্চিত ক্রেতা ও স্লট প্রতিশ্রুতি",
    },
    summary: {
      en: "Both buyer acceptance and mini-pickup slot are pending in Plan A",
      bn: "প্ল্যান এ-তে ক্রেতার সম্মতি ও মিনি-পিকআপ স্লট উভয়ই অপেক্ষমাণ",
    },
    whyItMatters: {
      en: "The system flags uncertainty transparently rather than presenting Plan A as guaranteed.",
      bn: "প্ল্যান এ-কে নিশ্চিত দাবি না করে বরং ঝুঁকি ও বাকি থাকা ধাপগুলো স্পষ্টভাবে জানায়।",
    },
  },
];

export const PRODUCE_MARKETPLACE_LISTINGS: ProduceListing[] = [
  {
    id: "prod-gazipur-tomato",
    crop: "tomato",
    cropLabel: { en: "BARI Hybrid Tomato", bn: "বারি হাইব্রিড টমেটো" },
    category: { en: "Fresh Vegetables", bn: "তাজা সবজি" },
    farmerName: { en: "Md. Rafiqul Islam (Sample)", bn: "মোঃ রফিকুল ইসলাম (নমুনা)" },
    divisionName: "Dhaka",
    districtName: "Gazipur",
    upazilaName: "Sreepur",
    quantityKg: 500,
    grade: "Grade A",
    indicativeMinBdt: 31,
    indicativeMaxBdt: 35,
    harvestWindow: { en: "14–18 Dec 2026", bn: "১৪–১৮ ডিসেম্বর ২০২৬" },
    equipmentNeed: {
      en: "Mini-Pickup & 25 Plastic Crates",
      bn: "মিনি-পিকআপ ও ২৫টি প্লাস্টিক ক্রেট",
    },
    buyerRequirement: {
      en: "Prefers coordinated morning collection or Mawna local drop",
      bn: "সকালের সমন্বিত পিকআপ বা মাওনা স্থানীয় বাজার ডেলিভারি",
    },
    image: "/images/hero-tomato-harvest.jpg",
    sampleTag: { en: "Featured Gazipur Sample", bn: "গাজীপুর নমুনা লট" },
  },
  {
    id: "prod-kapasia-brinjal",
    crop: "brinjal",
    cropLabel: { en: "Glossy Purple Brinjal", bn: "বেগুনি জাতের বেগুন" },
    category: { en: "Fresh Vegetables", bn: "তাজা সবজি" },
    farmerName: { en: "Amena Khatun (Sample)", bn: "আমেনা খাতুন (নমুনা)" },
    divisionName: "Dhaka",
    districtName: "Gazipur",
    upazilaName: "Kapasia",
    quantityKg: 350,
    grade: "Grade A",
    indicativeMinBdt: 26,
    indicativeMaxBdt: 30,
    harvestWindow: { en: "16–20 Dec 2026", bn: "১৬–২০ ডিসেম্বর ২০২৬" },
    equipmentNeed: {
      en: "Field Tractor Feeder Haulage",
      bn: "মাঠ থেকে রাস্তায় ট্রাক্টর সহায়তা",
    },
    buyerRequirement: {
      en: "Seeking institutional or Dhaka North wholesale buyer",
      bn: "প্রাতিষ্ঠানিক বা ঢাকা উত্তর পাইকারি ক্রেতার চাহিদা",
    },
    image: "/images/equipment-tractor.jpg",
    sampleTag: { en: "Sample Listing", bn: "নমুনা তালিকা" },
  },
  {
    id: "prod-narsingdi-gourd",
    crop: "bitter_gourd",
    cropLabel: { en: "Green Bitter Gourd", bn: "সবুজ করলা" },
    category: { en: "Fresh Vegetables", bn: "তাজা সবজি" },
    farmerName: { en: "Jalal Uddin (Sample)", bn: "জালাল উদ্দিন (নমুনা)" },
    divisionName: "Dhaka",
    districtName: "Narsingdi",
    upazilaName: "Shibpur",
    quantityKg: 420,
    grade: "Grade A",
    indicativeMinBdt: 38,
    indicativeMaxBdt: 42,
    harvestWindow: { en: "15–19 Dec 2026", bn: "১৫–১৯ ডিসেম্বর ২০২৬" },
    equipmentNeed: {
      en: "Shared Pickup Van Space",
      bn: "শেয়ার্ড পিকআপ ভ্যান স্পেস",
    },
    buyerRequirement: {
      en: "Open to pooling with neighboring Shibpur plots",
      bn: "শিবপুরের পাশের খামারের সাথে যৌথ পরিবহনে আগ্রহী",
    },
    image: "/images/equipment-transport.jpg",
    sampleTag: { en: "Sample Listing", bn: "নমুনা তালিকা" },
  },
  {
    id: "prod-bogura-potato",
    crop: "potato",
    cropLabel: { en: "Diamant Table Potato", bn: "ডায়মন্ড আলু" },
    category: { en: "Root Crops", bn: "মূলজাতীয় ফসল" },
    farmerName: { en: "Mokhlesur Rahman (Sample)", bn: "মুখলেসুর রহমান (নমুনা)" },
    divisionName: "Rajshahi",
    districtName: "Bogura",
    upazilaName: "Shibganj",
    quantityKg: 1400,
    grade: "Grade B",
    indicativeMinBdt: 24,
    indicativeMaxBdt: 28,
    harvestWindow: { en: "18–24 Dec 2026", bn: "১৮–২৪ ডিসেম্বর ২০২৬" },
    equipmentNeed: {
      en: "Harvester & Sacking Support",
      bn: "হার্ভেস্টার ও বস্তাবন্দি সহায়তা",
    },
    buyerRequirement: {
      en: "Wholesale lot suitable for cold-storage or Dhaka truck",
      bn: "হিমাগার বা ঢাকাগামী ট্রাকের উপযোগী পাইকারি লট",
    },
    image: "/images/equipment-harvester.jpg",
    sampleTag: { en: "Sample Listing", bn: "নমুনা তালিকা" },
  },
];
