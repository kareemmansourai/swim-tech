import Link from "next/link";
import type { ReactNode } from "react";

/** Small stroke icon. Pass the inner SVG paths. */
export function Icon({ children, size = 26 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function Arrow({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

const lift =
  "group transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_#1457C940] " +
  "focus-visible:-translate-y-1 focus-visible:shadow-[0_18px_40px_#1457C940] no-underline";

export type Topic = {
  title: string;
  text: string;
  href: string;
  icon: ReactNode;
};

/** Section heading: small label (a number or a name), title, intro paragraph */
export function SectionHeader({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <div className="mb-8 flex flex-col gap-2.5 text-right">
      <span className="text-[15px] font-bold text-royal">{label}</span>
      <h2 className="text-[38px] font-bold leading-[1.3] text-royal-navy">{title}</h2>
      <p className="max-w-[720px] text-[17px] leading-[1.8] text-ink-royal-muted">{text}</p>
    </div>
  );
}

/** Card with icon, title, text and a "learn more" button. tone = the card colour. */
export function TopicCard({ title, text, href, icon, tone }: Topic & { tone: "white" | "ice" }) {
  return (
    <Link
      href={href}
      className={
        lift +
        " flex flex-col gap-3.5 rounded-[28px] border border-ice-soft p-6 text-royal-navy shadow-[0_10px_30px_#1457C920] " +
        (tone === "white" ? "bg-white" : "bg-ice")
      }
    >
      <span className="flex size-[52px] flex-none items-center justify-center rounded-2xl bg-ice text-royal">{icon}</span>
      <strong className="text-[19px] leading-[1.4]">{title}</strong>
      <span className="flex-1 text-[15px] leading-[1.8] text-ink-royal-muted">{text}</span>
      <span className="flex">
        <span className="inline-flex h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-royal-navy px-[18px] text-sm font-bold text-white group-hover:bg-royal">
          اعرفي أكثر
          <Arrow />
        </span>
      </span>
    </Link>
  );
}

/** Swimming type card with a photo area (the photo comes later) */
export function TypeCard({ title, href, offset, image }: { title: string; href: string; offset: boolean; image?: string }) {
  return (
    <Link
      href={href}
      className={
        lift +
        " block rounded-[30px] border border-ice-soft bg-white p-3 text-royal-navy shadow-[0_12px_34px_#1457C926] " +
        (offset ? "min-[900px]:mt-11" : "")
      }
    >
      {image ? (
        <div className="aspect-[3/4] overflow-hidden rounded-[22px] bg-ice">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={title} loading="lazy" className="size-full object-cover" />
        </div>
      ) : (
      <div className="flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-[22px] border-2 border-dashed border-ice-line bg-[linear-gradient(160deg,var(--color-ice),var(--color-ice-soft))] text-royal">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <circle cx="9" cy="10" r="2" />
          <path d="M21 16l-5-5-8 8" />
        </svg>
        <span className="text-sm font-semibold">مكان الصورة</span>
      </div>
      )}
      <span className="flex items-center justify-between gap-2.5 px-2 pb-2 pt-4">
        <strong className="text-xl">{title}</strong>
        <span className="flex size-[42px] items-center justify-center rounded-full bg-royal-navy text-white group-hover:bg-royal">
          <Arrow size={20} />
        </span>
      </span>
    </Link>
  );
}
