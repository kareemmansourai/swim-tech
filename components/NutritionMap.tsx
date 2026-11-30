import { nutritionMap } from "@/lib/nutrition";

type Branch = (typeof nutritionMap.branches)[number];

function BranchCard({ b }: { b: Branch }) {
  return (
    <div className="flex items-center">
      <article
        style={{ borderColor: b.color }}
        className="flex-1 rounded-3xl border-2 bg-white px-[18px] py-3.5 shadow-[0_12px_34px_#1457C91F]"
      >
        <h3 className="mb-2 flex items-start gap-2 text-base font-bold leading-[1.6] text-royal-navy">
          <span aria-hidden="true" style={{ backgroundColor: b.color }} className="mt-2 size-3 shrink-0 rounded-full" />
          {b.title}
        </h3>
        <ul className="flex flex-col gap-1.5 text-[14.5px] leading-[1.7] text-ink-royal-muted">
          {b.items.map((it) => (
            <li key={it} className="flex items-start gap-2">
              <span aria-hidden="true" style={{ backgroundColor: b.color }} className="mt-[9px] size-1.5 shrink-0 rounded-full opacity-70" />
              {it}
            </li>
          ))}
        </ul>
      </article>
      <span aria-hidden="true" style={{ backgroundColor: b.color }} className="hidden h-1 w-8 shrink-0 rounded-full md:block" />
    </div>
  );
}

export default function NutritionMap() {
  const m = nutritionMap;
  const start = m.branches.filter((b) => b.side === "start");
  const end = m.branches.filter((b) => b.side === "end");
  return (
    <section aria-labelledby="nu-map-title" className="flex flex-col gap-4">
      <h2 id="nu-map-title" className="text-center text-2xl font-bold">{m.title}</h2>
      <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <div className="flex flex-col gap-4">
          {start.map((b) => (
            <BranchCard key={b.title} b={b} />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="order-first mx-auto flex size-[170px] flex-col items-center justify-center rounded-full border-[6px] border-sky bg-water px-3 text-center text-[17px] font-bold leading-[1.6] text-white md:order-none"
        >
          {m.center.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          {end.map((b) => (
            <BranchCard key={b.title} b={b} />
          ))}
        </div>
      </div>
    </section>
  );
}
