import Link from "next/link";
import { formatDate } from "@/lib/blog";

type Entry = {
  date: string;
  title: string;
  description: string;
  href: string;
  category: string;
  readTime?: string;
};

export function EntryMeta({ date, updated, category, readTime }: Pick<Entry, "date" | "category" | "readTime"> & { updated?: string }) {
  return (
    <div className="entry-meta">
      <time className="fig" dateTime={date}>
        {formatDate(date)}
      </time>
      {updated && updated !== date && <time dateTime={updated}>Updated {formatDate(updated)}</time>}
      <span>{category}</span>
      {readTime && <span>{readTime}</span>}
    </div>
  );
}

export function Journal({ entries }: { entries: Entry[] }) {
  return (
    <ol className="journal">
      {entries.map((entry) => (
        <li key={entry.href}>
          <Link className="journal-row" href={entry.href}>
            <EntryMeta {...entry} />
            <div>
              <h2 className="display d-sm">{entry.title}</h2>
              <p className="copy">{entry.description}</p>
            </div>
            <span className="journal-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
