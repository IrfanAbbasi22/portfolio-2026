"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import MagneticLink from "@/components/ui/MagneticLink";
import { whenCurtainLifts } from "@/lib/curtain";

const NAV_LINKS = [
  // On phones the monogram already is the way home, so this one steps aside for space.
  { href: "/", label: "Home", className: "hidden sm:inline-flex", isCurrent: true },
  { href: "/#selected-works", label: "Projects", className: "inline-flex" },
  { href: "/about", label: "About", className: "inline-flex" },
];

/**
 * The home page's navigation bar. Rendered by <Header> on "/" in place of the regular bar,
 * so it keeps that bar's position (absolute, above <main>) and its landmark role.
 */
export default function HeroNavigation() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const entrance = gsap.from(root.querySelectorAll("[data-nav-item]"), {
        yPercent: -120,
        autoAlpha: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.07,
        delay: 0.55,
        paused: true,
      });
      return whenCurtainLifts(() => entrance.play());
    });

    return () => mm.revert();
  }, []);

  return (
    <header ref={rootRef} className="absolute left-0 top-0 z-40 w-full font-sans text-navy">
      <div className="mx-auto grid h-20 max-w-[1720px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-12 lg:px-16">
        <div data-nav-item className="justify-self-start">
          <MagneticLink
            href="/"
            strength={18}
            aria-label="Mohd Irfan, home"
            className="inline-block rounded-sm py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral"
            textClassName="inline-flex font-syne text-2xl font-extrabold leading-none md:text-[1.75rem]"
          >
            IA<span aria-hidden className="text-coral">.</span>
          </MagneticLink>
        </div>

        <nav aria-label="Primary" data-nav-item className="flex items-center gap-1 sm:gap-2">
          {NAV_LINKS.map((link) => (
            <MagneticLink
              key={link.href}
              href={link.href}
              strength={14}
              aria-current={link.isCurrent ? "page" : undefined}
              className={`hero-nav-link rounded-sm px-2.5 py-2.5 text-[0.9375rem] font-medium focus-visible:outline-2 focus-visible:outline-coral sm:px-3 ${link.className}`}
            >
              {link.label}
            </MagneticLink>
          ))}
        </nav>

        <div data-nav-item className="justify-self-end">
          <MagneticLink
            href="/contact"
            strength={18}
            className="group inline-flex rounded-sm py-2.5 text-[0.9375rem] font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral md:text-lg"
            textClassName="inline-flex items-center gap-1.5 md:gap-2"
          >
            Contact
            <svg
              aria-hidden
              viewBox="0 0 16 16"
              className="h-3 w-3 text-coral transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:h-3.5 md:w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
            >
              <path d="M2.5 13.5 13 3M4.5 3H13v8.5" />
            </svg>
          </MagneticLink>
        </div>
      </div>
    </header>
  );
}
