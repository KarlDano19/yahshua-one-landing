import type { Metadata } from "next";
import Link from "next/link";
import Subpage, { Questions } from "../components/Subpage";

const BASE_URL = "https://www.yahshua.one";
const SUPPORT_EMAIL = "clientrelations@abba.works";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Need help with YAHSHUA One? Contact our support team, send a question or bug report, and find answers to common account, payroll, personal vault, billing, and privacy questions.",
  alternates: { canonical: `${BASE_URL}/support` },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: `${BASE_URL}/support`,
    siteName: "YAHSHUA One",
    title: "YAHSHUA One Support",
    description:
      "Need help with YAHSHUA One? Contact our support team and we’ll usually respond within 1–2 business days.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "YAHSHUA One Support" }],
  },
};

const faqs = [
  {
    q: "I can’t log in. What should I do?",
    a: "Double-check your email address and password, try your password reset flow if available, and contact support if you’re locked out or no reset email arrives.",
  },
  {
    q: "I think there’s a payroll or BIR issue. What should I include?",
    a: "Include your company, cutoff dates or form number, the report name and what looks wrong. Remove personal details from any screenshots.",
  },
  {
    q: "How do I connect Claude or ChatGPT to my business workspace?",
    a: "Tell us which account you use and the workflow you want to try. Our team can help you check availability and set up access.",
  },
  {
    q: "How do I request account deletion?",
    a: "Email support with your account email address, company name (if applicable), and deletion request. We verify account ownership before processing.",
  },
  {
    q: "How do I report a bug?",
    a: "Share the steps you took, what you expected to happen, what actually happened, screenshots if available, and your device/browser.",
  },
];

const fields = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Reply email", autoComplete: "email" },
  { name: "company", label: "Company (optional)", autoComplete: "organization" },
  { name: "subject", label: "Subject", autoComplete: "off" },
];

export default function SupportPage() {
  return (
    <Subpage path="/support">
      <section className="container page-intro split">
        <header>
          <p className="runhead">YAHSHUA One Support</p>
          <h1 className="display d-lg">
            How can <em>we help?</em>
          </h1>
          <p className="lede">
            Tell our Philippine team what happened and where you got stuck. We usually reply within 1–2 business days.
          </p>
          <div className="contact">
            <h2>Prefer to write directly?</h2>
            <a className="textlink" href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
            <p className="small">If your email app doesn’t open, copy this address into your usual inbox.</p>
          </div>
          <p className="small">Using YAHSHUA Payroll, the older product? Say so in your message and include your company name.</p>
          <div className="actions">
            <Link className="textlink" href="/privacy">
              Privacy policy
            </Link>
            <Link className="textlink" href="/terms">
              Terms of service
            </Link>
          </div>
        </header>

        <form
          className="sheet formsheet"
          action={`mailto:${SUPPORT_EMAIL}`}
          method="post"
          encType="text/plain"
          aria-labelledby="draft-title"
          aria-describedby="draft-help"
        >
          <h2 id="draft-title" className="display d-sm">
            Draft a support email
          </h2>
          <p className="small" id="draft-help">
            This form opens a draft in your email app. Review it there and press Send to contact us.
          </p>
          {fields.map(({ name, label, autoComplete }) => (
            <div className="field" key={name}>
              <label htmlFor={`support-${name}`}>{label}</label>
              <input
                id={`support-${name}`}
                name={name}
                type={name === "email" ? "email" : "text"}
                autoComplete={autoComplete}
                required={name !== "company"}
              />
            </div>
          ))}
          <div className="field">
            <label htmlFor="topic">Issue type</label>
            <select id="topic" name="issueType" defaultValue="" required>
              <option value="" disabled>
                Select a topic
              </option>
              <option>Login or access</option>
              <option>Payroll, HRIS, accounting or BIR</option>
              <option>Claude, ChatGPT or Theo AI</option>
              <option>Personal records folder</option>
              <option>Billing</option>
              <option>Bug report</option>
              <option>Other</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={4} required aria-describedby="privacy-help" />
            <p className="small" id="privacy-help">
              Leave out passwords, government IDs and private payroll details.
            </p>
          </div>
          <div className="actions">
            <button type="submit" className="btn btn-ink">
              Open email app ↗
            </button>
          </div>
        </form>
      </section>
      <Questions title="Common questions" items={faqs} />
    </Subpage>
  );
}
