import type { Language } from "@/types/demo";

export function formatBdt(amount: number, lang: Language = "en"): string {
  const formatted = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return lang === "bn" ? `৳${formatted}` : `BDT ${formatted}`;
}

export function formatKg(weightKg: number, lang: Language = "en"): string {
  const formatted = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-US", {
    maximumFractionDigits: 0,
  }).format(weightKg);
  return lang === "bn" ? `${formatted} কেজি` : `${formatted} kg`;
}

export function formatCount(count: number, lang: Language = "en"): string {
  return new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-US", {
    maximumFractionDigits: 0,
  }).format(count);
}

export function formatDisplayDate(isoDate: string, lang: Language = "en"): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}
