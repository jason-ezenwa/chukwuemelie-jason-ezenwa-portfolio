import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { RoastSplitHeading } from "@/experiences/roast/content";

/** Centred page column: 1280px max with 16 / 24 / 40px gutters */
export const roastWrapClassName = cn(
  // Size and spacing
  "mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10",
);

/** Serif running text of the home page: About and the impact stories */
export const ROAST_PROSE = cn(
  // Text
  "text-[clamp(1.2rem,2.2vw,1.5rem)] font-[350] leading-[1.5] text-roast-ink",
);

interface RoastSectionProps {
  id?: string;
  labelledBy: string;
  /** Alternate band with the second background and hairlines */
  alt?: boolean;
  children: ReactNode;
}

export function RoastSection({
  id,
  labelledBy,
  alt,
  children,
}: RoastSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        // Size and spacing
        "scroll-mt-16 py-(--roast-section-pad)",
        alt && [
          // Border
          "border-y border-roast-line",
          // Background
          "bg-roast-bg-2",
        ],
      )}>
      <div className={roastWrapClassName}>{children}</div>
    </section>
  );
}

/** Thin/bold split used by section, story and contact headings */
export function RoastSplit({
  heading,
  thinClassName,
}: {
  heading: RoastSplitHeading;
  thinClassName?: string;
}) {
  return (
    <>
      {heading.strong}{" "}
      <span
        className={cn(
          // Text
          "font-[250] font-stretch-100% text-roast-ink-2 max-lg:tracking-[-.03em]",
          thinClassName,
        )}>
        {heading.thin}
      </span>
    </>
  );
}

interface RoastSectionHeadProps {
  heading: RoastSplitHeading;
  headingId: string;
  lede?: string;
}

export function RoastSectionHead({
  heading,
  headingId,
  lede,
}: RoastSectionHeadProps) {
  return (
    <div
      className={cn(
        // Size and spacing
        "mb-9 gap-3.5 lg:mb-12",
        // Layout
        "flex flex-col",
      )}>
      <h2
        id={headingId}
        className={cn(
          // Size and spacing
          "lg:max-w-[16ch]",
          // Text
          "font-roast-display text-[clamp(2.2rem,6.4vw,4.4rem)] font-semibold font-stretch-82% leading-[.95] tracking-[-.01em] lg:font-bold lg:tracking-[-.03em] [font-variation-settings:'opsz'_96]",
        )}>
        <RoastSplit heading={heading} />
      </h2>
      {lede && (
        <p
          className={cn(
            // Size and spacing
            "max-w-[70ch]",
            // Text
            "text-[1.1rem] text-roast-ink-2",
          )}>
          {lede}
        </p>
      )}
    </div>
  );
}
