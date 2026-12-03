"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Globe, LogIn, Menu, Play, Sprout, X } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { UI_COPY, tText } from "@/lib/translations";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { language, toggleLanguage, setGuidedModeActive, setGuidedStep } =
    useDemo();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const navItems = [
    { href: "/", label: UI_COPY.nav.home },
    { href: "/demo/ai-intelligence", label: UI_COPY.nav.aiIntelligence },
    { href: "/demo/harvest", label: UI_COPY.nav.harvestPlanner },
    { href: "/marketplace", label: UI_COPY.nav.marketplace },
    { href: "/demo/equipment", label: UI_COPY.nav.equipment },
    { href: "/demo/farmer", label: UI_COPY.nav.demo },
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleStartJudgeDemo = () => {
    setOpenForPath(null);
    setGuidedModeActive(true);
    setGuidedStep(1);
    router.push("/demo/judge");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D7E2D8] bg-[#F7F9F5]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#103B2A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {language === "bn" ? "মূল বিষয়ে যান" : "Skip to main content"}
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 pr-2 focus-ring"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#176B3A] text-white shadow-xs">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span translate="no" className="text-base font-bold text-[#103B2A]">
              CropConnect
            </span>
            <span className="hidden text-[11px] font-medium text-[#4A6355] sm:block">
              {tText(UI_COPY.brand.badge, language)}
            </span>
          </span>
        </Link>

        <nav
          aria-label={language === "bn" ? "প্রধান নেভিগেশন" : "Primary navigation"}
          className="hidden items-center gap-0.5 xl:flex"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-medium transition-colors focus-ring ${
                  isActive
                    ? "bg-[#E6F4EC] font-semibold text-[#103B2A]"
                    : "text-[#173326] hover:bg-[#EBF2EC] hover:text-[#176B3A]"
                }`}
              >
                {tText(item.label, language)}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-pressed={language === "bn"}
            aria-label={
              language === "bn"
                ? "Switch language to English"
                : "ভাষা বাংলায় পরিবর্তন করুন"
            }
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D7E2D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#173326] transition-colors hover:border-[#176B3A] hover:bg-[#EEF6EF] focus-ring"
          >
            <Globe className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
            <span>{language === "en" ? "বাংলা" : "English"}</span>
          </button>

          <Link
            href="/login"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-lg border border-[#176B3A] bg-white px-3.5 py-2 text-xs font-semibold text-[#176B3A] transition-colors hover:bg-[#E6F4EC] focus-ring sm:inline-flex"
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{tText(UI_COPY.nav.login, language)}</span>
          </Link>

          <button
            type="button"
            onClick={handleStartJudgeDemo}
            className="hidden min-h-[40px] items-center gap-1.5 rounded-lg bg-[#176B3A] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#103B2A] focus-ring md:inline-flex"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>{tText(UI_COPY.nav.startGuidedDemo, language)}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#D7E2D8] bg-white text-[#173326] hover:bg-[#EEF6EF] focus-ring xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#D7E2D8] bg-white px-4 py-4 xl:hidden"
        >
          <nav
            aria-label={language === "bn" ? "মোবাইল নেভিগেশন" : "Mobile navigation"}
            className="grid gap-1 sm:grid-cols-2"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium focus-ring ${
                    isActive
                      ? "bg-[#E6F4EC] font-semibold text-[#103B2A]"
                      : "text-[#173326] hover:bg-[#F7F9F5]"
                  }`}
                >
                  {tText(item.label, language)}
                </Link>
              );
            })}
            <Link
              href="/login"
              className="flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#176B3A] hover:bg-[#E6F4EC] focus-ring"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>{tText(UI_COPY.nav.login, language)}</span>
              <ArrowRight className="h-3.5 w-3.5 ml-auto" aria-hidden="true" />
            </Link>
          </nav>
          <button
            type="button"
            onClick={handleStartJudgeDemo}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#176B3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103B2A] focus-ring"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>{tText(UI_COPY.nav.startGuidedDemo, language)}</span>
          </button>
        </div>
      ) : null}
    </header>
  );
}
