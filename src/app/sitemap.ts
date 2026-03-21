import type { MetadataRoute } from "next";
import {
  getAllBlogPosts,
  getAllLearnLogEntries,
  getAllLLMReviews,
  getAllProjects,
} from "@/lib/content";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = getAllLearnLogEntries();
  const reviews = getAllLLMReviews();
  const projects = getAllProjects();
  const posts = getAllBlogPosts();

  return [
    {
      url: siteConfig.url,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteConfig.url}/blog`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...posts.map((p) => ({
      url: `${siteConfig.url}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${siteConfig.url}/papers`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/resume`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/research`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/now`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/learn-log`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...entries.map((e) => ({
      url: `${siteConfig.url}/learn-log/${e.slug}`,
      lastModified: new Date(e.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${siteConfig.url}/llm-reviews`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...reviews.map((r) => ({
      url: `${siteConfig.url}/llm-reviews/${r.slug}`,
      lastModified: new Date(r.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...projects.map((p) => ({
      url: `${siteConfig.url}/projects/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${siteConfig.url}/terminal`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
