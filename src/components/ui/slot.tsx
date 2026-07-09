import { cloneElement, isValidElement } from "react";
import { cn } from "@/lib/utils";

/**
 * Minimal Slot implementation (shadcn/radix pattern) — merges props
 * onto the immediate child so `asChild` composition works without
 * pulling in Radix as a dependency.
 */
export function Slot({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & { children?: React.ReactNode }) {
  if (isValidElement<{ className?: string }>(children)) {
    return cloneElement(children, {
      ...props,
      className: cn(className, children.props.className),
    });
  }
  return null;
}
