import type { Metadata } from "next";
import Link from "next/link";
import LegalDocument from "../components/LegalDocument";

const BASE_URL = "https://www.yahshua.one";
const SUPPORT_EMAIL = "clientrelations@abba.works";
const EFFECTIVE_DATE = "2026-12-22";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the YAHSHUA One Privacy Policy, including what information we collect, how we use it, how we protect it, and how to contact us about privacy requests.",
  alternates: {
    canonical: `${BASE_URL}/privacy`,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: `${BASE_URL}/privacy`,
    siteName: "YAHSHUA One",
    title: "YAHSHUA One Privacy Policy",
    description: "Learn how YAHSHUA One collects, uses, stores, and protects personal and business information.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "YAHSHUA One Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YAHSHUA One Privacy Policy",
    description: "Learn how YAHSHUA One collects, uses, stores, and protects personal and business information.",
    images: ["/opengraph-image"],
  },
};

const sections = [
  {
    id: "who-this-policy-applies-to",
    title: "Who this policy applies to",
    content: (
      <>
        <p>
          This Privacy Policy applies to YAHSHUA One websites, applications, support channels, and related services
          operated by <strong>The ABBA Initiative, OPC</strong>.
        </p>
        <p>
          It applies to visitors, customers, prospective customers, account administrators, employees invited into
          customer workspaces, and people who contact us for support, billing, or other service questions.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p>We may collect information such as:</p>
        <ul>
          <li>name, email address, company name, job title, and contact details;</li>
          <li>account credentials and authentication-related information;</li>
          <li>support requests, bug reports, billing questions, and related correspondence;</li>
          <li>usage, device, browser, log, and diagnostic information needed to operate and secure the service;</li>
          <li>
            customer-provided business, payroll, HR, accounting, compliance, or employee data processed inside YAHSHUA
            One.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    content: (
      <>
        <p>We use information to:</p>
        <ul>
          <li>provide, maintain, secure, and improve YAHSHUA One;</li>
          <li>authenticate users and prevent fraud, abuse, or unauthorized access;</li>
          <li>respond to support requests, investigate incidents, and communicate with customers;</li>
          <li>process onboarding, billing, product updates, and operational notices;</li>
          <li>comply with legal obligations and enforce our agreements.</li>
        </ul>
      </>
    ),
  },
  {
    id: "customer-data-and-workspace-information",
    title: "Customer data and workspace information",
    content: (
      <>
        <p>
          Customers may upload or input employee records, payroll information, government contribution details, tax
          data, schedules, reports, attachments, and other operational data. We process this information on behalf of
          the customer to provide the service.
        </p>
        <p>
          Customers are responsible for ensuring they have the right to provide this information and for configuring
          access appropriately within their organizations.
        </p>
      </>
    ),
  },
  {
    id: "legal-bases-and-permitted-uses",
    title: "Legal bases and permitted uses",
    content: (
      <>
        <p>
          Depending on the context, we may process information because it is necessary to provide the service, respond
          to your request, pursue legitimate business interests such as security and product improvement, comply with
          law, or act on your consent where required.
        </p>
      </>
    ),
  },
  {
    id: "sharing-of-information",
    title: "Sharing of information",
    content: (
      <>
        <p>We do not sell personal information. We may share information only as reasonably necessary with:</p>
        <ul>
          <li>service providers and infrastructure vendors who help us operate the platform;</li>
          <li>professional advisers, auditors, or legal counsel when needed;</li>
          <li>
            authorities or counterparties when required by law, regulation, court order, or to protect rights and
            security;
          </li>
          <li>successors in connection with a merger, acquisition, restructuring, or asset transfer.</li>
        </ul>
      </>
    ),
  },
  {
    id: "data-retention",
    title: "Data retention",
    content: (
      <>
        <p>
          We retain information for as long as reasonably necessary to provide the service, maintain records, resolve
          disputes, enforce agreements, meet legal requirements, and support legitimate security and operational needs.
        </p>
        <p>
          Retention periods can vary depending on the type of information, the customer relationship, contractual
          obligations, and applicable law.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    content: (
      <>
        <p>
          We use reasonable administrative, technical, and organizational safeguards to protect information against
          unauthorized access, loss, misuse, alteration, or disclosure. No system is perfect, but we take security
          seriously and keep improving the controls around sensitive data.
        </p>
      </>
    ),
  },
  {
    id: "your-choices-and-rights",
    title: "Your choices and rights",
    content: (
      <>
        <p>
          Depending on applicable law, you may have rights to request access, correction, deletion, restriction, or
          objection regarding certain personal information. You may also request account-related help, support records,
          or deletion review by contacting us.
        </p>
        <p>
          If your information is processed through a customer workspace, we may direct your request to the relevant
          customer administrator where appropriate.
        </p>
      </>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children’s privacy",
    content: (
      <>
        <p>
          YAHSHUA One is intended for business use and is not directed to children. We do not knowingly collect personal
          information from children for consumer-facing use through this service.
        </p>
      </>
    ),
  },
  {
    id: "international-processing",
    title: "International processing",
    content: (
      <>
        <p>
          Information may be processed where we or our service providers operate. By using the service, you understand
          that information may be transferred, stored, or processed in locations that may have different data protection
          rules than your jurisdiction, subject to appropriate safeguards where required.
        </p>
      </>
    ),
  },
  {
    id: "cookies-and-analytics",
    title: "Cookies and website analytics",
    content: (
      <>
        <p>
          Our public website uses Google Analytics, a web analytics service provided by Google, to understand how
          visitors find and use it. Google Analytics uses cookies and similar technologies to collect information such
          as the pages you view, links you click (including links to book a demo or sign up), your approximate location,
          your device and browser type, and the page that referred you.
        </p>
        <p>
          We use this information in aggregate to improve our content and website. It applies to our public website
          only and does not read any data inside customer workspaces. Google processes this information on our behalf;
          you can read more in{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
            how Google uses information from sites that use its services
          </a>
          .
        </p>
        <p>When you book a demo, we pass Calendly the campaign tag or website that brought you to our site.</p>
        <p>
          You can block or delete cookies in your browser settings, or install the{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
            Google Analytics opt-out browser add-on
          </a>{" "}
          to stop Google Analytics from collecting data about your visits on any website.
        </p>
      </>
    ),
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to this policy",
    content: (
      <>
        <p>
          We may update this Privacy Policy from time to time. When we do, we will update the effective date above and
          may provide additional notice when changes are material.
        </p>
      </>
    ),
  },
  {
    id: "contact-us",
    title: "Contact us",
    content: (
      <>
        <p>
          If you have questions about this Privacy Policy or want to submit a privacy-related request, contact us at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
        <p>
          You can also visit our <Link href="/support">Support page</Link> for general help requests.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      path="/privacy"
      title="Privacy Policy"
      effectiveDate={EFFECTIVE_DATE}
      introduction="This explains what information YAHSHUA One collects, how we use it, how we protect it, and how to reach us if you have privacy questions."
      sections={sections}
    />
  );
}
