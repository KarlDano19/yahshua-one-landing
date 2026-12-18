"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Banknote, IdCard } from "lucide-react";
import h from "./hero.module.css";
import { AiLogo } from "./Sections";

type PaneId = "ask" | "theo" | "people" | "payroll" | "books" | "bir";
type Group = "Assistants" | "Business apps";

const PANES: { id: PaneId; label: string; icon: React.ReactNode; ico: string; group: Group; soon?: boolean }[] = [
  { id: "ask", label: "Your AI agent", icon: "✦", ico: h.ico1, group: "Assistants" },
  { id: "theo", label: "Theo", icon: "T", ico: h.ico5, group: "Assistants" },
  { id: "people", label: "HRIS", icon: <IdCard size={15} strokeWidth={2} />, ico: h.icoHris, group: "Business apps" },
  { id: "payroll", label: "Payroll", icon: <Banknote size={15} strokeWidth={2} />, ico: h.ico3, group: "Business apps" },
  { id: "books", label: "Accounting", icon: "≡", ico: h.ico2, group: "Business apps" },
  { id: "bir", label: "BIR files", icon: "▤", ico: h.ico1, group: "Business apps" },
];

const AV_BG = [h.ico1, h.ico3, h.ico2, h.ico5, h.ico4];
const STEP_MS = 7000;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(m.matches);
    sync();
    m.addEventListener("change", sync);
    return () => m.removeEventListener("change", sync);
  }, []);
  return reduced;
}

/** Counts up to `to` once mounted. */
function useCount(to: number, ms = 1100, delay = 0) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (t: number) => {
      const p = instant ? 1 : Math.min(1, Math.max(0, (t - start) / ms));
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, ms, delay]);
  return v;
}

const peso = (n: number) => "₱ " + n.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* Stock portraits from Pexels (free license), cropped to faces. Names are made up. */
const FACES: Record<string, string> = {
  "Lara Pacheco": "/people/lara.webp",
  "Ramon Santos": "/people/ramon.webp",
  "Joy Ramos": "/people/joy.webp",
  "Ana Mercado": "/people/ana-m.webp",
  "Juan dela Cruz": "/people/juan.webp",
};

function Avatar({ i, name }: { i: number; name: string }) {
  const face = FACES[name];
  if (face) {
    return (
      <span className={`${h.av} ${h.avFace}`}>
        <Image src={face} alt="" width={56} height={56} />
      </span>
    );
  }
  const initials = name.split(" ").map((w) => w[0]).join("");
  return <span className={`${h.av} ${AV_BG[i % AV_BG.length]}`}>{initials}</span>;
}

/* ── Panes ── */
function AskPane() {
  const [approved, setApproved] = useState(false);
  const net = useCount(392410, 1200, 1900);
  const agencies = useCount(61840, 1200, 1900);
  return (
    <div className={h.enter}>
      <div className={h.head}>
        <h3 className={h.title}>Payroll draft · May 1–15</h3>
        <span className={h.meta}>
          <AiLogo name="ChatGPT" size={14} /> via ChatGPT
        </span>
      </div>
      <p className={h.bubble}>
        <small>You · Fri 11:08 PM</small>
        Pakicheck yung May 1–15 attendance, then gawa ka ng payroll draft with the usual deductions.
      </p>
      <div className={h.agent}>
        <span className={h.agentMark}>
          <AiLogo name="ChatGPT" size={15} />
        </span>
        <ul className={h.steps}>
          <li className={h.step}>
            <span className={h.tick}>✓</span> Checked attendance for 18 people <span className={h.note}>0 missing</span>
          </li>
          <li className={h.step}>
            <span className={h.tick}>✓</span> Applied SSS, PhilHealth, Pag-IBIG and tax <span className={h.note}>2026 tables</span>
          </li>
          <li className={h.step}>
            <span className={h.tick}>✓</span> Flagged 2 lates and 1 overtime <span className={h.note}>for your review</span>
          </li>
        </ul>
      </div>
      <div className={h.kpis}>
        <div className={`${h.kpi} ${h.kpiHot}`}>
          <span>Total net pay</span>
          <b>{peso(net)}</b>
        </div>
        <div className={h.kpi}>
          <span>BIR &amp; agencies</span>
          <b>{peso(agencies)}</b>
        </div>
        <div className={h.kpi}>
          <span>People</span>
          <div className={h.avatars}>
            {["Lara Pacheco", "Ramon Santos", "Joy Ramos", "Ana Mercado"].map((n, i) => (
              <Avatar key={n} i={i} name={n} />
            ))}
            <span className={`${h.av} ${h.avMore}`}>+14</span>
          </div>
        </div>
      </div>
      <div className={h.foot}>
        <p>{approved ? "Posted. Payslips are on their way to 18 people." : "Nothing posts until you approve."}</p>
        <button
          type="button"
          className={h.approve}
          data-done={approved}
          onClick={() => {
            setApproved((v) => !v);
          }}
        >
          {approved ? "✓ Approved" : "Approve payroll"}
        </button>
      </div>
    </div>
  );
}

function PayrollPane() {
  const bars = [
    { l: "Mar 1", v: 62 },
    { l: "Mar 16", v: 64 },
    { l: "Apr 1", v: 63 },
    { l: "Apr 16", v: 66 },
    { l: "May 1", v: 78 },
    { l: "May 16", v: 70 },
  ];
  const people = [
    { n: "Lara Pacheco", r: "Operations", a: "38,680.00", ok: true },
    { n: "Ramon Santos", r: "Sales · 1 late", a: "21,915.40", ok: true },
    { n: "Joy Ramos", r: "Warehouse · OT May 12", a: "19,402.75", ok: false },
  ];
  return (
    <div className={h.enter}>
      <div className={h.head}>
        <h3 className={h.title}>Payroll</h3>
        <span className={h.meta}>Semi-monthly · 18 people</span>
      </div>
      <div className={h.chart}>
        <div className={h.chartHead}>
          <span>
            Net pay per cutoff · <b>₱ 392,410</b> this run
          </span>
          <span>Holiday pay May 1</span>
        </div>
        <div className={h.bars} aria-hidden="true">
          {bars.map((b, i) => (
            <div key={b.l} className={h.barCol}>
              <div
                className={`${h.barFill} ${i === 4 ? h.barNow : ""}`}
                style={{ height: `${b.v}%`, animationDelay: `${i * 70}ms` }}
              />
              <small>{b.l}</small>
            </div>
          ))}
        </div>
      </div>
      <ul className={h.people}>
        {people.map((p, i) => (
          <li key={p.n} className={h.person}>
            <Avatar i={i} name={p.n} />
            <span>
              {p.n}
              <em>{p.r}</em>
            </span>
            <span className={h.amt}>₱ {p.a}</span>
            <span className={`${h.chip} ${p.ok ? "" : h.chipQuiet}`}>{p.ok ? "✓ Ready" : "Review OT"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BirPane() {
  const forms = [
    { c: "1601-C", w: "Withholding on pay · May", p: 100, l: "✓", s: "Ready to download" },
    { c: "2307", w: "Contractor summary · Q2", p: 100, l: "✓", s: "Ready to download" },
    { c: "2316", w: "Certificates · 18 staff", p: 45, l: "45%", s: "Ready by January" },
    { c: "1604-C", w: "Annual return + alphalist", p: 45, l: "45%", s: "Ready by January" },
  ];
  return (
    <div className={h.enter}>
      <div className={h.head}>
        <h3 className={h.title}>BIR files</h3>
        <span className={h.meta}>Made from your payroll</span>
      </div>
      <div className={h.forms}>
        {forms.map((f) => (
          <div key={f.c} className={h.form}>
            <span className={h.ring} data-label={f.l} style={{ "--p": f.p } as React.CSSProperties} />
            <span style={{ minWidth: 0 }}>
              <span className={h.formCode}>{f.c}</span>
              <span className={h.formWhat}>{f.w}</span>
              <span className={`${h.chip} ${f.p === 100 ? "" : h.chipQuiet}`} style={{ marginTop: 6 }}>
                {f.s}
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className={h.timeline}>
        <span className={h.tick}>✓</span>
        1601-C for May is ready. Download it and upload it to BIR.
      </div>
    </div>
  );
}

function PeoplePane() {
  const team = [
    { n: "Lara Pacheco", r: "Operations lead", f: "201 file complete", ok: true },
    { n: "Ramon Santos", r: "Sales · Cebu branch", f: "201 file complete", ok: true },
    { n: "Joy Ramos", r: "Warehouse · new hire May 4", f: "NBI clearance missing", ok: false },
    { n: "Ana Mercado", r: "Finance", f: "201 file complete", ok: true },
  ];
  return (
    <div className={h.enter}>
      <div className={h.head}>
        <h3 className={h.title}>HRIS</h3>
        <span className={h.meta}>18 people · 3 branches</span>
      </div>
      <div className={h.kpis}>
        <div className={`${h.kpi} ${h.kpiHot}`}>
          <span>201 files complete</span>
          <b>17 of 18</b>
        </div>
        <div className={h.kpi}>
          <span>On leave today</span>
          <b>1</b>
        </div>
        <div className={h.kpi}>
          <span>New hires · May</span>
          <b>2</b>
        </div>
      </div>
      <ul className={h.people}>
        {team.map((p, i) => (
          <li key={p.n} className={h.person}>
            <Avatar i={i} name={p.n} />
            <span>
              {p.n}
              <em>{p.r}</em>
            </span>
            <span className={`${h.chip} ${p.ok ? "" : h.chipQuiet}`} style={{ marginLeft: "auto" }}>
              {p.ok ? `✓ ${p.f}` : p.f}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BooksPane() {
  const rows = [
    ["Sales", "2,240,000.00", false],
    ["Salaries & wages · 2 cutoffs", "− 1,424,800.00", false],
    ["Rent, utilities & supplies", "− 186,080.00", false],
    ["Net income · May", "₱ 629,120.00", true],
  ] as const;
  return (
    <div className={h.enter}>
      <div className={h.head}>
        <h3 className={h.title}>Accounting</h3>
        <span className={h.meta}>Early access · May 2026</span>
      </div>
      <div className={h.chart}>
        <div className={h.chartHead}>
          <span>Income statement</span>
          <span>Every line links to its source</span>
        </div>
        <ul className={h.people} style={{ marginTop: 6 }}>
          {rows.map(([n, a, total]) => (
            <li key={n} className={h.person} style={total ? { fontWeight: 600 } : undefined}>
              <span>{n}</span>
              <span className={h.amt}>{a}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={h.timeline}>
        <span className={h.tick}>✓</span>
        Payroll totals for both May cutoffs, imported from Payroll.
      </div>
    </div>
  );
}

function TheoPane() {
  return (
    <div className={h.enter}>
      <div className={h.head}>
        <h3 className={h.title}>Theo</h3>
        <span className={h.meta}>Optional · answers from your payroll</span>
      </div>
      <p className={h.bubble}>Bakit tumaas ang payroll this May?</p>
      <div className={h.theoRow}>
        <span className={h.theoMark}>T</span>
        <p className={h.answer}>
          Payroll rose ₱ 48,200 from April. Most of it is holiday pay for May 1<span className={h.fn}>1</span>. The rest
          is overtime approved on May 12<span className={h.fn}>2</span> and two new hires.
        </p>
      </div>
      <div className={h.srcs}>
        <div className={h.src}>
          <b>1 · Payroll run, May 1–15</b>Holiday pay · 16 people
        </div>
        <div className={h.src}>
          <b>2 · Overtime approvals, May 12</b>Approved by operations
        </div>
      </div>
    </div>
  );
}

/* ── Shell ── */
export default function HeroApp() {
  const [pane, setPane] = useState<PaneId>("ask");
  const [auto, setAuto] = useState(true);
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = auto && !reduced && inView && !hover;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      const i = PANES.findIndex((p) => p.id === pane);
      setPane(PANES[(i + 1) % PANES.length].id);
    }, STEP_MS);
    return () => clearTimeout(t);
  }, [pane, playing]);

  const stop = () => setAuto(false);
  const groups: Group[] = ["Assistants", "Business apps"];

  return (
    <div
      ref={rootRef}
      className={h.stage}
      onPointerDown={stop}
      onKeyDown={stop}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className={h.win}>
        <div className={h.bar}>
          <span className={h.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={h.url}>🔒 app.yahshua.one</span>
          <span className={h.sample}>
            <span className={h.pulse} aria-hidden="true" /> Sample data
          </span>
        </div>
        <div className={h.app}>
          <div className={h.side} role="tablist" aria-label="Sample screens" aria-orientation="vertical">
            <div className={h.org} aria-hidden="true">
              <span className={h.orgMark}>DC</span>
              <span className={h.orgName}>
                Dela Cruz Trading
                <small>18 people · Cebu</small>
              </span>
            </div>
            {groups.map((g) => (
              <div key={g} style={{ display: "contents" }}>
                <span className={h.label} aria-hidden="true">
                  {g}
                </span>
                {PANES.filter((p) => p.group === g).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    id={`hero-tab-${p.id}`}
                    aria-selected={pane === p.id}
                    aria-controls="hero-pane"
                    className={h.tab}
                    onClick={() => {
                      stop();
                      setPane(p.id);
                    }}
                  >
                    <span className={`${h.ico} ${p.ico}`} aria-hidden="true">
                      {p.icon}
                    </span>
                    {p.label}
                    {p.soon && <span className={h.soon}>Soon</span>}
                    {playing && pane === p.id && (
                      <span
                        key={pane}
                        className={h.progress}
                        style={{ "--dur": `${STEP_MS}ms` } as React.CSSProperties}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ))}
              </div>
            ))}
            <div className={h.me} aria-hidden="true">
              <Avatar i={0} name="Juan dela Cruz" /> Juan dela Cruz
            </div>
          </div>
          <div className={h.pane} id="hero-pane" role="tabpanel" aria-labelledby={`hero-tab-${pane}`} key={pane}>
            {pane === "ask" && <AskPane />}
            {pane === "payroll" && <PayrollPane />}
            {pane === "bir" && <BirPane />}
            {pane === "theo" && <TheoPane />}
            {pane === "people" && <PeoplePane />}
            {pane === "books" && <BooksPane />}
          </div>
        </div>
      </div>
    </div>
  );
}
