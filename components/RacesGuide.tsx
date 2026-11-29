"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ageCategories,
  agesIntro,
  individualIntro,
  individualRaces,
  pools,
  raceKinds,
  raceKindsTitle,
  racesIntro,
  relayIntro,
  relayRaces,
  type RaceRow,
} from "@/lib/races";

const tabs = ["الأحواض والسباقات", "الفردية", "التتابع", "الفئات العمرية"];

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5";

function Num({ n }: { n: number }) {
  return (
    <span className="flex size-[30px] flex-none items-center justify-center rounded-[10px] bg-royal-navy font-display text-sm font-bold text-white">
      {n}
    </span>
  );
}

function Overview() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="rounded-3xl bg-water px-6 py-5 text-white">
        <p className="text-base leading-[1.9]">{racesIntro}</p>
      </div>
      <div className={grid}>
        {pools.map((p) => (
          <article key={p.en} className="flex items-center gap-4 rounded-3xl bg-ice px-5 py-4">
            <span className="flex size-[64px] flex-none items-center justify-center rounded-[20px] bg-royal-navy font-display text-[28px] font-bold text-white">
              {p.size}
            </span>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-[17px]">{p.ar}</strong>
                <span dir="ltr" className="rounded-full bg-white px-2.5 py-[2px] text-xs font-bold text-royal">{p.en}</span>
              </div>
              <span className="text-[15px] leading-[1.7]">{p.text}</span>
            </div>
          </article>
        ))}
      </div>
      <h3 className="text-lg font-bold">{raceKindsTitle}</h3>
      <div className={grid}>
        {raceKinds.map((k) => (
          <article key={k.title} className="flex flex-col gap-1.5 rounded-3xl border border-ice-soft bg-white px-5 py-4 shadow-[0_12px_34px_#1457C91F]">
            <strong className="text-[17px] text-royal">{k.title}</strong>
            <span className="text-[15px] leading-[1.7]">{k.text}</span>
          </article>
        ))}
      </div>
    </div>
  );
}

function RaceList({ intro, rows }: { intro: string; rows: RaceRow[] }) {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{intro}</p>
      {rows.map((r) => (
        <article key={r.en} className="overflow-hidden rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]">
          <div className="flex flex-wrap items-center gap-3 bg-ice px-[22px] py-3">
            <strong className="text-lg">{r.ar}</strong>
            <span dir="ltr" className="rounded-full bg-white px-2.5 py-[3px] text-[13px] font-bold text-royal">{r.en}</span>
          </div>
          <div className="flex flex-col gap-3 px-[22px] py-3.5">
            <ul className="flex flex-wrap gap-2">
              {r.distances.map((d) => (
                <li key={d} className="rounded-full bg-royal-navy px-3.5 py-1 text-sm font-bold text-white">{d}</li>
              ))}
            </ul>
            <p className="text-[15px] leading-[1.8]">{r.note}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function Ages() {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{agesIntro}</p>
      <div className={grid}>
        {ageCategories.map((a, i) => (
          <article key={a.en} className="flex flex-col gap-2 rounded-3xl bg-ice px-5 py-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{a.ar}</strong>
              <span dir="ltr" className="rounded-full bg-white px-2.5 py-[2px] text-xs font-bold text-royal">{a.en}</span>
            </div>
            <p className="text-[15px] leading-[1.8]">{a.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function RacesGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [
    <Overview key="0" />,
    <RaceList key="1" intro={individualIntro} rows={individualRaces} />,
    <RaceList key="2" intro={relayIntro} rows={relayRaces} />,
    <Ages key="3" />,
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
            <span className="text-white">السباقات والمسافات والفئات</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">السباقات والمسافات والفئات</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Races, Distances and Age Categories</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{racesIntro}</p>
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
                id={`rc-tab-${i}`}
                aria-selected={i === tab}
                aria-controls={`rc-panel-${i}`}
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
            <div key={i} role="tabpanel" id={`rc-panel-${i}`} aria-labelledby={`rc-tab-${i}`} hidden={i !== tab}>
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
