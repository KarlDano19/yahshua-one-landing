import type { Metadata } from "next";

const BASE_URL = "https://www.yahshua.one";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.abba.yahshuaone.mobile";

const TITLE = "YAHSHUA Payroll Software for Philippine Companies | Free Demo";
const DESCRIPTION =
  "YAHSHUA Payroll software for Philippine companies: SSS, PhilHealth, Pag-IBIG and BIR withholding tax computed every cutoff. Book a free 30-minute demo.";

export const metadata: Metadata = {
  // absolute: skip the root "%s | YAHSHUA One" template so the title stays ~60 chars
  title: { absolute: TITLE },
  description: DESCRIPTION,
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
    title: TITLE,
    description: DESCRIPTION,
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
    title: TITLE,
    description: DESCRIPTION,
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
      description:
        "Automated payroll system for Filipino businesses. Computes SSS, PhilHealth, Pag-IBIG, and BIR 1601-C withholding tax for every employee — runs every cutoff with zero manual work.",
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
        "Philippine Labor Code compliance",
        "Regular, 13th to 15th month, last pay and bonus payroll runs",
        "Approve, post and lock workflow with a record of who did each step",
        "Closed payrolls stay frozen and show the same numbers years later",
        "BIR 1604-C alphalist, 2316 and 2307 summary reports",
        "ZKTeco biometric devices that send clock-ins to the cloud",
        "Kiosk tablets with face recognition and geo-fenced clock-in",
        "About 40 reports and an AI-assisted report builder",
        "Employee self-service portal",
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
        description: "PHP 7,000 per month for up to 100 employees, plus PHP 60 per additional employee per month, with no setup fee. YAHSHUA HRIS is included at no extra charge. Plan prices exclude VAT. 30-day trial. Theo AI is optional and uses pay-as-you-go credits, priced separately.",
        url: `${BASE_URL}/pricing`,
      },
      audience: {
        "@type": "Audience",
        audienceType: "Filipino business owners, HR managers, payroll officers",
        geographicArea: { "@type": "Country", name: "Philippines" },
      },
      inLanguage: "en-PH",
    },
    {
      "@type": "MobileApplication",
      "@id": `${BASE_URL}/payroll#mobile-app`,
      name: "YAHSHUA One",
      operatingSystem: "ANDROID",
      applicationCategory: "BusinessApplication",
      downloadUrl: PLAY_STORE_URL,
      installUrl: PLAY_STORE_URL,
      url: `${BASE_URL}/payroll#mobile-app`,
      description:
        "Employee mobile app for YAHSHUA One Payroll. Clock in and out with facial recognition or a system ID with geo-fencing, file requests such as leave, and approve requests from any device. Syncs to the payroll web app.",
      inLanguage: "en-PH",
    },
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/payroll#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Does YAHSHUA One Payroll automatically compute SSS, PhilHealth, and Pag-IBIG?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. YAHSHUA One Payroll auto-computes SSS, PhilHealth, and Pag-IBIG contributions for every employee based on current government-mandated tables — both employee and employer shares — every payroll cutoff.",
          },
        },
        {
          "@type": "Question",
          name: "Does it handle BIR 1601-C withholding tax computation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. YAHSHUA One Payroll computes monthly withholding tax per employee using the TRAIN Law tax table and generates the data needed for BIR Form 1601-C filing.",
          },
        },
        {
          "@type": "Question",
          name: "Can it generate payslips automatically?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. After every payroll run, YAHSHUA One generates itemized payslips for each employee showing gross pay, all deductions (SSS, PhilHealth, Pag-IBIG, withholding tax), and net pay.",
          },
        },
        {
          "@type": "Question",
          name: "Is YAHSHUA One Payroll compliant with the Philippine Labor Code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. YAHSHUA One Payroll is built for the Philippine Labor Code — including semi-monthly cutoff schedules, 13th month pay, overtime, holiday pay, and night differential computation.",
          },
        },
        {
          "@type": "Question",
          name: "Does Theo read my actual payroll data?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Theo looks up records in your company's account, including payroll runs, employee records, leave requests and attendance logs, and answers from what it finds.",
          },
        },
        {
          "@type": "Question",
          name: "Can Theo change my payroll?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Only with your say-so. A change needs a role that's allowed to make it and your explicit confirmation.",
          },
        },
        {
          "@type": "Question",
          name: "Who can see what Theo shows?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Each person sees only what their role allows. Users without access to calculation details get a shorter answer with the formulas hidden.",
          },
        },
        {
          "@type": "Question",
          name: "How much does YAHSHUA One Payroll cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "₱7,000 per month for up to 100 employees. Above 100 employees it is ₱60 per additional employee per month, with no setup fee. YAHSHUA HRIS is included at no extra charge. Plan prices exclude VAT, and the trial is 30 days. Theo AI is optional and uses pay-as-you-go credits, which are priced separately and still being finalized. See the full pricing.",
          },
        },
        {
          "@type": "Question",
          name: "Does YAHSHUA One have a mobile app?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The YAHSHUA One mobile app is available on Google Play for Android and on the App Store for iPhone. On Android, employees clock in and out with facial recognition or their system ID, with geo-fencing for location validation, and file requests such as leave. Managers can approve requests from any device, and everything syncs to the payroll web app.",
          },
        },
        {
          "@type": "Question",
          name: "Is there an iPhone or iOS version of the YAHSHUA One app?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The YAHSHUA One app is on the App Store for iPhone as well as on Google Play for Android. Employees with a company account can record attendance and submit leave, overtime and schedule requests, and managers can approve requests from any device.",
          },
        },
      ],
    },
  ],
};

export default function PayrollLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(payrollSchema) }}
      />
      {children}
    </>
  );
}
