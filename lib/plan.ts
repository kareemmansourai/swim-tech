/**
 * Training plan questionnaire. Source of truth for /plan.
 * Edit the questions, options and wording here.
 * The answers are saved on her profile document (users/{uid}.trainingPlan) so they can later be sent to the LLM.
 */
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "./firebase";
import type { User } from "firebase/auth";
import { conditionOptions, OTHER_CONDITION, withTimeout, type Profile } from "./profile";

export type PlanAnswers = {
  goal: string;
  time: string;
  years: string;
  strokes: string[];
  dist: string;
  days: string;
  len: string;
  pool: string;
  gear: string[];
  focus: string[];
  notes: string;
};

export const emptyPlan: PlanAnswers = {
  goal: "",
  time: "",
  years: "",
  strokes: [],
  dist: "",
  days: "",
  len: "",
  pool: "",
  gear: [],
  focus: [],
  notes: "",
};

export type PlanQuestion = {
  id: Exclude<keyof PlanAnswers, "notes">;
  title: string;
  /** Short line under the question */
  hint?: string;
  multi?: boolean;
  options: string[];
};

export type PlanStep = {
  title: string;
  questions: PlanQuestion[];
  /** Show the free-text notes box on this step */
  notes?: boolean;
};

export const planPage = {
  title: "خطتي التدريبية",
  en: "My Training Plan",
  intro: "أجيبي عن أسئلة قليلة لنجهّز لك برنامجًا يناسب مستواك ووقتك.",
  reviewTitle: "راجعي إجاباتك",
  reviewNote: "سنراعي حالاتك الصحية المسجلة عند إعداد الخطة. هذه الخطة إرشاد عام ولا تغني عن رأي الطبيب أو المدربة.",
  notesTitle: "ملاحظات للمدربة (اختياري)",
  notesPlaceholder: "مثال: أشعر بتعب في الكتف الأيمن بعد الحصة الطويلة",
  required: "اختاري هدفك وعدد سنوات السباحة وعدد الأيام قبل المتابعة.",
  saveError: "تعذر حفظ إجاباتك. تأكدي من الاتصال وحاولي مجددًا.",
  existsTitle: "لديكِ خطة محفوظة",
  existsText: "خطتكِ محفوظة في ملفكِ الشخصي، ولن نغيّرها إلا إذا طلبتِ ذلك. يمكنكِ عرضها أو إنشاء خطة جديدة بإجابات مختلفة.",
  generatingTitle: "نجهّز خطتكِ الآن",
  generatingText: "نكتب لكِ جدولًا يناسب هدفكِ ووقتكِ. قد يستغرق ذلك نحو نصف دقيقة، فلا تغلقي الصفحة.",
  failTitle: "حفظنا إجاباتكِ، لكن تعذر إعداد الخطة",
  failText: "يمكنكِ المحاولة مرة أخرى الآن، أو العودة لاحقًا إلى ملفكِ الشخصي لإنشاء الخطة.",
};

export const planSteps: PlanStep[] = [
  {
    title: "هدفك",
    questions: [
      {
        id: "goal",
        title: "ما هدفك الأساسي؟",
        options: ["أتعلم السباحة من الصفر", "أحسّن تقنيتي", "أرفع لياقتي", "أخسر وزنًا", "أستعد لسباق", "أعود بعد إصابة"],
      },
      { id: "time", title: "خلال كم أسبوعًا تريدين تحقيقه؟", options: ["4 أسابيع", "8 أسابيع", "12 أسبوعًا"] },
    ],
  },
  {
    title: "خبرتك",
    questions: [
      { id: "years", title: "كم سنة تسبحين؟", options: ["أقل من سنة", "1 إلى 3 سنوات", "أكثر من 3 سنوات"] },
      {
        id: "strokes",
        title: "ما الأنواع التي تسبحينها؟",
        hint: "يمكنكِ اختيار أكثر من نوع.",
        multi: true,
        options: ["حرة", "ظهر", "صدر", "فراشة", "لا أعرف أي نوع"],
      },
      { id: "dist", title: "أطول مسافة تسبحينها دون توقف؟", options: ["أقل من 25 م", "25 إلى 100 م", "100 إلى 400 م", "أكثر من 400 م"] },
    ],
  },
  {
    title: "وقتك ومكانك",
    questions: [
      { id: "days", title: "كم يومًا في الأسبوع تتدربين؟", options: ["1", "2", "3", "4", "5", "6"] },
      { id: "len", title: "مدة الحصة الواحدة؟", options: ["30 دقيقة", "45 دقيقة", "60 دقيقة", "90 دقيقة"] },
      { id: "pool", title: "طول الحوض الذي تتدربين فيه؟", options: ["25 م", "50 م", "لا أعرف"] },
      {
        id: "gear",
        title: "ما الأدوات المتاحة لك؟",
        hint: "يمكنكِ اختيار أكثر من أداة.",
        multi: true,
        options: ["لوحة الطفو", "مجاديف اليد", "الزعانف", "أنبوب التنفس (سنوركل)", "مظلة المقاومة", "حزام المقاومة"],
      },
    ],
  },
  {
    title: "تركيزك",
    notes: true,
    questions: [
      {
        id: "focus",
        title: "ما الذي تريدين التركيز عليه؟",
        hint: "اختاري ما يهمك الآن.",
        multi: true,
        options: ["التنفس", "ضربة الرجلين", "سحب الذراعين", "البدايات والدورانات", "التحمل", "السرعة"],
      },
    ],
  },
];

/** Last step title (review) */
export const reviewStepTitle = "المراجعة";

export const allQuestions = planSteps.flatMap((s) => s.questions);

/** Read her saved answers. Returns null when she has none yet. */
export async function getPlanAnswers(uid: string): Promise<PlanAnswers | null> {
  const snap = await withTimeout(getDoc(doc(db, "users", uid)));
  const d = snap.data()?.trainingPlan;
  if (!d || typeof d !== "object") return null;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const list = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  return {
    goal: str(d.goal),
    time: str(d.time),
    years: str(d.years),
    strokes: list(d.strokes),
    dist: str(d.dist),
    days: str(d.days),
    len: str(d.len),
    pool: str(d.pool),
    gear: list(d.gear),
    focus: list(d.focus),
    notes: str(d.notes),
  };
}

/** Save her answers next to her profile data */
export async function savePlanAnswers(uid: string, a: PlanAnswers) {
  await withTimeout(
    setDoc(
      doc(db, "users", uid),
      { trainingPlan: { ...a, notes: a.notes.trim().slice(0, 500), updatedAt: serverTimestamp() } },
      { merge: true },
    ),
    15000,
  );
}

/* ---------- The AI generated plan ---------- */

export type GeneratedPlan = {
  summary: string;
  weeks: number;
  phases: { title: string; weeks: number; focus: string }[];
  schedule: { title: string; duration: string; warmup: string; main: string[]; cooldown: string }[];
  tips: string[];
  safety: string;
};

const text = (v: unknown, max = 600) => (typeof v === "string" ? v.slice(0, max) : "");
const strings = (v: unknown, n = 12) => (Array.isArray(v) ? v.slice(0, n).map((x) => text(x, 300)).filter(Boolean) : []);
const whole = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v) : Number.parseInt(String(v), 10) || 0);

/** Make sure whatever came back (from the AI or from Firestore) has the shape the page expects */
export function normalizePlan(raw: unknown): GeneratedPlan | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const rows = (v: unknown) => (Array.isArray(v) ? (v.slice(0, 14) as Record<string, unknown>[]) : []);
  const schedule = rows(r.schedule)
    .filter((x) => x && typeof x === "object")
    .map((x) => ({
      title: text(x.title, 160),
      duration: text(x.duration, 40),
      warmup: text(x.warmup, 300),
      main: strings(x.main, 10),
      cooldown: text(x.cooldown, 300),
    }));
  if (schedule.length === 0) return null;
  return {
    summary: text(r.summary, 800),
    weeks: whole(r.weeks),
    phases: rows(r.phases)
      .filter((x) => x && typeof x === "object")
      .map((x) => ({ title: text(x.title, 160), weeks: whole(x.weeks), focus: text(x.focus, 400) })),
    schedule,
    tips: strings(r.tips, 8),
    safety: text(r.safety, 600),
  };
}

export class PlanRequestError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

export function planErrorMessage(e: unknown): string {
  const code = e instanceof PlanRequestError ? e.code : "";
  if (code === "too-many") return "انتظري نحو نصف دقيقة ثم حاولي مرة أخرى.";
  if (code === "busy") return "الخدمة مشغولة الآن. حاولي بعد دقائق.";
  if (code === "not-configured") return "خدمة إعداد الخطة غير مفعّلة بعد.";
  if (code === "unauthorized") return "انتهت جلستكِ. سجّلي الدخول مرة أخرى ثم حاولي.";
  return "تعذر إعداد الخطة الآن. حاولي مرة أخرى بعد قليل.";
}

/** Ask the Worker (/api/plan) for a plan. The API key and the system prompt stay on the server. */
export async function requestPlan(user: User, profile: Profile | null, a: PlanAnswers): Promise<GeneratedPlan> {
  const token = await user.getIdToken();
  const conditions = (profile?.conditions ?? []).map((id) =>
    id === OTHER_CONDITION && profile?.otherCondition.trim()
      ? `أخرى: ${profile.otherCondition.trim()}`
      : (conditionOptions.find((c) => c.id === id)?.label ?? id),
  );
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 60000);
  let res: Response;
  try {
    res = await fetch("/api/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      signal: ctrl.signal,
      body: JSON.stringify({
        profile: {
          age: profile?.age ?? null,
          height: profile?.height ?? null,
          weight: profile?.weight ?? null,
          level: profile?.level ?? "",
          comfort: profile?.comfort ?? "",
          conditions,
          goal: profile?.goal ?? "",
        },
        answers: a,
      }),
    });
  } catch {
    throw new PlanRequestError("network");
  } finally {
    clearTimeout(timer);
  }
  const data = (await res.json().catch(() => null)) as { plan?: unknown; error?: string } | null;
  if (!res.ok || !data) throw new PlanRequestError(data?.error ?? "llm");
  const plan = normalizePlan(data.plan);
  if (!plan) throw new PlanRequestError("llm");
  return plan;
}

export async function getGeneratedPlan(uid: string): Promise<GeneratedPlan | null> {
  const snap = await withTimeout(getDoc(doc(db, "users", uid)));
  return normalizePlan(snap.data()?.generatedPlan);
}

export async function saveGeneratedPlan(uid: string, plan: GeneratedPlan) {
  await withTimeout(setDoc(doc(db, "users", uid), { generatedPlan: { ...plan, createdAt: serverTimestamp() } }, { merge: true }), 15000);
}

/** Ask for the plan and keep it on her profile document */
export async function generateAndSavePlan(user: User, profile: Profile | null, a: PlanAnswers): Promise<GeneratedPlan> {
  const plan = await requestPlan(user, profile, a);
  await saveGeneratedPlan(user.uid, plan);
  return plan;
}
