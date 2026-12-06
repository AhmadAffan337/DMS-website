import type { Faq } from "@/lib/data";
import { Plus } from "./icons";

export function FaqList({ items, numbered = false, defaultOpen = 0 }: { items: Faq[]; numbered?: boolean; defaultOpen?: number | null }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white shadow-card">
      {items.map((item, i) => (
        <details key={item.q} className="group" open={i === defaultOpen}>
          <summary className="flex cursor-pointer list-none items-start gap-4 px-6 py-5 transition hover:bg-surface sm:px-8 sm:py-6">
            {numbered && (
              <span className="mt-0.5 font-serif text-lg italic text-brand-600">Q{i + 1}.</span>
            )}
            <span className="flex-1 text-[17px] font-semibold text-navy-950">{item.q}</span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy-50 text-navy-900 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
              <Plus className="size-4" strokeWidth={2.4} />
            </span>
          </summary>
          <p className={"px-6 pb-6 text-justify hyphens-auto leading-relaxed text-muted sm:px-8 " + (numbered ? "sm:pl-[4.6rem]" : "")}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
