import Link from "next/link";
import Subpage from "./Subpage";

type DocumentProps = {
  path: string;
  title: string;
  effectiveDate: string;
  introduction: string;
  sections: { id: string; title: string; content: React.ReactNode }[];
};

export default function LegalDocument({ path, title, effectiveDate, introduction, sections }: DocumentProps) {
  return (
    <Subpage path={path}>
      <article className="container page-intro">
        <header className="section-head">
          <p className="runhead">
            Effective{" "}
            <time className="fig" dateTime={effectiveDate}>
              {new Date(effectiveDate).toLocaleDateString("en-PH", { dateStyle: "long", timeZone: "UTC" })}
            </time>
          </p>
          <h1 className="display d-lg">{title}</h1>
          <p className="lede">{introduction}</p>
        </header>
        <div className="document-grid">
          <nav id="contents" aria-label="Contents" className="doc-contents">
            <h2>Contents</h2>
            <ol>
              {sections.map(({ id, title }, i) => (
                <li key={id}>
                  <Link href={`#${id}`}>
                    <span className="fig">{String(i + 1).padStart(2, "0")}</span>
                    {title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <div className="prose">
            {sections.map(({ id, title, content }, i) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`}>
                  {i + 1}. {title}
                </h2>
                {content}
              </section>
            ))}
            <Link href="#contents">Back to contents ↑</Link>
          </div>
        </div>
      </article>
    </Subpage>
  );
}
