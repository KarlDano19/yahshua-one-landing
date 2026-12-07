import { notFound } from "next/navigation";
import Image from "next/image";
import { Newspaper } from "lucide-react";
import type { Metadata } from "next";
import { getAllPosts, getPostBySlug, formatDate } from "@/lib/blog";

const BASE_URL = "https://www.yahshua.one";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const metaTitle = post.seoTitle ?? post.title;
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
      images: [{ url: post.coverImage ?? "/opengraph-image", width: 1200, height: 630, alt: post.title }],
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: post.description,
      images: [post.coverImage ?? "/opengraph-image"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: {
      "@type": "Organization",
      name: "ABBA Initiative",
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

  const faqSchema = post.faq && post.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  } : null;

  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh", fontFamily: "var(--font-geist, sans-serif)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Nav */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        backdropFilter: "blur(14px)",
        background: "color-mix(in oklab, var(--bg) 78%, transparent)",
        borderBottom: "1px solid var(--line)",
      }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 28px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Image src="/logo.jpg" alt="YAHSHUA One" width={28} height={28} style={{ borderRadius: 8, objectFit: "cover", flexShrink: 0 }} priority />
            <span style={{ fontWeight: 600, letterSpacing: "-0.02em", fontSize: 16 }}>
              YAHSHUA <span style={{ color: "var(--muted)", fontWeight: 400 }}>One</span>
            </span>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <a href="/blog" style={{ fontSize: 14, color: "var(--muted)", display: "flex", alignItems: "center", gap: 6 }}>← Blog</a>
            <a href="https://calendly.com/clientrelations-abba/presentation?utm_source=blog&utm_medium=web&utm_campaign=yahshuaone" target="_blank" rel="noopener noreferrer" style={{
              fontSize: 13.5, fontWeight: 500, color: "#fff", padding: "8px 16px",
              background: "var(--ink)", borderRadius: 999,
            }}>Book a Free Demo</a>
          </div>
        </div>
      </nav>

      {/* Article */}
      <article style={{ maxWidth: 720, margin: "0 auto", padding: "60px 28px 80px" }}>

        {/* Cover */}
        {post.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImage}
            alt=""
            style={{
              width: "100%",
              aspectRatio: "1200 / 628",
              objectFit: "cover",
              borderRadius: 18,
              display: "block",
              marginBottom: 40,
            }}
          />
        ) : (
          <div
            aria-hidden
            style={{
              width: "100%",
              aspectRatio: "1200 / 628",
              borderRadius: 18,
              border: "1px solid var(--line)",
              background:
                "radial-gradient(90% 140% at 10% 20%, var(--accent-glow), transparent 60%), var(--surface)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 40,
            }}
          >
            <Newspaper size={36} strokeWidth={1.5} color="var(--soft)" />
          </div>
        )}

        {/* Meta */}
        <header style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            <span
              className="badge-feature"
              style={{
                display: "inline-flex", alignItems: "center",
                fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 999,
                letterSpacing: "0.04em", textTransform: "uppercase",
              }}
            >
              {post.category}
            </span>
            <span style={{ fontSize: 13, color: "var(--soft)" }}>{formatDate(post.date)}</span>
            {post.updated && post.updated !== post.date && (
              <span style={{ fontSize: 13, color: "var(--soft)" }}>· Updated {formatDate(post.updated)}</span>
            )}
            {post.readTime && (
              <span style={{ fontSize: 13, color: "var(--soft)" }}>· {post.readTime}</span>
            )}
          </div>

          <h1 style={{
            fontSize: "clamp(1.8rem, 4.5vw, 2.5rem)",
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: "-0.025em",
            color: "var(--ink)",
            margin: "0 0 20px",
          }}>
            {post.title}
          </h1>

          <p style={{
            fontSize: 18,
            color: "var(--muted)",
            lineHeight: 1.65,
            margin: 0,
            borderBottom: "1px solid var(--line)",
            paddingBottom: 32,
          }}>
            {post.description}
          </p>
        </header>

        {/* Content */}
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: post.content ?? "" }}
        />

        {/* CTA */}
        <div style={{
          marginTop: 64,
          borderRadius: 16,
          padding: "36px 32px",
          border: "1px solid var(--line)",
          background: "radial-gradient(70% 140% at 0% 100%, var(--accent-glow), transparent 60%), var(--surface)",
        }}>
          <p style={{ fontWeight: 600, color: "var(--ink)", fontSize: 18, margin: "0 0 8px" }}>
            {post.ctaHeading ?? "Stop computing this by hand."}
          </p>
          <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.6, margin: "0 0 20px", maxWidth: 440 }}>
            {post.ctaBody ?? "YAHSHUA One automatically computes SSS, PhilHealth, Pag-IBIG, and BIR withholding tax for every employee, every cutoff, zero manual work."}
          </p>
          <a href="https://calendly.com/clientrelations-abba/presentation?utm_source=blog&utm_medium=web&utm_campaign=yahshuaone" target="_blank" rel="noopener noreferrer" style={{
            display: "inline-flex", alignItems: "center", gap: 8, padding: "11px 24px",
            background: "var(--ink)", color: "#fff", borderRadius: 999,
            fontWeight: 500, fontSize: 14,
          }}>
            Book a Free Demo →
          </a>
        </div>

        {/* Sources */}
        {post.sources && post.sources.length > 0 && (
          <div style={{ marginTop: 40, paddingTop: 24, borderTop: "1px solid var(--line)" }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)", margin: "0 0 10px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Sources
            </p>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
              {post.sources.map((source, i) => (
                <li key={i} style={{ fontSize: 13, color: "var(--soft)", lineHeight: 1.6 }}>
                  {source}
                </li>
              ))}
            </ul>
            <p style={{ fontSize: 12.5, color: "var(--soft)", marginTop: 14 }}>
              Written and reviewed by the YAHSHUA One editorial team, part of The ABBA Initiative (OPC).
              Published {formatDate(post.date)}.
              {post.updated && post.updated !== post.date ? ` Updated ${formatDate(post.updated)}.` : ""}
            </p>
          </div>
        )}
      </article>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--line)", padding: "32px 28px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Image src="/logo.jpg" alt="YAHSHUA One" width={22} height={22} style={{ borderRadius: 6, objectFit: "cover", flexShrink: 0 }} />
            <span style={{ fontWeight: 600, fontSize: 14, color: "var(--ink)" }}>YAHSHUA One</span>
          </a>
          <span style={{ fontSize: 13, color: "var(--soft)" }}>© 2026 The ABBA Initiative (OPC). All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
