import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";

// Redesign fonts, self-hosted by next/font at build time.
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
const TITLE =
  "Digital Marketing for Skin, Hair & Aesthetic Clinics in Delhi | Cheerup Digital";
const DESCRIPTION =
  "Cheerup Digital is a Delhi-based digital marketing agency and growth partner for skin, hair and aesthetic clinics across India — patient acquisition, doctor branding, CRM and WhatsApp automation that turn enquiries into booked consultations.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Cheerup Digital",
  },
  description: DESCRIPTION,
  keywords: [
    "digital marketing for clinics",
    "skin clinic marketing Delhi",
    "hair clinic marketing",
    "aesthetic clinic marketing India",
    "clinic patient acquisition",
    "doctor personal branding",
    "Google Ads for clinics",
    "Meta Ads for clinics",
    "WhatsApp automation for clinics",
    "clinic CRM and lead tracking",
  ],
  authors: [{ name: "Cheerup Digital", url: SITE_URL }],
  creator: "Cheerup Digital",
  publisher: "Cheerup Digital",
  category: "Digital marketing for clinics",
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/" },
  },
  formatDetection: { telephone: true, email: true, address: true },
  icons: {
    icon: "/redesign/logo.png",
    apple: "/redesign/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Cheerup Digital",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Cheerup Digital — digital marketing and growth partner for skin, hair and aesthetic clinics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Search-engine verification codes are read from the environment only;
  // set GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION in Hostinger
  // (never commit the values) after adding the site to Search Console
  // and Bing Webmaster Tools.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

// Connected structured data (@graph): organisation, website, page, FAQ
// and services share stable @ids so search engines and AI answer
// engines can resolve Cheerup Digital as one entity. Every statement
// below matches visible page content; no ratings, reviews or prices.
const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const PAGE_ID = `${SITE_URL}/#webpage`;

const services = [
  {
    name: "Patient Acquisition for Clinics",
    description:
      "Google Ads, Meta Ads, SEO and conversion-first landing pages that put skin, hair and aesthetic clinics in front of high-intent patients, optimised to booked consultations.",
  },
  {
    name: "Doctor Authority Building",
    description:
      "Doctor personal branding, video marketing and YouTube growth that make clinic doctors the obvious, trusted choice in their city.",
  },
  {
    name: "Clinic Growth Automation",
    description:
      "CRM, WhatsApp automation, AI chatbots and AI lead qualification so clinic enquiries are answered in seconds and followed up with zero leaks.",
  },
  {
    name: "Clinic Creative Production",
    description:
      "Reels, ad creative and content systems made for skin, hair and aesthetic clinics, designed to justify premium treatment pricing.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "Organization"],
      "@id": ORG_ID,
      name: "Cheerup Digital",
      url: SITE_URL,
      logo: `${SITE_URL}/redesign/logo.png`,
      image: `${SITE_URL}/og.png`,
      slogan: "We build each other up",
      description: DESCRIPTION,
      email: "info@cheerupdigital.com",
      telephone: "+918015566509",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Saket",
        addressRegion: "New Delhi",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Delhi" },
        { "@type": "AdministrativeArea", name: "Delhi NCR" },
        { "@type": "Country", name: "India" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+918015566509",
        email: "info@cheerupdigital.com",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
      knowsAbout: [
        "Digital marketing for skin clinics",
        "Digital marketing for hair clinics",
        "Aesthetic clinic marketing",
        "Patient acquisition",
        "Doctor personal branding",
        "Google Ads and Meta Ads for clinics",
        "Clinic CRM and WhatsApp automation",
        "AI lead qualification",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Clinic growth services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            provider: { "@id": ORG_ID },
            areaServed: "IN",
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: SITE_URL,
      name: "Cheerup Digital",
      description: DESCRIPTION,
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "WebPage",
      "@id": PAGE_ID,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      primaryImageOfPage: `${SITE_URL}/og.png`,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#home-heading", "#faq-heading", ".faq-item p"],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      url: `${SITE_URL}/#faq`,
      inLanguage: "en-IN",
      isPartOf: { "@id": PAGE_ID },
      mainEntity: [
      {
            "@type": "Question",
            "name": "What does Cheerup Digital do?",
            "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Cheerup Digital is a digital marketing agency and growth partner for skin, hair and aesthetic clinics. Based in Saket, New Delhi, it helps clinics generate more consultations, build doctor authority and create predictable patient acquisition systems through paid ads, SEO, landing pages, CRM and WhatsApp automation, AI lead qualification and creative production."
            }
      },
      {
            "@type": "Question",
            "name": "Which clinics does Cheerup Digital work with?",
            "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Cheerup Digital works only with skin clinics, hair clinics and aesthetic clinics, with a primary focus on high-ticket clinics in Delhi and the Delhi NCR region, and partnerships with clinics across India."
            }
      },
      {
            "@type": "Question",
            "name": "Where is Cheerup Digital based?",
            "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Cheerup Digital is based in Saket, New Delhi, India, and works remotely with skin, hair and aesthetic clinics across India. You can reach the team at +91 80155 66509 or info@cheerupdigital.com."
            }
      },
      {
            "@type": "Question",
            "name": "How does patient acquisition for a clinic work?",
            "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Cheerup Digital uses a three-stage framework: Attract high-intent patients with Google Ads, Meta Ads, SEO and content; Convert enquiries into booked consultations with landing pages, CRM, WhatsApp automation and lead tracking; then Scale with doctor personal branding, video marketing, patient retention and AI systems."
            }
      },
      {
            "@type": "Question",
            "name": "Should a clinic use Google Ads or Meta Ads?",
            "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Google Ads captures patients already searching for a treatment, while Meta Ads creates demand and builds doctor authority with people who are not searching yet. Cheerup Digital typically combines both, optimised to booked consultations and treatment economics rather than clicks."
            }
      },
      {
            "@type": "Question",
            "name": "How fast will a clinic see results?",
            "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Paid campaigns can generate enquiries quickly, but a predictable, optimised consultation pipeline is built over time as campaigns, landing pages and follow-up systems are tested and improved. Cheerup Digital maps this honestly in a 90-day growth plan during the first consultation, rather than promising instant results."
            }
      },
      {
            "@type": "Question",
            "name": "What makes Cheerup Digital different from a generalist agency?",
            "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Cheerup Digital works only with skin, hair and aesthetic clinics, and measures success in booked consultations, not vanity clicks. Its founder previously built return on ad spend from 3x to 7.9x while working with SkinQure and created a complete end-to-end lead-handling system there; that experience shapes the Attract, Convert and Scale system used for clinic partners."
            }
      },
      {
            "@type": "Question",
            "name": "How do we start working with Cheerup Digital?",
            "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Book a growth consultation using the form on this page, by WhatsApp or call on +91 80155 66509, or by email at info@cheerupdigital.com. The first call includes a funnel teardown and a clear 90-day growth plan, with no pressure to proceed."
            }
      }
],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${bricolage.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
