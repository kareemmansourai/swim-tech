"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  turnDefinition,
  turnDrills,
  turnErrors,
  turnLaw,
  turnPhases,
  turnReferences,
  turnTypes,
  turnsIntro,
} from "@/lib/turns";

const tabs = ["التعريف", "المراحل", "الأنواع", "الأخطاء", "التدريبات", "القانون", "المراجع"];

const card = "overflow-hidden rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]";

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

function Num({ n }: { n: number }) {
  return (
    <span className="flex size-[30px] flex-none items-center justify-center rounded-[10px] bg-royal-navy font-display text-sm font-bold text-white">
      {n}
    </span>
  );
}

function Pill({ active, onClick, children, ...rest }: { active: boolean; onClick: () => void; children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        "h-10 cursor-pointer rounded-full border-2 px-4 text-[15px] " +
        (active ? "border-royal bg-ice font-bold text-royal-navy" : "border-ice-line bg-white font-semibold text-royal-navy hover:bg-ice")
      }
      {...rest}
    >
      {children}
    </button>
  );
}

function Definition() {
  return (
    <div className="flex flex-wrap gap-3.5">
      <div className="flex flex-[2_1_380px] flex-col gap-2.5 rounded-3xl bg-ice px-6 py-5">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <strong className="text-[22px]">{turnDefinition.title}</strong>
          <span dir="ltr" className="rounded-full bg-white px-2.5 py-[3px] text-[13px] font-bold text-royal">{turnDefinition.en}</span>
        </div>
        <p className="text-base leading-[1.9]">{turnDefinition.text}</p>
      </div>
      <div className="flex flex-[1_1_280px] flex-col gap-2.5 rounded-3xl bg-water px-6 py-5 text-white">
        <strong className="text-lg text-sky">{turnDefinition.whyTitle}</strong>
        <ul className="flex flex-col gap-2.5">
          {turnDefinition.why.map((w) => (
            <li key={w} className="flex gap-2.5 text-[15px] leading-[1.8]">
              <span aria-hidden="true" className="mt-[3px] flex size-[22px] flex-none items-center justify-center rounded-full bg-white text-xs font-bold text-royal-navy">✓</span>
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Phases() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
      {turnPhases.map((p, i) => (
        <article key={p.title} className="flex flex-col gap-2 rounded-3xl bg-ice px-[18px] py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Num n={i + 1} />
            <strong className="text-[17px]">{p.title}</strong>
            {p.en && <span dir="ltr" className="rounded-full bg-white px-2.5 py-[2px] text-xs font-bold text-royal">{p.en}</span>}
          </div>
          <p className="text-[15px] leading-[1.8]">{p.text}</p>
        </article>
      ))}
    </div>
  );
}

function Types() {
  const [i, setI] = useState(0);
  const t = turnTypes[i];
  return (
    <div className="flex flex-col gap-3.5">
      <div role="group" aria-label="الأسلوب" className="flex flex-wrap gap-2">
        {turnTypes.map((x, k) => (
          <Pill key={x.ar} active={k === i} onClick={() => setI(k)}>{x.ar}</Pill>
        ))}
      </div>
      <div className={card}>
        <div className="flex flex-wrap items-center gap-3 bg-ice px-[22px] py-3.5">
          <strong className="text-lg">{t.ar}</strong>
          <span dir="ltr" className="rounded-full bg-white px-2.5 py-[3px] text-[13px] font-bold text-royal">{t.en}</span>
        </div>
        <div className="flex flex-col gap-3 px-[22px] py-4">
          <p className="text-sm leading-[1.8] text-ink-royal-muted">{t.note}</p>
          <ol className="flex flex-col gap-[9px]">
            {t.steps.map((s, k) => (
              <li key={s} className="flex gap-2.5 text-[15px] leading-[1.75]">
                <span className="mt-0.5 flex size-6 flex-none items-center justify-center rounded-full bg-royal-navy text-xs font-bold text-white">{k + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function Errors() {
  const [i, setI] = useState(0);
  const e = turnErrors[i];
  const cell = (label: string, value: string, shaded: boolean) => (
    <div className={"px-5 py-3.5 " + (shaded ? "bg-ice" : "")}>
      <strong className="text-[13px] text-royal">{label}</strong>
      <div className="mt-1 text-[15px] leading-[1.8]">{value}</div>
    </div>
  );
  return (
    <div className="flex flex-col gap-3.5">
      <div role="group" aria-label="الخطأ" className="flex flex-wrap gap-2">
        {turnErrors.map((x, k) => (
          <Pill key={x[0]} active={k === i} onClick={() => setI(k)} aria-label={`الخطأ ${k + 1}: ${x[0]}`} title={x[0]}>
            {k + 1}
          </Pill>
        ))}
      </div>
      <div className={card}>
        <div className="bg-water px-[22px] py-3.5 text-white">
          <strong className="text-lg leading-normal">{e[0]}</strong>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))]">
          {cell("السبب", e[1], true)}
          {cell("التأثير", e[2], false)}
          {cell("التصحيح", e[3], true)}
        </div>
      </div>
    </div>
  );
}

function Drills() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
      {turnDrills.map((d, i) => (
        <article key={d.title} className="flex flex-col gap-2 rounded-3xl bg-ice px-[18px] py-4">
          <div className="flex items-center gap-2.5">
            <Num n={i + 1} />
            <strong className="text-base">
              <bdi>{d.title}</bdi>
            </strong>
          </div>
          <p className="text-[15px] leading-[1.8]">{d.text}</p>
        </article>
      ))}
    </div>
  );
}

function Law() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
        {turnLaw.map((l) => (
          <article key={l.title} className="flex flex-col gap-1.5 rounded-3xl bg-ice px-5 py-4">
            <div className="flex items-center gap-2.5">
              <Mark kind="no" />
              <strong className="text-[17px]">{l.title}</strong>
            </div>
            <p className="text-[15px] leading-[1.8]">{l.text}</p>
          </article>
        ))}
      </div>
      <p className="rounded-[18px] border-[1.5px] border-dashed border-sky px-4 py-3 text-[15px]">
        تفاصيل الاستبعاد الكاملة في صفحة{" "}
        <Link href="/rules/disqualification" className="font-bold text-royal underline">الاستبعاد وأخطاؤه</Link>.
      </p>
    </div>
  );
}

function References() {
  return (
    <div className="rounded-3xl bg-ice px-6 py-5">
      <h3 className="mb-3 text-[22px] font-bold">المراجع</h3>
      <ol className="flex list-decimal flex-col gap-2.5 ps-[22px] text-[15px] leading-[1.7] text-ink-royal-muted">
        {turnReferences.map((r) => (
          <li key={r} dir="auto" className="text-start">{r}</li>
        ))}
      </ol>
    </div>
  );
}

export default function TurnsGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [<Definition key="0" />, <Phases key="1" />, <Types key="2" />, <Errors key="3" />, <Drills key="4" />, <Law key="5" />, <References key="6" />];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#sections" className="text-ice-soft no-underline hover:text-white">المهارات</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">الدورانات</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">الدورانات</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Turns</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{turnsIntro}</p>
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
              id={`tn-tab-${i}`}
              aria-selected={i === tab}
              aria-controls={`tn-panel-${i}`}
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
            <div key={i} role="tabpanel" id={`tn-panel-${i}`} aria-labelledby={`tn-tab-${i}`} hidden={i !== tab}>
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
