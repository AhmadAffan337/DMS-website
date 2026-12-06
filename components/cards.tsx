import Image from "next/image";
import Link from "next/link";
import { visaTypes, type NewsPost, type Service, type Testimonial } from "@/lib/data";
import { ArrowRight, ArrowUpRight, Calendar, Check, Globe, Quote, Star } from "./icons";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/service/${service.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent" />
        <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-900">
          {service.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-xl font-bold">{service.title}</h3>
        <p className="mt-3 flex-1 text-justify hyphens-auto leading-relaxed text-muted">{service.summary}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-600">
          View More
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function PricingCard({ service, featured = false }: { service: Service; featured?: boolean }) {
  return (
    <article
      className={
        "relative flex flex-col rounded-3xl p-7 transition duration-300 " +
        (featured
          ? "bg-navy-900 text-white shadow-lift ring-1 ring-navy-800"
          : "border border-line bg-white shadow-card hover:shadow-lift")
      }
    >
      <div className="flex items-start gap-4">
        <Image src={service.image} alt="" width={64} height={64} className="size-16 rounded-2xl object-cover" />
        <div>
          <p className={"text-xs font-bold uppercase tracking-wider " + (featured ? "text-brand-100" : "text-brand-600")}>
            {service.category}
          </p>
          <h3 className={"mt-1 text-xl font-bold " + (featured ? "!text-white" : "")}>{service.title}</h3>
        </div>
      </div>
      <div className={"mt-6 border-b pb-6 " + (featured ? "border-white/10" : "border-line")}>
        {service.price ? (
          <p className="flex items-baseline gap-2">
            <span className={"text-4xl font-extrabold tracking-tight " + (featured ? "text-white" : "text-navy-950")}>
              {service.price}
            </span>
            <span className={featured ? "text-navy-200" : "text-muted"}>Per Attempt</span>
          </p>
        ) : (
          <p className={"text-2xl font-extrabold " + (featured ? "text-white" : "text-navy-950")}>Contact for pricing</p>
        )}
      </div>
      <ul className="mt-6 flex-1 space-y-3.5">
        {service.features.map((f) => (
          <li key={f} className={"flex gap-3 text-[15px] leading-snug " + (featured ? "text-navy-100" : "text-muted")}>
            <span
              className={
                "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full " +
                (featured ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600")
              }
            >
              <Check className="size-3" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <Link
        href={`/service/${service.slug}`}
        className={
          "mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition " +
          (featured ? "bg-white text-navy-950 hover:bg-navy-100" : "bg-navy-50 text-navy-900 hover:bg-navy-900 hover:text-white")
        }
      >
        Get Started <ArrowRight className="size-4" />
      </Link>
    </article>
  );
}

export function CountryCard({ name, flag }: { name: string; flag?: string }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-center gap-4">
        {flag ? (
          <Image
            src={flag}
            alt={`${name} flag`}
            width={56}
            height={56}
            className="size-14 rounded-full object-cover ring-4 ring-surface"
          />
        ) : (
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-600 text-white ring-4 ring-surface">
            <Globe className="size-7" />
          </span>
        )}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-600">Visa Service</p>
          <h3 className="text-xl font-bold">{name}</h3>
        </div>
      </div>
      <p className="mt-5 text-sm font-semibold text-navy-950">
        {flag ? `Visa & Immigration Services To ${name}` : "Visa & Immigration Services Worldwide"}
      </p>
      <ul className="mt-3 flex-1 space-y-2">
        {visaTypes.map((v) => (
          <li key={v} className="flex items-center gap-2.5 text-[15px] text-muted">
            <Check className="size-4 text-brand-600" strokeWidth={2.4} />
            {v}
          </li>
        ))}
      </ul>
      <Link
        href="/contact-us"
        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition hover:text-brand-600"
      >
        Contact Us <ArrowUpRight className="size-4" />
      </Link>
    </article>
  );
}

export function Rating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`Rated ${value} out of 5`}>
      <span className="flex text-amber-400">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className="size-4" />
        ))}
      </span>
      <span className="text-sm font-bold text-navy-950">{value}</span>
    </span>
  );
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-8 shadow-card">
      <Quote className="size-9 text-brand-600/20" />
      <blockquote className="mt-4 flex-1 text-justify hyphens-auto text-[17px] leading-relaxed text-ink">“{t.quote}”</blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6">
        <Image src={t.avatar} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
        <div className="flex-1">
          <p className="font-bold text-navy-950">{t.name}</p>
          <p className="text-sm text-muted">{t.country}</p>
        </div>
        <Rating value={t.rating} />
      </figcaption>
    </figure>
  );
}

export function NewsCard({ post }: { post: NewsPost }) {
  return (
    <Link
      href={`/news/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-sm text-muted">
          <Calendar className="size-4" /> {post.date}
        </p>
        <h3 className="mt-3 flex-1 text-lg font-bold leading-snug transition group-hover:text-brand-600">{post.title}</h3>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-600">
          Read article <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
