"use client";

import { useState } from "react";
import { trainingMethods } from "@/lib/training-methods";

export default function MethodsExplorer() {
  const [index, setIndex] = useState(0);
  const m = trainingMethods[index];
  const hasBar = m.min !== null && m.max !== null;

  const cells = [
    { label: "الشدة", value: m.intensity },
    { label: "الحجم", value: m.volume },
    { label: "الراحة", value: m.rest },
    { label: "الهدف", value: m.goal },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative bg-water px-10 pb-[150px] pt-14 text-white">
        <div className="mx-auto max-w-[1200px]">
          <span className="text-[15px] font-bold text-sky">٠٣ التدريب واللياقة</span>
          <h1 className="mb-3 mt-2 text-[40px] font-bold leading-[1.2] sm:text-[52px]">طرق التدريب</h1>
          <p className="max-w-[640px] text-lg leading-[1.9] text-ice-soft">
            سبع عشرة طريقة تدريبية، لكل طريقة شدتها وحجمها وراحتها وهدفها، مع مثال تطبيقي في السباحة.
          </p>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-[100px] w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      <main className="relative mx-auto -mt-[60px] flex max-w-[1200px] flex-wrap items-start gap-6 px-8 pb-24">
        {/* List */}
        <nav
          aria-label="قائمة طرق التدريب"
          className="flex flex-[1_1_320px] flex-col gap-1 rounded-[28px] bg-white p-3.5 shadow-[0_18px_44px_#1457C926] lg:max-w-[400px]"
        >
          {trainingMethods.map((t, i) => {
            const active = i === index;
            return (
              <button
                key={t.number}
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
            );
          })}
        </nav>

        {/* Detail */}
        <article
          key={m.number}
          aria-live="polite"
          className="flex-[2_1_560px] overflow-hidden rounded-[32px] bg-white shadow-[0_18px_44px_#1457C926]"
        >
          <header className="bg-water p-8 text-white">
            <div className="flex flex-wrap items-center gap-4">
              <span dir="ltr" className="font-display text-[64px] leading-none text-sky">{m.number}</span>
              <div className="flex flex-col gap-1">
                <h2 className="text-[30px] font-bold leading-[1.3]">{m.nameAr}</h2>
                <span dir="ltr" className="text-left text-base text-ice-soft">{m.nameEn}</span>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {m.tag && (
                <span dir="ltr" className="rounded-full bg-white/15 px-3.5 py-1.5 text-[13px] font-semibold">{m.tag}</span>
              )}
              <span className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold text-royal-navy">شدة {m.band}</span>
            </div>
          </header>

          <div className="flex flex-col gap-6 p-8">
            <section>
              <h3 className="mb-2 text-sm font-bold text-royal">التعريف</h3>
              <p className="text-[17px] leading-[1.9]">{m.definition}</p>
            </section>

            <dl className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
              {cells.map((c) => (
                <div key={c.label} className="rounded-2xl bg-ice p-4">
                  <dt className="mb-1 text-[13px] font-bold text-royal">{c.label}</dt>
                  <dd className="text-[16px] font-semibold leading-[1.6]">{c.value}</dd>
                </div>
              ))}
            </dl>

            {hasBar && (
              <div>
                <div className="mb-2 flex justify-between text-[13px] font-semibold text-ink-royal-muted">
                  <span>0%</span>
                  <span>100%</span>
                </div>
                <div
                  className="relative h-3 rounded-full bg-ice"
                  role="img"
                  aria-label={`الشدة من ${m.min}% إلى ${m.max}%`}
                >
                  <span
                    className="absolute top-0 h-3 rounded-full bg-[linear-gradient(90deg,var(--color-azure),var(--color-royal))]"
                    style={{ right: `${m.min}%`, width: `${(m.max as number) - (m.min as number)}%` }}
                  />
                </div>
              </div>
            )}

            <section className="rounded-3xl border-2 border-dashed border-sky p-6">
              <h3 className="mb-3 text-[17px] font-bold">{m.exampleTitle}</h3>
              <ul className="flex list-disc flex-col gap-2 pr-5 text-[16px] leading-[1.9] marker:text-azure">
                {m.example.map((line, n) => (
                  <li key={`${n}-${line}`}>{line}</li>
                ))}
              </ul>
              {m.note && <p className="mt-4 text-[15px] leading-[1.8] text-ink-royal-muted">{m.note}</p>}
            </section>
          </div>
        </article>
      </main>
    </>
  );
}
