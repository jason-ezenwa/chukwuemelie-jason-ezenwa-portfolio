import { cn } from "@/lib/utils";
import { SECTION_GAP, WRAP } from "@/experiences/monograph/primitives";

/** `.section`: home section rhythm; anchors land below the sticky header */
export const SECTION = cn(
  WRAP,
  SECTION_GAP,
  // Layout
  "scroll-mt-[60px]",
);
