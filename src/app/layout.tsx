import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { DemoProvider } from "@/context/DemoContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "CropConnect — AI Harvest-to-Market Coordination Platform",
  description:
    "Plan Smarter. Harvest Together. Sell Better. Interactive harvest-to-market coordination platform for smallholder farmers in Bangladesh.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#176B3A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#F7F9F5] text-[#173326] antialiased">
        <DemoProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </DemoProvider>
      </body>
    </html>
  );
}
