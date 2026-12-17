import type { ReactNode } from "react";
import { flags } from "@/lib/flags";

/* Everything here must match the CV (public/Mohd_Irfan_CV.pdf). No figure, client,
   date or technology that isn't on it — when something is missing, leave a
   TODO(Irfan) instead of a guess. */

export type Metric = { value: string; label: string };

export type CaseStudy = {
  /** Anchor on the home page: /#case-<id>. */
  id: string;
  title: string;
  category: string;
  /** Omitted when the date isn't on the CV. */
  period?: string;
  problem: string;
  built: string[];
  stack: string[];
  results: Metric[];
  liveUrl?: string;
  repoUrl?: string;
  images: { src: string; alt: string }[];
  /** Built and reviewable, but only rendered when this is true. */
  isVisible: boolean;
};

const allCaseStudies: CaseStudy[] = [
  {
    id: "delhi-ivf",
    title: "delhi-ivf.com",
    category: "Fertility clinic · Lead generation",
    period: "Oct – Nov 2026",
    // TODO(Irfan): confirm this wording of the problem.
    problem:
      "The clinic's React site was holding back SEO and page speed, and its enquiry form was letting spam through.",
    built: [
      "Rebuilt the site from React to Next.js, restructuring components and data flow for SEO and page speed.",
      "Built the enquiry flow with WhatsApp OTP verification before the form can submit.",
      "Integrated the enquiry flow with the LeadSquared CRM API.",
    ],
    stack: ["Next.js", "React", "WhatsApp OTP", "LeadSquared CRM API"],
    results: [
      { value: "~80%", label: "fewer spam enquiries" },
      { value: "100+", label: "genuine leads a week" },
    ],
    liveUrl: "https://delhi-ivf.com/",
    images: [
      { src: "/images/work/delhi-ivf-home.webp", alt: "delhi-ivf.com home page" },
      { src: "/images/work/delhi-ivf-treatments.webp", alt: "delhi-ivf.com treatments page" },
    ],
    isVisible: true,
  },
  {
    id: "fundassist",
    title: "fundassist.ai",
    category: "AI lead capture & automation",
    // TODO(Irfan): confirm this wording of the problem.
    problem:
      "fundassist.ai needed to capture and qualify leads automatically and get them onto a call with an expert.",
    built: [
      "Built the AI lead-capture flow on WordPress, using PHP and webhooks.",
      "Connected a WhatsApp chatbot, n8n workflows and an ElevenLabs voice agent to the site.",
      "Wired in expert-call booking.",
    ],
    stack: ["WordPress", "PHP", "Webhooks", "WhatsApp chatbot", "n8n", "ElevenLabs voice agent"],
    results: [
      { value: "300+", label: "leads" },
      { value: "~70%", label: "converting to a callback" },
    ],
    liveUrl: "https://fundassist.ai/",
    images: [
      { src: "/images/work/fundassist-home.webp", alt: "fundassist.ai home page" },
      { src: "/images/work/fundassist-case-studies.webp", alt: "fundassist.ai case studies page" },
    ],
    isVisible: true,
  },
  {
    id: "leadflow",
    title: "LeadFlow CRM",
    category: "Lead CRM · AI follow-ups",
    // TODO(Irfan): problem, what you built, results and a screenshot.
    problem: "TODO(Irfan): the problem LeadFlow CRM solves.",
    built: ["Next.js + Node.js lead CRM with an AI follow-up feature."],
    stack: ["Next.js", "Node.js"],
    results: [],
    // TODO(Irfan): live demo and repo links. Then switch the flag on (src/lib/flags.ts).
    liveUrl: undefined,
    repoUrl: undefined,
    images: [],
    isVisible: flags.showLeadFlow,
  },
];

export const caseStudies = allCaseStudies.filter((study) => study.isVisible);

export type MoreWorkItem = {
  title: string;
  summary: string;
  stack?: string;
  liveUrl?: string;
  /** Screenshot for the hover preview. Without one the preview shows the project's drawn
   *  mockup (showcaseProjects below) or a typographic tile — never a made-up image. */
  image?: { src: string; alt: string };
};

export const moreWork: MoreWorkItem[] = [
  {
    title: "HL Giggs",
    summary: "Headless WooCommerce store on Next.js with custom product pages and mobile-friendly dashboards.",
    stack: "Next.js · Headless WooCommerce",
  },
  {
    title: "kcsshop.in",
    summary: "Custom WordPress theme with social login.",
    stack: "WordPress",
    liveUrl: "https://kcsshop.in/",
  },
  {
    title: "sproutai.tech",
    summary: "Marketing site with GSAP scroll animations.",
    stack: "Webflow · GSAP",
    liveUrl: "https://sproutai.tech/",
    image: { src: "/images/work/sproutai-home.webp", alt: "sproutai.tech home page" },
  },
  {
    title: "Vision Media",
    summary: "Client site delivered at NexGen Innovators.",
    stack: "Laravel",
  },
  {
    title: "Mink Lifestyle Retail",
    summary: "Client site delivered at NexGen Innovators.",
    stack: "WordPress · GSAP",
  },
  {
    title: "Guide2Go",
    // TODO(Irfan): a one-line description and the stack, if you want them shown.
    summary: "Client project.",
  },
];

/** A project as the hero's marquee strip shows it. */
export type ShowcaseProject = {
  title: string;
  /** On-page case study to open, when there is one; otherwise the live site. */
  caseStudyId?: string;
  liveUrl?: string;
  /** Drawn stand-in for projects without a screenshot. */
  mockup?: ReactNode;
};

export const showcaseProjects: ShowcaseProject[] = [
  { title: "DELHI-IVF.COM", caseStudyId: "delhi-ivf", liveUrl: "https://delhi-ivf.com/" },
  { title: "FUNDASSIST.AI", caseStudyId: "fundassist", liveUrl: "https://fundassist.ai/" },
  { title: "SPROUTAI.TECH", liveUrl: "https://sproutai.tech/" },
  {
    title: "HL GIGGS",
    mockup: (
      <div className="w-full h-56 bg-white rounded-xl flex flex-col justify-between overflow-hidden relative border border-navy/10">
        <div className="w-full h-16 bg-navy p-3 flex justify-between items-center text-white">
          <span className="font-mono text-xs tracking-widest uppercase">HEADLESS STOREFRONT</span>
        </div>
        <div className="p-4 flex items-center justify-center">
          <span className="font-syne font-bold text-lg text-navy">HL Giggs</span>
        </div>
        <div className="p-3 flex justify-end gap-1.5 border-t border-navy/10">
          <span className="text-[9px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-navy text-white font-bold">
            NEXT.JS
          </span>
          <span className="text-[9px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-navy text-white font-bold">
            WOOCOMMERCE
          </span>
        </div>
      </div>
    ),
  },
  {
    title: "KCSSHOP.IN",
    liveUrl: "https://kcsshop.in/",
    mockup: (
      <div className="w-full h-56 bg-teal rounded-xl flex flex-col justify-between p-5 relative overflow-hidden">
        <div className="flex items-center justify-between text-ink text-xs font-mono">
          <span>CUSTOM WORDPRESS THEME</span>
        </div>
        <div className="flex items-center justify-center">
          <span className="font-syne font-extrabold text-2xl tracking-tighter text-ink">kcsshop.in</span>
        </div>
        <div className="flex justify-end gap-1.5">
          <span className="text-[9px] font-mono uppercase px-2.5 py-1 rounded-full bg-navy text-white font-bold">
            WORDPRESS
          </span>
          <span className="text-[9px] font-mono uppercase px-2.5 py-1 rounded-full bg-white text-navy font-bold">
            SOCIAL LOGIN
          </span>
        </div>
      </div>
    ),
  },
];
