"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const CALENDLY_URL =
  "https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=web&utm_campaign=yahshuaone";

/**
 * Accessible dialog shell: closes on Esc and backdrop click, keeps Tab inside,
 * and gives focus back to whatever opened it.
 */
export function DialogShell({
  open,
  onClose,
  labelledBy,
  className = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), video[controls], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
    (focusables()[0] ?? panel)?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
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
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={`dialog ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function CloseButton({ onClick, label = "Close" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" className="dialog__close" onClick={onClick} aria-label={label}>
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </button>
  );
}

export default function GetStartedModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <DialogShell open={open} onClose={onClose} labelledBy="get-started-title">
      <CloseButton onClick={onClose} />
      <p className="runhead" style={{ marginBottom: 10 }}>
        Early access
      </p>
      <h2 id="get-started-title" className="display d-sm" style={{ margin: "0 0 10px", paddingRight: 40 }}>
        How will you use <em>YAHSHUA One?</em>
      </h2>
      <p className="small" style={{ margin: "0 0 22px" }}>
        Pick one and we&apos;ll send you to the right setup.
      </p>

      <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" onClick={onClose} className="choice">
        <span>
          <span className="choice__title">For a business or team</span>
          <span className="choice__desc">Book a walkthrough of HRIS, payroll, accounting and BIR filing.</span>
        </span>
        <span className="choice__arr" aria-hidden="true">
          ↗
        </span>
      </a>
      <Link href="/#waitlist" onClick={onClose} className="choice">
        <span>
          <span className="choice__title">For myself, or a small shop</span>
          <span className="choice__desc">
            Join early access for the Claude &amp; ChatGPT connectors and your records folder.
          </span>
        </span>
        <span className="choice__arr" aria-hidden="true">
          →
        </span>
      </Link>

      <p className="small" style={{ margin: "20px 0 0" }}>
        Already a client?{" "}
        <a href="https://app.yahshua.one/" className="textlink">
          Sign in to app.yahshua.one
        </a>
      </p>
    </DialogShell>
  );
}
