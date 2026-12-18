"use client";

import Link from "next/link";
import SiteNav from "./components/SiteNav";
import SiteFooter from "./components/SiteFooter";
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
import { demoUrl } from "@/lib/demo";
import s from "./components/home/home.module.css";

function DemoCard() {
  return (
    <div className={s.form}>
      <p className={s.formTitle}>Book a free demo</p>
      <p className={s.body}>
        Pick a time that suits you. We&rsquo;ll walk through payroll with your own cutoffs, deductions and team size in
        mind, then set up your 30-day free trial.
      </p>
      <a
        href={demoUrl("home final", "home")}
        target="_blank"
        rel="noopener noreferrer"
        className={`${s.btn} ${s.btnPrimary} ${s.submit}`}
        style={{ marginTop: 22 }}
      >
        Choose a time
      </a>
      <p className={s.micro} style={{ textAlign: "center" }}>
        Already a YAHSHUA client? <Link href="/support">Talk to support</Link> instead.
      </p>
    </div>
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
    <section id="demo" className={`${s.block} ${s.final} ${s.wrap}`} aria-labelledby="final-title">
      <div className={s.finalGrid}>
        <Reveal>
          <h2 id="final-title" className={s.h2}>
            Run payroll this cutoff. <span className={s.accent}>The rest follows.</span>
          </h2>
          <p className={s.sub}>
            Start with payroll. HRIS comes with it, your BIR files come out of it, and your AI can join when you&rsquo;re ready.
          </p>
          <ul className={s.nextList}>
            <li>
              <b>Businesses</b>
              <span>Guided setup, including for existing YAHSHUA clients.</span>
            </li>
            <li>
              <b>Owners</b>
              <span>See the AI connection for ChatGPT, Claude and Gemini.</span>
            </li>
            <li>
              <b>Just for you</b>
              <span>Your records folder is in early access.</span>
            </li>
          </ul>
        </Reveal>
        <DemoCard />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className={s.page}>
      <SiteNav activePath="/" />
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
        <Hero stage={<HeroApp />} />
        <Frustrations />
        <HowItWorks />
        <NoAiNeeded />
        <OneAccount />
        <Business />
        <Banks />
        <Hris />
        <Theo />
        <Price />
        <Individuals />
        <Trust />
        <FaqSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
