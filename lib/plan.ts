/**
 * Training plan questionnaire. Source of truth for /plan.
 * Edit the questions, options and wording here.
 * The answers are saved on her profile document (users/{uid}.trainingPlan) so they can later be sent to the LLM.
 */
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "./firebase";
import { withTimeout } from "./profile";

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
  doneTitle: "وصلتنا إجاباتك",
  doneText: "حفظنا إجاباتك، وسنستخدمها لإعداد برنامج يناسب هدفك ووقتك.",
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
        options: ["لوح", "سحّابة", "زعانف", "أثقال خارج الماء", "لا شيء"],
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
