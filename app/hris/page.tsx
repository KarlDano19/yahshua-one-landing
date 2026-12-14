"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { trackEvent } from "@/lib/analytics";
import { HRIS_FAQS } from "./faqs";

const CALENDLY_URL = "https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=web&utm_campaign=yahshuaone";
const HRIS_SITE = "https://yahshuahris.com";

/* ── Intersection observer ── */
function useInView<T extends Element = HTMLDivElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ── Reveal wrapper ── */
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useInView();
  return (
    <div ref={ref}
      className={`reveal${visible ? " visible" : ""}${className ? " " + className : ""}`}
      style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ── Hero entrance: CSS-only, so it shows before JavaScript loads ── */
function HeroIn({ children, delay = 0, from = "up" }: { children: React.ReactNode; delay?: number; from?: "up" | "left" }) {
  return (
    <div className={`hero-in${from === "left" ? " hero-in-left" : ""}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
      <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function External({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M4 2H10V8M10 2L2.5 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BothWays() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M2 4H20M20 4L16.5 1M2 8H20M2 8L5.5 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FaqItem({ q, a, delay }: { q: string; a: string; delay: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={delay}>
      <div style={{ borderRadius: "var(--radius)", background: "var(--surface)", border: "1px solid var(--line)" }}>
        <button onClick={() => setOpen(v => !v)} aria-expanded={open} style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
          padding: "20px 24px", cursor: "pointer", textAlign: "left", background: "none", border: "none",
          color: "var(--ink)", fontWeight: 500, fontSize: 15, fontFamily: "inherit",
        }}>
          {q}
          <span aria-hidden style={{
            flexShrink: 0, fontSize: 20, color: "var(--accent-2)", fontWeight: 300, display: "inline-block",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            transition: "transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
          }}>+</span>
        </button>
        <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows 0.32s cubic-bezier(0.16, 1, 0.3, 1)" }}>
          <div style={{ overflow: "hidden", minHeight: 0 }}>
            <div style={{ borderTop: "1px solid var(--line)", padding: "16px 24px 20px" }}>
              <div style={{ fontSize: 14, lineHeight: 1.7, color: "var(--muted)", margin: 0 }}>{a}</div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ── Content ── */
const COVERS: { title: string; text: string }[] = [
  { title: "Employee management and 201 files", text: "One record for every employee. It is stored in YAHSHUA One, so Payroll reads the same details." },
  { title: "Job posting and recruitment", text: "Post openings and manage hiring in the same place as your people records." },
  { title: "Leave", text: "Handle leave requests alongside each employee's record." },
  { title: "Attendance and time tracking", text: "Track attendance and time for your team, kept with their records." },
  { title: "DOLE compliance reports", text: "Reports for DOLE requirements, drawn from your employee records." },
  { title: "Performance management", text: "Run performance reviews in the same app as everything else about your people." },
];

const SHARED: { title: string; text: string }[] = [
  { title: "Employees", text: "Add an employee in HRIS and the same details are in Payroll. Add one in Payroll and they are already in HRIS." },
  { title: "Departments", text: "Add a department in HRIS and the Payroll employee form lists it right away." },
  { title: "Users", text: "Add a user in HRIS and they show up in Payroll as a pending user, without anyone setting them up a second time." },
];

const STEPS: { title: string; text: string }[] = [
  { title: "Choose HRIS", text: "In YAHSHUA One, pick HRIS when you set up your company. Take it on its own or with Payroll." },
  { title: "Start the trial", text: "There is a 30-day trial and no setup fee. The price is the same as Payroll." },
  { title: "Open it from one sign-in", text: "HRIS opens inside YAHSHUA One, already signed in. Add Payroll later at no extra charge." },
];

/* ══════════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════════ */
export default function HrisPage() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);
  const [ctaOpen, setCtaOpen] = useState(false);
  const [demoSource, setDemoSource] = useState("direct");

  // Demo box: count how it is opened, and how often it is closed without a choice.
  const demoChoiceMade = useRef(false);
  const demoWasOpen = useRef(false);
  const openDemo = (ctaLocation: string) => {
    trackEvent("demo_modal_open", { cta_location: `hris ${ctaLocation}` });
    setDemoSource(`hris ${ctaLocation}`);
    setCtaOpen(true);
  };
  useEffect(() => {
    if (ctaOpen) {
      demoWasOpen.current = true;
      demoChoiceMade.current = false;
    } else if (demoWasOpen.current) {
      demoWasOpen.current = false;
      if (!demoChoiceMade.current) trackEvent("demo_modal_dismiss");
    }
  }, [ctaOpen]);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 8);
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setCtaOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const btnBase: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: 8, height: 44, padding: "0 18px",
    borderRadius: 999, border: "1px solid transparent", fontWeight: 500, fontSize: 14.5,
    cursor: "pointer", textDecoration: "none",
    transition: "background .2s ease, border-color .2s ease, box-shadow .2s ease",
    fontFamily: "inherit",
  };
  const btnPrimary: React.CSSProperties = {
    ...btnBase, background: "var(--ink)", color: "#fff", borderColor: "var(--ink)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 1px 2px rgba(15,17,21,0.18)",
  };
  const btnGhost: React.CSSProperties = { ...btnBase, background: "transparent", color: "var(--ink)", borderColor: "var(--line)" };
  const btnSm: React.CSSProperties = { height: 36, padding: "0 14px", fontSize: 13.5 };
  const btnHeroPrimary: React.CSSProperties = {
    ...btnBase, background: "#F7F6F1", color: "var(--ink)", borderColor: "#F7F6F1",
    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
  };
  const btnHeroGhost: React.CSSProperties = {
    ...btnBase, background: "transparent", color: "oklch(0.82 0.01 250)", borderColor: "oklch(0.3 0.015 250)",
  };
  const headingStyle: React.CSSProperties = { fontSize: "clamp(1.75rem, 4vw, 2.5rem)", letterSpacing: "-0.025em", fontWeight: 500, margin: "0 0 14px", lineHeight: 1.12 };
  const appItem: React.CSSProperties = {
    display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8,
    color: "var(--ink)", textDecoration: "none", fontSize: 14, transition: "background .15s ease",
  };

  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh" }}>

      {/* ── NAV ── */}
      <div className="nav-wide" style={{
        position: "sticky", top: 0, zIndex: 50,
        backdropFilter: "blur(14px)",
        background: "color-mix(in oklab, var(--bg) 78%, transparent)",
        borderBottom: navScrolled ? "1px solid var(--line)" : "1px solid transparent",
        transition: "border-color .2s ease",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px" }}>
          <div style={{ height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
            <a href="/" style={{ display: "flex", alignItems: "center", gap: 10 }} aria-label="YAHSHUA One home">
              <Image src="/logo.jpg" alt="YAHSHUA One" width={28} height={28} style={{ borderRadius: 8, objectFit: "cover", flexShrink: 0 }} priority />
              <span style={{ fontWeight: 600, letterSpacing: "-0.02em", fontSize: 16 }}>
                YAHSHUA <span style={{ color: "var(--muted)", fontWeight: 400 }}>One</span>
              </span>
              <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4, background: "var(--accent-50)", color: "var(--accent-2)", fontFamily: "var(--font-geist-mono, monospace)", letterSpacing: "0.04em", fontWeight: 500, marginLeft: 2 }}>HRIS</span>
            </a>
            <nav className="nav-links" aria-label="Primary">
              {[
                { label: "What it covers", href: "#covers" },
                { label: "With Payroll",   href: "#together" },
                { label: "Pricing",        href: "/pricing" },
                { label: "FAQ",            href: "#faq" },
                { label: "Support",        href: "/support" },
                { label: "← All modules", href: "/#modules" },
              ].map((link) => (
                <a key={link.label} href={link.href}
                  style={{ padding: "8px 12px", borderRadius: 8, fontSize: 14, color: "var(--ink-2)", transition: "background .15s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-tint)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                  {link.label}
                </a>
              ))}
              <div style={{ position: "relative" }}
                onMouseEnter={() => setAppsOpen(true)}
                onMouseLeave={() => setAppsOpen(false)}>
                <button style={{
                  display: "flex", alignItems: "center", gap: 5,
                  padding: "8px 12px", borderRadius: 8, fontSize: 14, color: "var(--ink-2)",
                  background: appsOpen ? "var(--bg-tint)" : "transparent",
                  border: "none", cursor: "pointer", fontFamily: "inherit",
                  transition: "background .15s ease",
                }}>
                  Apps
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" style={{ transition: "transform .15s ease", transform: appsOpen ? "rotate(180deg)" : "rotate(0deg)", opacity: 0.6 }}>
                    <path d="M2 4L5.5 7.5L9 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {appsOpen && (
                  <div style={{
                    position: "absolute", top: "calc(100% + 6px)", left: "50%", transform: "translateX(-50%)",
                    background: "var(--bg)", border: "1px solid var(--line)",
                    borderRadius: 12, padding: 6, minWidth: 220,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
                    zIndex: 100,
                  }}>
                    <a href="/payroll" style={appItem}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-tint)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                      <Image src="/logo.jpg" alt="" width={22} height={22} style={{ borderRadius: 6, objectFit: "cover", flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 13, lineHeight: 1.3 }}>YAHSHUA One Payroll</div>
                        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 1 }}>Automated payroll & compliance</div>
                      </div>
                    </a>
                    <a href="/hris" style={appItem}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-tint)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                      <Image src="/hris-logo.jpg" alt="" width={22} height={22} style={{ borderRadius: 6, objectFit: "cover", flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 13, lineHeight: 1.3 }}>YAHSHUA HRIS</div>
                        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 1 }}>Hiring, 201 files & DOLE reports</div>
                      </div>
                    </a>
                  </div>
                )}
              </div>
            </nav>
            <div className="nav-cta">
              <a href="https://app.yahshua.one/" style={{ ...btnGhost, ...btnSm }}>Sign in</a>
              <button onClick={() => openDemo("header")} style={{ ...btnPrimary, ...btnSm }}>Book a Demo <Arrow /></button>
            </div>
            <button className="nav-burger" onClick={() => setMobileNavOpen(v => !v)} aria-label="Toggle menu" aria-expanded={mobileNavOpen}>
              {mobileNavOpen
                ? <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                : <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 6H17M3 10H17M3 14H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              }
            </button>
          </div>
          <div className={`mobile-menu${mobileNavOpen ? " open" : ""}`}>
            {[
              { label: "What it covers", href: "#covers" },
              { label: "With Payroll",   href: "#together" },
              { label: "Pricing",        href: "/pricing" },
              { label: "Platform",       href: "/platform" },
              { label: "FAQ",            href: "#faq" },
              { label: "Support",        href: "/support" },
              { label: "Payroll",        href: "/payroll" },
              { label: "← All modules", href: "/#modules" },
            ].map((link) => (
              <a key={link.label} href={link.href} className="mobile-menu__link" onClick={() => setMobileNavOpen(false)}>{link.label}</a>
            ))}
            <hr />
            <div className="mobile-menu__ctas">
              <a href="https://app.yahshua.one/" style={{ ...btnGhost, ...btnSm }}>Sign in</a>
              <button onClick={() => { setMobileNavOpen(false); openDemo("mobile menu"); }} style={{ ...btnPrimary, ...btnSm }}>Book a Free Demo <Arrow /></button>
            </div>
          </div>
        </div>
      </div>

      {/* ── HERO (dark) ── */}
      <div style={{ background: "var(--ink)", color: "#F7F6F1" }}>
        <header style={{ padding: "72px 0 64px", position: "relative", overflow: "hidden" }}>
          <div style={{
            position: "absolute", top: -180, left: "50%", transform: "translateX(-50%)",
            width: 1100, height: 600, pointerEvents: "none", zIndex: 0, filter: "blur(20px)",
            background: "radial-gradient(45% 55% at 50% 30%, oklch(0.78 0.13 215 / 0.22), transparent 70%), radial-gradient(35% 45% at 30% 50%, oklch(0.5 0.1 215 / 0.18), transparent 70%)",
          }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px", position: "relative", zIndex: 1 }}>
            <div className="grid-2col-hero">

              <div>
                <HeroIn delay={20}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 22 }}>
                    <Image src="/hris-logo.jpg" alt="YAHSHUA HRIS logo" width={36} height={36} style={{ borderRadius: 9, objectFit: "cover" }} priority />
                    <span style={{ fontSize: 12.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "oklch(0.68 0.01 250)", fontFamily: "var(--font-geist-mono, monospace)" }}>
                      YAHSHUA HRIS
                    </span>
                  </div>
                </HeroIn>
                <HeroIn delay={60}>
                  <h1 style={{
                    margin: "0 0 22px",
                    fontSize: "clamp(40px, 5.2vw, 68px)",
                    lineHeight: 1.0, letterSpacing: "-0.04em", fontWeight: 300,
                    color: "#F7F6F1",
                    textWrap: "balance" as React.CSSProperties["textWrap"],
                  }}>
                    HR and payroll on{" "}
                    <em style={{ fontStyle: "normal", color: "var(--accent-3)", fontWeight: 800 }}>one employee record.</em>
                  </h1>
                </HeroIn>
                <HeroIn delay={120}>
                  <p style={{ fontSize: 18, lineHeight: 1.65, color: "oklch(0.68 0.01 250)", maxWidth: 520, margin: "0 0 32px" }}>
                    YAHSHUA HRIS is an app inside YAHSHUA One. Keep 201 files, hiring, leave, attendance and DOLE reports in one place, opened from the same sign-in as Payroll. Add an employee, a department or a user in one app and it is there in the other.
                  </p>
                </HeroIn>
                <HeroIn delay={180}>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <button onClick={() => openDemo("hero")} style={btnHeroPrimary}>Book a Free Demo <Arrow /></button>
                    <a href="#covers" style={btnHeroGhost}>See what it covers</a>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.55, color: "oklch(0.68 0.01 250)", maxWidth: 520, margin: "18px 0 0" }}>
                    ₱7,000 a month for up to 100 employees, before VAT. No setup fee, 30-day trial.{" "}
                    <a href="/pricing" style={{ color: "var(--accent-3)", textDecoration: "underline", textUnderlineOffset: 2 }}>See full pricing</a>
                  </p>
                  <p style={{ fontSize: 14, lineHeight: 1.55, color: "oklch(0.68 0.01 250)", maxWidth: 520, margin: "8px 0 0" }}>
                    YAHSHUA HRIS also has its own website:{" "}
                    <a href={HRIS_SITE} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-3)", textDecoration: "underline", textUnderlineOffset: 2, display: "inline-flex", alignItems: "center", gap: 4 }}>
                      yahshuahris.com <External />
                    </a>
                  </p>
                </HeroIn>
              </div>

              {/* Right: what stays in step */}
              <HeroIn from="left" delay={80}>
                <div style={{
                  borderRadius: 18, padding: "26px 26px 22px",
                  background: "oklch(0.17 0.012 250)",
                  border: "1px solid oklch(0.26 0.014 250)",
                  boxShadow: "0 40px 100px rgba(0,0,0,0.55)",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, paddingBottom: 20, borderBottom: "1px solid oklch(0.26 0.014 250)" }}>
                    <Image src="/hris-logo.jpg" alt="" width={48} height={48} style={{ borderRadius: 12, objectFit: "cover", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 600, color: "#F7F6F1", letterSpacing: "-0.01em" }}>YAHSHUA HRIS</div>
                      <div style={{ fontSize: 13, color: "oklch(0.62 0.01 250)", marginTop: 2 }}>An app inside YAHSHUA One</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 12.5, color: "oklch(0.62 0.01 250)", fontFamily: "var(--font-geist-mono, monospace)", letterSpacing: "0.04em", textTransform: "uppercase", margin: "18px 0 6px" }}>
                    Shared with Payroll, both ways
                  </div>
                  {[
                    ["Employees", "Same details in both apps"],
                    ["Departments", "Listed in Payroll right away"],
                    ["Users", "Added once, shown in both"],
                  ].map(([name, note], i) => (
                    <div key={name} style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14,
                      padding: "14px 0", borderTop: i === 0 ? "none" : "1px solid oklch(0.24 0.012 250)",
                    }}>
                      <div>
                        <div style={{ fontSize: 15.5, fontWeight: 500, color: "#F7F6F1" }}>{name}</div>
                        <div style={{ fontSize: 13, color: "oklch(0.62 0.01 250)", marginTop: 2 }}>{note}</div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--accent-3)", flexShrink: 0 }}>
                        <span style={{ fontSize: 11.5, fontFamily: "var(--font-geist-mono, monospace)", padding: "3px 8px", borderRadius: 6, border: "1px solid oklch(0.32 0.02 250)", color: "oklch(0.8 0.01 250)" }}>HRIS</span>
                        <BothWays />
                        <span style={{ fontSize: 11.5, fontFamily: "var(--font-geist-mono, monospace)", padding: "3px 8px", borderRadius: 6, border: "1px solid oklch(0.32 0.02 250)", color: "oklch(0.8 0.01 250)" }}>Payroll</span>
                      </div>
                    </div>
                  ))}
                  <p style={{ margin: "6px 0 0", paddingTop: 16, borderTop: "1px solid oklch(0.24 0.012 250)", fontSize: 13, lineHeight: 1.6, color: "oklch(0.62 0.01 250)" }}>
                    Employee records are stored in YAHSHUA One. HRIS and Payroll both use them.
                  </p>
                </div>
              </HeroIn>

            </div>
          </div>
        </header>
      </div>

      {/* ── STAT STRIP ── */}
      <section style={{ borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="stat-strip">
            {[
              ["1", "Sign-in for HRIS and Payroll"],
              ["3", "Kinds of records shared both ways: employees, departments and users"],
              ["30 days", "Free trial before you decide"],
              ["₱0", "Setup fee"],
            ].map(([value, label], i) => (
              <div key={label} className="stat-item" style={{ padding: "40px 28px" }}>
                <Reveal delay={i * 40}>
                  <div style={{ fontSize: "clamp(38px, 4.8vw, 60px)", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: 1, marginBottom: 10 }}>
                    <em style={{ fontStyle: "normal", color: "var(--accent-2)" }}>{value}</em>
                  </div>
                  <div style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.5 }}>{label}</div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT IT COVERS ── */}
      <section id="covers" style={{ padding: "clamp(64px, 8vw, 100px) 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px" }}>
          <Reveal>
            <h2 style={{ ...headingStyle, maxWidth: 640 }}>Everything about your people, in one app.</h2>
            <p style={{ margin: "0 0 40px", fontSize: 16, lineHeight: 1.65, color: "var(--muted)", maxWidth: 620 }}>
              YAHSHUA HRIS covers the HR work Philippine companies do every week, and it opens from the same sign-in as the rest of YAHSHUA One.
            </p>
          </Reveal>
          <div>
            {COVERS.map((item, i) => (
              <Reveal key={item.title} delay={i * 30}>
                <div className="feature-row">
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.015em" }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: "var(--muted)", maxWidth: 560 }}>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WITH PAYROLL (dark panel) ── */}
      <section id="together" style={{ background: "var(--ink)", color: "#F7F6F1", padding: "clamp(64px, 8vw, 100px) 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(50% 60% at 85% 0%, oklch(0.78 0.13 215 / 0.14), transparent 65%)" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px", position: "relative", zIndex: 1 }}>
          <Reveal>
            <h2 style={{ ...headingStyle, color: "#F7F6F1", maxWidth: 640 }}>Add it once. See it in both apps.</h2>
            <p style={{ margin: "0 0 44px", fontSize: 16, lineHeight: 1.65, color: "oklch(0.68 0.01 250)", maxWidth: 640 }}>
              Your employee records live in YAHSHUA One, and YAHSHUA HRIS and Payroll both use them. A change in one app shows up in the other, and each company keeps its own data.
            </p>
          </Reveal>
          <div className="grid-3">
            {SHARED.map((item, i) => (
              <Reveal key={item.title} delay={i * 50}>
                <div style={{ borderTop: "1px solid oklch(0.3 0.015 250)", paddingTop: 22, height: "100%" }}>
                  <h3 style={{ margin: "0 0 10px", fontSize: 20, fontWeight: 500, letterSpacing: "-0.02em", color: "var(--accent-3)" }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: "oklch(0.72 0.01 250)" }}>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <p style={{ margin: "44px 0 0", fontSize: 14.5, lineHeight: 1.65, color: "oklch(0.62 0.01 250)", maxWidth: 640 }}>
              Want HRIS without Payroll? That works too, at the same price, and you can add Payroll later at no extra charge.{" "}
              <a href="/payroll" style={{ color: "var(--accent-3)", textDecoration: "underline", textUnderlineOffset: 2 }}>See YAHSHUA One Payroll</a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── HOW YOU START ── */}
      <section id="start" style={{ padding: "clamp(64px, 8vw, 100px) 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px" }}>
          <Reveal>
            <h2 style={{ ...headingStyle, maxWidth: 640 }}>Start in three steps.</h2>
          </Reveal>
          <div className="grid-3" style={{ marginTop: 36 }}>
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 50}>
                <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", padding: "28px 26px", height: "100%" }}>
                  <div style={{ fontSize: 40, fontWeight: 300, letterSpacing: "-0.04em", lineHeight: 1, color: "var(--accent-2)", marginBottom: 18 }}>{i + 1}</div>
                  <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 500, letterSpacing: "-0.015em" }}>{step.title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: "var(--muted)" }}>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── BACKLINK TO THE HRIS SITE ── */}
      <section style={{ background: "var(--bg-tint)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Image src="/hris-logo.jpg" alt="" width={44} height={44} style={{ borderRadius: 11, objectFit: "cover", flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 17, fontWeight: 500, letterSpacing: "-0.015em" }}>YAHSHUA HRIS also has its own website.</div>
              <div style={{ fontSize: 14, color: "var(--muted)", marginTop: 3 }}>At the same price as on this site.</div>
            </div>
          </div>
          <a href={HRIS_SITE} target="_blank" rel="noopener noreferrer" style={btnGhost}>
            Visit yahshuahris.com <External size={13} />
          </a>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" style={{ padding: "80px 0" }}>
        <div style={{ maxWidth: 768, margin: "0 auto", padding: "0 28px" }}>
          <Reveal>
            <h2 style={{ ...headingStyle, margin: "0 0 36px" }}>HRIS questions, answered.</h2>
          </Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {HRIS_FAQS.map((f, i) => (
              <FaqItem key={f.q} delay={i * 30} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="book-demo" style={{ borderTop: "1px solid var(--line)" }}>
        <div style={{ background: "var(--ink)", paddingTop: "clamp(56px, 8vw, 100px)", paddingBottom: "clamp(56px, 8vw, 100px)", paddingLeft: 28, paddingRight: 28, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(60% 80% at 50% 110%, oklch(0.78 0.13 215 / 0.22), transparent 60%)" }} />
          <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
            <Reveal>
              <h2 style={{ fontSize: "clamp(34px, 5.2vw, 66px)", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: 1.02, margin: "0 0 18px", color: "#fff" }}>
                One record for<br />every employee.
              </h2>
              <p style={{ color: "oklch(0.65 0.01 250)", fontSize: 18, maxWidth: 480, margin: "0 auto 36px", lineHeight: 1.6 }}>
                See YAHSHUA HRIS in action. Book a free 30-minute demo with our team.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={() => openDemo("closing section")} style={{ ...btnBase, background: "#fff", color: "var(--ink)", borderColor: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,0.12)" }}>
                  Book a Free Demo <Arrow />
                </button>
                <a href={HRIS_SITE} target="_blank" rel="noopener noreferrer" style={{ ...btnBase, background: "transparent", color: "#fff", borderColor: "oklch(0.35 0.02 250)" }}>
                  Visit yahshuahris.com <External size={13} />
                </a>
              </div>
              <p style={{ margin: "28px 0 0", fontSize: 14, color: "oklch(0.58 0.01 250)" }}>
                Already a YAHSHUA client?{" "}
                <a href="/support" style={{ color: "var(--accent-3)", textDecoration: "underline", textUnderlineOffset: 2 }}>Get help from support</a>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "40px 0", borderTop: "1px solid var(--line)", color: "var(--muted)", fontSize: 14 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Image src="/logo.jpg" alt="YAHSHUA One" width={24} height={24} style={{ borderRadius: 6, objectFit: "cover", flexShrink: 0 }} />
            <span style={{ fontWeight: 600, fontSize: 14, color: "var(--ink)" }}>YAHSHUA One</span>
          </a>
          <nav style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {[
              { label: "Home", href: "/" },
              { label: "Modules", href: "/#modules" },
              { label: "Payroll", href: "/payroll" },
              { label: "Support", href: "/support" },
              { label: "Updates", href: "/updates" },
              { label: "Platform status", href: "/platform" },
              { label: "Pricing", href: "/pricing" },
              { label: "yahshuahris.com", href: HRIS_SITE },
            ].map((link) => (
              <a key={link.label} href={link.href}
                {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                style={{ color: "var(--muted)", transition: "color .15s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}>
                {link.label}
              </a>
            ))}
          </nav>
          <span style={{ fontSize: 13, color: "var(--soft)" }}>© 2026 The ABBA Initiative (OPC). All rights reserved.</span>
        </div>
      </footer>

      {/* ── DEMO MODAL ── */}
      {ctaOpen && (
        <div
          onClick={() => setCtaOpen(false)}
          role="dialog" aria-modal="true" aria-label="Book a free demo"
          style={{
            position: "fixed", inset: 0, zIndex: 300,
            background: "rgba(10,14,20,0.72)", backdropFilter: "blur(8px)",
            display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: "var(--bg)", borderRadius: 20,
              border: "1px solid var(--line)",
              padding: "44px 36px 36px",
              maxWidth: 420, width: "100%",
              boxShadow: "0 40px 100px rgba(0,0,0,0.28)",
              position: "relative",
            }}
          >
            <button
              onClick={() => setCtaOpen(false)}
              aria-label="Close"
              style={{
                position: "absolute", top: 16, right: 16,
                width: 30, height: 30, borderRadius: "50%",
                border: "1px solid var(--line)", background: "var(--surface)",
                color: "var(--muted)", cursor: "pointer",
                display: "grid", placeItems: "center", fontSize: 17, lineHeight: 1,
                fontFamily: "inherit",
              }}
            >×</button>

            <h3 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 500, letterSpacing: "-0.02em", color: "var(--ink)" }}>
              Are you a current YAHSHUA client?
            </h3>
            <p style={{ margin: "0 0 24px", fontSize: 14, color: "var(--muted)", lineHeight: 1.5 }}>
              Let us point you to the right place.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <a
                href={`${CALENDLY_URL}&utm_content=${encodeURIComponent(demoSource)}`}
                target="_blank" rel="noopener noreferrer"
                onClick={() => { demoChoiceMade.current = true; setCtaOpen(false); }}
                style={{
                  display: "flex", flexDirection: "column", gap: 3, padding: "16px 20px",
                  borderRadius: 12, background: "var(--ink)", border: "1px solid var(--ink)",
                  textDecoration: "none",
                }}
              >
                <span style={{ fontWeight: 500, fontSize: 15, color: "#fff" }}>I&apos;m new to YAHSHUA</span>
                <span style={{ fontSize: 13, color: "oklch(0.58 0.01 250)" }}>Book a free demo with our team</span>
              </a>

              <a
                href="/support"
                onClick={() => { demoChoiceMade.current = true; trackEvent("existing_client_click"); setCtaOpen(false); }}
                style={{
                  display: "flex", flexDirection: "column", gap: 3, padding: "16px 20px",
                  borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)",
                  textDecoration: "none",
                }}
              >
                <span style={{ fontWeight: 500, fontSize: 15, color: "var(--ink)" }}>Yes, I&apos;m an existing client</span>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>Get help from support or your account manager</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
