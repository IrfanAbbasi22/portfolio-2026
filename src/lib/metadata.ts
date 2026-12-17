import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Full metadata for one page: title, description, canonical URL and the Open Graph /
 * Twitter card fields. A page's `openGraph` and `twitter` objects *replace* the root
 * layout's rather than merging with them, so every page builds all of them here. The
 * share image itself comes from app/opengraph-image.tsx and app/twitter-image.tsx.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  /** Page title without the name; omit for the home page. */
  title?: string;
  description: string;
  /** Path of the page, e.g. "/about". Used for the canonical URL and og:url. */
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — ${site.title}`;
  // Named explicitly: a page that sets its own openGraph no longer inherits the image
  // that app/opengraph-image.tsx gives the root segment.
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.title}` };
  return {
    title: title ?? { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ ...image, url: "/twitter-image" }],
    },
  };
}
