"use client";

import { useState } from "react";
import Link from "next/link";
import SiteNav from "./components/SiteNav";
import SiteFooter from "./components/SiteFooter";
import GetStartedModal from "./components/GetStartedModal";
import { Reveal } from "./components/Reveal";
import Faq from "./components/Faq";
import HeroApp from "./components/home/HeroApp";
import {
  Hero,
  Frustrations,
  Business,
  Individuals,
  Theo,
  Price,
  Trust,
  Banks,
  OneAccount,
  HowItWorks,
  NoAiNeeded,
  Hris,
} from "./components/home/Sections";
import { FAQS } from "./homeFaq";
import s from "./components/home/home.module.css";

/* ── Early access form ── */
type FormKey = "name" | "email" | "company" | "size";

function ApplicationForm() {
  const [form, setForm] = useState<Record<FormKey, string>>({ name: "", email: "", company: "", size: "" });
  const [errors, setErrors] = useState<Partial<Record<FormKey, string>>>({});
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const validate = (f: typeof form) => {
    const e: Partial<Record<FormKey, string>> = {};
    if (!f.name.trim()) e.name = "Please write your name.";
    if (!f.email.trim()) e.email = "Please write your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
      e.email = "That email looks incomplete. Check for a missing @ or domain.";
    return e;
  };

  const update = (k: FormKey, v: string) => {
    const next = { ...form, [k]: v };
    setForm(next);
    if (errors[k]) setErrors(validate(next));
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = (Object.keys(found) as FormKey[])[0];
      document.getElementById(`wl-${first}`)?.focus();
      return;
    }
    setState("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, company: form.company, size: form.size }),
      });
      const data = await res.json();
      if (data.success) {
        setState("success");
        setMessage(data.message);
      } else {
        setState("error");
        setMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setState("error");
      setMessage("We couldn’t reach the server. Check your connection and try again.");
    }
  }

  const fieldProps = (k: FormKey) => ({
    id: `wl-${k}`,
    name: k,
    value: form[k],
    className: s.input,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `wl-${k}-error` : undefined,
  });

  if (state === "success") {
    return (
      <div className={s.form} role="status">
        <span className={s.tag}>✓ Received</span>
        <p className={s.h3} style={{ margin: "18px 0 8px" }}>
          You&rsquo;re on the list.
        </p>
        <p className={s.body}>{message}</p>
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={handleSubmit} noValidate>
      <p className={s.formTitle}>Get early access</p>
      <div className={s.fields}>
        <div className={s.field}>
          <label htmlFor="wl-name">Full name</label>
          <input
            {...fieldProps("name")}
            required
            type="text"
            autoComplete="name"
            placeholder="Juan dela Cruz"
            onChange={(e) => update("name", e.target.value)}
          />
          {errors.name && (
            <p id="wl-name-error" className={s.err}>
              {errors.name}
            </p>
          )}
        </div>
        <div className={s.field}>
          <label htmlFor="wl-email">Email</label>
          <input
            {...fieldProps("email")}
            required
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="juan@company.com.ph"
            onChange={(e) => update("email", e.target.value)}
          />
          {errors.email && (
            <p id="wl-email-error" className={s.err}>
              {errors.email}
            </p>
          )}
        </div>
        <div className={s.field}>
          <label htmlFor="wl-company">
            Company <span className={s.opt}>(leave blank if it&rsquo;s just for you)</span>
          </label>
          <input
            {...fieldProps("company")}
            type="text"
            autoComplete="organization"
            placeholder="Dela Cruz Trading"
            onChange={(e) => update("company", e.target.value)}
          />
        </div>
        <div className={s.field}>
          <label htmlFor="wl-size">
            Team size <span className={s.opt}>(optional)</span>
          </label>
          <select {...fieldProps("size")} onChange={(e) => update("size", e.target.value)}>
            <option value="">Just me</option>
            <option value="1-10">1–10 employees</option>
            <option value="11-50">11–50 employees</option>
            <option value="51-200">51–200 employees</option>
            <option value="200+">200+ employees</option>
          </select>
        </div>
        {state === "error" && (
          <p className={s.err} role="alert">
            {message}
          </p>
        )}
        <button
          type="submit"
          className={`${s.btn} ${s.btnPrimary} ${s.submit}`}
          disabled={state === "loading"}
        >
          {state === "loading" ? "Sending…" : "Get early access"}
        </button>
        <p className={s.micro} style={{ textAlign: "center", marginTop: 0 }}>
          No credit card. We&rsquo;ll only email you about early access.
        </p>
      </div>
    </form>
  );
}

function FaqSection() {
  return (
    <section id="faq" className={`${s.block} ${s.wrap}`} aria-labelledby="faq-title">
      <div className={s.faqWrap}>
        <Reveal>
          <h2 id="faq-title" className={s.h2}>
            Questions.
          </h2>
        </Reveal>
        <Faq items={FAQS} />
        <p className={s.faqMore}>
          Something else? <Link href="/support">Ask us on the support page.</Link>
        </p>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="waitlist" className={`${s.block} ${s.final} ${s.wrap}`} aria-labelledby="final-title">
      <div className={s.finalGrid}>
        <Reveal>
          <h2 id="final-title" className={s.h2}>
            Run payroll this cutoff. <span className={s.accent}>The rest follows.</span>
          </h2>
          <p className={s.sub}>
            Start with payroll and HRIS. Add accounting, BIR reports and your AI when you&rsquo;re ready.
          </p>
          <ul className={s.nextList}>
            <li>
              <b>Businesses</b>
              <span>Guided setup, including for existing YAHSHUA clients.</span>
            </li>
            <li>
              <b>Owners</b>
              <span>First access to the AI connectors.</span>
            </li>
            <li>
              <b>Just for you</b>
              <span>Your records folder is free. No credit card.</span>
            </li>
          </ul>
        </Reveal>
        <ApplicationForm />
      </div>
    </section>
  );
}

export default function Home() {
  const [ctaOpen, setCtaOpen] = useState(false);
  const openCta = () => setCtaOpen(true);

  return (
    <div className={s.page}>
      <SiteNav activePath="/" onGetStarted={openCta} />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQS.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Hero stage={<HeroApp />} onGetStarted={openCta} />
        <Frustrations />
        <HowItWorks />
        <NoAiNeeded />
        <OneAccount />
        <Business />
        <Banks />
        <Hris />
        <Theo onGetStarted={openCta} />
        <Price onGetStarted={openCta} />
        <Individuals onGetStarted={openCta} />
        <Trust />
        <FaqSection />
        <FinalCta />
      </main>
      <SiteFooter />
      <GetStartedModal open={ctaOpen} onClose={() => setCtaOpen(false)} />
    </div>
  );
}
