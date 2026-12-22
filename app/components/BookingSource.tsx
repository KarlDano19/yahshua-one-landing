"use client";

import { useEffect } from "react";

// Carries how a visitor reached the site into their Calendly booking, as utm_term.
// The utm_source and utm_content already on booking links say which page and button, so they are left alone.
const KEY = "booking-source";
let remembered = "";

const clean = (value: string | null) => (value ?? "").toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(0, 60);

// The visitor's own tags if the address has them, otherwise the site they came from.
function readVisit() {
  const here = new URL(window.location.href);
  const source = clean(here.searchParams.get("utm_source"));
  if (source) {
    const parts = [source, clean(here.searchParams.get("utm_medium")), clean(here.searchParams.get("utm_content"))];
    return { value: parts.filter(Boolean).join("/"), tagged: true };
  }
  if (!document.referrer) return null;
  const from = new URL(document.referrer).hostname;
  return from === here.hostname ? null : { value: from, tagged: false };
}

export default function BookingSource() {
  useEffect(() => {
    // Storage keeps the source across reloads in this tab. Some browsers block it, so memory is the fallback.
    try {
      remembered = sessionStorage.getItem(KEY) ?? "";
    } catch {}
    const visit = readVisit();
    // A tagged link replaces what was stored. A referring site only fills an empty slot.
    if (visit && (visit.tagged || !remembered)) {
      remembered = visit.value;
      try {
        sessionStorage.setItem(KEY, remembered);
      } catch {}
    }

    function addSource(e: Event) {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href*="calendly.com/"]');
      if (!link || !remembered) return;
      const url = new URL(link.href);
      url.searchParams.set("utm_term", remembered);
      link.href = url.toString();
    }

    // pointerdown runs before the browser reads the link for left, middle and right clicks; click covers the keyboard.
    document.addEventListener("pointerdown", addSource, true);
    document.addEventListener("click", addSource, true);
    return () => {
      document.removeEventListener("pointerdown", addSource, true);
      document.removeEventListener("click", addSource, true);
    };
  }, []);

  return null;
}
