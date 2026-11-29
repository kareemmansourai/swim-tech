"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ageIntro,
  ageStages,
  assessmentFacts,
  assessmentIntro,
  assessmentMethods,
  educationIntro,
  educationStages,
  trainingIntro,
  trainingStages,
  transitionCriteria,
  transitionIntro,
  type Step,
} from "@/lib/assessment";

const tabs = ["المقدمة", "حسب السن", "مراحل التعليم", "مراحل التدريب", "الانتقال بين المستويات", "طرق التقييم"];

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5";

function Num({ n }: { n: number }) {
  return (
    <span className="flex size-[30px] flex-none items-center justify-center rounded-[10px] bg-royal-navy font-display text-sm font-bold text-white">
      {n}
    </span>
  );
}

function Steps({ intro, items }: { intro?: string; items: Step[] }) {
  return (
    <div className="flex flex-col gap-3.5">
      {intro && <p className="text-base leading-[1.9]">{intro}</p>}
      <div className={grid}>
        {items.map((s, i) => (
          <article key={s.title} className="flex flex-col gap-2 rounded-3xl bg-ice px-5 py-4">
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

function Intro() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="rounded-3xl bg-water px-6 py-5 text-white">
        <p className="text-base leading-[1.9]">{assessmentIntro}</p>
      </div>
      <div className={grid}>
        {assessmentFacts.map((f) => (
          <div key={f.label} className="flex flex-col gap-1.5 rounded-3xl bg-ice px-5 py-4">
            <strong className="text-sm text-royal">{f.label}</strong>
            <span className="text-base font-semibold leading-[1.7]">{f.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Age() {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{ageIntro}</p>
      <div className={grid}>
        {ageStages.map((a) => (
          <article key={a.age} className="flex flex-col gap-2 rounded-3xl border border-ice-soft bg-white px-5 py-4 shadow-[0_12px_34px_#1457C91F]">
            <span className="self-start rounded-full bg-royal-navy px-3 py-1 text-[13px] font-bold text-white">{a.age}</span>
            <strong className="text-[17px]">{a.stage}</strong>
            <p className="text-[15px] leading-[1.8] text-ink-royal-muted">{a.focus}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function AssessmentGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [
    <Intro key="0" />,
    <Age key="1" />,
    <Steps key="2" intro={educationIntro} items={educationStages} />,
    <Steps key="3" intro={trainingIntro} items={trainingStages} />,
    <Steps key="4" intro={transitionIntro} items={transitionCriteria} />,
    <Steps key="5" items={assessmentMethods} />,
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
            <span className="text-white">تقييم السباحات</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">تقييم السباحات</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Swimmer Assessment by Age and Level</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{assessmentIntro}</p>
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
                id={`as-tab-${i}`}
                aria-selected={i === tab}
                aria-controls={`as-panel-${i}`}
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
            <div key={i} role="tabpanel" id={`as-panel-${i}`} aria-labelledby={`as-tab-${i}`} hidden={i !== tab}>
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
