export type Project = {
  slug: string;
  title: string;
  summary: string;
  technologies: string[];
  overview: string;
  contribution: string;
  decisions: string[];
  results: string;
  links: { label: string; href: string }[];
};

// Starter copy: review contribution, results and links before publishing.
export const projects: Project[] = [
  {
    slug: "scanscam",
    title: "ScanScam",
    summary: "A real-time scam call detection prototype with a tiered ML pipeline.",
    technologies: ["Python", "Kotlin", "Machine Learning"],
    overview: "A team project exploring how to detect scam signals during phone conversations under mobile platform, latency and privacy constraints.",
    contribution: "Led the ML pipeline design and detection policy, coordinating the on-device and server-side analysis stages with teammates.",
    decisions: [
      "Use lightweight on-device screening before requesting deeper server-side analysis.",
      "Define escalation intervals, timeouts and warning behaviour for different verdicts.",
      "Avoid storing raw transcripts on the server.",
    ],
    results: "The prototype connected multiple analysis stages. Evaluation on more varied, labelled real calls is needed to understand end-to-end detection reliability and the impact of speech recognition errors.",
    links: [],
  },
  {
    slug: "uhak-gps",
    title: "UHAK GPS",
    summary: "Project case study — details coming soon.",
    technologies: [],
    overview: "To be added: the product, intended users and the problem it solves.",
    contribution: "To be added: my role, team context and implementation scope.",
    decisions: ["To be added: one technical challenge, the options considered and the reason for the chosen approach."],
    results: "To be added: verified outcomes, screenshots and remaining limitations.",
    links: [],
  },
  {
    slug: "trackpay",
    title: "TrackPay",
    summary: "Receipt extraction and item-level expense splitting.",
    technologies: ["FastAPI", "Remix", "JWT"],
    overview: "A team project built for the University of Sydney Coding Fest, combining receipt extraction, expense splitting and a dashboard.",
    contribution: "Worked on backend development. A detailed contribution breakdown will be added here.",
    decisions: ["Evaluated receipt extraction options before selecting an extraction approach."],
    results: "Selected for the Coding Fest showcase. Detailed evaluation and implementation notes will be added here.",
    links: [],
  },
];
