import type { Metadata } from "next";

const BASE_URL = "https://www.yahshua.one";

const DESCRIPTION =
  "Payroll is live, Numbers accounting is in early access, HRIS is included as a separate web app, and Tax is coming soon. A dated status for each YAHSHUA One module.";

export const metadata: Metadata = {
  // absolute: skip the root "%s | YAHSHUA One" template so the brand appears once
  title: { absolute: "YAHSHUA One Platform Status: What Is Live Today" },
  description: DESCRIPTION,
  alternates: {
    canonical: `${BASE_URL}/platform`,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: `${BASE_URL}/platform`,
    siteName: "YAHSHUA One",
    title: "YAHSHUA One Platform Status: What Is Live Today",
    description: DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "YAHSHUA One platform status",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YAHSHUA One Platform Status: What Is Live Today",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "YAHSHUA One Platform Status: What Is Live Today",
  description: DESCRIPTION,
  url: `${BASE_URL}/platform`,
  dateModified: "2026-12-09",
  inLanguage: "en-PH",
};

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      {children}
    </>
  );
}
