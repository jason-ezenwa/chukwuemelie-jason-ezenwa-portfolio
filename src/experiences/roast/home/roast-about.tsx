import { cn } from "@/lib/utils";
import { ROAST_ABOUT } from "@/experiences/roast/content";
import {
  ROAST_PROSE,
  RoastSection,
  RoastSectionHead,
} from "@/experiences/roast/roast-section";
import { RoastTextLink } from "@/experiences/roast/roast-text-link";

export default function RoastAbout() {
  return (
    <RoastSection id="about" labelledBy="about-h" alt>
      <RoastSectionHead
        heading={ROAST_ABOUT.heading}
        headingId="about-h"
      />
      <div
        className={cn(
          // Size and spacing
          "lg:max-w-[46rem]",
        )}>
        {ROAST_ABOUT.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={cn(
              // Size and spacing
              "[&+p]:mt-[1em]",
              // Text
              ROAST_PROSE,
              index === 0 && "roast-drop-cap",
            )}>
            {paragraph}
          </p>
        ))}
        <div
          className={cn(
            // Size and spacing
            "mt-8 gap-x-[22px] gap-y-3",
            // Layout
            "flex flex-wrap",
          )}>
          {ROAST_ABOUT.links.map((link) => (
            <RoastTextLink key={link.href} href={link.href} external>
              {link.label}
            </RoastTextLink>
          ))}
        </div>
      </div>
    </RoastSection>
  );
}
