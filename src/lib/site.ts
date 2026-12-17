/**
 * Facts about the person and the site that more than one page needs — metadata, JSON-LD,
 * the header, the footer, the hero. Change them here, not where they're used.
 */
export const site = {
  /** Production origin. TODO(Irfan): update if you move to a custom domain. */
  url: "https://irfan-abbasi.vercel.app",
  name: "Mohd Irfan",
  /** Headline title, as on the CV and LinkedIn. */
  title: "Senior Frontend / Full Stack Developer",
  /** One-line value statement used in the hero and as the default meta description. */
  summary:
    "5+ years building production web apps with React, Next.js, TypeScript and Node.js, including AI-integrated lead-capture and voice-agent flows.",
  location: "New Delhi, India",
  email: "irfanabbasiccx@gmail.com",
  phone: "+91 98215 58370",
  phoneHref: "tel:+919821558370",
  linkedin: "https://www.linkedin.com/in/irfan-abbasii/",
  github: "https://github.com/IrfanAbbasi22",
  /** Stable public path of the CV — replace the file in /public, keep the name. */
  cvPath: "/Mohd_Irfan_CV.pdf",
} as const;

/**
 * True for an internal page route that next/link should handle (and prefetch). Files in
 * /public — the CV PDF above all — and downloads must be plain anchors: next/link would
 * prefetch them on every page view.
 */
export function isPageRoute(href: string, download?: unknown) {
  if (!href.startsWith("/") || href.startsWith("//") || download) return false;
  const path = href.split(/[?#]/)[0];
  return !/\.[a-z0-9]+$/i.test(path);
}
