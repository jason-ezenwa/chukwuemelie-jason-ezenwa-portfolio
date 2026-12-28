import Link from "next/link";
import { cn } from "@/lib/utils";
import { IMPACT_STORIES, type ImpactStory } from "@/content/impact-stories";
import {
  HOME_STORY_ANCHORS,
  IMPACT,
  type MonographFigure,
} from "@/experiences/monograph/content";
import { SECTION } from "@/experiences/monograph/home/section";
import {
  BODY_P,
  CELL,
  GRID,
  MONO,
  SectionHead,
  TextLink,
} from "@/experiences/monograph/primitives";

const FIG_NUM = cn(
  "mono-fig-num",
  // Text
  "font-mono-sans font-stretch-125% font-bold tabular-nums lining-nums",
  "text-[clamp(3rem,12vw,5.4rem)] leading-[0.85] tracking-[-0.045em]",
  // Layout
  "block",
);

function FigureCaption({ children }: { children: string }) {
  return (
    <span
      className={cn(
        MONO,
        // Size and spacing
        "max-w-[30ch] mt-2.5 pt-2",
        // Border
        "border-t border-mono-rule",
        // Layout
        "block",
      )}>
      {children}
    </span>
  );
}

function Figure({ figure }: { figure: MonographFigure }) {
  return (
    <div className="min-w-0">
      <span className={FIG_NUM}>{figure.num}</span>
      <FigureCaption>{figure.cap}</FigureCaption>
    </div>
  );
}

/** One story in a few sentences, with the company name linking to it in full */
function StorySummary({ story }: { story: ImpactStory }) {
  return (
    <p
      id={HOME_STORY_ANCHORS[story.id]}
      className={cn(
        CELL,
        BODY_P,
        // Size and spacing
        "scroll-mt-[76px]",
        // Layout
        "lg:col-span-6",
      )}>
      {story.homeSummary.before}{" "}
      <Link
        href={`/impact-stories#${story.id}`}
        className={cn(
          // Text
          "font-semibold underline decoration-1 underline-offset-[0.2em]",
          // Effects and interactive states
          "hover:decoration-2",
        )}>
        {story.company}
      </Link>
      {story.homeSummary.after}
    </p>
  );
}

export default function ImpactSection() {
  return (
    <section id="work" aria-labelledby="impact-h" className={SECTION}>
      <SectionHead
        id="impact-h"
        title="Impact"
        sub={IMPACT.sub}
        count={IMPACT.count}
      />

      <div className={cn(GRID, "gap-y-7 lg:gap-y-10")}>
        {IMPACT_STORIES.map((story) => (
          <StorySummary key={story.id} story={story} />
        ))}
      </div>
      <p
        className={cn(
          // Size and spacing
          "mt-7 lg:mt-10",
          // Text
          "font-mono-code text-[12px] font-medium",
        )}>
        <TextLink href="/impact-stories" internal arrow="→">
          {IMPACT.readStories}
        </TextLink>
      </p>

      <div
        className={cn(
          GRID,
          // Size and spacing
          "gap-y-10 mt-[clamp(56px,8vw,112px)]",
          // Layout
          "items-end",
        )}>
        <div className={cn(CELL, "lg:col-[1/span_6]")}>
          <span
            className={cn(
              FIG_NUM,
              // Text
              "text-[clamp(7rem,38vw,17.5rem)] leading-[0.78] tracking-[-0.06em]",
            )}>
            {IMPACT.lead.num}
          </span>
          <FigureCaption>{IMPACT.lead.cap}</FigureCaption>
        </div>
        <div
          className={cn(
            CELL,
            "mono-fig-stack",
            // Size and spacing
            "gap-7",
            // Layout
            "grid sm:grid-cols-2 lg:col-[7/span_6]",
          )}>
          {IMPACT.figures.map((figure) => (
            <Figure key={figure.num} figure={figure} />
          ))}
        </div>
      </div>
    </section>
  );
}
