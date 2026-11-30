"use client";

import { useState } from "react";
import Link from "next/link";
import { programs, programsIntro } from "@/lib/programs";

const groups = Array.from(new Set(programs.map((p) => p.group)));

export default function ProgramsGuide() {
  const [index, setIndex] = useState(0);
  const p = programs[index];

  return (
    <>
      <section className="relative bg-water px-10 pb-[150px] pt-14 text-white">
        <div className="mx-auto max-w-[1200px]">
          <span className="text-[15px] font-bold text-sky">٠٣ التدريب واللياقة</span>
          <div className="mb-3 mt-2 flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[40px] font-bold leading-[1.2] sm:text-[52px]">البرامج التدريبية</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Training Programs</span>
          </div>
          <p className="max-w-[760px] text-lg leading-[1.9] text-ice-soft">{programsIntro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-royal-navy">{programs.length} برامج</span>
            {groups.map((g) => (
              <span key={g} className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">{g}</span>
            ))}
          </div>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-[100px] w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      <main className="relative mx-auto -mt-[60px] flex max-w-[1200px] flex-wrap items-start gap-6 px-8 pb-24">
        <nav
          aria-label="قائمة البرامج التدريبية"
          className="flex flex-[1_1_320px] flex-col gap-1 rounded-[28px] bg-white p-3.5 shadow-[0_18px_44px_#1457C926] lg:max-w-[400px]"
        >
          {programs.map((t, i) => {
            const active = i === index;
            const newGroup = t.group !== programs[i - 1]?.group;
            return (
              <div key={t.number} className="contents">
                {newGroup && <p className="px-3 pb-1 pt-3 text-[13px] font-bold text-ink-royal-muted">{t.group}</p>}
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => setIndex(i)}
                  className={
                    "flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-3 py-2 text-right text-[16px] font-semibold " +
                    (active ? "bg-royal-navy text-white" : "text-royal-navy hover:bg-ice")
                  }
                >
                  <span
                    dir="ltr"
                    className={
                      "flex size-9 flex-none items-center justify-center rounded-xl font-display text-[13px] " +
                      (active ? "bg-azure text-white" : "bg-ice text-royal")
                    }
                  >
                    {t.number}
                  </span>
                  {t.nameAr}
                </button>
              </div>
            );
          })}
        </nav>

        <article
          key={p.number}
          aria-live="polite"
          className="flex-[2_1_560px] overflow-hidden rounded-[32px] bg-white shadow-[0_18px_44px_#1457C926]"
        >
          <header className="bg-water p-8 text-white">
            <div className="flex flex-wrap items-center gap-4">
              <span dir="ltr" className="font-display text-[64px] leading-none text-sky">{p.number}</span>
              <div className="flex flex-col gap-1">
                <h2 className="text-[30px] font-bold leading-[1.3]">{p.nameAr}</h2>
                <span dir="ltr" className="text-left text-base text-ice-soft">{p.nameEn}</span>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold text-royal-navy">{p.group}</span>
            </div>
          </header>
          <div className="flex flex-col gap-5 p-8">
            <section>
              <h3 className="mb-3 text-[17px] font-bold text-royal">محاور البرنامج</h3>
              <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3">
                {p.points.map((x, n) => (
                  <li key={x} className="flex items-center gap-3 rounded-2xl bg-ice px-4 py-3.5 text-[16px] font-semibold leading-[1.6]">
                    <span className="flex size-7 flex-none items-center justify-center rounded-lg bg-royal-navy font-display text-[13px] text-white">
                      {n + 1}
                    </span>
                    <bdi>{x}</bdi>
                  </li>
                ))}
              </ul>
            </section>
            {p.links && (
              <div className="flex flex-wrap gap-2.5">
                {p.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="inline-flex h-11 items-center rounded-full border-2 border-royal-navy px-5 text-[15px] font-bold text-royal-navy no-underline hover:bg-ice"
                  >
                    {l.label} ›
                  </Link>
                ))}
              </div>
            )}
          </div>
        </article>
      </main>
    </>
  );
}
