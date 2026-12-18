import Link from "next/link";
import Subpage from "../components/Subpage";
import { demoUrl } from "@/lib/demo";
import CertificationsSection from "../components/CertificationsSection";

const products = [
  [
    "Payroll",
    "/#business",
    "A payroll team closes attendance. Finance can trace the withholding behind BIR Form 1601-C to each payslip.",
  ],
  [
    "HRIS",
    "/hris",
    "A new hire sends their papers online before Day 1. Their 201 file is complete by the first payday.",
  ],
  [
    "Your AI agent",
    "/#how",
    "A shop owner asks Claude or ChatGPT to flag missing clock-outs and draft payroll for review before payday.",
  ],
  [
    "Theo",
    "/#theo",
    "A manager asks why overtime changed. Theo points to the time records and payroll entries behind the answer.",
  ],
  [
    "Just for you",
    "/#individuals",
    "An employee gathers three payslips and a certificate of employment, then shares just those records through one expiring link.",
  ],
];

export default function AboutPage() {
  return (
    <Subpage path="/about">
      <section className="container page-intro feature">
        <header>
          <p className="runhead">About YAHSHUA One</p>
          <h1 className="display d-lg">
            17 years of building from <em>Cagayan de Oro.</em>
          </h1>
          <p className="lede">
            <a className="textlink" href="https://www.theabbainitiative.com/">
              The ABBA Initiative
            </a>{" "}
            has built payroll, HR and accounting software for Philippine
            businesses.
          </p>
          <p className="copy">
            A payslip matters to the person applying for a home loan as much as
            it does to the team running payroll. We built YAHSHUA One for both.
          </p>
        </header>
        <figure>
          <video
            className="film"
            controls
            playsInline
            preload="none"
            poster="/one-hero-poster.jpg"
            src="/y1-intro.mp4"
            aria-label="Introduction to YAHSHUA One"
          />
          <figcaption className="small">
            Watch the introduction to YAHSHUA One · 1:49
          </figcaption>
        </figure>
      </section>
      <section className="section section--linen">
        <div className="container split">
          <h2 className="display d-md">
            One record, <em>many uses.</em>
          </h2>
          <div className="directory">
            {products.map(([title, href, copy]) => (
              <Link key={href} href={href}>
                <h3>
                  {title} <span aria-hidden="true">→</span>
                </h3>
                <p className="copy">{copy}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CertificationsSection />
      <section className="section">
        <div className="container split">
          <h2 className="display d-md">
            Already with <em>YAHSHUA?</em>
          </h2>
          <div>
            <p className="copy">
              We continue to support{" "}
              <a className="textlink" href="https://www.yahshuapayroll.com">
                YAHSHUA Payroll
              </a>
              , our earlier payroll product. YAHSHUA HRIS, an app inside YAHSHUA One, also has its own site at{" "}
              <a className="textlink" href="https://www.yahshuahris.com">
                yahshuahris.com
              </a>
              . For a team to run your back office, visit{" "}
              <a className="textlink" href="https://www.yahshua-abba.com/">
                YAHSHUA Outsourcing Worldwide
              </a>
              .
            </p>
            <div className="actions">
              <a className="btn btn-ink" href={demoUrl("about", "about")} target="_blank" rel="noopener noreferrer">
                Book a free demo
              </a>
              <Link className="textlink" href="/pricing">
                Compare plans →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Subpage>
  );
}
