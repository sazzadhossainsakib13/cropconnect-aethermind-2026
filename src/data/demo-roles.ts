import type {
  BilingualText,
  CustomerProfile,
  CustomerPurchaseRequest,
  EquipmentBookingRequest,
  EquipmentOwnerProfile,
  EquipmentRentalHistoryItem,
} from "@/types/demo";

export const SAMPLE_EQUIPMENT_OWNER: EquipmentOwnerProfile = {
  id: "owner-sample-sreepur-01",
  name: {
    en: "Md. Kamrul Hasan",
    bn: "মোঃ কামরুল হাসান",
  },
  businessName: {
    en: "Sreepur Agri Machinery & Pickup Service (Sample)",
    bn: "শ্রীপুর কৃষি যন্ত্রপাতি ও পিকআপ সেবা (নমুনা)",
  },
  roleLabel: {
    en: "Equipment & Transport Provider (Sample Profile)",
    bn: "যন্ত্রপাতি ও পরিবহন মালিক (নমুনা প্রোফাইল)",
  },
  location: {
    en: "Mawna, Sreepur, Gazipur",
    bn: "মাওনা, শ্রীপুর, গাজীপুর",
  },
  fleetSummary: {
    en: "1.5-Ton Mini-Pickup, 35 HP Tractor, Irrigation Pump & Multi-Crop Harvester",
    bn: "১.৫ টন মিনি-পিকআপ, ৩৫ হর্সপাওয়ার ট্রাক্টর, সেচ পাম্প ও হার্ভেস্টার",
  },
  sampleBadge: {
    en: "Sample Equipment Owner — Simulated Demo Account",
    bn: "নমুনা যন্ত্রপাতি মালিক — সিমুলেটেড ডেমো অ্যাকাউন্ট",
  },
};

export const SAMPLE_CUSTOMER: CustomerProfile = {
  id: "customer-sample-dhaka-01",
  name: {
    en: "Arifur Rahman",
    bn: "আরিফুর রহমান",
  },
  organization: {
    en: "Dhaka Fresh Wholesale Hub (Sample Buyer)",
    bn: "ঢাকা ফ্রেশ পাইকারি হাব (নমুনা ক্রেতা)",
  },
  roleLabel: {
    en: "Wholesale Buyer & Marketplace Customer (Sample Profile)",
    bn: "পাইকারি ক্রেতা ও মার্কেটপ্লেস গ্রাহক (নমুনা প্রোফাইল)",
  },
  location: {
    en: "Jatrabari & Mirpur Receiving Desk, Dhaka",
    bn: "যাত্রাবাড়ী ও মিরপুর সংগ্রহ ডেস্ক, ঢাকা",
  },
  procurementFocus: {
    en: "Grade A Tomato, Brinjal & Bitter Gourd lots (350–1,500 kg)",
    bn: "গ্রেড এ টমেটো, বেগুন ও করলা লট (৩৫০–১,৫০০ কেজি)",
  },
  sampleBadge: {
    en: "Sample Marketplace Customer — Simulated Demo Account",
    bn: "নমুনা মার্কেটপ্লেস ক্রেতা — সিমুলেটেড ডেমো অ্যাকাউন্ট",
  },
};

export const INITIAL_BOOKING_REQUESTS: EquipmentBookingRequest[] = [
  {
    id: "req-sreepur-pickup-01",
    equipmentId: "eq-transport-sreepur",
    equipmentName: {
      en: "1.5-Ton Covered Farm Mini-Pickup",
      bn: "১.৫ টন কভার্ড কৃষি মিনি-পিকআপ",
    },
    farmerName: {
      en: "Md. Rafiqul Islam (Sample Farmer)",
      bn: "মোঃ রফিকুল ইসলাম (নমুনা কৃষক)",
    },
    location: {
      en: "Mawna Bazar, Sreepur, Gazipur",
      bn: "মাওনা বাজার, শ্রীপুর, গাজীপুর",
    },
    requestedDate: "2026-12-15",
    purpose: {
      en: "Plan A 500 kg Grade A tomato morning pickup (25 crates)",
      bn: "প্ল্যান এ ৫০০ কেজি গ্রেড এ টমেটো সকালের পিকআপ (২৫ ক্রেট)",
    },
    illustrativeFeeBdt: 1700,
    status: "pending",
  },
  {
    id: "req-kapasia-tractor-02",
    equipmentId: "eq-tractor-kapasia",
    equipmentName: {
      en: "35 HP Utility Field Tractor & Trailer",
      bn: "৩৫ হর্সপাওয়ার মাঠের ট্রাক্টর ও ট্রেইলার",
    },
    farmerName: {
      en: "Amena Khatun (Sample Farmer)",
      bn: "আমেনা খাতুন (নমুনা কৃষক)",
    },
    location: {
      en: "Kapasia Central, Gazipur",
      bn: "কাপাসিয়া সদর, গাজীপুর",
    },
    requestedDate: "2026-12-18",
    purpose: {
      en: "Feeder-road brinjal crate haulage (350 kg)",
      bn: "মাঠের রাস্তা থেকে বেগুনের ক্রেট পরিবহন (৩৫০ কেজি)",
    },
    illustrativeFeeBdt: 1400,
    status: "pending",
  },
  {
    id: "req-pump-mawna-03",
    equipmentId: "eq-pump-mawna",
    equipmentName: {
      en: "Portable Diesel Irrigation Pump (4-inch)",
      bn: "পোর্টেবল ডিজেল সেচ পাম্প (৪ ইঞ্চি)",
    },
    farmerName: {
      en: "Sufia Begum (Sample Farmer)",
      bn: "সুফিয়া বেগম (নমুনা কৃষক)",
    },
    location: {
      en: "Bormi, Sreepur, Gazipur",
      bn: "বরমী, শ্রীপুর, গাজীপুর",
    },
    requestedDate: "2026-12-14",
    purpose: {
      en: "4-hour pre-harvest wash & moisture session",
      bn: "ফসল তোলার আগে ৪ ঘণ্টার সেচ ও ধোয়ার কাজ",
    },
    illustrativeFeeBdt: 650,
    status: "approved",
  },
];

export const SAMPLE_RENTAL_HISTORY: EquipmentRentalHistoryItem[] = [
  {
    id: "hist-01",
    equipmentName: {
      en: "1.5-Ton Covered Farm Mini-Pickup",
      bn: "১.৫ টন কভার্ড কৃষি মিনি-পিকআপ",
    },
    farmerName: {
      en: "Harun-or-Rashid (Sample)",
      bn: "হারুন-অর-রশিদ (নমুনা)",
    },
    date: "2026-12-08",
    duration: { en: "Morning Shared Trip", bn: "সকালের শেয়ার্ড ট্রিপ" },
    hypotheticalEarningBdt: 1700,
    statusLabel: { en: "Completed (Sample)", bn: "সম্পন্ন (নমুনা)" },
  },
  {
    id: "hist-02",
    equipmentName: {
      en: "35 HP Utility Field Tractor & Trailer",
      bn: "৩৫ হর্সপাওয়ার মাঠের ট্রাক্টর ও ট্রেইলার",
    },
    farmerName: {
      en: "Telihati Growers Group (Sample)",
      bn: "তেলিহাটি চাষি দল (নমুনা)",
    },
    date: "2026-12-05",
    duration: { en: "Half-Day Session", bn: "অর্ধ-দিবস সেশন" },
    hypotheticalEarningBdt: 1400,
    statusLabel: { en: "Completed (Sample)", bn: "সম্পন্ন (নমুনা)" },
  },
  {
    id: "hist-03",
    equipmentName: {
      en: "Portable Diesel Irrigation Pump (4-inch)",
      bn: "পোর্টেবল ডিজেল সেচ পাম্প (৪ ইঞ্চি)",
    },
    farmerName: {
      en: "Mawna Plot #4 (Sample)",
      bn: "মাওনা প্লট #৪ (নমুনা)",
    },
    date: "2026-12-02",
    duration: { en: "4-Hour Block", bn: "৪ ঘণ্টা ব্লক" },
    hypotheticalEarningBdt: 650,
    statusLabel: { en: "Completed (Sample)", bn: "সম্পন্ন (নমুনা)" },
  },
];

export const FARMER_SAMPLE_NOTIFICATIONS: {
  id: string;
  title: BilingualText;
  detail: BilingualText;
  timeLabel: BilingualText;
  tone: "gold" | "green";
}[] = [
  {
    id: "notif-1",
    title: {
      en: "Plan A Buyer Offer Pending Acceptance",
      bn: "প্ল্যান এ ক্রেতার প্রস্তাব অনুমোদনের অপেক্ষায়",
    },
    detail: {
      en: "Dhaka Fresh Wholesale Hub reviewed 500 kg Tomato lot at BDT 35/kg (Sample).",
      bn: "ঢাকা ফ্রেশ পাইকারি হাব ৫০০ কেজি টমেটো ৩৫ টাকা/কেজি দরে পর্যালোচনা করেছে (নমুনা)।",
    },
    timeLabel: { en: "Sample Alert • 2h ago", bn: "নমুনা সতর্কতা • ২ ঘণ্টা আগে" },
    tone: "gold",
  },
  {
    id: "notif-2",
    title: {
      en: "Dec 15 Mini-Pickup Slot Tentative",
      bn: "১৫ ডিসেম্বরের মিনি-পিকআপ স্লট সম্ভাব্য",
    },
    detail: {
      en: "Confirm equipment availability before cutting Grade A tomatoes.",
      bn: "গ্রেড এ টমেটো তোলার আগে গাড়ির স্লট নিশ্চিত করুন।",
    },
    timeLabel: { en: "Sample Alert • 5h ago", bn: "নমুনা সতর্কতা • ৫ ঘণ্টা আগে" },
    tone: "gold",
  },
  {
    id: "notif-3",
    title: {
      en: "2 Nearby Farmers Ready for Cluster Pooling",
      bn: "যৌথ পরিবহনের জন্য নিকটবর্তী ২ জন চাষি প্রস্তুত",
    },
    detail: {
      en: "Combined Gazipur lot reaches 1,300 kg toward 1,200 kg retail order.",
      bn: "গাজীপুরের যৌথ লট ১,৩০০ কেজিতে পৌঁছেছে।",
    },
    timeLabel: { en: "Sample Alert • 1d ago", bn: "নমুনা সতর্কতা • ১ দিন আগে" },
    tone: "green",
  },
];

export const INITIAL_CUSTOMER_ORDERS: CustomerPurchaseRequest[] = [
  {
    id: "ord-sample-01",
    listingId: "prod-gazipur-tomato",
    cropTitle: { en: "BARI Hybrid Tomato (Grade A)", bn: "বারি হাইব্রিড টমেটো (গ্রেড এ)" },
    farmerName: { en: "Md. Rafiqul Islam (Sample)", bn: "মোঃ রফিকুল ইসলাম (নমুনা)" },
    quantityKg: 500,
    offeredPricePerKg: 35,
    deliveryLocation: "Sreepur → Dhaka Wholesale Hub",
    status: "pending",
    createdAtLabel: "Sample Request • 15 Dec Window",
  },
  {
    id: "ord-sample-02",
    listingId: "prod-kapasia-brinjal",
    cropTitle: { en: "Glossy Purple Brinjal", bn: "বেগুনি জাতের বেগুন" },
    farmerName: { en: "Amena Khatun (Sample)", bn: "আমেনা খাতুন (নমুনা)" },
    quantityKg: 350,
    offeredPricePerKg: 29,
    deliveryLocation: "Kapasia → Uttara Desk",
    status: "sample_confirmed",
    createdAtLabel: "Sample History • Completed Preview",
  },
];
