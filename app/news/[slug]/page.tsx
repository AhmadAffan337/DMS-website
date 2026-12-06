import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { NewsCard } from "@/components/cards";
import { Calendar, Check } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { getPost, news } from "@/lib/data";

export function generateStaticParams() {
  return news.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

const lead =
  "Our business consulting programs helps to break the performance of your business down into customers and product groups so you know exactly which customers or product groups are working and which ones aren’t you can make the changes needed to get the best results out of your business.";

async function Article({ params }: { params: PageProps<"/news/[slug]">["params"] }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = news.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero title={post.title} crumbs={[{ label: "Latest News" }, { label: post.category }]} />
      <article className="section">
        <div className="container-x max-w-4xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src={post.image} alt="" fill priority sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm font-semibold text-muted">
            <Calendar className="size-4" /> {post.date}
            <span className="ml-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-600">{post.category}</span>
          </p>
          <div className="prose-dms mt-6 text-justify hyphens-auto text-lg">
            <p>{lead}</p>
            <p>{lead}</p>
            <p>
              These are the concepts that shape our distinctive culture &amp; differentiate us from others. They capture the
              unique spirit of our Firm and guide the behaviors that enable us to deliver the promises we make to our clients
              and our people.
            </p>
          </div>
          <div className="my-10 rounded-3xl border border-line bg-surface p-8">
            <h2 className="text-2xl font-extrabold">Our Values</h2>
            <p className="mt-2 text-muted">Our culture comes to life through three core values:</p>
            <ul className="mt-5 space-y-3">
              {[
                "We seize opportunities to innovate and grow",
                "We are one firm with a shared sense of purpose",
                "We care about each other and the world around us",
              ].map((v) => (
                <li key={v} className="flex gap-3 font-medium text-ink">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {["inline-left", "inline-right"].map((n) => (
              <div key={n} className="relative aspect-[630/444] overflow-hidden rounded-3xl">
                <Image src={`/images/news/${n}.jpg`} alt="" fill sizes="(min-width: 640px) 440px, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="prose-dms mt-10 text-justify hyphens-auto text-lg">
            <p>
              We guide our clients through difficult issues, bringing our insight and judgment to each situation. Our innovative
              approaches create original solutions to our clients’ most complex domestic &amp; multi-jurisdictional deals and
              disputes.
            </p>
            <p>
              By thinking on behalf of our clients every day, we anticipate what they want, provide what they need &amp; build
              lasting relationships. These are the concepts that shape our distinctive culture and differentiate us from others.
            </p>
          </div>
          <div className="relative my-10 aspect-[1291/771] overflow-hidden rounded-[2rem]">
            <Image src="/images/news/inline-wide.jpg" alt="" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
          </div>
          <div className="prose-dms text-justify hyphens-auto text-lg">
            <p>
              Our clients every day we anticipate what they want, provide what they need &amp; build relationships. These are the
              concepts that shape our distinctive culture &amp; differentiate us from others.
            </p>
          </div>
        </div>
      </article>
      <section className="section bg-surface">
        <div className="container-x">
          <h2 className="text-2xl font-extrabold sm:text-3xl">More from our news</h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => <NewsCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}

export default function NewsPage(props: PageProps<"/news/[slug]">) {
  return (
    <Suspense fallback={<div className="h-[60vh] bg-navy-900" aria-hidden />}>
      <Article params={props.params} />
    </Suspense>
  );
}
