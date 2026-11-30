"use client";

import { useState } from "react";
import Link from "next/link";
import {
  commonEn,
  commonInjuries,
  commonIntro,
  commonTitle,
  injuriesIntro,
  injuryTopics,
  type Point,
} from "@/lib/injuries";

/** Step 1 is the common injuries; steps 2 to 5 are the prevention topics */
const steps = [{ title: commonTitle, en: commonEn }, ...injuryTopics.map((t) => ({ title: t.title, en: t.en }))];

function PointList({ title, points }: { title: string; points: Point[] }) {
  return (
    <article className="min-w-[min(280px,100%)] flex-[1_1_280px] overflow-hidden rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]">
      <div className="bg-ice px-[18px] py-2.5">
        <h4 className="text-base font-bold text-royal">{title}</h4>
      </div>
      <ul className="flex flex-col gap-2.5 px-[18px] py-3.5">
        {points.map((p) => (
          <li key={p.text} className="flex items-start gap-2.5 text-[15px] leading-[1.85]">
            <span aria-hidden="true" className="mt-[11px] size-2 flex-none rounded-full bg-azure" />
            <span>
              {p.label && <strong className="text-royal">{p.label}: </strong>}
              {p.text}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Common() {
  const [pick, setPick] = useState(0);
  const inj = commonInjuries[pick];
  return (
    <div className="flex flex-col gap-3.5">
      <p className="rounded-3xl bg-ice px-[18px] py-3.5 text-[15px] leading-[1.85]">{commonIntro}</p>
      <div role="group" aria-label="اختاري الإصابة" className="flex flex-wrap gap-2">
        {commonInjuries.map((c, i) => (
          <button
            key={c.en}
            type="button"
            aria-pressed={i === pick}
            onClick={() => setPick(i)}
            className={
              "min-h-11 cursor-pointer rounded-full border-2 px-[18px] text-[15px] " +
              (i === pick
                ? "border-royal-navy bg-royal-navy font-bold text-white"
                : "border-ice-line bg-white font-semibold text-royal-navy hover:bg-ice")
            }
          >
            {c.name}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3.5" aria-live="polite">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl font-bold">{inj.name}</h3>
          <span dir="ltr" className="rounded-full bg-ice px-2.5 py-[3px] text-xs font-bold text-royal">{inj.en}</span>
        </div>
        <p className="text-[15px] leading-[1.85]">{inj.text}</p>
        <div className="flex flex-wrap gap-3">
          <PointList title="الأسباب" points={inj.causes} />
          <PointList title="الأعراض" points={inj.symptoms} />
        </div>
      </div>
    </div>
  );
}

export default function InjuriesGuide() {
  const [tab, setTab] = useState(0);
  const last = steps.length - 1;

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#health" className="text-ice-soft no-underline hover:text-white">الصحة وتطوير الأداء</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">الإصابات والوقاية</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[42px]">الإصابات والوقاية</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Injuries and Prevention</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{injuriesIntro}</p>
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
            <div aria-hidden="true" className="absolute inset-x-[9%] top-[19px] h-[3px] rounded-full bg-ice-line" />
            {steps.map((t, i) => (
              <button
                key={t.en}
                role="tab"
                id={`inj-tab-${i}`}
                aria-selected={i === tab}
                aria-controls={`inj-panel-${i}`}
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
          {steps.map((st, i) => {
            const t = i === 0 ? null : injuryTopics[i - 1];
            return (
            <div
              key={st.en}
              role="tabpanel"
              id={`inj-panel-${i}`}
              aria-labelledby={`inj-tab-${i}`}
              hidden={i !== tab}
              className="flex flex-col gap-3.5"
            >
              <div className="flex flex-wrap items-center gap-3.5">
                <span className="font-display text-[52px] font-bold leading-none text-royal">{i + 1}</span>
                <h2 className="text-2xl font-bold">{st.title}</h2>
                <span dir="ltr" className="rounded-full bg-ice px-2.5 py-[3px] text-xs font-bold text-royal">{st.en}</span>
              </div>

              {!t && <Common />}
              {t && (
              <>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: t.whatLabel, text: t.what },
                  { label: t.whyLabel, text: t.why },
                ].map((c) => (
                  <article key={c.label} className="min-w-[min(280px,100%)] flex-[1_1_280px] overflow-hidden rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]">
                    <div className="bg-ice px-[18px] py-2.5">
                      <h3 className="text-base font-bold text-royal">{c.label}</h3>
                    </div>
                    <p className="px-[18px] py-3.5 text-[15px] leading-[1.85]">{c.text}</p>
                  </article>
                ))}
              </div>

              <div className="flex flex-col gap-3 rounded-3xl bg-water px-[18px] py-4 text-white">
                <h3 className="text-[17px] font-bold">التطبيق</h3>
                <div className="flex flex-wrap gap-3">
                  {t.apply.map((a) => (
                    <div key={a.title} className="flex min-w-[min(260px,100%)] flex-[1_1_260px] flex-col gap-2 rounded-[20px] bg-white/[.12] px-[18px] py-3.5">
                      <h4 className="text-[15px] font-bold text-sky">{a.title}</h4>
                      {a.text && <p className="text-[15px] leading-[1.8]">{a.text}</p>}
                      {a.steps && (
                        <ol className="flex flex-col gap-2">
                          {a.steps.map((s, n) => (
                            <li key={s} className="flex items-start gap-2.5 text-[15px] leading-[1.7]">
                              <span className="mt-0.5 flex size-6 flex-none items-center justify-center rounded-full bg-sky text-[13px] font-bold text-royal-navy">
                                {n + 1}
                              </span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              </>
              )}
            </div>
            );
          })}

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
