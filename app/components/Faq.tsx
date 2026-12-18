"use client";

import { useId, useState } from "react";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <ul className="faq">
      {items.map(({ q, a }, i) => {
        const expanded = open === i;
        const question = `${id}-q-${i}`;
        const answer = `${id}-a-${i}`;
        return (
          <li key={q} className="faq__item">
            <h3>
              <button
                type="button"
                className="faq__q"
                id={question}
                aria-expanded={expanded}
                aria-controls={answer}
                onClick={() => setOpen(expanded ? null : i)}
              >
                {q}
                <span className="faq__sign" aria-hidden="true" />
              </button>
            </h3>
            <div
              id={answer}
              role="region"
              aria-labelledby={question}
              className="faq__panel"
              data-open={expanded}
              inert={!expanded}
            >
              <div className="faq__inner">
                <p>{a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
