"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Banknote, BookOpen, IdCard } from "lucide-react";
import { Reveal } from "../Reveal";
import { demoUrl } from "@/lib/demo";
import s from "./home.module.css";
import hw from "./how.module.css";

export const AI_LOGOS = {
  Claude: "/logos/claude.svg",
  ChatGPT: "/logos/openai.svg",
  Gemini: "/logos/gemini.svg",
} as const;

const AI_NAMES = ["Claude", "ChatGPT", "Gemini"] as const;

export function AiLogo({
  name,
  size = 16,
}: {
  name: keyof typeof AI_LOGOS;
  size?: number;
}) {
  return (
    <Image
      src={AI_LOGOS[name]}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size, flexShrink: 0 }}
    />
  );
}

const Arr = () => (
  <span className={s.btnArr} aria-hidden="true">
    →
  </span>
);

/* ── 1. Hero ── */
export function Hero({ stage }: { stage: React.ReactNode }) {
  return (
    <section className={`${s.hero} ${s.wrap}`} aria-labelledby="hero-title">
      <span className={s.chip}>
        <span className={s.chipDot} aria-hidden="true">
          ✓
        </span>
        Made in the Philippines · BIR registered
      </span>
      <h1 id="hero-title" className={s.h1}>
        All your business apps. <span className={s.accent}>One place.</span>
      </h1>
      <p className={s.sub}>
        Payroll, HRIS and your BIR files in one workspace. Simple enough to run
        yourself, or connect your AI and just confirm.
      </p>
      <div className={`${s.btns} ${s.centerBtns}`}>
        <a
          href={demoUrl("home hero", "home")}
          target="_blank"
          rel="noopener noreferrer"
          className={`${s.btn} ${s.btnPrimary}`}
        >
          Book a free demo <Arr />
        </a>
        <Link href="#how" className={`${s.btn} ${s.btnGhost}`}>
          See how it works
        </Link>
      </div>
      <p className={s.micro}>
        Just for you?{" "}
        <Link href="#individuals" className={s.inlineLink}>
          A records folder for your payslips and IDs is in early access →
        </Link>
      </p>
      <div className={s.strip} style={{ marginTop: 36 }}>
        <span className={s.stripLabel}>Connect your AI agent</span>
        {AI_NAMES.map((x) => (
          <span key={x} className={s.stripItem}>
            <AiLogo name={x} />
            {x}
          </span>
        ))}
      </div>
      <div className={s.heroStage}>
        {stage}
        <p className={s.caption}>
          A live sample with made-up data. Click around.
        </p>
      </div>
    </section>
  );
}

/* ── 3. Sound familiar? ── */
const PAINS = [
  {
    quote: "Cutoff night, again.",
    text: "Checking logs and computing pay until midnight, by hand, in a spreadsheet.",
    fix: "Ask your AI for the payroll draft. Approve it in the morning.",
  },
  {
    quote: "Three files, one change.",
    text: "Rates in one spreadsheet, attendance in another, the books in a third. A raise means three updates.",
    fix: "One set of records. Change it once and every app sees it.",
  },
  {
    quote: "“Kulang pa ang requirements.”",
    text: "Chasing a new hire’s NBI clearance and IDs over chat, weeks after Day 1.",
    fix: "New hires send their papers online, and HRIS shows what is missing.",
  },
  {
    quote: "Deducted, but not posted.",
    text: "The payslip shows SSS, PhilHealth and Pag-IBIG. Your staff can’t tell if it was remitted.",
    fix: "Every deduction shows when and where it was remitted, per person, per cutoff.",
  },
  {
    quote: "Final pay takes weeks.",
    text: "Clearance, quitclaims and last pay pieced together by hand when someone leaves.",
    fix: "Offboarding papers and final pay docs, done the same way every time.",
  },
  {
    quote: "January permit panic.",
    text: "Digging up last year’s gross sales before the January 20 renewal deadline.",
    fix: "With accounting in early access, your sales are already in the books for the city hall.",
  },
];

export function Frustrations() {
  return (
    <section className={`${s.block} ${s.wrap}`} aria-labelledby="pains-title">
      <Reveal>
        <h2 id="pains-title" className={s.h2}>
          Paperwork shouldn&rsquo;t be{" "}
          <span className={s.accent}>this hard.</span>
        </h2>
        <p className={s.sub}>
          Sound familiar? YAHSHUA One was built to fix each one.
        </p>
      </Reveal>
      <ul className={s.grid3} style={{ listStyle: "none", padding: 0 }}>
        {PAINS.map((p, i) => (
          <li key={p.quote}>
            <Reveal delay={(i % 3) * 60} className={s.pain}>
              <h3 className={s.painQuote}>{p.quote}</h3>
              <p className={s.painText}>{p.text}</p>
              <p className={s.painFix}>{p.fix}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── 2b. How it works ── */
const HOW_ASKS = [
  "Draft the May 16–31 payroll.",
  "Sino pa ang kulang sa 201 files?",
  "Record these 12 receipts.",
];
const HOW_WORK = [
  {
    app: "HRIS",
    icon: <IdCard size={14} strokeWidth={2} />,
    cls: "appHris",
    did: "Checked 18 201 files",
    note: "Joy: NBI missing",
  },
  {
    app: "Payroll",
    icon: <Banknote size={14} strokeWidth={2} />,
    cls: "appPay",
    did: "Drafted May 16–31",
    note: "₱ 401,280.00",
  },
  {
    app: "Accounting",
    icon: <BookOpen size={14} strokeWidth={2} />,
    cls: "appAcct",
    did: "Sorted 12 receipts",
    note: "₱ 38,415.50",
  },
];
const HOW_REVIEW = [
  { t: "Payroll · May 16–31", ok: true },
  { t: "12 expense entries", ok: true },
  { t: "1 receipt with no date", ok: false },
];
const HOW_LOG = [
  { t: "Payroll approved and posted", w: "9:14 AM · Juan" },
  { t: "12 receipts recorded", w: "9:15 AM · Juan" },
  { t: "Joy's 201 file flagged", w: "9:15 AM · HRIS" },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      className={`${s.block} ${s.wrap}`}
      aria-labelledby="how-title"
    >
      <Reveal>
        <h2 id="how-title" className={s.h2}>
          How it works.{" "}
          <span className={s.accent}>Ask. Approve.</span>
        </h2>
        <p className={s.sub}>
          Tell YAHSHUA One what needs doing. It works across HRIS and payroll,
          then waits for your OK.
        </p>
      </Reveal>

      <ol className={hw.steps}>
        <li>
          <Reveal className={hw.step}>
            <span className={hw.num}>1</span>
            <h3 className={hw.title}>You ask.</h3>
            <p className={hw.text}>
              In English or Taglish, to Theo or the AI you already use. Ask for
              a few things at once.
            </p>
            <div className={hw.card}>
              {HOW_ASKS.map((q) => (
                <p key={q} className={hw.bubble}>
                  {q}
                </p>
              ))}
              <span className={hw.via}>
                <AiLogo name="ChatGPT" size={14} /> Sent to your AI · 9:02 AM
              </span>
            </div>
          </Reveal>
        </li>
        <li>
          <Reveal className={hw.step} delay={80}>
            <span className={hw.num}>2</span>
            <h3 className={hw.title}>It works across your apps.</h3>
            <p className={hw.text}>
              It reads the same people and numbers in every app.
            </p>
            <div className={hw.card}>
              <ul className={hw.rows}>
                {HOW_WORK.map((w) => (
                  <li key={w.app}>
                    <span
                      className={`${hw.appIcon} ${hw[w.cls]}`}
                      aria-hidden="true"
                    >
                      {w.icon}
                    </span>
                    <span>
                      {w.did}
                      <em>
                        {w.app} · {w.note}
                      </em>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </li>
        <li>
          <Reveal className={hw.step} delay={160}>
            <span className={hw.num}>3</span>
            <h3 className={hw.title}>You review and approve.</h3>
            <p className={hw.text}>
              Anything odd is flagged for you. Nothing posts until you say so.
            </p>
            <div className={hw.card}>
              <ul className={hw.rows}>
                {HOW_REVIEW.map((r) => (
                  <li key={r.t}>
                    <span>{r.t}</span>
                    <span className={r.ok ? hw.ok : hw.check}>
                      {r.ok ? "✓ Approved" : "Check"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </li>
        <li>
          <Reveal className={hw.step} delay={240}>
            <span className={hw.num}>4</span>
            <h3 className={hw.title}>It&rsquo;s done, and on record.</h3>
            <p className={hw.text}>
              Every action is logged with who approved it, so anyone can trace
              it later.
            </p>
            <div className={hw.card}>
              <ul className={hw.log}>
                {HOW_LOG.map((l) => (
                  <li key={l.t}>
                    {l.t}
                    <em>{l.w}</em>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </li>
      </ol>
    </section>
  );
}

/* ── 2c. No AI needed ── */
const RULES = [
  { id: "grace", text: "Up to 15 minutes late is forgiven.", tag: "Late" },
  { id: "night", text: "Work from 10 PM to 6 AM earns night differential.", tag: "Night" },
  { id: "holiday", text: "Work on a regular holiday that falls on a rest day pays 260%.", tag: "Holiday" },
  { id: "break", text: "Coming back late from lunch counts as late.", tag: "Breaks" },
];

function RulesCard() {
  const [previewed, setPreviewed] = useState(false);
  return (
    <div className={s.win}>
      <div className={s.winBar}>
        <span className={s.winTitle}>Schedule rules · Warehouse team</span>
        <span className={s.winStatus}>Draft</span>
      </div>
      <div className={s.pane}>
        <ul className={s.ruleList}>
          {RULES.map((r) => (
            <li key={r.id}>
              <span className={s.ruleTag}>{r.tag}</span>
              {r.text}
            </li>
          ))}
        </ul>
        <div className={s.cardFoot} style={{ marginTop: 16 }}>
          <span style={{ fontSize: 13.5, color: "var(--muted)" }} aria-live="polite">
            {previewed ? "On May 1–15: 3 people change, + ₱ 1,240.00 in total." : "Try it on last cutoff before it touches pay."}
          </span>
          <button type="button" className={s.approve} data-done={previewed} onClick={() => setPreviewed(true)}>
            {previewed ? "Previewed" : "Preview on May 1–15"}
          </button>
        </div>
      </div>
    </div>
  );
}

const FACTORS = [
  { v: 0.1, label: "× 10%" },
  { v: 0.25, label: "× 25%" },
  { v: 1.25, label: "× 1.25" },
];

function BlocksCard() {
  const [f, setF] = useState(0.1);
  const minutes = 240;
  const rate = 122;
  const pay = (minutes / 60) * rate * f;
  return (
    <div className={s.win}>
      <div className={s.winBar}>
        <span className={s.winTitle}>Pay item · Night shift premium</span>
        <span className={s.winStatus}>Recurring income</span>
      </div>
      <div className={s.pane}>
        <div className={s.blocks}>
          <span className={s.blockChip}>Night hours</span>
          <span className={s.blockOp}>×</span>
          <span className={s.blockChip}>Hourly rate</span>
          <span className={s.blockOp}>×</span>
          <span className={s.blockPick} role="group" aria-label="Multiplier">
            {FACTORS.map((x) => (
              <button key={x.v} type="button" aria-pressed={f === x.v} onClick={() => setF(x.v)}>
                {x.label.replace("× ", "")}
              </button>
            ))}
          </span>
        </div>
        <div className={s.blockResult}>
          <span>
            Lara · 4 night hours
            <em>₱ 122.00 an hour · on her payslip</em>
          </span>
          <b>₱ {pay.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b>
        </div>
        <p className={s.blockNote}>Need a real formula? It&rsquo;s under Advanced.</p>
      </div>
    </div>
  );
}

export function NoAiNeeded() {
  return (
    <section id="no-ai" className={`${s.block} ${s.wrap}`} aria-labelledby="noai-title">
      <Reveal>
        <h2 id="noai-title" className={s.h2}>
          Rather do it yourself? <span className={s.accent}>It&rsquo;s built for that too.</span>
        </h2>
        <p className={s.sub}>
          AI is optional. Every screen is plain and quick, and it bends to how your company actually pays people.
        </p>
      </Reveal>

      <div className={s.feature}>
        <Reveal>
          <h3 className={s.h3}>Schedule rules, in plain sentences.</h3>
          <p className={s.body}>
            Grace periods, night shifts, breaks and holiday work. Each rule reads the way your handbook says it. Try it
            on last cutoff&rsquo;s attendance, then pick the date it starts.
          </p>
          <ul className={s.points}>
            <li>Reads like a sentence, not a formula.</li>
            <li>See who changes before it touches pay.</li>
            <li>Different rules for different teams.</li>
          </ul>
        </Reveal>
        <Reveal className={s.featureStage} direction="scale">
          <RulesCard />
        </Reveal>
      </div>

      <div className={`${s.feature} ${s.flip}`}>
        <Reveal>
          <h3 className={s.h3}>Pay items you build from blocks.</h3>
          <p className={s.body}>
            Allowances, premiums, incentives, loans and deductions. Snap blocks together, like night hours × hourly rate
            × 10%, and see the peso amount right away.
          </p>
          <ul className={s.points}>
            <li>Regular and one-time income, loans and recurring deductions, each in its own list.</li>
            <li>Give every regular employee an allowance automatically.</li>
            <li>Import and export the whole list as a spreadsheet.</li>
          </ul>
        </Reveal>
        <Reveal className={s.featureStage} direction="scale">
          <BlocksCard />
        </Reveal>
      </div>
    </section>
  );
}

/* ── 4. Business ── */
function RemitCard() {
  const rows = [
    ["SSS", "875.00", "Remitted Jun 10"],
    ["PhilHealth", "1,037.50", "Remitted Jun 10"],
    ["Pag-IBIG", "100.00", "Remitted Jun 10"],
    ["Withholding tax", "3,505.90", "Withheld this cutoff"],
  ];
  return (
    <div className={s.win}>
      <div className={s.winBar}>
        <span className={s.winTitle}>Lara Pacheco · May 1–15</span>
        <span className={s.winStatus}>Deductions</span>
      </div>
      <div className={s.pane}>
        <ul className={s.rows}>
          {rows.map(([n, a, w]) => (
            <li key={n} className={s.row} style={{ alignItems: "center" }}>
              <span>
                {n}{" "}
                <span className={s.fig} style={{ color: "var(--muted)" }}>
                  ₱ {a}
                </span>
              </span>
              <span className={s.tag}>✓ {w}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ChatCard() {
  const [approved, setApproved] = useState(false);
  return (
    <div className={s.win}>
      <div className={s.winBar}>
        <span
          className={s.winTitle}
          style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
        >
          <AiLogo name="Claude" /> Claude · connected to YAHSHUA One
        </span>
      </div>
      <div className={s.pane}>
        <div className={s.chat} style={{ marginTop: 0 }}>
          <p className={s.msgMe}>
            Sino yung may late this cutoff? Then draft the payroll.
          </p>
          <ul className={s.steps}>
            <li className={s.step}>
              <span className={s.stepTick}>✓</span> 2 lates: R. Santos, J. Ramos
            </li>
            <li className={s.step}>
              <span className={s.stepTick}>✓</span> Payroll draft for 18 people
            </li>
          </ul>
          <div className={s.cardFoot}>
            <span className={`${s.tag} ${approved ? "" : s.tagQuiet}`}>
              {approved ? "✓ Posted" : "Draft · not posted"}
            </span>
            <button
              type="button"
              className={s.approve}
              data-done={approved}
              onClick={() => setApproved((v) => !v)}
            >
              {approved ? "Approved" : "Approve"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BirCard() {
  const rows = [
    ["1601-C", "May withholding", "Ready to download"],
    ["2307", "Contractor summary · Q2", "Ready"],
    ["1604-C", "Annual + alphalist", "January"],
  ] as const;
  return (
    <div className={s.win}>
      <div className={s.winBar}>
        <span className={s.winTitle}>BIR files · 2026</span>
        <span className={s.winStatus}>From your payroll</span>
      </div>
      <div className={s.pane}>
        <ul className={s.rows}>
          {rows.map(([f, w, st], i) => (
            <li key={f} className={s.row} style={{ alignItems: "center" }}>
              <span>
                <span className={s.fig} style={{ fontWeight: 600 }}>
                  {f}
                </span>{" "}
                <span style={{ color: "var(--muted)" }}>{w}</span>
              </span>
              <span className={`${s.tag} ${i < 2 ? "" : s.tagQuiet}`}>
                {i < 2 ? `✓ ${st}` : st}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Business() {
  return (
    <section
      id="business"
      className={`${s.block} ${s.wrap}`}
      aria-labelledby="business-title"
    >
      <Reveal>
        <h2 id="business-title" className={s.h2}>
          Payroll, right <span className={s.accent}>every cutoff.</span>
        </h2>
        <p className={s.sub}>
          Start with payroll. Your AI drafts it, every deduction is traced,
          and your BIR files come from the same numbers.
        </p>
      </Reveal>

      <div id="ai-owners" className={s.feature} style={{ scrollMarginTop: 96 }}>
        <Reveal>
          <h3 className={s.h3}>Ask in Taglish. Approve the draft.</h3>
          <p className={s.body}>
            Connect ChatGPT, Claude or Gemini to YAHSHUA One. Ask it to check
            attendance, draft payroll or look up a payslip. It prepares the
            work. You confirm it.
          </p>
          <ul className={s.points}>
            <li>Nothing changes until you confirm.</li>
            <li>It follows each person&rsquo;s role.</li>
            <li>Uses the AI account you already have.</li>
          </ul>
        </Reveal>
        <Reveal className={s.featureStage} direction="scale">
          <ChatCard />
        </Reveal>
      </div>

      <div className={`${s.feature} ${s.flip}`}>
        <Reveal>
          <h3 className={s.h3}>Every peso, traced.</h3>
          <p className={s.body}>
            SSS, PhilHealth, Pag-IBIG and withholding tax are computed each
            cutoff. Each deduction shows when and where it was remitted, so
            nobody has to ask.
          </p>
          <ul className={s.points}>
            <li>Payslips people can actually read.</li>
            <li>Bank payout files, ready to upload.</li>
          </ul>
          <Link href="/payroll" className={s.textLink}>
            Just need payroll? Start there <Arr />
          </Link>
        </Reveal>
        <Reveal className={s.featureStage} direction="scale">
          <RemitCard />
        </Reveal>
      </div>

      <div className={s.feature}>
        <Reveal>
          <h3 className={s.h3}>BIR files, ready before the rush.</h3>
          <p className={s.body}>
            1601-C, 1604-C with alphalists, 2316 and a 2307 summary per
            contractor come straight from your payroll, with your SSS,
            PhilHealth and Pag-IBIG files. Download them, check them, and upload
            them yourself.
          </p>
        </Reveal>
        <Reveal className={s.featureStage} direction="scale">
          <BirCard />
        </Reveal>
      </div>
    </section>
  );
}

/* ── 3b. One account ── */
const APPS = [
  {
    name: "HRIS",
    does: "Hiring, onboarding, 201 files, leave and DOLE reports.",
    hands: "New hires, rate changes and approved leave",
    href: "#hris",
    badge: "Free with Payroll",
  },
  {
    name: "Payroll",
    does: "Cutoffs, payslips, SSS, PhilHealth, Pag-IBIG and bank files.",
    hands: "Salaries, deductions and the payroll entry",
    href: "#business",
    badge: "Most teams start here",
    start: true,
  },
  {
    name: "Accounting",
    does: "YAHSHUA One Numbers: sales, expenses and the books.",
    hands: "Sales and expenses",
    href: "#business",
    badge: "Early access",
  },
  {
    name: "BIR files",
    does: "1601-C, 1604-C, 2316 and 2307, made from your payroll.",
    hands: "Ready to download and upload",
    href: "#business",
  },
];

export function OneAccount() {
  return (
    <section
      id="apps"
      className={`${s.block} ${s.wrap}`}
      aria-labelledby="apps-title"
    >
      <Reveal>
        <h2 id="apps-title" className={s.h2}>
          One account.{" "}
          <span className={s.accent}>Every app feeds the next.</span>
        </h2>
        <p className={s.sub}>
          Sign in once. HRIS, payroll and your BIR files share the same people
          and the same numbers. What one app records, the next one uses.
        </p>
      </Reveal>

      <Reveal className={s.flow} direction="scale">
        <div className={s.flowAccount}>
          <Image
            src="/people/juan.webp"
            alt=""
            width={60}
            height={60}
            className={s.flowAvatar}
          />
          <span>
            <strong>Juan dela Cruz</strong> · one sign-in
          </span>
          <span className={s.tag}>✓ 4 apps connected</span>
        </div>
        <ol className={s.flowApps}>
          {APPS.map((a, i) => (
            <li
              key={a.name}
              className={s.flowApp}
              data-start={a.start || undefined}
              data-hris={a.name === "HRIS" || undefined}
            >
              <div className={s.flowHead}>
                <span className={s.flowNum}>0{i + 1}</span>
                {a.badge && <span className={s.flowStart}>{a.badge}</span>}
              </div>
              <a href={a.href} className={s.flowName}>
                {a.name}
              </a>
              <p className={s.flowDoes}>{a.does}</p>
              <p className={s.flowHands}>
                <span aria-hidden="true">
                  {i < APPS.length - 1 ? "→" : "✓"}
                </span>
                {i < APPS.length - 1 ? (
                  <span>
                    Passes on: <b>{a.hands.toLowerCase()}</b>
                  </span>
                ) : (
                  <span>{a.hands}</span>
                )}
              </p>
            </li>
          ))}
        </ol>
        <div className={s.flowAi}>
          <span className={s.aiMarks} aria-hidden="true">
            {AI_NAMES.map((n) => (
              <AiLogo key={n} name={n} size={18} />
            ))}
          </span>
          Your AI agent and Theo see every app you use, so one question can
          cover hiring, pay and the books.
        </div>
      </Reveal>
    </section>
  );
}

/* ── 4b. HRIS ── */
const APPLICANTS = [
  {
    name: "Ana Reyes",
    from: "LinkedIn",
    stage: "Interview passed",
    face: "/people/ana-r.webp",
  },
  {
    name: "Carlo Bautista",
    from: "Facebook",
    stage: "Screening",
    face: "/people/carlo.webp",
  },
  {
    name: "Mae Lim",
    from: "YAHSHUA Jobs",
    stage: "New",
    face: "/people/mae.webp",
  },
];

const HRIS_MODULES = [
  {
    t: "Hiring",
    d: "Post one job to Facebook, LinkedIn and YAHSHUA Jobs. Screen every applicant in one list.",
  },
  {
    t: "Onboarding",
    d: "New hires send their papers online before Day 1. No folder chasing.",
  },
  {
    t: "201 files",
    d: "Every employee record in one place. See what is missing at a glance.",
  },
  {
    t: "DOLE reports",
    d: "Work accident reports, EC logbooks and OSH documents, ready in minutes.",
  },
  {
    t: "Leave and reviews",
    d: "Approve leave and run performance reviews without the email threads.",
  },
  {
    t: "Offboarding",
    d: "Clearance, quitclaims and final pay papers, done the same way every time.",
  },
];

function HiringCard() {
  const [hired, setHired] = useState(false);
  return (
    <div className={s.win}>
      <div className={s.winBar}>
        <span className={s.winTitle}>YAHSHUA HRIS · Warehouse lead</span>
        <span className={s.winStatus}>{APPLICANTS.length} applicants</span>
      </div>
      <div className={s.pane}>
        <ul className={s.rows} style={{ marginTop: 0 }}>
          {APPLICANTS.map((a, i) => (
            <li key={a.name} className={s.row} style={{ alignItems: "center" }}>
              <span className={s.applicant}>
                <Image
                  src={a.face}
                  alt=""
                  width={56}
                  height={56}
                  className={s.face}
                />
                <span>
                  {a.name}{" "}
                  <span style={{ color: "var(--soft)" }}>· via {a.from}</span>
                </span>
              </span>
              <span className={i === 0 ? s.tag : `${s.tag} ${s.tagQuiet}`}>
                {i === 0 && hired ? "✓ Hired" : a.stage}
              </span>
            </li>
          ))}
        </ul>
        {hired && (
          <ul className={s.steps} style={{ marginTop: 16 }} aria-live="polite">
            <li className={`${s.step} ${s.hireStep}`}>
              <span className={s.stepTick}>✓</span> 201 file opened
              <span className={s.stepNote}>4 of 6 papers in</span>
            </li>
            <li
              className={`${s.step} ${s.hireStep}`}
              style={{ animationDelay: "120ms" }}
            >
              <span className={s.stepTick}>✓</span> Added to Payroll
              <span className={s.stepNote}>From the Jun 1–15 cutoff</span>
            </li>
            <li
              className={`${s.step} ${s.hireStep}`}
              style={{ animationDelay: "240ms" }}
            >
              <span className={s.stepTick}>✓</span> SSS, PhilHealth and Pag-IBIG
              set up
            </li>
          </ul>
        )}
        <div className={s.cardFoot} style={{ marginTop: 18 }}>
          <span style={{ fontSize: 13.5, color: "var(--muted)" }}>
            {hired
              ? "Payroll has Ana's record. Nobody types it again."
              : "Ana passed her interview."}
          </span>
          <button
            type="button"
            className={s.approve}
            data-done={hired}
            onClick={() => setHired(true)}
          >
            {hired ? "Hired" : "Hire Ana"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Hris() {
  return (
    <section
      id="hris"
      className={`${s.block} ${s.wrap} ${s.hris}`}
      aria-labelledby="hris-title"
    >
      <div className={s.feature} style={{ marginTop: 0 }}>
        <Reveal>
          <span className={s.chip}>
            <span className={s.chipDot} aria-hidden="true">
              ₱0
            </span>
            Free with YAHSHUA One Payroll
          </span>
          <h2 id="hris-title" className={s.h2} style={{ marginTop: 22 }}>
            From job post to <span className={s.accent}>first payday.</span>
          </h2>
          <p className={s.sub}>
            YAHSHUA HRIS runs hiring, 201 files, DOLE reports and offboarding.
            It comes free with Payroll. Sign in with your YAHSHUA One account
            and your people flow into payroll. No exports.
          </p>
          <a
            href="https://yahshuahris.com"
            target="_blank"
            rel="noopener noreferrer"
            className={s.textLink}
          >
            See YAHSHUA HRIS <Arr />
          </a>
        </Reveal>
        <Reveal className={s.featureStage} direction="scale">
          <HiringCard />
        </Reveal>
      </div>
      <ul className={s.grid3} style={{ listStyle: "none", padding: 0 }}>
        {HRIS_MODULES.map((m, i) => (
          <li key={m.t}>
            <Reveal delay={(i % 3) * 60} className={s.mod}>
              <h3 className={s.modTitle}>{m.t}</h3>
              <p className={s.modText}>{m.d}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── 5. Individuals ── */
const DOCS = [
  { id: "2316", name: "BIR 2316", meta: "FY 2025" },
  { id: "pay", name: "Latest 3 payslips", meta: "Mar–May 2026" },
  { id: "coe", name: "Certificate of employment", meta: "May 2026" },
  { id: "tor", name: "Transcript of records", meta: "School" },
  { id: "id", name: "National ID", meta: "Government" },
];

export function Individuals() {
  const [picked, setPicked] = useState<string[]>(["2316", "pay", "coe"]);
  const [copied, setCopied] = useState(false);
  const toggle = (id: string) => {
    setCopied(false);
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  return (
    <section
      id="individuals"
      className={`${s.block} ${s.wrap}`}
      aria-labelledby="ind-title"
    >
      <div className={s.feature} style={{ marginTop: 0 }}>
        <Reveal>
          <span className={s.chip}>
            <span className={s.chipDot} aria-hidden="true">
              ✓
            </span>
            Just for you · early access
          </span>
          <h2 id="ind-title" className={s.h2} style={{ marginTop: 22 }}>
            Your papers, <span className={s.accent}>ready when they ask.</span>
          </h2>
          <p className={s.sub}>
            Payslips, your 2316, school records and government IDs, kept in one
            folder. When a bank, school or employer asks, pick the papers and
            send one link.
          </p>
          <ul className={s.points}>
            <li>Upload once.</li>
            <li>View-only links that expire.</li>
            <li>You choose what each person sees.</li>
          </ul>
          <div className={s.btns}>
            <Link href="/support" className={`${s.btn} ${s.btnPrimary}`}>
              Ask about early access <Arr />
            </Link>
          </div>
        </Reveal>
        <Reveal className={s.featureStage} direction="scale">
          <div className={s.win}>
            <div className={s.winBar}>
              <span className={s.winTitle}>Send to BPI Housing Loans</span>
              <span className={s.winStatus}>{picked.length} picked</span>
            </div>
            <div className={s.pane}>
              <ul className={s.docList}>
                {DOCS.map((d) => (
                  <li key={d.id}>
                    <button
                      type="button"
                      className={s.docBtn}
                      aria-pressed={picked.includes(d.id)}
                      onClick={() => toggle(d.id)}
                    >
                      <span className={s.box} aria-hidden="true">
                        {picked.includes(d.id) ? "✓" : ""}
                      </span>
                      {d.name}
                      <span className={s.docMeta}>{d.meta}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className={s.shareLine}>
                <span>yahshua.one/share/sample-packet</span>
                <button
                  type="button"
                  className={s.approve}
                  data-done={copied}
                  disabled={picked.length === 0}
                  onClick={() => setCopied(true)}
                >
                  {copied ? "Link ready" : "Make link"}
                </button>
              </div>
              <p
                className={s.caption}
                style={{ textAlign: "left" }}
                aria-live="polite"
              >
                {picked.length === 0
                  ? "Pick at least one paper."
                  : `View-only · expires in 7 days · ${picked.length} paper${picked.length > 1 ? "s" : ""}`}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── 6. Theo ── */
const THEO = {
  business: {
    q: "Why did payroll go up in May?",
    parts: [
      {
        t: "Payroll rose ₱ 48,200 from April. Most of it is holiday pay for May 1",
        n: 1,
      },
      { t: " and overtime approved on May 12", n: 2 },
      { t: ". Two new hires started May 4", n: 3 },
    ],
    end: ".",
    sources: [
      { name: "Payroll run · May 1–15", note: "Holiday pay, 16 people" },
      {
        name: "Overtime approvals · May 12",
        note: "Approved by the operations manager",
      },
      { name: "201 files · new hires", note: "Start date May 4, 2026" },
    ],
  },
  personal: {
    q: "How much tax did I pay last year?",
    parts: [
      { t: "₱ 42,071.20, all withheld by your employer", n: 1 },
      { t: ". That’s ₱ 1,180 less than in 2024", n: 2 },
    ],
    end: ".",
    sources: [
      { name: "BIR 2316 · FY 2025", note: "Total taxes withheld" },
      { name: "BIR 2316 · FY 2024", note: "Total taxes withheld" },
    ],
  },
};

export function Theo() {
  const [mode, setMode] = useState<"business" | "personal">("business");
  const [on, setOn] = useState<number | null>(1);
  const data = THEO[mode];

  return (
    <section
      id="theo"
      className={`${s.block} ${s.wrap}`}
      aria-labelledby="theo-title"
    >
      <div className={`${s.feature} ${s.flip}`} style={{ marginTop: 0 }}>
        <Reveal>
          <h2 id="theo-title" className={s.h2}>
            Ask Theo. <span className={s.accent}>It shows its work.</span>
          </h2>
          <p className={s.sub}>
            Theo is an optional assistant inside YAHSHUA One. It answers from
            your own payroll and records, and every figure links to where it
            came from. You pay as you go, with credits. Prefer ChatGPT, Claude
            or Gemini? Connect that instead.
          </p>
          <div className={s.btns}>
            <a
              href={demoUrl("home theo", "home")}
              target="_blank"
              rel="noopener noreferrer"
              className={`${s.btn} ${s.btnGhost}`}
            >
              See Theo in a demo <Arr />
            </a>
          </div>
        </Reveal>
        <Reveal className={s.featureStage} direction="scale">
          <div className={s.win}>
            <div className={s.winBar}>
              <span className={s.winTitle}>Theo</span>
              <span className={s.winStatus}>
                <span
                  className={s.tabs}
                  role="tablist"
                  aria-label="Sample question type"
                >
                  {(["business", "personal"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      role="tab"
                      aria-selected={mode === m}
                      className={s.tab}
                      style={{ padding: "4px 12px", fontSize: 13 }}
                      onClick={() => {
                        setMode(m);
                        setOn(1);
                      }}
                    >
                      {m === "business" ? "Business" : "Personal"}
                    </button>
                  ))}
                </span>
              </span>
            </div>
            <div className={s.pane}>
              <div className={s.chat} style={{ marginTop: 0 }}>
                <p className={s.msgMe}>{data.q}</p>
                <p className={s.answer}>
                  {data.parts.map((p) => (
                    <span key={p.n}>
                      {p.t}
                      <button
                        type="button"
                        className={s.fn}
                        aria-pressed={on === p.n}
                        aria-label={`Source ${p.n}`}
                        onClick={() => setOn(p.n)}
                      >
                        {p.n}
                      </button>
                    </span>
                  ))}
                  {data.end}
                </p>
                <ul className={s.sources}>
                  {data.sources.map((src, i) => (
                    <li
                      key={src.name}
                      className={s.source}
                      data-on={on === i + 1}
                    >
                      <span className={s.sourceName}>
                        {i + 1} · {src.name}
                      </span>
                      {src.note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── 7. Bring your AI ── */
export function BringYourAI() {
  return (
    <section
      className={`${s.block} ${s.wrap}`}
      aria-labelledby="ai-title"
      style={{ textAlign: "center" }}
    >
      <Reveal>
        <h2 id="ai-title" className={`${s.h2} ${s.center}`}>
          Bring the AI you already use.
        </h2>
        <p className={`${s.sub} ${s.center}`}>
          Connect ChatGPT, Claude or Gemini. An admin turns it on, it follows
          each person&rsquo;s role, and nothing changes without your OK.
        </p>
        <div className={s.aiRow}>
          {AI_NAMES.map((n) => (
            <span key={n} className={s.aiItem}>
              <span className={s.aiMark} aria-hidden="true">
                <AiLogo name={n} size={22} />
              </span>
              {n}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ── 8. Business price ── */
export function Price() {
  return (
    <section
      id="price"
      className={`${s.block} ${s.wrap}`}
      aria-labelledby="price-title"
    >
      <Reveal className={s.price}>
        <div>
          <h2 id="price-title" className={s.h2}>
            Pay for Payroll. <span className={s.accent}>HRIS is included.</span>
          </h2>
          <p className={s.sub}>
            ₱7,000 a month covers up to 100 employees, and ₱60 for each one
            after that. No setup fee. VAT not included. Try it free for 30
            days.
          </p>
          <div className={s.btns}>
            <a
              href={demoUrl("home price", "home")}
              target="_blank"
              rel="noopener noreferrer"
              className={`${s.btn} ${s.btnPrimary}`}
            >
              Book a free demo <Arr />
            </a>
            <Link href="/pricing" className={`${s.btn} ${s.btnGhost}`}>
              See pricing
            </Link>
          </div>
        </div>
        <div>
          <p className={s.priceLabel}>Getting started</p>
          <ol className={s.startList}>
            <li>Create your workspace.</li>
            <li>Upload the employee spreadsheet you already keep.</li>
            <li>Connect your AI, if you want to.</li>
            <li>Run your first cutoff and release payslips.</li>
          </ol>
        </div>
      </Reveal>
    </section>
  );
}

/* ── 10. Trust ── */
const TRUST = [
  { name: "BIR registered", img: "/BIR Registration Seal Badge_1.png" },
  { name: "SOC 2 Type II", img: "/SOC2 TYPE 2.png" },
  { name: "ISO 27001", img: "/ISO27001-certificate-logo-4 (1).png" },
  { name: "GDPR", img: "/EU GDPR.png" },
];

export function Trust() {
  return (
    <section
      id="certifications"
      className={`${s.block} ${s.wrap}`}
      aria-labelledby="trust-title"
      style={{ textAlign: "center" }}
    >
      <Reveal>
        <h2
          id="trust-title"
          className={`${s.h2} ${s.center}`}
          style={{ fontSize: "clamp(26px, 2.8vw, 36px)" }}
        >
          Registered with the BIR. Audited for security.
        </h2>
        <div className={s.trust}>
          {TRUST.map((t) => (
            <span key={t.name} className={s.trustItem}>
              <Image src={t.img} alt="" width={40} height={40} />
              {t.name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ── Banks ── */
const BANKS = [
  { name: "BDO", src: "/logos/banks/bdo.svg", w: 415, h: 145 },
  { name: "BPI", src: "/logos/banks/bpi.png", w: 128, h: 128 },
  { name: "Metrobank", src: "/logos/banks/metrobank.png", w: 128, h: 128 },
  { name: "RCBC", src: "/logos/banks/rcbc.png", w: 128, h: 128 },
  { name: "UnionBank", src: "/logos/banks/unionbank.svg", w: 542, h: 166 },
  { name: "China Bank", src: "/logos/banks/chinabank.png", w: 400, h: 38 },
  { name: "Sterling Bank", src: "/logos/banks/sterling.png", w: 182, h: 90 },
];

export function Banks() {
  return (
    <section
      id="banks"
      className={`${s.block} ${s.wrap}`}
      aria-labelledby="banks-title"
      style={{ textAlign: "center" }}
    >
      <Reveal>
        <h2 id="banks-title" className={`${s.h2} ${s.center}`}>
          Pay your team through <span className={s.accent}>your bank.</span>
        </h2>
        <p className={`${s.sub} ${s.center}`}>
          Approved payroll becomes a payout file in the format your bank asks
          for. No retyping account numbers.
        </p>
      </Reveal>
      <ul className={s.banks}>
        {BANKS.map((b, i) => (
          <li key={b.name}>
            <Reveal delay={i * 40} className={s.bank}>
              <span className={s.bankLogo}>
                <Image
                  src={b.src}
                  alt={`${b.name} logo`}
                  width={b.w}
                  height={b.h}
                />
              </span>
              <span className={s.bankName}>{b.name}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
