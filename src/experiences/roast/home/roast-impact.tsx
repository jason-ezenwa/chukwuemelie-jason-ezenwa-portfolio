import Link from "next/link";
import { cn } from "@/lib/utils";
import { IMPACT_STORIES, type ImpactStory } from "@/content/impact-stories";
import { ROAST_IMPACT, ROAST_STORY_FRAMING } from "@/experiences/roast/content";
import {
  RoastSection,
  RoastSectionHead,
} from "@/experiences/roast/roast-section";
import { RoastTextLink } from "@/experiences/roast/roast-text-link";
import RoastYieldStrip from "@/experiences/roast/roast-yield-strip";

/** One story in a few sentences, with the company name linking to it in full */
function RoastStorySummary({ story }: { story: ImpactStory }) {
  const { summary } = ROAST_STORY_FRAMING[story.id];

  return (
    <p
      id={`lot-${story.id}`}
      className={cn(
        // Size and spacing
        "scroll-mt-[88px]",
        // Text
        "font-roast-display text-[clamp(1.44rem,2.9vw,2.25rem)] font-light font-stretch-92% leading-[1.25] tracking-[-.02em] text-pretty",
      )}>
      {summary.before}{" "}
      <Link
        href={`/impact-stories#${story.id}`}
        className={cn(
          // Text
          "font-bold font-stretch-84% text-roast-accent-ink underline decoration-1 underline-offset-[.14em] lg:decoration-2",
          // Effects and interactive states
          "transition-colors duration-200 hover:text-roast-ink",
        )}>
        {story.company}
      </Link>
      {summary.after}
    </p>
  );
}

/** The short version of every impact story, closing on the headline figures */
export default function RoastImpact() {
  return (
    <RoastSection id="impact" labelledBy="impact-h">
      <RoastSectionHead
        heading={ROAST_IMPACT.heading}
        headingId="impact-h"
      />
      <div
        className={cn(
          // Size and spacing
          "max-w-[1080px] gap-8 lg:gap-10",
          // Layout
          "flex flex-col",
        )}>
        {IMPACT_STORIES.map((story) => (
          <RoastStorySummary key={story.id} story={story} />
        ))}
      </div>
      <RoastTextLink href="/impact-stories" className="mt-10 lg:mt-12">
        {ROAST_IMPACT.readStories}
      </RoastTextLink>
      <RoastYieldStrip
        items={ROAST_IMPACT.yield}
        variant="summary"
        className="mt-12 lg:mt-16"
      />
    </RoastSection>
  );
}
