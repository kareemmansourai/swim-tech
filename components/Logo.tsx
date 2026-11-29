import Link from "next/link";

/** SWIMTECH mark and wordmark. Always left to right, even on Arabic pages. */
export default function Logo({
  tagline = false,
  size = 28,
  href = "/",
}: {
  /** Show "Smart Swimming & Sports Technology Platform" under the name */
  tagline?: boolean;
  /** Wordmark size in px */
  size?: number;
  href?: string;
}) {
  return (
    <Link href={href} aria-label="SWIMTECH" dir="ltr" className="flex items-center gap-3 no-underline">
      <svg width="46" height="36" viewBox="0 0 46 36" fill="none" strokeLinecap="round" aria-hidden="true">
        <path d="M3 27c6-5 10-5 14 0s10 5 14 0 8-4 12-1" stroke="#fff" strokeWidth="3.2" />
        <path d="M8 33c5-4 9-4 12 0s9 4 13 0" stroke="var(--color-sky)" strokeWidth="2.6" />
        <path d="M11 21c5-11 13-15 23-12" stroke="#fff" strokeWidth="3.2" />
        <circle cx="36" cy="8" r="5" fill="var(--color-sky)" stroke="none" />
      </svg>
      <span className="flex flex-col leading-[1.1]">
        <span className="font-display font-extrabold text-white" style={{ fontSize: size }}>
          SWIM<span className="text-sky">TECH</span>
        </span>
        {tagline && (
          <span className="text-[11px] font-semibold text-ice-soft">Smart Swimming &amp; Sports Technology Platform</span>
        )}
      </span>
    </Link>
  );
}
