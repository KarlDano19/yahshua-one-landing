import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
  display: "swap",
});

const BASE_URL = "https://www.yahshua.one";
const PARENT_ORG_ID = "https://www.theabbainitiative.com/#organization";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "YAHSHUA One — AI Platform for Philippine Business & Personal Records",
    template: "%s | YAHSHUA One",
  },
  description:
    "One AI-native workspace built for the Philippines. Run HRIS, Payroll, Accounting & BIR Tax Compliance, connect Claude or ChatGPT to automate your business, keep personal work/school/government records shareable in one click, and ask Theo AI anything.",
  keywords: [
    "YAHSHUA One",
    "AI business platform Philippines",
    "automated payroll Philippines",
    "BIR compliance software Philippines",
    "HRIS Philippines",
    "accounting software Philippines",
    "Claude ChatGPT business automation Philippines",
    "personal records vault Philippines",
    "Theo AI Philippines",
    "SSS PhilHealth Pag-IBIG automatic computation",
    "BIR 2316 payslip vault Philippines",
    "small business AI Philippines",
  ],
  authors: [{ name: "ABBA Initiative", url: BASE_URL }],
  creator: "ABBA Initiative",
  publisher: "YAHSHUA One",
  category: "Business Software",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: BASE_URL,
    siteName: "YAHSHUA One",
    title: "YAHSHUA One — AI Platform for Philippine Business & Personal Records",
    description:
      "HRIS, Payroll, Accounting & BIR Tax Compliance for businesses. Claude & ChatGPT automation for SMBs. Unified work, school & government records for individuals — all powered by Theo AI.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "YAHSHUA One — AI Platform for Philippine Business & Personal Records",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YAHSHUA One — AI Platform for Philippine Business & Personal Records",
    description:
      "HRIS, Payroll, Accounting & BIR Compliance for businesses, Claude/ChatGPT automation for SMBs, and a unified personal records vault — with Theo AI.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PH" data-scroll-behavior="smooth" className={`${geist.variable} ${geistMono.variable}`}>
      <head>
        <meta name="geo.region" content="PH" />
        <meta name="geo.placename" content="Philippines" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "SoftwareApplication",
                  "@id": `${BASE_URL}/#software`,
                  name: "YAHSHUA One",
                  alternateName: ["YAHSHUA 1", "Yahshua One"],
                  description:
                    "An AI-native platform built for the Philippines combining Business Enterprise Solutions (HRIS, Payroll, Accounting, Tax Compliance), Claude & ChatGPT business automation for SMBs, a unified Personal Records Vault for work/school/government documents, and Theo AI.",
                  url: BASE_URL,
                  applicationCategory: "BusinessApplication",
                  operatingSystem: "Web",
                  offers: {
                    "@type": "Offer",
                    price: "0",
                    priceCurrency: "PHP",
                    name: "Personal Records Vault",
                    description: "Free for individuals",
                  },
                  featureList: [
                    "HRIS, Payroll, Accounting & BIR Tax Compliance in one workspace",
                    "Connect Claude and ChatGPT to automate hiring, logs, payroll, bookkeeping & analysis",
                    "Personal Records Vault for work, school, and government documents",
                    "One-click shareable institutional document links",
                    "Theo AI partner for business and personal records",
                    "Automated SSS, PhilHealth, Pag-IBIG & BIR 1601-C / 2550Q / 1701Q",
                  ],
                  audience: {
                    "@type": "Audience",
                    audienceType:
                      "Filipino enterprises, small business owners, HR & finance teams, and Filipino individuals",
                    geographicArea: {
                      "@type": "Country",
                      name: "Philippines",
                    },
                  },
                  inLanguage: "en-PH",
                  screenshot: `${BASE_URL}/loops/payslip.jpg`,
                  publisher: { "@id": PARENT_ORG_ID },
                },
                {
                  "@type": "WebSite",
                  "@id": `${BASE_URL}/#website`,
                  url: BASE_URL,
                  name: "YAHSHUA One",
                  description:
                    "AI-native platform for Philippine business enterprise solutions, Claude & ChatGPT SMB automation, personal records vault, and Theo AI.",
                  publisher: { "@id": PARENT_ORG_ID },
                  inLanguage: "en-PH",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
