import Image from "next/image";
import Link from "next/link";
import { CountryCard, NewsCard, PricingCard, ServiceCard, TestimonialCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { HomeVideoHero } from "@/components/home-video-hero";
import { Award, Globe, Headset, Phone, Shield, Users, Zap } from "@/components/icons";
import { ButtonLink, Eyebrow, IconBadge, SectionHeading } from "@/components/ui";
import {
  aboutIntro,
  commitments,
  countries,
  homeFaqs,
  news,
  services,
  stats,
  testimonials,
  whyChoose,
} from "@/lib/data";
import { site } from "@/lib/site";

const commitmentIcons = [<Shield key="a" />, <Users key="b" />, <Award key="c" />];
const whyIcons = [<Globe key="a" />, <Shield key="b" />, <Zap key="c" />, <Headset key="d" />];

export default function Home() {
  return (
    <>
      <HomeVideoHero />

      {/* Tagline band */}
      <section className="relative overflow-hidden bg-navy-900">
        <div className="container-x flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
          <p className="text-center font-serif text-3xl italic text-white md:text-left sm:text-4xl">
            Elevate America, Goals Gratified…
          </p>
          <ul className="flex items-center gap-3" aria-label="Destinations">
            {["usa", "canada", "australia", "uk", "germany", "france", "japan"].map((c) => (
              <li key={c}>
                <Image
                  src={`/images/flags/${c}.jpg`}
                  alt={c}
                  width={44}
                  height={44}
                  className="size-10 rounded-full object-cover ring-2 ring-white/20 sm:size-11"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Commitment */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              align="left"
              eyebrow="We are committed"
              title="To providing you with the best immigration consultancy services"
            />
            <ButtonLink href="/book-a-consultation" variant="outline" className="self-start lg:self-auto">
              Get Started
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {commitments.map((c, i) => (
              <article
                key={c.title}
                className="group relative overflow-hidden rounded-3xl border border-line bg-white p-8 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="absolute right-6 top-5 font-serif text-6xl italic text-navy-50 transition group-hover:text-brand-50">
                  0{i + 1}
                </span>
                <IconBadge>{commitmentIcons[i]}</IconBadge>
                <h3 className="relative mt-6 text-xl font-bold">{c.title}</h3>
                <p className="relative mt-3 text-justify hyphens-auto leading-relaxed text-muted">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading eyebrow="Our services" title="Choose Your Required Services" />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/our-services" variant="navy">View All Services</ButtonLink>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section overflow-hidden">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-brand-50" />
            <div className="absolute -bottom-8 -right-4 h-56 w-56 rounded-[3rem] bg-navy-50" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift sm:mx-12">
              <Image
                src="/images/people/student.jpg"
                alt="A smiling international student with her luggage"
                fill
                sizes="(min-width: 1024px) 480px, 90vw"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute -right-2 top-10 rounded-2xl bg-white p-4 shadow-lift sm:right-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Served Client</p>
              <p className="text-lg font-extrabold text-navy-950">Successful</p>
              <div className="mt-2 flex -space-x-2">
                {["usa", "canada", "australia", "germany"].map((c) => (
                  <Image key={c} src={`/images/flags/${c}.jpg`} alt={c} width={32} height={32} className="size-8 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
            </div>
            <div className="absolute -left-2 bottom-12 rounded-2xl bg-navy-900 p-5 text-white shadow-lift sm:left-0">
              <p className="text-3xl font-extrabold">3 Countries</p>
              <p className="text-sm text-navy-200">We are serving for 2+ Years</p>
            </div>
          </div>

          <div>
            <Eyebrow>Digital Migration Services</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] sm:text-[2.6rem]">{aboutIntro.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{aboutIntro.body}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-sm font-bold uppercase tracking-wider text-brand-600">Mission</p>
                <p className="mt-2 text-justify hyphens-auto leading-relaxed text-ink">{aboutIntro.mission}</p>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-sm font-bold uppercase tracking-wider text-brand-600">Vision</p>
                <p className="mt-2 text-justify hyphens-auto leading-relaxed text-ink">{aboutIntro.vision}</p>
              </div>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ButtonLink href="/book-a-consultation">Get Started</ButtonLink>
              <a href={site.phoneHref} className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-full bg-navy-50 text-navy-900">
                  <Phone className="size-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm text-muted">Call For Consultation</span>
                  <span className="font-bold text-navy-950">{site.phone}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Countries */}
      <section className="section bg-surface">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading align="left" eyebrow="Country list" title="The Countries We Serve for Visa and Immigration" />
            <ButtonLink href="/country-list" variant="outline" className="self-start lg:self-auto">
              All Countries
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {countries.slice(0, 4).map((c) => (
              <CountryCard key={c.slug} name={c.name} flag={c.flag} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(82_82_82/0.45),transparent_60%)]" />
        <Image
          src="/images/misc/map-white.png"
          alt=""
          width={1104}
          height={611}
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[1300px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        />
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <div>
              <SectionHeading
                align="left"
                tone="dark"
                eyebrow="Why choose us"
                title="We ensure prompt services for visa & Immigration"
              />
              <div className="mt-10 flex items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.05] p-6">
                <div className="flex -space-x-3">
                  {["01", "02", "03"].map((n) => (
                    <Image key={n} src={`/images/people/client-${n}.png`} alt="" width={52} height={52} className="size-13 rounded-full border-2 border-navy-950 object-cover" />
                  ))}
                </div>
                <div>
                  <p className="text-2xl font-extrabold">12+</p>
                  <p className="text-sm text-navy-200">Creating Great opportunities</p>
                </div>
              </div>
              <p className="mt-6 font-serif text-2xl italic text-navy-100">We Help to Make your Dream a Reality</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {whyChoose.map((w, i) => (
                <article key={w.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition hover:bg-white/[0.08]">
                  <IconBadge tone="glass">{whyIcons[i]}</IconBadge>
                  <h3 className="mt-5 text-lg font-bold !text-white">{w.title}</h3>
                  <p className="mt-2 text-justify hyphens-auto leading-relaxed text-navy-200">{w.body}</p>
                </article>
              ))}
            </div>
          </div>
          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-navy-950 p-7 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{s.value}</span>
                  <span className="mt-2 block text-sm font-medium text-navy-200">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Frequently asked questions"
              title="Questions & Answer"
              intro="Find answers to common queries about our services, processes, and how we can support your journey."
            />
            <ButtonLink href="/faq" variant="navy" className="mt-8">View More FAQs</ButtonLink>
          </div>
          <FaqList items={homeFaqs} numbered />
        </div>
      </section>

      <CtaBand />

      {/* Pricing */}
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

      {/* Testimonials */}
      <section className="section overflow-hidden">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              align="left"
              eyebrow="Testimonials"
              title="What Our Clients Are Saying About Us"
              intro="Hear from individuals worldwide who achieved their dreams with Digital Migration Services."
            />
            <ButtonLink href="/testimonials" variant="outline" className="self-start lg:self-auto">
              All Testimonials
            </ButtonLink>
          </div>
        </div>
        <div className="container-x mt-14">
          <div className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 [scrollbar-width:thin] sm:-mx-8 sm:px-8">
            {testimonials.map((t) => (
              <div key={t.name} className="w-[85%] shrink-0 snap-start sm:w-[420px]">
                <TestimonialCard t={t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading eyebrow="Latest news" title="Our Latest News Gives great glimpse of International Education" />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {news.map((p) => (
              <NewsCard key={p.slug} post={p} />
            ))}
          </div>
          <p className="mt-12 text-center">
            <Link href="/contact-us" className="font-semibold text-navy-900 underline decoration-brand-600 decoration-2 underline-offset-4 hover:text-brand-600">
              Have a question? Contact our team
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
