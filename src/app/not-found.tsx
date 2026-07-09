import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/shared/container";

export default function NotFound() {
  return (
    <Section>
      <Container className="flex flex-col items-center gap-6 py-24 text-center">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          This page didn&apos;t pass the data quality checks
        </h1>
        <p className="max-w-md text-muted-foreground">
          The route you requested doesn&apos;t exist — it may have been moved,
          renamed, or never landed in the gold layer.
        </p>
        <Button asChild>
          <Link href="/">
            <ArrowLeft aria-hidden />
            Back to home
          </Link>
        </Button>
      </Container>
    </Section>
  );
}
