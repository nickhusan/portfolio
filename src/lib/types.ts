export interface LearnLogEntry {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  content: string;
}

export interface LLMReview {
  slug: string;
  title: string;
  model_name: string;
  parameter_count: string;
  quantization: string;
  vram_required_gb: number;
  gpu_setup: string;
  tensor_parallel: number;
  context_length: number;
  tokens_per_sec: number;
  time_to_first_token_ms: number;
  rating: number;
  pros: string[];
  cons: string[];
  date: string;
  content: string;
}

export interface Paper {
  slug: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  abstract: string;
  pdf_url?: string;
  code_url?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  content: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  url?: string;
  github_url?: string;
  date: string;
  content: string;
}
