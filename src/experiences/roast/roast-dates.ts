import type { ImpactStory } from "@/content/impact-stories";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** `2024-04` → `Apr 2024` */
export function formatMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split("-").map(Number);

  return `${MONTHS[month - 1]} ${year}`;
}

function getStoryStart(story: ImpactStory): string {
  return story.roles[0].start;
}

function getStoryEnd(story: ImpactStory): string | null {
  return story.roles[story.roles.length - 1].end;
}

/** `Apr 2024 – Present` */
export function formatStoryRange(story: ImpactStory): string {
  const end = getStoryEnd(story);

  return `${formatMonth(getStoryStart(story))} – ${end ? formatMonth(end) : "Present"}`;
}

export function getYear(asOf: string): string {
  return asOf.slice(0, 4);
}
