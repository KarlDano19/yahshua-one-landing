"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { demoUrl } from "@/lib/demo";

const PRIMARY_LINKS = [
  { label: "How it works", href: "/#how", hint: "Ask, then approve" },
  { label: "Payroll", href: "/#business", hint: "Cutoffs, payslips, bank files" },
  { label: "HRIS", href: "/hris", hint: "Complimentary with Payroll" },
  { label: "Theo", href: "/#theo", hint: "Built-in AI, or bring yours" },
  { label: "Pricing", href: "/pricing", hint: "Quotes in pesos" },
];

const SECONDARY_LINKS = [
  { label: "For individuals", href: "/#individuals", hint: "Records folder · early access" },
  { label: "13th month calculator", href: "/tools/13th-month-pay-calculator", hint: "Free, matches DOLE's examples" },
  { label: "Blog", href: "/blog", hint: "Guides for payroll and records" },
  { label: "Updates", href: "/updates", hint: "What changed this week" },
  { label: "About", href: "/about", hint: "17 years, Cagayan de Oro" },
  { label: "Support", href: "/support", hint: "Talk to our Philippine team" },
  { label: "Platform status", href: "/platform", hint: "What is live, in early access, or not built" },
];

const SIGN_IN_URL = "https://app.yahshua.one/";

export function Wordmark({ size = 26 }: { size?: number }) {
  return (
    <>
      <Image src="/logo.jpg" alt="" width={size} height={size} loading="eager" />
      <span className="wordmark__text">
        <span className="wordmark__y">YAHSHUA</span> <span className="wordmark__one">One</span>
      </span>
      <span className="sr-only"> home</span>
    </>
  );
}

export default function SiteNav({ activePath = "", onGetStarted }: { activePath?: string; onGetStarted?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const moreBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) menuBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    sheetRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
      }
      if (e.key === "Tab" && sheetRef.current) {
        const items = Array.from(
          navRef.current?.querySelectorAll<HTMLElement>(".navsheet a, .navsheet button, .navpill__menu") ?? [],
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) closeMenu(false);
    };
    const desktop = window.matchMedia("(min-width: 920px)");
    const onResize = () => {
      if (desktop.matches) closeMenu(false);
    };
    desktop.addEventListener("change", onResize);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        moreBtnRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onFocus = (e: FocusEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("focusin", onFocus);
    };
  }, [moreOpen]);

  const moreActive = SECONDARY_LINKS.some((link) => link.href === activePath || activePath.startsWith(`${link.href}/`));

  // Pages with their own tracked demo box (Payroll) pass onGetStarted; everywhere else the button
  // is a plain link to the booking page, which the site's click tracking counts.
  const ctaLabel = (
    <>
      <span className="cta-long">Book a free demo</span>
      <span className="cta-short">Book a demo</span>
    </>
  );
  const cta = (className: string, source: string, label: React.ReactNode = ctaLabel) =>
    onGetStarted ? (
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          if (menuOpen) closeMenu(false);
          onGetStarted();
        }}
      >
        {label}
      </button>
    ) : (
      <a href={demoUrl(source)} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    );

  return (
    <>
      <div className="nav-spacer" aria-hidden="true" />
      <header ref={navRef} className="navpill" data-scrolled={scrolled}>
        <div className="navpill__bar">
          <Link href="/" className="wordmark">
            <Wordmark />
          </Link>

          <nav className="navpill__links" aria-label="Primary">
            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="navpill__link"
                aria-current={activePath === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <div className="navmore" ref={moreRef}>
              <button
                ref={moreBtnRef}
                type="button"
                className="navpill__link navmore__btn"
                aria-expanded={moreOpen}
                aria-controls="nav-more"
                aria-current={moreActive ? "page" : undefined}
                onClick={() => setMoreOpen((open) => !open)}
              >
                More
                <span className="navmore__caret" aria-hidden="true" />
              </button>
              <ul id="nav-more" className="navmore__list" hidden={!moreOpen}>
                {SECONDARY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMoreOpen(false)}
                      aria-current={activePath === link.href ? "page" : undefined}
                    >
                      {link.label}
                      <span>{link.hint}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="navpill__actions">
            <a href={SIGN_IN_URL} className="navpill__signin">
              Sign in
            </a>
            {cta("btn btn-ink navpill__cta", "nav")}
            <button
              ref={menuBtnRef}
              type="button"
              className="navpill__menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "site-menu" : undefined}
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
            >
              <span className="navpill__menu-icon" aria-hidden="true" />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div ref={sheetRef} id="site-menu" className="navsheet">
            <nav aria-label="Menu">
              <ul className="navsheet__primary">
                {PRIMARY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={() => closeMenu(false)}>
                      {link.label}
                      <span>{link.hint}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="navsheet__secondary">
                {SECONDARY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={() => closeMenu(false)}>
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={SIGN_IN_URL}>Sign in ↗</a>
                </li>
              </ul>
            </nav>
            {cta("btn btn-ink navsheet__cta", "nav menu", "Book a free demo")}
          </div>
        )}
      </header>
    </>
  );
}
