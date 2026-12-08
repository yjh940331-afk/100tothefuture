import type { Metadata } from "next";
import Link from "next/link";
import { getInstructorBySlug } from "@/lib/data";
import { categoryForAdTopic } from "@/lib/lee-hyun-videos";
import { getDirectContactForSlug } from "@/lib/pro-contacts";
import { pageSeo } from "@/lib/seo";
import { ProAvatar } from "@/components/ProAvatar";
import { LeeHyunVideoSpotlight } from "@/components/LeeHyunVideoSpotlight";

export const metadata: Metadata = pageSeo({
  title: "이현 프로 100타 탈출 1:1 골프 레슨",
  description:
    "JTBC GOLF 누적 200만+ 조회 이현 프로가 억지 교정 없이 딱 필요한 핵심만 짚어드립니다. 고민별 레슨 영상을 확인하고 카톡·인스타 DM으로 부담 없이 문의하세요.",
  path: "/break100",
  keywords: [
    "100타 탈출 골프레슨",
    "이현 프로 레슨",
    "드라이버 슬라이스 교정",
    "비거리 늘리는 레슨",
    "백타 탈출",
  ],
});

type TopicKey = "driver" | "distance" | "iron" | "field" | "default";

const TOPIC_COPY: Record<
  TopicKey,
  {
    badge: string;
    headlineTop: string;
    headlineAccent: string;
    subline: string;
  }
> = {
  driver: {
    badge: "드라이버 OB · 슬라이스 집중 처방",
    headlineTop: "드라이버 OB·슬라이스,",
    headlineAccent: "억지 교정 없이 순서부터 잡습니다",
    subline:
      "티샷만 안정돼도 라운드당 8~10타가 바로 줄어듭니다. JTBC GOLF 이현 프로의 드라이버 처방 영상을 보고 바로 물어보세요.",
  },
  distance: {
    badge: "비거리 · 헤드스피드 집중 처방",
    headlineTop: "힘만 주는데 안 나가는 비거리,",
    headlineAccent: "스윙 순서 하나로 20m 달라집니다",
    subline:
      "팔로만 세게 치면 오히려 캐스팅이 심해집니다. 20만 골퍼가 본 이현 프로의 헤드 스피드 원리를 내 몸에 맞춰보세요.",
  },
  iron: {
    badge: "아이언 컨택 · 임팩트 손목 교정",
    headlineTop: "뒤땅·탑핑 반복되는 아이언,",
    headlineAccent: "임팩트 손목과 순서만 잡으면 끝납니다",
    subline:
      "62만 골퍼가 본 이현 프로의 임팩트 비밀 영상으로 원인을 확인하고, 내 스윙에 딱 맞는 1:1 교정을 받아보세요.",
  },
  field: {
    badge: "필드 스코어 붕괴 탈출",
    headlineTop: "연습장에선 잘 맞는데",
    headlineAccent: "필드만 가면 105타 넘으시나요?",
    subline:
      "실전 라운드에서 무너지는 진짜 원인을 찾고, 다음 라운드에서 바로 써먹는 나만의 루틴을 만들어 드립니다.",
  },
  default: {
    badge: "JTBC GOLF 누적 200만+ 조회 · 이현 프로",
    headlineTop: "100타의 벽,",
    headlineAccent: "이현 프로와 부담 없이 깹니다",
    subline:
      "유튜브 레슨 10개 봐도 헷갈리기만 했다면, 내 스윙에서 꼭 고쳐야 할 한두 가지만 편하게 점검받아보세요.",
  },
};

const PAIN_POINTS = [
  {
    title: "유튜브 볼 때마다 스윙이 더 꼬여요",
    desc: "프로마다 말이 달라서 연습장 갈 때마다 그립·백스윙이 바뀌고 공이 더 안 맞습니다.",
  },
  {
    title: "드라이버 OB 2~3방에 스코어가 무너져요",
    desc: "파4에서 티샷이 우측으로 터지면 벌타 받고 멘탈이 흔들려 결국 105타가 됩니다.",
  },
  {
    title: "레슨 받기 괜히 눈치 보이고 부담스러워요",
    desc: "혼나거나 어려운 용어만 듣는 레슨 말고, 편하게 물어보며 즐겁게 늘고 싶습니다.",
  },
] as const;

type SP = Record<string, string | string[] | undefined>;

export default async function Break100LandingPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;
  const rawTopic = typeof sp.topic === "string" ? sp.topic : "default";
  const topicKey: TopicKey =
    rawTopic === "driver" ||
    rawTopic === "distance" ||
    rawTopic === "iron" ||
    rawTopic === "field"
      ? rawTopic
      : "default";

  const copy = TOPIC_COPY[topicKey];
  const initialCategory = categoryForAdTopic(topicKey);
  const pro = await getInstructorBySlug("lee-hyun");
  const directContact = getDirectContactForSlug("lee-hyun");

  return (
    <div className="bg-cream">
      {/* 광고 유입 전용 에디토리얼 히어로 */}
      <section className="relative overflow-hidden bg-fairway-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage: `url(/ads/golf-field-package-premium.jpg)`,
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-fairway-950/95 via-fairway-950/80 to-fairway-950/55" />
        <div className="container-page relative py-12 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-gold-200 backdrop-blur-md">
              <span
                className="h-1.5 w-1.5 rounded-full bg-gold-300"
                aria-hidden
              />
              {copy.badge}
            </span>

            <h1 className="mt-4 text-3xl font-black leading-[1.2] tracking-[-0.025em] sm:text-5xl sm:leading-[1.15]">
              {copy.headlineTop}
              <br />
              <span className="text-gold-200">{copy.headlineAccent}</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-fairway-100 sm:text-lg">
              {copy.subline}
            </p>

            {/* 대표 프로 신뢰 요약 바 */}
            {pro && (
              <div className="mt-7 flex flex-wrap items-center gap-4 rounded-2xl border border-white/20 bg-fairway-950/70 p-4 backdrop-blur-md sm:p-5">
                <ProAvatar
                  src={pro.profile_image}
                  alt={pro.display_name}
                  size="md"
                  priority
                  className="ring-gold-300"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-black text-white">
                      {pro.display_name}
                    </span>
                    <span className="rounded-full bg-gold-300 px-2.5 py-0.5 text-xs font-extrabold text-fairway-950">
                      JTBC 200만+ 조회
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-fairway-200 sm:text-sm">
                    JTBC 레슨 스튜디오 · 라이브레슨 70 · 골짤강 출연 ·{" "}
                    {pro.region}
                  </p>
                </div>
                <a href="#quick-contact" className="btn-ivory w-full sm:w-auto">
                  카톡 · DM 바로 문의
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 공감 섹션 + 토픽 맞춤 영상 & 자동 연동 문의 */}
      <section className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-12">
          <div>
            <div className="text-center">
              <p className="eyebrow-club">Checklist</p>
              <h2 className="mt-1.5 text-2xl font-black text-fairway-950 sm:text-3xl">
                혹시 지금 이런 상태이신가요?
              </h2>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {PAIN_POINTS.map((item) => (
                <div key={item.title} className="card p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gold-100 text-gold-800">
                    <svg
                      viewBox="0 0 20 20"
                      className="h-4 w-4"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.3 3.3 6.8-6.8a1 1 0 011.4 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-fairway-950">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fairway-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 토픽별 맞춤 영상 자동 선택 + 문의 카드 연동 */}
          {pro && directContact && (
            <div id="quick-contact" className="scroll-mt-24 space-y-6">
              <div>
                <p className="eyebrow-club">Matched Prescription Video</p>
                <h2 className="mt-1.5 text-2xl font-black text-fairway-950 sm:text-3xl">
                  이현 프로의 쉬운 설명, 먼저 영상으로 확인하세요
                </h2>
              </div>

              <LeeHyunVideoSpotlight
                proId={pro.id}
                contact={directContact}
                initialCategory={initialCategory}
                showStrengths={false}
                showProfileLink
              />
            </div>
          )}

          {pro && pro.curriculum.length > 0 && (
            <div className="card p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow-club">4-Session Roadmap</p>
                  <h3 className="mt-1 text-xl font-black text-fairway-950">
                    4회 백타탈출 핵심 커리큘럼
                  </h3>
                </div>
                <Link
                  href="/pros"
                  className="text-xs font-bold text-fairway-600 hover:text-fairway-950 hover:underline"
                >
                  다른 검증 프로도 둘러보기 →
                </Link>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {pro.curriculum.map((step) => (
                  <div
                    key={step.session}
                    className="flex items-start gap-3 rounded-xl border border-sand-200 bg-cream/70 p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-fairway-950 font-serif text-sm font-bold text-gold-300">
                      0{step.session}
                    </span>
                    <span className="text-sm font-bold leading-snug text-fairway-900">
                      {step.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
