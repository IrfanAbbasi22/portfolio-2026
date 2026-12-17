/**
 * Switches for content and effects that are built but not live. Each reads an optional
 * NEXT_PUBLIC_ env var, so you can preview one locally or on a Vercel preview deployment
 * without changing code, e.g.
 *
 *   NEXT_PUBLIC_SHOW_LEADFLOW=true npm run dev
 *
 * The default (no env var) is what production gets.
 */
export const flags = {
  /** LeadFlow CRM case study. Off until its live demo and repo links are filled in
   *  (src/data/projects.tsx, look for TODO(Irfan)). */
  showLeadFlow: process.env.NEXT_PUBLIC_SHOW_LEADFLOW === "true",
  /** The "Hello / Bonjour / …" curtain on a visitor's first page view. Off: it covered
   *  the first paint until its animation finished, which put mobile LCP at ~9.7s and
   *  Lighthouse Performance at 36. Turning it back on costs most of that again. */
  showPreloader: process.env.NEXT_PUBLIC_SHOW_PRELOADER === "true",
} as const;
