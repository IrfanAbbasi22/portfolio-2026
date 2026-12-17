import { site } from "@/lib/site";
import { renderShareImage } from "@/lib/share-image";

// Same card as Open Graph, for X/Twitter's summary_large_image.
export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderShareImage();
}
