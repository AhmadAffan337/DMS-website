import type { Metadata } from "next";
import Link from "next/link";
import { BookingForm } from "@/components/forms";
import { Calendar, CreditCard, Headset, Phone } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: "Schedule a consultation with Digital Migration Services.",
};

const steps = [
  { icon: <Calendar />, title: "Pick a time", body: "Complete the form with your preferred appointment date and time." },
  { icon: <CreditCard />, title: "Pay the fee", body: "A $200 consultancy fee confirms your appointment." },
  { icon: <Headset />, title: "Meet an expert", body: "We assess your goals and outline the best pathway for you." },
];

export default function BookPage() {
  return (
    <>
      <PageHero title="Book a Consultation" crumbs={[{ label: "Book a Consultation" }]} />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-navy-900 p-8 text-white">
              <h2 className="text-2xl font-bold !text-white">Have any questions?</h2>
              <p className="mt-3 text-justify hyphens-auto text-navy-100">24/7 customer support, we are always ready to answer all your questions</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact-us" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy-950 transition hover:bg-navy-100">
                  Ask Here
                </Link>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition hover:bg-white/10">
                  <Phone className="size-4" /> {site.phone}
                </a>
              </div>
            </div>
            <ol className="space-y-3">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-card">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 [&>svg]:size-5">{s.icon}</span>
                  <div>
                    <p className="font-bold text-navy-950">{i + 1}. {s.title}</p>
                    <p className="mt-1 text-justify hyphens-auto text-sm leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
          <div className="rounded-[2rem] border border-line bg-white p-7 shadow-card sm:p-12">
            <h2 className="text-2xl font-extrabold leading-snug sm:text-3xl">
              Kindly Complete the Consultation Form below to Schedule your Appointment
            </h2>
            <div className="mt-8">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
