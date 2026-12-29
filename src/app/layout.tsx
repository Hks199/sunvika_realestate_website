import type { Metadata, Viewport } from "next";
import { Manrope, Montserrat } from "next/font/google";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { MobileActions } from "@/components/MobileActions";
import { site } from "@/lib/site";
import "./globals.css";

// Montserrat echoes the geometric letterforms of the Sunvika wordmark
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} | ${site.tagline}`,
    template: `%s | ${site.fullName}`,
  },
  description: site.description,
  keywords: [
    "builders in Raipur",
    "real estate Raipur",
    "flats in Raipur",
    "villas",
    "construction company",
    "commercial property",
  ],
  openGraph: {
    title: site.fullName,
    description: site.description,
    images: ["/brand/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#01017C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${manrope.variable} antialiased`}
      // Delays hero entrance animations until the preloader lifts (see IntroClock)
      style={{ "--intro": "2s" } as React.CSSProperties}
    >
      <body className="flex min-h-screen flex-col pb-20 md:pb-0">
        <Preloader />
        <ScrollProgress />
        <Suspense>
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileActions />
      </body>
    </html>
  );
}
