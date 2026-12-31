import { cn } from "@/lib/utils";

/**
 * Full-bleed light backdrop for a section (.v2-aurora* in globals.css).
 * "curtain" is light rising from the floor; "beam" is one diagonal band of light;
 * "light" is the curtain for light sections.
 */
export default function Aurora({
  variant,
  className,
}: {
  variant: "curtain" | "beam" | "light";
  className?: string;
}) {
  return <div aria-hidden className={cn("v2-aurora", `v2-aurora-${variant}`, className)} />;
}
