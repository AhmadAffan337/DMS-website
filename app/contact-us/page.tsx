import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/forms";
import { Chat, Mail, MapPin, Phone } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Email ${site.email} or call ${site.phone}. Offices in Albany and Ithaca, New York.`,
};

const cards = [
  {
    image: "/images/misc/contact-1.jpg",
    icon: <Mail />,
    title: "Send Us Mail",
    lines: [
      <a key="e" href={`mailto:${site.email}`} className="break-all font-semibold text-navy-950 hover:text-brand-600">{site.email}</a>,
      <span key="a">Physical: 418 Broadway STE N, Albany, NY</span>,
      <span key="p">Postal Code: 12207</span>,
    ],
  },
  {
    image: "/images/misc/contact-2.jpg",
    icon: <Phone />,
    title: "Call Us Anytime",
    lines: [
      <a key="p" href={site.phoneHref} className="text-lg font-bold text-navy-950 hover:text-brand-600">{site.phone}</a>,
      <span key="s">The Support Centre is available 24/7</span>,
    ],
  },
  {
    image: "/images/misc/contact-3.jpg",
    icon: <MapPin />,
    title: "Visit Our Office",
    lines: [<span key="o">{site.officeAddress}</span>],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" intro="We’re here to help — reach out any time." crumbs={[{ label: "Contact Us" }]} />

      <section className="section">
        <div className="container-x grid gap-7 md:grid-cols-3">
          {cards.map((c) => (
            <article key={c.title} className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
              <div className="relative aspect-[16/9]">
                <Image src={c.image} alt="" fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
                <span className="absolute -bottom-6 left-7 grid size-12 place-items-center rounded-2xl bg-brand-600 text-white shadow-lift [&>svg]:size-6">
                  {c.icon}
                </span>
              </div>
              <div className="p-7 pt-10">
                <h2 className="text-xl font-bold">{c.title}</h2>
                <div className="mt-3 flex flex-col gap-1.5 text-muted">{c.lines}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-5">
            {[
              { title: "Join Our EB1A NIW Group Chat", label: "Join Our EB1A NIW WhatsApp Group Chat", href: site.whatsappGroups.eb1a },
              { title: "Join Our EB2 NIW Group Chat", label: "Join Our EB2 NIW WhatsApp Group Chat", href: site.whatsappGroups.eb2 },
            ].map((g) => (
              <div key={g.title} className="rounded-3xl bg-navy-900 p-8 text-white">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#25D366] text-white [&>svg]:size-6"><Chat /></span>
                <h2 className="mt-5 text-2xl font-bold !text-white">{g.title}</h2>
                <a
                  href={g.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition hover:bg-navy-50"
                >
                  {g.label}
                </a>
              </div>
            ))}
          </div>
          <div className="rounded-[2rem] border border-line bg-white p-8 shadow-card sm:p-12">
            <h2 className="text-3xl font-extrabold">Drop Us A Line</h2>
            <p className="mt-3 text-justify hyphens-auto text-muted">Tell us about your goals and we’ll be in touch.</p>
            <div className="mt-8">
              <ContactForm submitLabel="Contact Us" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
