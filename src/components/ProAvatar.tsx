import Image from "next/image";

type ProAvatarProps = {
  src: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  priority?: boolean;
};

const sizeMap = {
  sm: { box: "h-12 w-12", px: "48px" },
  md: { box: "h-16 w-16", px: "64px" },
  lg: { box: "h-20 w-20 sm:h-24 sm:w-24", px: "96px" },
  xl: { box: "h-28 w-28 sm:h-32 sm:w-32", px: "128px" },
} as const;

/**
 * 프로 프로필 아바타를 깔끔한 원형으로 렌더링합니다.
 * 인스타그램 원형 캡처본(lee-hyun-avatar.jpg)처럼 모서리에 어두운 여백이 있는 경우
 * 살짝 확대(scale)하여 모서리가 완전히 가려지고 인물만 선명하게 보이도록 처리합니다.
 */
export function ProAvatar({
  src,
  alt,
  size = "md",
  className = "",
  priority = false,
}: ProAvatarProps) {
  const { box, px } = sizeMap[size];
  const needsInsetCrop = src.includes("lee-hyun-avatar");

  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-full bg-fairway-100 ring-2 ring-white shadow-sm ${box} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={px}
        priority={priority}
        className={`object-cover object-top ${needsInsetCrop ? "scale-[1.15]" : ""}`}
      />
    </span>
  );
}
