import type { Metadata } from "next";
import { TestimonialCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/ui";
import { testimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Hear from individuals worldwide who achieved their dreams with Digital Migration Services.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero title="Testimonials" crumbs={[{ label: "Testimonials" }]} />
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Clients Are Saying About Us"
            intro="Hear from individuals worldwide who achieved their dreams with Digital Migration Services."
          />
          <div className="mt-14 columns-1 gap-7 md:columns-2 lg:columns-3 [&>*]:mb-7 [&>*]:break-inside-avoid">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
