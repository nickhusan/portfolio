import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import Link from "next/link";
import { getAllProjects, getProject } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/config/site";
import { mdxComponents } from "@/components/mdx";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    author: { "@type": "Person", name: siteConfig.name },
    codeRepository: project.github_url,
    url: project.url,
  };

  return (
    <div className="max-w-2xl mx-auto px-6 pt-32 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <Link
        href="/"
        className="text-sm text-text-muted hover:text-text-secondary font-mono transition-colors mb-8 inline-block"
      >
        ← projects
      </Link>

      <div className="flex items-center gap-3 mb-4">
        <time className="text-xs font-mono text-text-muted">{project.date}</time>
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4 leading-tight">
        {project.title}
      </h1>

      <p className="text-text-tertiary leading-relaxed mb-6">{project.description}</p>

      <div className="flex gap-3 mb-8">
        {project.github_url && (
          <a
            href={project.github_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-mono px-4 py-2 border border-card-border text-text-muted hover:text-text-primary hover:border-border rounded-lg transition-colors"
          >
            GitHub
          </a>
        )}
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-mono px-4 py-2 border border-card-border text-text-muted hover:text-text-primary hover:border-border rounded-lg transition-colors"
          >
            Live Demo
          </a>
        )}
      </div>

      {project.content && (
        <div className="prose dark:prose-invert prose-pre:bg-surface prose-pre:border prose-pre:border-card-border prose-code:text-accent prose-code:font-mono prose-headings:font-bold prose-a:text-accent max-w-none">
          <MDXRemote
            source={project.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [
                  [rehypePrettyCode, { theme: "github-dark-dimmed" }],
                ],
              },
            }}
          />
        </div>
      )}
    </div>
  );
}
