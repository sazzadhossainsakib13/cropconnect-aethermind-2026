"use client";

import { RoleLoginShell } from "@/components/auth/RoleLoginShell";
import { SAMPLE_FARMER } from "@/data/demo-farmers";

export default function FarmerLoginPage() {
  return (
    <RoleLoginShell
      role="farmer"
      targetDashboard="/dashboard/farmer"
      imageSrc="/images/hero-tomato-harvest.jpg"
      imageAlt={{
        en: "Gazipur tomato harvest packed in woven bamboo baskets",
        bn: "গাজীপুরে বাঁশের ঝুড়িতে টমেটো সংগ্রহ",
      }}
      badgeText={{
        en: "Farmer Portal • Simulated Demo",
        bn: "কৃষক পোর্টাল • সিমুলেটেড ডেমো",
      }}
      welcomeTitle={{
        en: "Welcome back to your Farm Workspace",
        bn: "আপনার কৃষক ওয়ার্কস্পেসে স্বাগতম",
      }}
      welcomeSubtitle={{
        en: "Enter the simulated Gazipur farmer workspace to plan harvests, inspect AI FairPrice net returns, list produce, and book equipment.",
        bn: "ফসল তোলার পরিকল্পনা, এআই ন্যায্যমূল্য তুলনা, ফসল তালিকা ও যন্ত্রপাতি বুকিং দেখতে নমুনা কৃষক ড্যাশবোর্ডে প্রবেশ করুন।",
      }}
      profileName={SAMPLE_FARMER.name}
      profileOrgOrRole={SAMPLE_FARMER.roleLabel}
      profileLocation={{
        en: `${SAMPLE_FARMER.upazila.en}, ${SAMPLE_FARMER.district.en} • ${SAMPLE_FARMER.localMarket.en}`,
        bn: `${SAMPLE_FARMER.upazila.bn}, ${SAMPLE_FARMER.district.bn} • ${SAMPLE_FARMER.localMarket.bn}`,
      }}
      profileHighlights={[
        {
          en: "My Farm & 4-step Harvest Planner across 64 Bangladesh districts",
          bn: "আমার খামার ও ৬৪ জেলা ভিত্তিক ৪ ধাপের ফসল পরিকল্পনা",
        },
        {
          en: "AI Harvest Intelligence & FairPrice Net Return comparison",
          bn: "এআই হারভেস্ট ইন্টেলিজেন্স ও ন্যায্যমূল্য নিট আয় তুলনা",
        },
        {
          en: "Produce Listing, Buyer Offers & Equipment Booking preview",
          bn: "ফসল তালিকা, ক্রেতার প্রস্তাব ও যন্ত্রপাতি বুকিং প্রিভিউ",
        },
      ]}
      ctaLabel={{
        en: "Enter Farmer Demo",
        bn: "কৃষক ডেমোতে প্রবেশ করুন",
      }}
    />
  );
}
