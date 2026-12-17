"use client";

import { useEffect, useLayoutEffect, useRef, type FocusEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import type { ShowcaseTile } from "@/data/hero";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Observer);
}

/** Three copies: enough to cover ultrawide screens at every point of the loop. The middle
 *  one is the real, focusable set. */
const COPIES = [0, 1, 2];
const REAL_COPY = 1;
/** Seconds for one full set to pass. */
const LOOP_SECONDS = 48;

function Tile({ tile, isReal }: { tile: ShowcaseTile; isReal: boolean }) {
  const { project, image } = tile;
  const linkProps = {
    draggable: false,
    tabIndex: isReal ? undefined : -1,
    className:
      "hero-tile group block rounded-2xl bg-navy/15 p-2.5 outline-none focus-visible:ring-2 focus-visible:ring-coral",
  };

  const content = (
    <span className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-navy/10">
      {image ? (
        <Image
          src={image.src}
          alt={isReal ? image.alt : ""}
          fill
          sizes="(min-width: 768px) 232px, 168px"
          draggable={false}
          className="hero-tile-art object-cover object-top"
        />
      ) : (
        // The project's own mockup, stretched from its card height to fill the tile.
        <span
          aria-hidden
          className="hero-tile-art absolute inset-0 block *:h-full! *:rounded-none!"
        >
          {project.mockup}
        </span>
      )}
      <span className="hero-tile-label absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-navy px-3 pb-2.5 pt-3 text-cream">
        <span className="font-condensed text-lg uppercase leading-none">{project.title}</span>
        {project.liveUrl && !project.caseStudyId && (
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="mb-0.5 h-3 w-3 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
          >
            <path d="M2.5 13.5 13 3M4.5 3H13v8.5" />
          </svg>
        )}
      </span>
    </span>
  );

  // A tile opens its case study further down this page when there is one, the live site
  // when there isn't, and the "More work" list when there is neither. Same-page anchors
  // are plain links: the browser scrolls, no route change.
  if (project.caseStudyId) {
    return (
      <a
        href={`#case-${project.caseStudyId}`}
        aria-label={`${project.title}: read the case study`}
        {...linkProps}
      >
        {content}
      </a>
    );
  }
  return project.liveUrl ? (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.title}: open live site in a new tab`}
      {...linkProps}
    >
      {content}
    </a>
  ) : (
    <a href="#more-work" aria-label={`${project.title}: see it under More work`} {...linkProps}>
      {content}
    </a>
  );
}

/**
 * Endless strip of project thumbnails. Slows to a stop under the mouse, can be dragged or
 * swiped either way, and brings a tile into view when it is reached by keyboard. With
 * reduced motion it becomes an ordinary scrollable row.
 */
export default function ProjectMarquee({
  tiles,
  running,
}: {
  tiles: readonly ShowcaseTile[];
  running: boolean;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const shiftRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<gsap.core.Tween | null>(null);
  const runningRef = useRef(running);

  useEffect(() => {
    runningRef.current = running;
    loopRef.current?.paused(!running);
  }, [running]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const loop = gsap.to(track, {
        xPercent: -100 / COPIES.length,
        duration: LOOP_SECONDS,
        ease: "none",
        repeat: -1,
        paused: true,
      });
      // Start many laps in, so it can be dragged backwards without ever reaching zero.
      loop.totalTime(LOOP_SECONDS * 100);
      loop.paused(!runningRef.current);
      loopRef.current = loop;

      const toSpeed = (timeScale: number, duration = 0.6) =>
        gsap.to(loop, { timeScale, duration, ease: "power2.out", overwrite: true });
      const onEnter = (event: PointerEvent) => {
        if (event.pointerType === "mouse") toSpeed(0);
      };
      const onLeave = (event: PointerEvent) => {
        if (event.pointerType === "mouse") toSpeed(1);
      };
      viewport.addEventListener("pointerenter", onEnter);
      viewport.addEventListener("pointerleave", onLeave);

      const secondsPerPixel = () => LOOP_SECONDS / (track.offsetWidth / COPIES.length);
      const glide = { seconds: 0 };
      let hasDragged = false;
      const drag = Observer.create({
        target: viewport,
        type: "touch,pointer",
        lockAxis: true,
        dragMinimum: 6,
        onPress: () => {
          hasDragged = false;
          gsap.killTweensOf(glide);
        },
        onDragStart: () => {
          hasDragged = true;
          toSpeed(0, 0.1);
        },
        onDrag: (self) => {
          loop.totalTime(loop.totalTime() - self.deltaX * secondsPerPixel());
        },
        onDragEnd: (self) => {
          // Carry on with the release velocity, then hand back to the normal speed.
          const total = -gsap.utils.clamp(-900, 900, self.velocityX * 0.25) * secondsPerPixel();
          let applied = 0;
          glide.seconds = 0;
          gsap.to(glide, {
            seconds: total,
            duration: 1.1,
            ease: "power3.out",
            onUpdate: () => {
              loop.totalTime(loop.totalTime() + glide.seconds - applied);
              applied = glide.seconds;
            },
          });
          if (!window.matchMedia("(hover: hover)").matches) toSpeed(1, 1.2);
        },
      });
      // A drag that ends on a tile must not also open it.
      const onClick = (event: MouseEvent) => {
        if (!hasDragged) return;
        event.preventDefault();
        event.stopPropagation();
        hasDragged = false;
      };
      viewport.addEventListener("click", onClick, { capture: true });

      return () => {
        viewport.removeEventListener("pointerenter", onEnter);
        viewport.removeEventListener("pointerleave", onLeave);
        viewport.removeEventListener("click", onClick, { capture: true });
        drag.kill();
        gsap.killTweensOf([loop, glide]);
        loopRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  // Keyboard: hold the strip still and slide the focused tile to the middle. This moves
  // the wrapper around the track, so it never fights the loop's own transform.
  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    const loop = loopRef.current;
    const viewport = viewportRef.current;
    const focused = event.target as HTMLElement;
    if (!loop || !viewport || !focused.matches(":focus-visible")) return;
    gsap.killTweensOf(loop);
    loop.timeScale(0);
    const box = focused.getBoundingClientRect();
    const current = Number(gsap.getProperty(shiftRef.current, "x"));
    gsap.to(shiftRef.current, {
      x: current + viewport.clientWidth / 2 - (box.left + box.width / 2),
      duration: 0.6,
      ease: "power3.out",
      overwrite: true,
    });
  };
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    const loop = loopRef.current;
    if (!loop || viewportRef.current?.contains(event.relatedTarget)) return;
    gsap.to(shiftRef.current, { x: 0, duration: 0.6, ease: "power3.out", overwrite: true });
    gsap.to(loop, { timeScale: 1, duration: 0.6, overwrite: true });
  };

  return (
    <section aria-label="Project previews" className="once-in will-change-transform">
      <div
        ref={viewportRef}
        onFocus={onFocus}
        onBlur={onBlur}
        className="hero-marquee w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        <div ref={shiftRef}>
          <div ref={trackRef} className="flex w-max will-change-transform">
            {COPIES.map((copy) => {
              const isReal = copy === REAL_COPY;
              return (
                <ul
                  key={copy}
                  aria-hidden={!isReal || undefined}
                  className={`flex items-start gap-3 pr-3 md:gap-5 md:pr-5 ${isReal ? "" : "motion-reduce:hidden"}`}
                >
                  {tiles.map((tile) => (
                    <li
                      key={tile.id}
                      className="w-[10.5rem] shrink-0 md:w-[clamp(11.5rem,14.5vw,15.5rem)]"
                      style={{ marginTop: `${tile.offset}rem` }}
                    >
                      <Tile tile={tile} isReal={isReal} />
                    </li>
                  ))}
                </ul>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
