import type { Metadata } from "next";

const BASE_URL = "https://www.yahshua.one";

export const metadata: Metadata = {
  // absolute: skip the root "%s | YAHSHUA One" template so the brand appears once
  title: { absolute: "About YAHSHUA One and The ABBA Initiative" },
  description:
    "YAHSHUA One is built by The ABBA Initiative, the company behind the YAHSHUA product suite.",
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: `${BASE_URL}/about`,
    siteName: "YAHSHUA One",
    title: "About — YAHSHUA One",
    description:
      "YAHSHUA One is built by The ABBA Initiative, the company behind the YAHSHUA product suite.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "About YAHSHUA One",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About — YAHSHUA One",
    description:
      "YAHSHUA One is built by The ABBA Initiative, the company behind the YAHSHUA product suite.",
    images: ["/opengraph-image"],
  },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${BASE_URL}/about#webpage`,
      url: `${BASE_URL}/about`,
      name: "About — YAHSHUA One",
      isPartOf: { "@id": `${BASE_URL}/#website` },
      about: { "@id": `${BASE_URL}/#software` },
      description:
        "YAHSHUA One is an AI-native back-office platform for Filipino businesses, part of The ABBA Initiative, the company that also builds YAHSHUA Payroll and YAHSHUA HRIS.",
      inLanguage: "en-PH",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${BASE_URL}/about#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "About", item: `${BASE_URL}/about` },
      ],
    },
  ],
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      {children}
    </>
  );
}
