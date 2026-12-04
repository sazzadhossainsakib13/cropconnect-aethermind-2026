"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Home } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function JudgeDemoRedirectPage() {
  const router = useRouter();
  const { language } = useDemo();

  useEffect(() => {
    router.replace("/");
  }, [router]);

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-[#D7E2D8] bg-white p-8 text-center shadow-xs">
      <h1 className="text-lg font-bold text-[#103B2A]">
        {language === "bn" ? "মূল পাতায় নেওয়া হচ্ছে…" : "Redirecting to Home…"}
      </h1>
      <p className="mt-2 text-sm text-[#4A6355]">
        {language === "bn"
          ? "আপনি চাইলে সরাসরি নিচের বাটন দিয়ে হোমে যেতে পারেন।"
          : "Use the link below if you are not redirected automatically."}
      </p>
      <Link
        href="/"
        className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#176B3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103B2A] focus-ring"
      >
        <Home className="h-4 w-4" aria-hidden="true" />
        <span>{language === "bn" ? "হোমে যান" : "Return Home"}</span>
      </Link>
    </div>
  );
}
