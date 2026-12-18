import { updates } from "@/lib/updates";
import { Journal } from "../components/Journal";
import Subpage from "../components/Subpage";

export default function UpdatesPage() {
  return (
    <Subpage path="/updates">
      <div className="container page-intro journal-page">
        <header className="section-head">
          <p className="runhead">YAHSHUA One</p>
          <h1 className="display d-xl">
            Product <em>updates.</em>
          </h1>
          <p className="lede">
            Follow the changes to payroll, HR and accounting. Open an entry to see what changed and where to find it.
          </p>
        </header>
        <Journal
          entries={updates.map(({ slug, date, title, description, badge }) => ({
            date,
            title,
            description,
            category: badge,
            href: `/updates/${slug}`,
          }))}
        />
      </div>
    </Subpage>
  );
}
