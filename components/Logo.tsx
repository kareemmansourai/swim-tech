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
      <svg width="44" height="44" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="26" cy="56" r="11" fill="var(--color-sky)" />
        <path d="M40 52C62 50 88 58 108 70L104 82C86 74 62 68 40 66Z" fill="#fff" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
        <path d="M62 54L74 28L52 32" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 94q13-11 26 0t26 0t26 0t26 0" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        <path d="M24 110q10-8 20 0t20 0t20 0" fill="none" stroke="var(--color-sky)" strokeWidth="6" strokeLinecap="round" />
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
