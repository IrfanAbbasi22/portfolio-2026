import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import AboutHero from "@/components/about/AboutHero";
import VisualAnchor from "@/components/about/VisualAnchor";
import SkillsMatrix from "@/components/about/SkillsMatrix";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import Academics from "@/components/about/Academics";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Mohd Irfan, Senior Frontend / Full Stack Developer in New Delhi: experience at NexGen Innovators, skills across React, Next.js, TypeScript, Node.js and AI integrations, and education.",
  path: "/about",
});

export default function AboutPage() {
  // overflow-x-clip (not hidden): `hidden` would turn <main> into a scroll
  // container, which silently breaks the `position: sticky` pinning in
  // ExperienceTimeline/Academics' stacked cards below.
  return (
    <main id="main" className="w-full overflow-x-clip font-who-body-md bg-cream min-h-[calc(100vh-20rem)]">
      <div className="flex flex-col w-full">
        <AboutHero />
        <VisualAnchor />
        <SkillsMatrix />
        <ExperienceTimeline />
        <Academics />
        {/* <CTABanner /> */}
      </div>
    </main>
  );
}
