import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "./Logo";

/** Blue water page used by the login and signup pages: waves, logo bar and a card slot */
export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-water text-royal-navy">
      <svg
        aria-hidden="true"
        viewBox="0 0 1280 800"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <g fill="none" stroke="#ffffff" strokeOpacity=".12" strokeWidth="2">
          <path d="M0 200c160-60 320 60 480 0s320-60 480 0 240 40 320 0" />
          <path d="M0 260c160-60 320 60 480 0s320-60 480 0 240 40 320 0" />
          <path d="M0 320c160-60 320 60 480 0s320-60 480 0 240 40 320 0" />
        </g>
        <path d="M0 640c200-70 380 60 640 0s440-70 640 0v160H0z" fill="#fff" fillOpacity=".16" />
        <path d="M0 700c220-60 400 50 640 0s420-60 640 0v100H0z" fill="#fff" fillOpacity=".3" />
        <path d="M0 755c240-50 400 40 640 0s400-50 640 0v45H0z" fill="var(--color-ice)" />
      </svg>

      <header className="relative flex flex-wrap items-center justify-between gap-3 px-10 py-6">
        <Logo tagline size={30} />
        <Link href="/" className="flex min-h-11 items-center gap-2 text-[15px] font-bold text-white no-underline">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          العودة للرئيسية
        </Link>
      </header>

      <main className="relative flex flex-1 items-center justify-center px-6 pb-[120px] pt-4">{children}</main>
    </div>
  );
}
