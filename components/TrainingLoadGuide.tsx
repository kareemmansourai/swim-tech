"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  arabicReferences,
  causes,
  commonMistakes,
  corrections,
  effects,
  foreignReferences,
  loadElements,
  loadImportance,
  loadCurve,
  loadIntro,
  loadTypes,
  loadTypesTitle,
  rpeScale,
  sessionRpe,
} from "@/lib/training-load";

const tabs = ["التعريف والأهمية", "عناصر الحمل", rpeScale.tab, loadCurve.tab, "الأخطاء الشائعة", "الأسباب والتأثير", "طرق التصحيح", "المراجع"];

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-3.5";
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

function List({ title, items, kind }: { title: string; items: string[]; kind: "ok" | "no" }) {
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

function Basics() {
  return (
    <div className="flex flex-col gap-3.5">
      <h3 className="text-lg font-bold">{loadTypesTitle}</h3>
      <div className={grid}>
        {loadTypes.map((t, i) => (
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
      <List title={loadImportance.title} items={loadImportance.items} kind="ok" />
    </div>
  );
}

function Elements() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
        {loadElements.map((e, i) => (
          <article key={e.en} className={panel}>
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{e.title}</strong>
            </div>
            <EnChip>{e.en}</EnChip>
            <p className="text-[15px] leading-[1.8]">{e.text}</p>
          </article>
        ))}
      </div>
      <div className="flex flex-col gap-1.5 rounded-3xl bg-water px-6 py-5 text-white">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <strong className="text-[20px]">{sessionRpe.title}</strong>
          <span dir="ltr" className="text-sm font-semibold text-sky">{sessionRpe.en}</span>
        </div>
        <p className="text-base leading-[1.9]">{sessionRpe.formula}</p>
      </div>
    </div>
  );
}


const NAVY = "var(--color-royal-navy)";
const ROYAL = "var(--color-royal)";
const AZURE = "var(--color-azure)";
const SKY = "var(--color-sky)";

/** Smooth curve through sampled points, so the shape follows a real formula */
function sample(x0: number, x1: number, fn: (x: number) => number, step = 10) {
  const pts: string[] = [];
  for (let x = x0; x < x1; x += step) pts.push(`${x.toFixed(1)} ${fn(x).toFixed(1)}`);
  pts.push(`${x1.toFixed(1)} ${fn(x1).toFixed(1)}`);
  return "M" + pts.join(" L");
}

function Arrows() {
  return (
    <defs>
      {[
        ["a-navy", NAVY],
        ["a-royal", ROYAL],
        ["a-azure", AZURE],
        ["a-sky", SKY],
      ].map(([id, color]) => (
        <marker key={id} id={id} viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="15" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={color} />
        </marker>
      ))}
    </defs>
  );
}

function ChartFrame({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]">
      <div className="bg-ice px-[18px] py-2.5">
        <h3 className="text-base font-bold text-royal">{title}</h3>
      </div>
      <div className="overflow-x-auto px-3 py-3">
        <svg role="img" aria-label={label} viewBox="0 0 760 420" className="mx-auto block h-auto w-full min-w-[640px] max-w-[820px]">
          <Arrows />
          {children}
        </svg>
      </div>
    </div>
  );
}

function LoadChart() {
  const c = loadCurve.chart1;
  const left = 70;
  const base = 330;
  const top = 90;
  const plateau = 400;
  const rise = (x: number) => base - (base - top) * ((1 - Math.exp(-(x - left) / 90)) / (1 - Math.exp(-(plateau - left) / 90)));
  const restBase = 325;
  const k = Math.LN2 / 90; // half of the drop after the first rest zone
  const fall = (x: number) => restBase - (restBase - top) * Math.exp(-k * (x - plateau));
  const zones = [plateau, 490, 580, 670];
  const half = fall(490);
  return (
    <ChartFrame title={c.title} label={c.label}>
      <g stroke={NAVY} strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d={`M${left} ${base} V30`} markerEnd="url(#a-navy)" />
        <path d={`M${left} ${base} H735`} markerEnd="url(#a-navy)" />
      </g>
      {zones.map((x) => (
        <line key={x} x1={x} x2={x} y1="40" y2={base} stroke={AZURE} strokeWidth="1.5" strokeDasharray="5 5" />
      ))}
      <path d={sample(left, plateau, rise)} stroke={NAVY} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d={sample(plateau, zones[3], fall)} stroke={ROYAL} strokeWidth="4" fill="none" strokeLinecap="round" />
      <line x1="320" x2="490" y1={half} y2={half} stroke={NAVY} strokeWidth="1.5" />
      <g fill={NAVY} textAnchor="middle" fontSize="15" fontWeight="700">
        <text x="30" y="185" transform="rotate(-90 30 185)" fontSize="17">{c.yAxis}</text>
        <text x="728" y="356" fontSize="17">{c.xAxis}</text>
        <text x="185" y="62">{c.stimulus[0]}</text>
        <text x="185" y="84">{c.stimulus[1]}</text>
        <text x="445" y="62">{c.positiveRest[0]}</text>
        <text x="445" y="82">{c.positiveRest[1]}</text>
        <text x="405" y={half - 9} direction="rtl">{c.half}</text>
        <text x="535" y="378">{c.fullRest}</text>
      </g>
      <g fill={ROYAL} textAnchor="middle" fontSize="30" fontWeight="700">
        {["1", "2", "3"].map((n, i) => (
          <text key={n} x={(zones[i] + zones[i + 1]) / 2} y="140">{n}</text>
        ))}
      </g>
      <g stroke={NAVY} strokeWidth="2">
        <line x1={plateau} x2={zones[3]} y1="345" y2="345" />
        <line x1={plateau} x2={plateau} y1="339" y2="351" />
        <line x1={zones[3]} x2={zones[3]} y1="339" y2="351" />
      </g>
    </ChartFrame>
  );
}

function PhasesChart() {
  const c = loadCurve.chart2;
  const left = 150;
  const colW = 120;
  const base = 230;
  const cols = [0, 1, 2, 3, 4, 5].map((i) => left + i * colW);
  return (
    <ChartFrame title={c.title} label={c.label}>
      <g stroke={AZURE} strokeWidth="1.5" strokeDasharray="5 5">
        {cols.slice(1, 5).map((x) => (
          <line key={x} x1={x} x2={x} y1="90" y2="385" />
        ))}
      </g>
      <g stroke={NAVY} strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d={`M${left} 385 V80`} markerEnd="url(#a-navy)" />
        <path d={`M${left} ${base} H752`} markerEnd="url(#a-navy)" />
      </g>
      <g fill="none" strokeWidth="6" strokeLinecap="round">
        <path d={`M${left} ${base} C170 325 215 350 260 352`} stroke={NAVY} markerEnd="url(#a-navy)" />
        <path d="M282 352 C325 350 362 300 390 238" stroke={ROYAL} markerEnd="url(#a-royal)" />
        <path d={`M392 ${base} C440 150 470 108 520 108 C570 108 600 190 624 224`} stroke={AZURE} markerEnd="url(#a-azure)" />
        <path d="M636 236 C672 242 702 262 744 264" stroke={SKY} markerEnd="url(#a-sky)" />
      </g>
      <g fill={NAVY} textAnchor="middle" fontWeight="700">
        {c.phases.map((p, i) => (
          <g key={p[1]}>
            <text x={left + colW * i + colW / 2} y="34" fontSize="14">{p[0]}</text>
            <text x={left + colW * i + colW / 2} y="54" fontSize="14">{p[1]}</text>
            <text x={left + colW * i + colW / 2} y="80" fontSize="22" fill={ROYAL}>{i + 1}</text>
          </g>
        ))}
        <text x="24" y="235" transform="rotate(-90 24 235)" fontSize="16">{c.yAxis}</text>
        <g textAnchor="end" fontSize="14">
          <text x="140" y="112">{c.improve}</text>
          <text x="140" y={base - 6}>{c.level[0]}</text>
          <text x="140" y={base + 12}>{c.level[1]}</text>
          <text x="140" y="372">{c.drop}</text>
        </g>
        <text x="232" y={base - 12} fontSize="14" fontWeight="600">{c.loadFatigue}</text>
      </g>
    </ChartFrame>
  );
}

function RpeScale() {
  const r = rpeScale;
  let start = 0;
  const zoneAt: Record<number, (typeof r.zones)[number]> = {};
  r.zones.forEach((z) => {
    zoneAt[start] = z;
    start += z.span;
  });
  const th = "px-3 py-3 text-center text-[15px] font-bold text-white";
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-1 rounded-3xl bg-water px-6 py-5 text-white">
        <h3 className="text-[20px] font-bold leading-[1.6]">{r.title}</h3>
        <p className="text-[15px] leading-[1.8] text-sky">{r.subtitle}</p>
      </div>
      <div className="overflow-x-auto rounded-3xl">
        <table className="w-full min-w-[480px] border-separate border-spacing-0 overflow-hidden rounded-3xl text-center">
          <thead>
            <tr className="bg-royal-navy">
              {r.headers.map((h) => (
                <th key={h} scope="col" className={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {r.rows.map((row, i) => {
              const z = zoneAt[i];
              const text = (light?: boolean) => (light ? "text-white" : "text-royal-navy");
              return (
                <tr key={i} style={{ backgroundColor: row.bg }} className={text(row.light)}>
                  <th scope="row" className="border-t border-white/60 px-3 py-2.5 text-[15px] font-bold">{row.label}</th>
                  <td className="border-t border-white/60 px-3 py-2.5 text-[20px] font-extrabold">{row.value}</td>
                  {z && (
                    <td
                      rowSpan={z.span}
                      style={{ backgroundColor: z.bg }}
                      className={"border-t border-s border-white/60 px-3 py-2.5 " + text(z.light)}
                    >
                      <strong className="block text-[16px] leading-[1.7]">{z.title}</strong>
                      <span className="block text-[14px] leading-[1.7]">{z.text}</span>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-1.5 rounded-3xl bg-ice px-5 py-4">
        <p className="text-[15px] leading-[1.8]">{r.note}</p>
        <p dir="rtl" className="text-[15px] font-bold leading-[1.8]">{r.formula}</p>
      </div>
    </div>
  );
}

function Curves() {
  return (
    <div className="flex flex-col gap-3.5">
      <LoadChart />
      <PhasesChart />
    </div>
  );
}

function Corrections() {
  return (
    <div className="flex flex-col gap-3.5">
      <h3 className="text-lg font-bold">{corrections.title}</h3>
      <div className={grid}>
        {corrections.items.map((c, i) => (
          <article key={c.title} className={panel}>
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <strong className="text-[17px]">{c.title}</strong>
            </div>
            <p className="text-[15px] leading-[1.8]">{c.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function References() {
  const list = "flex flex-col gap-2.5 ps-[22px] text-[15px] leading-[1.7] text-ink-royal-muted";
  return (
    <div className="flex flex-col gap-3.5">
      <section className="rounded-3xl bg-ice px-6 py-5">
        <h3 className="mb-3 text-[22px] font-bold">المراجع العلمية</h3>
        <ol dir="ltr" className={list + " list-decimal text-left"}>
          {foreignReferences.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </section>
      <section className="rounded-3xl bg-ice px-6 py-5">
        <h3 className="mb-3 text-[19px] font-bold">مراجع عربية</h3>
        <ol className={list + " list-decimal"}>
          {arabicReferences.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export default function TrainingLoadGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [
    <Basics key="0" />,
    <Elements key="1" />,
    <RpeScale key="rpe" />,
    <Curves key="curves" />,
    <List key="2" title={commonMistakes.title} items={commonMistakes.items} kind="no" />,
    <div key="3" className={grid}>
      <List title={causes.title} items={causes.items} kind="no" />
      <List title={effects.title} items={effects.items} kind="no" />
    </div>,
    <Corrections key="4" />,
    <References key="5" />,
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#training" className="text-ice-soft no-underline hover:text-white">التدريب واللياقة</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">الحمل التدريبي</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">الحمل التدريبي</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Training Load</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{loadIntro}</p>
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
              id={`tl-tab-${i}`}
              aria-selected={i === tab}
              aria-controls={`tl-panel-${i}`}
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
            <div key={i} role="tabpanel" id={`tl-panel-${i}`} aria-labelledby={`tl-tab-${i}`} hidden={i !== tab}>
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
