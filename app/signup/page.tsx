"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp, watchAuth, authErrorMessage } from "@/lib/auth";
import AuthShell from "@/components/AuthShell";

const levels = ["مبتدئة", "متوسطة", "متقدمة"];
const goals = ["تعلّم الأساسيات", "تحسين الزمن", "اللياقة", "المنافسات"];

const steps = [
  { title: "بياناتكِ الأساسية", text: "نبدأ بالاسم والبريد الإلكتروني." },
  { title: "مستواكِ وهدفكِ", text: "نقترح عليكِ تمارين تناسبكِ." },
  { title: "أمّني حسابكِ", text: "اختاري كلمة مرور قوية." },
];

const field =
  "h-[54px] w-full rounded-2xl border-[1.5px] border-ice-line bg-white px-4 text-base text-royal-navy " +
  "outline-none focus:border-royal focus:ring-[3px] focus:ring-sky disabled:opacity-60";

const arrow = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

function Pills({
  label,
  options,
  value,
  onChange,
  disabled,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  disabled: boolean;
}) {
  const id = `pills-${label}`;
  return (
    <div className="flex flex-col gap-2 text-sm font-bold">
      <span id={id}>{label}</span>
      <div role="radiogroup" aria-labelledby={id} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = value === o;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={disabled}
              onClick={() => onChange(o)}
              className={
                "h-[46px] cursor-pointer rounded-full border-2 px-5 text-[15px] text-royal-navy " +
                (active ? "border-royal bg-ice font-bold" : "border-ice-line bg-white font-semibold")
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

function PasswordField({
  id,
  label,
  placeholder,
  value,
  onChange,
  show,
  onToggle,
  disabled,
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  show: boolean;
  onToggle: () => void;
  disabled: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold">{label}</label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          dir="ltr"
          placeholder={placeholder}
          autoComplete="new-password"
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={field + " pl-[76px] text-left"}
        />
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={show}
          aria-label={show ? `إخفاء ${label}` : `إظهار ${label}`}
          className="absolute left-2 top-[9px] z-10 h-9 min-w-[60px] cursor-pointer rounded-xl bg-ice text-sm font-bold text-royal hover:bg-ice-soft"
        >
          {show ? "إخفاء" : "إظهار"}
        </button>
      </div>
    </div>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [level, setLevel] = useState("مبتدئة");
  const [goal, setGoal] = useState("تعلّم الأساسيات");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const last = step === steps.length - 1;

  // Already signed in: go straight home
  useEffect(() => {
    return watchAuth((user) => {
      if (user) router.replace("/");
    });
  }, [router]);

  function resetForm() {
    // Next keeps this page alive in the background, so reset it for next time
    setLoading(false);
    setStep(0);
    setName("");
    setEmail("");
    setLevel("مبتدئة");
    setGoal("تعلّم الأساسيات");
    setPassword("");
    setConfirm("");
    setShowPw(false);
    setShowConfirm(false);
    setAgree(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (step === 0) {
      if (!name.trim()) return setError("اكتبي اسمكِ الكامل.");
      if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError("اكتبي بريدًا إلكترونيًا صحيحًا.");
    }
    if (!last) return setStep(step + 1);

    if (password.length < 6) return setError("كلمة المرور يجب ألا تقل عن 6 أحرف.");
    if (password !== confirm) return setError("كلمتا المرور غير متطابقتين.");
    if (!agree) return setError("يجب الموافقة على الشروط والأحكام للمتابعة.");

    setLoading(true);
    try {
      // level and goal are not saved yet (they need a database such as Firestore)
      await signUp(name, email, password);
      router.replace("/");
      resetForm();
    } catch (err) {
      const msg = authErrorMessage(err);
      setError(msg);
      setLoading(false);
      // An email problem belongs to step 1, so take her back there
      if (msg.includes("البريد")) setStep(0);
    }
  }

  return (
    <AuthShell>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="relative flex w-full max-w-[520px] flex-col gap-[22px] rounded-[32px] bg-white/95 p-9 shadow-[0_30px_70px_#0A2A6659]"
      >
        {/* Progress */}
        <div
          className="flex gap-2"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={step + 1}
          aria-label={`الخطوة ${step + 1} من ${steps.length}`}
        >
          {steps.map((_, i) => (
            <span key={i} className={"h-1.5 flex-1 rounded-full " + (i <= step ? "bg-royal" : "bg-ice-line")} />
          ))}
        </div>

        <div>
          <h1 className="mb-2 text-[30px] font-bold text-royal-navy">{steps[step].title}</h1>
          <p className="text-base text-ink-royal-muted">{steps[step].text}</p>
        </div>

        {error && (
          <div role="alert" className="rounded-2xl border-[1.5px] border-red-500 bg-white px-4 py-3 text-sm font-semibold">
            {error}
          </div>
        )}

        {step === 0 && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-bold">الاسم الكامل</label>
              <input
                id="name"
                type="text"
                placeholder="اكتبي اسمكِ"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={field}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-bold">البريد الإلكتروني</label>
              <input
                id="email"
                type="email"
                dir="ltr"
                placeholder="name@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={field + " text-left"}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col gap-[18px]">
            <Pills label="مستواكِ الحالي" options={levels} value={level} onChange={setLevel} disabled={false} />
            <Pills label="هدفكِ الأساسي" options={goals} value={goal} onChange={setGoal} disabled={false} />
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-4">
            <PasswordField
              id="password"
              label="كلمة المرور"
              placeholder="كلمة المرور"
              value={password}
              onChange={setPassword}
              show={showPw}
              onToggle={() => setShowPw((s) => !s)}
              disabled={loading}
            />
            <PasswordField
              id="confirm"
              label="تأكيد كلمة المرور"
              placeholder="أعيدي كتابتها"
              value={confirm}
              onChange={setConfirm}
              show={showConfirm}
              onToggle={() => setShowConfirm((s) => !s)}
              disabled={loading}
            />
            <label className="flex min-h-11 items-start gap-2.5 text-sm leading-[1.7]">
              <input
                type="checkbox"
                checked={agree}
                disabled={loading}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-[3px] size-[18px] accent-royal"
              />
              <span>
                أوافق على <a href="#" className="font-bold text-royal hover:text-royal-navy">الشروط والأحكام</a> و
                <a href="#" className="font-bold text-royal hover:text-royal-navy">سياسة الخصوصية</a>
              </span>
            </label>
          </div>
        )}

        <div className="flex gap-3">
          {step > 0 && (
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setError("");
                setStep(step - 1);
              }}
              className="h-14 cursor-pointer rounded-full border-[1.5px] border-ice-line bg-white px-[26px] text-base font-bold text-royal-navy hover:bg-ice"
            >
              السابق
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            className="flex h-14 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-royal-navy text-[17px] font-bold text-white hover:bg-royal disabled:cursor-not-allowed disabled:opacity-70"
          >
            {last ? (loading ? "جارٍ إنشاء الحساب..." : "إنشاء الحساب") : <>التالي{arrow}</>}
          </button>
        </div>

        <p className="text-center text-[15px] text-ink-royal-muted">
          لديكِ حساب بالفعل؟{" "}
          <Link href="/login" className="font-bold text-royal hover:text-royal-navy">
            سجّلي الدخول
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
