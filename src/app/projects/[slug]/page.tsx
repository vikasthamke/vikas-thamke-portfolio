import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileText,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { GithubIcon } from "@/components/shared/brand-icons";
import { getProject, projects } from "@/data/projects";
import { PipelineDiagram } from "@/components/projects/pipeline-diagram";
import { Container, Section } from "@/components/shared/container";
import { FadeIn } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.tagline },
  };
}

function SubSection({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <FadeIn>
      <section aria-label={title} className="mt-14">
        <h2 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight">
          <Icon className="size-5 text-accent" aria-hidden />
          {title}
        </h2>
        <div className="mt-4">{children}</div>
      </section>
    </FadeIn>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <Section>
      <Container className="max-w-4xl">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          All projects
        </Link>

        {/* Header */}
        <FadeIn>
          <Badge variant="accent">{project.category}</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {project.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.githubUrl ? (
              <Button asChild variant="secondary" size="sm">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <GithubIcon aria-hidden /> Source code
                </a>
              </Button>
            ) : (
              // TODO: replace with the real repository link in src/data/projects.ts
              <Badge variant="outline">Source code available on request</Badge>
            )}
            {project.liveUrl && (
              <Button asChild variant="secondary" size="sm">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink aria-hidden /> Live demo
                </a>
              </Button>
            )}
            {project.docsUrl && (
              <Button asChild variant="secondary" size="sm">
                <a href={project.docsUrl} target="_blank" rel="noopener noreferrer">
                  <FileText aria-hidden /> Documentation
                </a>
              </Button>
            )}
          </div>
        </FadeIn>

        {/* Metrics */}
        <FadeIn>
          <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <dd className="text-2xl font-semibold tracking-tight text-accent">
                  {metric.value}
                </dd>
                <dt className="mt-1 text-xs leading-snug text-muted-foreground">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        </FadeIn>

        <SubSection icon={Lightbulb} title="Business problem">
          <p className="leading-relaxed text-muted-foreground">
            {project.businessProblem}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            <strong className="text-foreground">Dataset: </strong>
            {project.dataset}
          </p>
        </SubSection>

        <SubSection icon={TrendingUp} title="Architecture & pipeline design">
          <PipelineDiagram diagram={project.diagram} />
          {/* TODO: replace/augment with a full architecture diagram image in public/images/projects */}
          <ul className="mt-6 space-y-3">
            {project.pipelineDesign.map((step) => (
              <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                {step}
              </li>
            ))}
          </ul>
        </SubSection>

        <SubSection icon={Lightbulb} title="Engineering decisions">
          <div className="space-y-4">
            {project.engineeringDecisions.map(({ decision, rationale }) => (
              <Card key={decision}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{decision}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {rationale}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </SubSection>

        <SubSection icon={ShieldCheck} title="Data quality, testing & reliability">
          <ul className="space-y-3">
            {project.dataQuality.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Scalability: </strong>
            {project.scalability}
          </p>
        </SubSection>

        {project.sqlExample && (
          <SubSection icon={FileText} title={project.sqlExample.title}>
            <pre className="overflow-x-auto rounded-2xl border border-border bg-code-bg p-5 font-mono text-[13px] leading-relaxed">
              <code>{project.sqlExample.code}</code>
            </pre>
          </SubSection>
        )}

        <SubSection icon={Lightbulb} title="Challenges & lessons learned">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Challenges
          </h3>
          <ul className="mt-3 space-y-2">
            {project.challenges.map((c) => (
              <li key={c} className="text-sm leading-relaxed text-muted-foreground">
                — {c}
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Lessons learned
          </h3>
          <ul className="mt-3 space-y-2">
            {project.lessonsLearned.map((l) => (
              <li key={l} className="text-sm leading-relaxed text-muted-foreground">
                — {l}
              </li>
            ))}
          </ul>
        </SubSection>

        {/* STAR summary — interview-ready framing */}
        <SubSection icon={CheckCircle2} title="The STAR summary">
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["Situation", project.star.situation],
                ["Task", project.star.task],
                ["Action", project.star.action],
                ["Result", project.star.result],
              ] as const
            ).map(([label, text]) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="text-sm font-semibold text-accent">{label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection icon={FileText} title="As it reads on the resume">
          <ul className="space-y-3">
            {project.resumeBullets.map((bullet) => (
              <li
                key={bullet}
                className="rounded-xl border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground"
              >
                {bullet}
              </li>
            ))}
          </ul>
        </SubSection>
      </Container>
    </Section>
  );
}
