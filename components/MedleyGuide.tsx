"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  medleyDq,
  medleyDrills,
  medleyErrors,
  medleyImportance,
  medleyIntro,
  medleyOrder,
  medleyReferences,
  medleyRequirements,
  medleyRules,
  medleyTable,
  transitions,
  transitionsIntro,
} from "@/lib/medley";

const tabs = ["المفهوم والمسافات", "الانتقالات الفنية", "القواعد والاستبعاد", "المتطلبات والأخطاء", "التدريبات والأهمية", "المراجع"];

const card = "rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]";

function Mark({ kind }: { kind: "ok" | "no" }) {
  return (
    <span
      aria-hidden="true"
      className={
        "mt-[3px] flex size-[22px] flex-none items-center justify-center rounded-full text-xs font-bold text-white " +
        (kind === "ok" ? "bg-royal" : "bg-royal-navy")
      }
    >
      {kind === "ok" ? "✓" : "✕"}
    </span>
  );
}

function Row({ kind, children }: { kind: "ok" | "no"; children: ReactNode }) {
  return (
    <li className="flex gap-2.5 text-[15px] leading-[1.7]">
      <Mark kind={kind} />
      <span>{children}</span>
    </li>
  );
}

function Num({ n }: { n: number }) {
  return (
    <span className="flex size-[30px] flex-none items-center justify-center rounded-[10px] bg-royal-navy font-display text-sm font-bold text-white">
      {n}
    </span>
  );
}

function Table({ title, head, rows }: { title: string; head: string[]; rows: string[][] }) {
  return (
    <div className={card + " overflow-hidden"}>
      <div className="bg-ice px-[18px] py-2.5">
        <h3 className="text-base font-bold text-royal">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[15px]">
          <thead>
            <tr className="bg-royal-navy text-white">
              {head.map((h) => (
                <th key={h} scope="col" className="px-[18px] py-2.5 text-start font-bold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([first, ...rest], r) => (
              <tr key={first} className={r % 2 ? "bg-ice/60" : ""}>
                <th scope="row" className="px-[18px] py-3 text-start font-bold">{first}</th>
                {rest.map((cell, k) => (
                  <td key={k} className="px-[18px] py-3 leading-[1.7]">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Concept() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-3.5">
        {medleyOrder.map((s, i) => (
          <article key={s.en} className="flex flex-col gap-2 rounded-3xl bg-ice px-[18px] py-4">
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{s.ar}</strong>
            </div>
            <span dir="ltr" className="self-start rounded-full bg-white px-2.5 py-[3px] text-xs font-bold text-royal">{s.en}</span>
            <span className="text-sm text-ink-royal-muted">ربع المسافة الإجمالية</span>
          </article>
        ))}
      </div>
      <Table title={medleyTable.title} head={medleyTable.head} rows={medleyTable.rows} />
    </div>
  );
}

function Transitions() {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{transitionsIntro}</p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5">
        {transitions.map((t, i) => (
          <article key={t.from} className="flex flex-col gap-2 rounded-3xl bg-ice px-5 py-4">
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{t.from} إلى {t.to}</strong>
            </div>
            <p className="text-[15px] leading-[1.8]">{t.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Rules() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-3.5">
      <section className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
        <h3 className="text-lg font-bold">{medleyRules.title}</h3>
        <ul className="flex flex-col gap-2.5">
          {medleyRules.items.map((it) => (
            <Row key={it} kind="ok">{it}</Row>
          ))}
        </ul>
      </section>
      <section className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
        <h3 className="text-lg font-bold">{medleyDq.title}</h3>
        <p className="text-sm text-ink-royal-muted">{medleyDq.subtitle}</p>
        <ul className="flex flex-col gap-2.5">
          {medleyDq.items.map((it) => (
            <Row key={it} kind="no">{it}</Row>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Requirements() {
  return (
    <div className="flex flex-col gap-3.5">
      <section className="flex flex-col gap-3 rounded-3xl bg-ice px-5 py-4">
        <h3 className="text-lg font-bold">{medleyRequirements.title}</h3>
        <ul className="flex flex-wrap gap-2">
          {medleyRequirements.chips.map((c) => (
            <li key={c} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-royal-navy">{c}</li>
          ))}
        </ul>
      </section>
      <Table title={medleyErrors.title} head={medleyErrors.head} rows={medleyErrors.rows} />
    </div>
  );
}

function Drills() {
  return (
    <div className="flex flex-col gap-3.5">
      <section className="flex flex-col gap-3 rounded-3xl bg-ice px-5 py-4">
        <h3 className="text-lg font-bold">{medleyDrills.title}</h3>
        <ol className="flex flex-col gap-2.5">
          {medleyDrills.items.map((d, i) => (
            <li key={d} className="flex items-center gap-2.5 text-[15px] leading-[1.7]">
              <Num n={i + 1} />
              {d}
            </li>
          ))}
        </ol>
      </section>
      <div className="flex flex-col gap-1.5 rounded-3xl bg-water px-6 py-5 text-white">
        <strong className="text-[19px] text-sky">{medleyImportance.title}</strong>
        <p className="text-base leading-[1.9]">{medleyImportance.text}</p>
      </div>
    </div>
  );
}

function References() {
  return (
    <div className="rounded-3xl bg-ice px-6 py-5">
      <h3 className="mb-3 text-[22px] font-bold">المراجع</h3>
      <ol dir="ltr" className="flex list-decimal flex-col gap-2.5 ps-[22px] text-left text-[15px] leading-[1.7] text-ink-royal-muted">
        {medleyReferences.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ol>
    </div>
  );
}

export default function MedleyGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [<Concept key="0" />, <Transitions key="1" />, <Rules key="2" />, <Requirements key="3" />, <Drills key="4" />, <References key="5" />];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#sections" className="text-ice-soft no-underline hover:text-white">المهارات</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">السباحة الفردية المتنوعة</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">السباحة الفردية المتنوعة</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Individual Medley</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{medleyIntro}</p>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-20 w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      <main className="relative mx-auto -mt-14 flex max-w-[1100px] flex-wrap items-start gap-5 px-8 pb-[50px]">
        <div
          role="tablist"
          aria-label="أقسام الصفحة"
          aria-orientation="vertical"
          className="flex max-w-full flex-[1_1_230px] flex-col gap-1 self-start rounded-[28px] border border-ice-soft bg-white p-2.5 shadow-[0_18px_44px_#1457C92E] md:sticky md:top-5 md:max-w-[260px]"
        >
          {tabs.map((t, i) => (
            <button
              key={t}
              role="tab"
              id={`md-tab-${i}`}
              aria-selected={i === tab}
              aria-controls={`md-panel-${i}`}
              type="button"
              onClick={() => setTab(i)}
              className={
                "flex cursor-pointer items-center gap-3 rounded-[18px] border-0 px-3 py-2.5 " +
                (i === tab ? "bg-royal-navy font-bold text-white" : "bg-transparent font-semibold text-royal-navy hover:bg-ice")
              }
            >
              <span className={"flex size-[30px] flex-none items-center justify-center rounded-[10px] text-[13px] font-bold " + (i === tab ? "bg-white/15" : "bg-ice")}>
                {i + 1}
              </span>
              <span className="flex-1 text-right text-[15px]">{t}</span>
            </button>
          ))}
        </div>

        <article className="flex min-w-0 flex-[3_1_560px] flex-col gap-3.5 rounded-[28px] border border-ice-soft bg-white px-6 py-5 shadow-[0_18px_44px_#1457C92E]">
          {panels.map((p, i) => (
            <div key={i} role="tabpanel" id={`md-panel-${i}`} aria-labelledby={`md-tab-${i}`} hidden={i !== tab}>
              {p}
            </div>
          ))}
          <div className="flex justify-between gap-3">
            <button
              type="button"
              onClick={() => setTab(tab - 1)}
              className={"h-11 cursor-pointer rounded-full border-2 border-ice-line px-5 font-bold text-royal-navy hover:bg-ice " + (tab === 0 ? "invisible" : "")}
            >
              ‹ السابق
            </button>
            <button
              type="button"
              onClick={() => setTab(tab + 1)}
              className={"h-11 cursor-pointer rounded-full bg-royal-navy px-5 font-bold text-white hover:bg-royal " + (tab === last ? "invisible" : "")}
            >
              التالي ›
            </button>
          </div>
        </article>
      </main>
    </>
  );
}
