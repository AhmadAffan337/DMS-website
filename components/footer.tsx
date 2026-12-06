import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/data";
import { mainNav, moreNav, site } from "@/lib/site";
import { ArrowUpRight, Chat, Mail, MapPin, Phone } from "./icons";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100">
      <Image
        src="/images/misc/map-white.png"
        alt=""
        width={1104}
        height={611}
        className="pointer-events-none absolute -right-40 top-10 w-[900px] max-w-none opacity-[0.06]"
      />
      <div className="container-x relative grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="inline-block rounded-2xl bg-white px-4 py-3">
            <Image src="/images/logo.png" alt={site.name} width={330} height={138} className="h-14 w-auto" />
          </div>
          <p className="mt-6 max-w-sm text-justify hyphens-auto leading-relaxed text-navy-200">
            Bridging the gap between global talent and U.S. opportunities, with end-to-end support for
            EB-1A and EB-2 NIW green card programs.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={site.whatsappGroups.eb1a}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Chat className="size-4 text-[#25D366]" /> EB1A NIW Group
            </a>
            <a
              href={site.whatsappGroups.eb2}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Chat className="size-4 text-[#25D366]" /> EB2 NIW Group
            </a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] !text-white">Company</h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {mainNav.slice(1).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-white">{l.label}</Link>
              </li>
            ))}
            <li><Link href="/book-a-consultation" className="transition hover:text-white">Book Consultation</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] !text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/service/${s.slug}`} className="transition hover:text-white">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] !text-white">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-[15px]">
            <li>
              <a href={site.phoneHref} className="flex gap-3 transition hover:text-white">
                <Phone className="mt-0.5 size-5 shrink-0 text-brand-500" />
                <span><span className="block font-semibold text-white">{site.phone}</span>Support available 24/7</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 break-all transition hover:text-white">
                <Mail className="mt-0.5 size-5 shrink-0 text-brand-500" />
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-brand-500" />
              <span>{site.mailingAddress}</span>
            </li>
          </ul>
          <ul className="mt-6 space-y-2 text-sm">
            {moreNav.filter((l) => l.external).map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-navy-200 transition hover:text-white">
                  {l.label} <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-sm text-navy-300 sm:flex-row">
          <p>© <CopyrightYear /> {site.name}. All rights reserved.</p>
          <p className="font-serif text-base italic text-navy-200">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
