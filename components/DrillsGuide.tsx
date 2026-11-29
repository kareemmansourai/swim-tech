"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  boardDrills,
  boardIntro,
  conditioning,
  drillErrors,
  drillTools,
  drillsConclusion,
  drillsImportance,
  drillsImportanceTitle,
  drillsIntro,
  drillsReferences,
  strokeDrills,
} from "@/lib/drills";

const tabs = ["المقدمة", "تدريبات الأساليب", "البورد", "السرعة والتحمل والقوة", "الأدوات", "الأخطاء", "الخاتمة"];

const card = "overflow-hidden rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]";
const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5";

function Check({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-2.5 text-[15px] leading-[1.7]">
      <span aria-hidden="true" className="mt-[3px] flex size-[22px] flex-none items-center justify-center rounded-full bg-royal text-xs font-bold text-white">✓</span>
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

function Chips({ sets, rest }: { sets: string; rest?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <span className="rounded-full bg-royal-navy px-3 py-1 text-[13px] font-bold text-white">{sets}</span>
      {rest && <span className="rounded-full border-[1.5px] border-ice-line px-3 py-1 text-[13px] font-bold">{rest}</span>}
    </div>
  );
}

function Intro() {
  return (
    <div className="flex flex-wrap gap-3.5">
      <div className="flex flex-[2_1_380px] items-center rounded-3xl bg-ice px-6 py-5">
        <p className="text-base leading-[1.9]">{drillsIntro}</p>
      </div>
      <div className="flex flex-[1_1_280px] flex-col gap-2.5 rounded-3xl bg-water px-6 py-5 text-white">
        <strong className="text-lg text-sky">{drillsImportanceTitle}</strong>
        <ul className="flex flex-col gap-2.5">
          {drillsImportance.map((it) => (
            <li key={it} className="flex gap-2.5 text-[15px] leading-[1.7]">
              <span aria-hidden="true" className="mt-[3px] flex size-[22px] flex-none items-center justify-center rounded-full bg-white text-xs font-bold text-royal-navy">✓</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Strokes() {
  const [i, setI] = useState(0);
  return (
    <div className="flex flex-col gap-3.5">
      <div role="group" aria-label="الأسلوب" className="flex flex-wrap gap-2">
        {strokeDrills.map((s, k) => (
          <button
            key={s.stroke}
            type="button"
            aria-pressed={k === i}
            onClick={() => setI(k)}
            className={
              "h-10 cursor-pointer rounded-full border-2 px-4 text-[15px] " +
              (k === i ? "border-royal bg-ice font-bold text-royal-navy" : "border-ice-line bg-white font-semibold text-royal-navy hover:bg-ice")
            }
          >
            {s.stroke}
          </button>
        ))}
      </div>
      <div className={grid}>
        {strokeDrills[i].drills.map((d) => (
          <article key={d.name} className={card}>
            <div className="bg-ice px-[18px] py-3">
              <strong dir="ltr" className="block text-right text-[17px]">{d.name}</strong>
            </div>
            <div className="flex flex-col gap-3 px-[18px] py-3.5">
              <p className="text-[15px] leading-[1.8]">{d.text}</p>
              <Chips sets={d.sets} rest={d.rest} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Board() {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{boardIntro}</p>
      <div className={grid}>
        {boardDrills.map((b) => (
          <article key={b.stroke} className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
            <strong className="text-[17px] text-royal">{b.stroke}</strong>
            <p className="text-[15px] leading-[1.8]">{b.name}</p>
            <Chips sets={b.sets} rest={b.rest} />
            <span className="text-sm font-semibold text-ink-royal-muted">{b.goal}</span>
          </article>
        ))}
      </div>
    </div>
  );
}

function Conditioning() {
  return (
    <div className={grid}>
      {conditioning.map((c) => (
        <section key={c.title} className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
          <h3 className="text-lg font-bold">{c.title}</h3>
          <ul className="flex flex-col gap-2.5">
            {c.items.map((it) => <Check key={it}>{it}</Check>)}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Tools() {
  return (
    <div className={grid}>
      {drillTools.map((t, i) => (
        <article key={t.en} className="flex flex-col gap-2 rounded-3xl bg-ice px-5 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Num n={i + 1} />
            <strong className="text-[17px]">{t.ar}</strong>
            <span dir="ltr" className="rounded-full bg-white px-2.5 py-[3px] text-xs font-bold text-royal">{t.en}</span>
          </div>
          <p className="text-[15px] leading-[1.8]">{t.text}</p>
        </article>
      ))}
    </div>
  );
}

function Errors() {
  return (
    <div className={card}>
      <div className="grid grid-cols-3 bg-water px-5 py-3 text-sm font-bold text-white">
        <span>الخطأ</span>
        <span>السبب</span>
        <span>التصحيح</span>
      </div>
      {drillErrors.map((r, i) => (
        <div key={r[0]} className={"grid grid-cols-3 gap-x-3 px-5 py-3.5 text-[15px] leading-[1.7] " + (i % 2 === 0 ? "bg-ice" : "bg-white")}>
          <strong>{r[0]}</strong>
          <span>{r[1]}</span>
          <span>{r[2]}</span>
        </div>
      ))}
    </div>
  );
}

function Conclusion() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="rounded-3xl bg-water px-6 py-5 text-white">
        <p className="text-base leading-[1.9]">{drillsConclusion}</p>
      </div>
      <div className="rounded-3xl bg-ice px-6 py-5">
        <h3 className="mb-3 text-[22px] font-bold">المراجع</h3>
        <ol dir="ltr" className="flex list-decimal flex-col gap-2.5 ps-[22px] text-left text-[15px] leading-[1.7] text-ink-royal-muted">
          {drillsReferences.map((r) => <li key={r}>{r}</li>)}
        </ol>
      </div>
    </div>
  );
}

export default function DrillsGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [<Intro key="0" />, <Strokes key="1" />, <Board key="2" />, <Conditioning key="3" />, <Tools key="4" />, <Errors key="5" />, <Conclusion key="6" />];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#training" className="text-ice-soft no-underline hover:text-white">التدريب واللياقة</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">التدريبات التطبيقية</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">التدريبات التطبيقية</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Swimming Training Drills</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{drillsIntro}</p>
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
              id={`dr-tab-${i}`}
              aria-selected={i === tab}
              aria-controls={`dr-panel-${i}`}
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
            <div key={i} role="tabpanel" id={`dr-panel-${i}`} aria-labelledby={`dr-tab-${i}`} hidden={i !== tab}>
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
