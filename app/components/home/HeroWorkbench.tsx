"use client";

import { useState } from "react";
import { CloseButton, DialogShell } from "../GetStartedModal";

type SheetKey = "folder" | "payslip" | "bir";

const SHEET_LABELS: Record<SheetKey, string> = {
  folder: "Payroll register folder",
  payslip: "Lara Pacheco’s payslip",
  bir: "BIR 1601-C worksheet",
};

function Sheet({
  id,
  order,
  onFront,
  className,
  children,
}: {
  id: SheetKey;
  order: SheetKey[];
  onFront: (k: SheetKey) => void;
  className: string;
  children: React.ReactNode;
}) {
  const rank = order.indexOf(id); // 0 = back
  const isFront = rank === order.length - 1;
  return (
    <div
      data-front={isFront}
      className={`collage__sheet ${className}`}
      style={{
        zIndex: rank + 1,
      }}
    >
      {children}
      <button
        type="button"
        className="sheet-select"
        aria-label={SHEET_LABELS[id]}
        aria-pressed={isFront}
        onClick={() => onFront(id)}
      />
    </div>
  );
}

export default function HeroWorkbench({ onGetStarted }: { onGetStarted: () => void }) {
  const [order, setOrder] = useState<SheetKey[]>(["folder", "bir", "payslip"]);
  const [filmOpen, setFilmOpen] = useState(false);

  const bringToFront = (k: SheetKey) => setOrder((o) => [...o.filter((x) => x !== k), k]);

  return (
    <section className="hero section--paper" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div>
          <p className="runhead">Built for Philippine businesses and individuals</p>
          <h1 id="hero-title" className="display d-xl">
            Your whole back office, <em>on one page.</em>
          </h1>
          <p className="lede hero__lede">
            Run HR, payroll, accounting and BIR filing together. Connect Claude or ChatGPT to help with the work. Keep
            your own payslips and IDs in a personal vault, and ask Theo to trace any figure to its source.
          </p>
          <div className="hero__ctas">
            <button type="button" className="btn btn-ink btn-lg" onClick={onGetStarted}>
              Get early access
            </button>
            <button type="button" className="btn btn-quiet btn-lg" onClick={() => setFilmOpen(true)}>
              <span aria-hidden="true">▶</span> Watch the film{" "}
              <span className="fig" style={{ color: "var(--muted)" }}>
                · 1:49
              </span>
            </button>
          </div>
          <ul className="hero__facts">
            <li>BIR registered</li>
            <li>SSS · PhilHealth · Pag-IBIG built in</li>
          </ul>
        </div>

        {/* The open ledger: three overlapping sheets from the same cutoff */}
        <div className="workbench">
          <div
            className="collage"
            role="group"
            aria-label="Sample records from the May 1–15, 2026 cutoff. Select a sheet to bring it forward."
          >
            <Sheet id="folder" order={order} onFront={bringToFront} className="sheet sheet--manila collage__folder">
              <span className="collage__folder-tab">Payroll · May 1–15, 2026</span>
              <div className="collage__register">
                <div className="slip-head" style={{ borderColor: "rgba(20,22,26,.5)" }}>
                  <span className="slip-title">Payroll register</span>
                  <span className="slip-meta">16 employees</span>
                </div>
                <div className="ledger-row" style={{ borderColor: "rgba(20,22,26,.12)" }}>
                  <span className="small">Gross pay</span>
                  <span className="fig">₱ 712,400.00</span>
                </div>
                <div className="ledger-row" style={{ borderColor: "rgba(20,22,26,.12)" }}>
                  <span className="small">Statutory &amp; other deductions</span>
                  <span className="fig">− ₱ 98,119.50</span>
                </div>
                <div className="ledger-total">
                  <span style={{ fontSize: 14 }}>Total net pay</span>
                  <span className="fig">₱ 614,280.50</span>
                </div>
                <p className="slip-meta" style={{ margin: "12px 0 0" }}>
                  Released May 15 · BPI payroll account
                </p>
              </div>
            </Sheet>

            <Sheet id="payslip" order={order} onFront={bringToFront} className="sheet collage__payslip">
              <div className="slip-head">
                <span className="slip-title">Lara Pacheco</span>
                <span className="slip-meta">EMP-0142 · May 1–15</span>
              </div>
              <div className="ledger-row">
                <span className="small">Gross pay</span>
                <span className="fig">₱ 44,500.00</span>
              </div>
              <div className="ledger-row">
                <span className="small">SSS · PhilHealth · Pag-IBIG</span>
                <span className="fig">− ₱ 2,012.50</span>
              </div>
              <div className="ledger-row">
                <span className="small">Withholding tax</span>
                <span className="fig">− ₱ 3,505.90</span>
              </div>
              <div className="ledger-row">
                <span className="small">HMO dependent</span>
                <span className="fig">− ₱ 301.60</span>
              </div>
              <div className="ledger-row" style={{ borderBottom: "none" }}>
                <span className="small">Total deductions</span>
                <span className="fig">− ₱ 5,820.00</span>
              </div>
              <div className="ledger-total">
                <span style={{ fontSize: 14 }}>Net pay</span>
                <span className="fig" style={{ fontSize: 17 }}>
                  ₱ 38,680.00
                </span>
              </div>
            </Sheet>

            <Sheet id="bir" order={order} onFront={bringToFront} className="sheet collage__bir">
              <div className="slip-head">
                <span>
                  <span className="formcode" style={{ fontSize: 13 }}>
                    BIR 1601-C
                  </span>
                  <span className="small" style={{ display: "block", fontSize: 13 }}>
                    Withholding on compensation
                  </span>
                </span>
                <span className="slip-meta">May 2026</span>
              </div>
              <div className="ledger-row">
                <span className="small">Taxes withheld · both cutoffs</span>
                <span className="fig">₱ 123,684.60</span>
              </div>
              <div className="ledger-row">
                <span className="small">Due</span>
                <span className="fig">Jun 10, 2026</span>
              </div>
              <div style={{ marginTop: 14 }}>
                <span className="stamp stamp--sage">✓ Filed 1601-C</span>
              </div>
            </Sheet>
          </div>
          <p className="small">Sample cutoff · Select a record to inspect it.</p>
        </div>
      </div>

      <DialogShell open={filmOpen} onClose={() => setFilmOpen(false)} labelledBy="film-title" className="dialog--film">
        <h2 id="film-title" className="sr-only">
          YAHSHUA One introduction film, 1 minute 49 seconds
        </h2>
        <CloseButton onClick={() => setFilmOpen(false)} label="Close film" />
        <video controls autoPlay playsInline preload="none" poster="/one-hero-poster.jpg">
          <source src="/y1-intro.mp4" type="video/mp4" />
        </video>
      </DialogShell>
    </section>
  );
}
