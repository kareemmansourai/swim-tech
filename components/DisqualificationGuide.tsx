"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  dqConcept,
  dqReferences,
  falseStart,
  generalViolations,
  medleyOrder,
  penalties,
  relay,
  strokeRules,
  touchSummary,
  transitions,
} from "@/lib/disqualification";

const tabs = ["مفهوم DQ", "أخطاء البداية", "مخالفات الأساليب", "الانتقال", "التتابع", "مخالفات عامة", "الملخص والمراجع"];

const card = "rounded-[28px] border border-ice-soft bg-white shadow-[0_12px_34px_#1457C91F]";

function EnChip({ children }: { children: string }) {
  return (
    <span dir="ltr" className="rounded-full bg-ice px-2.5 py-[3px] text-[13px] font-bold text-royal">
      {children}
    </span>
  );
}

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

function Concept() {
  return (
    <div className={card + " flex flex-wrap gap-[18px] px-6 py-5"}>
      <div className="flex flex-[2_1_420px] flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <strong className="text-[22px]">{dqConcept.whatTitle}</strong>
          <EnChip>{dqConcept.whatEn}</EnChip>
        </div>
        <p className="text-base leading-[1.9]">{dqConcept.whatText}</p>
      </div>
      <div className="flex flex-[1_1_260px] flex-col gap-1.5 rounded-3xl bg-water px-5 py-4 text-white">
        <strong className="text-base text-sky">{dqConcept.whoTitle}</strong>
        <p className="text-[15px] leading-[1.9]">{dqConcept.whoText}</p>
      </div>
    </div>
  );
}

function FalseStart() {
  return (
    <div className={card + " flex flex-col gap-3.5 px-6 py-5"}>
      <div className="flex flex-wrap items-center gap-2.5">
        <strong className="text-[22px]">{falseStart.title}</strong>
        <EnChip>{falseStart.en}</EnChip>
      </div>
      <p className="text-base leading-[2]">{falseStart.text}</p>

      <div className="text-[15px] font-bold text-royal">أبرز صور أخطاء الانطلاق</div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3">
        {falseStart.forms.map((f) => (
          <div key={f.title} className="flex flex-col gap-1.5 rounded-[20px] bg-ice px-[18px] py-4">
            <strong className="text-base">{f.title}</strong>
            <span className="text-[15px] leading-[1.8]">{f.text}</span>
          </div>
        ))}
      </div>

      <div className="text-[15px] font-bold text-royal">أين يبدأ كل سباق؟</div>
      <div className="flex flex-wrap gap-3">
        {falseStart.startPlaces.map((p) => (
          <div key={p.title} className="flex-[1_1_220px] rounded-[20px] border-[1.5px] border-dashed border-sky bg-white px-[18px] py-3.5">
            <strong className="text-[15px] text-royal">{p.title}</strong>
            <div className="mt-1 text-[15px] leading-[1.8]">{p.text}</div>
          </div>
        ))}
      </div>

      <div>
        <div className="pb-2 text-lg font-bold">{falseStart.casesTitle}</div>
        {falseStart.cases.map((c, i) => (
          <div key={c.title} className="flex items-start gap-3.5 border-t border-ice-soft py-3.5">
            <span className="flex size-[34px] flex-none items-center justify-center rounded-xl bg-royal-navy font-display font-bold text-white">
              {i + 1}
            </span>
            <div>
              <strong className="text-base">{c.title}</strong>
              <div className="mt-0.5 text-[15px] leading-[1.8] text-ink-royal-muted">{c.text}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Strokes() {
  const [sel, setSel] = useState(0);
  const s = strokeRules[sel];
  return (
    <div className="flex flex-col gap-3.5">
      <div role="tablist" aria-label="الأساليب" className="flex flex-wrap gap-2">
        {strokeRules.map((r, i) => (
          <button
            key={r.en}
            role="tab"
            aria-selected={i === sel}
            type="button"
            onClick={() => setSel(i)}
            className={
              "h-[42px] cursor-pointer rounded-full border-2 px-[18px] text-[15px] " +
              (i === sel
                ? "border-royal-navy bg-royal-navy font-bold text-white"
                : "border-ice-line bg-white font-semibold text-royal-navy hover:bg-ice")
            }
          >
            {r.ar}
          </button>
        ))}
      </div>

      <div className={card + " overflow-hidden"}>
        <div className="flex flex-wrap items-center gap-3 bg-water px-[22px] py-3.5 text-white">
          <h3 className="flex-[1_1_160px] text-[22px] font-bold">
            {s.ar}
            <span dir="ltr" className="ms-2.5 text-[13px] font-semibold text-ice-soft">{s.en}</span>
          </h3>
          <span className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold text-royal-navy">اللمس: {s.touch}</span>
        </div>
        <div className="flex flex-wrap">
          <div className="flex-[1_1_260px] bg-ice px-[22px] py-4">
            <strong className="text-[15px] text-royal">الأداء القانوني</strong>
            <ul className="mt-2 flex flex-col gap-2">
              {s.legal.map((t) => (
                <Row key={t} kind="ok">{t}</Row>
              ))}
            </ul>
          </div>
          <div className="flex flex-[2_1_380px] flex-col gap-2.5 px-[22px] py-4">
            <strong className="text-[15px]">أهم المخالفات</strong>
            {s.violations.map((g) => (
              <div key={g.group} className="flex flex-col gap-1.5">
                <strong className="self-start rounded-full bg-ice px-2.5 py-[3px] text-[13px] text-royal-navy">{g.group}</strong>
                <ul className="flex flex-col gap-1.5">
                  {g.items.map((t) => (
                    <Row key={t} kind="no">{t}</Row>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Transitions() {
  return (
    <div className="flex flex-col gap-[18px]">
      <div className={card + " px-[26px] py-[22px]"}>
        <strong className="mb-1.5 block text-[15px] text-royal">ترتيب الفردي المتنوع (Individual Medley)</strong>
        <ol className="flex flex-wrap items-center gap-2.5">
          {medleyOrder.map((m, i) => (
            <li key={m.en} className="flex items-center gap-2.5">
              {i > 0 && <span aria-hidden="true" className="text-xl text-sky">‹</span>}
              <span className="flex items-center gap-2 rounded-full bg-royal-navy px-4 py-2 text-[15px] font-bold text-white">
                <span className="flex size-[22px] items-center justify-center rounded-full bg-azure text-xs">{i + 1}</span>
                {m.ar}
                <span dir="ltr" className="text-xs font-normal text-ice-soft">{m.en}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-[18px]">
        {transitions.map((t) => (
          <article key={t.title} className={card + " flex flex-col gap-2 px-5 py-4"}>
            <h3 className="text-xl font-bold">{t.title}</h3>
            <ul className="flex flex-col gap-2.5">
              {t.legal.map((l) => (
                <Row key={l} kind="ok">{l}</Row>
              ))}
            </ul>
            <div className="flex gap-2.5 rounded-[18px] bg-ice px-3.5 py-3 text-sm leading-[1.8]">
              <Mark kind="no" />
              <span><strong>المخالفة:</strong> {t.violation}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Relay() {
  return (
    <div className="flex flex-col gap-[18px]">
      <div className={card + " flex flex-col gap-3 px-6 py-5"}>
        <h3 className="text-[22px] font-bold">{relay.orderTitle}</h3>
        <p className="text-[15px] leading-[1.8] text-ink-royal-muted">{relay.orderNote}</p>
        <ol className="flex flex-wrap gap-2.5">
          {relay.order.map((m, i) => (
            <li key={m.en} className="flex items-center gap-2.5 rounded-full bg-royal-navy px-4 py-2 font-bold text-white">
              <span className="font-display text-sm text-sky">{i + 1}</span>
              {m.ar}
              <span dir="ltr" className="text-xs font-normal text-ice-soft">{m.en}</span>
            </li>
          ))}
        </ol>
        <div className="mt-1 text-[15px] font-bold text-royal">{relay.teamTitle}</div>
        <ul className="flex flex-col gap-2.5">
          {relay.team.map((t) => (
            <Row key={t} kind="no">{t}</Row>
          ))}
        </ul>
        <p className="rounded-[18px] bg-ice px-4 py-3 text-[15px] font-bold">{relay.teamPenalty}</p>
      </div>

      <div className={card + " flex flex-col gap-3.5 px-6 py-5"}>
        <div className="flex flex-wrap items-center gap-2.5">
          <strong className="text-[22px]">{relay.takeoverTitle}</strong>
          <EnChip>{relay.takeoverEn}</EnChip>
        </div>
        <p className="text-[15px] leading-[1.8]">{relay.takeoverText}</p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3">
          {relay.takeovers.map((t) => (
            <div key={t.title} className="flex flex-col gap-1.5 rounded-[20px] bg-ice px-[18px] py-4">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-base">{t.title}</strong>
                {t.en && <EnChip>{t.en}</EnChip>}
              </div>
              <span className="text-[15px] leading-[1.8]">{t.text}</span>
              <span className={"self-start rounded-full px-3 py-1 text-xs font-bold " + (t.dq ? "bg-royal-navy text-white" : "border-[1.5px] border-ice-line")}>
                {t.dq ? "استبعاد" : "ليست مخالفة"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className={card + " flex flex-col gap-3 px-6 py-5"}>
        <div className="text-[15px] font-bold text-royal">{relay.otherTitle}</div>
        <ul className="flex flex-col gap-2.5">
          {relay.other.map((t) => (
            <Row key={t} kind="no">{t}</Row>
          ))}
        </ul>
        <p className="rounded-[18px] border-[1.5px] border-dashed border-sky px-4 py-3 text-[15px] leading-[1.8]">{relay.note}</p>
      </div>
    </div>
  );
}

function General() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-[18px]">
      {generalViolations.map((g) => (
        <article key={g.title} className={card + " flex flex-col gap-1.5 px-5 py-4"}>
          <div className="flex items-center gap-2.5">
            <Mark kind="no" />
            <strong className="text-lg">{g.title}</strong>
          </div>
          {g.en && <span dir="ltr" className="self-start rounded-full bg-ice px-2.5 py-[3px] text-[13px] font-bold text-royal">{g.en}</span>}
          <p className="text-[15px] leading-[1.9]">{g.text}</p>
        </article>
      ))}
    </div>
  );
}

function Summary() {
  return (
    <div className="flex flex-col gap-[18px]">
      <div className={card + " overflow-hidden"}>
        <div className="px-[26px] py-[18px] text-[22px] font-bold">ملخص قواعد لمس الحائط</div>
        {touchSummary.map((r, i) => (
          <div key={r.label} className={"flex flex-wrap gap-x-5 gap-y-1 border-t border-ice-soft px-[26px] py-3.5 " + (i % 2 === 0 ? "bg-ice" : "bg-white")}>
            <strong className="basis-[150px] text-base text-royal">{r.label}</strong>
            <span className="flex-[1_1_240px] text-base">{r.text}</span>
          </div>
        ))}
      </div>
      <div className={card + " overflow-hidden"}>
        <div className="px-[26px] py-[18px] text-[22px] font-bold">من يُستبعد؟</div>
        {penalties.map((r, i) => (
          <div key={r.violation} className={"flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-ice-soft px-[26px] py-3.5 " + (i % 2 === 0 ? "bg-ice" : "bg-white")}>
            <span className="flex-[1_1_260px] text-base">{r.violation}</span>
            <span className={"rounded-full px-3.5 py-1 text-[13px] font-bold " + (r.decision === "الفريق" ? "bg-royal-navy text-white" : "border-[1.5px] border-royal text-royal-navy")}>
              استبعاد {r.decision}
            </span>
          </div>
        ))}
      </div>
      <div id="refs" className={card + " px-7 py-[26px]"}>
        <h3 className="mb-3 text-[22px] font-bold">المراجع والمصادر العلمية</h3>
        <ol dir="ltr" className="flex list-decimal flex-col gap-2.5 ps-[22px] text-left text-[15px] leading-[1.7] text-ink-royal-muted">
          {dqReferences.map((r) => (
            <li key={r.text}>
              {r.text}
              {r.url && (
                <>
                  <br />
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="break-all text-royal underline">{r.url}</a>
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function DisqualificationGuide() {
  const [tab, setTab] = useState(0);
  const last = tabs.length - 1;
  const panels = [<Concept key="0" />, <FalseStart key="1" />, <Strokes key="2" />, <Transitions key="3" />, <Relay key="4" />, <General key="5" />, <Summary key="6" />];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[84px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-1.5">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#rules" className="text-ice-soft no-underline hover:text-white">القوانين</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">الاستبعاد وأخطاؤه</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[40px]">الاستبعاد وأخطاؤه</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Disqualifications and Legal Errors</span>
          </div>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-20 w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      <main className="relative mx-auto -mt-[52px] max-w-[1100px] px-8 pb-[50px]">
        <div className="flex flex-col gap-4 rounded-[28px] border border-ice-soft bg-white px-5 py-4 shadow-[0_18px_44px_#1457C92E]">
          <div role="tablist" aria-label="أقسام الصفحة" className="flex flex-wrap gap-2">
            {tabs.map((t, i) => (
              <button
                key={t}
                role="tab"
                id={`dq-tab-${i}`}
                aria-selected={i === tab}
                aria-controls={`dq-panel-${i}`}
                type="button"
                onClick={() => setTab(i)}
                className={
                  "h-[42px] cursor-pointer rounded-full border-2 px-[18px] text-[15px] " +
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
            <div key={i} role="tabpanel" id={`dq-panel-${i}`} aria-labelledby={`dq-tab-${i}`} hidden={i !== tab}>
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
