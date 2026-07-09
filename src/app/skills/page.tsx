import type { Metadata } from "next";
import {
  Cloud,
  Code2,
  Database,
  Layers,
  Network,
  Radio,
  Sparkles,
  Users,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { proficiencyLegend, skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Vikas Thamke's technical skills — Python, SQL, Spark, Kafka, Databricks, Snowflake, DBT, Azure, and AWS — with honest proficiency labels.",
  alternates: { canonical: "/skills" },
};

const icons: Record<string, LucideIcon> = {
  Code2,
  Layers,
  Radio,
  Cloud,
  Database,
  Network,
  Sparkles,
  Workflow,
  Wrench,
  Users,
};

const levelStyles = {
  Production: "bg-accent",
  "Hands-on": "bg-accent/50",
  Familiar: "bg-accent/25",
} as const;

/** Three dots communicate depth honestly — no invented percentages. */
function LevelDots({ level }: { level: keyof typeof levelStyles }) {
  const filled = level === "Production" ? 3 : level === "Hands-on" ? 2 : 1;
  return (
    <span
      className="flex items-center gap-1"
      role="img"
      aria-label={`Proficiency: ${level}`}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden
          className={cn(
            "size-1.5 rounded-full",
            i < filled ? levelStyles[level] : "bg-border",
          )}
        />
      ))}
    </span>
  );
}

export default function SkillsPage() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Technical toolkit"
          description="Grouped the way a data platform team works. Proficiency is labelled honestly — every skill here has been used in a real project, not just a course."
        />

        <div className="mb-10 flex flex-wrap gap-x-8 gap-y-3">
          {proficiencyLegend.map(({ level, description }) => (
            <div key={level} className="flex items-center gap-2.5 text-sm">
              <LevelDots level={level} />
              <span className="font-medium">{level}</span>
              <span className="hidden text-muted-foreground sm:inline">
                — {description}
              </span>
            </div>
          ))}
        </div>

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = icons[category.icon] ?? Code2;
            return (
              <StaggerItem key={category.title}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/40">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-accent-soft">
                      <Icon className="size-4.5 text-accent" aria-hidden />
                    </span>
                    <h2 className="font-semibold">{category.title}</h2>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="text-muted-foreground">{skill.name}</span>
                        <LevelDots level={skill.level} />
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
