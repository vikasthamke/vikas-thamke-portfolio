import type { GitHubProfile, GitHubRepo } from "@/types";
import { site } from "@/data/site";

/**
 * Server-side GitHub integration with ISR caching.
 * Works unauthenticated (60 req/h); set GITHUB_TOKEN in env for higher limits.
 * Every function degrades gracefully to null/[] so the site never breaks
 * if GitHub is unreachable at build or request time.
 */

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

const revalidate = { next: { revalidate: 3600 } }; // refresh hourly

export async function getGitHubProfile(): Promise<GitHubProfile | null> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${site.githubUsername}`,
      { headers, ...revalidate },
    );
    if (!res.ok) return null;
    return (await res.json()) as GitHubProfile;
  } catch {
    return null;
  }
}

/** Most recently pushed public repos — a proxy for "pinned" without GraphQL auth. */
export async function getTopRepos(limit = 6): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${site.githubUsername}/repos?sort=pushed&per_page=${limit}`,
      { headers, ...revalidate },
    );
    if (!res.ok) return [];
    return (await res.json()) as GitHubRepo[];
  } catch {
    return [];
  }
}

/** Aggregate language usage across public repos. */
export async function getLanguageBreakdown(): Promise<
  { language: string; count: number }[]
> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${site.githubUsername}/repos?per_page=100`,
      { headers, ...revalidate },
    );
    if (!res.ok) return [];
    const repos = (await res.json()) as GitHubRepo[];
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return Array.from(counts, ([language, count]) => ({ language, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  } catch {
    return [];
  }
}
