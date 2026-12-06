import type { Metadata } from "next";
import { ArrowUpRight, Chat, FileCheck, Upload } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Submit Petition Documents",
  description: "Checklist of documents to prepare before uploading to the DMS Petition Documents Submission Portal.",
};

type Group = { letter: string; title: string; items?: string[]; note?: string };

const groups: Group[] = [
  {
    letter: "A",
    title: "Identity Document",
    items: [
      "Copy of International Passport",
      "United States Visa Page",
      "Form I-94 and Travel History",
      "Birth Certificates",
      "Drivers License Card and/or Certificates",
      "Copy of Applicant’s Curriculum Vitae",
      "Travel History Document",
      "I-94 Information Form",
    ],
  },
  {
    letter: "B",
    title: "Advanced Degrees & Transcripts",
    items: ["PhD or Master’s or Undergraduate degree Certificates and or Higher National Diploma."],
  },
  { letter: "C", title: "Recommendation Letters from Experts (Optional)", note: "Discuss this with a Consultant" },
  {
    letter: "D",
    title: "Applicant Professional Profile",
    items: ["ResearchGate profile", "Google Scholar", "Other Evidences of Publications and Citations"],
  },
];

const evidence: Group[] = [
  {
    letter: "E",
    title: "Receipt of lesser nationally or internationally recognized prizes or awards for excellence in the field of endeavor",
    note: "Submit all Nationally recognized or internationally recognized awards.",
  },
  {
    letter: "F",
    title:
      "Membership in associations in the field for which classification is sought that require outstanding achievement of their members, as judged by recognized national or international experts in their disciplines or field",
    note: "Submit all Professional Membership certificates and Bylaws. Fellowship is encouraged.",
  },
  {
    letter: "G",
    title:
      "Published material about the person in professional or major trade publications or other major media relating to the person’s work in the field for which classification is sought. Such evidence must include the title, date, and author of the material, and any necessary translation",
    note: "Submit links and a very clean PDF copy of your media mention. This should have a title, journalist full names and date of Publication.",
  },
  {
    letter: "H",
    title:
      "The person’s participation, either individually or on a panel, as a judge of the work of others in the same or an allied field of specification for which classification is sought",
    note: "Submit all evidence that you have judged the works of others e.g. peer review invitation emails and actual proof you completed the reviews. Another example is participating in the judging panel to awarding a PhD dissertation.",
  },
  {
    letter: "I",
    title: "The person’s original scientific, scholarly, artistic, athletic, or business-related contributions of major significance in the field.",
    note: "Example: Patents, copyrights, trademarks etc. This include any original contributions you have done in your field of expertise.",
  },
  {
    letter: "J",
    title: "The person’s authorship of scholarly articles in the field, in professional or major trade publications or other major media.",
    note: "PDFs of all your publications. Provide a link to the publications also.",
  },
  {
    letter: "K",
    title: "The person has performed in a leading or critical role for organizations or establishments that have a distinguished reputation",
    items: [
      "Recommendation letters (Recommendation section)",
      "Evidences you have played a leading or critical role in organizations including job offers and other substantial proofs you have performed critical functions in your organization.",
    ],
  },
  {
    letter: "L",
    title: "The person has commanded a high salary, or other significantly high remuneration for services, in relation to others in the field",
    note: "Job offer letters, contracts, W-2, Tax returns, pay stubs etc.",
  },
  {
    letter: "M",
    title: "Display of the person’s work in the field at artistic exhibitions or showcases",
    note: "E.g. works of art, objects of manufacture, or athletic skill",
  },
  {
    letter: "N",
    title: "Commercial successes in the performing arts, as shown by box office receipts or record, cassette, compact disk, or video sales",
    note: "E.g. Recorded and released musical compilations or performed in theatrical, motion picture, or television productions. Your evidence must show that the volume of sales and box office receipts reflect your commercial success relative to others involved in similar pursuits in the performing arts.",
  },
  { letter: "O", title: "Any Other Supporting Documents that Strengthens your Profile." },
];

/** Rough rendered height of a card: padding plus title (larger, bold) and body text. */
function cardWeight(g: Group) {
  const items = g.items?.reduce((sum, it) => sum + it.length + 40, 0) ?? 0;
  return 180 + g.title.length * 1.5 + (g.note?.length ?? 0) + items;
}

/** Split cards into two in-order columns whose estimated heights are as close as possible. */
function splitBalanced(list: Group[]): [Group[], Group[]] {
  const weights = list.map(cardWeight);
  const total = weights.reduce((a, b) => a + b, 0);
  let best = 0;
  let bestDiff = Infinity;
  let acc = 0;
  for (let i = 0; i < list.length; i++) {
    acc += weights[i];
    const diff = Math.abs(total - 2 * acc);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i + 1;
    }
  }
  return [list.slice(0, best), list.slice(best)];
}

function GroupCard({ g, className = "" }: { g: Group; className?: string }) {
  return (
    <li className={`flex gap-5 rounded-3xl border border-line bg-white p-6 shadow-card sm:p-7 ${className}`}>
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-navy-900 text-lg font-extrabold text-white">{g.letter}</span>
      {/* When a card is stretched taller than its content (card A in the grid below),
          the item list grows and spreads its items so the card has no empty bottom. */}
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-[17px] font-bold leading-snug [text-wrap:pretty]">{g.title}</h3>
        {g.items && (
          <ul className="mt-3 flex flex-1 flex-col justify-between gap-2">
            {g.items.map((it) => (
              <li key={it} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                <FileCheck className="mt-0.5 size-4 shrink-0 text-brand-600" />
                {it}
              </li>
            ))}
          </ul>
        )}
        {g.note && <p className="mt-2 text-[15px] leading-relaxed text-muted">{g.note}</p>}
      </div>
    </li>
  );
}

export default function PetitionPage() {
  return (
    <>
      <PageHero
        title="Welcome to DMS Petition Documents Submission Portal"
        intro="Before you proceed, ensure you have the following documents handy."
        crumbs={[{ label: "Submit Petition Documents" }]}
      />
      <section className="section">
        <div className="container-x space-y-14">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Personal & professional documents</h2>
            {/* A (the long list) spans the full height of B, C and D stacked beside it. */}
            <ul className="mt-6 grid gap-5 md:grid-cols-2">
              {groups.map((g, i) => (
                <GroupCard key={g.letter} g={g} className={i === 0 ? "md:row-span-3" : ""} />
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Evidence for the Petition</h2>
            {/* Two independent stacks split where their content is roughly equal. The grid stretches
                both stacks to the same height and the last card in each grows to fill it, so the
                columns always end level without stretching every card. */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {splitBalanced(evidence).map((col, c) => (
                <ul key={c} className="flex flex-col gap-5">
                  {col.map((g, i) => (
                    <GroupCard key={g.letter} g={g} className={i === col.length - 1 ? "md:flex-1" : ""} />
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="container-x pb-20 sm:pb-28">
        <div className="rounded-[2rem] bg-navy-900 p-8 text-center text-white sm:p-14">
          <h2 className="mx-auto max-w-2xl text-2xl font-extrabold uppercase leading-snug !text-white sm:text-3xl">
            I have the above mentioned documents &amp; want to proceed
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={site.external.petitionUpload}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-navy-950 transition hover:bg-navy-100"
            >
              <Upload className="size-5" /> Start Uploading My Documents <ArrowUpRight className="size-4" />
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 font-semibold transition hover:bg-white/10"
            >
              <Chat className="size-5 text-[#25D366]" /> Need Help? Chat Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
