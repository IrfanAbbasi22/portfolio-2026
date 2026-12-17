"use client";

import { useEffect, useImperativeHandle, useLayoutEffect, useRef, type Ref } from "react";
import gsap from "gsap";

export type BackgroundPathHandle = {
  /** Sends a short vibration through the line, like a plucked string. */
  pluck: () => void;
};

type Point = readonly [x: number, y: number];

/** Route of the line as fractions of its field: the full page width, from the top of the
 *  page to just under the headline (see .hero-line-field), so it never reaches the copy. */
const WIDE_ROUTE: readonly Point[] = [
  [-0.06, 0.58],
  [0.1, 0.34],
  [0.23, 0.07],
  [0.32, 0.28],
  [0.28, 0.72],
  [0.4, 0.88],
  [0.56, 0.6],
  [0.55, 0.16],
  [0.7, 0.06],
  [0.84, 0.38],
  [0.8, 0.82],
  [0.91, 1.03],
  [1.06, 0.72],
];
const NARROW_ROUTE: readonly Point[] = [
  [-0.15, 0.4],
  [0.3, 0.2],
  [0.93, 0.34],
  [0.78, 0.62],
  [0.08, 0.6],
  [0.2, 0.9],
  [1.15, 0.84],
];

/** Share of the route that is drawn at any moment; the rest is the gap behind it. */
const VISIBLE = 0.62;

/** Catmull-Rom spline through the points, as cubic Béziers. */
function toPath(points: readonly Point[]) {
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const before = points[i - 1] ?? points[i];
    const from = points[i];
    const to = points[i + 1];
    const after = points[i + 2] ?? to;
    const c1x = from[0] + (to[0] - before[0]) / 5;
    const c1y = from[1] + (to[1] - before[1]) / 5;
    const c2x = to[0] - (after[0] - from[0]) / 5;
    const c2y = to[1] - (after[1] - from[1]) / 5;
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}`;
  }
  return d;
}

/**
 * The coral line behind the headline. GSAP moves three numbers (how much of it is drawn,
 * where the drawn part sits along the route, and how agitated it is) and the path is
 * rebuilt from them on GSAP's ticker, without touching React.
 *
 * On narrow screens the route is simpler and its shape stays still; only the drawn part
 * travels.
 */
export default function AnimatedBackgroundPath({
  running,
  ref,
}: {
  running: boolean;
  ref?: Ref<BackgroundPathHandle>;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const runningRef = useRef(running);
  const controlsRef = useRef<{ setRunning: (value: boolean) => void; pluck: () => void } | null>(
    null,
  );

  useImperativeHandle(ref, () => ({ pluck: () => controlsRef.current?.pluck() }), []);

  useEffect(() => {
    runningRef.current = running;
    controlsRef.current?.setRunning(running);
  }, [running]);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        isNarrow: "(max-width: 767px)",
        isWide: "(min-width: 768px)",
        isReduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isNarrow, isReduced } = context.conditions as Record<string, boolean>;
        const route = isNarrow ? NARROW_ROUTE : WIDE_ROUTE;
        const state = { time: 0, energy: 1, drawn: 0, offset: 0 };
        let width = svg.clientWidth;
        let height = svg.clientHeight;

        const shape = () => {
          const sway = Math.min(width, height) * 0.04 * state.energy;
          const ripple = (state.energy - 1) * 12;
          path.setAttribute(
            "d",
            toPath(
              route.map(([x, y], i) => [
                x * width +
                  Math.sin(state.time * 0.42 + i * 1.7) * sway +
                  Math.sin(state.time * 13 + i * 2.1) * ripple,
                y * height +
                  Math.cos(state.time * 0.5 + i * 1.3) * sway +
                  Math.cos(state.time * 15 + i * 1.9) * ripple,
              ]),
            ),
          );
        };
        const dash = () => {
          path.style.strokeDasharray = isReduced ? "none" : `${state.drawn} ${1 - state.drawn}`;
          path.style.strokeDashoffset = `${state.offset}`;
        };

        const resize = new ResizeObserver(() => {
          width = svg.clientWidth;
          height = svg.clientHeight;
          shape();
        });
        resize.observe(svg);
        shape();
        dash();

        if (isReduced) return () => resize.disconnect();

        const travel = gsap
          .timeline({ paused: true })
          .to(state, { drawn: VISIBLE, duration: 2.6, ease: "power2.inOut" }, 0)
          .to(state, { offset: -1, duration: 18, ease: "none", repeat: -1 }, 0);
        let vibration: gsap.core.Timeline | null = null;

        const tick = (_time: number, deltaMs: number) => {
          if (!isNarrow) {
            state.time += deltaMs / 1000;
            shape();
          }
          dash();
        };

        controlsRef.current = {
          setRunning: (value) => {
            travel.paused(!value);
            gsap.ticker.remove(tick);
            if (value) gsap.ticker.add(tick);
          },
          pluck: () => {
            if (isNarrow) return;
            vibration?.kill();
            vibration = gsap
              .timeline()
              .to(state, { energy: 1.9, duration: 0.22, ease: "power2.out" })
              .to(state, { energy: 1, duration: 1.7, ease: "power3.out" });
          },
        };
        controlsRef.current.setRunning(runningRef.current);

        return () => {
          gsap.ticker.remove(tick);
          vibration?.kill();
          travel.kill();
          resize.disconnect();
          controlsRef.current = null;
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden
      className="hero-line-field pointer-events-none absolute overflow-visible will-change-transform"
    >
      <path
        ref={pathRef}
        pathLength={1}
        fill="none"
        stroke="var(--color-coral)"
        strokeWidth={1.75}
        opacity={0.85}
      />
    </svg>
  );
}
