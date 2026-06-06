import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { landingPages, supportPages } from "@/data/landing-pages";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://stillwater-faith.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-05-27"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: new Date("2026-05-27"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...landingPages.map((page) => ({
      url: `${siteUrl}/${page.slug}`,
      lastModified: new Date("2026-06-05"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...supportPages.map((page) => ({
      url: `${siteUrl}/${page.slug}`,
      lastModified: new Date("2026-06-05"),
      changeFrequency: "yearly" as const,
      priority: page.slug === "about" || page.slug === "faq" ? 0.6 : 0.3,
    })),
    ...blogPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
