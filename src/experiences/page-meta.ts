import { SITE_URL, type PublicPath } from "@/experiences/experience";
import { GITHUB_URL, LINKEDIN_URL, MEDIUM_URL } from "@/utils/constants";

export const SITE_NAME = "Chukwuemelie Obumse";

/** Both link preview images are 1200 × 630 PNGs in `public/images` */
export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 };

interface PageMeta {
  title: string;
  /** Search results cut off at around 155 characters */
  description: string;
  image: { src: string; alt: string };
}

export const PAGE_META: Record<PublicPath, PageMeta> = {
  "/": {
    title: `${SITE_NAME} | Full Stack Software Engineer`,
    description:
      "Full Stack Engineer with 3+ years' experience turning complex business problems into reliable, revenue-generating products with TypeScript, React and Node.js.",
    image: {
      src: "/images/og-home.png",
      alt: "Chukwuemelie Jason Obumse, Full Stack Software Engineer. I turn complex business problems into reliable, revenue-generating products.",
    },
  },
  "/impact-stories": {
    title: `Impact Stories | ${SITE_NAME}`,
    description:
      "How Chukwuemelie Obumse built products at Scooler AI, Peppermint, LaborHack and Wynk: the problems, the engineering and the results.",
    image: {
      src: "/images/og-impact-stories.png",
      alt: "Impact stories by Chukwuemelie Jason Obumse: Scooler AI, Peppermint, LaborHack and Wynk.",
    },
  },
};

const PERSON_ID = `${SITE_URL}/#person`;

/** schema.org data for the homepage, so search engines tie the site to the person and their profiles */
export const HOME_STRUCTURED_DATA = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "en",
      author: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Chukwuemelie Jason Obumse",
      alternateName: [SITE_NAME, "C. J. Obumse"],
      url: `${SITE_URL}/`,
      jobTitle: "Full Stack Software Engineer",
      knowsAbout: ["TypeScript", "React", "Node.js", "System design", "DevOps"],
      sameAs: [LINKEDIN_URL, GITHUB_URL, MEDIUM_URL],
    },
  ],
});
