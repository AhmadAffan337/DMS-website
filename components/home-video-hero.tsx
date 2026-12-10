import Image from "next/image";
import Link from "next/link";
import { heroSlides } from "@/lib/data";
import { site } from "@/lib/site";
import { BackgroundVideo } from "./background-video";
import { ArrowRight, Phone } from "./icons";

const hero = heroSlides[0];

export function HomeVideoHero() {
  return (
    // Pulled up behind the see-through header: 80px navbar, plus the 40px contact bar from md up.
    <section className="relative isolate -mt-20 overflow-hidden bg-navy-950 pt-20 text-white md:-mt-30 md:pt-30">
      <BackgroundVideo src="/videos/home-hero.mp4" poster="/videos/home-hero-poster.jpg" priority />
      {/* Keeps the white navbar readable over bright sky in the footage. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-56 bg-gradient-to-b from-navy-950/75 to-transparent" />
      {/* Even tint on small screens; on desktop, darkest behind the text and lighter over the footage. */}
      <div className="absolute inset-0 -z-10 bg-navy-950/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy-950/90 lg:via-navy-950/55 lg:to-navy-950/15" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-950/60 to-transparent" />

      <h1 className="sr-only">{site.name} — U.S. immigration, visa and green card consultancy</h1>

      <div className="container-x relative flex min-h-[620px] items-center py-20 sm:min-h-[680px] lg:min-h-[740px]">
        <div className="max-w-2xl animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
            <span className="size-2 rounded-full bg-brand-600" />
            Digital Migration Services
          </p>
          <p className="mt-6 text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl xl:text-[4.25rem]">
            {hero.lead}{" "}
            <span className="font-serif font-normal italic tracking-normal text-brand-500">{hero.highlight}</span>{" "}
            {hero.trail}
          </p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy-100">{hero.body}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/book-a-consultation"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-4 font-semibold text-white shadow-[0_14px_30px_-12px_rgb(224_45_45/0.6)] transition hover:bg-brand-700"
            >
              Get Started
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/our-services"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-4 font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-navy-950"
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
            <p className="text-sm leading-tight text-navy-200">
              <span className="block text-lg font-extrabold text-white">12+</span>
              Creating great opportunities
            </p>
          </div>
        </div>

        <a
          href={site.phoneHref}
          className="absolute bottom-12 right-8 hidden animate-float items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-lift backdrop-blur lg:flex"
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
      <div className="h-1 bg-brand-600" />
    </section>
  );
}
