import {
  getAllBlogPosts,
  getAllLearnLogEntries,
  getAllLLMReviews,
  getAllPapers,
  getAllProjects,
} from "@/lib/content";
import { siteConfig } from "@/config/site";

export interface SearchItem {
  title: string;
  href: string;
  category: string;
  tags?: string[];
}

export function GET() {
  const items: SearchItem[] = [];

  // Nav pages
  for (const nav of siteConfig.nav) {
    items.push({ title: nav.label, href: nav.href, category: "Pages" });
  }

  // Extra pages (not in main nav but searchable)
  items.push({ title: "Research Interests", href: "/research", category: "Pages" });
  items.push({ title: "Now", href: "/now", category: "Pages" });
  items.push({ title: "Learn Log", href: "/learn-log", category: "Pages" });
  items.push({ title: "LLM Reviews", href: "/llm-reviews", category: "Pages" });

  // Blog posts
  for (const post of getAllBlogPosts()) {
    items.push({
      title: post.title,
      href: `/blog/${post.slug}`,
      category: "Blog",
      tags: post.tags,
    });
  }

  // Papers
  for (const paper of getAllPapers()) {
    items.push({
      title: paper.title,
      href: "/papers",
      category: "Papers",
    });
  }

  // Learn log
  for (const entry of getAllLearnLogEntries()) {
    items.push({
      title: entry.title,
      href: `/learn-log/${entry.slug}`,
      category: "Learn Log",
      tags: entry.tags,
    });
  }

  // LLM Reviews
  for (const review of getAllLLMReviews()) {
    items.push({
      title: review.model_name,
      href: `/llm-reviews/${review.slug}`,
      category: "LLM Reviews",
    });
  }

  // Projects
  for (const project of getAllProjects()) {
    items.push({
      title: project.title,
      href: `/projects/${project.slug}`,
      category: "Projects",
      tags: project.tags,
    });
  }

  return Response.json(items);
}
