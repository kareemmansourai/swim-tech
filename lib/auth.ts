import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth, googleProvider } from "./firebase";

/** remember = true keeps her signed in after the browser closes. false ends the session with the tab. */
async function applyPersistence(remember: boolean) {
  await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
}

/** Sign in with email and password */
export async function login(email: string, password: string, remember = true) {
  await applyPersistence(remember);
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
}

/** Sign in with the Google popup */
export async function loginWithGoogle(remember = true) {
  await applyPersistence(remember);
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
}

/** Create a new account and save the display name */
export async function signUp(name: string, email: string, password: string) {
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  if (name.trim()) {
    await updateProfile(cred.user, { displayName: name.trim() });
  }
  return cred.user;
}

/** Sign out */
export async function logout() {
  await signOut(auth);
}

/** Send a password reset email */
export async function resetPassword(email: string) {
  await sendPasswordResetEmail(auth, email.trim());
}

/** Listen to sign in and sign out. Returns the unsubscribe function. */
export function watchAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

/** Turn any Firebase error into a short Arabic message ("" means show nothing) */
export function authErrorMessage(err: unknown) {
  const code = err instanceof FirebaseError ? err.code : "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
    case "auth/invalid-email":
      return "صيغة البريد الإلكتروني غير صحيحة.";
    case "auth/email-already-in-use":
      return "هذا البريد مسجل من قبل. جربي تسجيل الدخول.";
    case "auth/weak-password":
      return "كلمة المرور ضعيفة. استخدمي 6 أحرف على الأقل.";
    case "auth/user-disabled":
      return "هذا الحساب موقوف. تواصلي معنا للمساعدة.";
    case "auth/too-many-requests":
      return "محاولات كثيرة. انتظري قليلًا ثم حاولي مجددًا.";
    case "auth/network-request-failed":
      return "تعذر الاتصال بالإنترنت. تحققي من الشبكة وحاولي مجددًا.";
    case "auth/popup-blocked":
      return "المتصفح منع النافذة المنبثقة. اسمحي بها وحاولي مجددًا.";
    case "auth/unauthorized-domain":
    case "auth/invalid-continue-uri":
      return "هذا الموقع غير مضاف إلى النطاقات المسموح بها في Firebase.";
    case "auth/operation-not-allowed":
      return "تسجيل الدخول بهذه الطريقة غير مفعّل في Firebase.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "";
    default:
      return code ? `حدث خطأ غير متوقع (${code}). حاولي مرة أخرى.` : "حدث خطأ غير متوقع. حاولي مرة أخرى.";
  }
}
