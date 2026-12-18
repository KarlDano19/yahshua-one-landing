import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import Subpage from "../../components/Subpage";
import { EntryMeta } from "../../components/Journal";
import { Cover } from "../BlogIndex";

const BASE_URL = "https://www.yahshua.one";
const DEMO_URL =
  "https://calendly.com/clientrelations-abba/presentation?utm_source=blog&utm_medium=web&utm_campaign=yahshuaone";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const metaTitle = post.seoTitle ?? post.title;
  const image = post.coverImage ?? "/opengraph-image";
  return {
    title: post.seoTitle ? { absolute: post.seoTitle } : post.title,
    description: post.description,
    alternates: { canonical: `${BASE_URL}/blog/${slug}` },
    openGraph: {
      type: "article",
      locale: "en_PH",
      url: `${BASE_URL}/blog/${slug}`,
      siteName: "YAHSHUA One",
      title: metaTitle,
      description: post.description,
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: post.description,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: `${BASE_URL}${post.coverImage ?? "/opengraph-image"}`,
    dateModified: post.updated ?? post.date,
    author: {
      "@type": "Organization",
      name: post.author ?? "The ABBA Initiative",
      url: BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "YAHSHUA One",
      url: BASE_URL,
      logo: { "@type": "ImageObject", url: `${BASE_URL}/logo.jpg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}/blog/${slug}` },
    inLanguage: "en-PH",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${BASE_URL}/blog/${slug}` },
    ],
  };
  const faq = post.faq ?? [];
  const faqSchema = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }
    : null;
  const schemas = [articleSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])];

  return (
    <Subpage path="/blog">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas).replace(/</g, "\\u003c") }}
      />
      <article className="container page-intro journal-page">
        <Link href="/blog" className="textlink">
          ← All articles
        </Link>
        <div className="entry-body">
          <EntryMeta {...post} />
          <div>
            <header>
              <h1 className="display d-md">{post.title}</h1>
              <p className="lede">{post.description}</p>
            </header>
            <div className="bcover post-cover">
              <Cover
                post={{ ...post, dateLabel: "" }}
                priority
                sizes="(max-width: 900px) 100vw, 760px"
              />
            </div>
            <div className="prose" dangerouslySetInnerHTML={{ __html: post.content ?? "" }} />
            <aside className="post-cta">
              <h2>{post.ctaHeading ?? "See it with your own payroll."}</h2>
              <p>
                {post.ctaBody ??
                  "Book a free 30-minute demo. Bring one cutoff and we will walk through it in YAHSHUA One with you."}
              </p>
              <div className="actions">
                <a className="btn btn-ink" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                  Book a free demo ↗
                </a>
                <Link className="textlink" href="/blog">
                  More articles →
                </Link>
              </div>
            </aside>
            {post.sources && post.sources.length > 0 && (
              <section className="post-sources" aria-labelledby="post-sources-title">
                <h2 id="post-sources-title">Sources</h2>
                <ul>
                  {post.sources.map((source) => (
                    <li key={source}>{source}</li>
                  ))}
                </ul>
                <p>
                  Written and reviewed by the YAHSHUA One editorial team, part of The ABBA Initiative (OPC).
                </p>
              </section>
            )}
          </div>
        </div>
      </article>
    </Subpage>
  );
}
