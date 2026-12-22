import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Analytics from "./components/Analytics";
import BookingSource from "./components/BookingSource";
import "./globals.css";
import { PROFILES } from "@/lib/profiles";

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
    default: "YAHSHUA One: Philippine Payroll, HR and BIR Compliance",
    template: "%s | YAHSHUA One",
  },
  description:
    "YAHSHUA One Payroll computes SSS, PhilHealth, Pag-IBIG and withholding tax, generates payslips and BIR files, and adds mobile apps for Android and iPhone.",
  keywords: [
    "automated payroll Philippines",
    "payroll system Philippines",
    "BIR compliance software Philippines",
    "BIR filing system Philippines",
    "HR system Philippines",
    "SSS PhilHealth Pag-IBIG automatic computation",
    "business management system Philippines",
    "AI payroll Philippines",
    "Filipino business software",
    "HR software Philippines",
    "leave management system Philippines",
    "payslip generator Philippines",
    "employee management system Philippines",
    "small business software Philippines",
    "government contribution calculator Philippines",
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
    title: "YAHSHUA One — Automated Payroll, BIR Compliance & HR for Filipino Businesses",
    description:
      "Stop doing payroll manually. YAHSHUA One computes your payroll and generates payslips and BIR, SSS, PhilHealth and Pag-IBIG files, built specifically for Filipino businesses.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "YAHSHUA One — AI-Powered Backoffice for Filipino Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YAHSHUA One — Automated Payroll & BIR Compliance for Filipino SMBs",
    description:
      "Automated payroll, BIR files, SSS, PhilHealth and Pag-IBIG contributions, and payslips, built for Filipino businesses.",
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
  verification: {
    // Add Google Search Console verification token here when available
    // google: "your-verification-token",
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
                    "An AI-powered back-office platform for Filipino SMBs, starting with payroll: salary computation, SSS, PhilHealth and Pag-IBIG contributions, withholding tax, payslips, BIR and government files, leave and attendance tracking, and mobile apps for Android and iPhone.",
                  url: BASE_URL,
                  sameAs: Object.values(PROFILES),
                  applicationCategory: "BusinessApplication",
                  operatingSystem: "Web",
                  offers: {
                    "@type": "Offer",
                    priceCurrency: "PHP",
                    description: "YAHSHUA One Payroll: PHP 7,000 per month for up to 100 employees, PHP 60 per additional employee, with no setup fee. YAHSHUA HRIS is complimentary with Payroll. Plan prices exclude VAT. Theo AI is optional and uses pay-as-you-go credits, priced separately.",
                    url: `${BASE_URL}/pricing`,
                  },
                  featureList: [
                    "Automated payroll generation",
                    "SSS contribution computation",
                    "PhilHealth contribution computation",
                    "Pag-IBIG contribution computation",
                    "BIR forms: 1601-C, 1604-C with alphalists and 2316",
                    "2307 withholding summary per contractor (PDF, Excel)",
                    "SSS, PhilHealth and Pag-IBIG remittance files",
                    "Leave requests and approvals",
                    "Attendance and time tracking",
                    "Android clock-in app with facial recognition and geo-fencing",
                    "Payslip generation",
                  ],
                  audience: {
                    "@type": "Audience",
                    audienceType:
                      "Filipino small and medium business owners, HR managers, accountants, finance officers",
                    geographicArea: {
                      "@type": "Country",
                      name: "Philippines",
                    },
                  },
                  inLanguage: "en-PH",
                  screenshot: `${BASE_URL}/opengraph-image`,
                  publisher: { "@id": PARENT_ORG_ID },
                },
                {
                  "@type": "WebSite",
                  "@id": `${BASE_URL}/#website`,
                  url: BASE_URL,
                  name: "YAHSHUA One",
                  description:
                    "AI-powered payroll, BIR compliance, HR, and accounting system for Filipino businesses",
                  publisher: { "@id": PARENT_ORG_ID },
                  inLanguage: "en-PH",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <BookingSource />
        <Analytics />
      </body>
    </html>
  );
}

