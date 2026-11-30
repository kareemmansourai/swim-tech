"use client";

import { useState } from "react";
import Link from "next/link";
import {
  motorIntro,
  motorReferences,
  referencesEn,
  referencesTitle,
  skills,
  summaryEn,
  summaryParagraphs,
  summaryTitle,
} from "@/lib/motor-skills";

const groups = Array.from(new Set(skills.map((s) => s.group)));
const SUMMARY = skills.length;

function Bullets({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-3xl bg-ice p-5">
      <h3 className="mb-3 text-[17px] font-bold text-royal">{title}</h3>
      <ul className="flex flex-col gap-2">
        {items.map((x) => (
          <li key={x} className="flex items-start gap-2.5 text-[16px] leading-[1.8]">
            <span aria-hidden="true" className="mt-[11px] size-2 flex-none rounded-full bg-azure" />
            <span>{x}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function MotorSkillsGuide() {
  const [index, setIndex] = useState(0);
  const skill = index < SUMMARY ? skills[index] : null;

  const items = [
    ...skills.map((s) => ({ key: s.nameEn, badge: String(s.number), label: s.nameAr, group: s.group })),
    { key: "summary", badge: "★", label: "الأهمية بشكل عام", group: "" },
    { key: "refs", badge: "☰", label: "المراجع العلمية", group: "" },
  ];

  return (
    <>
      <section className="relative bg-water px-10 pb-[150px] pt-14 text-white">
        <div className="mx-auto max-w-[1200px]">
          <span className="text-[15px] font-bold text-sky">٠٣ التدريب واللياقة</span>
          <div className="mb-3 mt-2 flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[40px] font-bold leading-[1.2] sm:text-[52px]">المهارات الحركية</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">Basic Motor Skills in Swimming</span>
          </div>
          <p className="max-w-[760px] text-lg leading-[1.9] text-ice-soft">{motorIntro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-royal-navy">{skills.length} مهارة</span>
            {groups.map((g) => (
              <span key={g} className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">{g}</span>
            ))}
          </div>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-[100px] w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      <main className="relative mx-auto -mt-[60px] flex max-w-[1200px] flex-wrap items-start gap-6 px-8 pb-24">
        <nav
          aria-label="قائمة المهارات الحركية"
          className="flex flex-[1_1_320px] flex-col gap-1 rounded-[28px] bg-white p-3.5 shadow-[0_18px_44px_#1457C926] lg:max-w-[400px]"
        >
          {items.map((t, i) => {
            const active = i === index;
            const newGroup = t.group !== "" && t.group !== items[i - 1]?.group;
            return (
              <div key={t.key} className="contents">
                {newGroup && (
                  <p className="px-3 pb-1 pt-3 text-[13px] font-bold text-ink-royal-muted">{t.group}</p>
                )}
                {i === SUMMARY && <div aria-hidden="true" className="my-2 h-px bg-ice-soft" />}
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => setIndex(i)}
                  className={
                    "flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-3 py-2 text-right text-[16px] font-semibold " +
                    (active ? "bg-royal-navy text-white" : "text-royal-navy hover:bg-ice")
                  }
                >
                  <span
                    dir="ltr"
                    className={
                      "flex size-9 flex-none items-center justify-center rounded-xl font-display text-[13px] " +
                      (active ? "bg-azure text-white" : "bg-ice text-royal")
                    }
                  >
                    {t.badge}
                  </span>
                  {t.label}
                </button>
              </div>
            );
          })}
        </nav>

        <article
          key={index}
          aria-live="polite"
          className="flex-[2_1_560px] overflow-hidden rounded-[32px] bg-white shadow-[0_18px_44px_#1457C926]"
        >
          {skill ? (
            <>
              <header className="bg-water p-8 text-white">
                <div className="flex flex-wrap items-center gap-4">
                  <span dir="ltr" className="font-display text-[64px] leading-none text-sky">{skill.number}</span>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-[30px] font-bold leading-[1.3]">{skill.nameAr}</h2>
                    <span dir="ltr" className="text-left text-base text-ice-soft">{skill.nameEn}</span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold text-royal-navy">{skill.group}</span>
                </div>
              </header>
              <div className="flex flex-col gap-5 p-8">
                <section>
                  <h3 className="mb-2 text-sm font-bold text-royal">التعريف</h3>
                  <p className="text-[17px] leading-[1.9]">{skill.definition}</p>
                </section>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5">
                  <Bullets title="الأهمية" items={skill.importance} />
                  <Bullets title="النقاط الأساسية للأداء" items={skill.keyPoints} />
                </div>
                {skill.more && (
                  <Link
                    href={skill.more.href}
                    className="inline-flex h-11 w-fit items-center rounded-full border-2 border-royal-navy px-5 text-[15px] font-bold text-royal-navy no-underline hover:bg-ice"
                  >
                    {skill.more.label} ›
                  </Link>
                )}
              </div>
            </>
          ) : index === SUMMARY ? (
            <>
              <header className="bg-water p-8 text-white">
                <h2 className="text-[30px] font-bold leading-[1.3]">{summaryTitle}</h2>
                <span dir="ltr" className="mt-1 block text-left text-base text-ice-soft">{summaryEn}</span>
              </header>
              <div className="flex flex-col gap-4 p-8">
                {summaryParagraphs.map((p) => (
                  <p key={p} className="text-[17px] leading-[1.9]">{p}</p>
                ))}
              </div>
            </>
          ) : (
            <>
              <header className="bg-water p-8 text-white">
                <h2 className="text-[30px] font-bold leading-[1.3]">{referencesTitle}</h2>
                <span dir="ltr" className="mt-1 block text-left text-base text-ice-soft">{referencesEn}</span>
              </header>
              <ul dir="ltr" className="flex flex-col gap-3 p-8">
                {motorReferences.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-[16px] leading-[1.7]">
                    <span aria-hidden="true" className="mt-[10px] size-2 flex-none rounded-full bg-azure" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </article>
      </main>
    </>
  );
}
