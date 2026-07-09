import { ExternalLink, GitFork, Star } from "lucide-react";
import { site } from "@/data/site";
import { getGitHubProfile, getLanguageBreakdown, getTopRepos } from "@/lib/github";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";

/**
 * Server component — fetches GitHub data with hourly ISR revalidation.
 * Renders a graceful fallback if the API is unavailable so the page
 * never breaks on rate limits.
 */
export async function GitHubHighlights() {
  const [profile, repos, languages] = await Promise.all([
    getGitHubProfile(),
    getTopRepos(6),
    getLanguageBreakdown(),
  ]);

  return (
    <Section className="border-t border-border">
      <Container>
        <SectionHeading
          eyebrow="Open source"
          title="Recent work on GitHub"
          description="Live from the GitHub API — repositories, activity, and language mix, refreshed hourly."
        />

        {profile && (
          <div className="mb-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <span>
              <strong className="text-foreground">{profile.public_repos}</strong>{" "}
              public repositories
            </span>
            <span>
              <strong className="text-foreground">{profile.followers}</strong>{" "}
              followers
            </span>
            {languages.length > 0 && (
              <span className="flex flex-wrap items-center gap-1.5">
                {languages.map(({ language }) => (
                  <Badge key={language}>{language}</Badge>
                ))}
              </span>
            )}
          </div>
        )}

        {repos.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-accent/50"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-mono text-sm font-semibold group-hover:text-accent">
                    {repo.name}
                  </h3>
                  <ExternalLink
                    className="size-3.5 shrink-0 text-muted-foreground"
                    aria-hidden
                  />
                </div>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
                  {repo.description ?? "No description yet."}
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  {repo.language && <span>{repo.language}</span>}
                  <span className="flex items-center gap-1">
                    <Star className="size-3" aria-hidden /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="size-3" aria-hidden /> {repo.forks_count}
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            GitHub data is temporarily unavailable — view everything directly on{" "}
            <a href={site.github} className="text-accent underline">
              github.com/{site.githubUsername}
            </a>
            .
          </p>
        )}

        <div className="mt-8">
          <Button asChild variant="secondary">
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              Full profile on GitHub
              <ExternalLink aria-hidden />
            </a>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
