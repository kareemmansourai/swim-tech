"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "firebase/auth";
import { logout, watchAuth } from "@/lib/auth";

const links = [
  { href: "#about", label: "عن المنصة" },
  { href: "#types", label: "أنواع السباحة" },
  { href: "#sections", label: "أقسام المنصة" },
  { href: "#contact", label: "تواصل معنا" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  // undefined = still checking, null = signed out
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => watchAuth(setUser), []);

  return (
    <header className="sticky top-0 z-10 bg-page-bg px-4 pb-2 pt-3">
      <div className="relative mx-auto flex max-w-[1200px] items-center gap-5 rounded-[20px] bg-white px-8 py-3.5 shadow-[0_8px_24px_#0A2E4A1A]">
        <Link
          href="/"
          aria-label="Smart Swimming"
          dir="ltr"
          className="flex items-center gap-2.5 text-base font-bold text-navy no-underline"
        >
          <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="16" fill="#0a2e4a" />
            <path d="M5 17c3-4 5-4 8 0s5 4 8 0 4-3 6-1" fill="none" stroke="#2ed3c6" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="21" cy="10" r="2.6" fill="#ff6b57" />
          </svg>
          <span>Smart Swimming</span>
        </Link>

        <nav
          aria-label="التنقل الرئيسي"
          className={
            "flex-1 justify-center gap-1 min-[861px]:flex " +
            (open
              ? "max-[860px]:absolute max-[860px]:inset-x-0 max-[860px]:top-full max-[860px]:flex max-[860px]:flex-col max-[860px]:rounded-b-[20px] max-[860px]:bg-white max-[860px]:px-6 max-[860px]:pb-5 max-[860px]:pt-3 max-[860px]:shadow-[0_14px_30px_#0A2E4A1F]"
              : "hidden")
          }
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="min-h-6 rounded-full px-4 py-2.5 text-[15px] font-semibold text-navy no-underline hover:bg-aqua-tint hover:text-teal-deep"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex min-h-11 items-center gap-2 max-[860px]:ms-auto">
          {user === null && (
            <>
              <Link
                href="/login"
                className="flex h-11 items-center rounded-xl border-[1.5px] border-teal bg-white px-[18px] text-[15px] font-bold text-teal-deep no-underline hover:bg-aqua-tint"
              >
                تسجيل الدخول
              </Link>
              <Link
                href="/signup"
                className="flex h-11 items-center rounded-xl bg-teal px-[18px] text-[15px] font-bold text-white no-underline hover:bg-teal-deep"
              >
                إنشاء حساب
              </Link>
            </>
          )}
          {user && (
            <>
              {user.displayName && (
                <span className="text-[15px] font-semibold max-[560px]:hidden">{user.displayName}</span>
              )}
              <button
                type="button"
                onClick={() => logout()}
                className="h-11 cursor-pointer rounded-xl border-[1.5px] border-teal bg-white px-[18px] text-[15px] font-bold text-teal-deep hover:bg-aqua-tint"
              >
                تسجيل الخروج
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="القائمة"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="hidden size-11 cursor-pointer items-center justify-center rounded-xl border-[1.5px] border-border bg-white text-navy max-[860px]:flex"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
