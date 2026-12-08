import type { Metadata } from "next";
import Link from "next/link";
import { getInstructorBySlug } from "@/lib/data";
import { getFeaturedVideoForSlug } from "@/lib/portfolio";
import { getDirectContactForSlug } from "@/lib/pro-contacts";
import { pageSeo } from "@/lib/seo";
import { ProAvatar } from "@/components/ProAvatar";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { ProDirectContactCard } from "@/components/ProDirectContactCard";

export const metadata: Metadata = pageSeo({
  title: "이현 프로 100타 탈출 1:1 골프 레슨",
  description:
    "연습장에선 맞는데 필드만 가면 100타 넘으시나요? JTBC GOLF 출연 이현 프로가 억지 교정 없이 딱 필요한 핵심만 짚어드립니다. 카톡·인스타 DM으로 부담 없이 문의하세요.",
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
    defaultStruggle: string;
  }
> = {
  driver: {
    badge: "드라이버 OB · 슬라이스 집중 처방",
    headlineTop: "드라이버 OB·슬라이스,",
    headlineAccent: "억지 교정 없이 순서부터 잡습니다",
    subline:
      "티샷만 안정돼도 라운드당 8~10타가 바로 줄어듭니다. JTBC GOLF 이현 프로에게 현재 구질 고민을 편하게 물어보세요.",
    defaultStruggle: "드라이버 슬라이스·OB",
  },
  distance: {
    badge: "비거리 · 체중이동 집중 처방",
    headlineTop: "힘만 주는데 안 나가는 비거리,",
    headlineAccent: "스윙 순서 하나로 20m 달라집니다",
    subline:
      "팔로만 세게 치면 오히려 캐스팅이 심해집니다. JTBC GOLF 골짤강에서 검증된 이현 프로의 비거리 원리를 내 몸에 맞춰보세요.",
    defaultStruggle: "비거리 늘리기",
  },
  iron: {
    badge: "아이언 컨택 · 캐스팅 교정",
    headlineTop: "뒤땅·탑핑 반복되는 아이언,",
    headlineAccent: "캐스팅과 체중이동만 잡으면 끝납니다",
    subline:
      "연습장 매트에서는 맞는데 잔디만 가면 흔들린다면 임팩트 순서 점검이 먼저입니다.",
    defaultStruggle: "아이언 컨택·캐스팅",
  },
  field: {
    badge: "필드 스코어 붕괴 탈출",
    headlineTop: "연습장에선 잘 맞는데",
    headlineAccent: "필드만 가면 105타 넘으시나요?",
    subline:
      "실전 라운드에서 무너지는 진짜 원인을 찾고, 다음 라운드에서 바로 써먹는 나만의 루틴을 만들어 드립니다.",
    defaultStruggle: "필드만 가면 무너짐",
  },
  default: {
    badge: "JTBC GOLF 이현 프로 · 100타 탈출",
    headlineTop: "100타의 벽,",
    headlineAccent: "이현 프로와 부담 없이 깹니다",
    subline:
      "유튜브 레슨 10개 봐도 헷갈리기만 했다면, 내 스윙에서 꼭 고쳐야 할 한두 가지만 편하게 점검받아보세요.",
    defaultStruggle: "100타 탈출 전반",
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
  const [pro, featuredVideo] = await Promise.all([
    getInstructorBySlug("lee-hyun"),
    Promise.resolve(getFeaturedVideoForSlug("lee-hyun")),
  ]);
  const directContact = getDirectContactForSlug("lee-hyun");

  return (
    <div className="bg-cream">
      {/* 광고 유입 전용 에디토리얼 히어로 */}
      <section className="relative overflow-hidden bg-fairway-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: `url(/ads/golf-field-package-premium.jpg)` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-fairway-950/95 via-fairway-950/80 to-fairway-950/55" />
        <div className="container-page relative py-12 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-gold-200 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-300" aria-hidden />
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
                      JTBC GOLF 출연
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-fairway-200 sm:text-sm">
                    JTBC 레슨 스튜디오 · 라이브레슨 70 · 골짤강 출연 ·{" "}
                    {pro.region}
                  </p>
                </div>
                <a
                  href="#quick-contact"
                  className="btn-ivory w-full sm:w-auto"
                >
                  카톡 · DM 바로 문의
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 공감 섹션 + 영상 증명 + 즉시 문의 */}
      <section className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-wider text-gold-700">
              Checklist
            </p>
            <h2 className="mt-2 text-2xl font-black text-fairway-950 sm:text-3xl">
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

          {/* 핵심 증명 영상 + 바로 문의 위젯 */}
          <div
            id="quick-contact"
            className="mt-12 grid scroll-mt-24 items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
          >
            <div className="min-w-0 space-y-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-gold-700">
                  Lesson Preview
                </p>
                <h2 className="mt-1.5 text-2xl font-black text-fairway-950">
                  이현 프로의 쉬운 설명, 먼저 영상으로 확인하세요
                </h2>
              </div>

              {featuredVideo && (
                <YouTubeFacade
                  youtubeId={featuredVideo.youtubeId}
                  title={featuredVideo.title}
                  eyebrow={featuredVideo.eyebrow}
                />
              )}

              {pro && pro.curriculum.length > 0 && (
                <div className="card p-5">
                  <h3 className="text-base font-extrabold text-fairway-950">
                    4회 백타탈출 핵심 로드맵
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {pro.curriculum.map((step) => (
                      <div
                        key={step.session}
                        className="flex items-start gap-3 rounded-xl bg-cream p-3"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-fairway-900 text-xs font-extrabold text-gold-300">
                          {step.session}
                        </span>
                        <span className="text-sm font-semibold text-fairway-800">
                          {step.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="min-w-0 lg:sticky lg:top-24">
              {pro && directContact && (
                <ProDirectContactCard
                  proId={pro.id}
                  contact={directContact}
                  variant="spotlight"
                  defaultStruggle={copy.defaultStruggle}
                  showProfileLink
                />
              )}

              <div className="mt-4 text-center text-xs text-fairway-500">
                다른 지역·스타일의 프로도 비교해보고 싶다면{" "}
                <Link
                  href="/pros"
                  className="font-bold text-fairway-800 underline"
                >
                  검증 프로 전체 보기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
