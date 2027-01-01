const TECH_ICONS = {
  typescript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  react:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  nextjs:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  tailwind:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  nodejs:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
};

const techIcons = (...keys) => keys.map((key) => TECH_ICONS[key]);

export const webProjects = [
  {
    id: "avishkar",
    title: "Avishkar",
    category: "Website",
    language: "TypeScript",
    motif: "web",
    description:
      "Responsive TypeScript web platform built and deployed live on Vercel.",
    body: [
      "Avishkar is a modern TypeScript web application engineered for fast navigation and responsive presentation.",
      "Deployed live on Vercel with clean modular frontend architecture.",
    ],
    technologies: ["TypeScript", "React", "Next.js"],
    demoUrl: "https://avishkar-two.vercel.app",
    repoUrl: "https://github.com/ydv129/Avishkar",
    linkUrl: "https://github.com/ydv129/Avishkar",
    techIconUrls: techIcons("typescript", "react", "nextjs"),
  },
  {
    id: "mobicure-hactober",
    title: "MobicureHactober",
    category: "Website",
    language: "TypeScript",
    motif: "web",
    description:
      "Open-source Hacktoberfest Hack Day Mumbai 2026 web hub for AI challenge tracks and collaboration.",
    body: [
      "Built for Hacktoberfest Hack Day Mumbai 2026 to coordinate open-source AI projects and challenge tracks.",
      "Features TypeScript components for exploring challenge tracks, community collaboration, and event details.",
    ],
    technologies: ["TypeScript", "React", "Tailwind"],
    demoUrl: "",
    repoUrl: "https://github.com/ydv129/MobicureHactober",
    linkUrl: "https://github.com/ydv129/MobicureHactober",
    techIconUrls: techIcons("typescript", "react", "tailwind"),
  },
];

export const appProjects = [
  {
    id: "chronograph",
    title: "ChronoGraph",
    category: "App",
    language: "Python",
    motif: "graph",
    description:
      "Codebase intelligence and impact-simulation platform engineered with Python.",
    body: [
      "ChronoGraph is a codebase intelligence and impact-simulation platform.",
      "Analyzes dependency graphs and simulates change impact across software modules.",
    ],
    technologies: ["Python", "Graph Analysis", "CLI"],
    demoUrl: "",
    repoUrl: "https://github.com/ydv129/ChronoGraph",
    linkUrl: "https://github.com/ydv129/ChronoGraph",
    techIconUrls: techIcons("python"),
  },
  {
    id: "sms-spam-detection",
    title: "SMS-Spam-Detection-System",
    category: "App",
    language: "Python · NLP",
    motif: "nlp",
    description:
      "SMS Spam Detection System built using Natural Language Processing and Python.",
    body: [
      "SMS Spam Detection System Using NLP classifies incoming messages using text preprocessing and machine learning.",
      "Built in Python with Jupyter Notebook for reproducible feature extraction and classification.",
    ],
    technologies: ["Python", "NLP", "Machine Learning"],
    demoUrl: "",
    repoUrl: "https://github.com/ydv129/SMS-Spam-Detection-System",
    linkUrl: "https://github.com/ydv129/SMS-Spam-Detection-System",
    techIconUrls: techIcons("python"),
  },
];

export const gameProjects = [];

export const homeFeaturedProjects = [
  appProjects[0],
  webProjects[0],
  appProjects[1],
];
