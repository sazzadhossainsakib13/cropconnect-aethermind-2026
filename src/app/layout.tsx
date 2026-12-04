import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { DemoProvider } from "@/context/DemoContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "CropConnect — কৃষিকাজ ও ফসল বিক্রি",
  description:
    "বাংলাদেশের কৃষকদের জন্য ফসল তোলা, বাজার, ক্রেতার প্রস্তাব ও কৃষি যন্ত্রপাতি সেবা।",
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
    <html lang="bn">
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
