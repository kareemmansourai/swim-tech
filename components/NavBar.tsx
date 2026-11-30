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
  { href: "/#contact", label: "تواصل معنا" },
];

export default function NavBar() {
  // undefined = still checking, null = signed out
  const [user, setUser] = useState<User | null | undefined>(undefined);

  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");

  useEffect(() => watchAuth(setUser), []);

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

  return (
    <header className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3.5 bg-royal-navy px-10 py-4">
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
            <Link
              href="/profile"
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
              <span className="max-[560px]:hidden">أهلًا بكِ{name ? ` ${name}` : ""}</span>
            </Link>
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
