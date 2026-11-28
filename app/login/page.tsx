"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { login, loginWithGoogle, resetPassword, watchAuth, authErrorMessage } from "@/lib/auth";

const features = ["موسوعة المهارات", "المساعد التدريبي", "بنك الاختبارات", "مكتبة الفيديو"];

const field =
  "h-[52px] w-full rounded-lg border-[1.5px] border-border bg-white px-4 text-base text-navy text-left " +
  "outline-none focus:border-teal focus:ring-[3px] focus:ring-focus-ring disabled:opacity-60";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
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
      await login(email, password);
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
      await loginWithGoogle();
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
    <div className="flex min-h-screen flex-wrap bg-page-bg text-navy">
      {/* Form column */}
      <main className="flex min-w-0 flex-[1_1_480px] items-center justify-center px-8 py-12">
        <form onSubmit={handleSubmit} className="flex w-full max-w-[420px] flex-col gap-[18px]">
          {/* Logo */}
          <div dir="ltr" className="flex items-center justify-end gap-2.5 text-[15px] font-bold text-teal">
            <span>Smart Swimming</span>
            <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="16" fill="#0a2e4a" />
              <path d="M5 17c3-4 5-4 8 0s5 4 8 0 4-3 6-1" fill="none" stroke="#2ED3C6" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="21" cy="10" r="2.6" fill="#ff6b57" />
            </svg>
          </div>

          <div>
            <h1 className="mb-2 text-[34px] font-bold leading-[44px]">أهلًا بعودتك</h1>
            <p className="text-base leading-[27px] text-ink-muted">
              سجّلي دخولك لتتابعي تدريبك وتمارينك واختباراتك من حيث توقفتِ.
            </p>
          </div>

          {error && (
            <div role="alert" className="rounded-lg border-[1.5px] border-coral bg-white px-4 py-3 text-sm font-semibold">
              {error}
            </div>
          )}
          {info && (
            <div role="status" className="rounded-lg bg-aqua-tint px-4 py-3 text-sm font-semibold text-teal-deep">
              {info}
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-semibold">
              البريد الإلكتروني
            </label>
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
            <label htmlFor="password" className="text-sm font-semibold">
              كلمة المرور
            </label>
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
                className="absolute left-2 top-2 z-10 h-9 min-w-[60px] cursor-pointer rounded-md bg-aqua-tint text-sm font-semibold text-teal-deep hover:bg-border-soft"
              >
                {show ? "إخفاء" : "إظهار"}
              </button>
            </div>
          </div>

          <div className="flex items-center text-sm">
            <button
              type="button"
              onClick={handleReset}
              className="flex min-h-11 cursor-pointer items-center font-semibold text-teal hover:text-teal-deep"
            >
              نسيتِ كلمة المرور؟
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="h-[54px] cursor-pointer rounded-lg bg-teal text-[17px] font-bold text-white hover:bg-teal-deep disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
          </button>

          <div className="flex items-center gap-3 text-sm text-ink-subtle">
            <span className="h-px flex-1 bg-border-soft" />
            أو
            <span className="h-px flex-1 bg-border-soft" />
          </div>

          <button
            type="button"
            onClick={handleGoogle}
            disabled={loading}
            className="flex h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-lg border-[1.5px] border-border bg-white text-base font-semibold disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span aria-hidden="true" className="inline-flex size-6 items-center justify-center rounded-full bg-aqua-tint text-sm font-bold text-teal">
              G
            </span>
            {googleLoading ? "جارٍ فتح Google..." : "المتابعة باستخدام Google"}
          </button>

          <p className="mt-1 text-center text-[15px] text-ink-muted">
            ليس لديكِ حساب؟{" "}
            <a href="/signup" className="font-bold text-teal hover:text-teal-deep">
              أنشئي حسابًا جديدًا
            </a>
          </p>
        </form>
      </main>

      {/* Hero column */}
      <aside className="relative flex min-h-[560px] min-w-0 flex-[1_1_520px] flex-col overflow-hidden bg-brand-turquoise px-14 pb-60 pt-14">
        <svg
          aria-hidden="true"
          viewBox="0 0 640 260"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] w-full"
        >
          <path d="M0 80c110-60 210 50 320 0s210-60 320 0v180H0z" fill="#fff" fillOpacity=".25" />
          <path d="M0 130c120-50 200 40 320 0s200-50 320 0v130H0z" fill="#fff" fillOpacity=".45" />
          <path d="M0 185c130-40 200 30 320 0s190-40 320 0v75H0z" fill="#fff" />
        </svg>

        <div className="relative flex max-w-[440px] flex-col gap-[18px]">
          <div dir="ltr" className="text-right text-[13px] font-semibold tracking-[0.04em] opacity-80">
            Smart Swimming and Sports Technology Platform
          </div>
          <h2 className="text-[40px] font-bold leading-[54px]">كل مستوى جديد يبدأ بنفَس واحد</h2>
          <p className="text-[17px] leading-[31px]">
            موسوعة مهارات، مساعد تدريبي ذكي، واختبارات بتصحيح فوري. كل ما تحتاجينه لتتقني السباحة في مكان واحد.
          </p>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {features.map((f) => (
              <span key={f} className="rounded-full bg-white px-3.5 py-2 text-sm font-semibold">
                {f}
              </span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
