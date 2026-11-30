"use client";

import { useState } from "react";
import Link from "next/link";
import {
  lawsFacts,
  lawsIntro,
  lawsReference,
  startIntro,
  startRules,
  startRulesTitle,
  startTypes,
  strokeRules,
  strokesIntro,
  touchIntro,
  touchRows,
  turnRows,
  turnsGeneral,
  turnsIntro,
  underwaterIntro,
  underwaterNote,
  underwaterRows,
  type StrokeRow,
} from "@/lib/laws";

const tabs = ["المقدمة", "قواعد الأساليب", "البداية", "الدوران", "اللمس والنهاية", "تحت الماء"];

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5";

function Num({ n }: { n: number }) {
  return (
    <span className="flex size-[30px] flex-none items-center justify-center rounded-[10px] bg-royal-navy font-display text-sm font-bold text-white">
      {n}
    </span>
  );
}

function Rules({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {items.map((r) => (
        <li key={r} className="flex gap-2.5 text-[15px] leading-[1.8]">
          <span aria-hidden="true" className="mt-[11px] size-1.5 flex-none rounded-full bg-azure" />
          <span>{r}</span>
        </li>
      ))}
    </ul>
  );
}

function Table({ head, children, label }: { head: string[]; children: React.ReactNode; label: string }) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-ice-soft">
      <table aria-label={label} className="w-full min-w-[520px] border-collapse text-right text-[15px]">
        <thead>
          <tr className="bg-ice">
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 text-sm font-bold text-royal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function StrokeTable({ rows, label, col }: { rows: StrokeRow[]; label: string; col: string }) {
  return (
    <Table head={["الأسلوب", col]} label={label}>
      {rows.map((r) => (
        <tr key={r.stroke} className="border-t border-ice-soft align-top">
          <th scope="row" className="whitespace-nowrap px-4 py-3 font-bold">{r.stroke}</th>
          <td className="px-4 py-3 leading-[1.8]">{r.text}</td>
        </tr>
      ))}
    </Table>
  );
}

function Intro() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="rounded-3xl bg-water px-6 py-5 text-white">
        <p className="text-base leading-[1.9]">{lawsIntro}</p>
      </div>
      <div className={grid}>
        {lawsFacts.map((f) => (
          <div key={f.label} className="flex flex-col gap-1.5 rounded-3xl bg-ice px-5 py-4">
            <strong className="text-sm text-royal">{f.label}</strong>
            <span className="text-base font-semibold leading-[1.7]">{f.text}</span>
          </div>
        ))}
      </div>
      <p className="text-sm leading-[1.8] text-ink-royal-muted">
        المرجع: <span dir="ltr">{lawsReference}</span>
      </p>
    </div>
  );
}

function Strokes() {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{strokesIntro}</p>
      <div className={grid}>
        {strokeRules.map((s, i) => (
          <article key={s.en} className="flex flex-col gap-3 rounded-3xl border border-ice-soft bg-white px-5 py-4 shadow-[0_12px_34px_#1457C91F]">
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{s.title}</strong>
              <span dir="ltr" className="text-sm font-semibold text-azure">{s.en}</span>
            </div>
            <Rules items={s.rules} />
          </article>
        ))}
      </div>
    </div>
  );
}

function Start() {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{startIntro}</p>
      <div className={grid}>
        {startTypes.map((t, i) => (
          <article key={t.title} className="flex flex-col gap-2 rounded-3xl bg-ice px-5 py-4">
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{t.title}</strong>
            </div>
            <p className="text-[15px] leading-[1.8]">{t.text}</p>
            <span className="self-start rounded-full bg-royal-navy px-3 py-1 text-[13px] font-bold text-white">{t.used}</span>
          </article>
        ))}
      </div>
      <div className="flex flex-col gap-3 rounded-3xl border border-ice-soft bg-white px-5 py-4 shadow-[0_12px_34px_#1457C91F]">
        <strong className="text-[17px]">{startRulesTitle}</strong>
        <Rules items={startRules} />
      </div>
    </div>
  );
}

function Turns() {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{turnsIntro}</p>
      <StrokeTable rows={turnRows} label="قواعد الدوران" col="قاعدة الدوران" />
      <div className="rounded-3xl bg-water px-6 py-4 text-white">
        <p className="text-base leading-[1.9]">{turnsGeneral}</p>
      </div>
    </div>
  );
}

function Touch() {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{touchIntro}</p>
      <StrokeTable rows={touchRows} label="قواعد اللمس والنهاية" col="طريقة اللمس" />
    </div>
  );
}

function Underwater() {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-base leading-[1.9]">{underwaterIntro}</p>
      <Table head={["الأسلوب", "المسافة", "القاعدة"]} label="قواعد السباحة تحت الماء">
        {underwaterRows.map((r) => (
          <tr key={r.stroke} className="border-t border-ice-soft align-top">
            <th scope="row" className="whitespace-nowrap px-4 py-3 font-bold">{r.stroke}</th>
            <td className="whitespace-nowrap px-4 py-3 font-semibold text-royal">{r.distance}</td>
            <td className="px-4 py-3 leading-[1.8]">{r.text}</td>
          </tr>
        ))}
      </Table>
      <div className="rounded-3xl bg-water px-6 py-4 text-white">
        <p className="text-base leading-[1.9]">{underwaterNote}</p>
      </div>
    </div>
  );
}

export default function LawsGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [<Intro key="0" />, <Strokes key="1" />, <Start key="2" />, <Turns key="3" />, <Touch key="4" />, <Underwater key="5" />];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#rules" className="text-ice-soft no-underline hover:text-white">القوانين والمسابقات</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">القواعد القانونية</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">القواعد القانونية</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Stroke Laws and Competition Rules</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{lawsIntro}</p>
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
                id={`lw-tab-${i}`}
                aria-selected={i === tab}
                aria-controls={`lw-panel-${i}`}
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
            <div key={i} role="tabpanel" id={`lw-panel-${i}`} aria-labelledby={`lw-tab-${i}`} hidden={i !== tab}>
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
