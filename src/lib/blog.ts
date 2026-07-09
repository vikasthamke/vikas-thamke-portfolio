import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { BlogPost, BlogPostMeta } from "@/types";

/**
 * File-based blog engine. Drop a markdown file into `content/blog`
 * with frontmatter (title, description, date, category, tags, draft)
 * and it appears on the site with reading time, SEO, and RSS included.
 */

const BLOG_DIR = path.join(process.cwd(), "content/blog");

function readingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

export function getAllPosts(includeDrafts = false): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug,
        title: data.title ?? slug,
        description: data.description ?? "",
        date: data.date ?? new Date().toISOString(),
        category: data.category ?? "Data Engineering",
        tags: data.tags ?? [],
        readingTime: readingTime(content),
        draft: data.draft ?? false,
      } satisfies BlogPostMeta;
    })
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPost(slug: string): BlogPost | null {
  const file = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: data.date ?? new Date().toISOString(),
    category: data.category ?? "Data Engineering",
    tags: data.tags ?? [],
    readingTime: readingTime(content),
    draft: data.draft ?? false,
    content,
  };
}

export function getAllCategories(): string[] {
  return Array.from(new Set(getAllPosts().map((p) => p.category)));
}
