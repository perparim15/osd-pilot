import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import FocusMode from "@/components/focus/FocusMode";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "OSD Pilot — ÖSD B1 Mission Control",
  description:
    "Zen-Industrial PWA for German ÖSD B1 Exam Preparation. Master Lesen, Hören, Schreiben, Sprechen with precision.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "OSD Pilot",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="dark">
      <body className={`${jetbrainsMono.variable} antialiased bg-osd-bg text-osd-text`}>
        {/* Focus Mode Overlay */}
        <FocusMode />

        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <div className="lg:ml-56 min-h-screen pb-16 lg:pb-0">
          <Header />
          <main className="px-4 sm:px-6 py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
