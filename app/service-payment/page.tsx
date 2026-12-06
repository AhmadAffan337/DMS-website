import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check, Mail, Phone } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Make a Payment",
  description: "Pay for a consultation or other Digital Migration Services securely.",
};

const usMethods = [
  <>Pay Using Zelle. When paying, use either the phone number: <strong>(646) 712-8540</strong> or the email: <strong>{site.email}</strong></>,
  <>Wise Payment (Local and international).</>,
  <>Use CashApp (<strong>$DigitalMigration</strong>).</>,
  <>Online Wallets (PayPal, Stripe).</>,
];
const intlMethods = [
  <>Wise Payment (Local and international)</>,
  <>Use CashApp (<strong>$DigitalMigration</strong>).</>,
  <>Online Wallets (PayPal, Stripe).</>,
];

export default function PaymentPage() {
  return (
    <>
      <PageHero
        title="Make a Payment"
        intro="Welcome to our Service Payment page! Here, we’ve made it simple and secure for you to complete payments for our exceptional services. This page ensures a smooth and hassle-free transaction experience."
        crumbs={[{ label: "Make a Payment" }]}
      />

      <section className="section">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Ready to Proceed?</h2>
            <p className="mt-4 text-justify hyphens-auto [text-align-last:center] text-lg text-muted">
              Click any of the buttons below to complete your payment securely and start enjoying our premium services.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-7 md:grid-cols-2">
            {[
              {
                img: "/images/misc/pay-consultation.png",
                title: "Book Consultation Appointment",
                body: "With courage and hard work, you will strive for America’s glory.",
                cta: "Book Consultancy",
                href: "/book-a-consultation",
              },
              {
                img: "/images/misc/pay-service.png",
                title: "Payment for Other DMS Services",
                body: "Virtute et labore, altiora petes pro gloria Americae Foederatae.",
                cta: "Pay for a Service",
                href: site.wisePay,
              },
            ].map((c) => (
              <article key={c.title} className="flex flex-col items-center rounded-3xl border border-line bg-white p-8 text-center shadow-card">
                <Image src={c.img} alt="" width={500} height={500} className="size-40 rounded-2xl" />
                <h3 className="mt-6 text-xl font-bold">{c.title}</h3>
                <p className="mt-2 flex-1 text-justify hyphens-auto [text-align-last:center] font-serif text-lg italic text-muted">{c.body}</p>
                {c.href.startsWith("http") ? (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-navy-700">
                    {c.cta} <ArrowUpRight className="size-4" />
                  </a>
                ) : (
                  <ButtonLink href={c.href} className="mt-6">{c.cta}</ButtonLink>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold sm:text-4xl">How to Make a Payment</h2>
          </div>
          <ol className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
            {[
              <>Choose the service you wish to pay for, such as: <strong className="text-navy-950">Booking a Consultation Service</strong> or <strong className="text-navy-950">Payment of Other DMS Services</strong>.</>,
              <>Select your Preferred Payment Method from the options below.</>,
              <>Once payment is successful, you will receive a confirmation email or receipt instantly.</>,
            ].map((t, i) => (
              <li key={i} className="rounded-3xl border border-line bg-white p-7 shadow-card">
                <span className="grid size-10 place-items-center rounded-full bg-navy-900 font-bold text-white">{i + 1}</span>
                <p className="mt-4 text-justify hyphens-auto leading-relaxed text-muted">{t}</p>
              </li>
            ))}
          </ol>

          <div className="mx-auto mt-10 grid max-w-5xl gap-7 md:grid-cols-2">
            {[
              { title: "For US Residents", items: usMethods },
              { title: "For People Outside the United States", items: intlMethods },
            ].map((g) => (
              <div key={g.title} className="rounded-3xl bg-navy-900 p-8 text-white">
                <h3 className="text-xl font-bold !text-white">{g.title}</h3>
                <ul className="mt-5 space-y-3.5">
                  {g.items.map((it, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed text-navy-100 [&_strong]:text-white">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-600">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className="break-words text-justify hyphens-auto">{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="mx-auto max-w-3xl rounded-[2rem] border border-line p-8 text-center shadow-card sm:p-12">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Contact Us for Payment Assistance</h2>
            <p className="mt-3 text-justify hyphens-auto [text-align-last:center] text-muted">
              If you have any questions or face challenges during the payment process, don’t hesitate to reach out.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 rounded-full bg-navy-50 px-5 py-3 font-semibold text-navy-900 transition hover:bg-navy-100">
                <Mail className="size-4" /> {site.email}
              </a>
              <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-navy-50 px-5 py-3 font-semibold text-navy-900 transition hover:bg-navy-100">
                <Phone className="size-4" /> {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
