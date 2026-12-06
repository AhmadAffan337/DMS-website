import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { Award, Check, Globe, Shield } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { ButtonLink, Eyebrow, IconBadge, SectionHeading } from "@/components/ui";
import { aboutIntro, aboutReasons, processSteps, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Digital Migration Services bridges the gap between exceptional individuals worldwide and opportunities in the United States.",
};

const reasonIcons = [<Award key="a" />, <Shield key="b" />, <Globe key="c" />];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        intro="We Help Make your Dream a Reality!"
        crumbs={[{ label: "About Us" }]}
      />

      <section className="section">
        <div className="container-x grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div>
            <Eyebrow>About us</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] sm:text-[2.6rem]">We Help Make your Dream a Reality!</h2>
            <div className="prose-dms mt-6 text-justify hyphens-auto text-lg">
              <p>
                At Digital Migration Services, we believe in the transformative power of global talent and its ability to drive
                innovation, cultural diversity, and economic growth. Our mission is to bridge the gap between exceptional
                individuals worldwide and the wealth of opportunities available in the United States.
              </p>
              <p>
                Founded with a passion for empowering dreamers, entrepreneurs, and professionals, Digital Migration Services
                specializes in simplifying the complexities of U.S. immigration. We are dedicated to supporting individuals
                pursuing EB-1A and EB-2 NIW green card programs, offering a personalized, end-to-end approach that goes beyond
                the application process.
              </p>
              <p>
                We pride ourselves on being more than just an immigration consultancy. We are your trusted partner, committed to
                ensuring a seamless transition into life in the United States. From securing your green card to integrating you
                into your new community and supporting entrepreneurial endeavors, we are here to make your journey one of
                success and lasting impact.
              </p>
              <p>
                At our core, we believe that everyone deserves the opportunity to thrive and contribute to the greater
                good—regardless of where they come from. Let us help you unlock your potential and turn your aspirations into
                reality.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem] shadow-lift">
              <Image
                src="/images/people/consultant.jpg"
                alt="A friendly Digital Migration Services consultant"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative -mt-16 ml-auto w-[62%] overflow-hidden rounded-[1.5rem] border-8 border-white shadow-lift">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/people/student.jpg"
                  alt="An international student ready to travel"
                  fill
                  sizes="340px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="absolute bottom-10 left-0 rounded-2xl bg-navy-900 p-5 text-white shadow-lift">
              <p className="text-3xl font-extrabold">10 Countries</p>
              <p className="text-sm text-navy-200">We are serving for 2+ Years</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Company background</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">Company Background</h2>
            <div className="prose-dms mt-6 text-justify hyphens-auto">
              <p>
                Digital Migration Services was founded on the principle of creating meaningful pathways for talented individuals
                to achieve their dreams in the United States.
              </p>
              <p>
                With a team of experts in immigration law, international relations, and business management, we bring a unique
                blend of skills to every client’s journey.
              </p>
              <p>
                Our expertise lies in navigating the complexities of EB-1A and EB-2 NIW green card programs, leveraging years of
                experience and a deep understanding of U.S. immigration policies. Collaborating with top-tier New York-based
                immigration law firms, we ensure our clients receive accurate, up-to-date legal advice and comprehensive support
                throughout the process.
              </p>
            </div>
          </div>
          <div className="prose-dms text-justify hyphens-auto lg:pt-16">
            <p>
              But our work doesn’t stop there. At Digital Migration Services, we understand that true success extends beyond the
              green card. That’s why we offer services to help clients integrate seamlessly into their new lives, whether it’s
              finding housing, securing financial stability, or launching a business. For entrepreneurs, our business consulting
              services provide essential guidance for establishing and scaling successful ventures in the U.S.
            </p>
            <p>
              Our collective background spanning law, business, and international relations—enables us to provide unparalleled
              service tailored to your needs. Whether you are a professional seeking career opportunities, an entrepreneur
              looking to establish a business, or an individual overcoming immigration challenges, we are here to support you at
              every step.
            </p>
            <p className="!text-navy-950 font-semibold">
              Digital Migration Services is more than a consultancy—it’s a partner in building your future. Let us help you make
              your vision a reality.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>Digital Migration Services</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] sm:text-[2.6rem]">{aboutIntro.title}</h2>
            <p className="mt-6 text-justify hyphens-auto text-lg leading-relaxed text-muted">{aboutIntro.body}</p>
            <ul className="mt-8 space-y-4">
              {[
                ["Mission", aboutIntro.mission],
                ["Vision", aboutIntro.vision],
              ].map(([k, v]) => (
                <li key={k} className="flex gap-4">
                  <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <p className="text-justify hyphens-auto leading-relaxed text-ink"><strong className="text-navy-950">{k}:</strong> {v}</p>
                </li>
              ))}
            </ul>
            <ButtonLink href="/book-a-consultation" className="mt-9">Get Started</ButtonLink>
          </div>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy-900 p-8 sm:p-10">
            <Image src="/images/misc/map-white.png" alt="" width={1104} height={611} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10" />
            <Image src="/images/misc/salute.png" alt="" width={667} height={374} className="mx-auto w-full max-w-md" />
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/[0.06] p-5 text-center ring-1 ring-white/10">
                  <dd className="text-3xl font-extrabold text-white">{s.value}</dd>
                  <dt className="mt-1 text-sm text-navy-200">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading eyebrow="Why choose us" title="Reasons To Choose Us" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {aboutReasons.map((r, i) => (
              <article key={r.title} className="rounded-3xl border border-line bg-white p-8 shadow-card">
                <IconBadge>{reasonIcons[i]}</IconBadge>
                <h3 className="mt-6 text-xl font-bold">{r.title}</h3>
                <p className="mt-3 text-justify hyphens-auto leading-relaxed text-muted">{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Work process" title="How we do our visa & Immigration processing" />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-[4.5rem] hidden border-t-2 border-dashed border-navy-100 md:block" aria-hidden />
            {processSteps.map((p, i) => (
              <li key={p.title} className="relative text-center">
                <div className="relative mx-auto size-36">
                  <Image src={p.image} alt="" width={270} height={270} className="size-36 rounded-full object-cover ring-8 ring-surface" />
                  <span className="absolute -right-1 top-2 grid size-10 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white ring-4 ring-white">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-7 text-xl font-bold">{p.title}</h3>
                <p className="mx-auto mt-3 max-w-sm text-justify hyphens-auto [text-align-last:center] leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
