"use client";

import { useState } from "react";
import Link from "next/link";
import { recoveryIntro, recoveryTopics } from "@/lib/recovery";

export default function RecoveryGuide() {
  const [tab, setTab] = useState(0);
  const last = recoveryTopics.length - 1;

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#health" className="text-ice-soft no-underline hover:text-white">الصحة وتطوير الأداء</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">الاستشفاء وتطوير الأداء</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[42px]">الاستشفاء وتطوير الأداء</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Recovery and Performance Development</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{recoveryIntro}</p>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-20 w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      <main className="relative mx-auto -mt-14 flex max-w-[1100px] flex-col gap-4 px-8 pb-[50px]">
        <div className="rounded-[28px] border border-ice-soft bg-white px-6 pb-3.5 pt-[18px] shadow-[0_18px_44px_#1457C92E]">
          <div role="tablist" aria-label="محاور الصفحة" className="relative flex items-start justify-between gap-1">
            <div aria-hidden="true" style={{ insetInline: `${50 / recoveryTopics.length}%` }} className="absolute top-[19px] h-[3px] rounded-full bg-ice-line" />
            {recoveryTopics.map((t, i) => (
              <button
                key={t.en}
                role="tab"
                id={`re-tab-${i}`}
                aria-selected={i === tab}
                aria-controls={`re-panel-${i}`}
                type="button"
                onClick={() => setTab(i)}
                className="relative flex flex-1 cursor-pointer flex-col items-center gap-2 border-0 bg-transparent"
              >
                <span
                  className={
                    "flex size-10 items-center justify-center rounded-full border-[3px] text-base font-bold " +
                    (i === tab ? "border-sky bg-royal-navy text-white" : "border-ice-line bg-white text-royal")
                  }
                >
                  {i + 1}
                </span>
                <span className="text-[13px] font-bold leading-[1.4] text-royal-navy">{t.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3.5 rounded-[28px] border border-ice-soft bg-white px-6 py-5 shadow-[0_18px_44px_#1457C92E]">
          {recoveryTopics.map((t, i) => (
            <div
              key={t.en}
              role="tabpanel"
              id={`re-panel-${i}`}
              aria-labelledby={`re-tab-${i}`}
              hidden={i !== tab}
              className="flex flex-col gap-3.5"
            >
              <div className="flex flex-wrap items-center gap-3.5">
                <span className="font-display text-[52px] font-bold leading-none text-royal">{i + 1}</span>
                <h2 className="text-2xl font-bold">{t.title}</h2>
                <span dir="ltr" className="rounded-full bg-ice px-2.5 py-[3px] text-xs font-bold text-royal">{t.en}</span>
                              </div>

              <div className="flex flex-wrap gap-3">
                {t.cards.map((c) => (
                  <article key={c.title} className="min-w-[min(280px,100%)] flex-[1_1_280px] overflow-hidden rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]">
                    <div className="bg-ice px-[18px] py-2.5">
                      <h3 className="text-base font-bold text-royal">{c.title}</h3>
                    </div>
                    <div className="flex flex-col gap-2.5 px-[18px] py-3.5">
                      {c.text && <p className="text-[15px] leading-[1.85]">{c.text}</p>}
                      {c.items && (
                        <ul dir={c.ltr ? "ltr" : undefined} className="flex flex-col gap-2">
                          {c.items.map((x) => (
                            <li key={x} className="flex items-start gap-2.5 text-[15px] leading-[1.8]">
                              <span aria-hidden="true" className="mt-[11px] size-2 flex-none rounded-full bg-azure" />
                              <span>{x}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {c.chips && (
                        <ul className="flex flex-wrap gap-2">
                          {c.chips.map((x) => (
                            <li key={x} className="rounded-full bg-ice px-3.5 py-1.5 text-sm font-semibold text-royal-navy">{x}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {t.table && (
                <div className="overflow-hidden rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]">
                  <div className="bg-ice px-[18px] py-2.5">
                    <h3 className="text-base font-bold text-royal">{t.table.title}</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-[15px]">
                      <thead>
                        <tr className="bg-royal-navy text-white">
                          {t.table.head.map((h) => (
                            <th key={h} scope="col" className="px-[18px] py-2.5 text-start font-bold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {t.table.rows.map(([first, ...rest], r) => (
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
              )}

              {t.callout && (
                <div className="flex flex-col gap-1.5 rounded-3xl bg-water px-[18px] py-4 text-white">
                  <h3 className="text-[17px] font-bold text-sky">{t.callout.label}</h3>
                  <p className="text-[15px] leading-[1.8]">{t.callout.text}</p>
                </div>
              )}
            </div>
          ))}

          <div className="mt-1 flex justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setTab(tab - 1)}
              className={"h-11 cursor-pointer rounded-full border-[1.5px] border-ice-line bg-white px-[22px] text-[15px] font-bold text-royal-navy hover:bg-ice " + (tab === 0 ? "invisible" : "")}
            >
              ‹ السابق
            </button>
            <button
              type="button"
              onClick={() => setTab(tab + 1)}
              className={"h-11 cursor-pointer rounded-full bg-royal-navy px-[22px] text-[15px] font-bold text-white hover:bg-royal " + (tab === last ? "invisible" : "")}
            >
              التالي ›
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
