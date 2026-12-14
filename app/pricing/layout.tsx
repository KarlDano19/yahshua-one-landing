import type { Metadata } from "next";

const BASE_URL = "https://www.yahshua.one";

const DESCRIPTION =
  "YAHSHUA One Payroll: ₱7,000 per month for up to 100 employees, ₱60 per additional employee, no setup fee. HRIS included. VAT excluded. Book a free demo.";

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

const faqs = [
  {
    q: "How much does YAHSHUA One Payroll cost?",
    a: "₱7,000 per month for up to 100 employees. Above 100 employees it is ₱60 per additional employee per month. There is no setup fee. YAHSHUA HRIS is included at no extra charge. Plan prices exclude VAT. Theo AI is optional and uses pay-as-you-go credits, which are priced separately and still being finalized.",
  },
  {
    q: "Does the plan include Theo AI credits?",
    a: "Not at the moment. Theo AI is optional and runs on pay-as-you-go credits. Credit pricing is still being finalized, so ask us for current rates. Theo needs a credit balance above zero to answer.",
  },
  {
    q: "Do I need a subscription to use Theo?",
    a: "No. You can buy credits whenever you need them, and Theo works as long as your balance is above zero.",
  },
  {
    q: "Which YAHSHUA One modules can I buy today?",
    a: "YAHSHUA One Payroll and YAHSHUA HRIS are both available today at one price: start with either one and add the other at no extra charge. YAHSHUA One Numbers, our accounting module, is in early access and is not priced yet; book a demo and we will walk you through it. Tax and compliance, which would prepare BIR returns, is coming soon and is not priced yet.",
  },
  {
    q: "What happens when I go over 100 employees?",
    a: "An additional ₱60 per employee per month is added on top of the ₱7,000 base rate. The calculator above shows your exact monthly cost for any headcount.",
  },
  {
    q: "Is there a setup fee?",
    a: "No. There is no setup fee.",
  },
  {
    q: "Does YAHSHUA One Payroll come with YAHSHUA HRIS?",
    a: "Yes. YAHSHUA HRIS is an app inside YAHSHUA One and is included at no extra charge. You open it from the same sign-in as Payroll, and employees, departments and users are shared between the two apps. It covers employee management and 201 files, job posting and recruitment, leave, attendance and time tracking, DOLE compliance reports, and performance management.",
  },
  {
    q: "Can I use YAHSHUA HRIS without Payroll?",
    a: "Yes. You can start with YAHSHUA HRIS alone at the same price as Payroll: ₱7,000 per month for up to 100 employees, then ₱60 per additional employee per month, with plan prices excluding VAT. If you later want Payroll, you can add it at no extra charge. Employees, departments and users are shared between the two apps.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. The trial is 30 days, long enough to run your first payroll cycle before you commit.",
  },
  {
    q: "Is VAT included in the plan price?",
    a: "No. Plan prices are VAT excluded. The 12% VAT is added to your invoice.",
  },
  {
    q: "I'm an existing YAHSHUA client. Does my pricing change?",
    a: "No. Existing clients transition to YAHSHUA One with their current pricing intact. YAHSHUA One is the new platform foundation, not a rebrand with new fees.",
  },
  {
    q: "Is pricing in pesos?",
    a: "Always ₱. Billing, invoices, and all client communications are in Philippine pesos. No FX math, no USD rate surprises.",
  },
  {
    q: "What if I only need payroll?",
    a: "YAHSHUA One Payroll runs as a standalone product, without Numbers or the other modules. YAHSHUA HRIS is included, so you can use as much or as little of it as you need.",
  },
];

const pricingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/pricing#faq`,
      mainEntity: faqs.map((item) => ({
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
