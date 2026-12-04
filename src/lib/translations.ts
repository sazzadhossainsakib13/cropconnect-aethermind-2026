import type { BilingualText, Language } from "@/types/demo";

export function tText(item: BilingualText, lang: Language): string {
  return item[lang];
}

export const UI_COPY = {
  brand: {
    name: "CropConnect",
    tagline: {
      en: "Grow Better. Sell Together.",
      bn: "সহজ পরিকল্পনায় ফসল বিক্রি।",
    },
    badge: {
      en: "Farmer Service Portal",
      bn: "কৃষি ও বাজার সেবা",
    },
  },
  nav: {
    home: { en: "Home", bn: "হোম" },
    equipment: { en: "Equipment", bn: "যন্ত্রপাতি" },
    marketplace: { en: "Marketplace", bn: "মার্কেটপ্লেস" },
    farmerDashboard: { en: "Farmer Dashboard", bn: "কৃষক ড্যাশবোর্ড" },
    buyerOffers: { en: "Buyer Offers", bn: "ক্রেতার প্রস্তাব" },
    planMaking: { en: "Plan Making", bn: "ফসল পরিকল্পনা" },
    switchRole: { en: "Switch Account", bn: "অ্যাকাউন্ট বদলান" },
  },
  banners: {
    illustrativeDemo: {
      en: "Sample data — no live AI",
      bn: "নমুনা তথ্য — লাইভ AI নয়",
    },
    demoDisclaimerLong: {
      en: "Prices, offers, and equipment slots shown here are sample data only.",
      bn: "এখানে দেখানো দাম, প্রস্তাব ও যন্ত্রপাতির সময় শুধুমাত্র নমুনা তথ্য।",
    },
  },
  common: {
    back: { en: "Back", bn: "পিছনে" },
    edit: { en: "Edit", bn: "পরিবর্তন করুন" },
    viewDetails: { en: "View Details", bn: "বিস্তারিত দেখুন" },
    selectPlan: { en: "Choose Plan", bn: "প্ল্যান বেছে নিন" },
    selectedPlan: { en: "Chosen (Sample)", bn: "নির্বাচিত (নমুনা)" },
    sendOffer: { en: "Send Offer", bn: "প্রস্তাব পাঠান" },
    offerSentPending: { en: "Offer Sent (Sample)", bn: "প্রস্তাব পাঠানো হয়েছে" },
    requestSlot: { en: "Request Rental", bn: "ভাড়ার অনুরোধ করুন" },
    close: { en: "Close", bn: "বন্ধ করুন" },
  },
  hero: {
    headline: {
      en: "Farming & Selling Harvests, All in One Place",
      bn: "কৃষিকাজ ও ফসল বিক্রি, সব এক জায়গায়",
    },
    supporting: {
      en: "Choose the service you need.",
      bn: "আপনার প্রয়োজনীয় সেবাটি বেছে নিন।",
    },
  },
  farmerDashboard: {
    title: { en: "Farmer Dashboard", bn: "কৃষক ড্যাশবোর্ড" },
    activePlanTitle: { en: "Upcoming Harvest", bn: "আসন্ন ফসল" },
    cropSummary: { en: "My Crop", bn: "আমার ফসল" },
    harvestWindow: { en: "Harvest Time", bn: "ফসল তোলার সময়" },
    pendingOffers: { en: "Pending Offers", bn: "অপেক্ষমাণ প্রস্তাব" },
    equipmentPreview: { en: "Equipment Status", bn: "যন্ত্রপাতির অবস্থা" },
    marketSnapshot: { en: "Sample Local Prices", bn: "নমুনা বাজারদর" },
    createHarvestPlan: { en: "Make Harvest Plan", bn: "ফসল পরিকল্পনা করুন" },
    compareSellingPlans: { en: "Compare Plans", bn: "বিক্রয় তুলনা দেখুন" },
  },
  harvestForm: {
    pageTitle: { en: "Plan Making", bn: "ফসল পরিকল্পনা" },
    selectCrop: { en: "Select Crop", bn: "ফসল বেছে নিন" },
    estimatedQty: { en: "Estimated Quantity (kg)", bn: "আনুমানিক পরিমাণ (কেজি)" },
    cropGrade: { en: "Crop Grade", bn: "ফসলের মান" },
    district: { en: "District", bn: "জেলা" },
    upazila: { en: "Upazila", bn: "উপজেলা" },
    localMarket: { en: "Local Market", bn: "স্থানীয় বাজার" },
    earliestDate: { en: "From Date", bn: "শুরুর তারিখ" },
    latestDate: { en: "To Date", bn: "শেষ তারিখ" },
    equipmentReq: { en: "Equipment Needed (Optional)", bn: "প্রয়োজনীয় যন্ত্রপাতি (ঐচ্ছিক)" },
    compareCta: { en: "See Sample Plan", bn: "নমুনা পরিকল্পনা দেখুন" },
    presetNotice: {
      en: "Fixed illustrative example shown below (Gazipur 500 kg Tomato). Changing fields does not run a live forecast.",
      bn: "নিচে নির্ধারিত উদাহরণ (গাজীপুর ৫০০ কেজি টমেটো) দেখানো হয়েছে। তথ্য বদলালে লাইভ হিসাব হয় না।",
    },
  },
  plansPage: {
    headline: {
      en: "Simple Selling Comparison",
      bn: "সহজ বিক্রয় তুলনা",
    },
    subheadline: {
      en: "Compare take-home cash after harvest and transport expenses.",
      bn: "তোলা ও পরিবহন খরচ বাদ দিয়ে হাতে কত টাকা থাকতে পারে তা দেখুন।",
    },
    grossLabel: { en: "Total Sale", bn: "মোট বিক্রয়" },
    harvestCostLabel: { en: "Harvest Cost", bn: "ফসল তোলার খরচ" },
    transportCostLabel: { en: "Transport Cost", bn: "পরিবহন খরচ" },
    netLabel: { en: "Net Cash in Hand", bn: "হাতে নিট আয়" },
    buyerStateLabel: { en: "Buyer Status", bn: "ক্রেতার অবস্থা" },
    equipmentStateLabel: { en: "Equipment Slot", bn: "যন্ত্রপাতির স্লট" },
    illustrativeDiff: {
      en: "Sample difference: BDT 700 (Plan A vs Plan B)",
      bn: "নমুনা পার্থক্য: ৭০০ টাকা (প্ল্যান এ বনাম বি)",
    },
  },
} as const;
