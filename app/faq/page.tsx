import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";
import { ContactForm } from "@/components/forms";
import { PageHero } from "@/components/page-hero";
import { faqGroups } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about EB-1A, EB-2 NIW, study, visa, business, career and refusal/inadmissibility services.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="FAQ"
        intro="Find answers to common queries about our services, processes, and how we can support your journey."
        crumbs={[{ label: "FAQ" }]}
      />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[260px_1fr]">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-muted">Topics</p>
            <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {faqGroups.map((g) => (
                <li key={g.title} className="shrink-0">
                  <a
                    href={`#${slug(g.title)}`}
                    className="block rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy-950 transition hover:border-navy-900 lg:rounded-xl lg:border-transparent lg:hover:border-transparent lg:hover:bg-surface lg:hover:text-brand-600"
                  >
                    {g.title.replace(" FAQs", "")}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16">
            {faqGroups.map((g) => (
              <div key={g.title} id={slug(g.title)} className="scroll-mt-28">
                <h2 className="mb-6 text-2xl font-extrabold sm:text-3xl">{g.title}</h2>
                <FaqList items={g.items} defaultOpen={null} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <div className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-white p-8 shadow-card sm:p-12">
            <h2 className="text-3xl font-extrabold">Want to ask more Questions?</h2>
            <p className="mt-3 text-muted">Send us your question and our team will get back to you.</p>
            <div className="mt-8">
              <ContactForm withSubject={false} submitLabel="Submit" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
