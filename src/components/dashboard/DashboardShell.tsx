"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeftRight,
  Info,
  LogOut,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { tText } from "@/lib/translations";
import type { BilingualText, DemoRole } from "@/types/demo";

export interface DashboardNavItem {
  id: string;
  label: BilingualText;
  icon: LucideIcon;
  badge?: string;
}

interface DashboardShellProps {
  role: DemoRole;
  roleTitle: BilingualText;
  userName: BilingualText;
  userSubtitle: BilingualText;
  navItems: DashboardNavItem[];
  activeSection: string;
  onSelectSection: (sectionId: string) => void;
  children: React.ReactNode;
}

export function DashboardShell({
  roleTitle,
  userName,
  userSubtitle,
  navItems,
  activeSection,
  onSelectSection,
  children,
}: DashboardShellProps) {
  const router = useRouter();
  const { language, exitDemo } = useDemo();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSwitchRole = () => {
    exitDemo();
    router.push("/login");
  };

  const handleExitDemo = () => {
    exitDemo();
    router.push("/");
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-5">
        {/* Role & Fictional Identity Card */}
        <div className="rounded-2xl border border-[#9FD0B2] bg-[#E6F4EC] p-4">
          <span className="inline-block rounded-md bg-[#103B2A] px-2 py-0.5 text-[11px] font-bold text-[#D9A441]">
            {tText(roleTitle, language)}
          </span>
          <p className="mt-2 text-sm font-bold text-[#103B2A]">
            {tText(userName, language)}
          </p>
          <p className="mt-0.5 text-xs text-[#173326]">
            {tText(userSubtitle, language)}
          </p>
        </div>

        {/* Simulated Session Notice */}
        <div className="flex items-start gap-2 rounded-xl border border-[#E7C67A] bg-[#FEF6E6] px-3 py-2.5 text-[11px] text-[#6E4B0A]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {language === "bn"
              ? "সিমুলেটেড ডেমো সেশন — প্রকৃত নিরাপত্তা বা ডাটাবেস সংযুক্ত নয়।"
              : "Simulated demo session — client-side preview only."}
          </span>
        </div>

        {/* Role-specific Sidebar Menu */}
        <nav
          aria-label={language === "bn" ? "ড্যাশবোর্ড মেনু" : "Dashboard menu"}
          className="space-y-1"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  setSidebarOpen(false);
                }}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[42px] w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors focus-ring ${
                  active
                    ? "bg-[#176B3A] text-white shadow-xs"
                    : "text-[#173326] hover:bg-[#E6F4EC] hover:text-[#103B2A]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{tText(item.label, language)}</span>
                </span>
                {item.badge ? (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#EEF6EF] text-[#176B3A]"
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Role Controls: Switch Role & Exit Demo */}
      <div className="space-y-2 border-t border-[#D7E2D8] pt-4">
        <button
          type="button"
          onClick={handleSwitchRole}
          className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-[#176B3A] bg-white px-3 py-2 text-xs font-semibold text-[#176B3A] transition-colors hover:bg-[#E6F4EC] focus-ring"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{language === "bn" ? "ভূমিকা পরিবর্তন" : "Switch Role"}</span>
        </button>

        <button
          type="button"
          onClick={handleExitDemo}
          className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-3 py-2 text-xs font-semibold text-[#4A6355] transition-colors hover:bg-[#EEF2EE] hover:text-[#103B2A] focus-ring"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{language === "bn" ? "ডেমো থেকে বের হন" : "Exit Demo"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-full bg-[#F7F9F5]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Mobile Sidebar Toggle Bar */}
        <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-[#D7E2D8] bg-white px-4 py-3 lg:hidden">
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-[#176B3A]">
              {tText(roleTitle, language)}
            </p>
            <p className="truncate text-sm font-bold text-[#103B2A]">
              {tText(userName, language)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-expanded={sidebarOpen}
            aria-label={sidebarOpen ? "Close dashboard menu" : "Open dashboard menu"}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D7E2D8] bg-[#F7F9F5] px-3 py-2 text-xs font-semibold text-[#173326] focus-ring"
          >
            {sidebarOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{language === "bn" ? "মেনু" : "Menu"}</span>
          </button>
        </div>

        {sidebarOpen ? (
          <div className="mb-6 rounded-2xl border border-[#D7E2D8] bg-white p-4 shadow-sm lg:hidden">
            {sidebarContent}
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden rounded-2xl border border-[#D7E2D8] bg-white p-5 shadow-xs lg:sticky lg:top-24 lg:col-span-3 lg:block">
            {sidebarContent}
          </aside>

          {/* Main Dashboard Content */}
          <div className="min-w-0 lg:col-span-9">{children}</div>
        </div>
      </div>
    </div>
  );
}
