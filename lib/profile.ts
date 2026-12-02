import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { updateProfile, type User } from "firebase/auth";
import { db } from "./firebase";

/** Choices shown on the profile page. Edit the wording here (the text is what gets saved). */
export const levelOptions = ["لا أجيد السباحة", "مبتدئة", "متوسطة", "متقدمة"];
export const comfortOptions = ["مرتاحة", "متوترة قليلًا", "خائفة"];
export const goalOptions = ["تعلّم الأساسيات", "تحسين الزمن", "اللياقة", "المنافسات"];
export const OTHER_CONDITION = "other";
export const conditionOptions = [
  { id: "heart", label: "مشاكل في القلب" },
  { id: "asthma", label: "ربو" },
  { id: "epilepsy", label: "صرع" },
  { id: "inflammation", label: "التهاب أذن أو عين أو جلد" },
  { id: "injury", label: "إصابة كتف أو ظهر أو ركبة" },
  { id: OTHER_CONDITION, label: "أخرى" },
];

export type Profile = {
  name: string;
  age: number | null;
  weight: number | null;
  height: number | null;
  level: string;
  comfort: string;
  conditions: string[];
  /** Free text, used when "other" is ticked */
  otherCondition: string;
  goal: string;
  /** Small square photo saved as a data URL */
  photo: string;
};

export const emptyProfile: Profile = {
  name: "",
  age: null,
  weight: null,
  height: null,
  level: "",
  comfort: "",
  conditions: [],
  otherCondition: "",
  goal: "",
  photo: "",
};

const EVENT = "swimtech:profile";

/** Tell the rest of the page (the nav bar) that the profile changed */
export function notifyProfileChanged() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(EVENT));
}

/** Listen for profile changes. Returns the unsubscribe function. */
export function onProfileChanged(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

/** Reject if a Firestore call never answers, so the page shows an error instead of loading forever */
export function withTimeout<T>(p: Promise<T>, ms = 10000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    p.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e) => {
        clearTimeout(t);
        reject(e);
      },
    );
  });
}

/** Read her profile. Returns null when she has none yet. */
export async function getProfile(uid: string): Promise<Profile | null> {
  const snap = await withTimeout(getDoc(doc(db, "users", uid)));
  if (!snap.exists()) return null;
  const d = snap.data();
  return {
    ...emptyProfile,
    name: typeof d.name === "string" ? d.name : "",
    age: typeof d.age === "number" ? d.age : null,
    weight: typeof d.weight === "number" ? d.weight : null,
    height: typeof d.height === "number" ? d.height : null,
    level: typeof d.level === "string" ? d.level : emptyProfile.level,
    comfort: typeof d.comfort === "string" ? d.comfort : emptyProfile.comfort,
    conditions: Array.isArray(d.conditions) ? d.conditions.filter((c): c is string => typeof c === "string") : [],
    otherCondition: typeof d.otherCondition === "string" ? d.otherCondition : "",
    goal: typeof d.goal === "string" ? d.goal : emptyProfile.goal,
    photo: typeof d.photo === "string" ? d.photo : "",
  };
}

/** Save her profile to Firestore, and keep the sign-in name in step with it */
export async function saveProfile(user: User, data: Profile, isNew = false) {
  await withTimeout(
    setDoc(
      doc(db, "users", user.uid),
      { ...data, updatedAt: serverTimestamp(), ...(isNew ? { createdAt: serverTimestamp() } : {}) },
      { merge: true },
    ),
    15000,
  );
  const name = data.name.trim();
  if (name && name !== user.displayName) await updateProfile(user, { displayName: name });
  notifyProfileChanged();
}

/** Crop a photo to a centered square and shrink it (about 256px, JPEG) so it stays small */
export async function resizePhoto(file: File, size = 256): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("not-image");
  if (file.size > 10 * 1024 * 1024) throw new Error("too-big");
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no-canvas");
  ctx.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.82);
}
