import type { Metadata } from "next";
import Link from "next/link";
import Subpage, { Questions } from "../../components/Subpage";
import { demoUrl } from "@/lib/demo";
import Calculator from "./Calculator";
import { getGuide } from "@/lib/guides";

const BASE_URL = "https://www.yahshua.one";
const URL = `${BASE_URL}/tools/13th-month-pay-calculator`;
const TITLE = "13th Month Pay Calculator Philippines 2026 (Matches DOLE Examples)";
const DESCRIPTION =
  "Free 13th month pay calculator for the Philippines, matching DOLE's worked examples, with the ₱90,000 tax-free ceiling and ten checks to run in your payroll software. Due December 24, 2026.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: URL,
    siteName: "YAHSHUA One",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/Blog/13th%20Month%20Pay.jpg", width: 1200, height: 628, alt: "13th month pay 2026" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/Blog/13th%20Month%20Pay.jpg"] },
};

const FAQS = [
  {
    q: "How is 13th month pay computed in the Philippines?",
    a: "Add up the basic salary the employee actually earned from January to December, then divide by 12. Unpaid leave, absences and lates lower the basic salary earned. Overtime, holiday and rest day premiums, night shift differential, and allowances that are not part of basic pay are left out.",
  },
  {
    q: "How do I check that my payroll software computes 13th month pay correctly?",
    a: "Enter DOLE's four worked examples from Labor Advisory No. 21 (2026) into a test company and compare the results to the centavo: ₱19,000.84, ₱10,000.00, ₱19,630.00 and ₱14,769.69. Then test a mid-year raise, a late hire, pay that is not basic salary, an employee on unpaid leave in December, and the ₱90,000 tax ceiling.",
  },
  {
    q: "When is the 13th month pay deadline in 2026?",
    a: "On or before Thursday, December 24, 2026. DOLE will not accept requests for exemption or deferment. December 24 is a special non-working day and December 25 is a regular holiday, so releasing by Wednesday, December 23 leaves a margin. Employers report compliance through the DOLE Online Compliance Portal by January 15, 2027.",
  },
  {
    q: "Who is entitled to 13th month pay?",
    a: "Rank-and-file employees in the private sector who worked at least one month in the calendar year, whatever their position, employment status or how they are paid.",
  },
  {
    q: "Does an employee who resigned get 13th month pay?",
    a: "Yes, a proportionate amount based on the basic salary earned up to the last day. DOLE's example is an employee who earned ₱177,236.28 and resigned in September, who is entitled to ₱14,769.69.",
  },
  {
    q: "Is 13th month pay taxable?",
    a: "13th month pay and other benefits such as a Christmas bonus or productivity incentive are tax-free up to ₱90,000 a year combined. Only the amount above ₱90,000 is taxable.",
  },
  {
    q: "Do commissions count toward 13th month pay?",
    a: "Not when they are not part of basic salary. DOLE's example is an employee with ₱235,560.04 in fixed wages and ₱30,000 in commissions, who is entitled to ₱19,630.00, the fixed wages divided by 12.",
  },
];

const COUNTS = [
  "Basic salary actually earned, month by month",
  "The new rate from the month a raise takes effect",
  "Piece-rate earnings, for piece-rate workers",
  "Allowances your company has made part of basic pay",
];
const LEFT_OUT = [
  "Overtime, holiday and rest day premiums",
  "Night shift differential",
  "Cash conversion of unused leave",
  "Allowances and commissions that aren't part of basic pay",
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "13th Month Pay Calculator",
      url: URL,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "PHP" },
      provider: { "@id": `${BASE_URL}/#organization` },
      inLanguage: "en-PH",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "13th month pay calculator", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

export default async function ThirteenthMonthPage() {
  const guide = await getGuide("13th-month-payroll-checks");
  return (
    <Subpage path="/tools/13th-month-pay-calculator">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <section className="container page-intro" style={{ paddingBottom: 0 }}>
        <p className="runhead">Free tool · 2026</p>
        <h1 className="display d-lg">
          13th month pay calculator, <em>to the centavo.</em>
        </h1>
        <p className="lede">
          Basic salary earned in 2026, divided by 12. Due on or before December 24, 2026. Enter it month by month, or
          check it against DOLE&rsquo;s own worked examples.
        </p>
      </section>

      <section className="section" aria-label="Calculator">
        <div className="container">
          <Calculator />
          <p className="small" style={{ marginTop: 28, maxWidth: "70ch" }}>
            An estimate for planning, not legal advice. Based on DOLE Labor Advisory No. 21, s. 2026, and Sec. 32(B)(7)(e)
            of the National Internal Revenue Code as amended by Republic Act No. 10963. Nothing you type leaves your
            browser.
          </p>
          <p className="small" style={{ marginTop: 10, maxWidth: "70ch" }}>
            Testing a whole payroll, not one employee? <a className="textlink" href="#checks">Go to the ten checks</a>.
          </p>
        </div>
      </section>

      <section className="section section--linen" aria-labelledby="counts-title">
        <div className="container split">
          <h2 id="counts-title" className="display d-md">
            What counts as <em>basic salary.</em>
          </h2>
          <div className="modules" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
            <div className="module">
              <h3>Counts</h3>
              <ul className="copy" style={{ paddingLeft: 18, margin: 0, display: "grid", gap: 6 }}>
                {COUNTS.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="module">
              <h3>Left out</h3>
              <ul className="copy" style={{ paddingLeft: 18, margin: 0, display: "grid", gap: 6 }}>
                {LEFT_OUT.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="checks" aria-labelledby="checks-title" style={{ scrollMarginTop: 80 }}>
        <div className="container">
          <h2 id="checks-title" className="display d-md">
            Checking a whole <em>payroll?</em> Run ten checks.
          </h2>
          <p className="lede" style={{ marginTop: 16, maxWidth: "62ch" }}>
            One employee is easy. A full register is where raises, late hires, resignations and unpaid December leave
            go wrong.
          </p>
          <div className="prose prose--guide" style={{ marginTop: 32 }} dangerouslySetInnerHTML={{ __html: guide.html }} />
          <aside className="post-cta">
            <h2>{guide.ctaHeading ?? "See it with your own payroll."}</h2>
            <p>{guide.ctaBody}</p>
            <div className="actions">
              <a
                className="btn btn-ink"
                href={demoUrl("13th month calculator", "tools")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a free demo ↗
              </a>
              <Link className="textlink" href="/payroll">
                See YAHSHUA One Payroll →
              </Link>
            </div>
          </aside>
          <section className="post-sources" aria-labelledby="checks-sources-title">
            <h2 id="checks-sources-title">Sources</h2>
            <ul>
              {guide.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
            <p>Written and reviewed by the YAHSHUA One editorial team, part of The ABBA Initiative (OPC).</p>
          </section>
        </div>
      </section>

      <Questions title="13th month questions." items={FAQS} />
    </Subpage>
  );
}
