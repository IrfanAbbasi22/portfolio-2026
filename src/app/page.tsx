import type { Metadata } from "next";
import HeroSection from "@/components/home/hero/HeroSection";
import SelectedWorks from "@/components/home/SelectedWorks";
import WhoIAm from "@/components/home/WhoIAm";
import CareerJourney from "@/components/home/CareerJourney";
import WhatIDo from "@/components/home/WhatIDo";
import SkillsExperience from "@/components/home/SkillsExperience";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import PersonJsonLd from "@/components/seo/PersonJsonLd";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ description: site.summary, path: "/" });

export default function Home() {
  // overflow-x-clip (not hidden): `hidden` turns <main> into a scroll container,
  // which silently breaks the position: sticky pinning in the stacked cards below.
  return (
    <main id="main" className="w-full overflow-x-clip">
      <PersonJsonLd />
      <HeroSection />
      {/* <NameMarquee /> */}
      <SelectedWorks />
      <WhoIAm />
      <CareerJourney />
      <WhatIDo />
      {/* <StrategicCoffee /> */}
      <SkillsExperience />
      <ExperienceTimeline eyebrow="05 / TRACK RECORD" />
      {/* <Academics eyebrow="05 / PEDAGOGY" /> */}
      {/* <ContactCTA /> */}
    </main>
  );
}
