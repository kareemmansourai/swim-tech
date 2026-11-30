"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  exchangeDefinition,
  exchangeImportance,
  exchangeTypes,
  orderConsiderations,
  orderIntro,
  orderRules,
  refereeRole,
  relayDistances,
  relayDq,
  relayGoals,
  relayImportance,
  relayIntro,
  relayTypes,
  successFactors,
  trainingTips,
} from "@/lib/relay";

const tabs = ["أنواع التتابع", "الأهداف والأهمية", "ترتيب السباحات", "التبادل", "الاستبعاد والحكم", "النجاح والتدريب", "المسافات الرسمية"];

const card = "rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]";
const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-3.5";
const panel = "flex flex-col gap-2.5 rounded-3xl bg-ice px-5 py-4";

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

function Num({ n }: { n: number }) {
  return (
    <span className="flex size-[30px] flex-none items-center justify-center rounded-[10px] bg-royal-navy font-display text-sm font-bold text-white">
      {n}
    </span>
  );
}

function EnChip({ children }: { children: string }) {
  return (
    <span dir="ltr" className="self-start rounded-full bg-white px-2.5 py-[3px] text-xs font-bold text-royal">
      {children}
    </span>
  );
}

function List({ title, items, kind = "ok" }: { title: string; items: string[]; kind?: "ok" | "no" }) {
  return (
    <section className={panel}>
      <h3 className="text-lg font-bold">{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {items.map((it) => (
          <Row key={it} kind={kind}>{it}</Row>
        ))}
      </ul>
    </section>
  );
}

function Types() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5">
      {relayTypes.map((t, i) => (
        <article key={t.en} className={panel}>
          <div className="flex items-center gap-2.5">
            <Num n={i + 1} />
            <strong className="text-[17px]">{t.title}</strong>
          </div>
          <EnChip>{t.en}</EnChip>
          <ul className="flex flex-col gap-2.5">
            {t.items.map((it) => (
              <Row key={it} kind="ok">{it}</Row>
            ))}
          </ul>
          {t.order && (
            <ol aria-label="ترتيب الأساليب" className="flex flex-wrap gap-2">
              {t.order.map((o, k) => (
                <li key={o} className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-royal-navy">
                  <span className="flex size-[22px] items-center justify-center rounded-full bg-royal-navy font-display text-xs text-white">{k + 1}</span>
                  {o}
                </li>
              ))}
            </ol>
          )}
          {t.distances && (
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-bold text-royal">أشهر المسافات</span>
              <ul className="flex flex-wrap gap-2">
                {t.distances.map((d) => (
                  <li key={d} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-royal-navy">{d}</li>
                ))}
              </ul>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

function Goals() {
  return (
    <div className={grid}>
      <List title={relayGoals.title} items={relayGoals.items} />
      <section className={panel}>
        <h3 className="text-lg font-bold">{relayImportance.title}</h3>
        <ul className="flex flex-col gap-2.5">
          {relayImportance.items.map((it) => (
            <Row key={it.label} kind="ok">
              <strong>{it.label}: </strong>
              {it.text}
            </Row>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Order() {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{orderIntro}</p>
      <div className={grid}>
        {orderRules.map((r, i) => (
          <article key={r.title} className={panel}>
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{r.title}</strong>
            </div>
            <p className="text-[15px] leading-[1.8]">{r.text}</p>
          </article>
        ))}
      </div>
      <List title={orderConsiderations.title} items={orderConsiderations.items} />
    </div>
  );
}

function Exchange() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="rounded-3xl bg-water px-6 py-5 text-white">
        <strong className="text-[19px] text-sky">Relay Exchange</strong>
        <p className="mt-1 text-base leading-[1.9]">{exchangeDefinition}</p>
      </div>
      <div className={grid}>
        {exchangeTypes.map((t, i) => (
          <article key={t.en} className={panel}>
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{t.title}</strong>
            </div>
            <EnChip>{t.en}</EnChip>
            <p className="text-[15px] leading-[1.8]">{t.text}</p>
          </article>
        ))}
      </div>
      <List title={exchangeImportance.title} items={exchangeImportance.items} />
    </div>
  );
}

function Dq() {
  return (
    <div className={grid}>
      <section className={panel}>
        <h3 className="text-lg font-bold">{relayDq.title}</h3>
        <p className="text-sm text-ink-royal-muted">{relayDq.subtitle}</p>
        <ul className="flex flex-col gap-2.5">
          {relayDq.items.map((it) => (
            <Row key={it.title} kind="no">
              <strong>{it.title}: </strong>
              {it.text}
            </Row>
          ))}
        </ul>
      </section>
      <List title={refereeRole.title} items={refereeRole.items} />
    </div>
  );
}

function Success() {
  return (
    <div className={grid}>
      <List title={successFactors.title} items={successFactors.items} />
      <List title={trainingTips.title} items={trainingTips.items} />
    </div>
  );
}

function Distances() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className={card + " overflow-hidden"}>
        <div className="bg-ice px-[18px] py-2.5">
          <h3 className="text-base font-bold text-royal">{relayDistances.title}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[15px]">
            <thead>
              <tr className="bg-royal-navy text-white">
                {relayDistances.head.map((h) => (
                  <th key={h} scope="col" className="px-[18px] py-2.5 text-start font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {relayDistances.rows.map(([type, dist], r) => (
                <tr key={r} className={r % 2 ? "bg-ice/60" : ""}>
                  <th scope="row" className="px-[18px] py-3 text-start font-bold">{type}</th>
                  <td className="px-[18px] py-3 leading-[1.7]">{dist}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="rounded-[18px] border-[1.5px] border-dashed border-sky px-4 py-3 text-[15px] leading-[1.8]">{relayDistances.note}</p>
    </div>
  );
}

export default function RelayGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [<Types key="0" />, <Goals key="1" />, <Order key="2" />, <Exchange key="3" />, <Dq key="4" />, <Success key="5" />, <Distances key="6" />];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#sections" className="text-ice-soft no-underline hover:text-white">المهارات</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">سباقات التتابع</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">سباقات التتابع</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Swimming Relays</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{relayIntro}</p>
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
              id={`rl-tab-${i}`}
              aria-selected={i === tab}
              aria-controls={`rl-panel-${i}`}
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
            <div key={i} role="tabpanel" id={`rl-panel-${i}`} aria-labelledby={`rl-tab-${i}`} hidden={i !== tab}>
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
