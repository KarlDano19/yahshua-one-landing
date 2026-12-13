import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import Faq from "./Faq";

export default function Subpage({ path, children }: { path: string; children: React.ReactNode }) {
  return (
    <>
      <SiteNav activePath={path} />
      <main className="sub">{children}</main>
      <SiteFooter />
    </>
  );
}

export function Questions({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section id="faq" className="section section--paper" aria-labelledby="faq-title">
      <div className="container split">
        <h2 id="faq-title" className="display d-md">
          {title}
        </h2>
        <Faq items={items} />
      </div>
    </section>
  );
}
