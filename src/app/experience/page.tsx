import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import { education, experience } from "@/data/experience";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";
import { FadeIn } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Vikas Thamke — Data Scientist at Agatsa Software (MedTech) and a structured full-time transition into Data Engineering.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <Section>
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Experience"
            title="Professional timeline"
            description="Impact first: every role is described by what changed for the business, with the technologies that made it happen."
          />

          <ol className="relative space-y-14 border-l border-border pl-8">
            {experience.map((item) => (
              <FadeIn key={item.role}>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[37px] top-2 size-2.5 rounded-full bg-accent ring-4 ring-background"
                  />
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    {item.start} — {item.end}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight">
                    {item.role}
                  </h2>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {item.company}
                    {item.meta && <span> · {item.meta}</span>}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </li>
              </FadeIn>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="border-t border-border">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Education" title="Academic background" />
          <div className="space-y-4">
            {education.map((item) => (
              <FadeIn key={item.degree}>
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft">
                    <GraduationCap className="size-5 text-accent" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-semibold">{item.degree}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {item.institution}
                      {item.detail && <span> · {item.detail}</span>}
                      {item.year && <span> · {item.year}</span>}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
