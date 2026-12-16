import Image from "next/image";

const CALENDLY = "https://calendly.com/clientrelations-abba/presentation?utm_source=platform&utm_medium=web&utm_campaign=yahshuaone";
const STATUS_DATE = "December 14, 2026";

type Status = "live" | "early" | "soon";

const STATUS_LABEL: Record<Status, string> = {
  live: "Available now",
  early: "Early access",
  soon: "Coming soon",
};

interface Row {
  name: string;
  status: Status;
  text: string;
  extra?: string;
  links?: { label: string; href: string; external?: boolean }[];
}

const ROWS: Row[] = [
  {
    name: "YAHSHUA One Payroll",
    status: "live",
    text: "Philippine payroll with SSS, PhilHealth, Pag-IBIG and BIR withholding tax, payslips, regular, 13th to 15th month, last pay and bonus runs, leave and attendance with an employee portal, and mobile apps for Android and iPhone. It generates the BIR, SSS, PhilHealth and Pag-IBIG files payroll needs; you download them and upload them to the agency portals yourself.",
    extra: "₱7,000 a month for up to 100 employees, ₱60 for each additional employee, no setup fee, VAT excluded, 30-day trial.",
    links: [{ label: "See Payroll", href: "/payroll" }, { label: "Pricing", href: "/pricing" }],
  },
  {
    name: "Theo, the AI assistant",
    status: "live",
    text: "Optional, inside Payroll. Theo answers questions from your company's own payroll records within each user's permissions, explains how a single payslip's net pay was computed, and drafts formulas, reports and payslip designs that a person saves or publishes. It runs on optional pay-as-you-go credits, and credit prices are not final.",
  },
  {
    name: "YAHSHUA One Numbers",
    status: "early",
    text: "Accounting, sales, purchases and stock. Ledger and journals with an approval flow, sales from quote to collection, purchases with three-way matching, bank reconciliation, fixed assets, and inventory with batches and expiry dates. Philippine withholding tax, the 2307 register and the seven books of accounts are included.",
    extra: "It is not priced yet. Book a demo and we will walk you through it.",
    links: [{ label: "Book a demo", href: CALENDLY, external: true }],
  },
  {
    name: "YAHSHUA HRIS",
    status: "live",
    text: "An app inside YAHSHUA One, opened from the same sign-in as Payroll. Employee management and 201 files, job posting and recruitment, leave, attendance and time tracking, DOLE compliance reports, and performance management.",
    extra: "Complimentary with YAHSHUA One Payroll. On its own, for companies that already have a payroll system, it is ₱7,000 a month for up to 100 employees, then ₱60 for each additional employee, with no setup fee, VAT excluded. If an HRIS-only company later takes Payroll, there is no additional monthly HRIS fee, and any applicable Payroll setup fee is charged as set out in the client agreement.",
    links: [{ label: "About HRIS", href: "/hris" }, { label: "Pricing", href: "/pricing" }],
  },
  {
    name: "Tax and compliance",
    status: "soon",
    text: "Withholding tax codes and the 2307 register are already in Numbers, and you can track the withholding tax owed each month and record your remittances. Preparing BIR returns such as 2550M/Q, 1601-EQ and 1604-E is not built yet.",
  },
];

const CONNECT = [
  "Payroll to Numbers: export and import. Payroll produces a journal file that you import into Numbers. Automatic posting is not available yet, and we have not published a date.",
  "HRIS and Payroll: employees, departments and users are shared between the two apps, so a change in one shows up in the other. Each company keeps its own data.",
  "Mobile: the YAHSHUA One app is on Google Play for Android and on the App Store for iPhone.",
];

const NOT_BUILT = [
  "Automatic posting of payroll into Numbers",
  "Manufacturing and project accounting",
  "E-invoicing",
  "Preparing or filing BIR returns",
  "Automatic reordering in stock (Numbers shows a reorder level and a Needs reorder flag)",
];

function chipStyle(status: Status): React.CSSProperties {
  const base: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", whiteSpace: "nowrap",
    fontFamily: "var(--font-geist-mono, monospace)", fontSize: 11, letterSpacing: "0.08em",
    textTransform: "uppercase", padding: "5px 11px", borderRadius: 999, border: "1px solid var(--line)",
  };
  if (status === "live") return { ...base, background: "var(--ink)", color: "#fff", borderColor: "var(--ink)" };
  if (status === "early") return { ...base, background: "var(--bg-tint)", color: "var(--accent-2)", borderColor: "var(--accent-2)" };
  return { ...base, background: "transparent", color: "var(--muted)", borderStyle: "dashed" };
}

const linkStyle: React.CSSProperties = {
  color: "var(--accent-2)", textDecoration: "underline", textUnderlineOffset: 3, fontSize: 14.5, fontWeight: 500,
};

export default function PlatformPage() {
  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>
      <nav style={{
        position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(14px)",
        background: "color-mix(in oklab, var(--bg) 78%, transparent)", borderBottom: "1px solid var(--line)",
      }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 28px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <a href="/" aria-label="YAHSHUA One home" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Image src="/logo.jpg" alt="YAHSHUA One" width={28} height={28} style={{ borderRadius: 8, objectFit: "cover", flexShrink: 0 }} priority />
            <span style={{ fontWeight: 600, letterSpacing: "-0.02em", fontSize: 16 }}>
              YAHSHUA <span style={{ color: "var(--muted)", fontWeight: 400 }}>One</span>
            </span>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <a href="/pricing" style={{ fontSize: 14, color: "var(--muted)" }}>Pricing</a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" style={{
              fontSize: 13.5, fontWeight: 500, color: "#fff", padding: "8px 16px",
              background: "var(--ink)", borderRadius: 999, whiteSpace: "nowrap",
            }}>Book a Free Demo</a>
          </div>
        </div>
      </nav>

      <main>
        <section style={{ maxWidth: 960, margin: "0 auto", padding: "72px 28px 40px" }}>
          <p style={{
            fontFamily: "var(--font-geist-mono, monospace)", fontSize: 11, letterSpacing: "0.12em",
            textTransform: "uppercase", color: "var(--muted)", margin: "0 0 18px",
          }}>
            Status as of {STATUS_DATE}
          </p>
          <h1 style={{
            fontSize: "clamp(2.25rem, 5.5vw, 3.75rem)", letterSpacing: "-0.04em", fontWeight: 500,
            lineHeight: 1.04, margin: "0 0 20px", maxWidth: 760,
            textWrap: "balance" as React.CSSProperties["textWrap"],
          }}>
            What YAHSHUA One does <span style={{ color: "var(--accent-2)" }}>today.</span>
          </h1>
          <p style={{ fontSize: 19, lineHeight: 1.6, color: "var(--muted)", maxWidth: 680, margin: 0 }}>
            YAHSHUA One is a back-office platform that starts with payroll. Payroll is live. Numbers, the accounting module, is in early access. YAHSHUA HRIS is an app inside YAHSHUA One, at the same price. Tax and compliance is coming soon. We update this page when a module changes status.
          </p>
        </section>

        <section aria-label="Module status" style={{ maxWidth: 960, margin: "0 auto", padding: "8px 28px 24px" }}>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, borderTop: "1px solid var(--line)" }}>
            {ROWS.map((row) => (
              <li key={row.name} style={{ borderBottom: "1px solid var(--line)", padding: "28px 0" }}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 16px", marginBottom: 12 }}>
                  <h2 style={{ fontSize: "clamp(1.25rem, 2.4vw, 1.6rem)", letterSpacing: "-0.025em", fontWeight: 500, margin: 0 }}>{row.name}</h2>
                  <span style={chipStyle(row.status)}>{STATUS_LABEL[row.status]}</span>
                </div>
                <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--muted)", margin: 0, maxWidth: 760 }}>{row.text}</p>
                {row.extra && (
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--ink-2)", margin: "10px 0 0", maxWidth: 760 }}>{row.extra}</p>
                )}
                {row.links && (
                  <p style={{ margin: "14px 0 0", display: "flex", flexWrap: "wrap", gap: "6px 22px" }}>
                    {row.links.map((l) => (
                      <a key={l.label} href={l.href} style={linkStyle} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section style={{ maxWidth: 960, margin: "0 auto", padding: "40px 28px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "36px 56px" }}>
          <div>
            <h2 style={{ fontSize: "clamp(1.25rem, 2.4vw, 1.6rem)", letterSpacing: "-0.025em", fontWeight: 500, margin: "0 0 14px" }}>How the modules connect today</h2>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {CONNECT.map((t) => (
                <li key={t} style={{ fontSize: 15.5, lineHeight: 1.65, color: "var(--muted)" }}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 style={{ fontSize: "clamp(1.25rem, 2.4vw, 1.6rem)", letterSpacing: "-0.025em", fontWeight: 500, margin: "0 0 14px" }}>Not built yet</h2>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {NOT_BUILT.map((t) => (
                <li key={t} style={{ fontSize: 15.5, lineHeight: 1.6, color: "var(--muted)" }}>{t}</li>
              ))}
            </ul>
            <p style={{ fontSize: 14.5, lineHeight: 1.6, color: "var(--soft)", margin: "14px 0 0" }}>
              We publish a date only when the product team has confirmed it.
            </p>
          </div>
        </section>

        <section style={{ maxWidth: 960, margin: "0 auto", padding: "40px 28px 88px" }}>
          <div style={{ border: "1px solid var(--line)", borderRadius: "var(--radius-xl)", background: "var(--surface)", padding: "32px 32px 34px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
            <div style={{ maxWidth: 560 }}>
              <h2 style={{ fontSize: "clamp(1.25rem, 2.4vw, 1.6rem)", letterSpacing: "-0.025em", fontWeight: 500, margin: "0 0 8px" }}>See what is live, on your own numbers.</h2>
              <p style={{ fontSize: 15.5, lineHeight: 1.65, color: "var(--muted)", margin: 0 }}>
                Book a free 30-minute demo. We will show Payroll and Numbers as they are today, and tell you plainly what is still to come.
              </p>
            </div>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" style={{
              display: "inline-flex", alignItems: "center", height: 44, padding: "0 20px", borderRadius: 999,
              background: "var(--ink)", color: "#fff", fontWeight: 500, fontSize: 14.5, whiteSpace: "nowrap",
            }}>Book a Free Demo</a>
          </div>
        </section>
      </main>

      <footer style={{ padding: "40px 0", borderTop: "1px solid var(--line)", color: "var(--muted)", fontSize: 14 }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <nav style={{ display: "flex", gap: 20, flexWrap: "wrap" }} aria-label="Footer">
            {[{ label: "Home", href: "/" }, { label: "Payroll", href: "/payroll" }, { label: "Pricing", href: "/pricing" }, { label: "Support", href: "/support" }, { label: "Updates", href: "/updates" }].map((link) => (
              <a key={link.label} href={link.href} style={{ color: "var(--muted)" }}>{link.label}</a>
            ))}
          </nav>
          <span style={{ fontSize: 13, color: "var(--soft)" }}>© 2026 The ABBA Initiative (OPC). All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
