import { Manrope, Syne } from "next/font/google";
import { siteConfig } from "@/data/siteConfig";
import { homePage } from "@/data/home";
import { P } from "@/lib/media";
import Preloader from "@/components/layout/Preloader";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import CustomCursor from "@/components/layout/CustomCursor";
import AOSInit from "@/components/layout/AOSInit";
import SmoothScroll from "@/components/layout/SmoothScroll";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-syne", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-manrope", display: "swap" });

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: homePage.seo.title,
  description: homePage.seo.description,
  applicationName: siteConfig.brand,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_IN",
    title: homePage.seo.title,
    description: homePage.seo.description,
    images: [{ url: P("pump room ....JPG"), alt: "Fire pump room commissioned by Aswin Fire" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#2b2b2b",
};

// LocalBusiness structured data
const { address, phones } = siteConfig;
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteConfig.siteUrl}/#business`,
  name: siteConfig.name,
  alternateName: [siteConfig.brand, siteConfig.formerly],
  url: siteConfig.siteUrl,
  email: siteConfig.email,
  telephone: phones.office[0].href.replace("tel:", ""),
  contactPoint: [
    ...phones.office.map((p) => ({ "@type": "ContactPoint", telephone: p.href.replace("tel:", ""), contactType: "customer service" })),
    { "@type": "ContactPoint", telephone: phones.mobile.href.replace("tel:", ""), contactType: "sales" },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${address.line1}, ${address.locality}`,
    addressLocality: address.city,
    postalCode: address.postalCode.replace(" ", ""),
    addressRegion: address.region,
    addressCountry: address.country,
  },
  areaServed: siteConfig.states.map((s) => ({ "@type": "State", name: s })),
  ...(siteConfig.foundedYear ? { foundingDate: String(siteConfig.foundedYear) } : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${syne.variable} ${manrope.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <ScrollProgress />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <FloatingButtons />
        <CustomCursor />
        <SmoothScroll />
        <AOSInit />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      </body>
    </html>
  );
}
