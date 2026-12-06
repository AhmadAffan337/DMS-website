import Image from "next/image";
import { site } from "@/lib/site";
import { Phone } from "./icons";
import { ButtonLink } from "./ui";

export function CtaBand() {
  return (
    <section className="container-x pb-20 sm:pb-28">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 sm:px-14 sm:py-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_100%_at_100%_0%,rgb(82_82_82/0.6),transparent_60%),radial-gradient(50%_90%_at_0%_100%,rgb(224_45_45/0.25),transparent_70%)]" />
        <Image
          src="/images/misc/map-white.png"
          alt=""
          width={1104}
          height={611}
          className="pointer-events-none absolute -right-20 -top-10 -z-10 w-[720px] max-w-none opacity-10"
        />
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight !text-white sm:text-4xl">Want to Talk to Experts?</h2>
            <p className="mt-4 max-w-lg text-justify hyphens-auto text-lg text-navy-100">
              Find answers to common queries about our services, processes, and how we can support your journey.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book-a-consultation" variant="white">Book Consultation Now</ButtonLink>
              <ButtonLink href="/faq" variant="ghost-light">View More FAQs</ButtonLink>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-navy-200">Or just give us a call</p>
            <a href={site.phoneHref} className="mt-3 flex items-center gap-3 text-2xl font-extrabold text-white sm:text-3xl">
              <span className="grid size-12 place-items-center rounded-full bg-brand-600"><Phone className="size-5" /></span>
              {site.phone}
            </a>
            <p className="mt-3 text-navy-200">The Support Centre is available 24/7</p>
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              {[
                { v: "75%", l: "Quickest Response" },
                { v: "95%", l: "Customer Satisfaction" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="text-3xl font-extrabold text-white">{s.v}</p>
                  <p className="text-sm text-navy-200">{s.l}</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-brand-500" style={{ width: s.v }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
