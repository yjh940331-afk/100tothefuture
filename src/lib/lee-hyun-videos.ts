export type VideoCategoryKey =
  | "impact"
  | "grip"
  | "distance"
  | "driver"
  | "field";

export interface LeeHyunVideo {
  id: string;
  category: VideoCategoryKey;
  tabLabel: string;
  badgeViews?: string;
  title: string;
  shortTitle: string;
  program: string;
  viewsLabel: string;
  viewsCount: number;
  duration: string;
  struggleMatch: string;
  summary: string;
  checklist: [string, string, string];
  featuredInTabs?: boolean;
}

export const VIDEO_CATEGORIES: {
  key: VideoCategoryKey;
  label: string;
  shortLabel: string;
  struggleMatch: string;
  viewsHighlight?: string;
}[] = [
  {
    key: "impact",
    label: "임팩트 · 손목",
    shortLabel: "임팩트·손목",
    struggleMatch: "아이언 컨택·캐스팅",
    viewsHighlight: "62만",
  },
  {
    key: "grip",
    label: "그립 · 기본기",
    shortLabel: "그립·기초",
    struggleMatch: "100타 탈출 전반",
    viewsHighlight: "61만",
  },
  {
    key: "distance",
    label: "비거리 · 스피드",
    shortLabel: "비거리·스피드",
    struggleMatch: "비거리 늘리기",
    viewsHighlight: "20만",
  },
  {
    key: "driver",
    label: "드라이버 · 슬라이스",
    shortLabel: "드라이버·OB",
    struggleMatch: "드라이버 슬라이스·OB",
  },
  {
    key: "field",
    label: "필드 · 라운드 실전",
    shortLabel: "필드 실전",
    struggleMatch: "필드만 가면 무너짐",
  },
];

export const LEE_HYUN_VIDEOS: LeeHyunVideo[] = [
  {
    id: "ZQQr1QMBAOY",
    category: "impact",
    tabLabel: "임팩트·손목",
    badgeViews: "62만",
    title: "보여지는게 다가 아니다. 임팩트시 손목의 비밀 - 이현 프로",
    shortTitle: "임팩트시 손목의 비밀",
    program: "JTBC GOLF",
    viewsLabel: "조회수 62만회",
    viewsCount: 623110,
    duration: "24:20",
    struggleMatch: "아이언 컨택·캐스팅",
    summary:
      "겉으로 보이는 프로의 임팩트 모양만 억지로 따라 하다가 캐스팅·뒤땅이 심해지는 이유를 짚고, 자연스럽게 손목 각도가 유지되는 진짜 원리를 쉽게 설명합니다.",
    checklist: [
      "임팩트 순간 손목 모양을 억지로 만들지 않고 순서로 만들기",
      "캐스팅이 나오는 아마추어의 다운스윙 시작 습관 점검",
      "아이언 정타와 일관된 탄도를 만드는 임팩트 감각 훈련",
    ],
    featuredInTabs: true,
  },
  {
    id: "hh9Luq0Peyg",
    category: "grip",
    tabLabel: "그립·기초",
    badgeViews: "61만",
    title: "[골프레슨] 이현 프로의 그립 레슨의 모든 것!",
    shortTitle: "그립 레슨의 모든 것",
    program: "JTBC GOLF",
    viewsLabel: "조회수 61만회",
    viewsCount: 614120,
    duration: "16:51",
    struggleMatch: "100타 탈출 전반",
    summary:
      "구력이 쌓여도 방향이 흔들리고 100타에서 멈춰 있다면 그립부터 점검해야 합니다. 61만 골퍼가 본 이현 프로의 대표 기본기 레슨입니다.",
    checklist: [
      "손에 힘이 빠지면서도 클럽 페이스가 흔들리지 않는 그립 잡기",
      "슬라이스·훅 구질에 따라 내 그립이 맞는지 10초 자가 진단",
      "어드레스에서 백스윙까지 연결되는 자연스러운 손목 움직임",
    ],
    featuredInTabs: true,
  },
  {
    id: "9at2FZNuZCE",
    category: "distance",
    tabLabel: "비거리·스피드",
    badgeViews: "20만",
    title: "헤드 스피드, 뒤에서 던지면 스피드 UP - 이현 프로",
    shortTitle: "뒤에서 던지면 스피드 UP",
    program: "JTBC GOLF",
    viewsLabel: "조회수 20만회",
    viewsCount: 205737,
    duration: "24:05",
    struggleMatch: "비거리 늘리기",
    summary:
      "공 앞에서 힘을 쥐어짜는 스윙 대신, 몸 뒤에서 헤드를 자연스럽게 던져 스피드와 비거리를 동시에 끌어올리는 핵심 원리를 알려드립니다.",
    checklist: [
      "팔에 힘 빼고 다운스윙 초반에 헤드 무게 느끼는 타이밍",
      "스윙 속도가 공 앞에서 죽지 않고 가속되는 릴리스 구간",
      "힘 덜 들이고 드라이버 캐리 15~20m 늘리는 연습 드릴",
    ],
    featuredInTabs: true,
  },
  {
    id: "LJIIkzBq-4A",
    category: "driver",
    tabLabel: "드라이버·OB",
    badgeViews: "3만",
    title: "[골프레슨] 드라이버 일관성을 높이고 싶은 구력 3년, 이현 프로의 처방은?",
    shortTitle: "드라이버 일관성 처방",
    program: "JTBC GOLF",
    viewsLabel: "조회수 3만회",
    viewsCount: 30645,
    duration: "7:13",
    struggleMatch: "드라이버 슬라이스·OB",
    summary:
      "잘 맞을 땐 멀리 가지만 OB 한두 개에 스코어가 무너지는 골퍼에게 실제 시청자 스윙을 진단하듯 명쾌한 일관성 처방을 제시합니다.",
    checklist: [
      "드라이버가 좌우로 터지는 핵심 원인 1가지 먼저 잡기",
      "티샷 리듬과 백스윙 탑의 일관성을 유지하는 쉬운 기준",
      "필드에서 페어웨이 안착률을 끌어올리는 실전 셋업 점검",
    ],
    featuredInTabs: true,
  },
  {
    id: "_CLEAZmS4KY",
    category: "field",
    tabLabel: "필드 실전",
    title: "라운드에서 잘 치려면｜이현 프로",
    shortTitle: "라운드에서 잘 치려면",
    program: "JTBC 레슨 스튜디오",
    viewsLabel: "JTBC GOLF",
    viewsCount: 1895,
    duration: "20:02",
    struggleMatch: "필드만 가면 무너짐",
    summary:
      "연습장 스윙이 필드에서 안 나오는 이유와, 실전 라운드에서 무너지지 않고 안정적으로 100타를 깨는 실전 스윙·운영 포인트를 정리합니다.",
    checklist: [
      "연습장 매트와 다른 필드 잔디에서의 컨택 안정화 요령",
      "미스샷 직후 멘탈과 다음 샷 리듬을 바로 회복하는 법",
      "90대 진입을 위한 현실적인 스코어 관리 루틴",
    ],
    featuredInTabs: true,
  },
  {
    id: "kv7RbqMyGYg",
    category: "impact",
    tabLabel: "임팩트·손목",
    badgeViews: "18만",
    title: "좋은 스윙이란? 내 공이 부서져라 임팩트! - 이현 프로",
    shortTitle: "강한 임팩트 만들기",
    program: "JTBC GOLF",
    viewsLabel: "조회수 18만회",
    viewsCount: 180989,
    duration: "23:27",
    struggleMatch: "아이언 컨택·캐스팅",
    summary:
      "예쁜 스윙보다 공에 힘이 온전히 전달되는 '진짜 임팩트'를 만드는 몸의 쓰임과 타격 감각을 알기 쉽게 풀어낸 인기 레슨입니다.",
    checklist: [
      "공을 맞히려다 멈추지 않고 통과시키는 임팩트 존 형성",
      "상체 들림 없이 압축된 타구감을 만드는 체중 전달",
      "아이언 거리가 들쭉날쭉할 때 바로 체크할 1가지 기준",
    ],
  },
  {
    id: "I-4aCmjW0T0",
    category: "distance",
    tabLabel: "비거리·스피드",
    badgeViews: "12만",
    title: "새해에는 나도 장타자! 장타왕! - 이현 프로",
    shortTitle: "비거리 장타 훈련",
    program: "JTBC GOLF",
    viewsLabel: "조회수 12.8만회",
    viewsCount: 128860,
    duration: "27:38",
    struggleMatch: "비거리 늘리기",
    summary:
      "체격이나 근력이 크지 않아도 회전과 지면 반력을 활용해 누구나 비거리를 한 단계 끌어올릴 수 있는 단계별 장타 훈련법입니다.",
    checklist: [
      "비거리를 깎아먹는 백스윙·전환 동작 바로잡기",
      "지면과 하체를 이용해 헤드 스피드를 끌어올리는 순서",
      "연습장에서 10분 투자로 스피드감을 익히는 드릴",
    ],
  },
  {
    id: "pj6R306mYD0",
    category: "grip",
    tabLabel: "그립·기초",
    badgeViews: "11만",
    title: "[골짤강] 이현 프로의 똑딱이 표본",
    shortTitle: "똑딱이 표본",
    program: "JTBC 골짤강",
    viewsLabel: "조회수 11.7만회",
    viewsCount: 117042,
    duration: "4:31",
    struggleMatch: "100타 탈출 전반",
    summary:
      "4분 30초 만에 스윙의 뼈대를 잡는 똑딱이(하프스윙)의 정석. 초보 입문자뿐 아니라 스윙이 무너진 100타 골퍼의 리셋 영상으로 강력 추천합니다.",
    checklist: [
      "손목이 먼저 꺾이지 않고 몸통과 함께 움직이는 시동",
      "좌우 대칭 리듬으로 컨택 정확도를 끌어올리는 연습법",
      "연습 시작 전 5분 워밍업 루틴으로 활용하기",
    ],
  },
  {
    id: "P9j2LIO9UAg",
    category: "driver",
    tabLabel: "드라이버·OB",
    badgeViews: "1.1만",
    title: "[골프레슨] 헤드는 빠르게! 티샷 슬라이스 잡기 | 라이브레슨 - 이현",
    shortTitle: "티샷 슬라이스 잡기",
    program: "JTBC 라이브레슨",
    viewsLabel: "조회수 1.1만회",
    viewsCount: 11105,
    duration: "9:51",
    struggleMatch: "드라이버 슬라이스·OB",
    summary:
      "슬라이스가 무서워 살살 치다 보면 오히려 페이스가 열려 우측 OB가 납니다. 헤드가 제대로 빠져나가며 슬라이스를 잡는 원리를 알려드립니다.",
    checklist: [
      "슬라이스를 유발하는 아웃-인 궤도와 페이스 열림 원인 파악",
      "손이 막히지 않고 헤드가 자연스럽게 닫히며 지나가는 감각",
      "티샷에서 자신 있게 스윙을 끝까지 휘두르는 포인트",
    ],
  },
  {
    id: "pNfz0B8Fkww",
    category: "driver",
    tabLabel: "드라이버·OB",
    title: "[내 스윙을 부탁해] 드라이버 오른쪽으로 슬라이스 날 때 - 이현 프로",
    shortTitle: "2분 드라이버 슬라이스 처방",
    program: "JTBC GOLF",
    viewsLabel: "2분 핵심 처방",
    viewsCount: 4105,
    duration: "2:06",
    struggleMatch: "드라이버 슬라이스·OB",
    summary:
      "연습장이나 라운드 직전에 딱 2분만 보고 바로 적용할 수 있는 드라이버 우측 슬라이스 응급 처방 영상입니다.",
    checklist: [
      "우측으로 밀리는 구질일 때 즉시 확인할 어깨·손 위치",
      "몸이 먼저 열리지 않게 기다려주는 임팩트 타이밍",
      "2분 만에 바로 체감하는 구질 교정 드릴",
    ],
  },
];

export const SPOTLIGHT_VIDEOS = LEE_HYUN_VIDEOS.filter((v) => v.featuredInTabs);

export function categoryForAdTopic(
  topic?: string,
): VideoCategoryKey {
  if (topic === "driver") return "driver";
  if (topic === "distance") return "distance";
  if (topic === "iron") return "impact";
  if (topic === "field") return "field";
  return "impact";
}

export function getVideoByCategory(category: VideoCategoryKey): LeeHyunVideo {
  return (
    SPOTLIGHT_VIDEOS.find((v) => v.category === category) ??
    LEE_HYUN_VIDEOS[0]
  );
}

export function getRelatedVideos(category: VideoCategoryKey, excludeId?: string) {
  return LEE_HYUN_VIDEOS.filter(
    (v) => v.category === category && v.id !== excludeId,
  );
}
