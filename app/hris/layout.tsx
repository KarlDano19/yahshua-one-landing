import type { Metadata } from "next";
import { HRIS_FAQS } from "./questions";

const BASE_URL = "https://www.yahshua.one";
const TITLE = "YAHSHUA HRIS: HR Software for Philippine Teams, Included with Payroll";
const DESCRIPTION =
  "YAHSHUA HRIS covers 201 files, hiring, leave, attendance, DOLE reports and performance reviews. Included at no extra charge with YAHSHUA One Payroll, ₱7,000 a month for up to 100 employees.";

export const metadata: Metadata = {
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
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "YAHSHUA HRIS" }],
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
      isPartOf: { "@id": `${BASE_URL}/#website` },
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
      "@type": "FAQPage",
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
