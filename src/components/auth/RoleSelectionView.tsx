"use client";

import Link from "next/link";
import {
  ArrowRight,
  Info,
  ShoppingBag,
  Sprout,
  Tractor,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { tText } from "@/lib/translations";

export function RoleSelectionView() {
  const { language } = useDemo();

  const roles = [
    {
      id: "farmer",
      href: "/login/farmer",
      icon: Sprout,
      title: {
        en: "I'm a Farmer",
        bn: "আমি একজন কৃষক",
      },
      description: {
        en: "Plan harvests, explore market opportunities and find equipment.",
        bn: "ফসল তোলার পরিকল্পনা করুন, বাজারের সুযোগ দেখুন এবং যন্ত্রপাতি খুঁজুন।",
      },
      sampleIdentity: {
        en: "Sample: Md. Rafiqul Islam (Gazipur)",
        bn: "নমুনা: মোঃ রফিকুল ইসলাম (গাজীপুর)",
      },
    },
    {
      id: "equipment_owner",
      href: "/login/equipment-owner",
      icon: Tractor,
      title: {
        en: "I Own Farm Equipment",
        bn: "আমার কৃষি যন্ত্রপাতি আছে",
      },
      description: {
        en: "List agricultural machinery and manage rental requests.",
        bn: "কৃষি যন্ত্রপাতি তালিকাভুক্ত করুন এবং ভাড়ার অনুরোধ পরিচালনা করুন।",
      },
      sampleIdentity: {
        en: "Sample: Md. Kamrul Hasan (Sreepur)",
        bn: "নমুনা: মোঃ কামরুল হাসান (শ্রীপুর)",
      },
    },
    {
      id: "customer",
      href: "/login/customer",
      icon: ShoppingBag,
      title: {
        en: "I'm a Marketplace Customer",
        bn: "আমি একজন মার্কেটপ্লেস ক্রেতা",
      },
      description: {
        en: "Discover farm produce and connect with sellers.",
        bn: "সরাসরি খামারের ফসল খুঁজুন এবং বিক্রেতাদের সাথে যুক্ত হোন।",
      },
      sampleIdentity: {
        en: "Sample: Arifur Rahman (Dhaka Fresh Hub)",
        bn: "নমুনা: আরিফুর রহমান (ঢাকা ফ্রেশ হাব)",
      },
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E7C67A] bg-[#FEF6E6] px-3.5 py-1 text-xs font-semibold text-[#6E4B0A]">
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {language === "bn"
              ? "সিমুলেটেড ডেমো প্রবেশ — কোনো পাসওয়ার্ড বা ওটিপি প্রয়োজন নেই"
              : "Simulated Demo Access — No Password, OTP, or Real Authentication"}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#103B2A] sm:text-4xl">
          {language === "bn"
            ? "ক্রপকানেক্টে আপনার ভূমিকা নির্বাচন করুন"
            : "Choose how you want to explore CropConnect"}
        </h1>
        <p className="mt-3 text-base text-[#4A6355]">
          {language === "bn"
            ? "প্রতিটি ডেমো লগইন আপনার জন্য আলাদা ড্যাশবোর্ড ও সমন্বিত অভিজ্ঞতা খুলে দেবে।"
            : "Select one of the three primary CropConnect portals to enter a role-tailored interactive workspace using simulated sample data."}
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {roles.map((role) => {
          const Icon = role.icon;
          return (
            <Link
              key={role.id}
              href={role.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#D7E2D8] bg-white p-6 shadow-xs transition-colors hover:border-[#176B3A] hover:bg-[#FAFDF9] focus-ring"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4EC] text-[#176B3A] transition-colors group-hover:bg-[#176B3A] group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <h2 className="mt-5 text-xl font-bold text-[#103B2A]">
                  {tText(role.title, language)}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#4A6355]">
                  {tText(role.description, language)}
                </p>

                <p className="mt-4 inline-block rounded-lg border border-[#E6ECE7] bg-[#F7F9F5] px-2.5 py-1 text-xs font-medium text-[#173326]">
                  {tText(role.sampleIdentity, language)}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E6ECE7] pt-4 text-sm font-semibold text-[#176B3A]">
                <span>{language === "bn" ? "এগিয়ে যান" : "Continue"}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>

      <p className="mt-8 text-center text-xs text-[#4A6355]">
        {language === "bn"
          ? "বিঃদ্রঃ এটি শুধুমাত্র ক্লায়েন্ট-সাইড ডেমো প্রিভিউ — এখানে কোনো প্রকৃত অ্যাকাউন্ট নিরাপত্তা বা সার্ভার সেশন নেই।"
          : "Frontend preview only — client-side role switching is for demonstration convenience and does not represent secure authentication."}
      </p>
    </div>
  );
}
