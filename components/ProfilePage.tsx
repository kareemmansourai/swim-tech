"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "firebase/auth";
import { watchAuth } from "@/lib/auth";
import GeneratedPlanCard from "@/components/GeneratedPlanCard";
import {
  comfortOptions,
  conditionOptions,
  emptyProfile,
  getProfile,
  levelOptions,
  OTHER_CONDITION,
  resizePhoto,
  saveProfile,
  type Profile,
} from "@/lib/profile";

/** The values she edits. Numbers stay as text while she types. */
type Draft = {
  name: string;
  age: string;
  height: string;
  weight: string;
  level: string;
  comfort: string;
  conditions: string[];
  otherCondition: string;
  photo: string;
};

const toDraft = (p: Profile): Draft => ({
  name: p.name,
  age: p.age === null ? "" : String(p.age),
  height: p.height === null ? "" : String(p.height),
  weight: p.weight === null ? "" : String(p.weight),
  level: p.level,
  comfort: p.comfort,
  conditions: p.conditions,
  otherCondition: p.otherCondition,
  photo: p.photo,
});

const inRange = (v: string, min: number, max: number) => {
  const n = Number(v);
  return v.trim() !== "" && Number.isFinite(n) && n >= min && n <= max;
};

const input =
  "h-12 w-full rounded-2xl border-[1.5px] border-ice-line bg-white px-4 text-base font-semibold text-royal-navy";

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-[18px] bg-ice px-4 py-3">
      <span className="text-[13px] font-semibold text-ink-royal-muted">{label}</span>
      <strong className="text-lg">{value || "—"}</strong>
    </div>
  );
}

function Chips({
  label,
  options,
  isOn,
  onPick,
  mark,
}: {
  label: string;
  options: { id: string; label: string }[];
  isOn: (id: string) => boolean;
  onPick: (id: string) => void;
  mark?: boolean;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = isOn(o.id);
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(o.id)}
            className={`min-h-11 cursor-pointer rounded-full border-2 px-[18px] text-[15px] ${
              on
                ? "border-royal-navy bg-royal-navy font-bold text-white"
                : "border-ice-line bg-white font-semibold text-royal-navy hover:bg-ice"
            }`}
          >
            {mark ? (on ? "✓ " : "+ ") : ""}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

const asOptions = (list: string[]) => list.map((x) => ({ id: x, label: x }));

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [loadCode, setLoadCode] = useState("");
  const [saved, setSaved] = useState<Draft>(toDraft(emptyProfile));
  const [goal, setGoal] = useState(emptyProfile.goal);
  const [draft, setDraft] = useState<Draft>(toDraft(emptyProfile));
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  // Coming straight from signup (?welcome=1): open in edit mode, then continue to the training plan
  const welcome = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("welcome") === "1",
    () => false,
  );
  const welcomeStarted = useRef(false);

  useEffect(() => {
    if (!ready || !welcome || welcomeStarted.current) return;
    welcomeStarted.current = true;
    setDraft(saved);
    setEditing(true);
  }, [ready, welcome, saved]);

  useEffect(
    () =>
      watchAuth(async (u) => {
        if (!u) {
          router.replace("/login");
          return;
        }
        setUser(u);
        let loaded: Profile | null = null;
        try {
          loaded = await getProfile(u.uid);
        } catch (e) {
          console.error("profile load failed", e);
          setLoadCode(e instanceof Error ? ((e as { code?: string }).code ?? e.message) : "");
          setLoadError(true);
        }
        const base = loaded ?? emptyProfile;
        const d = toDraft({ ...base, name: base.name || u.displayName || "" });
        setSaved(d);
        setDraft(d);
        setGoal(base.goal);
        setReady(true);
      }),
    [router],
  );

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => ({ ...d, [k]: v }));

  function startEdit() {
    setDraft(saved);
    setEditing(true);
    setToast(false);
    setError("");
    setPhotoError("");
  }

  function cancel() {
    setEditing(false);
    setError("");
    setPhotoError("");
  }

  function toggleCondition(id: string) {
    set("conditions", draft.conditions.includes(id) ? draft.conditions.filter((c) => c !== id) : [...draft.conditions, id]);
  }

  async function pickPhoto(file: File | undefined) {
    if (!file) return;
    setPhotoError("");
    try {
      set("photo", await resizePhoto(file));
    } catch (e) {
      setPhotoError(
        e instanceof Error && e.message === "too-big"
          ? "الصورة كبيرة جدًا. اختاري صورة أقل من 10 ميجابايت."
          : "تعذر قراءة الصورة. اختاري ملف صورة آخر.",
      );
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  async function save() {
    if (!user) return;
    const valid =
      draft.name.trim() !== "" &&
      draft.name.trim().length <= 60 &&
      inRange(draft.age, 8, 90) &&
      inRange(draft.height, 100, 220) &&
      inRange(draft.weight, 25, 200);
    if (!valid) {
      setError("تأكدي من الاسم والسن والطول والوزن قبل الحفظ.");
      return;
    }
    if (draft.conditions.includes(OTHER_CONDITION) && draft.otherCondition.trim() === "") {
      setError("اكتبي الحالة الصحية الأخرى، أو ألغي اختيار \"أخرى\".");
      return;
    }
    const next: Draft = {
      ...draft,
      name: draft.name.trim(),
      otherCondition: draft.conditions.includes(OTHER_CONDITION) ? draft.otherCondition.trim().slice(0, 100) : "",
    };
    setSaving(true);
    setError("");
    try {
      await saveProfile(user, {
        name: next.name,
        age: Number(next.age),
        height: Number(next.height),
        weight: Number(next.weight),
        level: next.level,
        comfort: next.comfort,
        conditions: next.conditions,
        otherCondition: next.otherCondition,
        goal,
        photo: next.photo,
      });
      setSaved(next);
      setDraft(next);
      if (welcome) {
        // Next step of the new-user flow
        router.push("/plan");
        return;
      }
      setEditing(false);
      setToast(true);
    } catch {
      setError("تعذر الحفظ. تأكدي من الاتصال ومن إعدادات قاعدة البيانات، ثم حاولي مجددًا.");
    }
    setSaving(false);
  }

  const v = saved;
  const initial = (v.name || user?.email || "؟").trim().charAt(0);
  const photo = editing ? draft.photo : v.photo;
  const conditionLabel = (id: string) => {
    if (id === OTHER_CONDITION && v.otherCondition.trim()) return `أخرى: ${v.otherCondition.trim()}`;
    return conditionOptions.find((c) => c.id === id)?.label ?? id;
  };

  return (
    <>
      <section className="relative overflow-hidden bg-water px-10 pb-[92px] pt-[26px] text-white">
        <div className="relative mx-auto flex max-w-[1100px] flex-col gap-2">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ice-soft">
            <Link href="/" className="text-ice-soft no-underline hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">›</span>
            <span className="text-white">ملفي الشخصي</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-3.5">
            <h1 className="text-[34px] font-bold sm:text-[42px]">ملفي الشخصي</h1>
            <span dir="ltr" className="text-base font-semibold text-sky">My Profile</span>
          </div>
          <p className="max-w-[760px] text-base leading-[1.9] text-ice-soft">
            بياناتكِ تساعد المدربة على اختيار التمارين المناسبة لكِ. يمكنكِ تعديلها في أي وقت.
          </p>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-20 w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      <main className="relative mx-auto -mt-14 flex max-w-[1100px] flex-wrap items-start gap-5 px-8 pb-[50px]">
        {!ready ? (
          <p className="w-full py-24 text-center text-base font-semibold text-ink-royal-muted">جارٍ التحميل...</p>
        ) : (
          <>
            <aside className="flex max-w-[300px] flex-[1_1_260px] flex-col items-center gap-3.5 self-start rounded-[28px] bg-water px-5 py-[26px] text-white shadow-[0_18px_44px_#1457C92E]">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt="صورتكِ الشخصية" className="size-[104px] flex-none rounded-full border-4 border-white object-cover shadow-[0_8px_22px_#1457C933]" />
              ) : (
                <span aria-hidden="true" className="flex size-[104px] flex-none items-center justify-center rounded-full border-4 border-white bg-ice text-[40px] font-bold text-royal shadow-[0_8px_22px_#1457C933]">
                  {initial}
                </span>
              )}
              {editing && (
                <div className="flex flex-col items-center gap-1.5">
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="h-10 cursor-pointer rounded-full bg-white/20 px-4 text-sm font-bold text-white hover:bg-white/30"
                    >
                      {draft.photo ? "تغيير الصورة" : "اختيار صورة"}
                    </button>
                    {draft.photo && (
                      <button
                        type="button"
                        onClick={() => set("photo", "")}
                        className="h-10 cursor-pointer rounded-full px-3 text-sm font-bold text-ice-soft hover:bg-white/15"
                      >
                        إزالة
                      </button>
                    )}
                  </div>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    aria-label="اختيار صورة شخصية"
                    className="sr-only"
                    onChange={(e) => pickPhoto(e.target.files?.[0])}
                  />
                  {photoError && <span role="alert" className="text-center text-[13px] font-semibold text-white">{photoError}</span>}
                </div>
              )}
              <strong className="text-2xl">{v.name}</strong>
              <div className="flex w-full gap-2">
                {[
                  { n: v.age, l: "السن · سنة" },
                  { n: v.height, l: "الطول · سم" },
                  { n: v.weight, l: "الوزن · كجم" },
                ].map((s) => (
                  <div key={s.l} className="flex-1 rounded-[18px] bg-white/[.12] px-1.5 py-2.5 text-center">
                    <strong className="font-display text-[22px]">{s.n || "—"}</strong>
                    <div className="text-xs font-semibold text-ice-soft">{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="flex w-full flex-col gap-0.5 rounded-[18px] bg-white/[.12] px-3.5 py-2.5 text-sm font-bold">
                <span className="text-xs text-ice-soft">المستوى</span>
                <span>{v.level || "—"}</span>
              </div>
            </aside>

            <section className="flex min-w-0 flex-[3_1_520px] flex-col gap-[18px] rounded-[28px] border border-ice-soft bg-white px-[26px] py-[22px] shadow-[0_18px_44px_#1457C92E]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-[22px] font-bold">بياناتي</h2>
                <div className="flex flex-wrap gap-2.5">
                  {!editing && (
                    <button
                      type="button"
                      onClick={startEdit}
                      className="h-11 cursor-pointer rounded-full border-2 border-royal-navy bg-white px-6 text-[15px] font-bold text-royal-navy hover:bg-ice"
                    >
                      تعديل
                    </button>
                  )}
                  {editing && (
                    <>
                      <button
                        type="button"
                        onClick={save}
                        disabled={saving}
                        className="h-11 cursor-pointer rounded-full bg-royal px-[26px] text-[15px] font-bold text-white shadow-[0_8px_20px_#1457C94D] hover:bg-royal-navy disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {saving ? "جارٍ الحفظ..." : welcome ? "حفظ ومتابعة ›" : "حفظ التغييرات"}
                      </button>
                      {welcome ? (
                        <Link
                          href="/"
                          className="inline-flex h-11 items-center rounded-full border-2 border-ice-line bg-white px-5 text-[15px] font-semibold text-royal-navy no-underline hover:bg-ice"
                        >
                          أكمل لاحقًا
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={cancel}
                          disabled={saving}
                          className="h-11 cursor-pointer rounded-full border-2 border-ice-line bg-white px-5 text-[15px] font-semibold text-royal-navy hover:bg-ice"
                        >
                          إلغاء
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>

              {welcome && (
                <p className="rounded-2xl border-[1.5px] border-dashed border-sky px-4 py-3 text-[15px] font-semibold leading-[1.8]">
                  أهلًا بكِ في SWIMTECH. أكملي بياناتكِ، ثم نسألكِ عن هدفكِ لنجهّز لكِ خطة تدريب تناسبكِ.
                </p>
              )}

              {loadError && (
                <p role="alert" className="rounded-2xl border-[1.5px] border-sky bg-ice px-4 py-2.5 text-sm font-bold">
                  تعذر تحميل بياناتكِ المحفوظة. تأكدي من إنشاء قاعدة البيانات في Firebase.
                  {loadCode && (
                    <span dir="ltr" className="mt-1 block text-xs font-semibold text-ink-royal-muted">
                      {loadCode}
                    </span>
                  )}
                </p>
              )}
              {error && (
                <p role="alert" className="rounded-2xl border-[1.5px] border-[#E9B4B4] bg-[#FFF1F1] px-4 py-2.5 text-sm font-bold text-[#8A1F1F]">
                  {error}
                </p>
              )}
              {toast && (
                <p role="status" className="flex items-center gap-2.5 rounded-2xl border-[1.5px] border-sky bg-ice px-4 py-2.5 text-sm font-bold">
                  <span aria-hidden="true" className="flex size-[22px] items-center justify-center rounded-full bg-royal text-xs text-white">✓</span>
                  تم حفظ بياناتكِ.
                </p>
              )}

              <div className="h-px bg-ice-soft" />

              <div className="flex flex-col gap-3">
                <h3 className="text-[17px] font-bold text-royal">البيانات الأساسية</h3>
                {!editing ? (
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
                    <Tile label="الاسم" value={v.name} />
                    <Tile label="السن (سنة)" value={v.age} />
                    <Tile label="الطول (سم)" value={v.height} />
                    <Tile label="الوزن (كجم)" value={v.weight} />
                  </div>
                ) : (
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
                    <label className="flex flex-col gap-1.5 text-sm font-bold">
                      الاسم
                      <input className={input} value={draft.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
                    </label>
                    <label className="flex flex-col gap-1.5 text-sm font-bold">
                      السن (سنة)
                      <input className={input} type="number" inputMode="numeric" value={draft.age} onChange={(e) => set("age", e.target.value)} />
                    </label>
                    <label className="flex flex-col gap-1.5 text-sm font-bold">
                      الطول (سم)
                      <input className={input} type="number" inputMode="decimal" value={draft.height} onChange={(e) => set("height", e.target.value)} />
                    </label>
                    <label className="flex flex-col gap-1.5 text-sm font-bold">
                      الوزن (كجم)
                      <input className={input} type="number" inputMode="decimal" value={draft.weight} onChange={(e) => set("weight", e.target.value)} />
                    </label>
                  </div>
                )}
              </div>

              <div className="h-px bg-ice-soft" />

              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-[18px]">
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-[17px] font-bold text-royal">مستوى السباحة الحالي</h3>
                  {!editing ? (
                    <Tile label="الاختيار الحالي" value={v.level} />
                  ) : (
                    <Chips label="مستوى السباحة الحالي" options={asOptions(levelOptions)} isOn={(x) => draft.level === x} onPick={(x) => set("level", x)} />
                  )}
                </div>
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-[17px] font-bold text-royal">الشعور من الماء</h3>
                  {!editing ? (
                    <Tile label="الاختيار الحالي" value={v.comfort} />
                  ) : (
                    <Chips label="الشعور من الماء" options={asOptions(comfortOptions)} isOn={(x) => draft.comfort === x} onPick={(x) => set("comfort", x)} />
                  )}
                </div>
              </div>

              <div className="h-px bg-ice-soft" />

              <div className="flex flex-col gap-2.5">
                <h3 className="text-[17px] font-bold text-royal">حالات صحية (إن وُجدت)</h3>
                {!editing ? (
                  <div className="flex flex-wrap gap-2">
                    {v.conditions.length === 0 && <span className="text-[15px] font-semibold text-ink-royal-muted">لا توجد حالات مسجلة</span>}
                    {v.conditions.map((c) => (
                      <span key={c} className="rounded-full bg-royal-navy px-4 py-2 text-sm font-bold text-white">
                        {conditionLabel(c)}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    <Chips label="حالات صحية" options={conditionOptions} isOn={(x) => draft.conditions.includes(x)} onPick={toggleCondition} mark />
                    {draft.conditions.includes(OTHER_CONDITION) && (
                      <label className="flex flex-col gap-1.5 text-sm font-bold">
                        اكتبي الحالة الأخرى
                        <input
                          className={input}
                          required
                          aria-required="true"
                          value={draft.otherCondition}
                          maxLength={100}
                          placeholder="مثال: حساسية من الكلور"
                          onChange={(e) => set("otherCondition", e.target.value)}
                        />
                      </label>
                    )}
                    <span className="text-[13px] leading-[1.7] text-ink-royal-muted">
                      هذه المعلومات تساعدنا على تنبيهك قبل تمرين غير مناسب، ولا تغني عن رأي الطبيب. تُحفظ في حسابكِ ولا يراها غيركِ.
                    </span>
                  </div>
                )}
              </div>
            </section>
          </>
        )}
        {!ready || !user ? null : <GeneratedPlanCard user={user} />}
      </main>
    </>
  );
}
