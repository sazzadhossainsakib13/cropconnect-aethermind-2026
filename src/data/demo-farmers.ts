import type {
  FarmerProfile,
  GuidedStepInfo,
  MarketPriceSnapshot,
} from "@/types/demo";

export const SAMPLE_FARMER: FarmerProfile = {
  id: "farmer-sample-gazipur-01",
  name: {
    en: "Md. Rafiqul Islam",
    bn: "মোঃ রফিকুল ইসলাম",
  },
  roleLabel: {
    en: "Smallholder Vegetable Farmer (Sample Profile)",
    bn: "ক্ষুদ্র সবজি চাষি (নমুনা প্রোফাইল)",
  },
  district: {
    en: "Gazipur",
    bn: "গাজীপুর",
  },
  upazila: {
    en: "Sreepur",
    bn: "শ্রীপুর",
  },
  localMarket: {
    en: "Mawna Bazar Collection Point",
    bn: "মাওনা বাজার সংগ্রহ কেন্দ্র",
  },
  farmSizeDecimal: 65,
  primaryCrop: "tomato",
  cooperativeNote: {
    en: "Open to pooling harvest crates with 3 nearby Gazipur growers",
    bn: "নিকটবর্তী ৩ জন গাজীপুর চাষির সাথে ফসল একত্রিত করে পরিবহনে আগ্রহী",
  },
  sampleBadge: {
    en: "Sample Farmer Profile — Fictional Demo Data",
    bn: "নমুনা কৃষক প্রোফাইল — কাল্পনিক ডেমো তথ্য",
  },
};

export const MARKET_PRICE_SNAPSHOTS: MarketPriceSnapshot[] = [
  {
    id: "snap-tomato-mawna",
    crop: "tomato",
    cropLabel: { en: "Tomato (Grade A)", bn: "টমেটো (গ্রেড এ)" },
    marketName: {
      en: "Mawna Local Bazar (Sample)",
      bn: "মাওনা স্থানীয় বাজার (নমুনা)",
    },
    indicativeLowBdt: 29,
    indicativeHighBdt: 32,
    unitLabel: { en: "BDT/kg", bn: "টাকা/কেজি" },
    note: {
      en: "Illustrative farmgate-adjacent range",
      bn: "খামার সংলগ্ন আনুমানিক দর পরিসর",
    },
  },
  {
    id: "snap-tomato-dhaka",
    crop: "tomato",
    cropLabel: { en: "Tomato (Wholesale)", bn: "টমেটো (পাইকারি)" },
    marketName: {
      en: "Dhaka Coordinated Hub (Sample)",
      bn: "ঢাকা সমন্বিত হাব (নমুনা)",
    },
    indicativeLowBdt: 34,
    indicativeHighBdt: 37,
    unitLabel: { en: "BDT/kg", bn: "টাকা/কেজি" },
    note: {
      en: "Requires crate packing & pickup slot",
      bn: "ক্রেট প্যাকিং ও পিকআপ স্লট প্রয়োজন",
    },
  },
  {
    id: "snap-brinjal-sreepur",
    crop: "brinjal",
    cropLabel: { en: "Brinjal", bn: "বেগুন" },
    marketName: {
      en: "Sreepur Haat (Sample)",
      bn: "শ্রীপুর হাট (নমুনা)",
    },
    indicativeLowBdt: 26,
    indicativeHighBdt: 30,
    unitLabel: { en: "BDT/kg", bn: "টাকা/কেজি" },
    note: {
      en: "Illustrative morning wholesale band",
      bn: "সকালের আনুমানিক পাইকারি দর",
    },
  },
  {
    id: "snap-bittergourd-kapasia",
    crop: "bitter_gourd",
    cropLabel: { en: "Bitter Gourd", bn: "করলা" },
    marketName: {
      en: "Kapasia Agro Point (Sample)",
      bn: "কাপাসিয়া এগ্রো পয়েন্ট (নমুনা)",
    },
    indicativeLowBdt: 38,
    indicativeHighBdt: 42,
    unitLabel: { en: "BDT/kg", bn: "টাকা/কেজি" },
    note: {
      en: "Sample regional demand reference",
      bn: "নমুনা আঞ্চলিক চাহিদার রেফারেন্স",
    },
  },
];

export const GUIDED_DEMO_STEPS: GuidedStepInfo[] = [
  {
    stepNumber: 1,
    route: "/demo/farmer",
    title: {
      en: "Farmer Overview",
      bn: "কৃষকের ড্যাশবোর্ড",
    },
    summary: {
      en: "Review the sample Gazipur farmer's active tomato readiness, buyer offers, and equipment preview.",
      bn: "গাজীপুরের নমুনা কৃষকের টমেটো প্রস্তুতি, ক্রেতার প্রস্তাব এবং যন্ত্রপাতির অবস্থা দেখুন।",
    },
  },
  {
    stepNumber: 2,
    route: "/demo/harvest",
    title: {
      en: "Harvest Details",
      bn: "ফসল তোলার তথ্য",
    },
    summary: {
      en: "Inspect or adjust crop, 500 kg volume, Gazipur location, harvest window, and equipment needs.",
      bn: "ফসল, ৫০০ কেজি পরিমাণ, গাজীপুরের অবস্থান, সময়সীমা এবং যন্ত্রপাতির চাহিদা যাচাই করুন।",
    },
  },
  {
    stepNumber: 3,
    route: "/demo/plans",
    title: {
      en: "Compare Plans",
      bn: "পরিকল্পনা তুলনা",
    },
    summary: {
      en: "Compare Plan A (BDT 14,700 net) vs Plan B (BDT 14,000 net) including expenses and slot certainty.",
      bn: "খরচ ও স্লট নিশ্চয়তাসহ প্ল্যান এ (১৪,৭০০ টাকা) বনাম প্ল্যান বি (১৪,০০০ টাকা) তুলনা করুন।",
    },
  },
  {
    stepNumber: 4,
    route: "/demo/plans?view=selected",
    title: {
      en: "Select Plan",
      bn: "প্ল্যান নির্বাচন",
    },
    summary: {
      en: "Choose a selling plan to lock temporary UI state and inspect next coordination actions.",
      bn: "একটি বিক্রয় পরিকল্পনা নির্বাচন করে পরবর্তী সমন্বয় ধাপ দেখুন।",
    },
  },
  {
    stepNumber: 5,
    route: "/demo/buyer",
    title: {
      en: "Buyer Offer",
      bn: "ক্রেতার প্রস্তাব",
    },
    summary: {
      en: "Preview buyer demand cards and test an illustrative 'Send Offer' pending confirmation.",
      bn: "ক্রেতার চাহিদা কার্ড দেখুন এবং নমুনা প্রস্তাব পাঠানোর ডেমো পরীক্ষা করুন।",
    },
  },
  {
    stepNumber: 6,
    route: "/demo/equipment",
    title: {
      en: "Equipment Slot",
      bn: "যন্ত্রপাতি সময়সূচি",
    },
    summary: {
      en: "Review tractor, pump, harvester, and transport schedules and request a sample booking slot.",
      bn: "ট্রাক্টর, পাম্প, হার্ভেস্টার ও পরিবহন ক্যালেন্ডার থেকে নমুনা স্লট বুকিং অনুরোধ করুন।",
    },
  },
];
