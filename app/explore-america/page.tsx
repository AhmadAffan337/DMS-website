import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { Award, Compass, Globe, MapPin } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Xplore America",
  description: "Your ultimate guide to the most breathtaking and inspiring destinations across the United States.",
};

const sections = [
  {
    icon: <Globe />,
    title: "National Parks: Nature’s Masterpieces",
    intro:
      "Experience the grandeur of America’s great outdoors by exploring its renowned national parks. Whether you’re an adventure seeker or a nature enthusiast, these parks offer endless opportunities to connect with nature:",
    items: [
      ["Grand Canyon National Park", "Marvel at the awe-inspiring vistas carved by the Colorado River."],
      ["Yellowstone National Park", "Witness geysers, hot springs, and diverse wildlife in the world’s first national park."],
      ["Yosemite National Park", "Stand in awe of granite cliffs, waterfalls, and ancient sequoias."],
    ],
  },
  {
    icon: <Award />,
    title: "Universities: Centers of Excellence",
    intro: "Explore the United States’ prestigious educational institutions that inspire innovation and excellence:",
    items: [
      ["University of California", "Known for its rich history and cutting-edge research, UC Berkeley is a must-visit for academic and architectural enthusiasts."],
      ["Harvard University", "Stroll through the historic campus of America’s oldest university in Cambridge, Massachusetts."],
      ["Stanford University", "Located in Silicon Valley, this university is a symbol of innovation and creativity."],
    ],
  },
  {
    icon: <MapPin />,
    title: "Iconic Cities and Cultural Hubs",
    intro: "Immerse yourself in the culture, history, and entertainment of America’s vibrant cities:",
    items: [
      ["New York City", "Experience the hustle and bustle of the Big Apple, home to Times Square, Central Park, and Broadway."],
      ["Los Angeles", "Discover the glamour of Hollywood, sunny beaches, and world-class museums."],
      ["Chicago", "Admire the stunning architecture and indulge in deep-dish pizza."],
    ],
  },
  {
    icon: <Compass />,
    title: "Hidden Gems and Unique Attractions",
    intro: "Don’t miss these lesser-known destinations that capture the heart of America:",
    items: [
      ["Savannah, Georgia", "Wander through charming cobblestone streets and historic squares."],
      ["Sedona, Arizona", "Be captivated by the red rock formations and spiritual energy of this desert town."],
      ["Bar Harbor, Maine", "Enjoy the coastal charm and explore the nearby Acadia National Park."],
    ],
  },
];

// Each destination's photo lives at /images/xplore-america/<slug>.jpg, named after its title.
const imageFor = (name: string) =>
  `/images/xplore-america/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.jpg`;

export default function ExploreAmericaPage() {
  return (
    <>
      <PageHero
        title="Xplore America"
        crumbs={[{ label: "Xplore America" }]}
        videoSrc="/videos/xplore-america.mp4"
      />

      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Eyebrow>Xplore America</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">Discover the Beauty of the United States</h2>
            <p className="mt-6 text-justify hyphens-auto text-lg leading-relaxed text-muted">
              Welcome to America, this is your ultimate guide to uncovering the most breathtaking and inspiring destinations
              across the United States. From majestic natural wonders to iconic landmarks and vibrant cultural hubs, America
              has something for every traveler.
            </p>
          </div>
          <div className="relative mx-auto aspect-[2/3] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-lift">
            <Image src="/images/misc/usa-tall.jpg" alt="The flag of the United States" fill sizes="384px" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x space-y-8">
          {sections.map((s, i) => (
            <article key={s.title} className="grid gap-8 rounded-[2rem] border border-line bg-white p-8 shadow-card sm:p-10">
              <div>
                <span className="font-serif text-5xl italic text-brand-600/30">0{i + 1}</span>
                <h3 className="mt-2 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-3 max-w-3xl text-justify hyphens-auto leading-relaxed text-muted">{s.intro}</p>
              </div>
              <ul className="grid gap-4 lg:grid-cols-3">
                {s.items.map(([name, body]) => (
                  <li key={name} className="group overflow-hidden rounded-2xl bg-surface">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={imageFor(name)}
                        alt={name}
                        fill
                        sizes="(min-width: 1024px) 360px, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-xl bg-navy-900 text-white shadow-card [&>svg]:size-5">{s.icon}</span>
                    </div>
                    <div className="p-5">
                      <p className="font-bold text-navy-950">{name}</p>
                      <p className="mt-1.5 text-justify hyphens-auto text-sm leading-relaxed text-muted">{body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Plan Your Adventure</h2>
          <p className="mt-4 text-justify hyphens-auto [text-align-last:center] text-lg leading-relaxed text-muted">
            America is a land of endless possibilities. Whether you’re planning a cross-country road trip or seeking out a
            specific destination, we are here to guide you every step of the way.
          </p>
          <ButtonLink href="/contact-us" className="mt-8">Talk to Us</ButtonLink>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
