"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Info, Sprout } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { tText } from "@/lib/translations";
import type { BilingualText, DemoRole } from "@/types/demo";

interface RoleLoginShellProps {
  role: DemoRole;
  targetDashboard: string;
  imageSrc: string;
  imageAlt: BilingualText;
  badgeText: BilingualText;
  welcomeTitle: BilingualText;
  welcomeSubtitle: BilingualText;
  profileName: BilingualText;
  profileOrgOrRole: BilingualText;
  profileLocation: BilingualText;
  profileHighlights: BilingualText[];
  ctaLabel: BilingualText;
}

export function RoleLoginShell({
  role,
  targetDashboard,
  imageSrc,
  imageAlt,
  badgeText,
  welcomeTitle,
  welcomeSubtitle,
  profileName,
  profileOrgOrRole,
  profileLocation,
  profileHighlights,
  ctaLabel,
}: RoleLoginShellProps) {
  const router = useRouter();
  const { language, enterDemoRole } = useDemo();

  const handleEnterDemo = () => {
    enterDemoRole(role);
    router.push(targetDashboard);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-6">
        <Link
          href="/login"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#D7E2D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#173326] transition-colors hover:border-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {language === "bn"
              ? "ভূমিকা নির্বাচনে ফিরে যান"
              : "Back to role selection"}
          </span>
        </Link>
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#D7E2D8] bg-white shadow-sm">
        <div className="grid lg:grid-cols-12">
          {/* Left Visual Column */}
          <div className="relative flex flex-col justify-between bg-[#103B2A] text-white lg:col-span-5">
            <div className="relative">
              <Image
                src={imageSrc}
                alt={tText(imageAlt, language)}
                width={800}
                height={600}
                priority
                className="h-56 w-full object-cover lg:h-72"
              />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-xl bg-[#103B2A]/90 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-xs">
                <Sprout className="h-4 w-4 text-[#65A66F]" aria-hidden="true" />
                <span translate="no">CropConnect</span>
              </div>
            </div>

            <div className="p-6">
              <span className="inline-block rounded-full bg-[#176B3A] px-3 py-1 text-xs font-semibold text-[#D9A441]">
                {tText(badgeText, language)}
              </span>
              <h2 className="mt-3 text-lg font-bold text-white">
                {language === "bn"
                  ? "এই ডেমো ড্যাশবোর্ডে যা থাকছে"
                  : "Inside this role workspace"}
              </h2>
              <ul className="mt-3 space-y-2 text-xs text-[#DCE8DF]">
                {profileHighlights.map((item) => (
                  <li key={item.en} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#65A66F]"
                      aria-hidden="true"
                    />
                    <span>{tText(item, language)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Demo Access Column */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#E7C67A] bg-[#FEF6E6] px-3 py-1.5 text-xs font-semibold text-[#6E4B0A]">
                <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {language === "bn"
                    ? "সিমুলেটেড ডেমো প্রবেশ — প্রকৃত পাসওয়ার্ড বা ওটিপি নেই"
                    : "Simulated Demo Access — No Real Authentication or Passwords"}
                </span>
              </div>

              <h1 className="mt-5 text-2xl font-bold text-[#103B2A] sm:text-3xl">
                {tText(welcomeTitle, language)}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#4A6355]">
                {tText(welcomeSubtitle, language)}
              </p>

              {/* Fictional Identity Preview Card */}
              <div className="mt-6 rounded-2xl border border-[#D7E2D8] bg-[#F7F9F5] p-5">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#176B3A]">
                  {language === "bn"
                    ? "নমুনা ডেমো প্রোফাইল (কাল্পনিক)"
                    : "Fictional Sample Profile Preview"}
                </p>
                <p className="mt-2 text-lg font-bold text-[#103B2A]">
                  {tText(profileName, language)}
                </p>
                <p className="text-sm font-medium text-[#173326]">
                  {tText(profileOrgOrRole, language)}
                </p>
                <p className="mt-1 text-xs text-[#4A6355]">
                  {tText(profileLocation, language)}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-[#E6ECE7] pt-6">
              <button
                type="button"
                onClick={handleEnterDemo}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#176B3A] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#103B2A] focus-ring"
              >
                {tText(ctaLabel, language)}
              </button>
              <p className="text-center text-xs text-[#4A6355]">
                {language === "bn"
                  ? "ডেমো বোতামে ক্লিক করলে শুধুমাত্র ব্রাউজারের অস্থায়ী স্টেট সক্রিয় হবে।"
                  : "Clicking above activates temporary client-side demo state with no backend session."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
