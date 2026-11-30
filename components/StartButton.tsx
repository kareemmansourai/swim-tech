"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "firebase/auth";
import { watchAuth } from "@/lib/auth";
import { Arrow } from "./TopicCards";

/** "ابدئي الآن" button on the home page. Hidden once she is signed in. */
export default function StartButton() {
  // undefined = still checking, null = signed out
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => watchAuth(setUser), []);

  // Show nothing while checking, so a signed-in user never sees it flash
  if (user !== null) return null;

  return (
    <Link
      href="/signup"
      className="inline-flex h-[54px] items-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-royal-navy no-underline hover:bg-royal hover:text-white"
    >
      ابدئي الآن
      <Arrow size={20} />
    </Link>
  );
}
