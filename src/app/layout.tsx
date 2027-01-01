import type { Metadata, Viewport } from "next";
import { Manrope, Montserrat } from "next/font/google";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { BrochureButton } from "@/components/BrochureButton";
import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { MobileActions } from "@/components/MobileActions";
import { SiteProvider } from "@/components/SiteProvider";
import { getProjects, getSite } from "@/lib/data";
import { site as builtInSite } from "@/lib/site";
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

/** Title, description and sharing image come from "Google & sharing" in the admin panel. */
export async function generateMetadata(): Promise<Metadata> {
  const { site, seo } = await getSite();
  const description = seo.description || site.description;
  return {
    metadataBase: new URL(builtInSite.url),
    title: {
      default: seo.title || `${site.fullName} | ${site.tagline}`,
      template: `%s | ${site.fullName}`,
    },
    description,
    keywords: seo.keywords.length
      ? seo.keywords
      : ["builders in Raipur", "real estate Raipur", "flats in Raipur", "villas", "construction company", "commercial property"],
    openGraph: {
      title: site.fullName,
      description,
      images: [seo.ogImage || "/brand/logo.png"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#01017C",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [{ site }, projects] = await Promise.all([getSite(), getProjects()]);
  const projectOptions = projects.map((p) => ({ slug: p.slug, name: p.name, configuration: p.configuration }));
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${manrope.variable} antialiased`}
      // Delays hero entrance animations until the preloader lifts (see IntroClock)
      style={{ "--intro": "2s" } as React.CSSProperties}
    >
      <body className="flex min-h-screen flex-col pb-20 md:pb-0">
        <SiteProvider value={{ site, projects: projectOptions }}>
          <Preloader />
          <ScrollProgress />
          <Suspense>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
          {site.brochure.url && <BrochureButton label={site.brochure.label} />}
          <WhatsAppButton href={site.whatsappHref} />
          <MobileActions />
        </SiteProvider>
      </body>
    </html>
  );
}
