import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "./icons";

export function PageHero({
  title,
  intro,
  crumbs = [],
  videoSrc,
}: {
  title: string;
  intro?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  /** Optional looping background video (path under /public). */
  videoSrc?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      {videoSrc ? (
        <>
          <video
            className="pointer-events-none absolute inset-0 -z-10 size-full object-cover"
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/85 via-navy-900/60 to-navy-900/30" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_120%_at_85%_0%,rgb(82_82_82/0.55),transparent_60%),radial-gradient(40%_80%_at_0%_100%,rgb(224_45_45/0.22),transparent_70%)]" />
          <Image
            src="/images/misc/map-white.png"
            alt=""
            width={1104}
            height={611}
            priority
            className="pointer-events-none absolute -right-24 top-1/2 -z-10 w-[820px] max-w-none -translate-y-1/2 opacity-[0.12]"
          />
        </>
      )}
      <div className={`container-x ${videoSrc ? "py-24 sm:py-36" : "py-16 sm:py-24"}`}>
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-navy-200">
            <li><Link href="/" className="transition hover:text-white">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5 opacity-60" />
                {c.href ? (
                  <Link href={c.href} className="transition hover:text-white">{c.label}</Link>
                ) : (
                  <span className="text-white" aria-current="page">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] !text-white sm:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-justify hyphens-auto text-lg leading-relaxed text-navy-100">{intro}</p>}
      </div>
      <div className="h-1 bg-brand-600" />
    </section>
  );
}
