"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Reveal } from "../Reveal";
import { LoopClip, RunHead } from "./craft";

type StageKey = "attendance" | "payroll" | "books" | "bir";

const STAGES: { key: StageKey; num: string; title: string; desc: string }[] = [
  {
    key: "attendance",
    num: "01",
    title: "Attendance",
    desc: "Time logs, holidays and approved overtime for the cutoff.",
  },
  { key: "payroll", num: "02", title: "Payroll", desc: "The same days become pay, contributions and tax." },
  { key: "books", num: "03", title: "Books", desc: "The run posts itself as one balanced journal entry." },
  { key: "bir", num: "04", title: "BIR", desc: "Trace payroll withholding to 1601-C and review other returns." },
];

const MODULES = [
  {
    name: "orgchart",
    title: "HRIS",
    code: "201 files",
    copy: "Every employee’s 201 file, position and reporting line, kept in a live org chart that payroll reads from.",
    label: "Organization chart in YAHSHUA One, showing departments, sections and units",
  },
  {
    name: "payslip",
    title: "Payroll",
    code: "semi-monthly",
    copy: "SSS, PhilHealth, Pag-IBIG and TRAIN-law withholding computed for each cutoff, with a payslip people can actually read.",
    label: "A payslip in YAHSHUA One showing net pay of ₱14,705.62 and its breakdown",
  },
  {
    name: "reports",
    title: "Accounting",
    code: "JE · GL",
    copy: "Payroll, purchases and sales post to one general ledger, with reports you can trace back to the source document.",
    label: "Reports in YAHSHUA One, including a government contributions summary",
  },
  {
    name: "handbook",
    title: "Tax compliance",
    code: "1601-C · 2316",
    copy: "A plain-language policy handbook where every rule links to the setting behind it, so filings match the way you pay.",
    label: "The policy handbook in YAHSHUA One, explaining the pay schedule",
  },
];

function SheetHead({ title, meta }: { title: React.ReactNode; meta: React.ReactNode }) {
  return (
    <div className="slip-head" style={{ marginBottom: 6 }}>
      <span className="slip-title" style={{ fontSize: 22 }}>
        {title}
      </span>
      <span className="slip-meta">{meta}</span>
    </div>
  );
}

function AttendanceSheet() {
  const rows = [
    ["Fri, May 1", "Labor Day", "—", "Holiday, paid"],
    ["Mon, May 4", "08:02", "17:04", "8.0 h"],
    ["Tue, May 5", "07:58", "17:01", "8.0 h"],
    ["Tue, May 12", "08:00", "20:15", "8.0 h + OT"],
    ["Fri, May 15", "07:55", "17:02", "8.0 h"],
  ];
  return (
    <>
      <SheetHead title="Daily time record" meta="Lara Pacheco · EMP-0142" />
      <table className="dtr">
        <caption className="sr-only">Attendance for May 1 to 15, 2026</caption>
        <thead>
          <tr>
            <th className="ledger-head">Date</th>
            <th className="ledger-head">In</th>
            <th className="ledger-head">Out</th>
            <th className="ledger-head">Credited</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([d, i, o, h]) => (
            <tr key={d}>
              <td>{d}</td>
              <td className="fig">{i}</td>
              <td className="fig">{o}</td>
              <td className="fig">{h}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small" style={{ margin: "14px 0 0" }}>
        Showing 5 of 11 days. <span className="fig">10</span> days worked · <span className="fig">1</span> regular
        holiday · <span className="fig">0</span> lates · overtime approved May 12.
      </p>
      <div style={{ marginTop: 18 }}>
        <span className="stamp stamp--sage">✓ Cutoff locked</span>
      </div>
    </>
  );
}

function PayrollSheet() {
  const earn = [
    ["Basic pay", "41,500.00"],
    ["Overtime · regular day", "2,000.00"],
    ["Rice subsidy · de minimis", "1,000.00"],
  ];
  const ded = [
    ["SSS", "875.00"],
    ["PhilHealth", "1,037.50"],
    ["Pag-IBIG", "100.00"],
    ["Withholding tax", "3,505.90"],
    ["HMO dependent", "301.60"],
  ];
  return (
    <>
      <SheetHead title="Payslip · Lara Pacheco" meta="May 1–15, 2026" />
      <div className="payslip-cols">
        <div>
          <p className="ledger-head" style={{ margin: "10px 0 2px" }}>
            Earnings
          </p>
          {earn.map(([k, v]) => (
            <div className="ledger-row" key={k}>
              <span className="small">{k}</span>
              <span className="fig">{v}</span>
            </div>
          ))}
          <div className="ledger-row" style={{ fontWeight: 600 }}>
            <span style={{ fontSize: 14 }}>Gross</span>
            <span className="fig">₱ 44,500.00</span>
          </div>
        </div>
        <div>
          <p className="ledger-head" style={{ margin: "10px 0 2px" }}>
            Deductions
          </p>
          {ded.map(([k, v]) => (
            <div className="ledger-row" key={k}>
              <span className="small">{k}</span>
              <span className="fig">{v}</span>
            </div>
          ))}
          <div className="ledger-row" style={{ fontWeight: 600 }}>
            <span style={{ fontSize: 14 }}>Total</span>
            <span className="fig">₱ 5,820.00</span>
          </div>
        </div>
      </div>
      <div className="ledger-total" style={{ marginTop: 16 }}>
        <span>Net pay</span>
        <span className="fig" style={{ fontSize: 19 }}>
          ₱ 38,680.00
        </span>
      </div>
      <div style={{ marginTop: 18, display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
        <span className="stamp stamp--accent">✓ Released May 15</span>
        <span className="small">One of 16 payslips · run total ₱ 614,280.50 net</span>
      </div>
    </>
  );
}

function BooksSheet() {
  const lines: [string, string, string][] = [
    ["Salaries & wages expense", "712,400.00", ""],
    ["Withholding tax payable", "", "61,842.30"],
    ["SSS payable", "", "14,000.00"],
    ["PhilHealth payable", "", "14,960.00"],
    ["Pag-IBIG payable", "", "1,600.00"],
    ["HMO payable", "", "5,717.20"],
    ["Cash in bank · BPI payroll", "", "614,280.50"],
  ];
  return (
    <>
      <SheetHead title={<span className="formcode">JE-0419</span>} meta="Posted May 15, 2026" />
      <p className="small" style={{ margin: "4px 0 8px" }}>
        Payroll, May 1–15 cutoff · auto-posted from the payroll run
      </p>
      <table className="dtr">
        <caption className="sr-only">Journal entry JE-0419</caption>
        <thead>
          <tr>
            <th className="ledger-head">Account</th>
            <th className="ledger-head">Debit</th>
            <th className="ledger-head">Credit</th>
          </tr>
        </thead>
        <tbody>
          {lines.map(([a, d, c]) => (
            <tr key={a}>
              <td className={c ? "credit" : undefined}>{a}</td>
              <td className="fig">{d}</td>
              <td className="fig">{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ledger-total" style={{ marginTop: 2 }}>
        <span>Balanced</span>
        <span className="fig">₱ 712,400.00 each</span>
      </div>
    </>
  );
}

function BirSheet() {
  return (
    <>
      <SheetHead title="BIR returns" meta="from the same ledger" />
      <ul className="filings">
        <li className="filing">
          <span className="formcode">1601-C</span>
          <span>
            <span style={{ display: "block" }}>Withholding on compensation · May 2026</span>
            <span className="small">
              <span className="fig">₱ 123,684.60</span> · Lara’s share <span className="fig">₱ 7,011.80</span> · filed
              Jun 9
            </span>
          </span>
          <span className="stamp stamp--sage">✓ Filed 1601-C</span>
        </li>
        <li className="filing">
          <span className="formcode">2550Q</span>
          <span>
            <span style={{ display: "block" }}>Quarterly VAT return · Q2 2026</span>
            <span className="small">
              <span className="fig">₱ 41,208.75</span> payable · waiting for your review
            </span>
          </span>
          <span className="stamp stamp--ochre">◐ Draft ready 2550Q</span>
        </li>
        <li className="filing">
          <span className="formcode">1701Q</span>
          <span>
            <span style={{ display: "block" }}>Quarterly income tax · Q2 2026</span>
            <span className="small">Pulling June entries as they post</span>
          </span>
          <span className="stamp stamp--accent">↻ Syncing 1701Q</span>
        </li>
      </ul>
    </>
  );
}

const SHEETS: Record<StageKey, () => React.ReactElement> = {
  attendance: AttendanceSheet,
  payroll: PayrollSheet,
  books: BooksSheet,
  bir: BirSheet,
};

export default function BusinessSuiteSection({ onGetStarted }: { onGetStarted: () => void }) {
  const [active, setActive] = useState<StageKey>("attendance");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIdx = STAGES.findIndex((s) => s.key === active);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const dir =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + STAGES.length) % STAGES.length;
    setActive(STAGES[next].key);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="business" className="section section--paper" aria-labelledby="business-title">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <RunHead num="i." disc={1}>
              Business Enterprise
            </RunHead>
            <h2 id="business-title" className="display d-lg">
              Payroll, people, books and BIR, <em>kept in one ledger.</em>
            </h2>
            <p className="lede">
              Follow one employee through one cutoff. Lara’s time logs become her payslip, the payslip becomes a journal
              entry, and the withholding flows into BIR Form 1601-C. The same ledger holds sales and purchases for the
              quarterly VAT return.
            </p>
          </div>
        </Reveal>

        <div className="stages">
          <div style={{ position: "relative" }}>
            <div role="tablist" aria-label="Month-end stages" aria-orientation="vertical" className="stages__list">
              {STAGES.map((s, i) => (
                <button
                  key={s.key}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`stage-tab-${s.key}`}
                  aria-selected={active === s.key}
                  aria-controls="stage-panel"
                  tabIndex={active === s.key ? 0 : -1}
                  className="stage-btn"
                  onClick={() => setActive(s.key)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  <span className="stage-btn__num">{s.num}</span>
                  <span className="stage-btn__title">{s.title}</span>
                  <span className="stage-btn__desc">{s.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="stack" id="stage-panel" role="tabpanel" tabIndex={0} aria-labelledby={`stage-tab-${active}`}>
            {STAGES.map((s, i) => {
              const pos = (i - activeIdx + STAGES.length) % STAGES.length;
              const Content = SHEETS[s.key];
              return (
                <div
                  key={s.key}
                  className="sheet stack__sheet"
                  data-pos={pos}
                  aria-hidden={pos !== 0}
                  onClick={pos !== 0 ? () => setActive(s.key) : undefined}
                >
                  <Content />
                </div>
              );
            })}
          </div>
        </div>

        <div className="modules">
          {MODULES.map((m, i) => (
            <Reveal key={m.name} delay={i * 60}>
              <article className="module">
                <LoopClip name={m.name} label={m.label} />
                <h3>
                  {m.title} <span className="mono">{m.code}</span>
                </h3>
                <p>{m.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, marginTop: 56 }}>
          <button type="button" className="btn btn-ink" onClick={onGetStarted}>
            Book a walkthrough
          </button>
          <Link href="/payroll" className="textlink">
            Start with payroll on its own{" "}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
