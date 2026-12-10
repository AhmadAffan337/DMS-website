"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { cx } from "./ui";

const INTERVAL = 3000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export type HeroHeadline = { lead: string; highlight: string; trail: string };

/** Hero headline that rotates on its own; `children` (description, buttons…) stays fixed below it. */
export function HeroHeadlineSlider({ slides, children }: { slides: HeroHeadline[]; children?: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  const count = slides.length;

  useEffect(() => {
    if (paused || reduceMotion || count < 2) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, paused, reduceMotion, count]);

  return (
    <div
      // Widths measured so all three current headlines wrap to exactly 3 lines at md+ (60px type: 696–728px fit;
      // 68px type at xl: 784–824px fit). Re-check if the headline wording or font sizes change.
      className="max-w-2xl animate-fade-up motion-reduce:animate-none md:max-w-[712px] xl:max-w-[800px]"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
        <span className="size-2 rounded-full bg-brand-600" />
        Digital Migration Services
      </p>

      {/* All headlines share one grid cell, so the block is as tall as the longest and nothing below jumps.
          Where line counts still differ (small screens), each headline is centred so the spare space splits above/below. */}
      <div className="mt-6 grid items-center">
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <p
              key={s.highlight}
              className={cx(
                "col-start-1 row-start-1 text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-white transition-opacity duration-700 sm:text-6xl xl:text-[4.25rem]",
                active ? "animate-fade-up opacity-100 motion-reduce:animate-none" : "opacity-0",
              )}
              aria-hidden={!active}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
            >
              {s.lead}{" "}
              <span className="font-serif font-normal italic tracking-normal text-brand-500">{s.highlight}</span>{" "}
              {s.trail}
            </p>
          );
        })}
      </div>

      {children}
    </div>
  );
}
