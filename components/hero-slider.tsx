"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { heroSlides } from "@/lib/data";
import { site } from "@/lib/site";
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from "./icons";
import { cx } from "./ui";

const INTERVAL = 6500;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, paused, go]);

  return (
    <section
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f5f5f5_0%,#ffffff_100%)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Highlights"
    >
      <Image
        src="/images/misc/map.png"
        alt=""
        width={1265}
        height={700}
        priority
        className="pointer-events-none absolute left-1/2 top-8 -z-10 w-[1200px] max-w-none -translate-x-1/2 opacity-70"
      />
      <h1 className="sr-only">{site.name} — U.S. immigration, visa and green card consultancy</h1>

      <div className="container-x grid">
        {heroSlides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.person}
              className={cx(
                "col-start-1 row-start-1 grid items-center gap-10 pt-14 transition-opacity duration-700 lg:grid-cols-[1.05fr_1fr] lg:pt-10",
                active ? "opacity-100" : "pointer-events-none opacity-0",
              )}
              aria-hidden={!active}
              inert={!active}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
            >
              <div className={cx("pb-4 lg:pb-24", active && "animate-fade-up")}>
                <p className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-navy-900 shadow-card">
                  <span className="size-2 rounded-full bg-brand-600" />
                  Digital Migration Services
                </p>
                <p className="mt-6 text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-navy-950 sm:text-6xl xl:text-[4.25rem]">
                  {slide.lead}{" "}
                  <span className="font-serif font-normal italic tracking-normal text-brand-600">{slide.highlight}</span>{" "}
                  {slide.trail}
                </p>
                <p className="mt-6 max-w-lg text-justify hyphens-auto text-lg leading-relaxed text-muted">{slide.body}</p>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link
                    href="/book-a-consultation"
                    className="group inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-4 font-semibold text-white shadow-[0_14px_30px_-12px_rgb(0_0_0/0.5)] transition hover:bg-navy-700"
                  >
                    Get Started
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/our-services"
                    className="inline-flex items-center gap-2 rounded-full border border-navy-200 bg-white px-7 py-4 font-semibold text-navy-900 transition hover:border-navy-900"
                  >
                    Explore Services
                  </Link>
                </div>
                <div className="mt-10 flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {["01", "02", "03"].map((n) => (
                      <Image
                        key={n}
                        src={`/images/people/client-${n}.png`}
                        alt=""
                        width={44}
                        height={44}
                        className="size-11 rounded-full border-2 border-white object-cover shadow"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-tight text-muted">
                    <span className="block text-lg font-extrabold text-navy-950">12+</span>
                    Creating great opportunities
                  </p>
                </div>
              </div>

              <div className="relative mx-auto h-[380px] w-full max-w-[560px] sm:h-[520px] lg:h-[600px]">
                <div className="absolute inset-x-6 bottom-0 top-16 rounded-t-[200px] bg-gradient-to-b from-navy-100/70 to-navy-50/30" />
                <Image
                  src={slide.flag}
                  alt=""
                  width={slide.flagW}
                  height={slide.flagH}
                  priority={i === 0}
                  className="absolute bottom-0 -left-[8%] w-[720px] max-w-none sm:w-[880px] lg:w-[940px]"
                />
                <Image
                  src={slide.person}
                  alt=""
                  width={slide.personW}
                  height={slide.personH}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 520px, 90vw"
                  className={cx(
                    "absolute bottom-0 left-1/2 h-[95%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_30px_40px_rgb(0_0_0/0.25)]",
                    active && "animate-fade-up",
                  )}
                />
                <a
                  href={site.phoneHref}
                  className="absolute bottom-10 left-0 hidden animate-float items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-lift backdrop-blur sm:flex"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-600 text-white">
                    <Phone className="size-5" />
                  </span>
                  <span className="text-sm leading-tight">
                    <span className="block text-muted">Call For Consultation</span>
                    <span className="font-bold text-navy-950">{site.phone}</span>
                  </span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="container-x relative z-10 -mt-6 flex items-center justify-between gap-6 pb-8 lg:pointer-events-none lg:absolute lg:justify-start lg:inset-x-0 lg:bottom-6 lg:mt-0 lg:pb-0">
        <div className="pointer-events-auto flex gap-2" role="tablist" aria-label="Choose slide">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => go(i)}
              className={cx(
                "h-2.5 rounded-full transition-all",
                i === index ? "w-9 bg-brand-600" : "w-2.5 bg-navy-200 hover:bg-navy-300",
              )}
            />
          ))}
        </div>
        <div className="pointer-events-auto flex gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="grid size-11 place-items-center rounded-full border border-navy-100 bg-white text-navy-900 shadow-card transition hover:bg-navy-900 hover:text-white"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="grid size-11 place-items-center rounded-full border border-navy-100 bg-white text-navy-900 shadow-card transition hover:bg-navy-900 hover:text-white"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
