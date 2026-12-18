import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import html from "remark-html";

// Long-form content that lives inside a page (a tool, a product page) instead of the blog.
const GUIDES_DIR = path.join(process.cwd(), "content", "guides");

export interface Guide {
  title: string;
  html: string;
  sources: string[];
  ctaHeading?: string;
  ctaBody?: string;
}

export async function getGuide(name: string): Promise<Guide> {
  const { data, content } = matter(fs.readFileSync(path.join(GUIDES_DIR, `${name}.md`), "utf8"));
  const processed = await remark().use(remarkGfm).use(html, { allowDangerousHtml: true }).process(content);
  return {
    title: data.title ?? "",
    html: processed.toString(),
    sources: data.sources ?? [],
    ctaHeading: data.ctaHeading,
    ctaBody: data.ctaBody,
  };
}
