"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { headlinePhrases, identity, showcase } from "@/data/hero";
import { isCurtainCovered, whenCurtainLifts } from "@/lib/curtain";
import AnimatedBackgroundPath, { type BackgroundPathHandle } from "./AnimatedBackgroundPath";
import DeveloperIdentityCard, { type IdentityCardHandle } from "./DeveloperIdentityCard";
import HeroIntroduction from "./HeroIntroduction";
import MorphingHeadline from "./MorphingHeadline";
import MotionToggle from "./MotionToggle";
import ProjectMarquee from "./ProjectMarquee";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** When the CSS entrance (globals.css, "Hero entrance") has played far enough for the
 *  looping animations to take over, in ms after it starts. */
const ENTRANCE_MS = 1000;

/**
 * Home page hero. Decides whether the looping animations run: only after the entrance,
 * while the hero is on screen, and unless the visitor paused them. React state changes on
 * those events alone; pointer and frame work never re-render.
 *
 * The entrance itself is CSS, so the headline and the card paint with the server-rendered
 * HTML instead of waiting for this script — that is what keeps LCP low on phones.
 */
export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const pathRef = useRef<BackgroundPathHandle>(null);
  const cardRef = useRef<IdentityCardHandle>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const running = hasEntered && isOnScreen && !isPaused;

  // One beat: the headline changes, the card recoils, the line is plucked.
  const onBeat = useCallback(() => {
    cardRef.current?.nudge();
    pathRef.current?.pluck();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting));
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // The CSS entrance starts with the first paint. After a client-side navigation the page
  // transition's curtain still covers it, so hold it (data-waiting) until the curtain lifts.
  // Set on the element directly, not through state: it has to be in place before the first
  // client paint, and the server never renders it.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const wasCovered = isCurtainCovered();
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: number | undefined;
    if (wasCovered) root.dataset.waiting = "";

    const stopWaiting = whenCurtainLifts(() => {
      delete root.dataset.waiting;
      // On a first load the entrance began at the first paint, which performance.now()
      // roughly measures from; after a navigation it begins now.
      const remaining = wasCovered ? ENTRANCE_MS : ENTRANCE_MS - performance.now();
      timer = window.setTimeout(() => setHasEntered(true), isReduced ? 0 : Math.max(0, remaining));
    });

    return () => {
      stopWaiting();
      window.clearTimeout(timer);
    };
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Leaving the hero, the card rises away from the headline it was lying on.
      gsap.to("[data-hero-card-depth]", {
        y: -70,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    });

    return () => mm.revert();
  }, []);

  const toggleMotion = () => setIsPaused((value) => !value);

  return (
    <section
      ref={rootRef}
      data-hero-root
      className="hero relative isolate overflow-x-clip pb-20 md:pb-28"
    >
      <div
        aria-hidden
        data-hero-grid
        className="hero-grid pointer-events-none absolute inset-x-0 top-0 -z-10"
      />

      <div className="hero-fold mx-auto flex max-w-[1720px] flex-col justify-center px-5 pt-20 md:px-12 lg:px-16">
        <div className="hero-stage">
          <AnimatedBackgroundPath ref={pathRef} running={running} />
          <MorphingHeadline phrases={headlinePhrases} running={running} onBeat={onBeat} />
          <div className="hero-card-anchor">
            <div data-hero-card-depth>
              <div data-hero-card>
                <DeveloperIdentityCard ref={cardRef} identity={identity} running={running} />
              </div>
            </div>
          </div>
        </div>

        <div className="hero-intro relative">
          <HeroIntroduction />
          <MotionToggle
            isPaused={isPaused}
            onToggle={toggleMotion}
            className="bottom-0 hidden md:flex"
          />
        </div>
      </div>

      <div className="hero-strip">
        <ProjectMarquee tiles={showcase} running={running} />
      </div>
      <MotionToggle
        isPaused={isPaused}
        onToggle={toggleMotion}
        className="bottom-4 mr-5 flex md:hidden"
      />
    </section>
  );
}
