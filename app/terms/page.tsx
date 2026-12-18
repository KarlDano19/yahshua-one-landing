import type { Metadata } from "next";
import Link from "next/link";
import LegalDocument from "../components/LegalDocument";

const BASE_URL = "https://www.yahshua.one";
const SUPPORT_EMAIL = "clientrelations@abba.works";
const EFFECTIVE_DATE = "2026-08-03";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the YAHSHUA One Terms of Service, including account responsibilities, acceptable use, service availability, payment obligations, and liability limits.",
  alternates: {
    canonical: `${BASE_URL}/terms`,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: `${BASE_URL}/terms`,
    siteName: "YAHSHUA One",
    title: "YAHSHUA One Terms of Service",
    description: "Review the terms that govern use of the YAHSHUA One website, app, and related services.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "YAHSHUA One Terms of Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YAHSHUA One Terms of Service",
    description: "Review the terms that govern use of the YAHSHUA One website, app, and related services.",
    images: ["/opengraph-image"],
  },
};

const sections = [
  {
    id: "acceptance-of-terms",
    title: "Acceptance of terms",
    content: (
      <>
        <p>
          By accessing or using YAHSHUA One, you agree to be bound by these Terms of Service. If you are using the
          service on behalf of a company or organization, you represent that you have authority to bind that entity to
          these terms.
        </p>
      </>
    ),
  },
  {
    id: "service-provider",
    title: "Service provider",
    content: (
      <>
        <p>
          YAHSHUA One is operated by <strong>The ABBA Initiative, OPC</strong>.
        </p>
      </>
    ),
  },
  {
    id: "eligibility-and-account-responsibility",
    title: "Eligibility and account responsibility",
    content: (
      <>
        <p>
          You must provide accurate information, keep account credentials secure, and use the service only in a lawful
          and authorized way. You are responsible for activity under your account and for managing user access within
          your organization.
        </p>
      </>
    ),
  },
  {
    id: "permitted-use",
    title: "Permitted use",
    content: (
      <>
        <p>
          You may use YAHSHUA One for legitimate business, payroll, HR, accounting, compliance, support, and related
          internal operational purposes, subject to these terms and any applicable order, proposal, or customer
          agreement.
        </p>
      </>
    ),
  },
  {
    id: "prohibited-conduct",
    title: "Prohibited conduct",
    content: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>misuse the service, attempt unauthorized access, or interfere with security or availability;</li>
          <li>upload malicious code, exploit vulnerabilities, or disrupt the platform or other users;</li>
          <li>use the service in violation of law, regulation, employment obligations, or privacy rights;</li>
          <li>reverse engineer, copy, resell, or commercially exploit the service except as expressly allowed;</li>
          <li>use the service to store or process information you do not have the right to provide.</li>
        </ul>
      </>
    ),
  },
  {
    id: "customer-data",
    title: "Customer data",
    content: (
      <>
        <p>
          You retain responsibility for the accuracy, legality, and appropriateness of data you submit to YAHSHUA One,
          including payroll, employee, accounting, and compliance information. You represent that you have all necessary
          permissions and lawful bases to provide and process that data through the service.
        </p>
      </>
    ),
  },
  {
    id: "availability-and-changes",
    title: "Availability and changes",
    content: (
      <>
        <p>
          We may improve, modify, suspend, or discontinue parts of the service from time to time. We aim for a reliable
          platform, but uninterrupted or error-free operation cannot be guaranteed.
        </p>
      </>
    ),
  },
  {
    id: "fees-and-payment",
    title: "Fees and payment",
    content: (
      <>
        <p>
          Certain parts of the service may be offered under paid plans, custom pricing, pilot terms, proposals, or
          separate commercial agreements. If fees apply, you agree to pay the amounts and timing communicated to you
          under the applicable commercial arrangement.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content: (
      <>
        <p>
          The service, including its software, design, branding, content, and underlying technology, is owned by or
          licensed to The ABBA Initiative, OPC and protected by applicable intellectual property laws. These terms do
          not transfer ownership of the service or its underlying rights.
        </p>
      </>
    ),
  },
  {
    id: "feedback",
    title: "Feedback",
    content: (
      <>
        <p>
          If you share ideas, suggestions, or feedback, we may use them to improve the service without restriction or
          obligation to you, unless otherwise agreed in writing.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    content: (
      <>
        <p>
          Your use of the service is also governed by our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    content: (
      <>
        <p>
          YAHSHUA One is provided on an “as is” and “as available” basis to the fullest extent permitted by law. While
          we work hard to make the platform useful and dependable, we do not promise that it will be uninterrupted,
          error-free, or suitable for every specific use case without customer review and oversight.
        </p>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability",
    content: (
      <>
        <p>
          To the fullest extent permitted by law, The ABBA Initiative, OPC and its affiliates, officers, employees, and
          service providers will not be liable for indirect, incidental, special, consequential, exemplary, or punitive
          damages, or for loss of profits, revenue, data, goodwill, or business opportunity arising out of or related to
          the service.
        </p>
        <p>
          To the fullest extent permitted by law, total liability for claims arising out of or relating to the service
          will not exceed the amount paid by the customer for the relevant service during the twelve months preceding
          the event giving rise to the claim, or if no fees were paid, a reasonable nominal amount under applicable law.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnity",
    content: (
      <>
        <p>
          You agree to indemnify and hold harmless The ABBA Initiative, OPC from claims, losses, liabilities, damages,
          and expenses arising out of your misuse of the service, your violation of these terms, or your infringement of
          another party’s rights.
        </p>
      </>
    ),
  },
  {
    id: "termination",
    title: "Termination",
    content: (
      <>
        <p>
          We may suspend or terminate access if we reasonably believe the service is being misused, security is at risk,
          payment obligations are not met where applicable, or continued access would expose us or others to legal or
          operational harm.
        </p>
      </>
    ),
  },
  {
    id: "governing-terms-and-updates",
    title: "Governing terms and updates",
    content: (
      <>
        <p>
          We may update these Terms of Service from time to time. Continued use of the service after updates take effect
          means you accept the revised terms.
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
          For questions about these terms, contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or use our{" "}
          <Link href="/support">Support page</Link>.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      path="/terms"
      title="Terms of Service"
      effectiveDate={EFFECTIVE_DATE}
      introduction="These terms govern access to and use of the YAHSHUA One website, application, support channels, and related services."
      sections={sections}
    />
  );
}
