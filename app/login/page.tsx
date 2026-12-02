"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login, loginWithGoogle, resetPassword, watchAuth, authErrorMessage } from "@/lib/auth";
import AuthShell from "@/components/AuthShell";

const field =
  "h-[54px] w-full rounded-2xl border-[1.5px] border-ice-line bg-white px-4 text-base text-royal-navy text-left " +
  "outline-none focus:border-royal focus:ring-[3px] focus:ring-sky disabled:opacity-60";

const arrow = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  // تذكرني: stay signed in after the browser closes
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const googleAttempt = useRef(0);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  // Already signed in (or came back with the back button): go straight home
  useEffect(() => {
    return watchAuth((user) => {
      if (user) router.replace("/");
    });
  }, [router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    try {
      await login(email, password, remember);
      router.replace("/");
      // Next keeps this page alive in the background, so reset it for next time
      setLoading(false);
      setPassword("");
      setEmail("");
    } catch (err) {
      setError(authErrorMessage(err));
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setError("");
    setInfo("");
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
      await loginWithGoogle(remember);
      router.replace("/");
      setPassword("");
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      window.removeEventListener("focus", onFocus);
      // Only the latest attempt controls the button (a second click cancels the first)
      if (id === googleAttempt.current) setGoogleLoading(false);
    }
  }

  async function handleReset() {
    setError("");
    setInfo("");
    if (!email.trim()) {
      setError("اكتبي بريدك الإلكتروني أولًا ثم اضغطي نسيتِ كلمة المرور.");
      return;
    }
    try {
      await resetPassword(email);
      setInfo("أرسلنا لك رابط إعادة تعيين كلمة المرور. تحققي من بريدك.");
    } catch (err) {
      setError(authErrorMessage(err));
    }
  }

  return (
    <AuthShell>
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-[460px] flex-col gap-4 rounded-[32px] bg-white/95 p-9 shadow-[0_30px_70px_#0A2A6659]"
      >
        <div>
          <h1 className="mb-2 text-[34px] font-bold leading-[1.3] text-royal-navy">أهلًا بعودتك</h1>
          <p className="text-base leading-[1.8] text-ink-royal-muted">
            سجّلي دخولك لتتابعي تدريبك وتمارينك واختباراتك من حيث توقفتِ.
          </p>
        </div>

        {error && (
          <div role="alert" className="rounded-2xl border-[1.5px] border-red-500 bg-white px-4 py-3 text-sm font-semibold">
            {error}
          </div>
        )}
        {info && (
          <div role="status" className="rounded-2xl bg-ice px-4 py-3 text-sm font-semibold text-royal">
            {info}
          </div>
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-bold">البريد الإلكتروني</label>
          <input
            id="email"
            type="email"
            dir="ltr"
            placeholder="name@example.com"
            autoComplete="email"
            required
            disabled={loading}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-sm font-bold">كلمة المرور</label>
          <div className="relative">
            <input
              id="password"
              type={show ? "text" : "password"}
              dir="ltr"
              placeholder="كلمة المرور"
              autoComplete="current-password"
              required
              disabled={loading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={field + " pl-[76px]"}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-pressed={show}
              aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              className="absolute left-2 top-[9px] z-10 h-9 min-w-[60px] cursor-pointer rounded-xl bg-ice text-sm font-bold text-royal hover:bg-ice-soft"
            >
              {show ? "إخفاء" : "إظهار"}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 text-sm">
          <label htmlFor="remember" className="flex min-h-11 cursor-pointer items-center gap-2.5 font-bold">
            <input
              id="remember"
              type="checkbox"
              checked={remember}
              disabled={loading}
              onChange={(e) => setRemember(e.target.checked)}
              className="size-[18px] cursor-pointer accent-royal"
            />
            تذكرني
          </label>
          <button
            type="button"
            onClick={handleReset}
            className="flex min-h-11 cursor-pointer items-center font-bold text-royal hover:text-royal-navy"
          >
            نسيتِ كلمة المرور؟
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex h-14 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-royal-navy text-[17px] font-bold text-white hover:bg-royal disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "جارٍ تسجيل الدخول..." : <>تسجيل الدخول{arrow}</>}
        </button>

        <div className="flex items-center gap-3 text-sm text-ink-royal-muted">
          <span className="h-px flex-1 bg-ice-line" />
          أو
          <span className="h-px flex-1 bg-ice-line" />
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="h-[54px] cursor-pointer rounded-full border-[1.5px] border-ice-line bg-white text-base font-bold text-royal-navy hover:bg-ice disabled:cursor-not-allowed disabled:opacity-70"
        >
          {googleLoading ? "جارٍ فتح Google..." : "المتابعة باستخدام Google"}
        </button>

        <p className="text-center text-[15px] text-ink-royal-muted">
          ليس لديكِ حساب؟{" "}
          <Link href="/signup" className="font-bold text-royal hover:text-royal-navy">
            أنشئي حسابًا جديدًا
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
