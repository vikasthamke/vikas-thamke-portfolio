import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block h-full rounded-2xl"
      aria-label={`Read the ${project.title} case study`}
    >
      <Card className="flex h-full flex-col transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/50 group-hover:shadow-lg">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <Badge variant="accent">{project.category}</Badge>
            <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </div>
          <CardTitle className="mt-3">{project.title}</CardTitle>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>
        </CardHeader>
        <CardContent className="mt-auto flex flex-col gap-4">
          <dl className="grid grid-cols-2 gap-3">
            {project.metrics.slice(0, 2).map((metric) => (
              <div key={metric.label}>
                <dt className="sr-only">{metric.label}</dt>
                <dd className="text-xl font-semibold tracking-tight text-accent">
                  {metric.value}
                </dd>
                <dd className="text-xs text-muted-foreground">{metric.label}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            {project.stack.length > 4 && (
              <Badge>+{project.stack.length - 4}</Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
