export type FeaturedProject = {
  id: string;
  title: string;
  summary: string;
};

export type SideProject = {
  id: string;
  title: string;
  shortSummary: string;
  summary: string;
  technologies: string[];
  visualNote?: string;
  links: { label: string; href: string }[];
  placeholderLink?: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "dost11",
    title: "DOST11 · Interactive Onboarding & Design System",
    summary:
      "Replaced a search-first onboarding with a hands-on editor demo and guided tour, and built the product's light/dark design system.",
  },
  {
    id: "scanscam",
    title: "ScanScam · Real-Time Scam Detection Architecture",
    summary:
      "Led the design of a 3-tier, on-device-first scam detection flow for live phone calls, with defined behaviour when the server is slow or unsure.",
  },
];

export const sideProjects: SideProject[] = [
  {
    id: "uhak-gps",
    title: "Uhak GPS · Multilingual Website",
    shortSummary: "Multilingual study-abroad site built end-to-end with i18n, SEO, and CMS.",
    summary:
      "Designed and built a study-abroad information site in [__ languages]. Connected [CMS] so operators can manage content themselves, and set up SEO for each language version of the pages.",
    technologies: ["Design", "i18n", "SEO", "CMS", "[Stack]"],
    visualNote: "One screenshot: same page in two languages, or the CMS editing view.",
    links: [],
    placeholderLink: "[Live site]",
  },
  {
    id: "opensource-tts",
    title: "Open-Source TTS · Contribution",
    shortSummary: "Bug fix pull request in an open-source TTS repository.",
    summary: "In [project], fixed [problem] by [how].",
    technologies: ["Open Source", "Python", "TTS"],
    links: [],
    placeholderLink: "[PR #___ (merged)]",
  },
];
