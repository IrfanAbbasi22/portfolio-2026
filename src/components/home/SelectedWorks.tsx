import CaseStudyCard from "./CaseStudyCard";
import MoreWork from "./MoreWork";
import { StackCard, StackCards } from "@/components/ui/StackCards";
import { caseStudies } from "@/data/projects";

export default function SelectedWorks() {
  return (
    <section
      className="max-w-[1720px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16 mb-24 md:mb-32 scroll-mt-6"
      id="selected-works"
      aria-labelledby="selected-works-title"
    >
      {/* overflow-clip, not overflow-hidden: hidden would make this panel a scroll
          container and silently stop the sticky case-study stack below from pinning. */}
      <div className="w-full bg-navy rounded-[2rem] md:rounded-home-4xl lg:rounded-home-5xl pt-16 pb-20 px-4 sm:px-8 md:px-12 lg:px-16 shadow-2xl relative overflow-clip">
        {/* Header: Centered "SELECTED WORKS" in Ultra-Tall Condensed Type */}
        <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
          <span
            aria-hidden
            className="text-xs md:text-[12px] font-mono tracking-[0.3em] uppercase text-white/80 font-semibold mb-2"
          >
            S E L E C T E D
          </span>
          <h2
            id="selected-works-title"
            className="font-condensed text-[64px] sm:text-[92px] md:text-[130px] leading-[0.88] uppercase text-white tracking-wide"
          >
            <span className="sr-only">Selected </span>WORKS
          </h2>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Case studies stack as you scroll: each pins, and the next slides up over it
              while it shrinks back (StackCards, as in the Experience section). */}
          <StackCards className="flex flex-col gap-10 md:gap-16">
            {caseStudies.map((study, i) => (
              <StackCard key={study.id}>
                <CaseStudyCard study={study} index={i} />
              </StackCard>
            ))}
          </StackCards>

          <MoreWork />
        </div>
      </div>
    </section>
  );
}
