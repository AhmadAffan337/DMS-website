"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { ArrowRight, Check, ChevronDown } from "./icons";

/**
 * There is no backend yet, so submissions open the visitor's email client with a
 * pre-filled message to the DMS inbox. Swap `send` for a Server Action / API route
 * when one is available.
 */
function send(subject: string, fields: Record<string, string>) {
  const body = Object.entries(fields)
    .filter(([, v]) => v.trim())
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function read(form: HTMLFormElement) {
  return Object.fromEntries(
    Array.from(new FormData(form).entries()).map(([k, v]) => [k, String(v)]),
  ) as Record<string, string>;
}

function Sent({ children }: { children: React.ReactNode }) {
  return (
    <div role="status" className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
        <Check className="size-3.5" strokeWidth={3} />
      </span>
      <div>{children}</div>
    </div>
  );
}

export function ContactForm({ withSubject = true, submitLabel = "Send Message" }: { withSubject?: boolean; submitLabel?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = read(e.currentTarget);
    send(d.subject || "Website enquiry", {
      Name: d.name,
      Phone: d.phone,
      Email: d.email,
      Message: d.message,
    });
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="c-name" className="label">Your Name *</label>
        <input id="c-name" name="name" required autoComplete="name" className="field" placeholder="Full name" />
      </div>
      <div>
        <label htmlFor="c-phone" className="label">Phone</label>
        <input id="c-phone" name="phone" type="tel" autoComplete="tel" className="field" placeholder="+1 (000) 000-0000" />
      </div>
      <div className={withSubject ? "" : "sm:col-span-2"}>
        <label htmlFor="c-email" className="label">Email *</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" className="field" placeholder="you@example.com" />
      </div>
      {withSubject && (
        <div>
          <label htmlFor="c-subject" className="label">Subject</label>
          <input id="c-subject" name="subject" className="field" placeholder="How can we help?" />
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="label">Message *</label>
        <textarea id="c-message" name="message" required rows={5} className="field resize-y" placeholder="Tell us a little about your goals…" />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2">
        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-4 font-semibold text-white shadow-[0_14px_30px_-12px_rgb(224_45_45/0.8)] transition hover:bg-brand-700 sm:w-auto sm:self-start"
        >
          {submitLabel}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        {sent && (
          <Sent>
            Your email app should now be open with your message. If it didn&apos;t open, write to us at{" "}
            <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
          </Sent>
        )}
      </div>
    </form>
  );
}

const consultationServices = [
  "EB2 NIW Green Card",
  "EB1A Green Card",
  "Immigration",
  "Study Abroad",
  "VISA",
  "Business",
  "Work/Career",
  "Refusal/In Admissibility",
  "Int'l Students Coaching",
  "Tailored Consultancy",
  "Dedicated Support",
  "Other",
];

export function BookingForm() {
  const [service, setService] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = read(e.currentTarget);
    send(`Consultation request – ${d.firstName} ${d.lastName}`, {
      "First Name": d.firstName,
      "Last Name": d.lastName,
      Email: d.email,
      Phone: d.phone,
      "Country of Residence": d.country,
      "Preferred Date": d.date,
      "Preferred Time": d.time,
      Service: d.service === "Other" ? `Other – ${d.otherService ?? ""}` : d.service,
      Message: d.message,
    });
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="b-first" className="label">First Name *</label>
        <input id="b-first" name="firstName" required autoComplete="given-name" className="field" />
      </div>
      <div>
        <label htmlFor="b-last" className="label">Last Name *</label>
        <input id="b-last" name="lastName" required autoComplete="family-name" className="field" />
      </div>
      <div>
        <label htmlFor="b-email" className="label">Email *</label>
        <input id="b-email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <div>
        <label htmlFor="b-phone" className="label">Phone *</label>
        <input id="b-phone" name="phone" type="tel" required autoComplete="tel" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="b-country" className="label">Current Country of Residence *</label>
        <input id="b-country" name="country" required autoComplete="country-name" className="field" />
      </div>
      <fieldset className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
        <legend className="label">Appointment Date &amp; Time *</legend>
        <div>
          <label htmlFor="b-date" className="sr-only">Date</label>
          <input id="b-date" name="date" type="date" required className="field" />
        </div>
        <div>
          <label htmlFor="b-time" className="sr-only">Time</label>
          <input id="b-time" name="time" type="time" required className="field" />
        </div>
      </fieldset>
      <div className={service === "Other" ? "" : "sm:col-span-2"}>
        <label htmlFor="b-service" className="label">Select Your Service of Interest *</label>
        <div className="relative">
          <select
            id="b-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="field appearance-none pr-11"
          >
            <option value="" disabled>Select Services</option>
            {consultationServices.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-navy-900" />
        </div>
      </div>
      {service === "Other" && (
        <div>
          <label htmlFor="b-other" className="label">Other Service *</label>
          <input id="b-other" name="otherService" required className="field" />
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="b-message" className="label">Add Comment / Message for us</label>
        <textarea id="b-message" name="message" rows={4} className="field resize-y" />
      </div>
      <div className="rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm font-semibold text-brand-700 sm:col-span-2">
        Keep in mind that you will be required to pay $200 consultancy fee.
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2">
        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-4 font-semibold text-white shadow-[0_14px_30px_-12px_rgb(224_45_45/0.8)] transition hover:bg-brand-700 sm:w-auto sm:self-start"
        >
          Request Appointment
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        {sent && (
          <Sent>
            Your email app should now be open with your booking details. Next step:{" "}
            <Link href="/service-payment" className="font-semibold underline">
              Proceed to Pay $200 Consultation Fee
            </Link>
            .
          </Sent>
        )}
      </div>
    </form>
  );
}
