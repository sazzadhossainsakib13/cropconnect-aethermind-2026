import type { BilingualText, Language } from "@/types/demo";

export function tText(item: BilingualText, lang: Language): string {
  return item[lang];
}

export const UI_COPY = {
  brand: {
    name: "CropConnect",
    tagline: {
      en: "Plan Smarter. Harvest Together. Sell Better.",
      bn: "সঠিক পরিকল্পনায় ফসল তুলুন। একসাথে বিক্রি করুন। বেশি আয় করুন।",
    },
    badge: {
      en: "Harvest-to-Market Platform",
      bn: "ফসল-থেকে-বাজার সমন্বয় প্ল্যাটফর্ম",
    },
  },
  nav: {
    home: { en: "Home", bn: "হোম" },
    aiIntelligence: { en: "AI Intelligence", bn: "এআই ইন্টেলিজেন্স" },
    harvestPlanner: { en: "Harvest Planner", bn: "ফসল পরিকল্পনা" },
    marketplace: { en: "Marketplace", bn: "মার্কেটপ্লেস" },
    equipment: { en: "Equipment", bn: "যন্ত্রপাতি" },
    cooperative: { en: "Cooperative", bn: "সমবায়" },
    impact: { en: "Impact", bn: "প্রভাব ও মডেল" },
    howItWorks: { en: "How It Works", bn: "কীভাবে কাজ করে" },
    demo: { en: "Farmer Demo", bn: "কৃষক ডেমো" },
    startGuidedDemo: { en: "Guided Demo", bn: "গাইডেড ডেমো" },
    simulatedPrototype: { en: "Interactive Preview", bn: "ইন্টারঅ্যাক্টিভ প্রিভিউ" },
  },
  banners: {
    illustrativeDemo: {
      en: "AI Feature Preview — Simulated Data, No Live AI",
      bn: "এআই ফিচার প্রিভিউ — সিমুলেটেড তথ্য, লাইভ এআই নয়",
    },
    demoDisclaimerLong: {
      en: "All AI explanations, prices, buyer offers, group supply previews, and equipment slots shown here are simulated demonstration data. No live AI model, backend, or real transactions are active.",
      bn: "এখানে দেখানো এআই ব্যাখ্যা, দাম, ক্রেতার প্রস্তাব, যৌথ সরবরাহ এবং যন্ত্রপাতির স্লট শুধুমাত্র প্রদর্শনের জন্য সিমুলেটেড তথ্য। কোনো লাইভ এআই বা ব্যাকএন্ড সক্রিয় নয়।",
    },
  },
  common: {
    back: { en: "Back", bn: "পিছনে" },
    next: { en: "Next Step", bn: "পরবর্তী ধাপ" },
    edit: { en: "Edit Details", bn: "তথ্য পরিবর্তন করুন" },
    resetDemo: { en: "Reset Demo", bn: "ডেমো রিসেট করুন" },
    viewDetails: { en: "View Details", bn: "বিস্তারিত দেখুন" },
    selectPlan: { en: "Select Plan", bn: "প্ল্যান নির্বাচন করুন" },
    selectedPlan: { en: "Selected (Demo State)", bn: "নির্বাচিত (ডেমো)" },
    sendOffer: { en: "Send Offer", bn: "প্রস্তাব পাঠান" },
    offerSentPending: { en: "Pending Confirmation (Demo)", bn: "অনুমোদনের অপেক্ষায় (ডেমো)" },
    requestSlot: { en: "Request Sample Slot", bn: "নমুনা স্লট অনুরোধ করুন" },
    close: { en: "Close", bn: "বন্ধ করুন" },
  },
  hero: {
    headline: {
      en: "Your Harvest Deserves a Smarter Decision.",
      bn: "আপনার ফসলের জন্য প্রয়োজন আরও বুদ্ধিদীপ্ত বাজার সিদ্ধান্ত।",
    },
    supporting: {
      en: "Plan your harvest, compare buyer opportunities, coordinate farm equipment and understand potential net returns — all in one connected farming experience.",
      bn: "ফসল তোলার পরিকল্পনা, ক্রেতার সুযোগ তুলনা, কৃষি যন্ত্রপাতি সমন্বয় এবং সম্ভাব্য নিট আয়—সবকিছু একত্রে একটি সমন্বিত কৃষি অভিজ্ঞতায়।",
    },
    primaryCta: {
      en: "Explore AI Harvest Preview",
      bn: "এআই হারভেস্ট প্রিভিউ দেখুন",
    },
    secondaryCta: {
      en: "Watch the Guided Demo",
      bn: "গাইডেড ডেমো দেখুন",
    },
  },
  aiCenter: {
    title: {
      en: "CropConnect AI Intelligence",
      bn: "ক্রপকানেক্ট এআই ইন্টেলিজেন্স",
    },
    subtitle: {
      en: "Discover how connected agricultural data could support better harvest-to-market decisions.",
      bn: "সমন্বিত কৃষি তথ্য কীভাবে ফসল তোলা থেকে বাজার পর্যন্ত আরও ভালো সিদ্ধান্তে সাহায্য করতে পারে তা দেখুন।",
    },
  },
  farmerDashboard: {
    title: { en: "Farmer Workspace", bn: "কৃষক ওয়ার্কস্পেস" },
    activePlanTitle: { en: "Active Sample Harvest Plan", bn: "সক্রিয় নমুনা ফসল পরিকল্পনা" },
    cropSummary: { en: "Crop & Quantity", bn: "ফসল ও পরিমাণ" },
    harvestWindow: { en: "Estimated Harvest Window", bn: "সম্ভাব্য ফসল তোলার সময়সীমা" },
    pendingOffers: { en: "Pending Sample Buyer Offers", bn: "অপেক্ষমাণ নমুনা ক্রেতা প্রস্তাব" },
    equipmentPreview: { en: "Equipment Availability Preview", bn: "যন্ত্রপাতির প্রাপ্যতা" },
    marketSnapshot: { en: "Simulated Market-Price Snapshot", bn: "সিমুলেটেড বাজারদর চিত্র" },
    createHarvestPlan: { en: "Create Harvest Plan", bn: "ফসল পরিকল্পনা তৈরি করুন" },
    compareSellingPlans: { en: "Compare Selling Plans", bn: "বিক্রয় পরিকল্পনা তুলনা করুন" },
  },
  harvestForm: {
    pageTitle: { en: "Harvest Planner", bn: "ফসল তোলার পরিকল্পনা" },
    step1: { en: "Crop Information", bn: "১. ফসলের তথ্য" },
    step2: { en: "Bangladesh Location", bn: "২. বাংলাদেশের অবস্থান" },
    step3: { en: "Harvest Window", bn: "৩. ফসল তোলার সময়সীমা" },
    step4: { en: "Preview", bn: "৪. পূর্বরূপ" },
    selectCrop: { en: "Select Crop", bn: "ফসল নির্বাচন করুন" },
    estimatedQty: { en: "Estimated Quantity (kg)", bn: "আনুমানিক পরিমাণ (কেজি)" },
    cropGrade: { en: "Crop Quality / Grade", bn: "ফসলের মান / গ্রেড" },
    district: { en: "District", bn: "জেলা" },
    upazila: { en: "Upazila", bn: "উপজেলা" },
    localMarket: { en: "Sample Local Market", bn: "নমুনা স্থানীয় বাজার" },
    earliestDate: { en: "Earliest Preferred Date", bn: "শুরুর সম্ভাব্য তারিখ" },
    latestDate: { en: "Latest Preferred Date", bn: "শেষ সম্ভাব্য তারিখ" },
    equipmentReq: { en: "Equipment Requirement", bn: "যন্ত্রপাতির প্রয়োজন" },
    compareCta: { en: "Compare Sample Plans", bn: "নমুনা প্ল্যান তুলনা করুন" },
    presetNotice: {
      en: "Inputs differ from the fixed Gazipur 500 kg Tomato case. This preview uses illustrative preset scenarios rather than live AI calculation.",
      bn: "আপনার তথ্য গাজীপুরের ৫০০ কেজি টমেটোর নির্ধারিত নমুনা থেকে আলাদা। এই প্রিভিউতে লাইভ এআই গণনার বদলে পূর্বনির্ধারিত নমুনা দেখানো হচ্ছে।",
    },
  },
  plansPage: {
    headline: {
      en: "One Harvest. Multiple Possibilities. Better-Informed Decisions.",
      bn: "একটি ফসল। একাধিক সম্ভাবনা। আরও সচেতন সিদ্ধান্ত।",
    },
    subheadline: {
      en: "Compare estimated net return after harvest and transport expenses — alongside buyer and equipment confirmation certainty.",
      bn: "ফসল তোলা ও পরিবহন খরচ বাদ দিয়ে আনুমানিক নিট আয় এবং ক্রেতা ও যন্ত্রপাতির নিশ্চয়তা একসাথে তুলনা করুন।",
    },
    grossLabel: { en: "Estimated Gross Sale", bn: "আনুমানিক মোট বিক্রয়" },
    harvestCostLabel: { en: "Known Harvest Cost", bn: "ফসল তোলার খরচ" },
    transportCostLabel: { en: "Known Transport Cost", bn: "পরিবহন খরচ" },
    netLabel: { en: "Estimated Farmer Net", bn: "কৃষকের আনুমানিক নিট আয়" },
    buyerStateLabel: { en: "Buyer Confirmation", bn: "ক্রেতার সম্মতি" },
    equipmentStateLabel: { en: "Equipment Slot", bn: "যন্ত্রপাতির স্লট" },
    illustrativeDiff: {
      en: "Illustrative difference: BDT 700 (Plan A vs Plan B)",
      bn: "নমুনা পার্থক্য: ৭০০ টাকা (প্ল্যান এ বনাম প্ল্যান বি)",
    },
  },
} as const;
