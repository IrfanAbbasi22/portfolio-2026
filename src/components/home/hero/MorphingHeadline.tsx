"use client";

import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import type { HeadlinePhrase } from "@/data/hero";

/** Seconds a phrase rests before it changes. With the ~1.3s change that is one new
 *  phrase roughly every 3.6s. */
const HOLD = 2.3;

/** Letters leave and arrive from the middle outwards, where the ID card sits. */
const stagger = (each: number): gsap.StaggerVars => ({ each, from: "center" });

type MorphingHeadlineProps = {
  phrases: readonly HeadlinePhrase[];
  running: boolean;
  /** Fires at the start of every change, so the rest of the hero can react to it. */
  onBeat?: () => void;
};

/**
 * Rotating two-line headline. Every phrase is in the DOM from the start, stacked in one
 * fixed-size block, so a change never affects layout. A line that is the same in both
 * phrases ("Developer") stays put; only what actually changes moves.
 */
export default function MorphingHeadline({ phrases, running, onBeat }: MorphingHeadlineProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const runningRef = useRef(running);

  useEffect(() => {
    runningRef.current = running;
    timelineRef.current?.paused(!running);
  }, [running]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const layers = gsap.utils
        .toArray<HTMLElement>("[data-phrase]", root)
        .map((layer) => gsap.utils.toArray<HTMLElement>(".hero-line", layer));
      const charsOf = (line: HTMLElement) => gsap.utils.toArray<HTMLElement>(".hero-char", line);
      let current = 0;

      const advance = () => {
        const next = (current + 1) % layers.length;
        const tl = gsap.timeline({
          paused: !runningRef.current,
          onComplete: () => {
            current = next;
            advance();
          },
        });
        if (onBeat) tl.call(onBeat, undefined, HOLD);

        layers[current].forEach((line, i) => {
          const nextLine = layers[next][i];
          const from = phrases[current][i];
          const to = phrases[next][i];

          if (from.text === to.text && from.scale === to.scale && from.align === to.align) {
            tl.set(line, { autoAlpha: 0 }, HOLD);
            tl.set(nextLine, { autoAlpha: 1 }, HOLD);
            return;
          }

          const start = HOLD + i * 0.09;
          const arrive = start + 0.36;
          const inner = line.firstElementChild;
          const nextInner = nextLine.firstElementChild;

          tl.to(
            charsOf(line),
            { yPercent: -106, rotation: -3, duration: 0.6, ease: "power3.in", stagger: stagger(0.018) },
            start,
          );
          tl.to(inner, { filter: "blur(7px)", duration: 0.6, ease: "power2.in" }, start + 0.1);

          tl.set(nextLine, { autoAlpha: 1 }, arrive);
          tl.fromTo(
            charsOf(nextLine),
            { yPercent: 106, rotation: 4 },
            { yPercent: 0, rotation: 0, duration: 0.9, ease: "expo.out", stagger: stagger(0.022) },
            arrive,
          );
          tl.fromTo(
            nextInner,
            { filter: "blur(7px)" },
            { filter: "blur(0px)", duration: 0.5, ease: "power2.out", clearProps: "filter" },
            arrive,
          );

          // Put the outgoing line back at rest, hidden, ready for its next turn.
          tl.set(line, { autoAlpha: 0 }, start + 1);
          tl.set(charsOf(line), { yPercent: 0, rotation: 0 }, start + 1);
          tl.set(inner, { clearProps: "filter" }, start + 1);
        });

        timelineRef.current = tl;
      };

      advance();

      return () => {
        timelineRef.current?.kill();
        timelineRef.current = null;
        gsap.set(root.querySelectorAll(".hero-line, .hero-line-inner, .hero-char"), {
          clearProps: "all",
        });
      };
    });

    return () => mm.revert();
  }, [phrases, onBeat]);

  return (
    <div ref={rootRef} aria-hidden className="hero-headline select-none">
      {phrases.map((lines, i) => (
        <div key={lines.map((line) => line.text).join(" ")} data-phrase={i} className="hero-phrase">
          {lines.map((line) => (
            <span
              key={line.text}
              className="hero-slot"
              data-align={line.align}
              style={{ "--hero-line-scale": line.scale } as CSSProperties}
            >
              <span className="hero-line">
                <span className="hero-line-inner">
                  {Array.from(line.text, (char, j) => (
                    <span
                      key={j}
                      className="hero-char"
                      // The first phrase's CSS entrance (globals.css) staggers out from the
                      // middle of each line.
                      style={
                        i === 0
                          ? ({
                              "--hero-char-delay": `${(Math.abs(j - (line.text.length - 1) / 2) * 0.03).toFixed(3)}s`,
                            } as CSSProperties)
                          : undefined
                      }
                    >
                      {char === " " ? " " : char}
                    </span>
                  ))}
                </span>
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
