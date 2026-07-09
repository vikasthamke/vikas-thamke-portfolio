import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";

/** The working stack, grouped the way a data platform team thinks about it. */
const stack = [
  { group: "Languages", items: ["Python", "SQL"] },
  {
    group: "Processing",
    items: ["Apache Spark", "Databricks", "Delta Lake", "Structured Streaming", "Kafka / Event Hubs"],
  },
  { group: "Cloud", items: ["Azure (ADF, ADLS Gen2, Event Hubs)", "AWS (S3, IAM)"] },
  {
    group: "Transformation",
    items: ["dbt Core", "Snowflake", "Lakeflow / DLT", "Jinja templating"],
  },
  {
    group: "Orchestration",
    items: ["Apache Airflow", "Azure Data Factory", "Databricks Jobs", "Docker"],
  },
  {
    group: "Patterns",
    items: ["Medallion", "Star Schema", "SCD Type 2", "CDC / Incremental", "Unity Catalog"],
  },
];

export function TechStack() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Stack"
          title="The modern data stack, end to end"
          description="Tools chosen for reliability and business fit — every one of these has shipped in a complete project, not a tutorial."
        />
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map(({ group, items }) => (
            <StaggerItem key={group}>
              <div className="h-full rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/40">
                <h3 className="text-sm font-medium uppercase tracking-wider text-accent">
                  {group}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
