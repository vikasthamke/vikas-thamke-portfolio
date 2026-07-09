import type { Metadata } from "next";
import { Download } from "lucide-react";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";
import { FadeIn } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "View or download the resume of Vikas Thamke, Data Engineer — ATS-friendly PDF.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <Section>
      <Container className="max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Resume"
            title="One page, ATS-friendly"
            description="The same PDF recruiters receive — no formatting surprises when it hits an applicant tracking system."
            className="mb-0"
          />
          <FadeIn>
            <Button asChild size="lg">
              <a href={site.resumePath} download="Vikas_Thamke_Data_Engineer_Resume.pdf">
                <Download aria-hidden />
                Download PDF
              </a>
            </Button>
          </FadeIn>
        </div>

        <FadeIn className="mt-10">
          <object
            data={site.resumePath}
            type="application/pdf"
            aria-label="Embedded resume of Vikas Thamke"
            className="h-[75vh] w-full rounded-2xl border border-border bg-card"
          >
            {/* Fallback for browsers that don't render inline PDFs (most mobile) */}
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="text-sm text-muted-foreground">
                Your browser can&apos;t display the PDF inline.
              </p>
              <Button asChild variant="secondary">
                <a href={site.resumePath} target="_blank" rel="noopener noreferrer">
                  Open the resume in a new tab
                </a>
              </Button>
            </div>
          </object>
        </FadeIn>
      </Container>
    </Section>
  );
}
