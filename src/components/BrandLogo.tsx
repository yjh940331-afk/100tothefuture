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
    accent: "text-gold-600",
    subtitle: "text-gold-700",
  },
  light: {
    mark: "bg-fairway-950 ring-1 ring-gold-300/40",
    title: "text-white",
    accent: "text-gold-300",
    subtitle: "text-gold-300",
  },
};

const CREAM = "#f7f4ed";
const GOLD = "#d8bd82";
const INK = "#0d1f16";

// 골프공 딤플 위치 (공 반지름 기준 비율)
const DIMPLES: Array<[number, number]> = [
  [-0.38, -0.38],
  [0.12, -0.5],
  [0.5, -0.08],
  [-0.5, 0.1],
  [0, 0],
  [0.3, 0.4],
  [-0.18, 0.48],
];

/**
 * 100투더퓨처 심볼: "100"의 마지막 0을 골프공으로 바꾸고,
 * 왼쪽 속도선과 아래 전진 화살표로 '100타를 깨고 미래로' 나아가는 느낌을 표현.
 * 40×40 좌표계. 배경 타일은 감싸는 요소(또는 icon.svg)가 그린다.
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  const ball = { cx: 30.2, cy: 16.5, r: 6 };
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden>
      <path
        d="M4 12h4.5M3 16.5h5.5M4 21h4.5"
        stroke={GOLD}
        strokeOpacity="0.85"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <g transform="skewX(-10) translate(3.1 0)">
        <path
          d="M10.2 9.9l2.6-1.6v16.4"
          stroke={CREAM}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse
          cx="19.8"
          cy="16.5"
          rx="3.7"
          ry="7"
          stroke={CREAM}
          strokeWidth="2.5"
        />
      </g>
      <circle cx={ball.cx} cy={ball.cy} r={ball.r} fill={CREAM} />
      {DIMPLES.map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={ball.cx + x * ball.r}
          cy={ball.cy + y * ball.r}
          r={ball.r * 0.11}
          fill={INK}
          fillOpacity="0.32"
        />
      ))}
      <path
        d="M9 29.5h22.5M29 27.1l3 2.4-3 2.4"
        stroke={GOLD}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandLogo({
  tone = "dark",
  compact = false,
  iconOnly = false,
  className = "",
}: BrandLogoProps) {
  const styles = toneClass[tone];
  const suffix = SITE_NAME.replace(/^100/, "");

  return (
    <span className={`inline-flex min-w-0 items-center gap-2.5 ${className}`}>
      <span
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl ${styles.mark}`}
      >
        <LogoMark />
      </span>

      {!iconOnly && (
        <span className="min-w-0 leading-none">
          <span
            className={`block truncate text-[15px] font-black tracking-[-0.02em] ${styles.title}`}
          >
            <span className={styles.accent}>100</span>
            {suffix}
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
