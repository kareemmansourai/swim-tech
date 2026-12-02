"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "firebase/auth";
import { getProfile } from "@/lib/profile";
import {
  generateAndSavePlan,
  getGeneratedPlan,
  getPlanAnswers,
  planErrorMessage,
  type GeneratedPlan,
  type PlanAnswers,
} from "@/lib/plan";

/** "خطتي التدريبية المقترحة" on the profile page: shows the AI plan, or lets her create it */
export default function GeneratedPlanCard({ user }: { user: User }) {
  const [loading, setLoading] = useState(true);
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);
  const [answers, setAnswers] = useState<PlanAnswers | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    Promise.allSettled([getGeneratedPlan(user.uid), getPlanAnswers(user.uid)]).then(([p, a]) => {
      if (!alive) return;
      if (p.status === "fulfilled") setPlan(p.value);
      if (a.status === "fulfilled") setAnswers(a.value);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [user.uid]);

  // Coming from the questionnaire (/profile#plan): scroll down to the plan
  useEffect(() => {
    if (!loading && window.location.hash === "#plan") {
      document.getElementById("plan")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [loading]);

  async function generate() {
    if (!answers) return;
    setBusy(true);
    setError("");
    try {
      const profile = await getProfile(user.uid).catch(() => null);
      setPlan(await generateAndSavePlan(user, profile, answers));
    } catch (e) {
      console.error("Could not generate the training plan", e);
      setError(planErrorMessage(e));
    }
    setBusy(false);
  }

  return (
    <section
      id="plan"
      aria-labelledby="plan-title"
      className="flex w-full scroll-mt-4 flex-col gap-[18px] rounded-[28px] border border-ice-soft bg-white px-[26px] py-[22px] shadow-[0_18px_44px_#1457C92E]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="plan-title" className="text-[22px] font-bold">خطتي التدريبية المقترحة</h2>
        {plan && (
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/plan"
              className="inline-flex h-11 items-center rounded-full border-2 border-ice-line bg-white px-5 text-[15px] font-bold text-royal-navy no-underline hover:bg-ice"
            >
              تعديل إجاباتي
            </Link>
            <button
              type="button"
              onClick={generate}
              disabled={busy || !answers}
              className="h-11 cursor-pointer rounded-full bg-royal-navy px-5 text-[15px] font-bold text-white hover:bg-royal disabled:cursor-not-allowed disabled:opacity-70"
            >
              {busy ? "جارٍ الإعداد..." : "إعادة إنشاء الخطة"}
            </button>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-2xl border-[1.5px] border-[#E9B4B4] bg-[#FFF1F1] px-4 py-2.5 text-sm font-bold text-[#8A1F1F]">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-6 text-center text-base font-semibold text-ink-royal-muted">جارٍ التحميل...</p>
      ) : plan ? (
        <PlanView plan={plan} />
      ) : (
        <div className="flex flex-col items-start gap-3">
          <p className="max-w-[640px] text-[15px] leading-[1.9] text-ink-royal-muted">
            {answers
              ? "إجاباتكِ محفوظة. اضغطي لنكتب لكِ جدول تدريب يناسب هدفكِ ووقتكِ. قد يستغرق ذلك نحو نصف دقيقة."
              : "أجيبي عن أسئلة قليلة عن هدفكِ ووقتكِ، ونقترح عليكِ جدول تدريب يناسبكِ."}
          </p>
          {answers ? (
            <button
              type="button"
              onClick={generate}
              disabled={busy}
              className="h-[46px] cursor-pointer rounded-full bg-royal px-7 text-[15px] font-bold text-white shadow-[0_8px_20px_#1457C94D] hover:bg-royal-navy disabled:cursor-not-allowed disabled:opacity-70"
            >
              {busy ? "جارٍ الإعداد..." : "أنشئي خطتي"}
            </button>
          ) : (
            <Link
              href="/plan"
              className="inline-flex h-[46px] items-center rounded-full bg-royal px-7 text-[15px] font-bold text-white no-underline shadow-[0_8px_20px_#1457C94D] hover:bg-royal-navy"
            >
              ابدئي الاستبيان
            </Link>
          )}
        </div>
      )}
    </section>
  );
}

function PlanView({ plan }: { plan: GeneratedPlan }) {
  return (
    <div className="flex flex-col gap-[18px]">
      {plan.summary && <p className="text-[15px] leading-[1.9]">{plan.summary}</p>}

      {plan.phases.length > 0 && (
        <div className="flex flex-col gap-2.5">
          <strong className="text-base text-royal">مراحل الخطة{plan.weeks ? ` (${plan.weeks} أسابيع)` : ""}</strong>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-2.5">
            {plan.phases.map((ph, i) => (
              <div key={`${ph.title}-${i}`} className="flex flex-col gap-1 rounded-[18px] bg-ice px-4 py-3">
                <strong className="text-[15px]">{ph.title}</strong>
                {ph.weeks > 0 && <span className="text-xs font-semibold text-ink-royal-muted">{ph.weeks} أسابيع</span>}
                <span className="text-sm leading-[1.8]">{ph.focus}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2.5">
        <strong className="text-base text-royal">جدول الأسبوع</strong>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-3">
          {plan.schedule.map((s, i) => (
            <article key={`${s.title}-${i}`} className="flex flex-col gap-2 rounded-[22px] border border-ice-soft bg-white px-[18px] py-4 shadow-[0_8px_22px_#1457C91F]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <strong className="text-base">{s.title}</strong>
                {s.duration && <span className="rounded-full bg-ice px-3 py-0.5 text-xs font-bold">{s.duration}</span>}
              </div>
              {s.warmup && (
                <p className="text-sm leading-[1.8]">
                  <b className="text-royal">الإحماء: </b>
                  {s.warmup}
                </p>
              )}
              {s.main.length > 0 && (
                <div className="text-sm leading-[1.8]">
                  <b className="text-royal">التمرين الأساسي</b>
                  <ul className="m-0 list-disc ps-5">
                    {s.main.map((m, j) => (
                      <li key={j}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}
              {s.cooldown && (
                <p className="text-sm leading-[1.8]">
                  <b className="text-royal">التهدئة: </b>
                  {s.cooldown}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>

      {plan.tips.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <strong className="text-base text-royal">نصائح</strong>
          <ul className="m-0 list-disc ps-5 text-sm leading-[1.9]">
            {plan.tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      {plan.safety && (
        <p className="rounded-2xl border-[1.5px] border-dashed border-sky px-4 py-3 text-[13px] font-semibold leading-[1.9] text-ink-royal-muted">
          {plan.safety}
        </p>
      )}
    </div>
  );
}
