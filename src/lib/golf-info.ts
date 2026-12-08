import { GOLF_IMAGES } from "./golf-images";

export type GolfInfoArticle = {
  title: string;
  description: string;
  tag: string;
  tips: string[];
};

export type GolfInfoCategory = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  highlights: string[];
  articles: GolfInfoArticle[];
};

export type SponsorBanner = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imagePosition?: string;
  href: string;
  cta: string;
  tags: string[];
  placements: string[];
};

export const GOLF_INFO_CATEGORIES: GolfInfoCategory[] = [
  {
    slug: "wear",
    title: "골프웨어",
    eyebrow: "Style",
    description:
      "필드와 연습장에서 스윙을 방해하지 않으면서 깔끔하게 입는 계절별 골프웨어 선택 기준.",
    image: GOLF_IMAGES.info.wear,
    highlights: ["필드 착장", "기능성 원단", "계절별 레이어링"],
    articles: [
      {
        title: "스윙을 편하게 만드는 필드 착장 기준",
        description:
          "보기에도 멋지면서 어깨 회전과 어드레스를 방해하지 않는 핏을 고르는 핵심 기준입니다.",
        tag: "Style",
        tips: [
          "어깨·등판 신축성이 좋은 카라 티셔츠나 니트 선택",
          "어드레스 시 허리가 뜨지 않는 적당한 밑위 기장 확인",
          "장갑·모자·신발 톤만 맞춰도 필드 무드가 확 살아납니다",
        ],
      },
      {
        title: "초보 골퍼가 먼저 갖추면 좋은 기본 아이템",
        description:
          "처음 라운드를 앞두고 무작정 풀코디를 사기 전, 우선순위가 높은 아이템부터 정리했습니다.",
        tag: "Guide",
        tips: [
          "발이 편하고 접지력 좋은 스파이크리스 골프화 1순위",
          "손에 딱 맞는 양피 또는 합피 장갑 여분 1~2장 준비",
          "볼마커·티·디봇 수리기를 넣기 편한 포켓 팬츠 추천",
        ],
      },
      {
        title: "계절별 골프웨어 레이어링 체크리스트",
        description:
          "새벽 티오프와 한낮 기온 차가 큰 필드에서 체온을 유지하는 실전 복장 팁입니다.",
        tag: "Checklist",
        tips: [
          "봄·가을은 두꺼운 외투 1장보다 얇은 조끼+바람막이 조합",
          "여름은 통기성 메쉬와 자외선 차단 팔토시·여분 장갑 필수",
          "겨울은 목·손목 보온 위주로 입고 스윙 가동 범위 확보",
        ],
      },
    ],
  },
  {
    slug: "equipment",
    title: "골프장비",
    eyebrow: "Gear",
    description:
      "100타 탈출을 앞두고 클럽, 볼, 장갑, 거리측정기를 내 실력과 예산에 맞게 고르는 기준.",
    image: GOLF_IMAGES.info.equipment,
    highlights: ["입문 장비", "샤프트 선택", "필드 필수품"],
    articles: [
      {
        title: "100타 탈출 전, 처음 사도 후회 적은 장비 기준",
        description:
          "비싼 투어용 클럽보다 관용성이 높은 클럽 구성이 스코어를 훨씬 빨리 줄여줍니다.",
        tag: "Beginner",
        tips: [
          "드라이버는 탄도가 잘 뜨는 로프트(10.5도 전후)부터 시작",
          "롱아이언 대신 다루기 쉬운 유틸리티(하이브리드) 활용",
          "아이언은 헤드가 넓고 관용성 높은 캐비티백 추천",
        ],
      },
      {
        title: "드라이버 헤드보다 먼저 봐야 할 샤프트 강도",
        description:
          "슬라이스가 계속 난다면 스윙뿐 아니라 나에게 너무 무겁거나 강한 샤프트가 원인일 수 있습니다.",
        tag: "Fitting",
        tips: [
          "스윙 스피드에 비해 샤프트가 과하면 우측 푸시·슬라이스 증가",
          "레슨 프로에게 현재 스윙 템포에 맞는 무게대 상담받기",
          "장비 교체 전 기본 스윙 순서를 먼저 점검하면 중복 지출 방지",
        ],
      },
      {
        title: "첫 필드 나가기 전 꼭 챙길 가방 속 필수품",
        description:
          "라운드 당일 당황하지 않도록 캐디백에 미리 넣어두면 든든한 체크리스트입니다.",
        tag: "Practice",
        tips: [
          "로스트볼 포함 골프공 최소 12~18개 넉넉히 준비",
          "롱티·숏티, 볼마커, 디봇 수리기, 거리측정기(또는 워치)",
          "선크림, 여분 장갑, 간단한 에너지바와 물 챙기기",
        ],
      },
    ],
  },
  {
    slug: "story",
    title: "100타 탈출 노트",
    eyebrow: "Break 100",
    description:
      "연습장에서는 맞는데 필드만 가면 무너지는 골퍼를 위한 실전 스코어 관리 핵심 포인트.",
    image: GOLF_IMAGES.info.story,
    highlights: ["OB 줄이기", "캐스팅 교정", "필드 루틴"],
    articles: [
      {
        title: "100타를 깨지 못하는 가장 흔한 원인 3가지",
        description:
          "100타 탈출은 화려한 버디가 아니라 불필요한 2~3타 손실을 막는 것에서 시작됩니다.",
        tag: "Lesson",
        tips: [
          "드라이버를 억지로 세게 치려다 발생하는 OB·해저드 벌타",
          "그린 주변 어프로치 뒤땅·탑핑으로 한 홀에 2타 이상 손실",
          "거리감이 맞지 않아 반복되는 3퍼트·4퍼트",
        ],
      },
      {
        title: "레슨 효과를 2배 높이는 1회차 준비법",
        description:
          "프로와 첫 레슨을 잡기 전에 딱 2가지만 준비해도 진단 속도와 교정 효과가 확 달라집니다.",
        tag: "Insight",
        tips: [
          "평소 연습장 정면·측면 스윙 영상 10초씩 미리 찍어두기",
          "가장 자주 나오는 미스샷(예: 드라이버 슬라이스, 아이언 뒤땅) 정리",
          "유튜브 여러 이론을 섞지 말고 프로의 1가지 과제만 집중 연습",
        ],
      },
      {
        title: "필드 전날 & 당일 아침 실전 워밍업 루틴",
        description:
          "티오프 1번 홀 긴장을 풀고 내 리듬대로 스윙을 시작하는 간단한 루틴입니다.",
        tag: "Routine",
        tips: [
          "전날 무리한 풀스윙 연습 대신 가벼운 스트레칭과 퍼팅 감각 점검",
          "당일 연습 그린에서 10m 롱퍼트 거리감부터 먼저 맞추기",
          "1번 홀은 80% 힘으로 페어웨이 안착만 목표로 시작",
        ],
      },
    ],
  },
  {
    slug: "wiki",
    title: "골프위키",
    eyebrow: "Wiki",
    description:
      "처음 골프를 시작하거나 동반자 라운드를 앞둔 골퍼를 위한 기본 용어·매너·룰 정리.",
    image: GOLF_IMAGES.info.wiki,
    highlights: ["골프 용어", "필드 매너", "기본 룰"],
    articles: [
      {
        title: "스크린골프와 필드골프에서 꼭 알아야 할 기본 용어",
        description:
          "라운드 중 캐디나 동반자가 자주 쓰는 용어만 알아도 훨씬 여유롭게 즐길 수 있습니다.",
        tag: "Terms",
        tips: [
          "잠정구: OB가 의심될 때 미리 선언하고 한 번 더 치는 예비 볼",
          "해저드(페널티 구역): 물·숲 등 붉은/노란 말뚝 구역, 1벌타 후 드롭",
          "컨시드(오케이): 친선 라운드에서 짧은 퍼트를 넣은 것으로 인정",
        ],
      },
      {
        title: "동반자가 또 같이 치고 싶어하는 필드 매너",
        description:
          "스코어가 아직 100타가 넘어도 매너가 좋으면 누구와 라운드해도 환영받습니다.",
        tag: "Manner",
        tips: [
          "그린 위 동반자의 퍼팅 라인(공과 홀 사이)을 밟지 않기",
          "벙커샷 후에는 고무래로 발자국과 샷 자국을 깔끔히 정리",
          "내 차례 전에 클럽을 미리 골라 플레이 속도를 자연스럽게 유지",
        ],
      },
      {
        title: "프로에게 레슨 문의할 때 알려주면 좋은 3가지",
        description:
          "카카오톡이나 DM으로 첫 문의를 보낼 때 아래 3가지만 적으면 훨씬 정확한 안내를 받습니다.",
        tag: "FAQ",
        tips: [
          "현재 구력과 평균 타수 (예: 구력 1년, 105~110타)",
          "가장 해결하고 싶은 고민 1가지 (예: 드라이버 OB, 비거리)",
          "희망 지역과 가능한 요일·시간대 (예: 평일 저녁 / 주말 오전)",
        ],
      },
    ],
  },
];

export function getGolfInfoCategory(slug: string) {
  return (
    GOLF_INFO_CATEGORIES.find((category) => category.slug === slug) ?? null
  );
}

export const SPONSOR_BANNERS: SponsorBanner[] = [
  {
    id: "gear-fitting",
    title: "클럽 피팅 파트너",
    eyebrow: "Equipment",
    description: "내 스윙 스피드와 구질에 맞는 클럽 피팅 가이드.",
    image: GOLF_IMAGES.sponsor.gearFitting,
    href: "/info/equipment",
    cta: "장비 가이드",
    tags: ["클럽", "피팅", "장비"],
    placements: ["info", "equipment"],
  },
  {
    id: "field-package",
    title: "첫 필드 체크리스트",
    eyebrow: "Field Guide",
    description: "라운드 전 꼭 챙겨야 할 필수 준비물과 매너 정리.",
    image: GOLF_IMAGES.sponsor.fieldPackage,
    href: "/info/wiki",
    cta: "가이드 보기",
    tags: ["볼", "장갑", "매너"],
    placements: ["info", "equipment", "wiki"],
  },
  {
    id: "wear-campaign",
    title: "골프웨어 스타일 가이드",
    eyebrow: "Style",
    description: "스윙을 방해하지 않는 깔끔한 필드 룩북 포인트.",
    image: GOLF_IMAGES.sponsor.wearCampaign,
    imagePosition: "62% 24%",
    href: "/info/wear",
    cta: "스타일 보기",
    tags: ["웨어", "착장", "필드룩"],
    placements: ["info", "wear", "story"],
  },
];

export function getSponsorBanners(placement: string) {
  return SPONSOR_BANNERS.filter((banner) =>
    banner.placements.includes(placement),
  );
}
