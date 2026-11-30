"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { finishIntro, finishMethods, finishMistakes, strokeTouches, touchIntro, type Item } from "@/lib/finish";

const tabs = ["طرق إنهاء السباقات", "اللمس في كل أسلوب", "الأخطاء الشائعة"];

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-3.5";
const panel = "flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4";

function Num({ n }: { n: number }) {
  return (
    <span className="flex size-[30px] flex-none items-center justify-center rounded-[10px] bg-royal-navy font-display text-sm font-bold text-white">
      {n}
    </span>
  );
}

function Cards({ items, intro, children }: { items: Item[]; intro?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-3.5">
      {intro && <p className="text-base leading-[1.9]">{intro}</p>}
      {children}
      <div className={grid}>
        {items.map((it, i) => (
          <article key={it.title} className={panel}>
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{it.title}</strong>
            </div>
            {it.en && (
              <span dir="ltr" className="self-start rounded-full bg-white px-2.5 py-[3px] text-xs font-bold text-royal">{it.en}</span>
            )}
            <p className="text-[15px] leading-[1.8]">{it.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Mistakes() {
  return (
    <div className="flex flex-col gap-3.5">
      <h3 className="text-lg font-bold">{finishMistakes.title}</h3>
      <div className={grid}>
        {finishMistakes.items.map((m) => (
          <article key={m.title} className={panel}>
            <div className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-[3px] flex size-[22px] flex-none items-center justify-center rounded-full bg-royal-navy text-xs font-bold text-white"
              >
                ✕
              </span>
              <strong className="text-[17px] leading-[1.5]">{m.title}</strong>
            </div>
            <p className="text-[15px] leading-[1.8]">{m.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function FinishGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [
    <Cards key="0" items={finishMethods} />,
    <Cards key="1" items={strokeTouches} intro={touchIntro} />,
    <Mistakes key="2" />,
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#sections" className="text-ice-soft no-underline hover:text-white">المهارات</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">النهايات واللمس</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">النهايات واللمس</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Finishes and Touches</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{finishIntro}</p>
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
              id={`fn-tab-${i}`}
              aria-selected={i === tab}
              aria-controls={`fn-panel-${i}`}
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
            <div key={i} role="tabpanel" id={`fn-panel-${i}`} aria-labelledby={`fn-tab-${i}`} hidden={i !== tab}>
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
