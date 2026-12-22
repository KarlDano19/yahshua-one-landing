"use client";

import Link from "next/link";
import { useId, useState } from "react";

// `link` turns one phrase of the plain answer into a link, so the FAQPage schema can keep using `a` as is.
type Item = { q: string; a: string; link?: { text: string; href: string } };

function answerWithLink({ a, link }: Item) {
  if (!link) return a;
  const [before, after = ""] = a.split(link.text);
  return (
    <>
      {before}
      <Link href={link.href}>{link.text}</Link>
      {after}
    </>
  );
}

export default function Faq({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <ul className="faq">
      {items.map((item, i) => {
        const { q } = item;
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
                <p>{answerWithLink(item)}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
