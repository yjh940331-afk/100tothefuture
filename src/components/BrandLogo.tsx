import { SITE_NAME } from "@/lib/site";

type BrandLogoProps = {
  tone?: "dark" | "light";
  compact?: boolean;
  iconOnly?: boolean;
  className?: string;
};

const toneClass = {
  dark: {
    mark: "bg-fairway-950 ring-1 ring-fairway-950/10",
    title: "text-fairway-950",
    subtitle: "text-gold-700",
    arc: "#d8bd82",
    pin: "#f7f4ed",
    ground: "rgba(247,244,237,0.32)",
  },
  light: {
    mark: "bg-cream ring-1 ring-white/20",
    title: "text-white",
    subtitle: "text-gold-300",
    arc: "#b58d42",
    pin: "#0d1f16",
    ground: "rgba(13,31,22,0.22)",
  },
};

export function BrandLogo({
  tone = "dark",
  compact = false,
  iconOnly = false,
  className = "",
}: BrandLogoProps) {
  const styles = toneClass[tone];

  return (
    <span className={`inline-flex min-w-0 items-center gap-2.5 ${className}`}>
      <span
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl ${styles.mark}`}
      >
        <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden>
          <rect
            x="3.5"
            y="3.5"
            width="33"
            height="33"
            rx="8.5"
            stroke={styles.arc}
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <path
            d="M10.5 27.5c4.6-7.6 11.4-13.2 19-15"
            stroke={styles.arc}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M11 30.2c5.4-1.3 12.2-1.5 18.5-0.6"
            stroke={styles.ground}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M25.5 10.5v18.2"
            stroke={styles.pin}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M26.5 10.7l6.2 2.4-6.2 2.5v-4.9z"
            fill={styles.arc}
          />
          <circle cx="11.5" cy="27.4" r="1.8" fill={styles.pin} />
        </svg>
      </span>

      {!iconOnly && (
        <span className="min-w-0 leading-none">
          <span
            className={`block truncate text-[15px] font-black tracking-[-0.02em] ${styles.title}`}
          >
            {SITE_NAME}
          </span>
          {!compact && (
            <span
              className={`mt-1 block truncate font-serif text-[10px] font-semibold uppercase tracking-[0.14em] ${styles.subtitle} max-[380px]:hidden`}
            >
              Break 100 Club
            </span>
          )}
        </span>
      )}
    </span>
  );
}
