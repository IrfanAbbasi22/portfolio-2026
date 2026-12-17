import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// The pages there are to index. /blog is switched off (it returns 404), so it's left out;
// add it back here when it returns.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.5 },
  ];
}
