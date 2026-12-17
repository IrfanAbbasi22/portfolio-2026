import { showcaseProjects, type ShowcaseProject } from "@/data/projects";

export type HeadlineLine = {
  text: string;
  /** Size relative to the base headline size. The two scales of a phrase always add up
   *  to 2, so every phrase fills exactly the same block and nothing around it moves. */
  scale: number;
  /** Which edge of the headline block the line sits on. Centred by default. */
  align: "center" | "start" | "end";
};

export type HeadlinePhrase = readonly [HeadlineLine, HeadlineLine];

const phrase = (
  first: string,
  second: string,
  { scale = 1, isStaggered = false } = {},
): HeadlinePhrase => [
  { text: first, scale, align: isStaggered ? "start" : "center" },
  { text: second, scale: 2 - scale, align: isStaggered ? "end" : "center" },
];

/** Together the two read as the title on the CV: "Senior Frontend / Full Stack Developer".
 *  ("Senior Frontend" over "Developer" can't share one block: at any scales that add up to
 *  2, one of the lines is wider than a phone screen.) The exact title is the page's <h1>,
 *  in HeroIntroduction; this rotating version is decoration and hidden from screen readers. */
export const headlinePhrases: readonly HeadlinePhrase[] = [
  phrase("Senior", "Frontend"),
  phrase("Full Stack", "Developer"),
];

export type Identity = {
  name: string;
  role: string;
  experience: string;
  technologies: string;
  serial: string;
  /** Machine-readable strip along the bottom edge. Decorative. */
  machineReadable: readonly [string, string];
  /** Portrait for the card's photo window. Left out, the window shows the IA monogram
   *  from the site icon. */
  photo?: { src: string; alt: string };
};

export const identity: Identity = {
  name: "Mohd Irfan",
  role: "Full Stack Developer",
  experience: "5+ Years",
  technologies: "React, Next.js, TypeScript, Node.js, AI",
  serial: "IA-2020-05",
  photo: { src: "/images/hero/portrait.jpg", alt: "Mohd Irfan at his laptop" },
  machineReadable: [
    "IDDEV<<IRFAN<<MOHD<<<<<<<<<<<<",
    "IA202005<<FULLSTACK<<AI<<<<<<4",
  ],
};

export type ShowcaseTile = {
  id: string;
  project: ShowcaseProject;
  /** Screenshot of the live site. Without one the tile shows the project's own mockup. */
  image?: { src: string; alt: string };
  /** Vertical offset in rem, for the uneven editorial baseline. */
  offset: number;
};

function tile(
  id: string,
  title: ShowcaseProject["title"],
  offset: number,
  image?: ShowcaseTile["image"],
): ShowcaseTile {
  const project = showcaseProjects.find((candidate) => candidate.title === title);
  if (!project) throw new Error(`Hero showcase: no project titled "${title}"`);
  return { id, project, offset, image };
}

export const showcase: readonly ShowcaseTile[] = [
  tile("sproutai-home", "SPROUTAI.TECH", 0, {
    src: "/images/work/sproutai-home.webp",
    alt: "sproutai.tech home page",
  }),
  tile("fundassist-home", "FUNDASSIST.AI", 2.25, {
    src: "/images/work/fundassist-home.webp",
    alt: "fundassist.ai home page",
  }),
  tile("delhi-ivf-home", "DELHI-IVF.COM", 0.5, {
    src: "/images/work/delhi-ivf-home.webp",
    alt: "delhi-ivf.com home page",
  }),
  tile("hl-giggs", "HL GIGGS", 3.25),
  tile("sproutai-services", "SPROUTAI.TECH", 0.25, {
    src: "/images/work/sproutai-services.webp",
    alt: "sproutai.tech services page",
  }),
  tile("fundassist-case-studies", "FUNDASSIST.AI", 1.75, {
    src: "/images/work/fundassist-case-studies.webp",
    alt: "fundassist.ai case studies page",
  }),
  tile("kcsshop", "KCSSHOP.IN", 0.75),
  tile("delhi-ivf-treatments", "DELHI-IVF.COM", 2.75, {
    src: "/images/work/delhi-ivf-treatments.webp",
    alt: "delhi-ivf.com treatments page",
  }),
];
