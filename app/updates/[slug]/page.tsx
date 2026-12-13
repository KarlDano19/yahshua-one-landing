import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { updates, getUpdate } from "@/lib/updates";
import { EntryMeta } from "../../components/Journal";
import Subpage from "../../components/Subpage";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return updates.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const update = getUpdate((await params).slug);
  if (!update) return {};
  const { title, description, date, slug } = update;
  const url = `/updates/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, publishedTime: date, url, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

export default async function UpdateDetailPage({ params }: Props) {
  const { slug } = await params;
  const update = getUpdate(slug);
  if (!update) notFound();

  return (
    <Subpage path="/updates">
      <article className="container page-intro journal-page">
        <Link href="/updates" className="textlink">
          ← All updates
        </Link>
        <div className="entry-body">
          <EntryMeta category={update.badge} date={update.date} />
          <div>
            <h1 className="display d-md">{update.title}</h1>
            <div className="prose">
              {(update.body?.length ? update.body : [update.description]).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="actions">
              <Link href="/#waitlist" className="btn btn-ink">
                Join early access
              </Link>
              <Link href="/updates" className="textlink">
                All updates →
              </Link>
            </div>
          </div>
        </div>
      </article>
    </Subpage>
  );
}
