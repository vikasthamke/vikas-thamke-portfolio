import type { Metadata } from "next";
import Image from "next/image";
import { Compass, GraduationCap, Heart } from "lucide-react";
import { site } from "@/data/site";
import { interests, philosophy, story, timeline, values } from "@/data/about";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind Vikas Thamke — from clinical deep-learning pipelines at a MedTech company to production-grade data platform engineering.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Section>
        <Container className="max-w-3xl">
          <FadeIn className="mb-10">
            <Image
              src="/images/profile.jpg"
              alt={`Portrait of ${site.name}, Data Engineer`}
              width={112}
              height={112}
              className="size-28 rounded-2xl border border-border object-cover shadow-sm"
            />
          </FadeIn>
          <SectionHeading
            eyebrow="About"
            title="From models to the platforms beneath them"
          />
          <div className="space-y-6">
            {story.map((paragraph) => (
              <FadeIn key={paragraph.slice(0, 32)}>
                <p className="leading-relaxed text-muted-foreground">{paragraph}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-t border-border">
        <Container>
          <SectionHeading
            eyebrow="Values"
            title="What I optimise for"
            description="The principles that show up in the systems I build, not just in interviews."
          />
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <div className="h-full rounded-2xl border border-border bg-card p-6">
                  <Heart className="size-5 text-accent" aria-hidden />
                  <h3 className="mt-3 font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section className="border-t border-border">
        <Container>
          <SectionHeading
            eyebrow="Philosophy"
            title="How I approach engineering problems"
          />
          <Stagger className="grid gap-4 lg:grid-cols-3">
            {philosophy.map((item, i) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-2xl border border-border bg-card p-6">
                  <span className="font-mono text-sm text-accent">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section className="border-t border-border">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Journey" title="Timeline" />
          <ol className="relative space-y-10 border-l border-border pl-8">
            {timeline.map((item) => (
              <FadeIn key={item.title}>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[37px] top-1.5 size-2.5 rounded-full bg-accent ring-4 ring-background"
                  />
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    {item.period}
                  </p>
                  <h3 className="mt-1.5 font-semibold">{item.title}</h3>
                  {item.description && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  )}
                </li>
              </FadeIn>
            ))}
          </ol>

          {interests.length > 0 && (
            <div className="mt-16">
              <h2 className="flex items-center gap-2 text-xl font-semibold">
                <Compass className="size-5 text-accent" aria-hidden />
                Beyond the terminal
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <FadeIn className="mt-16 rounded-2xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 font-semibold">
              <GraduationCap className="size-5 text-accent" aria-hidden />
              Academic foundation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              M.Tech in Computer Science from IIT Kanpur (CPI 8.71/10) and a B.Tech in
              Computer Science from Amity University — a first-principles foundation
              that shows up in how I reason about distributed systems, data modelling,
              and algorithmic trade-offs.
            </p>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
