"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "firebase/auth";
import { watchAuth } from "@/lib/auth";
import { getProfile, type Profile } from "@/lib/profile";
import {
  allQuestions,
  emptyPlan,
  generateAndSavePlan,
  getGeneratedPlan,
  getPlanAnswers,
  planErrorMessage,
  planPage,
  planSteps,
  reviewStepTitle,
  savePlanAnswers,
  type PlanAnswers,
  type PlanQuestion,
} from "@/lib/plan";

const stepTitles = [...planSteps.map((s) => s.title), reviewStepTitle];
const REVIEW = planSteps.length;

function Options({ q, answers, onPick }: { q: PlanQuestion; answers: PlanAnswers; onPick: (id: PlanQuestion["id"], v: string) => void }) {
  const current = answers[q.id];
  return (
    <div className="flex flex-col gap-2.5">
      <strong id={`pq-${q.id}`} className="text-base text-royal">{q.title}</strong>
      {q.hint && <span className="text-[13px] text-ink-royal-muted">{q.hint}</span>}
      <div role={q.multi ? "group" : "radiogroup"} aria-labelledby={`pq-${q.id}`} className="flex flex-wrap gap-2">
        {q.options.map((o) => {
          const on = Array.isArray(current) ? current.includes(o) : current === o;
          return (
            <button
              key={o}
              type="button"
              role={q.multi ? undefined : "radio"}
              aria-checked={q.multi ? undefined : on}
              aria-pressed={q.multi ? on : undefined}
              onClick={() => onPick(q.id, o)}
              className={
                "min-h-11 cursor-pointer rounded-full border-2 px-[18px] text-[15px] " +
                (on
                  ? "border-royal-navy bg-royal-navy font-bold text-white"
                  : "border-ice-line bg-white font-semibold text-royal-navy hover:bg-ice")
              }
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function TrainingPlanForm() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [answers, setAnswers] = useState<PlanAnswers>(emptyPlan);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  // exists: she already has a saved plan, form: filling in the questions, generating: waiting for the AI, failed: answers saved but no plan
  const [phase, setPhase] = useState<"form" | "exists" | "generating" | "failed">("form");
  const [failMsg, setFailMsg] = useState("");

  useEffect(
    () =>
      watchAuth(async (u) => {
        if (!u) {
          router.replace("/login");
          return;
        }
        setUser(u);
        const [p, a, g] = await Promise.allSettled([getProfile(u.uid), getPlanAnswers(u.uid), getGeneratedPlan(u.uid)]);
        if (p.status === "fulfilled") setProfile(p.value);
        if (a.status === "fulfilled" && a.value) setAnswers(a.value);
        // A saved plan is never replaced unless she asks for a new one
        if (g.status === "fulfilled" && g.value) setPhase("exists");
        setReady(true);
      }),
    [router],
  );

  function pick(id: PlanQuestion["id"], value: string) {
    setAnswers((a) => {
      const cur = a[id];
      if (Array.isArray(cur)) return { ...a, [id]: cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value] };
      return { ...a, [id]: value };
    });
  }

  async function submit() {
    if (!user) return;
    if (!answers.goal || !answers.years || !answers.days) {
      setError(planPage.required);
      return;
    }
    setSaving(true);
    setError("");
    try {
      await savePlanAnswers(user.uid, answers);
    } catch (e) {
      console.error("Could not save the training plan answers", e);
      setError(planPage.saveError);
      setSaving(false);
      return;
    }
    setSaving(false);
    await generate();
  }

  async function generate() {
    if (!user) return;
    setPhase("generating");
    try {
      await generateAndSavePlan(user, profile, answers);
      router.push("/profile#plan");
    } catch (e) {
      console.error("Could not generate the training plan", e);
      setFailMsg(planErrorMessage(e));
      setPhase("failed");
    }
  }

  function go(n: number) {
    setError("");
    setStep(Math.max(0, Math.min(REVIEW, n)));
  }

  const chips = profile
    ? [
        profile.name,
        profile.age !== null ? `${profile.age} سنة` : "",
        profile.height !== null ? `${profile.height} سم` : "",
        profile.weight !== null ? `${profile.weight} كجم` : "",
        profile.level,
        profile.comfort ? `${profile.comfort} في الماء` : "",
      ].filter(Boolean)
    : [];

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[92px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <Link href="/#sections" className="text-ice-soft no-underline hover:text-white">المهارات</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">{planPage.title}</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[42px]">{planPage.title}</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">{planPage.en}</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">{planPage.intro}</p>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-20 w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      <main className="relative mx-auto -mt-14 flex max-w-[1000px] flex-col gap-4 px-8 pb-[50px]">
        {!ready ? (
          <p className="w-full py-24 text-center text-base font-semibold text-ink-royal-muted">جارٍ التحميل...</p>
        ) : (
          <>
            {phase !== "exists" && (
              <>
            <div className="rounded-[28px] border border-ice-soft bg-white px-6 pb-3.5 pt-[18px] shadow-[0_18px_44px_#1457C92E]">
              <div role="tablist" aria-label="خطوات الاستبيان" className="relative flex items-start justify-between gap-1">
                <div aria-hidden="true" className="absolute inset-x-[10%] top-[19px] h-[3px] rounded-full bg-ice-line" />
                {stepTitles.map((t, i) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    id={`tp-tab-${i}`}
                    aria-selected={i === step}
                    aria-controls={`tp-panel-${i}`}
                    onClick={() => go(i)}
                    className="relative flex flex-1 cursor-pointer flex-col items-center gap-2 border-0 bg-transparent"
                  >
                    <span
                      className={
                        "flex size-10 items-center justify-center rounded-full border-[3px] text-base font-bold " +
                        (i === step ? "border-sky bg-royal-navy text-white" : "border-ice-line bg-white text-royal")
                      }
                    >
                      {i < step ? "✓" : i + 1}
                    </span>
                    <span className="text-[13px] font-bold leading-[1.4] text-royal-navy">{t}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 rounded-[20px] border border-dashed border-sky bg-white px-4 py-2.5">
              <strong className="text-[13px] text-royal">من ملفك الشخصي</strong>
              {chips.map((c) => (
                <span key={c} className="rounded-full bg-ice px-3 py-[5px] text-[13px] font-bold">{c}</span>
              ))}
              {chips.length === 0 && <span className="text-[13px] text-ink-royal-muted">لم تُسجَّل بياناتك بعد.</span>}
              <Link href="/profile" className="ms-auto text-[13px] font-bold text-royal hover:text-royal-navy">تعديل بياناتي</Link>
            </div>

              </>
            )}

            <div className="flex flex-col gap-5 rounded-[28px] border border-ice-soft bg-white px-7 py-6 shadow-[0_18px_44px_#1457C92E]">
              {phase === "exists" ? (
                <div className="flex flex-col items-center gap-3 px-2.5 py-[30px] text-center">
                  <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-water text-[30px] font-bold text-white">✓</span>
                  <strong className="text-2xl">{planPage.existsTitle}</strong>
                  <span className="max-w-[460px] text-[15px] leading-[1.9] text-ink-royal-muted">{planPage.existsText}</span>
                  <div className="flex flex-wrap justify-center gap-2.5">
                    <Link
                      href="/profile#plan"
                      className="inline-flex h-11 items-center rounded-full bg-royal-navy px-[22px] text-[15px] font-bold text-white no-underline hover:bg-royal"
                    >
                      عرض خطتي
                    </Link>
                    <button
                      type="button"
                      onClick={() => setPhase("form")}
                      className="h-11 cursor-pointer rounded-full border-2 border-ice-line bg-white px-[22px] text-[15px] font-bold text-royal-navy hover:bg-ice"
                    >
                      إنشاء خطة جديدة
                    </button>
                  </div>
                </div>
              ) : phase !== "form" ? (
                <div className="flex flex-col items-center gap-3 px-2.5 py-[30px] text-center">
                  {phase === "generating" ? (
                    <>
                      <span aria-hidden="true" className="size-14 animate-spin rounded-full border-4 border-ice-line border-t-royal" />
                      <strong role="status" className="text-2xl">{planPage.generatingTitle}</strong>
                      <span className="max-w-[460px] text-[15px] leading-[1.9] text-ink-royal-muted">{planPage.generatingText}</span>
                    </>
                  ) : (
                    <>
                      <strong className="text-2xl">{planPage.failTitle}</strong>
                      <span role="alert" className="max-w-[460px] text-[15px] font-bold leading-[1.9] text-[#8A1F1F]">{failMsg}</span>
                      <span className="max-w-[460px] text-[15px] leading-[1.9] text-ink-royal-muted">{planPage.failText}</span>
                      <div className="flex flex-wrap justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={generate}
                          className="h-11 cursor-pointer rounded-full bg-royal-navy px-[22px] text-[15px] font-bold text-white hover:bg-royal"
                        >
                          حاولي مرة أخرى
                        </button>
                        <Link
                          href="/profile#plan"
                          className="inline-flex h-11 items-center rounded-full border-2 border-ice-line bg-white px-[22px] text-[15px] font-bold text-royal-navy no-underline hover:bg-ice"
                        >
                          الذهاب إلى ملفي
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <>
                  {planSteps.map((s, i) => (
                    <div
                      key={s.title}
                      role="tabpanel"
                      id={`tp-panel-${i}`}
                      aria-labelledby={`tp-tab-${i}`}
                      hidden={i !== step}
                      className="flex flex-col gap-5"
                    >
                      {s.questions.map((q) => (
                        <Options key={q.id} q={q} answers={answers} onPick={pick} />
                      ))}
                      {s.notes && (
                        <div className="flex flex-col gap-2">
                          <label htmlFor="tp-notes" className="text-base font-bold text-royal">{planPage.notesTitle}</label>
                          <textarea
                            id="tp-notes"
                            rows={4}
                            maxLength={500}
                            placeholder={planPage.notesPlaceholder}
                            value={answers.notes}
                            onChange={(e) => setAnswers((a) => ({ ...a, notes: e.target.value }))}
                            className="w-full resize-y rounded-[18px] border-[1.5px] border-ice-line px-4 py-3 text-base text-royal-navy"
                          />
                        </div>
                      )}
                    </div>
                  ))}

                  <div
                    role="tabpanel"
                    id={`tp-panel-${REVIEW}`}
                    aria-labelledby={`tp-tab-${REVIEW}`}
                    hidden={step !== REVIEW}
                    className="flex flex-col gap-3.5"
                  >
                    <strong className="text-[19px] text-royal">{planPage.reviewTitle}</strong>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-2.5">
                      {allQuestions.map((q) => {
                        const v = answers[q.id];
                        const text = Array.isArray(v) ? v.join("، ") : v;
                        return (
                          <div key={q.id} className="flex flex-col gap-0.5 rounded-[18px] bg-ice px-4 py-2.5">
                            <span className="text-xs font-semibold text-ink-royal-muted">{q.title}</span>
                            <strong className="text-[15px] leading-[1.6]">{text || "لم تُحدد"}</strong>
                          </div>
                        );
                      })}
                      <div className="flex flex-col gap-0.5 rounded-[18px] bg-ice px-4 py-2.5">
                        <span className="text-xs font-semibold text-ink-royal-muted">ملاحظات للمدربة</span>
                        <strong className="text-[15px] leading-[1.6]">{answers.notes.trim() || "لا توجد"}</strong>
                      </div>
                    </div>
                    {error && (
                      <div role="alert" className="rounded-2xl border-[1.5px] border-[#E9B4B4] bg-[#FFF1F1] px-4 py-2.5 text-sm font-bold text-[#8A1F1F]">
                        {error}
                      </div>
                    )}
                    <span className="text-[13px] leading-[1.8] text-ink-royal-muted">{planPage.reviewNote}</span>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between gap-2.5">
                    <div className="min-w-[110px]">
                      <button
                        type="button"
                        onClick={() => go(step - 1)}
                        className={"h-[46px] cursor-pointer rounded-full border-[1.5px] border-ice-line bg-white px-6 text-[15px] font-bold text-royal-navy hover:bg-ice " + (step === 0 ? "invisible" : "")}
                      >
                        ‹ السابق
                      </button>
                    </div>
                    <Link
                      href="/"
                      className={"text-sm font-bold text-ink-royal-muted hover:text-royal-navy " + (step === 0 ? "" : "invisible")}
                    >
                      أكمل لاحقًا
                    </Link>
                    <div className="min-w-[110px] text-start">
                      {step < REVIEW ? (
                        <button
                          type="button"
                          onClick={() => go(step + 1)}
                          className="h-[46px] cursor-pointer rounded-full bg-royal-navy px-[26px] text-[15px] font-bold text-white hover:bg-royal"
                        >
                          التالي ›
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={submit}
                          disabled={saving}
                          className="h-[46px] cursor-pointer rounded-full bg-royal px-7 text-[15px] font-bold text-white shadow-[0_8px_20px_#1457C94D] hover:bg-royal-navy disabled:cursor-not-allowed disabled:opacity-70"
                        >
                          {saving ? "جارٍ الحفظ..." : "أنشئي خطتي"}
                        </button>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </main>
    </>
  );
}
