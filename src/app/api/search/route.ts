import { getAllLearnLogEntries, getAllLLMReviews, getAllProjects } from "@/lib/content";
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
