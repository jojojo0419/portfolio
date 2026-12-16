export type FeaturedProject = {
  id: string;
  label: string;
  title: string;
  summary: string;
};

export type SideProject = {
  id: string;
  kind: string;
  title: string;
  shortSummary: string;
  links: { label: string; href: string }[];
  placeholderLink: string;
  hidden?: boolean;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "dost11",
    label: "Project 01",
    title: "DOST11 · Design System & Dark Mode",
    summary:
      "No designer, no style guide, 666 hardcoded grays. I rebuilt the UI foundation in code, gave the product a dark mode, and got 89 files to agree on what a button looks like.",
  },
  {
    id: "scanscam",
    label: "Project 02",
    title: "ScanScam · Real-Time Scam Detection Architecture",
    summary:
      "As ML team lead, I designed the 3-tier on-device → server pipeline, built the shared evaluator, and defined the escalation and backend sync flow — cutting false alerts on tricky legitimate calls from 27.5% to 0% on validation.",
  },
];

export const sideProjects: SideProject[] = [
  {
    id: "uhak-gps",
    kind: "Website",
    title: "Uhak GPS · Multilingual Website",
    shortSummary: "English and Japanese study-abroad site, built end to end with Astro, React and Netlify.",
    links: [
      { label: "Live site ↗", href: "https://uhak-gps.netlify.app/zine" },
      { label: "GitHub ↗", href: "https://github.com/jojojo0419/UHAK-GPS" },
    ],
    placeholderLink: "Live site ↗",
  },
  {
    id: "trackpay",
    kind: "Full-stack · ML",
    title: "TrackPay · Receipt OCR & Bill-Splitting",
    shortSummary:
      "Receipt OCR migration (PP-OCRv6), multimodal LLM extraction spike, prompt edge-case fixes, and Google OAuth.",
    links: [{ label: "GitHub ↗", href: "https://github.com/BB-CodingFest/TrackPay-Web" }],
    placeholderLink: "GitHub ↗",
  },
  {
    id: "tts-contribution",
    kind: "Open source",
    title: "Open-Source TTS · Contribution",
    shortSummary: "Fix for the TTS in an open-source Chinese–Korean–English language-learning app.",
    links: [],
    placeholderLink: "View PR #___ ↗",
    hidden: true,
  },
];

export const isSideProjectVisible = (id: string) => !sideProjects.find(p => p.id === id)?.hidden;
