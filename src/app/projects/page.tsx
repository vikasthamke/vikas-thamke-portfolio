import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Data engineering case studies by Vikas Thamke — real-time streaming on Azure, medallion lakehouses on AWS and Snowflake, and production ML pipelines.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Case studies"
          title="Projects"
          description="Each case study covers the business problem, architecture, engineering decisions, data quality approach, and measured results — the way an engineering design doc would."
        />
        <ProjectExplorer projects={projects} />
      </Container>
    </Section>
  );
}
