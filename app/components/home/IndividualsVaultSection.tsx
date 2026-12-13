"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "../Reveal";
import { RunHead } from "./craft";

type TabKey = "work" | "school" | "gov";

type Doc = { id: string; title: string; meta: string; tab: TabKey };

const DOCS: Doc[] = [
  { id: "2316", title: "BIR 2316", meta: "FY 2025 · from employer", tab: "work" },
  { id: "payslips", title: "Latest 3 payslips", meta: "Apr 16 – May 31, 2026", tab: "work" },
  { id: "coe", title: "Certificate of Employment", meta: "Issued May 2026", tab: "work" },
  { id: "tor", title: "College Transcript of Records", meta: "BS Accountancy · 2019", tab: "school" },
  { id: "diploma", title: "Diploma", meta: "Conferred Jun 2019", tab: "school" },
  { id: "sss", title: "SSS E-1", meta: "SS no. on file", tab: "gov" },
  { id: "mdr", title: "PhilHealth MDR", meta: "Member data record", tab: "gov" },
  { id: "mid", title: "Pag-IBIG MID", meta: "Membership ID", tab: "gov" },
  { id: "psa", title: "PSA birth certificate", meta: "Security paper scan", tab: "gov" },
  { id: "nbi", title: "NBI clearance", meta: "Valid until Mar 2027", tab: "gov" },
];

const TABS: { key: TabKey; label: string }[] = [
  { key: "work", label: "Work" },
  { key: "school", label: "School" },
  { key: "gov", label: "Government" },
];

const PRESETS = {
  bpi: { label: "BPI Housing Loan", recipient: "BPI Housing Loans", docs: ["2316", "payslips", "coe", "sss"] },
  job: {
    label: "New Job Application",
    recipient: "HR, your next employer",
    docs: ["tor", "diploma", "nbi", "psa", "sss", "mdr", "mid"],
  },
} as const;
type PresetKey = keyof typeof PRESETS;

const SAMPLE_LINK = "https://yahshua.one/share/sample-packet";

export default function IndividualsVaultSection({ onGetStarted }: { onGetStarted: () => void }) {
  const [tab, setTab] = useState<TabKey>("work");
  const [preset, setPreset] = useState<PresetKey | null>("bpi");
  const [selected, setSelected] = useState<string[]>([...PRESETS.bpi.docs]);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const toggle = (id: string) => {
    setPreset(null);
    setCopyState("idle");
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };
  const applyPreset = (k: PresetKey) => {
    setPreset(k);
    setCopyState("idle");
    setSelected([...PRESETS[k].docs]);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_LINK);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = TABS[(i + dir + TABS.length) % TABS.length].key;
    setTab(next);
    document.getElementById(`folder-tab-${next}`)?.focus();
  };

  const chosen = DOCS.filter((d) => selected.includes(d.id));
  const recipient = preset ? PRESETS[preset].recipient : "Anyone you choose";

  return (
    <section id="individuals" className="section section--linen" aria-labelledby="individuals-title">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <RunHead num="iii." disc={3}>
              Personal Records Vault
            </RunHead>
            <h2 id="individuals-title" className="display d-lg">
              Your records, <em>in one folder.</em>
            </h2>
            <p className="lede">
              Payslips, your 2316, school records and government IDs, kept in one place. When a bank or an employer
              asks, pick the papers and send one view-only link.
            </p>
          </div>
        </Reveal>

        <div className="folderwrap">
          <div className="folder">
            <div role="tablist" aria-label="Folder sections" className="folder__tabs">
              {TABS.map((t, i) => {
                const count = DOCS.filter((d) => d.tab === t.key && selected.includes(d.id)).length;
                return (
                  <button
                    key={t.key}
                    id={`folder-tab-${t.key}`}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.key}
                    aria-controls="folder-panel"
                    tabIndex={tab === t.key ? 0 : -1}
                    className="folder__tab"
                    onClick={() => setTab(t.key)}
                    onKeyDown={(e) => onTabKey(e, i)}
                  >
                    {t.label}
                    {count > 0 && (
                      <span className="fig" aria-label={`${count} selected`}>
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div
              id="folder-panel"
              role="tabpanel"
              aria-labelledby={`folder-tab-${tab}`}
              className="sheet sheet--manila folder__body"
            >
              <ul className="slips" key={tab}>
                {DOCS.filter((d) => d.tab === tab).map((d) => {
                  const on = selected.includes(d.id);
                  return (
                    <li key={d.id}>
                      <button type="button" className="slip" aria-pressed={on} onClick={() => toggle(d.id)}>
                        <span className="slip__box" aria-hidden="true">
                          {on ? "✓" : ""}
                        </span>
                        <span>
                          <span className="slip__title">{d.title}</span>
                          <span className="slip__meta">{d.meta}</span>
                        </span>
                        <span className="small" style={{ fontSize: 13 }}>
                          {on ? "In packet" : "Add"}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <figure className="editorial-photo vault-photo">
              <Image
                src="/prototypes/people/tee-phone.jpg"
                alt="Checking records on a phone"
                width={640}
                height={960}
                sizes="128px"
              />
              <figcaption className="copy">
                Choose only the documents your recipient needs. Check the list before you share.
              </figcaption>
            </figure>
          </div>

          <div className="sheet shareslip" aria-live="polite">
            <p className="ledger-head" style={{ margin: 0 }}>
              Sharing preview
            </p>
            <p className="display d-sm" style={{ margin: "8px 0 0" }}>
              Send a packet
            </p>
            <div className="presets" role="group" aria-label="Packet presets">
              {(Object.keys(PRESETS) as PresetKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  className="preset"
                  aria-pressed={preset === k}
                  onClick={() => applyPreset(k)}
                >
                  {PRESETS[k].label}
                </button>
              ))}
            </div>

            <div className="ledger-row">
              <span className="small">To</span>
              <span>{recipient}</span>
            </div>
            <div className="ledger-row">
              <span className="small">Access</span>
              <span>View-only · expires in 7 days</span>
            </div>
            <div className="ledger-row" style={{ alignItems: "flex-start" }}>
              <span className="small">Includes</span>
              <div>
                {chosen.length === 0 ? (
                  <span className="small">Nothing yet. Pick papers from the folder.</span>
                ) : (
                  <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {chosen.map((d) => (
                      <li key={d.id}>{d.title}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <div className="ledger-total">
              <span style={{ fontSize: 14 }}>Papers in packet</span>
              <span className="fig">{chosen.length}</span>
            </div>

            <p className="small" style={{ margin: "18px 0 0" }}>
              Sample link (for illustration):
            </p>
            <div className="sharelink">
              <code>{SAMPLE_LINK}</code>
              <button type="button" className="btn btn-ink btn-sm" onClick={copy} disabled={chosen.length === 0}>
                Copy
              </button>
            </div>
            <div style={{ minHeight: 34, marginTop: 14 }}>
              {copyState === "copied" && <span className="stamp stamp--sage">✓ Copied</span>}
              {copyState === "failed" && (
                <span className="small" style={{ color: "var(--brick)" }}>
                  Your browser blocked copying. Select the link above and copy it by hand.
                </span>
              )}
            </div>
            <button
              type="button"
              className="textlink"
              style={{ background: "none", border: "none", padding: 0, marginTop: 8 }}
              onClick={onGetStarted}
            >
              Get your folder early{" "}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
