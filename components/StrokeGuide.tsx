"use client";

import { useState } from "react";
import Link from "next/link";
import type { Section, Stroke } from "@/lib/strokes";

const digits = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

function count(s: Section) {
  return s.kind === "mistakes" ? s.mistakes.length : s.points.length;
}

function EnChip({ children }: { children: string }) {
  return (
    <span dir="ltr" className="rounded-full bg-ice px-2.5 py-[3px] text-[13px] font-bold text-royal">
      {children}
    </span>
  );
}

function Panel({ section, index }: { section: Section; index: number }) {
  return (
    <div>
      <div className="mb-[18px] flex items-center gap-3.5">
        <span className="flex size-[46px] flex-none items-center justify-center rounded-2xl bg-water text-xl font-bold text-white">
          {digits[index]}
        </span>
        <div>
          <h2 className="text-[26px] font-bold leading-[1.3] text-royal-navy sm:text-[28px]">{section.title}</h2>
          <span dir="ltr" className="block text-right text-sm font-semibold text-ink-royal-muted">{section.en}</span>
        </div>
      </div>
      {section.note && (
        <p className="mb-3.5 rounded-[18px] border-[1.5px] border-dashed border-sky px-4 py-3 text-[15px] font-semibold leading-[1.8]">{section.note}</p>
      )}

      {section.kind === "cards" && (
        <div className="flex flex-col gap-3">
          {section.points.map((p) => (
            <div key={p.title} className="flex flex-col gap-2 rounded-[22px] bg-ice px-5 py-[18px]">
              <div className="flex flex-wrap items-center gap-2.5">
                <strong className="text-lg">{p.title}</strong>
                {p.en && <EnChip>{p.en}</EnChip>}
              </div>
              <p className="text-base leading-[1.9]">{p.text}</p>
            </div>
          ))}
        </div>
      )}

      {section.kind === "steps" && (
        <ol className="flex flex-col">
          {section.points.map((p, i) => {
            const last = i === section.points.length - 1;
            return (
              <li key={p.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="flex size-[38px] flex-none items-center justify-center rounded-full bg-royal-navy text-[15px] font-bold text-white">
                    {i + 1}
                  </span>
                  {!last && <span className="my-1 w-[3px] flex-1 rounded-full bg-ice-line" />}
                </div>
                <div className={"flex flex-1 flex-col gap-1.5 " + (last ? "" : "pb-5")}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <strong className="text-lg">{p.title}</strong>
                    {p.en && <EnChip>{p.en}</EnChip>}
                  </div>
                  <p className="text-base leading-[1.9]">{p.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {section.kind === "table" && (
        <div className="overflow-hidden rounded-3xl border border-ice-soft">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[15px]">
              <thead>
                <tr className="bg-royal-navy text-white">
                  {section.head.map((h) => (
                    <th key={h} scope="col" className="px-5 py-3 text-start text-base font-bold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.points.map((p, i) => (
                  <tr key={p.title} className={i % 2 ? "bg-ice/60" : "bg-white"}>
                    <th scope="row" className="px-5 py-3.5 text-start align-top">
                      <span className="block text-base font-bold leading-[1.7]">{p.title}</span>
                      {p.en && <span dir="ltr" className="block text-right text-[13px] font-semibold text-royal">{p.en}</span>}
                    </th>
                    <td className="px-5 py-3.5 align-top text-base leading-[1.8]">{p.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {section.kind === "mistakes" && (
        <div className="flex flex-col gap-3.5">
          {section.mistakes.map((m) => (
            <div key={m.title} className="overflow-hidden rounded-3xl border border-ice-soft">
              <div className="flex flex-col gap-1.5 bg-white px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-[30px] flex-none items-center justify-center rounded-full bg-royal-navy text-[15px] font-bold text-white">!</span>
                  <strong className="text-lg">{m.title}</strong>
                </div>
                {m.effect && <span className="text-[15px] leading-[1.8] text-ink-royal-muted">{m.effect}</span>}
              </div>
              <div className="flex items-start gap-2.5 bg-ice px-5 py-3.5">
                <span className="mt-0.5 flex-none rounded-full bg-royal px-3 py-1 text-[13px] font-bold text-white">التصحيح</span>
                <span className="text-base leading-[1.8]">{m.fix}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function StrokeGuide({ stroke }: { stroke: Stroke }) {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ice">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-11 px-8 pb-[70px] pt-11">
          <div className="flex flex-[1_1_400px] flex-col gap-4">
            <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink-royal-muted">
              <Link href="/" className="text-ink-royal-muted no-underline hover:text-royal-navy">الرئيسية</Link>
              <span aria-hidden="true">›</span>
              <Link href="/#types" className="text-ink-royal-muted no-underline hover:text-royal-navy">أنواع السباحة</Link>
              <span aria-hidden="true">›</span>
              <span className="text-royal-navy">{stroke.nameAr}</span>
            </nav>
            <span className="font-script text-[26px] text-royal">غوصي أعمق... تعلّمي أكثر</span>
            <h1 className="text-[44px] font-bold leading-[1.2] sm:text-[60px]">{stroke.nameAr}</h1>
            <span dir="ltr" className="text-right text-[19px] font-semibold text-royal">{stroke.nameEn}</span>
            <p className="text-lg leading-[1.9] text-ink-royal-muted">{stroke.subtitle}</p>
            <div className="flex flex-wrap gap-2.5">
              {stroke.sections.map((s) => (
                <span key={s.id} className="rounded-full border border-ice-soft bg-white px-4 py-2 text-sm font-bold">
                  {count(s)} {s.chip}
                </span>
              ))}
            </div>
          </div>

          <div className="relative max-w-[600px] flex-[1_1_460px]">
            <div className="absolute -bottom-4 -left-4 -right-4 -top-4 translate-x-4 translate-y-8 rounded-[44px] bg-water opacity-90 max-sm:hidden" aria-hidden="true" />
            <div className="relative rounded-[36px] bg-white p-3 shadow-[0_24px_60px_#1457C940]">
              <video
                controls
                playsInline
                preload="metadata"
                src={stroke.videoUrl}
                aria-label={`فيديو تعليمي: ${stroke.nameAr}`}
                className="aspect-video w-full rounded-[28px] bg-royal-navy object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tabs + panel */}
      <div className="bg-ice">
        <main className="mx-auto flex max-w-[1000px] flex-col gap-7 px-8 pb-20 pt-14">
          {stroke.sections.length === 0 && (
            <div className="rounded-[28px] border border-ice-soft bg-white px-7 py-[26px] text-center shadow-[0_18px_44px_#1457C92E]">
              <h2 className="mb-2 text-[22px] font-bold">المحتوى قيد الإعداد</h2>
              <p className="text-base leading-[1.9] text-ink-royal-muted">سيُضاف شرح الأداء الفني لهذا الأسلوب قريبًا، ويمكنك الآن مشاهدة الفيديو التعليمي.</p>
            </div>
          )}

          <div role="tablist" aria-label="أقسام الدليل" hidden={stroke.sections.length === 0} className="flex flex-wrap gap-2.5">
            {stroke.sections.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${s.id}`}
                  type="button"
                  onClick={() => setActive(i)}
                  className={
                    "inline-flex h-[52px] cursor-pointer items-center rounded-full px-5 text-base " +
                    (on
                      ? "bg-royal-navy font-bold text-white"
                      : "border-[1.5px] border-ice-line bg-white font-semibold text-royal-navy hover:bg-ice-soft")
                  }
                >
                  <span className={"me-2 flex size-7 items-center justify-center rounded-full text-sm " + (on ? "bg-white/25" : "bg-ice text-royal")}>
                    {digits[i]}
                  </span>
                  {s.title}
                </button>
              );
            })}
          </div>

          {stroke.sections.map((s, i) => (
            <div
              key={s.id}
              role="tabpanel"
              id={`panel-${s.id}`}
              aria-labelledby={`tab-${s.id}`}
              hidden={i !== active}
              className="rounded-[32px] border border-ice-soft bg-white p-6 shadow-[0_18px_44px_#1457C92E] sm:p-8"
            >
              <Panel section={s} index={i} />
            </div>
          ))}

          {stroke.sections.length > 0 && (
            <div className="flex justify-between gap-2.5">
              <button
                type="button"
                onClick={() => setActive(active - 1)}
                className={"h-11 cursor-pointer rounded-full border-[1.5px] border-ice-line bg-white px-[22px] text-[15px] font-bold text-royal-navy hover:bg-ice-soft " + (active === 0 ? "invisible" : "")}
              >
                ‹ السابق
              </button>
              <button
                type="button"
                onClick={() => setActive(active + 1)}
                className={"h-11 cursor-pointer rounded-full bg-royal-navy px-[22px] text-[15px] font-bold text-white hover:bg-royal " + (active === stroke.sections.length - 1 ? "invisible" : "")}
              >
                التالي ›
              </button>
            </div>
          )}

          {stroke.references.length > 0 && (
          <div className="rounded-[28px] border border-ice-soft bg-white px-7 py-[26px]">
            <h3 className="mb-3 text-[22px] font-bold">المراجع</h3>
            <ol dir="ltr" className="flex list-decimal flex-col gap-2 ps-[22px] text-left text-[15px] leading-[1.7] text-ink-royal-muted">
              {stroke.references.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ol>
          </div>
          )}
        </main>
      </div>
    </>
  );
}
