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
    youtubeId: "ZQQr1QMBAOY",
    title: "보여지는게 다가 아니다. 임팩트시 손목의 비밀 - 이현 프로",
    eyebrow: "JTBC GOLF · 조회수 62만회",
    summary:
      "겉으로 보이는 프로의 임팩트 모양만 억지로 따라 하다가 캐스팅·뒤땅이 심해지는 이유를 짚고, 자연스럽게 손목 각도가 유지되는 진짜 원리를 쉽게 설명합니다.",
    highlights: [
      "임팩트 순간 손목 모양을 억지로 만들지 않고 순서로 만들기",
      "캐스팅이 나오는 아마추어의 다운스윙 시작 습관 점검",
      "아이언 정타와 일관된 탄도를 만드는 임팩트 감각 훈련",
    ],
  },
};

export const PORTFOLIO_BY_SLUG: Record<string, PortfolioItem[]> = {
  "lee-hyun": [
    {
      title: "임팩트시 손목의 비밀 (62만 조회)",
      eyebrow: "JTBC GOLF · 대표 인기 레슨",
      description:
        "겉모양만 따라 하다 망가지는 임팩트, 진짜 손목이 쓰이는 원리를 명쾌하게 풀어낸 대표 영상.",
      image: "https://i.ytimg.com/vi/ZQQr1QMBAOY/hqdefault.jpg",
      imageMode: "cover",
      href: "https://www.youtube.com/watch?v=ZQQr1QMBAOY",
      youtubeId: "ZQQr1QMBAOY",
      platform: "YouTube",
      type: "레슨 영상",
    },
    {
      title: "이현 프로의 그립 레슨의 모든 것 (61만 조회)",
      eyebrow: "JTBC GOLF · 기본기 필독 영상",
      description:
        "방향성과 100타 탈출을 좌우하는 그립의 기준을 처음부터 끝까지 정리한 인기 레슨.",
      image: "https://i.ytimg.com/vi/hh9Luq0Peyg/hqdefault.jpg",
      imageMode: "cover",
      href: "https://www.youtube.com/watch?v=hh9Luq0Peyg",
      youtubeId: "hh9Luq0Peyg",
      platform: "YouTube",
      type: "레슨 영상",
    },
    {
      title: "헤드 스피드, 뒤에서 던지면 스피드 UP (20만 조회)",
      eyebrow: "JTBC GOLF · 비거리 핵심",
      description:
        "힘 빼고 헤드 스피드를 끌어올려 드라이버 비거리를 늘리는 실전 원리.",
      image: "https://i.ytimg.com/vi/9at2FZNuZCE/hqdefault.jpg",
      imageMode: "thumbnail",
      href: "https://www.youtube.com/watch?v=9at2FZNuZCE",
      youtubeId: "9at2FZNuZCE",
      platform: "YouTube",
      type: "레슨 영상",
    },
    {
      title: "Instagram @leehyun_golf",
      eyebrow: "공식 인스타그램 · DM 상담 가능",
      description:
        "필드 스윙, 레슨 현장, 골퍼들과 소통하는 일상을 가장 가까이서 확인할 수 있는 공식 채널.",
      image: "/ads/golf-wear-brand-premium.jpg",
      imageMode: "thumbnail",
      href: "https://www.instagram.com/leehyun_golf/",
      platform: "Instagram",
      type: "소셜 포트폴리오",
    },
  ],
};

export function getPortfolioForSlug(slug: string) {
  return PORTFOLIO_BY_SLUG[slug] ?? [];
}

export function getFeaturedVideoForSlug(slug: string) {
  return FEATURED_VIDEO_BY_SLUG[slug] ?? null;
}
