import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/** The share card (1200×630) used by app/opengraph-image.tsx and app/twitter-image.tsx.
 *  Uses next/og's bundled font (Geist), so the build never has to fetch one. */
export const shareImageSize = { width: 1200, height: 630 };

const CREAM = "#efefe8";
const NAVY = "#354555";
const CORAL = "#ff595a";

export function renderShareImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: CREAM,
          backgroundImage: `linear-gradient(to right, rgba(53,69,85,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(53,69,85,0.08) 1px, transparent 1px)`,
          backgroundSize: "70px 70px",
          color: NAVY,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px 0" }}>
          <div style={{ display: "flex", fontSize: 52, letterSpacing: -1 }}>
            IA<span style={{ color: CORAL }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: 56, fontSize: 28, letterSpacing: 8 }}>
            {site.name.toUpperCase()}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 14, fontSize: 82, lineHeight: 1.04, letterSpacing: -2 }}>
            <span>Senior Frontend /</span>
            <span>Full Stack Developer</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 30, fontSize: 30 }}>
            <div style={{ width: 48, height: 4, background: CORAL, marginRight: 20 }} />
            React · Next.js · TypeScript · Node.js · AI integrations
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: NAVY,
            color: CREAM,
            padding: "26px 72px",
            fontSize: 26,
          }}
        >
          <span>{site.location}</span>
          <span>{new URL(site.url).host}</span>
        </div>
      </div>
    ),
    shareImageSize,
  );
}
