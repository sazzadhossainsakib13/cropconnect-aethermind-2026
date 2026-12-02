import type { BuyerDemandItem } from "@/types/demo";

export const DEMO_BUYER_DEMANDS: BuyerDemandItem[] = [
  {
    id: "buyer-dhaka-fresh",
    buyerName: {
      en: "Dhaka Fresh Wholesale Hub",
      bn: "ঢাকা ফ্রেশ পাইকারি হাব",
    },
    buyerCategory: {
      en: "Urban Wholesale Distributor (Sample)",
      bn: "শহুরে পাইকারি পরিবেশক (নমুনা)",
    },
    locationLabel: {
      en: "Jatrabari & Mirpur Collection Desk, Dhaka",
      bn: "যাত্রাবাড়ী ও মিরপুর সংগ্রহ ডেস্ক, ঢাকা",
    },
    divisionName: "Dhaka",
    districtName: "Dhaka",
    crop: "tomato",
    cropLabel: { en: "Tomato", bn: "টমেটো" },
    requiredVolumeKg: 500,
    qualityRequirement: {
      en: "Grade A — Firm red-blush, crate-sorted",
      bn: "গ্রেড এ — শক্ত লালচে, ক্রেটে বাছাইকৃত",
    },
    deliveryWindow: {
      en: "15 Dec 2026 • 06:30–08:30 AM",
      bn: "১৫ ডিসেম্বর ২০২৬ • সকাল ৬:৩০–৮:৩০",
    },
    indicativePricePerKg: 35,
    verificationPlaceholder: {
      en: "KYB Verification Placeholder (Demo)",
      bn: "ব্যবসায়ী যাচাইকরণ প্লেসহোল্ডার (ডেমো)",
    },
    offerStatus: "pending",
    collectionRequirement: {
      en: "25 plastic crates (20 kg each) loaded onto mini-pickup at Sreepur road point.",
      bn: "শ্রীপুর রোড পয়েন্টে মিনি-পিকআপে ২৫টি প্লাস্টিক ক্রেট (প্রতিটি ২০ কেজি) লোড।",
    },
    farmerOfferNote: {
      en: "Matches Plan A sample scenario for 500 kg Gazipur tomato harvest.",
      bn: "গাজীপুরের ৫০০ কেজি টমেটো ফসলের প্ল্যান এ নমুনা পরিস্থিতির সাথে সামঞ্জস্যপূর্ণ।",
    },
  },
  {
    id: "buyer-mawna-mandi",
    buyerName: {
      en: "Mawna Regional Agro Traders",
      bn: "মাওনা আঞ্চলিক এগ্রো ট্রেডার্স",
    },
    buyerCategory: {
      en: "Local Mandi Wholesaler (Sample)",
      bn: "স্থানীয় মান্ডি পাইকার (নমুনা)",
    },
    locationLabel: {
      en: "Mawna Bazar, Sreepur, Gazipur",
      bn: "মাওনা বাজার, শ্রীপুর, গাজীপুর",
    },
    divisionName: "Dhaka",
    districtName: "Gazipur",
    crop: "tomato",
    cropLabel: { en: "Tomato", bn: "টমেটো" },
    requiredVolumeKg: 500,
    qualityRequirement: {
      en: "Grade A or Grade B — Standard basket lot",
      bn: "গ্রেড এ বা গ্রেড বি — সাধারণ ঝুড়ি লট",
    },
    deliveryWindow: {
      en: "14 Dec 2026 • 07:00–10:00 AM",
      bn: "১৪ ডিসেম্বর ২০২৬ • সকাল ৭:০০–১০:০০",
    },
    indicativePricePerKg: 31,
    verificationPlaceholder: {
      en: "Local Trade Record Placeholder (Demo)",
      bn: "স্থানীয় ট্রেড রেকর্ড প্লেসহোল্ডার (ডেমো)",
    },
    offerStatus: "illustrative",
    collectionRequirement: {
      en: "Farmer drops off directly at Mawna Bazar shed via local van.",
      bn: "কৃষক স্থানীয় ভ্যানে সরাসরি মাওনা বাজার শেডে পৌঁছে দেবেন।",
    },
    farmerOfferNote: {
      en: "Corresponds to Plan B local sale benchmark (BDT 14,000 illustrative net).",
      bn: "প্ল্যান বি স্থানীয় বিক্রয়ের (১৪,০০০ টাকা আনুমানিক নিট) নমুনার অনুরূপ।",
    },
  },
  {
    id: "buyer-tongi-cluster",
    buyerName: {
      en: "Tongi Culinary & Retail Pool",
      bn: "টঙ্গী রিটেল ও কুলিনারি পুল",
    },
    buyerCategory: {
      en: "Super-Shop Consolidator (Sample)",
      bn: "সুপারশপ কনসোলিডেটর (নমুনা)",
    },
    locationLabel: {
      en: "Tongi Industrial Gate, Gazipur",
      bn: "টঙ্গী শিল্প গেট, গাজীপুর",
    },
    divisionName: "Dhaka",
    districtName: "Gazipur",
    crop: "tomato",
    cropLabel: { en: "Tomato (Cluster Lot)", bn: "টমেটো (ক্লাস্টার লট)" },
    requiredVolumeKg: 1200,
    qualityRequirement: {
      en: "Grade A — Clean stem-free lot (co-op pooling eligible)",
      bn: "গ্রেড এ — পরিষ্কার লট (সমবায় একত্রিতকরণযোগ্য)",
    },
    deliveryWindow: {
      en: "16 Dec 2026 • 02:00–04:00 PM",
      bn: "১৬ ডিসেম্বর ২০২৬ • বিকাল ২:০০–৪:০০",
    },
    indicativePricePerKg: 33,
    verificationPlaceholder: {
      en: "Partner Onboarding Placeholder (Demo)",
      bn: "পার্টনার অনবোর্ডিং প্লেসহোল্ডার (ডেমো)",
    },
    offerStatus: "tentative",
    collectionRequirement: {
      en: "Accepts 500 kg farmer share pooled with nearby Sreepur farms (1,300 kg total sample).",
      bn: "শ্রীপুরের পাশের খামারগুলোর সাথে একত্রিত ১,৩০০ কেজি সরবরাহ থেকে ১,২০০ কেজি ক্রয়যোগ্য।",
    },
    farmerOfferNote: {
      en: "Supports Module C group-selling & Plan C cooperative transport concept.",
      bn: "মডিউল সি যৌথ বিক্রয় ও প্ল্যান সি সমবায় পরিবহন ধারণার সাথে সামঞ্জস্যপূর্ণ।",
    },
  },
  {
    id: "buyer-kapasia-brinjal",
    buyerName: {
      en: "Uttara Kitchen Supply Co-op",
      bn: "উত্তরা কিচেন সাপ্লাই কো-অপ",
    },
    buyerCategory: {
      en: "Institutional Buyer (Sample)",
      bn: "প্রাতিষ্ঠানিক ক্রেতা (নমুনা)",
    },
    locationLabel: {
      en: "Uttara Sector 10 Receiving Point, Dhaka",
      bn: "উত্তরা সেক্টর ১০ রিসিভিং পয়েন্ট, ঢাকা",
    },
    divisionName: "Dhaka",
    districtName: "Dhaka",
    crop: "brinjal",
    cropLabel: { en: "Brinjal", bn: "বেগুন" },
    requiredVolumeKg: 350,
    qualityRequirement: {
      en: "Grade A — Glossy medium size",
      bn: "গ্রেড এ — মাঝারি ও সতেজ",
    },
    deliveryWindow: {
      en: "17 Dec 2026 • 07:00–09:00 AM",
      bn: "১৭ ডিসেম্বর ২০২৬ • সকাল ৭:০০–৯:০০",
    },
    indicativePricePerKg: 29,
    verificationPlaceholder: {
      en: "Buyer Profile Placeholder (Demo)",
      bn: "ক্রেতা প্রোফাইল প্লেসহোল্ডার (ডেমো)",
    },
    offerStatus: "illustrative",
    collectionRequirement: {
      en: "Gunny sacks or ventilated baskets at Kapasia pickup point.",
      bn: "কাপাসিয়া পিকআপ পয়েন্টে চটের বস্তা বা ঝুড়িতে সরবরাহ।",
    },
    farmerOfferNote: {
      en: "Sample alternative crop demand for multi-crop demonstration.",
      bn: "বহু-ফসল প্রদর্শনের জন্য নমুনা বিকল্প ফসলের চাহিদা।",
    },
  },
];
