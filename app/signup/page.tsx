"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp, loginWithGoogle, watchAuth, authErrorMessage } from "@/lib/auth";

const field =
  "h-[52px] w-full rounded-lg border-[1.5px] border-border bg-white px-4 text-base text-navy " +
  "outline-none focus:border-teal focus:ring-[3px] focus:ring-focus-ring disabled:opacity-60";

/** 0 = empty, 1 = weak, 2 = good, 3 = strong */
function strengthOf(pw: string) {
  if (!pw) return 0;
  const hasLetter = /[A-Za-z]/.test(pw);
  const hasDigit = /\d/.test(pw);
  const hasMixed = /[a-z]/.test(pw) && /[A-Z]/.test(pw);
  const hasSymbol = /[^A-Za-z0-9]/.test(pw);
  if (pw.length >= 10 && hasLetter && hasDigit && (hasMixed || hasSymbol)) return 3;
  if (pw.length >= 8 && hasLetter && hasDigit) return 2;
  return 1;
}
const strengthLabel = ["", "ضعيفة", "جيدة", "قوية"];

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const googleAttempt = useRef(0);
  const [error, setError] = useState("");

  const strength = strengthOf(password);

  // Already signed in: go straight home
  useEffect(() => {
    return watchAuth((user) => {
      if (user) router.replace("/");
    });
  }, [router]);

  function resetForm() {
    // Next keeps this page alive in the background, so reset it for next time
    setLoading(false);
    setName("");
    setEmail("");
    setPassword("");
    setConfirm("");
    setShow(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!name.trim()) return setError("اكتبي اسمكِ الكامل.");
    if (password.length < 6) return setError("كلمة المرور يجب ألا تقل عن 6 أحرف.");
    if (password !== confirm) return setError("كلمتا المرور غير متطابقتين.");

    setLoading(true);
    try {
      await signUp(name, email, password);
      router.replace("/");
      resetForm();
    } catch (err) {
      setError(authErrorMessage(err));
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setError("");
    const id = ++googleAttempt.current;
    setGoogleLoading(true);
    // If the popup is closed, Firebase sometimes never tells us. When focus comes
    // back to this window and nothing finished, reset the button. A sign in that
    // is still in progress keeps going and redirects when it completes.
    const onFocus = () => {
      setTimeout(() => {
        if (id === googleAttempt.current) setGoogleLoading(false);
      }, 1500);
    };
    window.addEventListener("focus", onFocus, { once: true });
    try {
      await loginWithGoogle();
      router.replace("/");
      resetForm();
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      window.removeEventListener("focus", onFocus);
      // Only the latest attempt controls the button (a second click cancels the first)
      if (id === googleAttempt.current) setGoogleLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-turquoise px-6 pb-[140px] pt-14 text-navy">
      <svg
        aria-hidden="true"
        viewBox="0 0 1280 300"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[300px] w-full"
      >
        <path d="M0 110c200-80 380 70 640 0s440-80 640 0v190H0z" fill="#fff" fillOpacity=".25" />
        <path d="M0 170c220-70 400 60 640 0s420-70 640 0v130H0z" fill="#fff" fillOpacity=".45" />
        <path d="M0 235c240-60 400 50 640 0s400-60 640 0v65H0z" fill="#fff" />
      </svg>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="relative flex w-full max-w-[720px] flex-col gap-[18px] rounded-xl bg-white p-9"
      >
        {/* Logo */}
        <div dir="ltr" className="flex items-center justify-start gap-2.5 text-[15px] font-bold text-teal">
          <span>Smart Swimming</span>
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="16" fill="#0a2e4a" />
            <path d="M5 17c3-4 5-4 8 0s5 4 8 0 4-3 6-1" fill="none" stroke="#2ed3c6" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="21" cy="10" r="2.6" fill="#ff6b57" />
          </svg>
        </div>

        <div>
          <h1 className="mb-1.5 text-[32px] font-bold leading-[1.3]">إنشاء حساب جديد</h1>
          <p className="text-base text-ink-muted">مرحبًا بكِ في Smart Swimming</p>
        </div>

        {error && (
          <div role="alert" className="rounded-lg border-[1.5px] border-coral bg-white px-4 py-3 text-sm font-semibold">
            {error}
          </div>
        )}

        {/* Name + email */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-semibold">الاسم الكامل</label>
            <input
              id="name"
              type="text"
              placeholder="اكتبي اسمكِ"
              autoComplete="name"
              disabled={loading}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={field}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-semibold">البريد الإلكتروني</label>
            <input
              id="email"
              type="email"
              dir="ltr"
              placeholder="name@example.com"
              autoComplete="email"
              disabled={loading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field + " text-left"}
            />
          </div>
        </div>

        {/* Password + confirm */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-semibold">كلمة المرور</label>
            <div className="relative">
              <input
                id="password"
                type={show ? "text" : "password"}
                dir="ltr"
                placeholder="كلمة المرور"
                autoComplete="new-password"
                disabled={loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={field + " pl-[76px] text-left"}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-pressed={show}
                aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                className="absolute left-2 top-2 z-10 h-9 min-w-[60px] cursor-pointer rounded-md bg-aqua-tint text-sm font-semibold text-teal-deep hover:bg-border-soft"
              >
                {show ? "إخفاء" : "إظهار"}
              </button>
            </div>
            <div className="mt-0.5 flex gap-1.5" aria-hidden="true">
              {[1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={"h-1.5 flex-1 rounded-full " + (strength >= i ? "bg-teal" : "bg-border-soft")}
                />
              ))}
            </div>
            <span className="min-h-[18px] text-[13px] text-ink-subtle">
              {strength > 0 && `قوة كلمة المرور: ${strengthLabel[strength]}`}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="confirm" className="text-sm font-semibold">تأكيد كلمة المرور</label>
            <input
              id="confirm"
              type={show ? "text" : "password"}
              dir="ltr"
              placeholder="أعيدي كتابتها"
              autoComplete="new-password"
              disabled={loading}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className={field + " text-left"}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={loading}
            className="h-[54px] flex-[2_1_260px] cursor-pointer rounded-lg bg-teal text-[17px] font-bold text-white hover:bg-teal-deep disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "جارٍ إنشاء الحساب..." : "إنشاء الحساب"}
          </button>
          <button
            type="button"
            onClick={handleGoogle}
            disabled={loading}
            className="h-[52px] flex-[1_1_220px] cursor-pointer rounded-lg border-[1.5px] border-border bg-white text-base font-semibold disabled:cursor-not-allowed disabled:opacity-70"
          >
            {googleLoading ? "جارٍ فتح Google..." : "المتابعة باستخدام Google"}
          </button>
        </div>

        <p className="mt-1 text-center text-[15px] text-ink-muted">
          لديكِ حساب بالفعل؟{" "}
          <Link href="/login" className="font-bold text-teal hover:text-teal-deep">
            سجّلي الدخول
          </Link>
        </p>
      </form>
    </div>
  );
}
