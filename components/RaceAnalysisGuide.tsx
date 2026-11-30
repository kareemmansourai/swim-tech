"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  analysisIntro,
  causes,
  causesTitle,
  importance,
  importanceTitle,
  measures,
  measuresTitle,
  splitDefinition,
  splitNote,
  splitTable,
  strokeTerms,
} from "@/lib/race-analysis";

const tabs = ["التعريف", "الأهمية", "الأزمنة الجزئية", "معدل الضربات وطولها", "أسباب ضعف الأداء"];

const card = "rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]";
const panel = "flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4";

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

function EnChip({ children }: { children: string }) {
  return (
    <span dir="ltr" className="self-start rounded-full bg-white px-2.5 py-[3px] text-xs font-bold text-royal">
      {children}
    </span>
  );
}

function Definition() {
  return (
    <div className="flex flex-col gap-3.5">
      <h3 className="text-lg font-bold">{measuresTitle}</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
        {measures.map((m, i) => (
          <article key={m.en} className={panel}>
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <span dir="ltr" className="text-[17px] font-bold">{m.en}</span>
            </div>
            <p className="text-[15px] leading-[1.8]">{m.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Importance() {
  return (
    <section className={panel}>
      <h3 className="text-lg font-bold">{importanceTitle}</h3>
      <ul className="flex flex-col gap-2.5">
        {importance.map((it) => (
          <Row key={it} kind="ok">{it}</Row>
        ))}
      </ul>
    </section>
  );
}

function Splits() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-1.5 rounded-3xl bg-water px-6 py-5 text-white">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <strong className="text-[22px]">{splitDefinition.title}</strong>
          <span dir="ltr" className="text-sm font-semibold text-sky">{splitDefinition.en}</span>
        </div>
        <p className="text-base leading-[1.9]">{splitDefinition.text}</p>
      </div>
      <div className={card + " overflow-hidden"}>
        <div className="bg-ice px-[18px] py-2.5">
          <h3 className="text-base font-bold text-royal">{splitTable.title}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[15px]">
            <thead>
              <tr className="bg-royal-navy text-white">
                {splitTable.head.map((h) => (
                  <th key={h} scope="col" className="px-[18px] py-2.5 text-start font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {splitTable.rows.map(([dist, split], r) => (
                <tr key={dist} className={r % 2 ? "bg-ice/60" : ""}>
                  <th scope="row" className="px-[18px] py-3 text-start font-bold">{dist}</th>
                  <td className="px-[18px] py-3 leading-[1.7]">{split}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="rounded-[18px] border-[1.5px] border-dashed border-sky px-4 py-3 text-[15px] leading-[1.8]">{splitNote}</p>
    </div>
  );
}

function Terms() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
      {strokeTerms.map((t, i) => (
        <article key={t.en} className={panel}>
          <div className="flex items-center gap-2.5">
            <Num n={i + 1} />
            <strong className="text-[17px]">{t.title}</strong>
          </div>
          <EnChip>{t.en}</EnChip>
          <p className="text-[15px] leading-[1.8]">{t.text}</p>
        </article>
      ))}
    </div>
  );
}

function Causes() {
  return (
    <div className="flex flex-col gap-3.5">
      <h3 className="text-lg font-bold">{causesTitle}</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5">
        {causes.map((c, i) => (
          <section key={c.title} className={panel}>
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{c.title}</strong>
            </div>
            <ul className="flex flex-col gap-2.5">
              {c.items.map((it) => (
                <Row key={it} kind="no">{it}</Row>
              ))}
            </ul>
            <p className="rounded-[18px] bg-white px-4 py-3 text-[15px] leading-[1.8]">
              <strong className="text-royal">التأثير: </strong>
              {c.effect}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}

export default function RaceAnalysisGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [<Definition key="0" />, <Importance key="1" />, <Splits key="2" />, <Terms key="3" />, <Causes key="4" />];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#training" className="text-ice-soft no-underline hover:text-white">التدريب واللياقة</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">تحليل السباقات</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">تحليل السباقات</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Race Analysis</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{analysisIntro}</p>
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
              id={`ra-tab-${i}`}
              aria-selected={i === tab}
              aria-controls={`ra-panel-${i}`}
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
            <div key={i} role="tabpanel" id={`ra-panel-${i}`} aria-labelledby={`ra-tab-${i}`} hidden={i !== tab}>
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
