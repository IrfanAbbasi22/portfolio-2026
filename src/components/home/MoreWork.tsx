"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { moreWork, showcaseProjects, type MoreWorkItem } from "@/data/projects";

/**
 * "More work": the projects without a full case study, as a list of big titles. With a
 * mouse, hovering a row opens a floating preview that trails the cursor and slides
 * between projects, plus a round "View" badge on rows that link somewhere — adapted
 * from dennissnellenberg.com's work list (its .mouse-pos-list-* behaviour: follow rates
 * of 1/12, 1/7 and 1/6 per 120 Hz tick, a 0.4 s open/close, a 0.6 s slide between
 * projects), in this site's palette. Touch screens, keyboard users and reduced motion
 * get the plain list; every linked row is a real link either way.
 */

const FOLLOW_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(FOLLOW_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** Typographic tiles for projects with neither a screenshot nor a drawn mockup. */
const TILE_TONES = ["bg-lavender", "bg-coral", "bg-teal", "bg-cream"];

function PreviewArt({ item, index }: { item: MoreWorkItem; index: number }) {
  if (item.image) {
    return (
      <Image src={item.image.src} alt="" fill sizes="400px" className="object-cover object-top" />
    );
  }
  const mockup = showcaseProjects.find((project) => project.title === item.title.toUpperCase())?.mockup;
  if (mockup) {
    return <div className="absolute inset-0 *:h-full! *:rounded-none!">{mockup}</div>;
  }
  return (
    <div
      className={`absolute inset-0 flex flex-col justify-between p-[9%] text-ink ${TILE_TONES[index % TILE_TONES.length]}`}
    >
      <span className="font-mono text-xs font-bold uppercase tracking-[0.25em]">More work</span>
      <span className="font-condensed text-[3.25rem] uppercase leading-[0.9]">{item.title}</span>
      <span className="font-mono text-xs font-bold uppercase tracking-widest">
        {item.stack ?? "Client project"}
      </span>
    </div>
  );
}

type Follow = { start: (x: number, y: number) => void; stop: () => void };

export default function MoreWork() {
  const canFollow = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(FOLLOW_QUERY).matches,
    () => false,
  );
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isLinked, setIsLinked] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const followRef = useRef<Follow | null>(null);

  // The follow loop. It runs only while the pointer is over the list (and briefly after,
  // while the preview closes), so the page does no per-frame work the rest of the time.
  useEffect(() => {
    if (!canFollow) return;
    const mouse = { x: 0, y: 0 };
    const layers = [
      { el: previewRef.current, rate: 1 / 12, x: 0, y: 0 },
      { el: circleRef.current, rate: 1 / 7, x: 0, y: 0 },
      { el: labelRef.current, rate: 1 / 6, x: 0, y: 0 },
    ];
    let isRunning = false;
    let stopTimer: number | undefined;

    const tick = () => {
      // The source eases each layer a fixed share of the way per 1/120 s; deltaRatio keeps
      // that speed the same at any frame rate.
      const ratio = gsap.ticker.deltaRatio(120);
      for (const layer of layers) {
        const t = 1 - Math.pow(1 - layer.rate, ratio);
        layer.x += (mouse.x - layer.x) * t;
        layer.y += (mouse.y - layer.y) * t;
        if (layer.el) layer.el.style.transform = `translate3d(${layer.x}px, ${layer.y}px, 0)`;
      }
    };
    const onMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    followRef.current = {
      start: (x, y) => {
        window.clearTimeout(stopTimer);
        mouse.x = x;
        mouse.y = y;
        if (isRunning) return;
        // Open where the pointer is, rather than flying in from wherever it last closed.
        layers.forEach((layer) => {
          layer.x = x;
          layer.y = y;
        });
        isRunning = true;
        gsap.ticker.add(tick);
      },
      stop: () => {
        window.clearTimeout(stopTimer);
        stopTimer = window.setTimeout(() => {
          gsap.ticker.remove(tick);
          isRunning = false;
        }, 700);
      },
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.clearTimeout(stopTimer);
      gsap.ticker.remove(tick);
      followRef.current = null;
    };
  }, [canFollow]);

  const onRowEnter = (index: number, event: React.PointerEvent) => {
    if (!canFollow || event.pointerType === "touch") return;
    setActive(index);
    setIsLinked(Boolean(moreWork[index].liveUrl));
    setIsOpen(true);
    followRef.current?.start(event.clientX, event.clientY);
  };
  const onListLeave = () => {
    setIsOpen(false);
    followRef.current?.stop();
  };

  const showBadge = isOpen && isLinked;
  const openEase = "ease-[cubic-bezier(0.34,1,0.64,1)]";
  const closeEase = "ease-[cubic-bezier(0.36,0,0.66,0)]";

  return (
    <div id="more-work" className="scroll-mt-24 mt-16 md:mt-24">
      <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.3em] text-white/80">
        More work
      </h3>
      <ul className="border-t border-white/15" onPointerLeave={onListLeave}>
        {moreWork.map((item, i) => {
          const row = (
            <div className="grid gap-x-6 gap-y-2 py-6 md:grid-cols-12 md:items-center md:py-9">
              <h4 className="font-condensed text-4xl uppercase leading-none text-white transition-[translate,opacity] duration-300 group-hover/row:-translate-x-2 group-hover/row:opacity-55 md:col-span-5 md:text-6xl">
                {item.title}
              </h4>
              <p className="text-sm leading-relaxed text-white/80 transition-opacity duration-300 group-hover/row:opacity-55 md:col-span-4">
                {item.summary}
              </p>
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-white/80 transition-opacity duration-300 group-hover/row:opacity-55 md:col-span-3 md:justify-end">
                {item.stack}
                {item.liveUrl && (
                  <>
                    <span aria-hidden className="text-base text-white">
                      ↗
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </>
                )}
              </p>
            </div>
          );
          return (
            <li
              key={item.title}
              className="border-b border-white/15"
              onPointerEnter={(event) => onRowEnter(i, event)}
            >
              {item.liveUrl ? (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group/row block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral-light"
                >
                  {row}
                </a>
              ) : (
                <div className="group/row">{row}</div>
              )}
            </li>
          );
        })}
      </ul>

      {canFollow &&
        createPortal(
          <div aria-hidden className="pointer-events-none">
            {/* Preview: a square window onto a vertical strip of every project. */}
            <div ref={previewRef} className="fixed left-0 top-0 z-[60]">
              <div
                className={`-translate-x-1/2 -translate-y-1/2 w-[clamp(10rem,27.5vw,25rem)] aspect-square overflow-hidden rounded-sm shadow-2xl transition-[scale] duration-400 ${
                  isOpen ? `scale-100 ${openEase}` : `scale-0 ${closeEase}`
                }`}
              >
                <div
                  className="transition-transform duration-600 ease-[cubic-bezier(0.45,0,0.55,1)]"
                  style={{ transform: `translateY(${(-active * 100) / moreWork.length}%)` }}
                >
                  {moreWork.map((item, i) => (
                    <div key={item.title} className="relative aspect-square w-full bg-navy">
                      <PreviewArt item={item} index={i} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* "View" badge: the circle and its label trail at slightly different rates. */}
            <div ref={circleRef} className="fixed left-0 top-0 z-[61]">
              <div
                className={`-translate-x-1/2 -translate-y-1/2 size-[clamp(3.75rem,5.5vw,5rem)] rounded-full bg-coral transition-[scale] duration-400 ${
                  showBadge ? `scale-100 ${openEase}` : `scale-0 ${closeEase}`
                }`}
              />
            </div>
            <div ref={labelRef} className="fixed left-0 top-0 z-[62]">
              <span
                className={`block -translate-x-1/2 -translate-y-1/2 font-sans text-base font-semibold text-ink transition-[scale,opacity] duration-400 ${
                  showBadge ? `scale-100 opacity-100 ${openEase}` : `scale-0 opacity-0 ${closeEase}`
                }`}
              >
                View
              </span>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
