"use client";

import { useState } from "react";
import { Reveal } from "../Reveal";
import { LoopClip, RunHead } from "./craft";

type Mode = "business" | "personal";
type Segment = string | { fn: number } | { code: string };
type Source = { ref: string; title: string; excerpt: string };
type QA = { q: string; a: Segment[]; sources: Source[] };

const THEO: Record<Mode, QA[]> = {
  business: [
    {
      q: "Draft a formula for a ₱100 daily meal allowance. How long will our budget last?",
      a: [
        "Pay it per day present: ",
        { code: "MEAL_ALLOWANCE = 100 × DAYS_PRESENT" },
        ".",
        { fn: 1 },
        " Your meal budget is ₱8,000 a year per employee,",
        { fn: 2 },
        " which covers 80 days at ₱100 a day.",
        " Your policy calls for a manager’s approval before you exceed the budget.",
        { fn: 3 },
      ],
      sources: [
        {
          ref: "Timekeeping rules · days_present",
          title: "Days present",
          excerpt: "Counts days with a complete clock-in and clock-out. Holidays not worked are excluded.",
        },
        {
          ref: "Allowance budget · 2026",
          title: "Meal allowance budget",
          excerpt: "Annual budget for meals per employee is ₱8,000.00.",
        },
        {
          ref: "Staff handbook · allowances",
          title: "Budget exceptions",
          excerpt: "Obtain manager approval before spending above the annual allowance budget.",
        },
      ],
    },
    {
      q: "What should I check before proposing a dividend?",
      a: [
        "Retained earnings stand at ₱4,820,000",
        { fn: 1 },
        " and you need ₱1,150,000 set aside for the June 1601-C, quarterly VAT and two payroll runs.",
        { fn: 2 },
        " Check the proposed payment against the 1.4× debt-service coverage required by your BPI loan.",
        { fn: 3 },
      ],
      sources: [
        {
          ref: "Balance sheet · Q2 2026",
          title: "Retained earnings",
          excerpt: "Retained earnings, end of May: ₱ 4,820,000.00.",
        },
        {
          ref: "Tax & payroll calendar",
          title: "Cash you must keep",
          excerpt: "1601-C, VAT and two payroll runs due within 45 days: ₱ 1,150,000.00.",
        },
        {
          ref: "BPI term loan · covenant note",
          title: "Debt-service cover",
          excerpt: "Borrower to maintain a debt-service coverage ratio of at least 1.4×.",
        },
      ],
    },
    {
      q: "Why did overtime and holiday pay rise in May?",
      a: [
        "Overtime and holiday pay rose 28% to ₱46,800.",
        { fn: 1 },
        " Most of it, ₱29,400, is the double rate for six warehouse staff who worked on Labor Day, May 1,",
        { fn: 2 },
        " a regular holiday that pays 200% of the daily rate.",
        { fn: 3 },
      ],
      sources: [
        {
          ref: "Payroll register · May 2026",
          title: "Overtime total",
          excerpt: "Overtime and holiday premium, May: ₱ 46,800.00 (April: ₱ 36,560.00).",
        },
        {
          ref: "Attendance · May 1–15",
          title: "Who worked May 1",
          excerpt: "6 warehouse staff clocked in on May 1. Holiday premium: ₱ 29,400.00.",
        },
        {
          ref: "Holiday rules · DOLE",
          title: "Regular holiday pay",
          excerpt: "Work on a regular holiday is paid 200% of the daily rate for the first 8 hours.",
        },
      ],
    },
  ],
  personal: [
    {
      q: "What am I missing for a BPI housing loan?",
      a: [
        "Just one paper. Your folder already has your 2316,",
        { fn: 1 },
        " your last three payslips and your COE.",
        { fn: 2 },
        " Your saved checklist also includes proof of billing,",
        { fn: 3 },
        " so add your latest utility bill and confirm the current requirements with the bank.",
      ],
      sources: [
        { ref: "Folder · Work", title: "BIR 2316, FY 2025", excerpt: "Uploaded by your employer, Jan 2026." },
        {
          ref: "Folder · Work",
          title: "Payslips and COE",
          excerpt: "Apr 16 – May 31 payslips; Certificate of Employment issued May 2026.",
        },
        {
          ref: "BPI housing loan checklist",
          title: "Proof of billing",
          excerpt: "Latest utility bill under your name or your current address.",
        },
      ],
    },
    {
      q: "How much SSS and Pag-IBIG have I paid this year?",
      a: [
        "From January to June 2026, across 12 payslips,",
        { fn: 1 },
        " your share comes to ₱6,750 for SSS",
        { fn: 2 },
        " and ₱1,200 for Pag-IBIG. Both match what your employer remitted.",
        { fn: 3 },
      ],
      sources: [
        { ref: "Folder · Payslips", title: "Jan–Jun 2026 payslips", excerpt: "12 semi-monthly payslips on file." },
        { ref: "SSS contributions", title: "Employee share", excerpt: "₱ 1,125.00 a month × 6 months = ₱ 6,750.00." },
        {
          ref: "Pag-IBIG contributions",
          title: "Remittance check",
          excerpt: "₱ 200.00 a month × 6 months = ₱ 1,200.00. All months posted.",
        },
      ],
    },
  ],
};

export default function TheoSection({ onGetStarted }: { onGetStarted: () => void }) {
  const [mode, setMode] = useState<Mode>("business");
  const [qIndex, setQIndex] = useState(0);
  const [activeFn, setActiveFn] = useState(1);
  const item = THEO[mode][qIndex] ?? THEO[mode][0];

  const switchMode = (m: Mode) => {
    setMode(m);
    setQIndex(0);
    setActiveFn(1);
  };
  const pickQ = (i: number) => {
    setQIndex(i);
    setActiveFn(1);
  };

  return (
    <section id="theo" className="section section--paper" aria-labelledby="theo-title">
      <div className="container">
        <Reveal>
          <div className="section-head" style={{ marginBottom: 32 }}>
            <RunHead num="iv." disc={4}>
              Theo AI
            </RunHead>
            <h2 id="theo-title" className="display d-lg">
              Ask Theo. <em>It shows its work.</em>
            </h2>
            <p className="lede">
              Choose a sample question, then select a footnote to check the payroll entry, policy or personal record
              behind the answer.
            </p>
          </div>
        </Reveal>

        <div role="tablist" aria-label="Ask about" className="uswitch" style={{ maxWidth: 260 }}>
          {(["business", "personal"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              id={`theo-tab-${m}`}
              tabIndex={mode === m ? 0 : -1}
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                event.preventDefault();
                const next = m === "business" ? "personal" : "business";
                switchMode(next);
                document.getElementById(`theo-tab-${next}`)?.focus();
              }}
              aria-selected={mode === m}
              aria-controls="theo-panel"
              className="uswitch__btn"
              onClick={() => switchMode(m)}
            >
              {m === "business" ? "Business" : "Personal"}
            </button>
          ))}
        </div>

        <div id="theo-panel" role="tabpanel" aria-labelledby={`theo-tab-${mode}`} className="theo">
          <div>
            <ul className="questions" aria-label="Questions">
              {THEO[mode].map((qa, i) => (
                <li key={qa.q}>
                  <button type="button" className="question" aria-pressed={i === qIndex} onClick={() => pickQ(i)}>
                    {qa.q}
                  </button>
                </li>
              ))}
            </ul>

            <article className="sheet notebook" key={item.q} aria-live="polite">
              <p className="notebook__q">“{item.q}”</p>
              <p className="notebook__a">
                {item.a.map((seg, i) =>
                  typeof seg === "string" ? (
                    <span key={i}>{seg}</span>
                  ) : "code" in seg ? (
                    <code key={i}>{seg.code}</code>
                  ) : (
                    <button
                      key={i}
                      type="button"
                      className="fn"
                      aria-pressed={activeFn === seg.fn}
                      aria-controls={`theo-src-${seg.fn}`}
                      aria-label={`Source ${seg.fn}: ${item.sources[seg.fn - 1].title}`}
                      onClick={() => {
                        setActiveFn(seg.fn);
                        document.getElementById(`theo-src-${seg.fn}`)?.scrollIntoView({ block: "nearest" });
                      }}
                    >
                      {seg.fn}
                    </button>
                  ),
                )}
              </p>
            </article>
          </div>

          <aside aria-label="Sources">
            <p className="runhead" style={{ marginBottom: 12 }}>
              Sources Theo read
            </p>
            <ol className="sources">
              {item.sources.map((s, i) => (
                <li key={s.ref + i} id={`theo-src-${i + 1}`} className="source" data-active={activeFn === i + 1}>
                  <span className="source__ref">
                    {i + 1} · {s.ref}
                  </span>
                  <p className="source__title">{s.title}</p>
                  <p className="source__excerpt">{s.excerpt}</p>
                </li>
              ))}
            </ol>
            <div style={{ marginTop: 28 }}>
              <LoopClip
                name="theo"
                label="Theo in YAHSHUA One answering a question about the meal allowance and the de minimis cap"
              />
              <p className="small" style={{ marginTop: 12 }}>
                Theo in YAHSHUA One · Payroll formulas
              </p>
            </div>
          </aside>
        </div>

        <div style={{ marginTop: 48 }}>
          <button type="button" className="btn btn-ink" onClick={onGetStarted}>
            Ask Theo with your own records
          </button>
        </div>
      </div>
    </section>
  );
}
