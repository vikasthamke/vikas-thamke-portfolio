# Vikas Thamke — Data Engineer Portfolio

A premium personal brand website built with Next.js 15, React 19, Tailwind CSS v4, and Framer Motion. Dark-mode-first, WCAG-conscious, and optimised for the 30-second recruiter scan.

## Stack

- **Framework:** Next.js 15 (App Router, React Server Components, static generation)
- **UI:** Tailwind CSS v4, shadcn-style component primitives, Lucide icons
- **Motion:** Framer Motion (scroll reveal, stagger — all reduced-motion aware)
- **Forms:** React Hook Form + Zod validation
- **Content:** Typed data files (`src/data`) + markdown blog (`content/blog`)
- **Analytics:** Vercel Analytics

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values (both optional for local dev)
npm run dev                  # http://localhost:3000
```

## Project structure

```
├── content/blog/          # Markdown blog posts (frontmatter-driven)
├── public/
│   ├── resume/            # ATS-friendly resume PDF
│   └── images/projects/   # Project screenshots & architecture diagrams (TODO)
└── src/
    ├── app/               # App Router pages, sitemap, robots, RSS, OG image
    ├── components/
    │   ├── ui/            # Button, Card, Badge, Input (shadcn-style)
    │   ├── layout/        # Navbar, Footer, ThemeProvider, ThemeToggle
    │   ├── motion/        # FadeIn / Stagger scroll-reveal primitives
    │   ├── home/          # Hero, TechStack
    │   ├── projects/      # ProjectCard, ProjectExplorer, PipelineDiagram
    │   ├── github/        # Live GitHub integration (ISR, 1h revalidate)
    │   ├── contact/       # Validated contact form
    │   └── shared/        # Container, Section, SectionHeading
    ├── data/              # ← ALL site content lives here (typed)
    ├── lib/               # utils, blog engine, GitHub API client
    └── types/             # Shared TypeScript types
```

## Updating content

Everything a recruiter reads comes from `src/data`:

| File | Contains |
|---|---|
| `site.ts` | Name, headline, contact links, SEO defaults, impact stats |
| `projects.ts` | Full case studies (metrics, STAR, diagrams, SQL examples) |
| `skills.ts` | Skill categories with honest proficiency labels |
| `experience.ts` | Work history, education, certifications, testimonials |
| `about.ts` | Story, values, philosophy, timeline |

To publish a blog post, add a markdown file to `content/blog` with frontmatter (`title`, `description`, `date`, `category`, `tags`). Reading time, RSS, sitemap, and SEO are automatic. Set `draft: true` to hide a post.

## Outstanding TODOs

Search the codebase for `TODO:` — the important ones:

1. **Production domain** — set `NEXT_PUBLIC_SITE_URL` in Vercel and update `site.ts`.
2. **Project links** — add `githubUrl` for each project in `projects.ts`.
3. **Certifications** — add entries in `experience.ts` when earned.
4. **Testimonials** — add 2–3 LinkedIn recommendations in `experience.ts`.
5. **Contact form delivery** — currently opens the visitor's mail client. Wire `contact-form.tsx` to [Resend](https://resend.com) or Formspree for silent delivery.
6. **Architecture images** — add real diagrams/screenshots to `public/images/projects`.
7. **B.Tech year & location preference** — fill in `experience.ts` / `site.ts`.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In [vercel.com/new](https://vercel.com/new), import the repo — the defaults work.
3. Add environment variables: `NEXT_PUBLIC_SITE_URL` (your domain), optionally `GITHUB_TOKEN`.
4. Deploy. The sitemap is at `/sitemap.xml`, RSS at `/rss.xml`.

After the first deploy, submit the sitemap in [Google Search Console](https://search.google.com/search-console).

## Maintenance

- **Resume updates:** replace `public/resume/Vikas_Thamke_Resume.pdf` (keep the filename).
- **Dependency updates:** `npm outdated`, then `npm update` and verify with `npm run build`.
- **Lint & typecheck:** `npm run lint` and `npx tsc --noEmit` before pushing.
