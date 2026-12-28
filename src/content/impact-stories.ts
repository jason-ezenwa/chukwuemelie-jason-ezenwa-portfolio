import {
  LABORHACK_API_DOCS_URL,
  LABORHACK_BUSINESSES_URL,
  LABORHACK_HOMEOWNERS_URL,
  LABORHACK_PORTFOLIO_URL,
  LABORHACK_URL,
  PEPPERMINT_TESTER_URL,
  PEPPERMINT_URL,
  SCOOLER_URL,
  WYNK_PLAY_STORE_URL,
  WYNK_URL,
} from "@/utils/constants";

export interface ImpactStoryRole {
  title: string;
  /** `YYYY-MM` */
  start: string;
  /** `YYYY-MM`, or `null` while ongoing */
  end: string | null;
}

export interface ImpactStoryLink {
  label: string;
  href: string;
}

export interface ImpactStoryContribution {
  /** kebab-case, unique within its story */
  id: string;
  title: string;
  body: string[];
  bullets?: string[];
  links?: ImpactStoryLink[];
}

interface ImpactStoryDefinition<Id extends string> {
  /** Also the DOM anchor on `/impact-stories` */
  id: Id;
  company: string;
  companyUrl: string;
  title: string;
  /** More than one entry drives the role phases */
  roles: ImpactStoryRole[];
  location?: string;
  stack: string[];
  /** Paragraphs */
  overview: string[];
  contributions: ImpactStoryContribution[];
  impactSummary: string[];
  /** The story in a few sentences, read as `before company after` */
  homeSummary: { before: string; after: string };
}

/** Keeps each story's id as a literal type, so framing can be checked against it */
function defineStory<const Id extends string>(story: ImpactStoryDefinition<Id>) {
  return story;
}

const SCOOLER_AI = defineStory({
  id: "agentic-college-applications",
  company: "Scooler AI",
  companyUrl: SCOOLER_URL,
  title: "Agentic AI for College Applications",
  roles: [{ title: "Lead Software Engineer", start: "2026-05", end: "2026-12" }],
  stack: [
    "TypeScript",
    "React",
    "NestJS",
    "Vercel AI SDK",
    "MongoDB",
    "AWS",
    "Terraform",
    "Docker",
    "PostHog",
  ],
  overview: [
    "Scooler AI is an agentic AI platform that helps students through college applications. As Lead Software Engineer, I led engineering from build to production launch, landing 85+ PRs in 6 weeks, and owned the platform's infrastructure, analytics and engineering process.",
  ],
  contributions: [
    {
      id: "skye-ai-agent",
      title: "Skye, the AI Agent",
      body: [
        "Built Skye, an AI agent that guides each student's application journey from discovery to essays and application.",
      ],
      links: [{ label: "Visit Scooler AI", href: SCOOLER_URL }],
    },
    {
      id: "sat-test-prep",
      title: "SAT Test Prep",
      body: [
        "Built SAT test prep with an adaptive diagnostic, AI-assisted study plans, practice drills and full-length mock exams over a 1,000+ question bank.",
      ],
    },
    {
      id: "redesign-and-growth",
      title: "Redesign & Growth",
      body: [
        "Led the application's redesign and supported marketing efforts, improving UI/UX and growing the user base by 156% in 12 days.",
      ],
    },
    {
      id: "infrastructure-and-analytics",
      title: "Infrastructure & Analytics",
      body: [
        "Owned infrastructure and analytics end to end with AWS, Terraform, MongoDB, Docker and PostHog.",
      ],
    },
    {
      id: "engineering-process",
      title: "Engineering Process",
      body: ["Established engineering processes:"],
      bullets: [
        "Automated AI code-quality reviews",
        "Architecture decision records (ADRs)",
        "Multi-agent workflows",
      ],
    },
  ],
  impactSummary: [
    "Led the platform from build to production launch, landing 85+ PRs in 6 weeks",
    "Built Skye, an AI agent that guides students from discovery to essays and application",
    "Led the redesign that grew the user base 156% in 12 days",
    "Shipped SAT test prep over a 1,000+ question bank",
  ],
  homeSummary: {
    before: "I led engineering at",
    after:
      ", taking an AI platform for college applications from build to launch with 85+ PRs in 6 weeks. I built Skye, the AI agent that guides students from discovery to application. Post launch, I led the platform’s redesign.",
  },
});

const PEPPERMINT = defineStory({
  id: "product-feedback",
  company: "Peppermint",
  companyUrl: PEPPERMINT_URL,
  title: "Product Feedback & Scaling Operations",
  roles: [
    { title: "Lead Software Engineer", start: "2024-04", end: "2026-01" },
    { title: "Fractional Head of Engineering", start: "2026-01", end: null },
  ],
  stack: ["Next.js", "NestJS", "TypeScript", "Vercel AI SDK", "MongoDB", "AWS"],
  overview: [
    "Peppermint develops digital tools to help companies collect and analyze product feedback. Starting as Lead Software Engineer, I led engineering on its product feedback application and on Stream, an AI social listening product. In January 2026, I transitioned to Fractional Head of Engineering — leading technical direction and cross-functional alignment.",
  ],
  contributions: [
    {
      id: "product-feedback-application",
      title: "Product Feedback Application",
      body: [
        "Launched a product feedback application built with TypeScript, Next.js and NestJS, enabling data-driven product development for companies (e.g Kuda) and individuals. This tool is the core part of Peppermint's offerings, enabling more informed product development decisions.",
        "Enabled the company to organically generate $1,000+ in revenue within 3 months by architecting in-app usability tests and surveys, validating early product-market fit.",
      ],
      links: [{ label: "Visit Peppermint", href: PEPPERMINT_URL }],
    },
    {
      id: "testers-application-development",
      title: "Testers' Application Development",
      body: [
        "I led the development of a testers' application that helped onboard 10,000+ testers within the first month. The platform was designed for ease of use, and its intuitive interface helped drive high adoption rates among new testers.",
      ],
      links: [{ label: "Visit the testers' application", href: PEPPERMINT_TESTER_URL }],
    },
    {
      id: "stream-social-listening",
      title: "Stream, AI Social Listening",
      body: [
        "Led the design and build of Stream, an AI social listening product that turns a research question into evidence-backed findings from X and YouTube.",
      ],
    },
    {
      id: "performance-optimization-and-scaling",
      title: "Performance Optimization & Scaling",
      body: [
        "I drove the efforts that made data intensive operations 50x faster through query optimizations and caching.",
      ],
    },
    {
      id: "wallet-system-implementation",
      title: "Credit Wallet & Stripe Billing",
      body: [
        "Designed and shipped the in-app credit wallet (mints) and Stripe billing, covering tiered pricing, checkout and one-click repeat purchases.",
      ],
    },
    {
      id: "fractional-head-of-engineering",
      title: "Fractional Head of Engineering",
      body: [
        "Transitioned to Fractional Head of Engineering in January 2026, leading technical direction and cross-functional alignment.",
      ],
    },
  ],
  impactSummary: [
    "Launched a product feedback application used by companies like Kuda",
    "Led the design and build of Stream, an AI social listening product for X and YouTube",
    "Built the testers' application that onboarded 10,000+ testers in a month",
    "Architected in-app usability tests and surveys which generated over $1,000 within 3 months",
    "Shipped the in-app credit wallet and Stripe billing, with tiered pricing and one-click repeat purchases",
    "Made data-intensive operations 50x faster through query optimizations and caching",
    "Transitioned to Fractional Head of Engineering in January 2026",
  ],
  homeSummary: {
    before: "At",
    after:
      " I went from Lead Software Engineer to Fractional Head of Engineering. I launched a product feedback app used by companies like Kuda, and led the design and build of Stream, an AI social listening product.",
  },
});

const LABORHACK = defineStory({
  id: "blue-collar-empowerment",
  company: "LaborHack",
  companyUrl: LABORHACK_URL,
  title: "Blue-Collar Empowerment Infrastructure",
  roles: [{ title: "Software Engineer", start: "2024-01", end: "2026-05" }],
  stack: [
    "TypeScript",
    "React",
    "Node.js",
    "GraphQL",
    "MongoDB",
    "AWS",
    "Docker",
  ],
  overview: [
    "LaborHack is a platform that connects skilled blue-collar artisans to jobs, training, and income opportunities. As part of a distributed engineering team, I contributed to the architecture and implementation of several core systems that powered growth, retention, and automation across the platform.",
  ],
  contributions: [
    {
      id: "artisan-recruitment-and-home-maintenance-tools",
      title: "Artisan Recruitment & Home Maintenance Tools",
      body: [
        "Collaborated cross-functionally to build and launch three product lines that generated over ₦45m in revenue:",
      ],
      bullets: [
        "Artisan recruitment products, as well as a community management tool for businesses, accelerating onboarding and increasing partner satisfaction.",
        "A home maintenance product that connects 1,000+ homeowners with skilled labor, increasing company revenue.",
      ],
      links: [
        { label: "Businesses", href: LABORHACK_BUSINESSES_URL },
        { label: "Homeowners", href: LABORHACK_HOMEOWNERS_URL },
      ],
    },
    {
      id: "ai-driven-artisan-portfolio-system",
      title: "AI-Driven Artisan Portfolio System",
      body: [
        "Contributed to the design and engineering of a portfolio builder that leverages AI to help 5,000+ artisans present their experience, skills, and past work.",
        "This tool exposes artisans to higher-value jobs.",
      ],
      links: [{ label: "View Portfolio", href: LABORHACK_PORTFOLIO_URL }],
    },
    {
      id: "facility-maintenance-rest-api",
      title: "Facility Maintenance REST API",
      body: [
        "Built a REST API that allows external third-party companies to outsource facility maintenance to LaborHack's network of vetted artisans, opening up a new B2B integration channel.",
      ],
      links: [{ label: "API Documentation", href: LABORHACK_API_DOCS_URL }],
    },
    {
      id: "deployment-and-release-engineering",
      title: "Deployment & Release Engineering",
      body: [
        "Improved the reliability of software deployments by 60% using feature toggles, journey tests and unit tests.",
      ],
    },
  ],
  impactSummary: [
    "Built systems for artisan recruitment, home maintenance, and AI-driven portfolios, generating over ₦45m in revenue",
    "Built an external-facing REST API that lets third-party companies outsource facility maintenance",
    "Improved the reliability of software deployments by 60%",
  ],
  homeSummary: {
    before: "At",
    after:
      " I was a Software Engineer, helping launch three product lines. One connects 1,000+ homeowners with skilled labor, and an AI portfolio builder helps 5,000+ artisans present their work.",
  },
});

const WYNK = defineStory({
  id: "wynk-limited",
  company: "Wynk",
  companyUrl: WYNK_URL,
  title: "Building a Lifestyle Super App and Web Platform",
  roles: [{ title: "Full Stack Developer", start: "2023-09", end: "2024-04" }],
  stack: ["JavaScript", "Node.js", "Express", "React"],
  overview: [
    "At Wynk, I worked within a cross-functional team on the Wynk Super App, focusing on financial services modules. I rebuilt the company's web application with React, which increased retention by 55%. I also contributed to team growth by evaluating candidates and documenting systems comprehensively.",
  ],
  contributions: [
    {
      id: "wynk-super-app-financial-services",
      title: "Wynk Super App – Financial Services",
      body: [
        "Collaborated with product, design, and QA to build a lifestyle super app and my main focus was to implement the server side for the application's financial services using Node.js and Express.",
      ],
      links: [{ label: "Wynk on Google Play", href: WYNK_PLAY_STORE_URL }],
    },
    {
      id: "web-application-rebuild",
      title: "Web Application Rebuild",
      body: [
        "I rebuilt the company's web application with React, improving visual appeal, user experience and making actionable items clearer. This resulted in a 55% increase in retention.",
      ],
      links: [{ label: "Visit Wynk", href: WYNK_URL }],
    },
    {
      id: "hiring-and-team-scaling",
      title: "Hiring & Team Scaling",
      body: [
        "Assessed technical and cultural fit of candidates, leading to the hiring of 3 software developers and 1 product designer who accelerated delivery.",
      ],
    },
    {
      id: "documentation",
      title: "Documentation",
      body: [
        "Authored thorough documentation across Wynk-related software to improve onboarding and maintenance.",
      ],
    },
  ],
  impactSummary: [
    "Contributed to a lifestyle super app, focusing on financial services",
    "Rebuilt the company web application in React, increasing retention by 55%",
    "Led technical and culture-fit assessment of new hires",
  ],
  homeSummary: {
    before: "I started as a Full Stack Developer at",
    after:
      ", working on the financial services in its super app. I also rebuilt the web app in React and helped hire 4 people.",
  },
});

/** Display order. Adding a story here extends `ImpactStoryId`, so every experience must frame it. */
const STORY_DEFINITIONS = [SCOOLER_AI, PEPPERMINT, LABORHACK, WYNK] as const;

type StoryDefinition = (typeof STORY_DEFINITIONS)[number];

export type ImpactStoryId = StoryDefinition["id"];

export type ImpactStory = ImpactStoryDefinition<ImpactStoryId>;

export const IMPACT_STORIES: ImpactStory[] = [...STORY_DEFINITIONS];
