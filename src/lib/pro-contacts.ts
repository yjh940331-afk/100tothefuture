export interface ProDirectContact {
  slug: string;
  displayName: string;
  kakaoUrl?: string;
  kakaoLabel?: string;
  instagramHandle?: string;
  instagramUrl?: string;
  instagramDmUrl?: string;
  headline: string;
  subline: string;
  responseNote: string;
}

const leeHyunKakaoUrl =
  process.env.NEXT_PUBLIC_LEE_HYUN_KAKAO_URL?.trim() ||
  process.env.NEXT_PUBLIC_KAKAO_CHAT_URL?.trim() ||
  "";

export const PRO_DIRECT_CONTACTS: Record<string, ProDirectContact> = {
  "lee-hyun": {
    slug: "lee-hyun",
    displayName: "이현 프로",
    kakaoUrl: leeHyunKakaoUrl || undefined,
    kakaoLabel: "카카오톡 1:1 문의",
    instagramHandle: "leehyun_golf",
    instagramUrl: "https://www.instagram.com/leehyun_golf/",
    instagramDmUrl: "https://ig.me/m/leehyun_golf",
    headline: "백타 탈출, 부담 없이 편하게 물어보세요",
    subline:
      "현재 평균 타수와 가장 답답한 고민 1가지만 알려주시면 레슨 방향과 일정을 친절히 안내해 드립니다.",
    responseNote: "보통 당일 내 회신 · 편한 채널로 바로 연결",
  },
};

export function getDirectContactForSlug(slug: string): ProDirectContact | null {
  return PRO_DIRECT_CONTACTS[slug] ?? null;
}

export const QUICK_SCORE_OPTIONS = [
  "입문 · 첫 라운드 준비",
  "110타 이상",
  "100~109타 (백타 직전)",
  "90대 진입 · 안정화",
] as const;

export const QUICK_STRUGGLE_OPTIONS = [
  "100타 탈출 전반",
  "드라이버 슬라이스·OB",
  "비거리 늘리기",
  "아이언 컨택·캐스팅",
  "필드만 가면 무너짐",
] as const;

export function buildBreak100Message(params: {
  proName: string;
  score?: string;
  struggle?: string;
  region?: string;
  videoTitle?: string;
  extraNote?: string;
}) {
  const intro = params.videoTitle
    ? `안녕하세요 ${params.proName}님! 100투더퓨처에서 '${params.videoTitle}' 영상 보고 레슨 문의드립니다.`
    : `안녕하세요 ${params.proName}님! 100투더퓨처 보고 레슨 문의드립니다.`;

  const parts: string[] = [intro];

  const details: string[] = [];
  if (params.score) details.push(`현재 실력: ${params.score}`);
  if (params.struggle) details.push(`가장 큰 고민: ${params.struggle}`);
  if (params.region) details.push(`희망 지역: ${params.region}`);

  if (details.length > 0) {
    parts.push(details.join(" / "));
  }
  if (params.extraNote?.trim()) {
    parts.push(params.extraNote.trim());
  }
  parts.push("1:1 레슨 가능 일정과 안내 부탁드립니다!");

  return parts.join("\n");
}
