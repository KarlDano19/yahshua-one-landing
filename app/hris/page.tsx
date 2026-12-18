"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { preload } from "react-dom";
import { trackEvent } from "@/lib/analytics";
import { FullscreenPill, requestVideoFullscreen, useCanFullscreen, useSoundFullscreen } from "@/app/components/SoundFullscreen";
import { HRIS_FAQS } from "./faqs";
import { HRIS_PRICING_RULES, PRICING_INQUIRY_TEXT } from "@/lib/pricing-rules";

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

/* ── Count-up animation ── */
function useCountUp(from: number, to: number, duration: number, active: boolean): number {
  const [val, setVal] = useState(to);
  const rafRef = useRef<number>(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 4);
      setVal(from + (to - from) * ease);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, from, to, duration]);
  return val;
}

/* ── Reveal wrapper ── */
function Reveal({ children, delay = 0, className = "", direction = "up" }: {
  children: React.ReactNode; delay?: number; className?: string;
  direction?: "up" | "left" | "right" | "scale" | "clip" | "blur" | "img";
}) {
  const { ref, visible } = useInView();
  const base =
    direction === "left"  ? "reveal-left"  :
    direction === "right" ? "reveal-right" :
    direction === "scale" ? "reveal-scale" :
    direction === "clip"  ? "reveal-clip"  :
    direction === "blur"  ? "reveal-blur"  :
    direction === "img"   ? "reveal-img"   :
    "reveal";
  return (
    <div ref={ref}
      className={`${base}${visible ? " visible" : ""}${className ? " " + className : ""}`}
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

function Dot({ light = false }: { light?: boolean }) {
  return (
    <span style={{
      display: "inline-block", width: 6, height: 6, borderRadius: "50%",
      background: light ? "var(--accent-3)" : "var(--accent)",
      boxShadow: light ? "0 0 0 4px oklch(0.78 0.13 215 / 0.2)" : "0 0 0 4px var(--accent-glow)",
      flexShrink: 0,
    }} />
  );
}

function Check({ size = 14, color = "var(--accent-2)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
      <path d="M2.5 7L5.5 10L11.5 4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AnimatedStat({ from, to, format, delay, lbl }: {
  from: number; to: number; format: (v: number) => string; delay: number; lbl: string;
}) {
  const { ref, visible } = useInView<HTMLDivElement>(0.3);
  const val = useCountUp(from, to, 1400, visible);
  return (
    <div ref={ref} className="stat-item" style={{ padding: "40px 28px" }}>
      <Reveal delay={delay}>
        <div style={{ fontSize: "clamp(38px, 4.8vw, 60px)", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: 1, marginBottom: 10 }}>
          <em style={{ fontStyle: "normal", color: "var(--accent-2)" }}>{format(val)}</em>
        </div>
        <div style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.5 }}>{lbl}</div>
      </Reveal>
    </div>
  );
}

function External({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M4 2H10V8M10 2L2.5 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── Looping screen recordings ──
   They ship with preload="none", so nothing downloads until the clip is near the screen. Each clip plays only
   while it is on screen. Reduced-motion, data-saver and 2G visitors get the still image and a Play button.
   Each clip carries its narration. It loops muted; "Fullscreen with sound" plays it from the start with sound. */
function mayAutoplay(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData) return false;
  if (conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g") return false;
  return true;
}

function LoopClip({ src, poster, label, width, height }: { src: string; poster: string; label: string; width: number; height: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);
  const canFullscreen = useCanFullscreen();
  const { enter: enterFullscreen, active: fsActive } = useSoundFullscreen(ref, { shouldResume: () => !userPaused.current });

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    let obs: IntersectionObserver | undefined;
    if (mayAutoplay()) {
      let onScreen = false;
      const sync = () => { if (fsActive.current) return; if (onScreen && !userPaused.current) el.play().catch(() => {}); else el.pause(); };
      obs = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); }, { threshold: 0.35 });
      obs.observe(el);
    }
    return () => { obs?.disconnect(); el.removeEventListener("play", onPlay); el.removeEventListener("pause", onPause); };
  }, [near, fsActive]);

  const toggle = () => {
    const el = ref.current;
    if (!el || fsActive.current) return;
    if (el.paused) { userPaused.current = false; el.play().catch(() => {}); }
    else { userPaused.current = true; el.pause(); }
  };

  // The frame (radius, border, shadow) comes from the .showcase-img rules in globals.css, as on /payroll.
  return (
    <div ref={holder} style={{ position: "relative", width: "100%", aspectRatio: `${width} / ${height}` }}>
      {near && (
        <>
          <video ref={ref} muted loop playsInline preload="none" poster={poster} aria-label={label} onClick={toggle}
            style={{ width: "100%", height: "100%", display: "block", cursor: "pointer", background: "#fff" }}>
            <source src={src} type="video/mp4" />
          </video>
          {canFullscreen && (
            <FullscreenPill
              onClick={() => { trackEvent("video_fullscreen", { page: "hris", clip: label }); enterFullscreen(); }}
              style={{ right: 54, bottom: 12 }}
            />
          )}
          <button onClick={toggle} aria-label={playing ? "Pause the clip" : "Play the clip"} style={{
            position: "absolute", right: 12, bottom: 12, width: 34, height: 34, borderRadius: "50%",
            display: "grid", placeItems: "center", cursor: "pointer",
            background: "rgba(10,14,20,0.72)", color: "#fff", border: "1px solid rgba(255,255,255,0.16)",
            backdropFilter: "blur(8px)", fontFamily: "inherit",
          }}>
            {playing
              ? <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="2.8" height="9" rx="0.6" /><rect x="7.2" y="1.5" width="2.8" height="9" rx="0.6" /></svg>
              : <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.5L10.5 6L3 10.5V1.5Z" /></svg>}
          </button>
        </>
      )}
    </div>
  );
}

const HERO_VIDEO = "/hris/walkthrough.mp4";
const HERO_POSTER = "/hris/walkthrough-poster.jpg";

/* The walkthrough, under four minutes (a cut of the dev team's QA recording: no URL bar, QA labels, dev badges or unreleased-product buttons). It does not autoplay and does not download until Play is pressed
   (preload="none"): the poster is all that loads with the page. It plays with sound and the browser's own controls. */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const canFullscreen = useCanFullscreen();
  preload(HERO_POSTER, { as: "image", fetchPriority: "high" });

  const start = () => {
    const v = ref.current;
    if (!v) return;
    v.controls = true;
    v.muted = false;
    v.play().catch(() => {});
    setStarted(true);
  };
  const play = () => { trackEvent("video_play", { page: "hris", video: "walkthrough" }); start(); };
  const fullscreen = () => {
    const v = ref.current;
    if (!v) return;
    trackEvent("video_fullscreen", { page: "hris", clip: "walkthrough" });
    if (!started || v.paused) start();
    requestVideoFullscreen(v).catch(() => {});
  };

  return (
    <figure style={{ margin: 0 }}>
      <div style={{
        position: "relative", aspectRatio: "1280 / 680", borderRadius: 18, overflow: "hidden",
        background: "oklch(0.1 0.01 250)", boxShadow: "0 40px 100px rgba(0,0,0,0.55)", border: "1px solid oklch(0.22 0.012 250)",
      }}>
        <video ref={ref} playsInline preload="none" poster={HERO_POSTER} style={{ width: "100%", height: "100%", display: "block" }}
          aria-label="A walkthrough of YAHSHUA HRIS and YAHSHUA One working together, under four minutes, with narration">
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        {!started && (
          <button onClick={play} aria-label="Play the walkthrough, with sound" style={{
            position: "absolute", inset: 0, width: "100%", display: "grid", placeItems: "center", cursor: "pointer",
            background: "linear-gradient(to top, rgba(10,14,20,0.55), rgba(10,14,20,0.08) 55%)", border: "none", padding: 0, fontFamily: "inherit",
          }}>
            <span style={{ width: 72, height: 72, borderRadius: "50%", background: "var(--accent-3)", display: "grid", placeItems: "center", boxShadow: "0 12px 40px rgba(0,0,0,0.45)" }}>
              <svg width="22" height="24" viewBox="0 0 8 10" fill="none" aria-hidden="true" style={{ marginLeft: 4 }}><path d="M1 1L7 5L1 9V1Z" fill="#0a1418" /></svg>
            </span>
            <span style={{
              position: "absolute", left: 14, bottom: 14, padding: "8px 14px", borderRadius: 999,
              background: "rgba(10,14,20,0.72)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.13)",
              color: "#fff", fontSize: 12.5, fontWeight: 500, lineHeight: 1, maxWidth: "calc(100% - 28px)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}>Walkthrough · under 4 min, with sound</span>
          </button>
        )}
        {canFullscreen && <FullscreenPill onClick={fullscreen} label="Fullscreen" style={{ right: 12, top: 12 }} />}
      </div>
      <figcaption style={{ marginTop: 12, fontSize: 13, color: "oklch(0.58 0.01 250)" }}>
        HRIS and YAHSHUA One working together, step by step. Recorded on a test company with demo data.
      </figcaption>
    </figure>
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

const SHOWCASE: {
  num: string; dark: boolean; flip: boolean; label: string; title: string; body: string; bullets: string[];
  clip: string; img: string; width: number; height: number; alt: string;
}[] = [
  {
    num: "01", dark: true, flip: true,
    label: "One sign-in",
    title: "One sign-in. Both apps.",
    body: "HRIS sits next to Payroll in your YAHSHUA One apps. Open it from there and you are already signed in. Your employee records are stored in YAHSHUA One, so HRIS and Payroll work from the same people.",
    bullets: [
      "HRIS and Payroll open from the same apps page",
      "No second login to manage",
      "Each company keeps its own data",
      "Use HRIS on its own or alongside Payroll",
    ],
    clip: "/hris/clip-apps.mp4", img: "/hris/ss-apps.jpg", width: 1280, height: 656,
    alt: "Screen recording: opening YAHSHUA HRIS from the YAHSHUA One apps page",
  },
  {
    num: "02", dark: false, flip: false,
    label: "Employees",
    title: "Add an employee once.",
    body: "Add an employee in HRIS and the same details are in Payroll. Add one in Payroll and they are already in HRIS.",
    bullets: [
      "Employees are shared both ways",
      "One record per person, kept in YAHSHUA One",
      "No retyping between apps",
      "Payroll reads the same details HRIS holds",
    ],
    clip: "/hris/clip-employees.mp4", img: "/hris/ss-employees.jpg", width: 1280, height: 656,
    alt: "Screen recording: an employee added in HRIS appears in the Payroll employee list",
  },
  {
    num: "03", dark: true, flip: true,
    label: "Departments",
    title: "Departments stay in step.",
    body: "Add a department in HRIS and the Payroll employee form lists it right away.",
    bullets: [
      "Create a department once",
      "Pick it when you add or edit an employee in Payroll",
      "Departments added in Payroll show up in HRIS",
      "One department list for both apps",
    ],
    clip: "/hris/clip-departments.mp4", img: "/hris/ss-departments.jpg", width: 1280, height: 656,
    alt: "Screen recording: a department created in HRIS appears in the Payroll employee form",
  },
  {
    num: "04", dark: false, flip: false,
    label: "Users",
    title: "Users come across too.",
    body: "Add a user in HRIS and they show up in Payroll's user accounts as a pending user, so nobody sets them up twice.",
    bullets: [
      "New users arrive in Payroll as pending users",
      "Users added in Payroll show up in HRIS",
      "Nobody sets a person up twice",
      "Users are shared within your own company only",
    ],
    clip: "/hris/clip-users.mp4", img: "/hris/ss-users.jpg", width: 1280, height: 656,
    alt: "Screen recording: a user added in HRIS appears in the Payroll user accounts as pending",
  },
];

const STEPS: { title: string; text: string }[] = [
  { title: "Choose HRIS", text: "In YAHSHUA One, pick HRIS when you set up your company. Take it on its own or with Payroll." },
  { title: "Start the trial", text: "There is a 30-day trial. On its own, HRIS has no setup fee, and it is complimentary if you subscribe to Payroll." },
  { title: "Open it from one sign-in", text: "HRIS opens inside YAHSHUA One, already signed in. If you add Payroll later, there is no additional monthly HRIS fee." },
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
  const btnDarkCta: React.CSSProperties = {
    ...btnBase, background: "#F7F6F1", color: "var(--ink)", borderColor: "#F7F6F1",
    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
  };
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
                { label: "Features",       href: "#features" },
                { label: "What it covers", href: "#covers" },
                { label: "Pricing",        href: "#pricing" },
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
              { label: "Features",       href: "#features" },
              { label: "What it covers", href: "#covers" },
              { label: "Pricing",        href: "#pricing" },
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
                    <a href="#features" style={btnHeroGhost}>See how it works</a>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.55, color: "oklch(0.68 0.01 250)", maxWidth: 520, margin: "18px 0 0" }}>
                    Complimentary with YAHSHUA One Payroll. On its own, ₱7,000 a month for up to 100 employees, before VAT, with no setup fee. 30-day trial.{" "}
                    <a href="#pricing" style={{ color: "var(--accent-3)", textDecoration: "underline", textUnderlineOffset: 2 }}>See how pricing works</a>
                  </p>
                  <p style={{ fontSize: 14, lineHeight: 1.55, color: "oklch(0.68 0.01 250)", maxWidth: 520, margin: "8px 0 0" }}>
                    YAHSHUA HRIS also has its own website:{" "}
                    <a href={HRIS_SITE} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-3)", textDecoration: "underline", textUnderlineOffset: 2, display: "inline-flex", alignItems: "center", gap: 4 }}>
                      yahshuahris.com <External />
                    </a>
                  </p>
                </HeroIn>
              </div>

              {/* Right: the walkthrough video */}
              <HeroIn from="left" delay={80}>
                <HeroVideo />
              </HeroIn>

            </div>
          </div>
        </header>
      </div>

      {/* ── STAT STRIP ── */}
      <section style={{ borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="stat-strip">
            <div className="stat-item" style={{ padding: "40px 28px" }}>
              <Reveal delay={0}>
                <div style={{ fontSize: "clamp(38px, 4.8vw, 60px)", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: 1, marginBottom: 10 }}>
                  <em style={{ fontStyle: "normal", color: "var(--accent-2)" }}>1</em>
                </div>
                <div style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.5 }}>Sign-in for HRIS and Payroll</div>
              </Reveal>
            </div>
            <div className="stat-item" style={{ padding: "40px 28px" }}>
              <Reveal delay={40}>
                <div style={{ fontSize: "clamp(38px, 4.8vw, 60px)", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: 1, marginBottom: 10 }}>
                  <em style={{ fontStyle: "normal", color: "var(--accent-2)" }}>3</em>
                </div>
                <div style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.5 }}>Kinds of records shared both ways: employees, departments and users</div>
              </Reveal>
            </div>
            <AnimatedStat from={0} to={30}
              format={(v) => Math.round(v).toString() + " days"}
              delay={80} lbl="Free trial before you decide" />
            <AnimatedStat from={0} to={0}
              format={() => "₱0"}
              delay={120} lbl="Setup fee for HRIS on its own" />
          </div>
        </div>
      </section>

      {/* ── SHOWCASE: HRIS and Payroll sharing records, one clip per section (same pattern as /payroll) ── */}
      <div id="features">
        {SHOWCASE.map((feat) => {
          const d = feat.dark;
          return (
            <section
              key={feat.num}
              className={`showcase-section${d ? " dark" : ""}`}
              style={{ background: d ? "var(--ink)" : "var(--bg)" }}
            >
              <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px" }}>
                <div className={`showcase-grid${feat.flip ? " flip" : ""}`}>

                  {/* Text */}
                  <Reveal delay={60} direction="blur">
                    <div>
                      <div style={{
                        display: "flex", alignItems: "center", gap: 8, marginBottom: 20,
                        fontFamily: "var(--font-geist-mono, monospace)", fontSize: 11,
                        letterSpacing: "0.1em", textTransform: "uppercase",
                        color: d ? "var(--accent-3)" : "var(--accent-2)",
                      }}>
                        <Dot light={d} />{feat.label}
                      </div>
                      <h2 style={{
                        fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: 600,
                        letterSpacing: "-0.03em", lineHeight: 1.1,
                        margin: "0 0 18px",
                        color: d ? "#F7F6F1" : "var(--ink)",
                        textWrap: "balance" as React.CSSProperties["textWrap"],
                      }}>
                        {feat.title}
                      </h2>
                      <p style={{
                        fontSize: 16, lineHeight: 1.7,
                        color: d ? "oklch(0.65 0.01 250)" : "var(--muted)",
                        margin: "0 0 28px", maxWidth: 480,
                      }}>
                        {feat.body}
                      </p>
                      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px", display: "flex", flexDirection: "column", gap: 10 }}>
                        {feat.bullets.map((b) => (
                          <li key={b} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, color: d ? "oklch(0.78 0.01 250)" : "var(--ink-2)" }}>
                            <span style={{ width: 20, height: 20, borderRadius: 6, background: d ? "oklch(0.2 0.025 215)" : "var(--accent-50)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                              <Check size={11} color={d ? "var(--accent-3)" : "var(--accent-2)"} />
                            </span>
                            {b}
                          </li>
                        ))}
                      </ul>
                      <button onClick={() => openDemo(`feature ${feat.label}`)} style={d ? btnDarkCta : btnPrimary}>Book a Free Demo <Arrow /></button>
                    </div>
                  </Reveal>

                  {/* Clip */}
                  <Reveal delay={0} direction="img" className="showcase-img">
                    <LoopClip src={feat.clip} poster={feat.img} label={feat.alt} width={feat.width} height={feat.height} />
                  </Reveal>

                </div>
              </div>
            </section>
          );
        })}
        <div style={{ borderTop: "1px solid var(--line)", padding: "18px 28px", textAlign: "center", fontSize: 13, color: "var(--soft)" }}>
          The clips above are screen recordings of the product, using a test company with demo data. Each one has narration: choose Fullscreen with sound to hear it.
        </div>
      </div>

      {/* ── WHAT IT COVERS ── */}
      <section id="covers" className="section-pad" aria-labelledby="covers-heading" style={{ borderTop: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 28px" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <h2 id="covers-heading" style={{
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)", letterSpacing: "-0.03em",
                fontWeight: 500, lineHeight: 1.1, margin: "0 0 14px",
                textWrap: "balance" as React.CSSProperties["textWrap"],
              }}>
                Everything about your people,{" "}
                <em style={{ fontStyle: "normal", color: "var(--accent-2)" }}>in one app.</em>
              </h2>
              <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.6, maxWidth: 520, margin: "0 auto" }}>
                YAHSHUA HRIS covers the HR work Philippine companies do every week, and it opens from the same sign-in as the rest of YAHSHUA One.
              </p>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 16 }}>
            {COVERS.map((item, i) => (
              <Reveal key={item.title} delay={i * 50}>
                <div style={{
                  height: "100%", padding: "24px 24px 26px", borderRadius: "var(--radius)",
                  background: "var(--surface)", border: "1px solid var(--line)",
                }}>
                  <h3 style={{ fontSize: 16, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.35, margin: "0 0 10px", color: "var(--ink)" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "var(--muted)", margin: 0 }}>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW YOU START ── */}
      <section id="start" className="section-pad" aria-labelledby="start-heading" style={{ borderTop: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 28px" }}>
          <Reveal>
            <h2 id="start-heading" style={{ ...headingStyle, maxWidth: 640 }}>Start in three steps.</h2>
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

      {/* ── PRICING ── */}
      <section id="pricing" className="section-pad" aria-labelledby="pricing-heading" style={{ borderTop: "1px solid var(--line)", scrollMarginTop: 72 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 28px" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <h2 id="pricing-heading" style={{
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)", letterSpacing: "-0.03em",
                fontWeight: 500, lineHeight: 1.1, margin: "0 0 14px",
                textWrap: "balance" as React.CSSProperties["textWrap"],
              }}>
                Complimentary with Payroll.{" "}
                <em style={{ fontStyle: "normal", color: "var(--accent-2)" }}>₱7,000 a month on its own.</em>
              </h2>
              <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.6, maxWidth: 520, margin: "0 auto" }}>
                Four cases cover how HRIS and YAHSHUA One Payroll are priced. Plan prices exclude VAT, and there is a 30-day trial.
              </p>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 16 }}>
            {HRIS_PRICING_RULES.map((rule, i) => (
              <Reveal key={rule.key} delay={i * 50}>
                <div style={{
                  height: "100%", padding: "24px 24px 26px", borderRadius: "var(--radius)",
                  background: "var(--surface)", border: "1px solid var(--line)",
                }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 8, marginBottom: 14,
                    fontFamily: "var(--font-geist-mono, monospace)", fontSize: 11,
                    letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent-2)",
                  }}>
                    <Dot />{String(i + 1).padStart(2, "0")} · {rule.label}
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.015em", lineHeight: 1.3, margin: "0 0 10px", color: "var(--ink)" }}>
                    {rule.title}
                  </h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "var(--muted)", margin: 0 }}>{rule.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <div style={{
              marginTop: 16, padding: "24px 28px", borderRadius: "var(--radius)", background: "var(--bg-tint)",
              display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap",
            }}>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--ink-2)", maxWidth: 560 }}>
                {PRICING_INQUIRY_TEXT}
              </p>
              <a
                href={`${CALENDLY_URL}&utm_content=hris-pricing`}
                target="_blank" rel="noopener noreferrer"
                onClick={() => trackEvent("pricing_inquiry_click", { cta_location: "hris pricing" })}
                style={btnPrimary}
              >
                Schedule a presentation <Arrow />
              </a>
            </div>
          </Reveal>
          <p style={{ textAlign: "center", fontSize: 13, color: "var(--soft)", margin: "20px 0 0" }}>
            Above 100 employees, each additional employee is ₱60 a month.{" "}
            <a href="/pricing" style={{ color: "var(--accent-2)", textDecoration: "underline", textUnderlineOffset: 2 }}>See full YAHSHUA One pricing</a>
          </p>
        </div>
      </section>

      {/* ── BACKLINK TO THE HRIS SITE ── */}
      <section style={{ background: "var(--bg-tint)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Image src="/hris-logo.jpg" alt="" width={44} height={44} style={{ borderRadius: 11, objectFit: "cover", flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 17, fontWeight: 500, letterSpacing: "-0.015em" }}>YAHSHUA HRIS also has its own website.</div>
              <div style={{ fontSize: 14, color: "var(--muted)", marginTop: 3 }}>Read about the product from the HRIS side.</div>
            </div>
          </div>
          <a href={HRIS_SITE} target="_blank" rel="noopener noreferrer" style={btnGhost}>
            Visit yahshuahris.com <External size={13} />
          </a>
        </div>
      </section>

      {/* ── LOGIN HELP ── */}
      <section id="login" className="section-pad" aria-labelledby="login-heading">
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 28px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "32px 48px", alignItems: "center" }}>
          <Reveal>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-geist-mono, monospace)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>
              <Dot /> Sign in
            </div>
            <h2 id="login-heading" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", letterSpacing: "-0.025em", fontWeight: 500, lineHeight: 1.15, margin: "0 0 12px" }}>
              Looking for your YAHSHUA login?
            </h2>
            <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.6, maxWidth: 560, margin: 0 }}>
              YAHSHUA HRIS, the product on this page, opens inside YAHSHUA One. Sign in at app.yahshua.one and open HRIS from your apps.
            </p>
            <p style={{ color: "var(--muted)", fontSize: 14.5, lineHeight: 1.6, maxWidth: 560, margin: "12px 0 0" }}>
              Using YAHSHUA Payroll, the older product? It is separate from YAHSHUA One. Existing clients can ask for help on the{" "}
              <a href="/support" style={{ color: "var(--accent-2)", textDecoration: "underline", textUnderlineOffset: 2 }}>Support page</a>.
            </p>
          </Reveal>

          <Reveal delay={60}>
            <a href="https://app.yahshua.one/" style={{
              display: "flex", flexDirection: "column", gap: 10,
              padding: "24px 24px 26px", borderRadius: "var(--radius)",
              background: "var(--ink)", color: "#F7F6F1", border: "1px solid var(--ink)",
            }}>
              <span style={{ fontFamily: "var(--font-geist-mono, monospace)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "oklch(0.65 0.01 250)" }}>YAHSHUA One</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 20, fontWeight: 500, letterSpacing: "-0.015em" }}>
                Sign in to YAHSHUA One <Arrow size={16} />
              </span>
              <span style={{ fontFamily: "var(--font-geist-mono, monospace)", fontSize: 13.5, color: "var(--accent-3)" }}>app.yahshua.one</span>
            </a>
            <p style={{ margin: "16px 0 0", fontSize: 14, lineHeight: 1.6, color: "var(--muted)" }}>
              Can&apos;t sign in? Employees should ask their company&apos;s HR or payroll admin first. For account access problems, visit{" "}
              <a href="/support" style={{ color: "var(--accent-2)", textDecoration: "underline", textUnderlineOffset: 2 }}>YAHSHUA One Support</a>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" style={{ padding: "80px 0", borderTop: "1px solid var(--line)" }}>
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
