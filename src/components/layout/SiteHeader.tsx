"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Globe, Menu, Sprout, UserCircle, X } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { UI_COPY, tText } from "@/lib/translations";

export function SiteHeader() {
  const pathname = usePathname();
  const { language, toggleLanguage } = useDemo();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const navItems = [
    { href: "/", label: UI_COPY.nav.home },
    { href: "/demo/equipment", label: UI_COPY.nav.equipment },
    { href: "/marketplace", label: UI_COPY.nav.marketplace },
    { href: "/dashboard/farmer", label: UI_COPY.nav.farmerDashboard },
    { href: "/demo/buyer", label: UI_COPY.nav.buyerOffers },
    { href: "/demo/harvest", label: UI_COPY.nav.planMaking },
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D7E2D8] bg-[#F7F9F5]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#103B2A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {language === "bn" ? "মূল বিষয়ে যান" : "Skip to main content"}
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-lg py-1 pr-1 focus-ring"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#176B3A] text-white shadow-xs sm:h-9 sm:w-9">
            <Sprout className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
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
          aria-label={language === "bn" ? "প্রধান মেনু" : "Primary navigation"}
          className="hidden items-center gap-0.5 lg:flex"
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

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-pressed={language === "bn"}
            aria-label={
              language === "bn"
                ? "Switch language to English"
                : "ভাষা বাংলায় পরিবর্তন করুন"
            }
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D7E2D8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#173326] transition-colors hover:border-[#176B3A] hover:bg-[#EEF6EF] focus-ring sm:px-3"
          >
            <Globe className="h-3.5 w-3.5 text-[#176B3A]" aria-hidden="true" />
            <span>{language === "bn" ? "English" : "বাংলা"}</span>
          </button>

          <Link
            href="/login"
            title={tText(UI_COPY.nav.switchRole, language)}
            aria-label={tText(UI_COPY.nav.switchRole, language)}
            className="hidden min-h-[38px] items-center gap-1 rounded-lg border border-transparent px-2 py-1.5 text-xs font-medium text-[#4A6355] transition-colors hover:border-[#D7E2D8] hover:bg-white hover:text-[#103B2A] focus-ring sm:inline-flex"
          >
            <UserCircle className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
            <span className="hidden sm:inline">
              {language === "bn" ? "অ্যাকাউন্ট" : "Account"}
            </span>
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen
                ? language === "bn"
                  ? "মেনু বন্ধ করুন"
                  : "Close navigation menu"
                : language === "bn"
                  ? "মেনু খুলুন"
                  : "Open navigation menu"
            }
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#D7E2D8] bg-white text-[#173326] hover:bg-[#EEF6EF] focus-ring lg:hidden"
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
          className="border-t border-[#D7E2D8] bg-white px-4 py-3 lg:hidden"
        >
          <nav
            aria-label={language === "bn" ? "মোবাইল মেনু" : "Mobile navigation"}
            className="grid grid-cols-1 gap-1 min-[380px]:grid-cols-2"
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
                  onClick={() => setOpenForPath(null)}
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
          </nav>

          <div className="mt-2.5 flex items-center justify-between border-t border-[#E6ECE7] pt-2.5">
            <Link
              href="/login"
              onClick={() => setOpenForPath(null)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-[#4A6355] hover:text-[#103B2A] focus-ring"
            >
              <UserCircle className="h-4 w-4 text-[#176B3A]" aria-hidden="true" />
              <span>{tText(UI_COPY.nav.switchRole, language)}</span>
            </Link>

            <button
              type="button"
              onClick={() => setOpenForPath(null)}
              className="min-h-[36px] rounded-lg border border-[#D7E2D8] px-3 py-1 text-xs font-medium text-[#173326] focus-ring"
            >
              {tText(UI_COPY.common.close, language)}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
