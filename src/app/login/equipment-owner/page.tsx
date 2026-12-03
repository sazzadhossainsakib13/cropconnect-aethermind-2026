"use client";

import { RoleLoginShell } from "@/components/auth/RoleLoginShell";
import { SAMPLE_EQUIPMENT_OWNER } from "@/data/demo-roles";

export default function EquipmentOwnerLoginPage() {
  return (
    <RoleLoginShell
      role="equipment_owner"
      targetDashboard="/dashboard/equipment-owner"
      imageSrc="/images/equipment-tractor.jpg"
      imageAlt={{
        en: "Compact agricultural tractor along a sunlit Bangladesh field",
        bn: "সবুজ কৃষি জমির পাশে রাখা ট্রাক্টর",
      }}
      badgeText={{
        en: "Equipment Owner Portal • Simulated Demo",
        bn: "যন্ত্রপাতি মালিক পোর্টাল • সিমুলেটেড ডেমো",
      }}
      welcomeTitle={{
        en: "Welcome to Equipment & Transport Management",
        bn: "যন্ত্রপাতি ও পরিবহন ব্যবস্থাপনায় স্বাগতম",
      }}
      welcomeSubtitle={{
        en: "Enter the simulated equipment provider dashboard to manage machinery listings, calendar slots, rental requests, and hypothetical earnings.",
        bn: "আপনার যন্ত্রপাতি, প্রাপ্যতার ক্যালেন্ডার, ভাড়ার অনুরোধ ও আনুমানিক আয় দেখতে নমুনা ড্যাশবোর্ডে প্রবেশ করুন।",
      }}
      profileName={SAMPLE_EQUIPMENT_OWNER.name}
      profileOrgOrRole={SAMPLE_EQUIPMENT_OWNER.businessName}
      profileLocation={SAMPLE_EQUIPMENT_OWNER.location}
      profileHighlights={[
        {
          en: "My Equipment fleet, Add Equipment form & Edit Listing preview",
          bn: "আমার যন্ত্রপাতি, নতুন যন্ত্রপাতি যোগ ও সম্পাদনা প্রিভিউ",
        },
        {
          en: "Interactive Availability Calendar & Rental Booking Requests",
          bn: "সময়সূচি ক্যালেন্ডার ও ভাড়ার অনুরোধ অনুমোদন/বাতিল",
        },
        {
          en: "Rental History & Hypothetical Earnings Overview",
          bn: "ভাড়ার ইতিহাস ও আনুমানিক আয়ের চিত্র",
        },
      ]}
      ctaLabel={{
        en: "Enter Equipment Owner Demo",
        bn: "যন্ত্রপাতি মালিক ডেমোতে প্রবেশ করুন",
      }}
    />
  );
}
