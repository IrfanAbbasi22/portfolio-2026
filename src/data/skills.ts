/**
 * Skills, grouped and worded as on the CV (public/Mohd_Irfan_CV.pdf). The one source for
 * both the home page (SkillsExperience) and About (SkillsMatrix); each of those keeps its
 * own look in its component. Add a skill here only once it is on the CV.
 */
export type SkillGroupId = "frontend" | "architecture" | "backend" | "ai" | "platforms" | "tools";

export type SkillGroup = {
  id: SkillGroupId;
  title: string;
  summary: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    summary: "Production React and TypeScript, with Next.js for SEO and page speed.",
    skills: [
      "React",
      "TypeScript",
      "JavaScript (ES6+)",
      "Next.js",
      "Redux",
      "HTML5",
      "CSS3",
      "Sass",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Quality",
    summary: "Component libraries, state and async data, and the performance work around them.",
    skills: [
      "Reusable component libraries",
      "Design systems",
      "State management",
      "Async data handling",
      "Code splitting",
      "Lazy loading",
      "Dynamic imports",
      "Error handling",
      "Code reviews",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    summary: "REST and GraphQL APIs, server-side logic and the databases behind them.",
    skills: ["REST APIs", "GraphQL", "Node.js", "Express", "PHP", "Laravel", "MongoDB"],
  },
  {
    id: "ai",
    title: "AI",
    summary: "AI features integrated through webhooks, and AI-assisted coding in daily development.",
    skills: [
      "WhatsApp chatbots",
      "ElevenLabs voice agents",
      "n8n workflows",
      "Webhooks",
      "AI-assisted coding",
    ],
  },
  {
    id: "platforms",
    title: "Platforms",
    summary: "The commerce, CMS and CRM platforms client projects run on.",
    skills: ["Shopify", "WordPress (headless, WooCommerce)", "Webflow", "LeadSquared CRM"],
  },
  {
    id: "tools",
    title: "Tools",
    summary: "The everyday toolchain for shipping through pull requests.",
    skills: ["Git and GitHub", "VS Code", "Postman", "npm", "AWS (basic)"],
  },
];
