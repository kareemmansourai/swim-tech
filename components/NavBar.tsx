"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "firebase/auth";
import { logout, watchAuth } from "@/lib/auth";
import Logo from "./Logo";

const links = [
  { href: "/#about", label: "عن المنصة" },
  { href: "/#types", label: "أنواع السباحة" },
  { href: "/#sections", label: "أقسام المنصة" },
  { href: "/#contact", label: "تواصل معنا" },
];

export default function NavBar() {
  // undefined = still checking, null = signed out
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => watchAuth(setUser), []);

  return (
    <header className="relative z-[5] flex flex-wrap items-center justify-between gap-3.5 bg-royal-navy px-10 py-4">
      <Logo size={28} />

      <nav aria-label="التنقل الرئيسي" className="flex flex-wrap gap-1">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-full px-4 py-2.5 text-[15px] font-semibold text-white no-underline hover:bg-white/15"
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="flex min-h-[42px] items-center gap-2">
        {user === null && (
          <>
            <Link
              href="/login"
              className="inline-flex h-[42px] items-center rounded-full border-[1.5px] border-white/50 px-5 text-[15px] font-bold text-white no-underline hover:bg-white/15"
            >
              تسجيل الدخول
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-[42px] items-center rounded-full bg-azure px-5 text-[15px] font-bold text-white no-underline hover:bg-royal"
            >
              إنشاء حساب
            </Link>
          </>
        )}
        {user && (
          <>
            <span className="text-[15px] font-semibold text-white max-[560px]:hidden">
              أهلًا بكِ{user.displayName ? ` ${user.displayName}` : ""}
            </span>
            <button
              type="button"
              onClick={() => logout()}
              className="inline-flex h-[42px] cursor-pointer items-center rounded-full border-[1.5px] border-white/50 px-5 text-[15px] font-bold text-white hover:bg-white/15"
            >
              تسجيل الخروج
            </button>
          </>
        )}
      </div>
    </header>
  );
}
