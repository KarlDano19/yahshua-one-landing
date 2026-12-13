import Link from "next/link";
import Subpage, { Questions } from "../components/Subpage";
import { demoUrl } from "@/lib/demo";
import { HRIS_FAQS } from "./questions";

const MODULES = [
  ["201 files", "Every employee record in one place, with the missing papers flagged."],
  ["Hiring", "Post jobs and screen every applicant in one list."],
  ["Leave and attendance", "Leave requests, attendance and time tracking, approved in one place."],
  ["DOLE reports", "The DOLE compliance reports your team would otherwise build by hand."],
  ["Performance reviews", "Run performance reviews without the email threads."],
  ["Works on a phone", "It runs in a mobile browser, so managers can approve from anywhere."],
] as const;

const FACTS = [
  ["Price", "Included with Payroll", "No extra charge on the ₱7,000 plan"],
  ["Trial", "30 days", "Free, with Payroll"],
  ["Where it runs", "Web and mobile browser", "Moving inside YAHSHUA One"],
] as const;

export default function HrisPage() {
  return (
    <Subpage path="/hris">
      <section className="container page-intro split">
        <header>
          <p className="runhead">YAHSHUA HRIS</p>
          <h1 className="display d-lg">
            Your people records, <em>included with Payroll.</em>
          </h1>
        </header>
        <div>
          <p className="lede">
            201 files, hiring, leave, attendance, DOLE reports and performance reviews, built for Philippine
            companies. It comes with YAHSHUA One Payroll at no extra charge.
          </p>
          <div className="actions">
            <a className="btn btn-ink" href={demoUrl("hris intro", "hris")} target="_blank" rel="noopener noreferrer">
              Book a free demo
            </a>
            <a className="textlink" href="https://www.yahshuahris.com" target="_blank" rel="noopener noreferrer">
              Sign in to YAHSHUA HRIS ↗
            </a>
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="covers-title">
        <div className="container">
          <h2 id="covers-title" className="display d-md">
            What it <em>covers.</em>
          </h2>
          <div className="modules" style={{ marginTop: 36 }}>
            {MODULES.map(([title, copy], i) => (
              <div key={title} className="module">
                <h3>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  {title}
                </h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--linen" aria-labelledby="fits-title">
        <div className="container split">
          <div>
            <h2 id="fits-title" className="display d-md">
              How it fits with <em>YAHSHUA One.</em>
            </h2>
          </div>
          <div>
            <p className="copy">
              Today YAHSHUA HRIS is its own web app, from the same team that builds YAHSHUA One. You sign in at
              yahshuahris.com. We&rsquo;re moving it inside YAHSHUA One, so your people and your payroll end up in one
              place.
            </p>
            <div className="ledger" style={{ marginTop: 28 }}>
              {FACTS.map(([label, value, note]) => (
                <div key={label} className="ledger-row">
                  <span>{label}</span>
                  <span>
                    <strong>{value}</strong>
                    <br />
                    <span className="small">{note}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="actions">
              <Link className="textlink" href="/payroll">
                See YAHSHUA One Payroll →
              </Link>
              <Link className="textlink" href="/pricing">
                See pricing →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Questions title="HRIS questions." items={HRIS_FAQS} />
    </Subpage>
  );
}
