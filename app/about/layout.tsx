import type { Metadata } from "next";

const description =
  "For 17 years, The ABBA Initiative in Cagayan de Oro has built software for Philippine businesses. Meet YAHSHUA One, its personal vault and Theo AI.";
const BASE_URL = "https://www.yahshua.one";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: `${BASE_URL}/about`,
    siteName: "YAHSHUA One",
    title: "About — YAHSHUA One",
    description,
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
    description,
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
      description,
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      {children}
    </>
  );
}
