import Link from "next/link";
import { Wordmark } from "./SiteNav";
import { demoUrl } from "@/lib/demo";
import { PROFILES } from "@/lib/profiles";

type FooterLink = { label: string; href: string; external?: boolean };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Platform",
    links: [
      { label: "How it works", href: "/#how" },
      { label: "Payroll", href: "/payroll" },
      { label: "HRIS", href: "/hris" },
      { label: "Theo", href: "/#theo" },
      { label: "For individuals", href: "/#individuals" },
      { label: "iPhone app", href: PROFILES.appStore, external: true },
      { label: "Android app", href: PROFILES.googlePlay, external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Updates", href: "/updates" },
      { label: "The ABBA Initiative", href: "https://www.theabbainitiative.com/", external: true },
      { label: "LinkedIn", href: PROFILES.linkedin, external: true },
      { label: "Instagram", href: PROFILES.instagram, external: true },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog & guides", href: "/blog" },
      { label: "13th month calculator", href: "/tools/13th-month-pay-calculator" },
      { label: "Support", href: "/support" },
      { label: "Platform status", href: "/platform" },
      { label: "Certifications", href: "/#certifications" },
      { label: "Book a free demo", href: demoUrl("footer"), external: true },
    ],
  },
  {
    title: "Fine print",
    links: [
      { label: "Terms of service", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Sign in", href: "https://app.yahshua.one/", external: true },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="colophon">
      <div className="container">
        <div className="colophon__grid">
          <div className="colophon__brand">
            <Link href="/" className="wordmark">
              <Wordmark size={28} />
            </Link>
            <p className="colophon__made">Made in the Philippines.</p>
            <p className="colophon__about">
              One workspace for payroll, HRIS and your BIR files, with accounting in early access. Ask Theo or your own AI
              about any of it.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="colophon__base">
          <span>© {new Date().getFullYear()} The ABBA Initiative (OPC). All rights reserved.</span>
          <span>BIR registered · SOC 2 Type II · ISO 27001 · GDPR</span>
        </div>
      </div>
    </footer>
  );
}
