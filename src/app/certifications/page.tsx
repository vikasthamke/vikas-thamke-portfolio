import type { Metadata } from "next";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/experience";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Professional certifications earned by Vikas Thamke.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Verified credentials with links to the issuing organisation."
        />

        {certifications.length > 0 ? (
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <StaggerItem key={cert.title}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                  <div className="flex items-start justify-between">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-accent-soft">
                      <Award className="size-5 text-accent" aria-hidden />
                    </span>
                    {cert.status === "in-progress" && (
                      <Badge variant="accent">In progress</Badge>
                    )}
                  </div>
                  <h2 className="mt-4 font-semibold">{cert.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {cert.issuer} · {cert.date}
                  </p>
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm text-accent hover:underline"
                    >
                      Verify credential
                      <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                  )}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          /* TODO: add certifications in src/data/experience.ts — this
             placeholder renders until the list has entries. */
          <div className="rounded-2xl border border-dashed border-border p-12 text-center">
            <Award className="mx-auto size-8 text-muted-foreground" aria-hidden />
            <p className="mt-4 font-medium">Certifications in progress</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              I&apos;m currently focused on building production-grade projects.
              Formal cloud certifications (Azure Data Engineer, Databricks, Snowflake)
              are on the roadmap — check back soon.
            </p>
          </div>
        )}
      </Container>
    </Section>
  );
}
