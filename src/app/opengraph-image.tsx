import { renderShareImage } from "@/lib/share-image";
import { site } from "@/lib/site";

// The card shown when the site is shared on LinkedIn, WhatsApp, Slack, X… Generated at
// build time from the same facts as the page (src/lib/share-image.tsx).
export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderShareImage();
}
