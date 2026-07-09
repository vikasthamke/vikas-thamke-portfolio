"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { impactStats, site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <div className="relative overflow-hidden">
      {/* Animated background: grid + soft accent glow */}
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div
        aria-hidden
        className="absolute left-1/2 top-[-20%] h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <Container className="relative py-24 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_340px]">
          <div className="flex flex-col items-start gap-8">
            <motion.div {...fade(0)} className="flex items-center gap-4">
              {/* Compact avatar on small screens; the full portrait shows on lg+ */}
              <Image
                src="/images/profile.jpg"
                alt={`Portrait of ${site.name}`}
                width={64}
                height={64}
                priority
                className="size-16 rounded-full border border-border object-cover lg:hidden"
              />
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
                <MapPin className="size-3 text-accent" aria-hidden />
                {site.location}
              </span>
            </motion.div>

            <motion.h1
              {...fade(0.1)}
              className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl"
            >
              {site.headline.split("production.")[0]}
              <span className="bg-gradient-to-r from-accent to-sky-400 bg-clip-text text-transparent">
                production.
              </span>
            </motion.h1>

            <motion.p
              {...fade(0.2)}
              className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {site.subheadline}
            </motion.p>

            <motion.div {...fade(0.3)} className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/projects">
                  View case studies
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </motion.div>
          </div>

          {/* Portrait — desktop only; framed to sit well in light and dark mode */}
          <motion.div
            {...fade(0.25)}
            className="relative hidden justify-self-end lg:block"
            aria-hidden={false}
          >
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[2rem] bg-accent/10 blur-2xl"
            />
            <Image
              src="/images/profile.jpg"
              alt={`Portrait of ${site.name}, Data Engineer`}
              width={340}
              height={340}
              priority
              className="relative rounded-3xl border border-border object-cover shadow-lg"
            />
          </motion.div>
        </div>

        {/* Impact stats — the 30-second recruiter scan */}
        <motion.dl
          {...fade(0.45)}
          className="mt-16 grid w-full grid-cols-2 gap-6 border-t border-border pt-8 lg:grid-cols-4"
        >
          {impactStats.map((stat) => (
            <div key={stat.label}>
              <dd className="text-3xl font-semibold tracking-tight">{stat.value}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
            </div>
          ))}
        </motion.dl>
      </Container>
    </div>
  );
}
