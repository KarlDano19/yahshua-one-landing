import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { updates } from "@/lib/updates";

const BASE_URL = "https://www.yahshua.one";

// lastModified is set only where a real content date exists. Google uses <lastmod> only when it
// is accurate, so no build-time `new Date()`: that marks every page as changed on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const newestPost = posts.map((post) => post.updated ?? post.date).sort().pop() as string;
  const blogPosts = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/payroll`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/hris`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/platform`,
      lastModified: new Date("2026-12-16"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/tools/13th-month-pay-calculator`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/pricing`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/updates`,
      lastModified: new Date(updates[0].date),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    // Test: only this compliance note is listed. Check Search Console impressions after two weeks.
    {
      url: `${BASE_URL}/updates/2026-10-23-calabarzon-wage-order-iva-23-takes-effect-october-26`,
      lastModified: new Date("2026-10-23"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(newestPost),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/support`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/terms`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...blogPosts,
  ];
}
