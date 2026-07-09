import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { site } from "@/data/site";
import { ContactForm } from "@/components/contact/contact-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container, Section } from "@/components/shared/container";
import { FadeIn } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Vikas Thamke — Data Engineer open to roles across Europe. Email, LinkedIn, and GitHub.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "Fastest way to reach me — I reply within a day.",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "in/vikas-thamke",
    href: site.linkedin,
    note: "For roles, referrals, and professional connections.",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: `@${site.githubUsername}`,
    href: site.github,
    note: "The code behind every case study on this site.",
  },
];

export default function ContactPage() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk about your data platform"
          description="Hiring for a data engineering role, or want a second pair of eyes on a pipeline design? I'd like to hear from you."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            {channels.map(({ icon: Icon, label, value, href, note }) => (
              <FadeIn key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/50"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft">
                    <Icon className="size-5 text-accent" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold group-hover:text-accent">
                      {label}
                    </span>
                    <span className="block font-mono text-sm text-muted-foreground">
                      {value}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {note}
                    </span>
                  </span>
                </a>
              </FadeIn>
            ))}

            <FadeIn>
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft">
                  <MapPin className="size-5 text-accent" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold">Location</span>
                  <span className="block text-sm text-muted-foreground">
                    {site.location}
                  </span>
                </span>
              </div>
            </FadeIn>
          </div>

          <FadeIn className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
