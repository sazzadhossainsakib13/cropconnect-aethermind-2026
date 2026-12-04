import type {
  FarmerProfile,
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
