import { JourneyGrid, JourneyStop } from "@/components/ui/Journey";
import MagneticLink from "@/components/ui/MagneticLink";
import { journeyMilestones } from "@/data/journey";

/**
 * Career route. Heading across the top, then the stops in one full-width row from lg up:
 * three columns inside the narrow right-hand column (the layout "What I do" uses) left
 * them too cramped, and wrapping to two columns broke the route line.
 */
export default function CareerJourney() {
  return (
    <section
      className="max-w-[1720px] mx-auto px-6 md:px-12 lg:px-16 py-who-space-2xl"
      id="journey"
      aria-labelledby="journey-title"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 lg:items-end mb-12 lg:mb-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-who-space-sm mb-who-space-xs">
            <span className="w-6 h-px bg-coral" />
            <span className="font-who-label-eyebrow text-who-label-eyebrow uppercase tracking-[0.25em] text-navy font-bold">
              02 / JOURNEY
            </span>
          </div>
          <h2
            id="journey-title"
            className="font-who-headline-lg text-who-headline-lg-mobile md:text-who-headline-lg text-navy uppercase tracking-tight"
          >
            THE JOURNEY
          </h2>
        </div>
        <p className="lg:col-span-5 lg:col-start-8 font-who-body-sm text-who-body-sm text-navy/80">
          From building foundational websites to full stack development and
          AI-powered lead automation for client products.
        </p>
      </div>

      {/* Career stops laid out as a map-pin route */}
      <JourneyGrid className="grid grid-cols-1 lg:grid-cols-3 gap-x-12 gap-y-0">
        {journeyMilestones.map((milestone, i) => {
          const isLast = i === journeyMilestones.length - 1;
          return (
            <JourneyStop
              key={milestone.stop}
              stop={milestone.stop}
              eyebrow="ROLE"
              title={milestone.company}
              tagline={`${milestone.role} · ${milestone.period}`}
              description={milestone.description}
              isLast={isLast}
            >
              {isLast && (
                <MagneticLink
                  strength={18}
                  className="font-mono text-xs font-bold uppercase tracking-wider text-navy hover:text-teal-ink transition-colors inline-block"
                  textClassName="inline-flex items-center gap-2"
                  href="#experience"
                >
                  SEE FULL EXPERIENCE
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </MagneticLink>
              )}
            </JourneyStop>
          );
        })}
      </JourneyGrid>
    </section>
  );
}
