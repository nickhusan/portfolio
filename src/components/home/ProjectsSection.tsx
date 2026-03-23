import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Badge } from "@/components/ui/Badge";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Project } from "@/lib/types";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section className="py-32 px-6 bg-surface" id="projects">
      <div className="max-w-4xl mx-auto">
        <AnimateIn>
          <div className="font-mono text-sm text-accent mb-4">
            $ ls projects/
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-12 heading-underline">
            Projects
          </h2>
        </AnimateIn>

        <div className="grid md:grid-cols-2 gap-4 mt-8">
          {projects.map((project, i) => (
            <AnimateIn key={project.slug} delay={0.1 + i * 0.1}>
              <TiltCard className="h-full">
                <div className="group glass-card p-6 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <Link href={`/projects/${project.slug}`} className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors leading-snug">
                      {project.title}
                    </Link>
                    <div className="flex gap-2 shrink-0">
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono px-2.5 py-1 border border-card-border text-text-muted hover:text-text-primary hover:border-border rounded transition-colors"
                        >
                          GitHub
                        </a>
                      )}
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono px-2.5 py-1 border border-card-border text-text-muted hover:text-text-primary hover:border-border rounded transition-colors"
                        >
                          Live
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-text-tertiary leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex gap-1.5 flex-wrap">
                    {project.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
