import { cn } from "@/lib/utils";
import type { RoastYieldItem } from "@/experiences/roast/content";
import { RoastKicker } from "@/experiences/roast/roast-kicker";

/** `summary` sets smaller figures and sentence-case kickers, for a strip that closes a section of text. */
type RoastYieldStripVariant = "default" | "summary";

/** Row of big thin figures. Two columns on mobile, one per item from 1024px; the kickers share a baseline. */
export default function RoastYieldStrip({
  items,
  variant = "default",
  className,
}: {
  items: RoastYieldItem[];
  variant?: RoastYieldStripVariant;
  className?: string;
}) {
  return (
    <ul
      className={cn("roast-yield", `roast-yield-cols-${items.length}`, className)}>
      {items.map((item) => (
        <li key={`${item.num}-${item.what}`} className="flex flex-col">
          <span
            className={cn(
              // Text: the size comes first, because tailwind-merge drops a leading set before it
              variant === "summary"
                ? "text-[clamp(2.4rem,4vw,3.25rem)]"
                : "text-[clamp(2.4rem,6vw,4rem)]",
              "font-roast-display font-[250] font-stretch-90% leading-none tracking-[-.04em] text-roast-ink [font-variation-settings:'opsz'_96]",
              // Layout
              "block",
            )}>
            {item.num}
            {item.sup && (
              <sup
                className={cn(
                  // Size and spacing
                  "ml-[.04em]",
                  // Text
                  "text-[.45em] font-normal align-[.9em] text-roast-accent-ink",
                  // Layout
                  "static",
                )}>
                {item.sup}
              </sup>
            )}
          </span>
          <span
            className={cn(
              // Size and spacing
              "mt-2.5",
              // Text
              "text-[.98rem] leading-[1.35] text-roast-ink-2",
              // Layout
              "block",
            )}>
            {item.what}
          </span>
          <RoastKicker
            as="span"
            className={cn(
              // Size and spacing
              "mt-auto pt-2",
              // Text
              variant === "summary" && "normal-case tracking-[.04em]",
              // Layout
              "block",
            )}>
            {item.kicker}
          </RoastKicker>
        </li>
      ))}
    </ul>
  );
}
