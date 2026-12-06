import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CtaBand } from "@/components/cta-band";
import { ArrowRight, Check, CreditCard, Phone } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { getService, services } from "@/lib/data";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/service/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getService(slug);
  return service ? { title: service.title, description: service.summary } : {};
}

async function ServiceDetail({ params }: { params: PageProps<"/service/[slug]">["params"] }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        title={service.title}
        intro={service.summary}
        crumbs={[{ label: "Our Services", href: "/our-services" }, { label: service.title }]}
      />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] shadow-lift">
              <Image src={service.image} alt="" fill priority sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" />
            </div>
            <div className="mt-12">
              <Eyebrow>{service.category}</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">What’s included</h2>
              <p className="mt-5 text-justify hyphens-auto text-lg leading-relaxed text-muted">{service.summary}</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {service.features.map((f) => (
                  <li key={f} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                      <Check className="size-4" strokeWidth={3} />
                    </span>
                    <span className="text-justify hyphens-auto leading-relaxed text-ink">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-navy-900 p-8 text-white shadow-lift">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-navy-200">Service fee</p>
              {service.price ? (
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="text-5xl font-extrabold tracking-tight">{service.price}</span>
                  <span className="text-navy-200">Per Attempt</span>
                </p>
              ) : (
                <p className="mt-2 text-3xl font-extrabold">Contact for pricing</p>
              )}
              <div className="mt-8 space-y-3">
                <ButtonLink href="/book-a-consultation" variant="white" className="w-full">Get Started</ButtonLink>
                <ButtonLink href="/service-payment" variant="ghost-light" arrow={false} className="w-full">
                  <CreditCard className="size-4" /> Make Payment
                </ButtonLink>
              </div>
              <a href={site.phoneHref} className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <span className="grid size-11 place-items-center rounded-full bg-white/10"><Phone className="size-5" /></span>
                <span className="leading-tight">
                  <span className="block text-sm text-navy-200">Call For Consultation</span>
                  <span className="font-bold">{site.phone}</span>
                </span>
              </a>
            </div>
            <nav aria-label="Other services" className="rounded-3xl border border-line bg-white p-3 shadow-card">
              <p className="px-4 pb-2 pt-3 text-sm font-bold uppercase tracking-[0.16em] text-muted">Other services</p>
              {others.map((s) => (
                <Link
                  key={s.slug}
                  href={`/service/${s.slug}`}
                  className="group flex items-center justify-between rounded-xl px-4 py-3 font-semibold text-navy-950 transition hover:bg-surface hover:text-brand-600"
                >
                  {s.title}
                  <ArrowRight className="size-4 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      </section>
    </>
  );
}

function DetailSkeleton() {
  return (
    <div aria-hidden>
      <div className="h-72 bg-navy-900" />
      <div className="container-x grid gap-12 py-20 lg:grid-cols-[1.6fr_1fr]">
        <div className="aspect-[16/9] animate-pulse rounded-[2rem] bg-surface" />
        <div className="h-96 animate-pulse rounded-3xl bg-surface" />
      </div>
    </div>
  );
}

export default function ServicePage(props: PageProps<"/service/[slug]">) {
  return (
    <>
      <Suspense fallback={<DetailSkeleton />}>
        <ServiceDetail params={props.params} />
      </Suspense>
      <CtaBand />
    </>
  );
}
