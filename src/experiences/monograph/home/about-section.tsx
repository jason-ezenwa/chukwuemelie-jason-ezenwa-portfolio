import { cn } from "@/lib/utils";
import { ABOUT } from "@/experiences/monograph/content";
import { SECTION } from "@/experiences/monograph/home/section";
import { BODY_P, CELL, GRID, SectionHead } from "@/experiences/monograph/primitives";

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-h" className={SECTION}>
      <SectionHead
        id="about-h"
        title="About"
        sub={ABOUT.sub}
        count={ABOUT.count}
      />
      <div className={cn(GRID, "gap-y-[1em]")}>
        <p className={cn(CELL, BODY_P, "lg:col-[1/span_6]")}>
          {ABOUT.statementBefore}
          <span className="mono-mark">{ABOUT.statementMark}</span>
          {ABOUT.statementAfter}
        </p>
        <p className={cn(CELL, BODY_P, "lg:col-[7/span_6]")}>{ABOUT.body}</p>
      </div>
    </section>
  );
}
