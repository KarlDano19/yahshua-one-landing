"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "../Reveal";
import { RunHead } from "./craft";

type WorkflowKey = "hiring" | "payroll" | "books" | "analysis";

const WORKFLOWS: Record<
  WorkflowKey,
  {
    label: string;
    client: "Claude" | "ChatGPT";
    time: string;
    prompt: string;
    calls: { tool: string; meta: string }[];
    summaryTitle: string;
    lines: { k: string; v: string }[];
    action: string;
  }
> = {
  hiring: {
    label: "Hiring",
    client: "Claude",
    time: "Tue 9:42 PM",
    prompt:
      "Review our 14 applicants for Store Supervisor in Makati, shortlist the top 2, and draft a probationary offer for the best one.",
    calls: [
      { tool: "hris.list_applicants(role='Store Supervisor')", meta: "14 parsed" },
      { tool: "hris.rank_candidates(criteria=['retail_ph','pos'])", meta: "2 shortlisted" },
      { tool: "hris.draft_offer(candidate='Andrea Lim', salary=28000)", meta: "draft ready" },
    ],
    summaryTitle: "Probationary offer drafted",
    lines: [
      { k: "Top match", v: "Andrea Lim · 5 yrs retail ops" },
      { k: "Pay", v: "₱ 28,000.00 / mo + ₱ 2,000.00 rice" },
      { k: "Onboarding", v: "Asks for SSS, TIN, PhilHealth, Pag-IBIG" },
    ],
    action: "Send offer to Andrea",
  },
  payroll: {
    label: "Logs & Payroll",
    client: "ChatGPT",
    time: "Fri 11:08 PM",
    prompt:
      "Pakicheck yung May 1–15 attendance, flag lates or missing clock-outs, then gawa ka ng payroll draft with the usual deductions.",
    calls: [
      { tool: "attendance.audit_cutoff('2026-05-01','2026-05-15')", meta: "18 checked" },
      { tool: "payroll.compute_statutory(['SSS','PHIC','HDMF','WHT'])", meta: "TRAIN law" },
      { tool: "payroll.create_draft(cutoff='May 1–15')", meta: "18 staged" },
    ],
    summaryTitle: "May 1–15 payroll draft",
    lines: [
      { k: "Exceptions", v: "2 lates deducted · 1 OT approved" },
      { k: "Total net pay", v: "₱ 392,410.00 · 18 people" },
      { k: "For remittance", v: "₱ 61,840.00 BIR & statutory" },
    ],
    action: "Release 18 payslips",
  },
  books: {
    label: "Bookkeeping",
    client: "Claude",
    time: "Sun 8:15 PM",
    prompt:
      "Match this week’s BPI and GCash transactions against the supplier receipts I uploaded, tag the VAT, and prepare the journal entries.",
    calls: [
      { tool: "accounting.import_feed(['BPI-Biz','GCash'])", meta: "42 txns" },
      { tool: "accounting.match_receipts(vat_rate=0.12)", meta: "42 / 42" },
      { tool: "ledger.stage_journals(period='2026-06')", meta: "₱ 0.00 diff" },
    ],
    summaryTitle: "42 transactions reconciled",
    lines: [
      { k: "Input VAT", v: "₱ 18,420.50 for the VAT return" },
      { k: "Supplier bills", v: "₱ 153,504.16 across 6 accounts" },
      { k: "Audit trail", v: "Each entry linked to its receipt" },
    ],
    action: "Post 42 journal entries",
  },
  analysis: {
    label: "Analysis",
    client: "ChatGPT",
    time: "Mon 10:30 PM",
    prompt:
      "Compare Q2 net profit across our 3 branches, flag any costs that jumped, and show the cash left after setting aside payroll and tax.",
    calls: [
      { tool: "ledger.branch_pnl(quarter='2026-Q2')", meta: "3 branches" },
      { tool: "tax.forecast_dues(next_days=45)", meta: "1601-C, VAT" },
      { tool: "finance.cash_balance(buffer_months=2)", meta: "computed" },
    ],
    summaryTitle: "Q2 owner’s brief",
    lines: [
      { k: "Best branch", v: "Cebu IT Park · 24.8% net margin" },
      { k: "Cost alert", v: "Makati electricity +19% vs Q1" },
      { k: "Cash remaining", v: "₱ 320,000.00 after BIR & payroll" },
    ],
    action: "Export the brief",
  },
};

const ORDER: WorkflowKey[] = ["hiring", "payroll", "books", "analysis"];

export default function SmallBusinessAISection({ onGetStarted }: { onGetStarted: () => void }) {
  const [active, setActive] = useState<WorkflowKey>("payroll");
  const [approved, setApproved] = useState<Partial<Record<WorkflowKey, boolean>>>({});
  const w = WORKFLOWS[active];
  const isApproved = !!approved[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = ORDER[(i + dir + ORDER.length) % ORDER.length];
    setActive(next);
    document.getElementById(`ai-tab-${next}`)?.focus();
  };

  return (
    <section id="ai-owners" className="section section--night on-night" aria-labelledby="ai-title">
      <div className="container">
        <Reveal>
          <div className="section-head" style={{ marginBottom: 40 }}>
            <RunHead num="ii." disc={2}>
              Small Business AI
            </RunHead>
            <h2 id="ai-title" className="display d-lg">
              Run the business <em>from the chat you already use.</em>
            </h2>
            <p className="lede" style={{ color: "var(--on-night-muted)" }}>
              Connect Claude or ChatGPT to your YAHSHUA One apps. Ask in English or Taglish. Nothing posts until you
              approve.
            </p>
          </div>
        </Reveal>

        <div role="tablist" aria-label="What to hand off" className="uswitch">
          {ORDER.map((k, i) => (
            <button
              key={k}
              id={`ai-tab-${k}`}
              type="button"
              role="tab"
              aria-selected={active === k}
              aria-controls="ai-panel"
              tabIndex={active === k ? 0 : -1}
              className="uswitch__btn"
              onClick={() => setActive(k)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {WORKFLOWS[k].label}
            </button>
          ))}
        </div>

        <div id="ai-panel" role="tabpanel" aria-labelledby={`ai-tab-${active}`} className="studio">
          <div>
            <p className="prompt-label">
              You, in {w.client} · {w.time}
            </p>
            <p className="prompt" lang={active === "payroll" ? "fil" : undefined}>
              {w.prompt}
            </p>
            <figure className="editorial-photo">
              <Image
                src="/prototypes/people/cafe-laptop.jpg"
                alt="An owner working on a laptop at a café table at night"
                width={640}
                height={360}
                sizes="(max-width: 540px) 100vw, 440px"
              />
              <figcaption className="small">Review a draft before you approve it.</figcaption>
            </figure>
          </div>

          <div className="deskmat">
            <div key={active} className="receipt" aria-live="polite">
              <div className="receipt__head">
                <span>YAHSHUA ONE · PREVIEW</span>
                <span>via {w.client}</span>
              </div>
              <ol className="trace" aria-label="Actions run">
                {w.calls.map((c) => (
                  <li key={c.tool}>
                    <code>→ {c.tool}</code>
                    <span>✓ {c.meta}</span>
                  </li>
                ))}
              </ol>
              <p className="display" style={{ fontSize: 24, margin: "16px 0 6px", color: "var(--ink)" }}>
                {w.summaryTitle}
              </p>
              {w.lines.map((l) => (
                <div className="ledger-row" key={l.k} style={{ borderColor: "var(--line-strong)" }}>
                  <span className="small">{l.k}</span>
                  <span className="fig" style={{ fontSize: 13.5, whiteSpace: "normal" }}>
                    {l.v}
                  </span>
                </div>
              ))}
              <p className="small" style={{ margin: "14px 0 0" }}>
                Sample action · {w.action}
              </p>
              <button
                type="button"
                className="stamp approve"
                aria-pressed={isApproved}
                onClick={() => setApproved((a) => ({ ...a, [active]: !a[active] }))}
              >
                {isApproved ? "✓ Approved" : "◎ Approve"}
              </button>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, marginTop: 56 }}>
          <button type="button" className="btn btn-quiet" onClick={onGetStarted}>
            Get the connectors early
          </button>
          <span className="small" style={{ color: "var(--on-night-muted)" }}>
            Works with your existing Claude or ChatGPT account. Every action is logged.
          </span>
        </div>
      </div>
    </section>
  );
}
