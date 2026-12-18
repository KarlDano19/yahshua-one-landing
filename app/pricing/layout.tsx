import type { Metadata } from "next";
import { PRICING_FAQS } from "./faqs";

const BASE_URL = "https://www.yahshua.one";

const DESCRIPTION =
  "YAHSHUA One Payroll: ₱7,000 per month for up to 100 employees, ₱60 per additional employee, no setup fee. HRIS complimentary with Payroll. VAT excluded. Book a free demo.";

export const metadata: Metadata = {
  // The root layout appends " | YAHSHUA One", so the brand is not repeated here.
  title: "Pricing: ₱7,000 a Month for Up to 100 Employees",
  description: DESCRIPTION,
  alternates: {
    canonical: `${BASE_URL}/pricing`,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: `${BASE_URL}/pricing`,
    siteName: "YAHSHUA One",
    title: "Pricing — YAHSHUA One",
    description: DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "YAHSHUA One Pricing — AI-Powered Backoffice for Filipino Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing — YAHSHUA One",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const pricingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/pricing#faq`,
      mainEntity: PRICING_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />
      {children}
    </>
  );
}
