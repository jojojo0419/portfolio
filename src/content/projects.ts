export type FeaturedProject = {
  id: string;
  label: string;
  title: string;
  summary: string;
};

export type SideProject = {
  id: string;
  title: string;
  shortSummary: string;
  links: { label: string; href: string }[];
  placeholderLink: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "dost11",
    label: "Project 01",
    title: "DOST11 · Interactive Onboarding & Design System",
    summary:
      "Replaced a search-first onboarding with a hands-on editor demo and guided tour, and built the product's light/dark design system.",
  },
  {
    id: "scanscam",
    label: "Project 02",
    title: "ScanScam · Real-Time Scam Detection Architecture",
    summary:
      "Led the design of an on-device-first, 3-tier scam detection flow for live calls, with defined behaviour when the server is slow or unsure.",
  },
];

export const sideProjects: SideProject[] = [
  {
    id: "side",
    title: "Uhak GPS · Multilingual Website",
    shortSummary: "Multilingual study-abroad site built end to end with i18n, SEO and a CMS.",
    links: [],
    placeholderLink: "Live site ↗",
  },
  {
    id: "side",
    title: "Open-Source TTS · Contribution",
    shortSummary: "Fix for the TTS in an open-source Chinese–Korean–English language-learning app.",
    links: [],
    placeholderLink: "View PR #___ ↗",
  },
];
