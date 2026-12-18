"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type BlogCard = {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  description: string;
  category: string;
  readTime?: string;
  coverImage?: string;
};

export function Cover({ post, priority = false, sizes }: { post: BlogCard; priority?: boolean; sizes: string }) {
  if (post.coverImage) {
    return (
      <Image
        src={post.coverImage}
        alt=""
        width={1200}
        height={628}
        sizes={sizes}
        priority={priority}
        className="bcover__img"
      />
    );
  }
  // No cover yet: a brand-blue card with the title, in the style of the designed covers.
  return (
    <div className="bcover__made" aria-hidden="true" data-long={post.title.length > 48 ? "true" : undefined}>
      <span className="bcover__title">{post.title}</span>
      <span className="bcover__cat">{post.category}</span>
    </div>
  );
}

function Meta({ post }: { post: BlogCard }) {
  return (
    <p className="bmeta">
      <span className="bmeta__cat">{post.category}</span>
      <time dateTime={post.date}>{post.dateLabel}</time>
      {post.readTime && <span>{post.readTime}</span>}
    </p>
  );
}

export default function BlogIndex({ featured, posts }: { featured: BlogCard | null; posts: BlogCard[] }) {
  const all = useMemo(() => (featured ? [featured, ...posts] : posts), [featured, posts]);
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of all) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [all]);
  const [active, setActive] = useState<string>("All");

  const showing = active === "All" ? posts : all.filter((post) => post.category === active);

  return (
    <>
      {featured && active === "All" && (
        <Link href={`/blog/${featured.slug}`} className="bfeat">
          <div className="bcover bfeat__cover">
            <Cover post={featured} priority sizes="(max-width: 900px) 100vw, 620px" />
          </div>
          <div className="bfeat__text">
            <span className="bfeat__tag">Featured</span>
            <Meta post={featured} />
            <h2 className="bfeat__title">{featured.title}</h2>
            <p className="bfeat__desc">{featured.description}</p>
            <span className="bfeat__more">
              Read the article <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      )}

      <div className="bfilter" role="group" aria-label="Filter articles by topic">
        <div className="bfilter__tabs">
          {[["All", all.length] as [string, number], ...categories].map(([name, count]) => (
            <button
              key={name}
              type="button"
              aria-pressed={active === name}
              onClick={() => setActive(name)}
              className="bfilter__tab"
            >
              {name} <span className="bfilter__count">{count}</span>
            </button>
          ))}
        </div>
        <p className="bfilter__note" aria-live="polite">
          Showing {active === "All" ? all.length : showing.length} of {all.length} articles
        </p>
      </div>

      <ul className="bgrid">
        {showing.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="bcard">
              <div className="bcover">
                <Cover post={post} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 380px" />
              </div>
              <Meta post={post} />
              <h3 className="bcard__title">{post.title}</h3>
              <p className="bcard__desc">{post.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
