"use client";

import { useState } from "react";
import Link from "next/link";
import {
  fitnessComponents,
  fitnessNotes,
  fitnessReferences,
  fitnessSummary,
  fitnessTests,
} from "@/lib/fitness";

const nComp = fitnessComponents.length;

function Item({ number, label, active, onClick }: { number: string; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-current={active ? "true" : undefined}
      onClick={onClick}
      className={
        "flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-[18px] px-3 py-2.5 text-right " +
        (active ? "bg-royal-navy font-bold text-white" : "font-semibold text-royal-navy hover:bg-ice")
      }
    >
      <span
        dir="ltr"
        className={
          "flex size-[34px] flex-none items-center justify-center rounded-xl text-sm font-bold " +
          (active ? "bg-azure text-white" : "bg-ice text-royal")
        }
      >
        {number}
      </span>
      <span className="flex-1 text-base leading-[1.4]">{label}</span>
    </button>
  );
}

function Header({ number, ar, en, chip, refNo }: { number: string; ar: string; en: string; chip?: string; refNo?: number }) {
  return (
    <header className="flex flex-wrap items-center gap-[18px] bg-water px-8 py-[26px] text-white">
      <span dir="ltr" className="font-display text-[60px] leading-none text-sky">{number}</span>
      <div className="flex flex-[1_1_220px] flex-col gap-1.5">
        {chip && <span className="self-start rounded-full bg-white/15 px-3 py-1 text-[13px] font-bold">{chip}</span>}
        <h2 className="text-[26px] font-bold leading-[1.35] sm:text-[30px]">{ar}</h2>
        <span dir="ltr" className="text-right text-[15px] font-semibold text-ice-soft">{en}</span>
      </div>
      {refNo && (
        <a href="#refs" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-royal-navy no-underline hover:bg-ice">
          مرجع {refNo}
        </a>
      )}
    </header>
  );
}

export default function FitnessExplorer() {
  // 0 to 6 = fitness components, 7 to 14 = tests
  const [index, setIndex] = useState(0);
  const comp = index < nComp ? fitnessComponents[index] : null;
  const test = index >= nComp ? fitnessTests[index - nComp] : null;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-water px-10 pb-[150px] pt-11 text-white">
        <svg aria-hidden="true" viewBox="0 0 1280 300" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <g fill="none" stroke="#fff" strokeOpacity=".1" strokeWidth="2">
            <path d="M0 80c160-60 320 60 480 0s320-60 480 0 240 40 320 0" />
            <path d="M0 140c160-60 320 60 480 0s320-60 480 0 240 40 320 0" />
          </g>
        </svg>
        <div className="relative mx-auto flex max-w-[1200px] flex-col gap-3.5">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#training" className="text-ice-soft no-underline hover:text-white">التدريب واللياقة</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">اللياقة والاختبارات البدنية</span>
          </nav>
          <h1 className="mt-1.5 text-[40px] font-bold leading-[1.2] sm:text-[58px]">اللياقة والاختبارات البدنية</h1>
          <span dir="ltr" className="text-right text-[19px] font-semibold text-sky">Swimming Fitness Components and Physical Tests</span>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {[`${nComp} عناصر لياقة`, `${fitnessTests.length} اختبارات بدنية`, "ملخص وملاحظات علمية"].map((c) => (
              <span key={c} className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold">{c}</span>
            ))}
          </div>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-[110px] w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      <main className="relative mx-auto -mt-[60px] flex max-w-[1200px] flex-col gap-[30px] px-8 pb-[90px]">
        <div className="flex flex-wrap items-start gap-6">
          <nav
            aria-label="عناصر اللياقة والاختبارات"
            className="flex flex-[1_1_300px] flex-col gap-1 self-start rounded-[28px] border border-ice-soft bg-white p-3 shadow-[0_18px_44px_#1457C92E] lg:sticky lg:top-5 lg:max-w-[350px]"
          >
            <strong className="px-3 pb-1 pt-2.5 text-[13px] text-royal">عناصر اللياقة</strong>
            {fitnessComponents.map((c, i) => (
              <Item key={c.number} number={c.number} label={c.nameAr} active={index === i} onClick={() => setIndex(i)} />
            ))}
            <div className="mx-1 my-2 h-px bg-ice-soft" />
            <strong className="px-3 pb-1 pt-2.5 text-[13px] text-royal">الاختبارات البدنية</strong>
            {fitnessTests.map((t, i) => (
              <Item key={t.number} number={t.number} label={t.nameAr} active={index === nComp + i} onClick={() => setIndex(nComp + i)} />
            ))}
          </nav>

          <article
            key={index}
            aria-live="polite"
            className="min-w-0 flex-[2_1_560px] overflow-hidden rounded-[32px] border border-ice-soft bg-white shadow-[0_18px_44px_#1457C92E]"
          >
            {comp && (
              <>
                <Header number={comp.number} ar={comp.nameAr} en={comp.nameEn} refNo={comp.ref} />
                <div className="flex flex-col gap-5 px-8 py-7">
                  <div className="text-[15px] font-bold text-royal">أهم الأنواع</div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3">
                    {comp.types.map((t) => (
                      <div key={t.en} className="flex flex-col gap-2 rounded-[20px] bg-ice px-[18px] py-4">
                        <strong className="text-[17px]">{t.title}</strong>
                        <span dir="ltr" className="self-start rounded-full bg-white px-2.5 py-[3px] text-[13px] font-bold text-royal">{t.en}</span>
                        <span className="text-[15px] leading-[1.8]">{t.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-s-4 border-royal px-[18px] py-1">
                    <strong className="text-[15px] text-royal">أهميتها للسباحة</strong>
                    {comp.importance ? (
                      <p className="mt-1.5 text-base leading-[1.9]">{comp.importance}</p>
                    ) : (
                      <ul className="mt-1.5 flex list-disc flex-col gap-2 ps-5 text-base leading-[1.8]">
                        {comp.importancePoints?.map((p) => (
                          <li key={p.title}><strong>{p.title}:</strong> {p.text}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 rounded-[22px] border-[1.5px] border-dashed border-sky px-5 py-4">
                    <strong className="text-[15px] text-royal">{comp.exampleTitle}</strong>
                    <ul className="flex list-disc flex-col gap-1.5 ps-5 text-base leading-[1.8]">
                      {comp.examples.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                    {comp.note && <p className="text-sm leading-[1.8] text-ink-royal-muted">{comp.note}</p>}
                  </div>
                </div>
              </>
            )}

            {test && (
              <>
                <Header number={test.number} ar={test.nameAr} en={test.nameEn} chip={`اختبار ${test.category}`} />
                <dl className="px-8 py-7">
                  <div className="pb-2.5 text-[15px] font-bold text-royal">تفاصيل الاختبار</div>
                  {[
                    ["الهدف", test.goal],
                    ["الأدوات", test.tools],
                    ["طريقة الأداء", test.how],
                    ["تسجيل النتيجة", test.result],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-3.5 border-t border-ice-soft py-3.5">
                      <dt className="flex-none basis-[110px] text-sm font-bold text-royal">{k}</dt>
                      <dd className="flex-1 text-base leading-[1.9]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </article>
        </div>

        {/* Summary */}
        <section className="overflow-hidden rounded-[28px] border border-ice-soft bg-white">
          <h3 className="px-[26px] py-5 text-[22px] font-bold">ملخص أهم الأنواع الخاصة بالسباحة</h3>
          {fitnessSummary.map((r, i) => (
            <div key={r.label} className={"flex flex-wrap gap-x-5 gap-y-2 border-t border-ice-soft px-[26px] py-3.5 " + (i % 2 === 0 ? "bg-ice" : "bg-white")}>
              <strong className="basis-[150px] text-base text-royal">{r.label}</strong>
              <span className="flex-[1_1_300px] text-base leading-[1.8]">{r.text}</span>
            </div>
          ))}
        </section>

        {/* Notes */}
        <section className="rounded-[28px] border border-ice-soft bg-white px-7 py-6">
          <h3 className="mb-3.5 text-[22px] font-bold">ملاحظات علمية مهمة</h3>
          <div className="flex flex-col gap-3">
            {fitnessNotes.map((n) => (
              <div key={n.label} className="flex items-start gap-3">
                <span className="mt-0.5 flex-none rounded-full bg-royal-navy px-3 py-1 text-[13px] font-bold text-white">{n.label}</span>
                <span className="text-base leading-[1.8]">{n.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* References */}
        <section id="refs" className="scroll-mt-4 rounded-[28px] border border-ice-soft bg-white px-7 py-[26px]">
          <h3 className="mb-3 text-[22px] font-bold">المراجع العلمية</h3>
          <ol dir="ltr" className="flex list-decimal flex-col gap-2 ps-[22px] text-left text-[15px] leading-[1.7] text-ink-royal-muted">
            {fitnessReferences.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}
