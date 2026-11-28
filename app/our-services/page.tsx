import type { Metadata } from "next";
import { PricingCard, ServiceCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/ui";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Immigration, study, visa, business, career, refusal/inadmissibility, coaching, consultations and ongoing support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        intro="From eligibility assessment to post-approval integration — choose the support that fits your journey."
        crumbs={[{ label: "Our Services" }]}
      />
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Our services" title="Choose Your Required Services" />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading eyebrow="Service pricing" title="Best Packages for Every One" />
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <PricingCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
      <div className="pt-20 sm:pt-28">
        <CtaBand />
      </div>
    </>
  );
}
