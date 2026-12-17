"use client";

import { useEffect, useImperativeHandle, useLayoutEffect, useRef, type Ref } from "react";
import Image from "next/image";
import gsap from "gsap";
import type { Identity } from "@/data/hero";

export type IdentityCardHandle = {
  /** Small recoil, played when the headline behind the card changes. */
  nudge: () => void;
};

/** The card's resting angle on the page, in degrees. */
const REST_ANGLE = -4;
const MAX_TILT_X = 9;
const MAX_TILT_Y = 13;

function Field({
  label,
  value,
  className = "",
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={`px-[2.4cqw] pt-[1.5cqw] pb-[1.7cqw] ${className}`}>
      <dt className="font-sans text-[3.4cqw] font-semibold leading-none text-navy/80">{label}</dt>
      <dd className="mt-[1.3cqw] font-mono text-[4.7cqw] font-semibold uppercase leading-[1.12] tracking-[-0.03em] text-ink">
        {value}
      </dd>
    </div>
  );
}

/** Security seal. The one place the palette's three accents meet: the colour field turns
 *  underneath the engraving as the card tilts. */
function HologramSeal({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div className="hero-seal relative h-full w-full overflow-hidden">
      <div ref={ref} className="hero-hologram absolute -inset-[35%]" />
      <svg
        aria-hidden
        viewBox="-50 -50 100 100"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <g stroke="white" strokeOpacity="0.85" strokeWidth="1">
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse key={i} rx="39" ry="13" transform={`rotate(${i * 20})`} />
          ))}
        </g>
      </svg>
    </div>
  );
}

function PhotoWindow({ photo }: { photo: Identity["photo"] }) {
  return (
    <div className="relative h-full w-full border border-navy bg-white p-[1.2cqw]">
      <div className="relative h-full w-full overflow-hidden bg-navy">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            // Above the fold, so no lazy-loading; not preloaded either, since it isn't the
            // page's largest element and would compete with the hero on mobile.
            loading="eager"
            sizes="140px"
            className="object-cover object-top grayscale contrast-110"
          />
        ) : (
          <>
            <span
              aria-hidden
              className="absolute -bottom-[7cqw] left-1/2 -translate-x-1/2 font-display text-[41cqw] leading-none tracking-[-0.02em] text-cream"
            >
              IA
            </span>
            <span
              aria-hidden
              className="absolute right-[3cqw] top-[3cqw] h-[4.4cqw] w-[4.4cqw] rounded-full bg-coral"
            />
          </>
        )}
      </div>
    </div>
  );
}

/**
 * Physical ID card floating over the headline. Each kind of movement owns its own nested
 * element, so none of them ever compete for the same transform:
 *   float -> idle drift          nudge -> recoil on a headline change
 *   tilt  -> pointer-driven 3D   shadow / light / seal -> react to the tilt
 */
export default function DeveloperIdentityCard({
  identity,
  running,
  ref,
}: {
  identity: Identity;
  running: boolean;
  ref?: Ref<IdentityCardHandle>;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const nudgeRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const loopsRef = useRef<gsap.core.Animation[]>([]);
  const runningRef = useRef(running);

  useImperativeHandle(
    ref,
    () => ({
      nudge: () => {
        const nudge = nudgeRef.current;
        if (!nudge) return;
        gsap.killTweensOf(nudge);
        gsap
          .timeline()
          .to(nudge, { scale: 0.978, rotation: 1.1, duration: 0.2, ease: "power2.out" })
          .to(nudge, { scale: 1, rotation: 0, duration: 1.3, ease: "elastic.out(1, 0.45)" });
      },
    }),
    [],
  );

  useEffect(() => {
    runningRef.current = running;
    loopsRef.current.forEach((loop) => loop.paused(!running));
  }, [running]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const scope = root?.closest<HTMLElement>("[data-hero-root]");
    const tilt = tiltRef.current;
    if (!root || !scope || !tilt) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        isMotionOk: "(prefers-reduced-motion: no-preference)",
        isReduced: "(prefers-reduced-motion: reduce)",
        isMouse: "(hover: hover) and (pointer: fine)",
      },
      (context) => {
        const { isMotionOk, isMouse } = context.conditions as Record<string, boolean>;
        gsap.set(tilt, { rotation: REST_ANGLE });
        if (!isMotionOk) return;

        const follow = { duration: 0.8, ease: "power3.out" };
        const rotateX = gsap.quickTo(tilt, "rotationX", follow);
        const rotateY = gsap.quickTo(tilt, "rotationY", follow);
        const rotateZ = gsap.quickTo(tilt, "rotation", follow);
        const shadowX = gsap.quickTo(shadowRef.current, "x", follow);
        const shadowY = gsap.quickTo(shadowRef.current, "y", follow);
        const lightX = gsap.quickTo(lightRef.current, "xPercent", follow);
        const lightY = gsap.quickTo(lightRef.current, "yPercent", follow);

        const loops: gsap.core.Animation[] = [
          gsap.to(floatRef.current, {
            y: -9,
            rotation: 0.7,
            duration: 3.2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            paused: !runningRef.current,
          }),
        ];
        loopsRef.current = loops;

        if (isMouse) {
          const sealTurn = gsap.quickTo(sealRef.current, "rotation", follow);
          /** x and y run from -1 to 1: where the pointer is, relative to the card. */
          const lean = (x: number, y: number) => {
            rotateX(-y * MAX_TILT_X);
            rotateY(x * MAX_TILT_Y);
            rotateZ(REST_ANGLE + x * 3);
            shadowX(-x * 16);
            shadowY(-y * 12);
            lightX(x * 16);
            lightY(y * 16);
            sealTurn(x * 110 + y * 40);
          };

          // The card's centre in page coordinates, measured on resize only, so that
          // pointermove never has to read layout.
          let centerX = 0;
          let centerY = 0;
          const measure = () => {
            const box = root.getBoundingClientRect();
            centerX = box.left + window.scrollX + box.width / 2;
            centerY = box.top + window.scrollY + box.height / 2;
          };
          const clamp = gsap.utils.clamp(-1, 1);
          const onMove = (event: PointerEvent) =>
            lean(
              clamp((event.pageX - centerX) / (window.innerWidth * 0.5)),
              clamp((event.pageY - centerY) / (window.innerHeight * 0.5)),
            );
          const onLeave = () => lean(0, 0);

          const resize = new ResizeObserver(measure);
          resize.observe(scope);
          measure();
          scope.addEventListener("pointermove", onMove, { passive: true });
          scope.addEventListener("pointerleave", onLeave);
          return () => {
            resize.disconnect();
            scope.removeEventListener("pointermove", onMove);
            scope.removeEventListener("pointerleave", onLeave);
            loopsRef.current = [];
          };
        }

        // Touch: press and drag on the card to lean it. `touch-action: pan-y` on the card
        // leaves vertical page scrolling to the browser. The seal turns on its own.
        loops.push(
          gsap.to(sealRef.current, {
            rotation: 360,
            duration: 22,
            ease: "none",
            repeat: -1,
            paused: !runningRef.current,
          }),
        );
        let box: DOMRect | null = null;
        const onTouch = (event: PointerEvent) => {
          if (!box) return;
          const x = ((event.clientX - box.left) / box.width) * 2 - 1;
          const y = ((event.clientY - box.top) / box.height) * 2 - 1;
          rotateX(-y * MAX_TILT_X);
          rotateY(x * MAX_TILT_Y);
          lightX(x * 16);
          lightY(y * 16);
        };
        const onPress = (event: PointerEvent) => {
          box = root.getBoundingClientRect();
          onTouch(event);
        };
        const onRelease = () => {
          box = null;
          rotateX(0);
          rotateY(0);
          lightX(0);
          lightY(0);
        };
        const releaseEvents = ["pointerup", "pointercancel", "pointerleave"] as const;
        root.addEventListener("pointerdown", onPress);
        root.addEventListener("pointermove", onTouch);
        releaseEvents.forEach((type) => root.addEventListener(type, onRelease));
        return () => {
          root.removeEventListener("pointerdown", onPress);
          root.removeEventListener("pointermove", onTouch);
          releaseEvents.forEach((type) => root.removeEventListener(type, onRelease));
          loopsRef.current = [];
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <article
      ref={rootRef}
      aria-label="Developer introduction card"
      className="hero-card touch-pan-y select-none"
    >
      <div ref={floatRef}>
        <div ref={nudgeRef} className="relative [perspective:1100px]">
          <div
            ref={shadowRef}
            aria-hidden
            className="absolute inset-x-[4%] bottom-[-3%] top-[6%] rounded-[8cqw] bg-ink/30 blur-2xl"
          />
          <div ref={tiltRef} className="relative aspect-[100/142] [transform-style:preserve-3d]">
            {/* Card stock: layered borders, grain, a lanyard slot cut right through, and
                the light that slides across the lamination. */}
            <div
              aria-hidden
              className="hero-card-face absolute inset-0 overflow-hidden rounded-[5cqw] border-[1.5px] border-navy"
            >
              <div className="hero-card-grain absolute inset-0" />
              <div className="absolute inset-[1.9cqw] rounded-[3.4cqw] border border-navy/25" />
              <div ref={lightRef} className="hero-card-light absolute -inset-[60%]" />
            </div>

            <div className="absolute inset-x-[5.4cqw] bottom-[4.8cqw] top-[11cqw] flex flex-col [transform-style:preserve-3d]">
              <div className="flex items-start justify-between gap-[3cqw]">
                <p className="font-display text-[8.7cqw] uppercase leading-[1.06] text-navy">
                  The Developer
                  <br />
                  Introduction Card
                </p>
                <p className="shrink-0 pt-[1cqw] text-right font-mono text-[3.4cqw] font-semibold leading-[1.25] tracking-[-0.02em] text-navy">
                  <span className="block text-navy/80">No.</span>
                  {identity.serial}
                </p>
              </div>

              <div className="relative mt-[3cqw] flex h-[43cqw] items-stretch justify-between [transform-style:preserve-3d]">
                <div aria-hidden className="hero-fingerprint h-full w-[36cqw] bg-navy" />
                <div className="h-full w-[41cqw] [transform:translateZ(16px)]">
                  <PhotoWindow photo={identity.photo} />
                </div>
                <div className="absolute bottom-[-5cqw] right-[32.5cqw] h-[21cqw] w-[21cqw] [transform:translateZ(34px)]">
                  <HologramSeal ref={sealRef} />
                </div>
              </div>

              {/* A grid, so every dt/dd pair is a direct child of the dl (valid markup). */}
              <dl className="mt-[3.4cqw] grid grid-cols-[58%_1fr] border border-navy">
                <Field label="Name" value={identity.name} className="border-b border-r border-navy" />
                <Field label="Experience" value={identity.experience} className="border-b border-navy" />
                <Field label="Role" value={identity.role} className="col-span-2 border-b border-navy" />
                <Field label="Technologies" value={identity.technologies} className="col-span-2" />
              </dl>

              <p
                aria-hidden
                className="mt-auto whitespace-pre font-mono text-[3.9cqw] leading-[1.22] tracking-[0.16em] text-navy/80"
              >
                {identity.machineReadable.join("\n")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
