import type { Metadata } from "next";
import { CountryCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/ui";
import { countries } from "@/lib/data";

export const metadata: Metadata = {
  title: "Country List",
  description: "The countries we serve for visa & immigration.",
};

export default function CountryListPage() {
  return (
    <>
      <PageHero title="Country List" crumbs={[{ label: "Country List" }]} />
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Country list" title="The Countries We Serve for Visa and Immigration" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {countries.map((c) => (
              <CountryCard key={c.slug} name={c.name} flag={c.flag} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
