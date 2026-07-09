import type { PipelineDiagram as PipelineDiagramType } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Renders a left-to-right pipeline as nodes with animated dashed
 * connectors (CSS `flow` animation, disabled under reduced motion).
 * Pure server component — zero JS shipped for the animation.
 */

const kindStyles: Record<string, string> = {
  source: "border-sky-500/40 bg-sky-500/10 text-sky-600 dark:text-sky-400",
  ingest: "border-violet-500/40 bg-violet-500/10 text-violet-600 dark:text-violet-400",
  process: "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  store: "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  serve: "border-accent/40 bg-accent-soft text-accent",
};

const kindLabels: Record<string, string> = {
  source: "Source",
  ingest: "Ingestion",
  process: "Processing",
  store: "Storage",
  serve: "Serving",
};

export function PipelineDiagram({
  diagram,
  className,
}: {
  diagram: PipelineDiagramType;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "overflow-x-auto rounded-2xl border border-border bg-card p-6",
        className,
      )}
    >
      <figcaption className="mb-6 text-sm font-medium text-muted-foreground">
        {diagram.title}
      </figcaption>
      <div
        role="img"
        aria-label={`Pipeline diagram: ${diagram.nodes.map((n) => n.label).join(" → ")}`}
        className="flex min-w-max items-center gap-0"
      >
        {diagram.nodes.map((node, i) => (
          <div key={node.id} className="flex items-center">
            <div
              className={cn(
                "flex w-36 flex-col rounded-xl border px-4 py-3",
                kindStyles[node.kind],
              )}
            >
              <span className="text-[10px] font-medium uppercase tracking-wider opacity-70">
                {kindLabels[node.kind]}
              </span>
              <span className="mt-0.5 text-sm font-semibold text-foreground">
                {node.label}
              </span>
              {node.sublabel && (
                <span className="mt-0.5 text-xs text-muted-foreground">
                  {node.sublabel}
                </span>
              )}
            </div>
            {i < diagram.nodes.length - 1 && (
              <svg
                aria-hidden
                width="48"
                height="24"
                viewBox="0 0 48 24"
                className="shrink-0"
              >
                <line
                  x1="2"
                  y1="12"
                  x2="38"
                  y2="12"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  className="pipeline-edge"
                />
                <path d="M38 6 L46 12 L38 18 Z" fill="var(--accent)" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </figure>
  );
}
