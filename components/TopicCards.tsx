import type { ReactNode } from "react";

/** Small stroke icon. Pass the inner SVG paths. */
export function Icon({ children, size = 24 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Arrow() {
  return (
    <svg
      className="transition-transform duration-200 group-hover:-translate-x-1"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

const lift =
  "group transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_#0A2E4A1F] " +
  "focus-visible:-translate-y-1 focus-visible:shadow-[0_14px_30px_#0A2E4A1F] no-underline";

export type Topic = {
  title: string;
  text: string;
  href: string;
  icon: ReactNode;
};

/** Section heading: Arabic number, title, intro paragraph */
export function SectionHeader({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="mb-8 flex flex-col gap-2.5">
      <span className="text-[15px] font-bold text-teal">{n}</span>
      <h2 className="text-[38px] font-bold leading-[1.3]">{title}</h2>
      <p className="max-w-[720px] text-[17px] leading-[1.8] text-ink-muted">{text}</p>
    </div>
  );
}

/** White card with icon, title, text and a "learn more" link */
export function GroupCard({ title, text, href, icon }: Topic) {
  return (
    <a
      href={href}
      className={lift + " flex flex-col gap-3 rounded-[20px] border border-aqua-tint bg-white p-[22px] text-navy"}
    >
      <span className="flex size-12 flex-none items-center justify-center rounded-[14px] bg-aqua-tint text-teal">
        {icon}
      </span>
      <strong className="text-[19px] leading-[1.4]">{title}</strong>
      <span className="flex-1 text-[15px] leading-[1.75] text-ink-muted">{text}</span>
      <span className="flex items-center gap-1.5 text-sm font-bold text-teal">
        اعرفي المزيد
        <Arrow />
      </span>
    </a>
  );
}

/** Large teal card */
export function FeaturedCard({ title, text, note, href, icon }: Topic & { note: string }) {
  return (
    <a href={href} className={lift + " flex flex-col gap-4 rounded-[24px] bg-teal p-9 text-white"}>
      <span className="flex size-14 flex-none items-center justify-center rounded-[14px] bg-teal-deep text-white">
        {icon}
      </span>
      <strong className="text-[28px] leading-[1.4]">{title}</strong>
      <span className="flex-1 text-base leading-[1.9]">{text}</span>
      <span className="text-sm leading-[1.8] text-aqua-light">{note}</span>
      <span className="flex items-center gap-1.5 text-[15px] font-bold">
        اعرفي المزيد
        <Arrow />
      </span>
    </a>
  );
}

/** Wide row card with an arrow on the end */
export function RowCard({ title, text, href, icon }: Topic) {
  return (
    <a
      href={href}
      className={lift + " flex items-center gap-4 rounded-[20px] border border-aqua-tint bg-white px-[22px] py-5 text-navy"}
    >
      <span className="flex size-12 flex-none items-center justify-center rounded-[14px] bg-aqua-tint text-teal">
        {icon}
      </span>
      <span className="flex flex-1 flex-col gap-1">
        <strong className="text-lg">{title}</strong>
        <span className="text-[15px] leading-[1.7] text-ink-muted">{text}</span>
      </span>
      <span className="flex text-teal">
        <Arrow />
      </span>
    </a>
  );
}
