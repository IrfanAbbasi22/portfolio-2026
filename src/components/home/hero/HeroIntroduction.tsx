import MagneticButton from "@/components/ui/MagneticButton";
import { site } from "@/lib/site";

const BUTTON_SIZE = "h-12 rounded-full px-6";

/**
 * The hero's real headline (the giant rotating type above it is decoration), the one-line
 * value statement and the three ways onward. Server-rendered and visible from the first
 * paint. `once-in` hands its rise-into-place entrance to the page transition.
 */
export default function HeroIntroduction() {
  return (
    <div className="once-in font-sans will-change-transform md:text-center">
      <h1 className="text-navy">
        <span className="block font-mono text-xs font-bold uppercase tracking-[0.25em] text-navy/80">
          {site.name}
        </span>
        <span className="sr-only">, </span>
        <span className="mt-2 block text-balance font-syne text-[1.625rem] font-bold leading-tight md:text-[2rem]">
          {site.title}
        </span>
      </h1>
      <p className="mt-3 text-pretty text-[0.9375rem] leading-relaxed text-navy/80 md:mx-auto md:max-w-[40rem] md:text-balance md:text-base">
        {site.summary}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3 md:justify-center">
        <MagneticButton tone="dark" strength={24} strengthText={12} sizeClassName={BUTTON_SIZE} href="#selected-works">
          View work <span aria-hidden>↓</span>
        </MagneticButton>
        <MagneticButton
          tone="light"
          strength={24}
          strengthText={12}
          sizeClassName={`${BUTTON_SIZE} ring-navy/40`}
          href={site.cvPath}
          download
        >
          Download CV <span className="sr-only">(PDF)</span>
        </MagneticButton>
        <MagneticButton
          tone="light"
          strength={24}
          strengthText={12}
          sizeClassName={`${BUTTON_SIZE} ring-navy/40`}
          href="/contact"
        >
          Contact <span aria-hidden>→</span>
        </MagneticButton>
      </div>
    </div>
  );
}
