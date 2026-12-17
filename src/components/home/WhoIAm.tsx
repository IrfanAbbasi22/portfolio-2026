"use client";

import { Fragment, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/ui/MagneticButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** The statement, as words; `mark` ones get the coral underline. Facts from the CV. */
const STATEMENT: { text: string; mark?: boolean }[] = [
  { text: "I'm" },
  { text: "a" },
  { text: "full" },
  { text: "stack" },
  { text: "developer" },
  { text: "building" },
  { text: "fast," },
  { text: "reliable" },
  { text: "web" },
  { text: "apps" },
  { text: "in" },
  { text: "React,", mark: true },
  { text: "Next.js", mark: true },
  { text: "and" },
  { text: "TypeScript,", mark: true },
  { text: "from" },
  { text: "the" },
  { text: "component" },
  { text: "library" },
  { text: "down" },
  { text: "to" },
  { text: "the" },
  { text: "API." },
];
const STATEMENT_TEXT = STATEMENT.map((word) => word.text).join(" ");

const FACTS = [
  { value: 5, suffix: "+", label: "years of production React and TypeScript" },
  { value: 4, suffix: "", label: "years building with Next.js" },
];

/**
 * Home "who I am" intro, laid out like dennissnellenberg.com's: a large statement on the
 * left, supporting copy and a round magnetic "About me" button on the right.
 *
 * On scroll into view each word rises out of its own mask, coral underlines then draw
 * under the core stack, the right column fades up and the figures count up. The words
 * are aria-hidden; screen readers get the whole sentence once, as plain text. All of it
 * is server-rendered and visible without JavaScript or with reduced motion.
 */
export default function WhoIAm() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 72%", once: true },
      });

      tl.from("[data-word]", {
        yPercent: 115,
        rotation: 3,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.028,
      })
        .from(
          "[data-underline]",
          { scaleX: 0, duration: 0.8, ease: "power3.out", stagger: 0.12 },
          0.55,
        )
        .from(
          "[data-rise]",
          { y: 28, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 },
          0.25,
        )
        .from(
          "[data-badge]",
          { scale: 0.6, autoAlpha: 0, duration: 0.9, ease: "back.out(1.6)" },
          0.6,
        );

      // Count the figures up from zero, in step with the right column rising.
      gsap.utils.toArray<HTMLElement>("[data-count]", root).forEach((el) => {
        const target = Number(el.dataset.count);
        const counter = { value: 0 };
        el.textContent = "0";
        tl.to(
          counter,
          {
            value: target,
            duration: 1.2,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = String(Math.round(counter.value));
            },
          },
          0.45,
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="who-i-am"
      aria-labelledby="who-i-am-title"
      className="max-w-[1720px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-32 lg:py-40"
    >
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <div className="mb-8 flex items-center gap-who-space-sm">
            <span className="h-px w-6 bg-coral" />
            <span className="font-who-label-eyebrow text-who-label-eyebrow font-bold uppercase tracking-[0.25em] text-navy">
              01 / WHO I AM
            </span>
          </div>
          <h2
            id="who-i-am-title"
            className="font-syne text-[2rem] leading-[1.12] tracking-[-0.02em] text-navy sm:text-[2.75rem] lg:text-[3.4rem] xl:text-[4rem]"
          >
            <span className="sr-only">{STATEMENT_TEXT}</span>
            <span aria-hidden>
              {STATEMENT.map((word, i) => (
                <Fragment key={i}>
                  {/* Each word in its own mask; the padding keeps descenders inside it. */}
                  <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                    <span data-word className="relative inline-block">
                      {word.text}
                      {word.mark && (
                        <span
                          data-underline
                          className="absolute bottom-[0.02em] left-0 h-[0.07em] w-full origin-left bg-coral"
                        />
                      )}
                    </span>
                  </span>{" "}
                </Fragment>
              ))}
            </span>
          </h2>
        </div>

        <div className="flex flex-col gap-10 lg:col-span-4 lg:pt-20">
          <p data-rise className="text-lg leading-relaxed text-navy/80">
            Since 2025 I&apos;ve worked across frontend and backend: REST and GraphQL
            APIs, CRMs, and AI integrations like WhatsApp chatbots, ElevenLabs voice
            agents and n8n.
          </p>

          <dl className="grid grid-cols-2 gap-6 border-t border-navy/15 pt-6">
            {FACTS.map((fact) => (
              <div key={fact.label} data-rise className="flex flex-col gap-1">
                <dt className="text-sm leading-snug text-navy/80">{fact.label}</dt>
                {/* order-first: the figure shows above its label, while the markup keeps dt before dd. */}
                <dd className="order-first font-condensed text-6xl leading-none text-navy">
                  <span data-count={fact.value}>{fact.value}</span>
                  {fact.suffix}
                </dd>
              </div>
            ))}
          </dl>

          <div data-badge className="self-start">
            <MagneticButton variant="round" tone="dark" href="/about">
              About me
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
