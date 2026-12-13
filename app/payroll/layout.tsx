import { questions } from "./questions";
import type { Metadata } from "next";

const description =
  "Review attendance, compute pay and statutory deductions, and prepare payslips and BIR reports with YAHSHUA One Payroll for Philippine teams.";
const BASE_URL = "https://www.yahshua.one";

export const metadata: Metadata = {
  title: "Payroll for Philippine teams",
  description,
  keywords: [
    "payroll system Philippines",
    "automated payroll Philippines",
    "SSS computation Philippines",
    "PhilHealth contribution Philippines",
    "Pag-IBIG contribution Philippines",
    "BIR 1601-C Philippines",
    "withholding tax computation Philippines",
    "13th month pay Philippines",
    "payslip generator Philippines",
    "HR payroll software Philippines",
    "TRAIN law withholding tax",
    "DOLE compliant payroll",
    "payroll cutoff automation",
    "bank disbursement payroll Philippines",
    "payroll for SMB Philippines",
  ],
  alternates: {
    canonical: `${BASE_URL}/payroll`,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: `${BASE_URL}/payroll`,
    siteName: "YAHSHUA One",
    title: "Payroll for Philippine teams",
    description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "YAHSHUA One Payroll — Automated Payroll for Filipino Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Payroll for Philippine teams",
    description,
    images: ["/opengraph-image"],
  },
};

const payrollSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${BASE_URL}/payroll#software`,
      name: "YAHSHUA One Payroll",
      url: `${BASE_URL}/payroll`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description,
      featureList: [
        "Automated payroll computation every cutoff",
        "SSS contribution auto-calculation",
        "PhilHealth contribution auto-calculation",
        "Pag-IBIG contribution auto-calculation",
        "BIR 1601-C withholding tax computation",
        "TRAIN Law tax table compliance",
        "13th month pay computation",
        "Payslip generation and distribution",
        "Bank disbursement file export",
        "Holiday, overtime and night differential calculations",
      ],
      audience: {
        "@type": "Audience",
        audienceType: "Filipino business owners, HR managers, payroll officers",
        geographicArea: { "@type": "Country", name: "Philippines" },
      },
      inLanguage: "en-PH",
    },
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/payroll#faq`,
      mainEntity: questions.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function PayrollLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payrollSchema) }} />
      {children}
    </>
  );
}
