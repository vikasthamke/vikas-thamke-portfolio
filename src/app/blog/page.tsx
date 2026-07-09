import type { Metadata } from "next";
import Link from "next/link";
import { Clock, PenLine, Rss } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Writing on data engineering — pipeline design, streaming architectures, DBT patterns, and lessons from building production data platforms.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Section>
      <Container className="max-w-3xl">
        <div className="flex items-start justify-between gap-4">
          <SectionHeading
            eyebrow="Blog"
            title="Notes from the pipeline"
            description="Design decisions, patterns, and honest lessons from building data platforms."
          />
          <a
            href="/rss.xml"
            aria-label="RSS feed"
            className="mt-2 text-muted-foreground transition-colors hover:text-accent"
          >
            <Rss className="size-5" aria-hidden />
          </a>
        </div>

        {posts.length > 0 ? (
          <Stagger className="space-y-4">
            {posts.map((post) => (
              <StaggerItem key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-accent/50"
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <Badge variant="accent">{post.category}</Badge>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" aria-hidden />
                      {post.readingTime}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-semibold tracking-tight group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {post.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center">
            <PenLine className="mx-auto size-8 text-muted-foreground" aria-hidden />
            <p className="mt-4 font-medium">First articles are being written</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Deep dives on streaming architectures, DBT patterns, and data platform
              design are on the way. Subscribe to the RSS feed to catch them.
            </p>
          </div>
        )}
      </Container>
    </Section>
  );
}
