"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "firebase/auth";
import { logout, watchAuth } from "@/lib/auth";
import { getProfile, onProfileChanged } from "@/lib/profile";
import Logo from "./Logo";

const links = [
  { href: "/#about", label: "عن المنصة" },
  { href: "/#types", label: "أنواع السباحة" },
  { href: "/#sections", label: "أقسام المنصة" },
];

/** The training plan link is shown as a highlighted button */
const planLink = { href: "/plan", label: "خطتي التدريبية" };

export default function NavBar() {
  // undefined = still checking, null = signed out
  const [user, setUser] = useState<User | null | undefined>(undefined);

  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => watchAuth(setUser), []);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Name and photo follow her profile, and update right after she saves it
  useEffect(() => {
    if (!user) return;
    let alive = true;
    const load = () => {
      setName(user.displayName ?? "");
      getProfile(user.uid)
        .then((p) => {
          if (!alive || !p) return;
          if (p.name) setName(p.name);
          setPhoto(p.photo);
        })
        .catch(() => {});
    };
    load();
    const off = onProfileChanged(load);
    return () => {
      alive = false;
      off();
    };
  }, [user]);

  const close = () => setOpen(false);

  const actions = (
    <>
      {user === null && (
        <>
          <Link
            href="/login"
            onClick={close}
            className="inline-flex h-[42px] items-center rounded-full border-[1.5px] border-white/50 px-5 text-[15px] font-bold text-white no-underline hover:bg-white/15"
          >
            تسجيل الدخول
          </Link>
          <Link
            href="/signup"
            onClick={close}
            className="inline-flex h-[42px] items-center rounded-full bg-azure px-5 text-[15px] font-bold text-white no-underline hover:bg-royal"
          >
            إنشاء حساب
          </Link>
        </>
      )}
      {user && (
        <>
          <Link
            href="/profile"
            onClick={close}
            className="flex items-center gap-2 rounded-full py-1 ps-1 pe-3 text-[15px] font-semibold text-white no-underline hover:bg-white/15"
          >
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} alt="" className="size-8 rounded-full object-cover" />
            ) : (
              <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full bg-azure text-sm font-bold">
                {(name || user.email || "؟").trim().charAt(0)}
              </span>
            )}
            <span>أهلًا بكِ{name ? ` ${name}` : ""}</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              close();
              logout();
            }}
            className="inline-flex h-[42px] cursor-pointer items-center rounded-full border-[1.5px] border-white/50 px-5 text-[15px] font-bold text-white hover:bg-white/15"
          >
            تسجيل الخروج
          </button>
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3.5 bg-royal-navy px-5 py-4 min-[820px]:px-10">
      <Logo size={28} />

      <nav aria-label="التنقل الرئيسي" className="hidden flex-wrap gap-1 min-[820px]:flex">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-full px-4 py-2.5 text-[15px] font-semibold text-white no-underline hover:bg-white/15"
          >
            {l.label}
          </Link>
        ))}
        <Link
          href={planLink.href}
          className="rounded-full bg-sky px-4 py-2.5 text-[15px] font-bold text-royal-navy no-underline hover:bg-white"
        >
          {planLink.label}
        </Link>
      </nav>

      <div className="hidden min-h-[42px] items-center gap-2 min-[820px]:flex">{actions}</div>

      <button
        type="button"
        aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-white/50 bg-transparent text-white hover:bg-white/15 min-[820px]:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open && (
        <div id="mobile-menu" className="flex basis-full flex-col gap-3 border-t border-white/20 pt-3 min-[820px]:hidden">
          <nav aria-label="القائمة الرئيسية" className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                className="rounded-2xl px-4 py-3 text-base font-semibold text-white no-underline hover:bg-white/15"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={planLink.href}
              onClick={close}
              className="rounded-2xl bg-sky px-4 py-3 text-base font-bold text-royal-navy no-underline hover:bg-white"
            >
              {planLink.label}
            </Link>
          </nav>
          <div className="flex flex-wrap items-center gap-2 border-t border-white/20 pt-3">{actions}</div>
        </div>
      )}
    </header>
  );
}
