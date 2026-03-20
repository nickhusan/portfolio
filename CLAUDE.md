# Portfolio — nick.dev

## Stack
- Next.js 15 App Router + React 19
- Tailwind CSS 4 (no config file, uses CSS vars in globals.css)
- Framer Motion 12 — scroll animations (`AnimateIn` component)
- Lenis — smooth scroll (initialized in `SmoothScroll` client component)
- gray-matter — markdown frontmatter parsing
- next-mdx-remote/rsc — MDX rendering in Server Components

## Content
All content lives in `content/` as `.md` files. Parsed by `src/lib/content.ts`.
Push a new `.md` file → Vercel auto-deploys it.

### Schemas
- `content/learn-log/*.md` — `title, date, tags[], summary`
- `content/llm-reviews/*.md` — `title, model_name, parameter_count, quantization, vram_required_gb, gpu_setup, tensor_parallel, context_length, tokens_per_sec, time_to_first_token_ms, rating, pros[], cons[], date`
- `content/papers/*.md` — `title, authors[], venue, year, abstract, pdf_url?, code_url?`

## Key files
- `src/config/site.ts` — name, social links, nav items (edit this first)
- `src/lib/types.ts` — TypeScript interfaces
- `src/lib/content.ts` — all markdown parsing
- `src/lib/terminal-commands.ts` — terminal command registry + easter eggs
- `src/components/ui/AnimateIn.tsx` — scroll-triggered fade-in wrapper

## Conventions
- Server Components by default; add `"use client"` only when needed
- Dark theme only — no light mode toggle
- `prose-invert` classes for MDX content styling
- Font vars: `--font-geist-sans`, `--font-geist-mono`

## To add content
```bash
# New learn log entry
touch content/learn-log/my-entry.md

# New LLM review
touch content/llm-reviews/model-name.md
```

## Deploy
Push to main → Vercel auto-deploys. No build step needed locally unless checking types.
