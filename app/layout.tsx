import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";

// Redesign fonts (same families/weights the standalone HTML loaded
// from Google Fonts), self-hosted by next/font at build time.
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const SITE_URL = "https://cheerupdigital.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Cheerup Digital — Growth Partner for Skin, Hair & Aesthetic Clinics",
    template: "%s — Cheerup Digital",
  },
  description:
    "Cheerup Digital is the growth partner for skin, hair and aesthetic clinics. We generate more consultations, build doctor authority and create predictable patient acquisition systems.",
  keywords: [
    "clinic growth consultancy",
    "aesthetic clinic marketing",
    "skin clinic patient acquisition",
    "hair clinic lead generation",
    "doctor personal branding",
    "AI growth systems for clinics",
    "medical marketing partner",
  ],
  authors: [{ name: "Cheerup Digital" }],
  creator: "Cheerup Digital",
  icons: {
    icon: "/redesign/logo.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Cheerup Digital — Growth Partner for Aesthetic Clinics",
    description:
      "More consultations. Stronger doctor brands. Predictable patient acquisition systems for skin, hair and aesthetic clinics.",
    siteName: "Cheerup Digital",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Cheerup Digital — Growth Partner for Skin, Hair & Aesthetic Clinics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cheerup Digital — Growth Partner for Aesthetic Clinics",
    description:
      "Predictable patient acquisition systems for skin, hair and aesthetic clinics.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

// Structured data: business entity for rich results + local SEO (Saket, New Delhi)
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Cheerup Digital",
  url: SITE_URL,
  logo: `${SITE_URL}/redesign/logo.png`,
  image: `${SITE_URL}/og.png`,
  slogan: "We build each other up",
  description:
    "Growth partner for skin, hair and aesthetic clinics. More consultations, stronger doctor brands and predictable patient acquisition systems.",
  email: "info@cheerupdigital.com",
  telephone: "+918015566509",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Saket",
    addressRegion: "New Delhi",
    addressCountry: "IN",
  },
  areaServed: { "@type": "Country", name: "India" },
  knowsAbout: [
    "Clinic marketing",
    "Patient acquisition",
    "Doctor personal branding",
    "Healthcare marketing automation",
    "AI growth systems",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${bricolage.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
