"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  criteriaIntro,
  factorsIntro,
  principlesEn,
  principlesIntro,
  selectionConcept,
  selectionCriteria,
  selectionIntro,
  selectionPrinciples,
  selectionTests,
  talent,
  talentFactors,
  testsIntro,
} from "@/lib/selection";

const tabs = ["مفهوم الانتقاء", "الاختبارات", "المعايير", "اكتشاف المواهب", "العوامل", "أسس النجاح"];

function Num({ n }: { n: number }) {
  return (
    <span className="flex size-[30px] flex-none items-center justify-center rounded-[10px] bg-royal-navy font-display text-sm font-bold text-white">
      {n}
    </span>
  );
}

function En({ children }: { children: string }) {
  return (
    <span dir="ltr" className="rounded-full bg-white px-2.5 py-[3px] text-xs font-bold text-royal">
      {children}
    </span>
  );
}

function Check({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-2.5 text-[15px] leading-[1.7]">
      <span aria-hidden="true" className="mt-[3px] flex size-[22px] flex-none items-center justify-center rounded-full bg-royal text-xs font-bold text-white">✓</span>
      <span>{children}</span>
    </li>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="text-base leading-[1.9]">{children}</p>;
}

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5";

function Concept() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap gap-3.5">
        <div className="flex flex-[2_1_380px] flex-col gap-2.5 rounded-3xl bg-ice px-6 py-5">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <strong className="text-[22px]">{selectionConcept.title}</strong>
            <En>{selectionConcept.en}</En>
          </div>
          <Lead>{selectionConcept.text}</Lead>
        </div>
        <div className="flex flex-[1_1_280px] flex-col gap-2.5 rounded-3xl bg-water px-6 py-5 text-white">
          <strong className="text-lg text-sky">{selectionConcept.importanceTitle}</strong>
          <ul className="flex flex-col gap-2.5">
            {selectionConcept.importance.map((it) => (
              <li key={it} className="flex gap-2.5 text-[15px] leading-[1.7]">
                <span aria-hidden="true" className="mt-[3px] flex size-[22px] flex-none items-center justify-center rounded-full bg-white text-xs font-bold text-royal-navy">✓</span>
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <h3 className="text-lg font-bold">{selectionConcept.stagesTitle}</h3>
      <div className={grid}>
        {selectionConcept.stages.map((s, i) => (
          <article key={s.title} className="flex flex-col gap-2 rounded-3xl bg-ice px-[18px] py-4">
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{s.title}</strong>
            </div>
            <p className="text-[15px] leading-[1.8]">{s.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Tests() {
  return (
    <div className="flex flex-col gap-3.5">
      <Lead>{testsIntro}</Lead>
      <div className={grid}>
        {selectionTests.map((t) => (
          <article key={t.en} className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
            <strong className="text-[17px]">{t.ar}</strong>
            <span dir="ltr" className="self-start rounded-full bg-white px-2.5 py-[3px] text-xs font-bold text-royal">{t.en}</span>
            <ul className="flex flex-wrap gap-2">
              {t.items.map((it) => (
                <li key={it} className="rounded-full border border-ice-line bg-white px-3 py-1 text-sm font-semibold">{it}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

function Criteria() {
  return (
    <div className="flex flex-col gap-3.5">
      <Lead>{criteriaIntro}</Lead>
      <div className={grid}>
        {selectionCriteria.map((c, i) => (
          <article key={c.en} className="flex flex-col gap-2 rounded-3xl bg-ice px-5 py-4">
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{c.ar}</strong>
            </div>
            <span dir="ltr" className="self-start rounded-full bg-white px-2.5 py-[3px] text-xs font-bold text-royal">{c.en}</span>
            <p className="text-[15px] leading-[1.8]">{c.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Talent() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-2.5 rounded-3xl bg-water px-6 py-5 text-white">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <strong className="text-[22px]">{talent.title}</strong>
          <span dir="ltr" className="text-sm font-semibold text-sky">{talent.en}</span>
        </div>
        <p className="text-base leading-[1.9]">{talent.text}</p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-3.5">
        <section className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
          <h3 className="text-lg font-bold">{talent.methodsTitle}</h3>
          <ul className="flex flex-col gap-2.5">
            {talent.methods.map((m) => <Check key={m}>{m}</Check>)}
          </ul>
        </section>
        <section className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
          <h3 className="text-lg font-bold">{talent.traitsTitle}</h3>
          <ul className="flex flex-col gap-2.5">
            {talent.traits.map((m) => <Check key={m}>{m}</Check>)}
          </ul>
        </section>
      </div>
    </div>
  );
}

function NumberedList({ intro, items, extra }: { intro: ReactNode; items: string[]; extra?: ReactNode }) {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-baseline gap-2.5">
        <Lead>{intro}</Lead>
        {extra}
      </div>
      <div className={grid}>
        {items.map((it, i) => (
          <article key={it} className="flex items-center gap-3 rounded-3xl bg-ice px-5 py-4">
            <Num n={i + 1} />
            <strong className="text-base leading-[1.6]">{it}</strong>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function SelectionGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [
    <Concept key="0" />,
    <Tests key="1" />,
    <Criteria key="2" />,
    <Talent key="3" />,
    <NumberedList key="4" intro={factorsIntro} items={talentFactors} />,
    <NumberedList key="5" intro={principlesIntro} items={selectionPrinciples} extra={<span dir="ltr" className="rounded-full bg-ice px-2.5 py-[3px] text-xs font-bold text-royal">{principlesEn}</span>} />,
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#rules" className="text-ice-soft no-underline hover:text-white">القوانين والمسابقات</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">انتقاء السباحات</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">انتقاء السباحات</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Swimmer Selection and Talent Identification</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{selectionIntro}</p>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-20 w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      <main className="relative mx-auto -mt-14 max-w-[1100px] px-8 pb-[50px]">
        <div className="flex flex-col gap-4 rounded-[28px] border border-ice-soft bg-white px-5 py-4 shadow-[0_18px_44px_#1457C92E]">
          <div role="tablist" aria-label="أقسام الصفحة" className="flex flex-wrap gap-2">
            {tabs.map((t, i) => (
              <button
                key={t}
                role="tab"
                id={`sl-tab-${i}`}
                aria-selected={i === tab}
                aria-controls={`sl-panel-${i}`}
                type="button"
                onClick={() => setTab(i)}
                className={
                  "h-[42px] cursor-pointer rounded-full border-2 px-4 text-[15px] " +
                  (i === tab
                    ? "border-royal-navy bg-royal-navy font-bold text-white"
                    : "border-ice-line bg-white font-semibold text-royal-navy hover:bg-ice")
                }
              >
                {t}
              </button>
            ))}
          </div>
          {panels.map((p, i) => (
            <div key={i} role="tabpanel" id={`sl-panel-${i}`} aria-labelledby={`sl-tab-${i}`} hidden={i !== tab}>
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
        </div>
      </main>
    </>
  );
}
