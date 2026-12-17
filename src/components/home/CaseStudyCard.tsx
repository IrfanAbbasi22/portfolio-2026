import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";
import type { CaseStudy } from "@/data/projects";

const LABEL = "font-mono text-xs font-bold uppercase tracking-[0.2em] text-navy/80";

/** One case study: problem, what I built, stack, result, and the way out to the live
 *  site. Anchored at /#case-<id> so the hero strip and the services can link to it. */
export default function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const titleId = `case-${study.id}-title`;
  const hasImages = study.images.length > 0;

  return (
    <article
      id={`case-${study.id}`}
      aria-labelledby={titleId}
      className="scroll-mt-24 grid gap-8 rounded-2xl bg-cream p-5 text-navy shadow-lg sm:p-8 md:rounded-3xl lg:grid-cols-12 lg:gap-12 lg:p-10"
    >
      {hasImages && (
        <div className="grid grid-cols-2 gap-3 self-start lg:col-span-5">
          {study.images.slice(0, 2).map((image, i) => (
            <div
              key={image.src}
              className={`relative aspect-4/5 overflow-hidden rounded-xl bg-navy/10 ${i === 1 ? "mt-8" : ""}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1280px) 260px, (min-width: 1024px) 20vw, 45vw"
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>
      )}

      <div className={`flex flex-col ${hasImages ? "lg:col-span-7" : "lg:col-span-12"}`}>
        <span className={LABEL}>— {number} · Case study</span>
        <h3
          id={titleId}
          className="mt-2 font-condensed text-[44px] uppercase leading-[0.9] text-navy sm:text-[56px]"
        >
          {study.title}
        </h3>
        <p className="mt-2 font-mono text-xs uppercase tracking-wider text-navy/80">
          {study.category}
          {study.period && <> · {study.period}</>}
        </p>

        <div className="mt-8 grid gap-6">
          <section>
            <h4 className={LABEL}>Problem</h4>
            <p className="mt-2 text-[0.9375rem] leading-relaxed">{study.problem}</p>
          </section>

          <section>
            <h4 className={LABEL}>What I built</h4>
            <ul className="mt-2 space-y-2">
              {study.built.map((item) => (
                <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed">
                  <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-coral" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className={LABEL}>Stack</h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {study.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-navy/20 bg-white px-3 py-1 font-mono text-xs font-semibold text-navy"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {study.results.length > 0 && (
            <section>
              <h4 className={LABEL}>Result</h4>
              <ul className="mt-2 grid grid-cols-2 gap-3">
                {study.results.map((metric) => (
                  <li key={metric.label} className="rounded-xl border-t-2 border-coral bg-white p-4">
                    <span className="block font-condensed text-5xl leading-none text-navy">
                      {metric.value}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-navy/80">{metric.label}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {study.liveUrl && (
            <MagneticButton
              tone="dark"
              strength={24}
              strengthText={12}
              sizeClassName="h-12 rounded-full px-6"
              href={study.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visit {new URL(study.liveUrl).hostname.replace(/^www\./, "")}{" "}
              <span aria-hidden>↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </MagneticButton>
          )}
          {study.repoUrl && (
            <MagneticButton
              tone="light"
              strength={24}
              strengthText={12}
              sizeClassName="h-12 rounded-full px-6 ring-navy/40"
              href={study.repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              View code <span aria-hidden>↗</span>
              <span className="sr-only"> on GitHub (opens in a new tab)</span>
            </MagneticButton>
          )}
          {!study.liveUrl && !study.repoUrl && (
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-navy">
              TODO(Irfan): live demo and repo links
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
