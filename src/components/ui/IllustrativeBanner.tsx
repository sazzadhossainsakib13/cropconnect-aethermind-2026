"use client";

import { Info } from "lucide-react";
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
      className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-lg border border-[#E7C67A] bg-[#FEF6E6] px-3 py-1.5 text-xs text-[#6E4B0A]"
    >
      <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="font-semibold">
        {tText(UI_COPY.banners.illustrativeDemo, language)}
      </span>
      {!compact && customNote ? (
        <span className="text-[#6E4B0A]/90">— {customNote}</span>
      ) : null}
    </div>
  );
}
