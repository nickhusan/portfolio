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
        className="text-sm text-white/30 hover:text-white/60 font-mono transition-colors mb-8 inline-block"
      >
        ← projects
      </Link>

      <div className="flex items-center gap-3 mb-4">
        <time className="text-xs font-mono text-white/30">{project.date}</time>
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
        {project.title}
      </h1>

      <p className="text-white/40 leading-relaxed mb-6">{project.description}</p>

      <div className="flex gap-3 mb-8">
        {project.github_url && (
          <a
            href={project.github_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-mono px-4 py-2 border border-white/10 text-white/50 hover:text-white hover:border-white/25 rounded-lg transition-colors"
          >
            GitHub
          </a>
        )}
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-mono px-4 py-2 border border-white/10 text-white/50 hover:text-white hover:border-white/25 rounded-lg transition-colors"
          >
            Live Demo
          </a>
        )}
      </div>

      {project.content && (
        <div className="prose prose-invert prose-pre:bg-[#0f0f0f] prose-pre:border prose-pre:border-white/8 prose-code:text-blue-300 prose-code:font-mono prose-headings:font-bold prose-a:text-blue-400 max-w-none">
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
