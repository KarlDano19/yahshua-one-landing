"use client";

import { useMemo, useState } from "react";
import c from "./calc.module.css";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const TAX_FREE = 90_000;

// DOLE Labor Advisory No. 21, s. 2026, worked examples (basic salary earned in the year).
const DOLE_EXAMPLES = [
  { label: "Unpaid leave", total: "228,010.04", answer: "₱19,000.84" },
  { label: "Piece rate", total: "120,000.00", answer: "₱10,000.00" },
  { label: "With commissions", total: "235,560.04", answer: "₱19,630.00" },
  { label: "Resigned in September", total: "177,236.28", answer: "₱14,769.69" },
];

const toNumber = (v: string) => {
  const n = Number(v.replace(/[,₱\s]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
};
// Work in centavos so ₱228,010.04 ÷ 12 rounds the way DOLE shows it.
const centavos = (n: number) => Math.round(n * 100);
const peso = (cents: number) =>
  `₱${(cents / 100).toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function fill(salary: string, first: number, last: number) {
  return MONTHS.map((_, i) => (i >= first && i <= last ? salary : ""));
}

export default function Calculator() {
  const [mode, setMode] = useState<"months" | "total">("months");
  const [salary, setSalary] = useState("20,000");
  const [first, setFirst] = useState(0);
  const [last, setLast] = useState(11);
  const [rows, setRows] = useState(() => fill("20,000", 0, 11));
  const [total, setTotal] = useState("228,010.04");
  const [preset, setPreset] = useState<number | null>(0);
  const [bonus, setBonus] = useState("");

  const refill = (s: string, f: number, l: number) => setRows(fill(s, f, l));

  const earnedCents = useMemo(
    () =>
      mode === "months"
        ? rows.reduce((sum, r) => sum + centavos(toNumber(r)), 0)
        : centavos(toNumber(total)),
    [mode, rows, total],
  );
  const thirteenth = Math.round(earnedCents / 12);
  const benefits = thirteenth + centavos(toNumber(bonus));
  const taxable = Math.max(0, benefits - TAX_FREE * 100);

  return (
    <div className={c.calc}>
      <div className={c.inputs}>
        <div className="uswitch" role="tablist" aria-label="How to enter pay">
          <button
            type="button"
            role="tab"
            className="uswitch__btn"
            aria-selected={mode === "months"}
            onClick={() => setMode("months")}
          >
            Month by month
          </button>
          <button
            type="button"
            role="tab"
            className="uswitch__btn"
            aria-selected={mode === "total"}
            onClick={() => setMode("total")}
          >
            I know the year&rsquo;s total
          </button>
        </div>

        {mode === "months" ? (
          <div role="tabpanel">
            <div className={c.row3}>
              <label className={c.field}>
                <span>Monthly basic salary</span>
                <span className={c.money}>
                  <span aria-hidden="true">₱</span>
                  <input
                    inputMode="decimal"
                    value={salary}
                    onChange={(e) => {
                      setSalary(e.target.value);
                      refill(e.target.value, first, last);
                    }}
                  />
                </span>
              </label>
              <label className={c.field}>
                <span>First month worked</span>
                <select
                  value={first}
                  onChange={(e) => {
                    const f = Number(e.target.value);
                    const l = Math.max(f, last);
                    setFirst(f);
                    setLast(l);
                    refill(salary, f, l);
                  }}
                >
                  {MONTHS.map((m, i) => (
                    <option key={m} value={i}>
                      {m} 2026
                    </option>
                  ))}
                </select>
              </label>
              <label className={c.field}>
                <span>Last month worked</span>
                <select
                  value={last}
                  onChange={(e) => {
                    const l = Number(e.target.value);
                    const f = Math.min(first, l);
                    setFirst(f);
                    setLast(l);
                    refill(salary, f, l);
                  }}
                >
                  {MONTHS.map((m, i) => (
                    <option key={m} value={i}>
                      {m} 2026
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className={c.hint}>
              Now adjust any month. Lower it for unpaid leave, absences or lates, or enter the new rate after a raise.
            </p>
            <div className={c.months}>
              {MONTHS.map((m, i) => (
                <label key={m} className={c.month}>
                  <span>{m}</span>
                  <input
                    inputMode="decimal"
                    value={rows[i]}
                    placeholder="0"
                    aria-label={`Basic salary earned in ${m} 2026`}
                    onChange={(e) => setRows(rows.map((r, j) => (j === i ? e.target.value : r)))}
                  />
                </label>
              ))}
            </div>
          </div>
        ) : (
          <div role="tabpanel">
            <label className={c.field}>
              <span>Basic salary earned in 2026</span>
              <span className={c.money}>
                <span aria-hidden="true">₱</span>
                <input
                  inputMode="decimal"
                  value={total}
                  onChange={(e) => {
                    setTotal(e.target.value);
                    setPreset(null);
                  }}
                />
              </span>
            </label>
            <p className={c.hint}>Or check us against DOLE&rsquo;s own worked examples:</p>
            <div className="presets" style={{ marginTop: 8 }}>
              {DOLE_EXAMPLES.map((ex, i) => (
                <button
                  key={ex.label}
                  type="button"
                  className="preset"
                  aria-pressed={preset === i}
                  onClick={() => {
                    setTotal(ex.total);
                    setPreset(i);
                  }}
                >
                  {ex.label}
                </button>
              ))}
            </div>
            {preset !== null && (
              <p className={c.hint}>
                DOLE&rsquo;s answer for this example: <strong className="fig">{DOLE_EXAMPLES[preset].answer}</strong>
              </p>
            )}
          </div>
        )}

        <label className={c.field} style={{ marginTop: 18 }}>
          <span>
            Other bonuses this year <span className={c.opt}>(optional, for the tax check)</span>
          </span>
          <span className={c.money}>
            <span aria-hidden="true">₱</span>
            <input inputMode="decimal" value={bonus} placeholder="0.00" onChange={(e) => setBonus(e.target.value)} />
          </span>
        </label>
      </div>

      <aside className={c.result} aria-live="polite">
        <p className={c.resultLabel}>13th month pay</p>
        <p className={c.big}>{peso(thirteenth)}</p>
        <div className={c.trace}>
          <div className="ledger-row">
            <span>Basic salary earned</span>
            <span className="fig">{peso(earnedCents)}</span>
          </div>
          <div className="ledger-row">
            <span>Divided by</span>
            <span className="fig">12</span>
          </div>
          <div className="ledger-row">
            <span>Plus other bonuses</span>
            <span className="fig">{peso(centavos(toNumber(bonus)))}</span>
          </div>
          <div className="ledger-row">
            <span>Tax-free ceiling</span>
            <span className="fig">₱90,000.00</span>
          </div>
          <div className="ledger-total">
            <span>Taxable excess</span>
            <span className="fig">{peso(taxable)}</span>
          </div>
        </div>
        <p className={c.due}>Due on or before Thursday, December 24, 2026.</p>
      </aside>
    </div>
  );
}
