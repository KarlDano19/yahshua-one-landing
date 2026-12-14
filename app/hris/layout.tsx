import type { Metadata } from "next";
import { HRIS_FAQS } from "./faqs";

const BASE_URL = "https://www.yahshua.one";
const TITLE = "YAHSHUA HRIS inside YAHSHUA One: HR Software for Philippine Teams";
const DESCRIPTION =
  "HR software for Philippine companies inside YAHSHUA One: 201 files, hiring, leave, attendance and DOLE reports. ₱7,000 a month for up to 100 employees.";

export const metadata: Metadata = {
  // absolute: skip the root "%s | YAHSHUA One" template so the brand appears once
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/hris` },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: `${BASE_URL}/hris`,
    siteName: "YAHSHUA One",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "YAHSHUA HRIS inside YAHSHUA One" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}/hris#webpage`,
      url: `${BASE_URL}/hris`,
      name: TITLE,
      description: DESCRIPTION,
      dateModified: "2026-12-14",
      inLanguage: "en-PH",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "YAHSHUA HRIS", item: `${BASE_URL}/hris` },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${BASE_URL}/hris#software`,
      name: "YAHSHUA HRIS",
      url: `${BASE_URL}/hris`,
      sameAs: ["https://yahshuahris.com"],
      screenshot: [`${BASE_URL}/hris/ss-dashboard.jpg`, `${BASE_URL}/hris/ss-employees.jpg`],
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "HR software for Philippine companies, an app inside YAHSHUA One. Employee management and 201 files, job posting and recruitment, leave, attendance and time tracking, DOLE compliance reports, and performance management.",
      featureList: [
        "Employee management and 201 files",
        "Job posting and recruitment",
        "Leave management",
        "Attendance and time tracking",
        "DOLE compliance reports",
        "Performance management",
        "Employees, departments and users shared with YAHSHUA One Payroll",
      ],
      offers: {
        "@type": "Offer",
        price: "7000",
        priceCurrency: "PHP",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "7000",
          priceCurrency: "PHP",
          unitText: "month",
          valueAddedTaxIncluded: false,
        },
        description:
          "PHP 7,000 per month for up to 100 employees, plus PHP 60 per additional employee per month, with no setup fee. The same price as YAHSHUA One Payroll, and Payroll can be added at no extra charge. Plan prices exclude VAT. 30-day trial.",
        url: `${BASE_URL}/pricing`,
      },
      audience: {
        "@type": "Audience",
        audienceType: "Filipino business owners and HR managers",
        geographicArea: { "@type": "Country", name: "Philippines" },
      },
      inLanguage: "en-PH",
    },
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/hris#faq`,
      mainEntity: HRIS_FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function HrisLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      {children}
    </>
  );
}
