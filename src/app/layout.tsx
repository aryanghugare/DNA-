import type { Metadata, Viewport } from "next";
import { Italiana, Source_Sans_3 } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// Elegant thin serif for headings + friendly sans for reading (feel inspired by SurgeonTNC).
const italiana = Italiana({ variable: "--font-italiana", subsets: ["latin"], weight: "400" });
const sourceSans = Source_Sans_3({ variable: "--font-source-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.longName} | Online Homoeopathic Consultation`, template: `%s | ${site.longName}` },
  description: site.description,
  openGraph: { title: site.longName, description: site.tagline, siteName: site.longName, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#c75a34" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${italiana.variable} ${sourceSans.variable}`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
