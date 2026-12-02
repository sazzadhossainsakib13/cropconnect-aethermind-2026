"use client";

import { Sparkles } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { UI_COPY, tText } from "@/lib/translations";

interface IllustrativeBannerProps {
  compact?: boolean;
  customNote?: string;
}

export function IllustrativeBanner({
  compact = false,
  customNote,
}: IllustrativeBannerProps) {
  const { language } = useDemo();

  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-xl border border-[#D7E2D8] bg-[#FFFFFF] px-4 py-3 text-sm text-[#173326] shadow-xs"
    >
      <Sparkles
        className="mt-0.5 h-4 w-4 shrink-0 text-[#176B3A]"
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <span className="mr-2 inline-flex items-center rounded-md border border-[#E7C67A] bg-[#FEF6E6] px-2 py-0.5 text-xs font-semibold text-[#6E4B0A]">
          {tText(UI_COPY.banners.illustrativeDemo, language)}
        </span>
        {!compact ? (
          <span className="text-[#4A6355]">
            {customNote ?? tText(UI_COPY.banners.demoDisclaimerLong, language)}
          </span>
        ) : customNote ? (
          <span className="text-[#4A6355]">{customNote}</span>
        ) : null}
      </div>
    </div>
  );
}
