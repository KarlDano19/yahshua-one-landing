import Link from "next/link";
import Subpage, { Questions } from "../components/Subpage";

const calendar =
  "https://calendly.com/clientrelations-abba/presentation?utm_source=pricing&utm_medium=web&utm_campaign=yahshuaone";

const plans = [
  {
    audience: "Just for you",
    name: "Personal records folder",
    href: "/#individuals",
    description:
      "Keep payslips, BIR 2316, IDs and school records in one place. Share only what you choose.",
    points: [
      "Ask Theo to find a record",
      "Share with an expiring link",
      "No credit card",
    ],
    basis: "Free for individuals",
    free: true,
  },
  {
    audience: "Most teams start here",
    name: "Payroll + HRIS",
    href: "/#business",
    description:
      "Run payroll every cutoff. HRIS comes with it at no extra cost.",
    points: [
      "SSS, PhilHealth, Pag-IBIG and withholding",
      "Payout files for your bank",
      "HRIS included: hiring, 201 files, leave",
    ],
    basis: "Quote in pesos, based on team size",
    featured: true,
  },
  {
    audience: "The whole back office",
    name: "Payroll, HRIS, Accounting and BIR reports",
    href: "/#apps",
    description:
      "Payroll posts to the books, and your BIR reports come from the same numbers.",
    points: [
      "1601-C, 2550Q and 2316 prepared from the books",
      "Theo built in",
      "Connect your own AI if you want",
    ],
    basis: "Based on team size and the apps you use",
  },
];

const steps = [
  [
    "Book a 30-minute call",
    "Choose a time with our Philippine team. Bring your headcount and a short list of what you want to improve.",
  ],
  [
    "Choose your setup",
    "Walk through your pay schedules, branches and approval steps. Identify any records you need to migrate.",
  ],
  [
    "Review your quote in PHP",
    "Check the peso amount, included modules and onboarding timeline before you decide.",
  ],
];

const questions = [
  {
    q: "What does ₱0 cover?",
    a: "Individuals can organize work, school and government documents and share selected records. Joining early access does not require a credit card.",
  },
  {
    q: "Can we start with payroll alone?",
    a: "Yes. Most teams start with Payroll, and HRIS comes with it at no extra cost. Add Accounting, BIR reports or your AI when you're ready.",
  },
  {
    q: "Do I need my own Claude or ChatGPT account?",
    a: "No. Theo is built into YAHSHUA One. If you already use Claude, ChatGPT, Gemini or Grok, you can connect it too.",
  },
  {
    q: "What if we already use YAHSHUA?",
    a: "Your current pricing carries over when you transition. Bring your existing plan to the walkthrough so the team can identify any additions you want quoted.",
  },
];

export default function PricingPage() {
  return (
    <Subpage path="/pricing">
      <section className="container page-intro">
        <header className="section-head">
          <p className="runhead">Pricing · Philippine pesos</p>
          <h1 className="display d-xl">
            Pay for Payroll. <em>HRIS is included.</em>
          </h1>
          <p className="lede">
            Businesses get a quote in pesos, based on team size and the apps you
            use. Individuals keep their records free.
          </p>
        </header>
        <div className="ledger plan-ledger">
          <div className="plan-row ledger-head" aria-hidden="true">
            <span>Workspace</span>
            <span>What’s included</span>
            <span>Price in PHP</span>
          </div>
          {plans.map((plan) => (
            <article
              className="plan-row"
              key={plan.name}
              data-featured={plan.featured ? "true" : undefined}
            >
              <div>
                <p className="runhead">{plan.audience}</p>
                <h2 className="display d-sm">
                  <Link href={plan.href}>{plan.name}</Link>
                </h2>
              </div>
              <p className="copy">{plan.description}</p>
              <ul className="plan-points">
                {plan.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="plan-cost">
                {plan.free ? (
                  <>
                    <span className="fig">₱0</span>
                    <span className="small">{plan.basis}</span>
                    <Link href="/#waitlist" className="textlink">
                      Join early access <span aria-hidden="true">→</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <a
                      href={calendar}
                      className="textlink"
                      aria-label={`Request a quote for ${plan.name}`}
                    >
                      Request a quote <span aria-hidden="true">↗</span>
                    </a>
                    <span className="small">{plan.basis}</span>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section section--linen">
        <div className="container split">
          <div>
            <h2 className="display d-md">
              How to get <em>a quote.</em>
            </h2>
            <div className="actions">
              <a href={calendar} className="btn btn-ink">
                Book a walkthrough ↗
              </a>
            </div>
          </div>
          <ol className="steps">
            {steps.map(([title, detail], i) => (
              <li key={title}>
                <span className="fig">0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p className="copy">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Questions title="Pricing questions" items={questions} />
    </Subpage>
  );
}
