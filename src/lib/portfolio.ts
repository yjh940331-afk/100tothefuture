export type PortfolioItem = {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageMode?: "cover" | "thumbnail" | "none";
  href: string;
  youtubeId?: string;
  platform: "YouTube" | "Instagram" | "Media";
  type: "레슨 영상" | "소셜 포트폴리오" | "방송 출연" | "브랜드 활동";
};

const youtubeSearch = (query: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

export const FEATURED_VIDEO_BY_SLUG: Record<
  string,
  {
    youtubeId: string;
    title: string;
    eyebrow: string;
    summary: string;
    highlights: string[];
  }
> = {
  "lee-hyun": {
    youtubeId: "qGJiE8NL1To",
    title: "[JTBC GOLF 골짤강] 드라이버로 똑딱이 연습하기",
    eyebrow: "JTBC GOLF 공식 레슨 영상",
    summary:
      "가장 긴 클럽인 드라이버를 억지로 세게 치려다 리듬이 무너지는 골퍼를 위한 핵심 순서 훈련. 손이 먼저 들어오고 헤드가 자연스럽게 따라오는 감각을 쉽게 설명합니다.",
    highlights: [
      "억지 힘 빼고 자연스러운 스윙 순서 익히기",
      "드라이버 OB·방향성 흔들림의 근본 원인 점검",
      "연습장에서 바로 따라 할 수 있는 쉬운 드릴",
    ],
  },
};

export const PORTFOLIO_BY_SLUG: Record<string, PortfolioItem[]> = {
  "lee-hyun": [
    {
      title: "[골짤강] 드라이버로 똑딱이 연습하기",
      eyebrow: "JTBC GOLF · 공식 레슨 영상",
      description:
        "드라이버 반스윙으로 손과 클럽헤드의 순서를 익혀 중심과 스피드를 동시에 잡는 핵심 드릴.",
      image: "https://i.ytimg.com/vi/qGJiE8NL1To/hqdefault.jpg",
      imageMode: "cover",
      href: "https://www.youtube.com/watch?v=qGJiE8NL1To",
      youtubeId: "qGJiE8NL1To",
      platform: "YouTube",
      type: "레슨 영상",
    },
    {
      title: "Instagram @leehyun_golf",
      eyebrow: "공식 인스타그램 · DM 상담 가능",
      description:
        "필드 스윙, 레슨 현장, 골퍼들과 소통하는 일상을 가장 가까이서 확인할 수 있는 공식 채널.",
      image: "/ads/golf-wear-brand-premium.jpg",
      imageMode: "cover",
      href: "https://www.instagram.com/leehyun_golf/",
      platform: "Instagram",
      type: "소셜 포트폴리오",
    },
    {
      title: "JTBC GOLF 레슨 스튜디오 출연",
      eyebrow: "JTBC GOLF · 맞춤형 스윙 레슨",
      description:
        "아마추어 골퍼의 체형과 구력에 맞춘 비거리·슬라이스·캐스팅 교정 방송 레슨.",
      image: "/ads/golf-gear-fitting-premium.jpg",
      imageMode: "thumbnail",
      href: youtubeSearch("JTBC GOLF 이현 프로 레슨 스튜디오"),
      platform: "Media",
      type: "방송 출연",
    },
    {
      title: "JTBC GOLF 라이브레슨 70 출연",
      eyebrow: "JTBC GOLF · 시청자 고민 처방",
      description:
        "캐스팅, 체중이동, 상체 움직임 등 100타 탈출을 가로막는 핵심 동작을 명쾌하게 처방.",
      image: "/ads/golf-field-package-premium.jpg",
      imageMode: "thumbnail",
      href: youtubeSearch("JTBC GOLF 이현 프로 골짤강"),
      platform: "YouTube",
      type: "레슨 영상",
    },
  ],
};

export function getPortfolioForSlug(slug: string) {
  return PORTFOLIO_BY_SLUG[slug] ?? [];
}

export function getFeaturedVideoForSlug(slug: string) {
  return FEATURED_VIDEO_BY_SLUG[slug] ?? null;
}
