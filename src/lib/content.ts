import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { BlogPost, LearnLogEntry, LLMReview, Paper, Project } from "./types";

const contentDir = path.join(process.cwd(), "content");

function readDir(dir: string): string[] {
  const full = path.join(contentDir, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter((f) => f.endsWith(".md"));
}

function parseFile<T>(
  dir: string,
  filename: string,
  transform: (slug: string, data: Record<string, unknown>, content: string) => T
): T {
  const full = path.join(contentDir, dir, filename);
  const raw = fs.readFileSync(full, "utf-8");
  const { data, content } = matter(raw);
  const slug = filename.replace(/\.md$/, "");
  return transform(slug, data as Record<string, unknown>, content.trim());
}

// Blog
export function getAllBlogPosts(): BlogPost[] {
  return readDir("blog")
    .map((f) =>
      parseFile("blog", f, (slug, data, content) => ({
        slug,
        title: data.title as string,
        date: data.date as string,
        tags: (data.tags as string[]) ?? [],
        summary: data.summary as string,
        content,
      }))
    )
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getBlogPost(slug: string): BlogPost | null {
  const files = readDir("blog");
  const file = files.find((f) => f.replace(/\.md$/, "") === slug);
  if (!file) return null;
  return parseFile("blog", file, (slug, data, content) => ({
    slug,
    title: data.title as string,
    date: data.date as string,
    tags: (data.tags as string[]) ?? [],
    summary: data.summary as string,
    content,
  }));
}

// Learn Log
export function getAllLearnLogEntries(): LearnLogEntry[] {
  return readDir("learn-log")
    .map((f) =>
      parseFile("learn-log", f, (slug, data, content) => ({
        slug,
        title: data.title as string,
        date: data.date as string,
        tags: (data.tags as string[]) ?? [],
        summary: data.summary as string,
        content,
      }))
    )
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getLearnLogEntry(slug: string): LearnLogEntry | null {
  const files = readDir("learn-log");
  const file = files.find((f) => f.replace(/\.md$/, "") === slug);
  if (!file) return null;
  return parseFile("learn-log", file, (slug, data, content) => ({
    slug,
    title: data.title as string,
    date: data.date as string,
    tags: (data.tags as string[]) ?? [],
    summary: data.summary as string,
    content,
  }));
}

// LLM Reviews
export function getAllLLMReviews(): LLMReview[] {
  return readDir("llm-reviews")
    .map((f) =>
      parseFile("llm-reviews", f, (slug, data, content) => ({
        slug,
        title: data.title as string,
        model_name: data.model_name as string,
        parameter_count: data.parameter_count as string,
        quantization: data.quantization as string,
        vram_required_gb: data.vram_required_gb as number,
        gpu_setup: data.gpu_setup as string,
        tensor_parallel: data.tensor_parallel as number,
        context_length: data.context_length as number,
        tokens_per_sec: data.tokens_per_sec as number,
        time_to_first_token_ms: data.time_to_first_token_ms as number,
        rating: data.rating as number,
        pros: (data.pros as string[]) ?? [],
        cons: (data.cons as string[]) ?? [],
        date: data.date as string,
        content,
      }))
    )
    .sort((a, b) => b.rating - a.rating);
}

export function getLLMReview(slug: string): LLMReview | null {
  const files = readDir("llm-reviews");
  const file = files.find((f) => f.replace(/\.md$/, "") === slug);
  if (!file) return null;
  return parseFile("llm-reviews", file, (slug, data, content) => ({
    slug,
    title: data.title as string,
    model_name: data.model_name as string,
    parameter_count: data.parameter_count as string,
    quantization: data.quantization as string,
    vram_required_gb: data.vram_required_gb as number,
    gpu_setup: data.gpu_setup as string,
    tensor_parallel: data.tensor_parallel as number,
    context_length: data.context_length as number,
    tokens_per_sec: data.tokens_per_sec as number,
    time_to_first_token_ms: data.time_to_first_token_ms as number,
    rating: data.rating as number,
    pros: (data.pros as string[]) ?? [],
    cons: (data.cons as string[]) ?? [],
    date: data.date as string,
    content,
  }));
}

// Papers
export function getAllPapers(): Paper[] {
  return readDir("papers").map((f) =>
    parseFile("papers", f, (slug, data) => ({
      slug,
      title: data.title as string,
      authors: (data.authors as string[]) ?? [],
      venue: data.venue as string,
      year: data.year as number,
      abstract: data.abstract as string,
      pdf_url: data.pdf_url as string | undefined,
      code_url: data.code_url as string | undefined,
    }))
  );
}

// Projects
export function getAllProjects(): Project[] {
  return readDir("projects")
    .map((f) =>
      parseFile("projects", f, (slug, data, content) => ({
        slug,
        title: data.title as string,
        description: data.description as string,
        tags: (data.tags as string[]) ?? [],
        url: data.url as string | undefined,
        github_url: data.github_url as string | undefined,
        date: data.date as string,
        content,
      }))
    )
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getProject(slug: string): Project | null {
  const files = readDir("projects");
  const file = files.find((f) => f.replace(/\.md$/, "") === slug);
  if (!file) return null;
  return parseFile("projects", file, (slug, data, content) => ({
    slug,
    title: data.title as string,
    description: data.description as string,
    tags: (data.tags as string[]) ?? [],
    url: data.url as string | undefined,
    github_url: data.github_url as string | undefined,
    date: data.date as string,
    content,
  }));
}
