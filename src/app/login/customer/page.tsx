"use client";

import { RoleLoginShell } from "@/components/auth/RoleLoginShell";
import { SAMPLE_CUSTOMER } from "@/data/demo-roles";

export default function CustomerLoginPage() {
  return (
    <RoleLoginShell
      role="customer"
      targetDashboard="/dashboard/customer"
      imageSrc="/images/equipment-transport.jpg"
      imageAlt={{
        en: "Farm pickup loaded with crates of ripe tomatoes for wholesale buyers",
        bn: "পাইকারি ক্রেতার জন্য টমেটোর ক্রেট বোঝাই পিকআপ",
      }}
      badgeText={{
        en: "Marketplace Customer Portal • Simulated Demo",
        bn: "ক্রেতা / কাস্টমার পোর্টাল • সিমুলেটেড ডেমো",
      }}
      welcomeTitle={{
        en: "Welcome to the Agricultural Buyer Workspace",
        bn: "কৃষি মার্কেটপ্লেস ক্রেতা ওয়ার্কস্পেসে স্বাগতম",
      }}
      welcomeSubtitle={{
        en: "Enter the simulated buyer dashboard to browse produce across Bangladesh districts, save lots, and send demo purchase offers.",
        bn: "বাংলাদেশের বিভিন্ন জেলার ফসল খুঁজতে, পছন্দ সংরক্ষণ করতে এবং নমুনা ক্রয় প্রস্তাব পাঠাতে প্রবেশ করুন।",
      }}
      profileName={SAMPLE_CUSTOMER.name}
      profileOrgOrRole={SAMPLE_CUSTOMER.organization}
      profileLocation={SAMPLE_CUSTOMER.location}
      profileHighlights={[
        {
          en: "Browse Agricultural Marketplace with crop & 64-district filters",
          bn: "ফসলের ধরন ও ৬৪ জেলা ফিল্টারসহ মার্কেটপ্লেস ব্রাউজিং",
        },
        {
          en: "Save Products, inspect Seller Previews & Submit Buyer Offer Demo",
          bn: "পণ্য সংরক্ষণ, বিক্রেতার তথ্য ও নমুনা প্রস্তাব পাঠানো",
        },
        {
          en: "Purchase Request & Simulated Order History tracking",
          bn: "ক্রয় অনুরোধ ও নমুনা অর্ডার ইতিহাস পর্যবেক্ষণ",
        },
      ]}
      ctaLabel={{
        en: "Enter Customer Demo",
        bn: "কাস্টমার ডেমোতে প্রবেশ করুন",
      }}
    />
  );
}
