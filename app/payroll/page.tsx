import Link from "next/link";
import Subpage, { Questions } from "../components/Subpage";
import CertificationsSection from "../components/CertificationsSection";
import { LoopClip } from "../components/home/craft";
import { questions } from "./questions";

const workflow = [
  {
    name: "handbook",
    title: "Check the rules for this cutoff.",
    copy: "Confirm each group’s pay schedule and review the handbook behind your settings. Check missing clock-outs, approved leave and overtime before computing pay.",
    label: "Pay schedule in the policy handbook",
  },
  {
    name: "payslip",
    title: "Follow gross pay to take-home pay.",
    copy: "Check earnings, allowances and deductions on an itemized payslip. Compare SSS, PhilHealth, Pag-IBIG and withholding tax against the payroll register.",
    label: "Employee payslip showing earnings, deductions and net pay",
  },
  {
    name: "reports",
    title: "Reconcile the payroll run.",
    copy: "Match the register to your bank disbursement file and contribution reports. Prepare the figures for BIR 1601-C and check each employee’s year-end 2316.",
    label: "Payroll reports and contribution summaries",
  },
  {
    name: "theo",
    title: "Trace a change with Theo AI.",
    copy: "Ask which rule changed a meal allowance or why overtime rose. Follow the sources back to the relevant settings and records before approving a correction.",
    label: "Theo reviewing a payroll formula",
  },
];

export default function PayrollPage() {
  return (
    <Subpage path="/payroll">
      <section className="container page-intro feature">
        <header>
          <p className="runhead">YAHSHUA One Payroll</p>
          <h1 className="display d-lg">
            From time logs to <em>take-home pay.</em>
          </h1>
          <p className="lede">
            Review attendance, compute deductions and release itemized payslips for your Philippine team. Start with
            payroll on its own or connect it to your books.
          </p>
          <div className="actions">
            <Link href="/pricing" className="btn btn-ink">
              See pricing
            </Link>
            <Link href="#features" className="textlink">
              Explore a cutoff ↓
            </Link>
          </div>
        </header>
        <figure>
          <video
            controls
            playsInline
            preload="none"
            className="film"
            src="/payroll-preview.mp4"
            poster="/ss-payroll.jpg"
            aria-label="YAHSHUA One Payroll walkthrough"
          />
          <figcaption className="small">Watch the payroll walkthrough · 10:36</figcaption>
        </figure>
      </section>
      <section id="features" className="section section--linen">
        <div className="container">
          <header className="section-head">
            <p className="runhead">The payroll workflow</p>
            <h2 className="display d-md">
              What to check <em>before payday.</em>
            </h2>
          </header>
          <ol className="payroll-steps">
            {workflow.map(({ name, title, copy, label }, index) => (
              <li key={name}>
                <LoopClip name={name} label={label} />
                <div>
                  <p className="runhead">
                    <span className="fig">0{index + 1} / 04</span>
                  </p>
                  <h3 className="display d-sm">{title}</h3>
                  <p className="copy">{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CertificationsSection />
      <Questions title="Payroll questions" items={questions} />
      <section className="section section--manila">
        <div className="container bookmark">
          <h2 className="display d-md">
            Walk through <em>your own cutoff.</em>
          </h2>
          <div className="actions">
            <a
              className="btn btn-ink"
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=web&utm_campaign=yahshuaone"
            >
              Book a walkthrough ↗
            </a>
            <Link href="/#business" className="textlink">
              See the full suite →
            </Link>
          </div>
        </div>
      </section>
    </Subpage>
  );
}
