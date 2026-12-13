import { formatDate, getAllPosts } from "@/lib/blog";
import Subpage from "../components/Subpage";
import BlogIndex, { type BlogCard } from "./BlogIndex";

// Re-check hourly so a seasonal post stops leading the blog after its date without a redeploy.
export const revalidate = 3600;

const stillSeasonal = (until?: string) => !!until && Date.now() <= new Date(`${until}T23:59:59+08:00`).getTime();

export default function BlogPage() {
  const all = getAllPosts();
  const cards: BlogCard[] = all.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    dateLabel: formatDate(post.date),
    description: post.description,
    category: post.category,
    readTime: post.readTime,
    coverImage: post.coverImage,
  }));
  const lead = all.find((post) => stillSeasonal(post.featuredUntil)) ?? all.find((post) => post.featured);
  const featured = cards.find((card) => card.slug === lead?.slug) ?? cards[0] ?? null;
  const rest = cards.filter((card) => card !== featured);

  return (
    <Subpage path="/blog">
      <div className="container page-intro">
        <header className="section-head">
          <p className="runhead">Blog</p>
          <h1 className="display d-xl">
            Payroll and records, <em>step by step.</em>
          </h1>
          <p className="lede">
            Guides, checklists and honest comparisons for Philippine teams, and for the people who work with them.
          </p>
        </header>
        {cards.length ? <BlogIndex featured={featured} posts={rest} /> : <p>Our first guide is in progress.</p>}
      </div>
    </Subpage>
  );
}
