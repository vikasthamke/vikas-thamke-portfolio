import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { testimonials } from "@/data/experience";
import { Hero } from "@/components/home/hero";
import { TechStack } from "@/components/home/tech-stack";
import { GitHubHighlights } from "@/components/github/github-highlights";
import { ProjectCard } from "@/components/projects/project-card";
import { PipelineDiagram } from "@/components/projects/pipeline-diagram";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";
import { Stagger, StaggerItem, FadeIn } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Featured projects */}
      <Section className="border-t border-border">
        <Container>
          <SectionHeading
            eyebrow="Case studies"
            title="Projects built like production systems"
            description="Complete platforms — ingestion to gold layer — with the architecture decisions and trade-offs documented."
          />
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </Stagger>
          <FadeIn className="mt-10">
            <Button asChild variant="secondary">
              <Link href="/projects">
                All case studies
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </FadeIn>
        </Container>
      </Section>

      {/* Architecture gallery teaser */}
      <Section className="border-t border-border">
        <Container>
          <SectionHeading
            eyebrow="Architecture"
            title="How the pipelines fit together"
            description="Every project ships with its architecture documented. Live data-flow diagrams, not screenshots."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {featuredProjects.slice(0, 2).map((project) => (
              <FadeIn key={project.slug}>
                <PipelineDiagram diagram={project.diagram} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <TechStack />

      {/* Testimonials — hidden until content exists */}
      {testimonials.length > 0 && (
        <Section className="border-t border-border">
          <Container>
            <SectionHeading eyebrow="Testimonials" title="What colleagues say" />
            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.map((t) => (
                <blockquote
                  key={t.name}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <p className="text-sm leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-4 text-sm text-muted-foreground">
                    <strong className="text-foreground">{t.name}</strong> · {t.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <GitHubHighlights />

      {/* Final CTA */}
      <Section className="border-t border-border">
        <Container>
          <FadeIn className="rounded-3xl border border-border bg-gradient-to-b from-card to-accent-soft p-10 text-center sm:p-16">
            <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Looking for a data engineer who ships?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
              I&apos;m open to data engineering roles across Europe — remote or
              on-site. Let&apos;s talk about what your data platform needs.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/contact">
                  Start a conversation
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/resume">Download resume</Link>
              </Button>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
