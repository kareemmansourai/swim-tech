import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth, googleProvider } from "./firebase";

/** Sign in with email and password */
export async function login(email: string, password: string) {
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
}

/** Sign in with the Google popup */
export async function loginWithGoogle() {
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
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "";
    default:
      return "حدث خطأ غير متوقع. حاولي مرة أخرى.";
  }
}
