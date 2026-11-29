"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  legalErrors,
  positions,
  reaction,
  startTypes,
  startsIntro,
  startsReferences,
  technicalErrors,
} from "@/lib/starts";

const tabs = ["أنواع البدايات", "الوضع الصحيح", "رد الفعل", "الأخطاء", "المرجع"];

const card = "rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]";

function Mark({ kind }: { kind: "ok" | "no" }) {
  return (
    <span
      aria-hidden="true"
      className={
        "mt-[3px] flex size-[22px] flex-none items-center justify-center rounded-full text-xs font-bold text-white " +
        (kind === "ok" ? "bg-royal" : "bg-royal-navy")
      }
    >
      {kind === "ok" ? "✓" : "✕"}
    </span>
  );
}

function Row({ kind, children }: { kind: "ok" | "no"; children: ReactNode }) {
  return (
    <li className="flex gap-2.5 text-[15px] leading-[1.7]">
      <Mark kind={kind} />
      <span>{children}</span>
    </li>
  );
}

function EnChip({ children }: { children: string }) {
  return (
    <span dir="ltr" className="self-start rounded-full bg-white px-2.5 py-[3px] text-xs font-bold text-royal">
      {children}
    </span>
  );
}

function Types() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-3.5">
      {startTypes.map((t, i) => (
        <article key={t.en} className={card + " flex flex-col overflow-hidden"}>
          {t.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={t.image} alt={t.ar} loading="lazy" className="aspect-[3/2] w-full object-cover" />
          ) : (
            <div className="flex aspect-[3/2] items-center justify-center border-b-[1.5px] border-dashed border-sky bg-ice text-sm font-bold text-royal">
              مكان الصورة
            </div>
          )}
          <div className="flex flex-1 flex-col gap-2 bg-ice px-[18px] py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-[30px] flex-none items-center justify-center rounded-[10px] bg-royal-navy font-display text-sm font-bold text-white">
                {i + 1}
              </span>
              <strong className="text-[17px]">{t.ar}</strong>
            </div>
            <EnChip>{t.en}</EnChip>
            <span className="text-sm leading-[1.8]">{t.text}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function Positions() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-3.5">
      {positions.map((p) => (
        <section key={p.title} className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
          <h3 className="text-lg font-bold">{p.title}</h3>
          <ul className="flex flex-col gap-2.5">
            {p.items.map((it) => (
              <Row key={it} kind="ok">{it}</Row>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Reaction() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-2 rounded-3xl bg-water px-6 py-5 text-white">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <strong className="text-[22px]">{reaction.title}</strong>
          <span dir="ltr" className="text-sm font-semibold text-sky">{reaction.en}</span>
        </div>
        <p className="text-base leading-[1.9]">{reaction.text}</p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-3.5">
        <section className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
          <h3 className="text-lg font-bold">أهمية رد الفعل</h3>
          <ul className="flex flex-col gap-2.5">
            {reaction.importance.map((it) => (
              <Row key={it} kind="ok">{it}</Row>
            ))}
          </ul>
        </section>
        <section className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
          <h3 className="text-lg font-bold">مراحل رد الفعل</h3>
          <ol className="flex flex-col gap-2.5">
            {reaction.stages.map((s, i) => (
              <li key={s} className="flex items-center gap-2.5 text-[15px]">
                <span className="flex size-[28px] flex-none items-center justify-center rounded-[10px] bg-royal-navy font-display text-[13px] font-bold text-white">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </section>
      </div>
      <p className="rounded-[18px] border-[1.5px] border-dashed border-sky px-4 py-3 text-[15px] leading-[1.8]">{reaction.note}</p>
    </div>
  );
}

function Errors() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-3.5">
      <section className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
        <h3 className="text-lg font-bold">{technicalErrors.title}</h3>
        <p className="text-sm text-ink-royal-muted">{technicalErrors.subtitle}</p>
        <ul className="flex flex-col gap-2.5">
          {technicalErrors.items.map((it) => (
            <Row key={it} kind="no">{it}</Row>
          ))}
        </ul>
      </section>
      <section className="flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4">
        <h3 className="text-lg font-bold">{legalErrors.title}</h3>
        <p className="text-sm text-ink-royal-muted">{legalErrors.subtitle}</p>
        <ul className="flex flex-col gap-2.5">
          {legalErrors.items.map((it) => (
            <Row key={it} kind="no">{it}</Row>
          ))}
        </ul>
      </section>
    </div>
  );
}

function References() {
  return (
    <div className="rounded-3xl bg-ice px-6 py-5">
      <h3 className="mb-3 text-[22px] font-bold">المرجع الأساسي</h3>
      <ol dir="ltr" className="flex list-decimal flex-col gap-2.5 ps-[22px] text-left text-[15px] leading-[1.7] text-ink-royal-muted">
        {startsReferences.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ol>
    </div>
  );
}

export default function StartsGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [<Types key="0" />, <Positions key="1" />, <Reaction key="2" />, <Errors key="3" />, <References key="4" />];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#sections" className="text-ice-soft no-underline hover:text-white">المهارات</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">بدايات السباحة</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">بدايات السباحة</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Swimming Starts</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{startsIntro}</p>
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
              id={`st-tab-${i}`}
              aria-selected={i === tab}
              aria-controls={`st-panel-${i}`}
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
            <div key={i} role="tabpanel" id={`st-panel-${i}`} aria-labelledby={`st-tab-${i}`} hidden={i !== tab}>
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
