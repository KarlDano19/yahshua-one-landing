import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import html from "remark-html";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Optional full <title> tag (skips the site title template); falls back to title. */
  seoTitle?: string;
  date: string;
  /** Optional ISO date (YYYY-MM-DD) of the last substantive update, e.g. when prices were rechecked. */
  updated?: string;
  description: string;
  category: string;
  author?: string;
  readTime?: string;
  coverImage?: string;
  ctaHeading?: string;
  ctaBody?: string;
  faq?: FaqItem[];
  sources?: string[];
  content?: string;
  featured?: boolean;
  /** Last day (Philippine time) this post leads the blog, ahead of `featured`. */
  featuredUntil?: string;
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const { data } = matter(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));
      return {
        slug,
        title: data.title ?? "",
        date: data.date ?? "",
        updated: data.updated,
        description: data.description ?? "",
        category: data.category ?? "Article",
        author: data.author,
        readTime: data.readTime,
        coverImage: data.coverImage,
        ctaHeading: data.ctaHeading,
        ctaBody: data.ctaBody,
        faq: data.faq,
        sources: data.sources,
        featured: data.featured ?? false,
        featuredUntil: data.featuredUntil,
      } as BlogPost;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);
  const processed = await remark()
    .use(remarkGfm)
    .use(html, { allowDangerousHtml: true })
    .process(content);
  return {
    slug,
    title: data.title ?? "",
    seoTitle: data.seoTitle,
    date: data.date ?? "",
    updated: data.updated,
    description: data.description ?? "",
    category: data.category ?? "Article",
    author: data.author,
    readTime: data.readTime,
    coverImage: data.coverImage,
    ctaHeading: data.ctaHeading,
    ctaBody: data.ctaBody,
    faq: data.faq,
    sources: data.sources,
    content: processed.toString(),
  };
}

export function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}
