import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  getFeaturedInstructors,
  getInstructorBySlug,
  getRecommendedInstructorsForMember,
  getReviews,
} from "@/lib/data";
import { getCurrentProfile } from "@/lib/auth";
import { GOLF_INFO_CATEGORIES } from "@/lib/golf-info";
import { getFeaturedVideoForSlug } from "@/lib/portfolio";
import { getDirectContactForSlug } from "@/lib/pro-contacts";
import { GOLF_IMAGES } from "@/lib/golf-images";
import type { Instructor, ReviewSummary } from "@/lib/types";
import { DemoBanner } from "@/components/DemoBanner";
import { InstructorCard } from "@/components/InstructorCard";
import { GolfRookieQuiz } from "@/components/GolfRookieQuiz";
import { ProAvatar } from "@/components/ProAvatar";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import {
  ProDirectContactCard,
  InstagramIcon,
} from "@/components/ProDirectContactCard";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const HERO_IMAGE = GOLF_IMAGES.hero.home;
const CTA_IMAGE = GOLF_IMAGES.hero.cta;

const LEE_HYUN_STRENGTHS = [
  {
    title: "어렵지 않은 쉬운 설명",
    desc: "복잡한 스윙 이론 대신 연습장에서 바로 감을 잡을 수 있는 핵심 언어만 짚어드립니다.",
  },
  {
    title: "내 몸에 맞는 자연스러운 스윙",
    desc: "억지로 폼을 끼워 맞추지 않고 캐스팅·체중이동·순서처럼 100타를 막는 진짜 원인을 교정합니다.",
  },
  {
    title: "부담 없이 편한 1:1 분위기",
    desc: "초보나 백돌이도 눈치 보지 않고 질문할 수 있는 따뜻하고 편안한 레슨 스타일로 인기가 높습니다.",
  },
] as const;

type HomeReview = ReviewSummary & {
  instructor: Instructor;
};

export default async function HomePage() {
  const currentProfile = await getCurrentProfile().catch(() => null);
  const [featured, leeHyunPro] = await Promise.all([
    currentProfile
      ? getRecommendedInstructorsForMember(currentProfile.id, 3)
      : getFeaturedInstructors(3),
    getInstructorBySlug("lee-hyun"),
  ]);

  const featuredVideo = getFeaturedVideoForSlug("lee-hyun");
  const leeHyunContact = getDirectContactForSlug("lee-hyun");

  const reviewGroups = await Promise.all(
    featured.map(async (pro) =>
      (await getReviews(pro.id)).map((review) => ({
        ...review,
        instructor: pro,
      })),
    ),
  );
  const reviewItems: HomeReview[] = reviewGroups
    .flat()
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
    .filter(
      (review, index, reviews) =>
        reviews.findIndex(
          (item) => item.instructor.id === review.instructor.id,
        ) === index,
    )
    .slice(0, 3);

  return (
    <>
      <DemoBanner />

      {/* 1. 에디토리얼 히어로 — 플랫폼 정체성 + 대표 이현 프로 전면 배치 */}
      <section className="relative overflow-hidden bg-fairway-950 text-white">
        <div
          className="motion-hero-drift absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-fairway-950 via-fairway-950/90 to-fairway-950/55" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-fairway-950 to-transparent" />

        <div className="container-page relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_400px] lg:gap-12">
          <div className="motion-fade-up max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-gold-200 backdrop-blur-md">
              <span
                className="h-1.5 w-1.5 rounded-full bg-gold-400"
                aria-hidden
              />
              100투더퓨처 · 검증 골프 레슨 플랫폼
            </span>

            <h1 className="mt-5 text-3xl font-black leading-[1.2] tracking-tight sm:text-5xl sm:leading-[1.16]">
              100타의 벽,
              <br />
              <span className="text-gold-300">검증된 프로와 편하게 깹니다</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-fairway-100/90 sm:text-lg">
              어려운 이론 대신 내 몸에 맞는 스윙으로. JTBC GOLF 출연 이현 프로를
              비롯한 검증된 프로에게 지금 바로 백타 탈출을 문의해보세요.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#lee-hyun-spotlight" className="btn-gold">
                이현 프로에게 바로 문의
              </a>
              <Link
                href="/pros"
                className="btn border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
              >
                검증 프로 둘러보기
              </Link>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div>
                <p className="text-xs font-semibold text-fairway-300">대표 프로</p>
                <p className="mt-1 text-sm font-extrabold text-gold-200 sm:text-base">
                  JTBC GOLF 출연
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-fairway-300">연락 방식</p>
                <p className="mt-1 text-sm font-extrabold text-gold-200 sm:text-base">
                  카톡 · 인스타 DM
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-fairway-300">맞춤 매칭</p>
                <p className="mt-1 text-sm font-extrabold text-gold-200 sm:text-base">
                  100타 탈출 특화
                </p>
              </div>
            </div>
          </div>

          {/* 대표 프로 이현 하이라이트 카드 */}
          {leeHyunPro && (
            <div className="motion-fade-up motion-delay-1 rounded-2xl border border-white/15 bg-white/10 p-5 text-white shadow-2xl backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-gold-400 px-3 py-1 text-xs font-extrabold text-fairway-950">
                  대표 검증 프로
                </span>
                <span className="text-xs font-semibold text-fairway-200">
                  {leeHyunPro.response_time ?? "당일 답변"}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <ProAvatar
                  src={leeHyunPro.profile_image}
                  alt={leeHyunPro.display_name}
                  size="lg"
                  priority
                  className="ring-gold-300/80"
                />
                <div className="min-w-0">
                  <h2 className="text-xl font-black text-white">
                    {leeHyunPro.display_name}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-gold-200">
                    JTBC GOLF 레슨 스튜디오 · 골짤강
                  </p>
                  <p className="mt-1 text-xs text-fairway-200">
                    {leeHyunPro.region}
                  </p>
                </div>
              </div>

              <blockquote className="mt-5 rounded-xl border border-white/10 bg-fairway-950/55 p-4 text-sm leading-relaxed text-fairway-100">
                “억지로 자세를 꾸미기보다, 현재 스윙에서 정말 필요한 한두
                가지만 편하게 잡아드립니다.”
              </blockquote>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {leeHyunPro.specialties.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-semibold text-fairway-100"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href="#lee-hyun-spotlight"
                  className="btn-kakao !min-h-10 !px-3 text-xs sm:text-sm"
                >
                  바로 문의하기
                </a>
                <Link
                  href="/pros/lee-hyun"
                  className="btn border border-white/25 bg-white/10 !min-h-10 !px-3 text-xs text-white hover:bg-white/20 sm:text-sm"
                >
                  프로필 보기
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. 대표 프로 이현 집중 소개 + 영상 재생 + 10초 백타탈출 바로 문의 */}
      {leeHyunPro && leeHyunContact && (
        <section
          id="lee-hyun-spotlight"
          className="scroll-mt-20 border-b border-fairway-100 bg-cream py-14 sm:py-20"
        >
          <div className="container-page">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-gold-700">
                Signature Pro · 대표 검증 프로
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-fairway-950 sm:text-4xl">
                백타 탈출, 왜 많은 골퍼들이
                <br className="hidden sm:block" /> 이현 프로를 찾을까요?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-fairway-600">
                JTBC GOLF 방송에서 검증된 쉬운 설명력과 편안한 레슨 스타일을
                영상으로 먼저 확인하고, 카톡이나 인스타 DM으로 부담 없이 말을
                걸어보세요.
              </p>
            </div>

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10">
              {/* 왼쪽: 실제 JTBC GOLF 레슨 영상 바로 재생 + 인간미/장점 3가지 */}
              <div className="space-y-6">
                {featuredVideo && (
                  <div className="space-y-3">
                    <YouTubeFacade
                      youtubeId={featuredVideo.youtubeId}
                      title={featuredVideo.title}
                      eyebrow={featuredVideo.eyebrow}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-fairway-600">
                      <span>
                        드라이버 반스윙으로 손·헤드 순서를 잡는 실제 JTBC 골짤강
                        레슨
                      </span>
                      <a
                        href="https://www.instagram.com/leehyun_golf/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-fairway-800 hover:text-gold-700 hover:underline"
                      >
                        <InstagramIcon className="h-3.5 w-3.5" />
                        @leehyun_golf 보기
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid gap-3">
                  {LEE_HYUN_STRENGTHS.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-fairway-100 bg-white p-4 shadow-sm"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-fairway-900 text-gold-300">
                        <CheckIcon />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold text-fairway-950 sm:text-base">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-fairway-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 오른쪽: 10초 백타탈출 자동 문구 완성 + 카톡/인스타 DM 바로 연결 */}
              <div className="lg:sticky lg:top-24">
                <ProDirectContactCard
                  proId={leeHyunPro.id}
                  contact={leeHyunContact}
                  variant="spotlight"
                  showProfileLink
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. 멀티 프로 마켓플레이스 — 검증 레슨 프로 둘러보기 */}
      <section className="border-b border-fairway-100 bg-white py-14 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-gold-700">
                Verified Pros
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-fairway-950 sm:text-3xl">
                {currentProfile
                  ? "회원님 조건에 맞춘 추천 프로"
                  : "100투더퓨처 검증 레슨 프로"}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-fairway-600 sm:text-base">
                지역, 목표, 레슨 스타일이 다른 검증 프로들을 한눈에 비교하고
                나에게 맞는 프로를 선택하세요.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/request" className="btn-outline !min-h-10 !px-4">
                100타 맞춤 진단
              </Link>
              <Link href="/pros" className="btn-primary !min-h-10 !px-4">
                프로 전체 보기
              </Link>
            </div>
          </div>

          {featured.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((pro) => (
                <InstructorCard key={pro.id} pro={pro} />
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-sm text-fairway-600">
              지금 표시할 레슨 프로가 없습니다.
            </p>
          )}
        </div>
      </section>

      {/* 4. 재미 + 전환 장치: 골린이 판독기 → 결과 기반 이현 프로 바로 상담 연결 */}
      <GolfRookieQuiz />

      {/* 5. 실제 수강 후기 (있을 때만 깔끔하게 표시) */}
      {reviewItems.length > 0 && (
        <section className="border-b border-fairway-100 bg-white py-14 sm:py-20">
          <div className="container-page">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-gold-700">
                  Verified Reviews
                </p>
                <h2 className="mt-2 text-2xl font-black text-fairway-950 sm:text-3xl">
                  100타 탈출 수강 후기
                </h2>
              </div>
              <Link
                href="/pros"
                className="text-sm font-bold text-fairway-700 hover:text-fairway-950 hover:underline"
              >
                프로별 후기 보기 →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {reviewItems.map((review) => (
                <Link
                  key={review.id}
                  href={`/pros/${review.instructor.slug}#reviews`}
                  className="card group flex flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-fairway-200 hover:shadow-card-hover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-gold-100 px-2.5 py-1 text-xs font-bold text-gold-900">
                        {review.recommend_for ??
                          review.instructor.specialties[0]}
                      </span>
                      <span className="text-sm font-extrabold text-gold-600">
                        ★ {review.rating_total.toFixed(1)}
                      </span>
                    </div>
                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-fairway-700">
                      “{review.content}”
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-fairway-100 pt-4">
                    <ProAvatar
                      src={review.instructor.profile_image}
                      alt={review.instructor.display_name}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-fairway-950">
                        {review.instructor.display_name}
                      </p>
                      <p className="text-xs text-fairway-500">
                        {review.student_name_masked} 수강생
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. 이용 방법 (심플 3단계) + 골프 가이드 */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="container-page space-y-16">
          <div>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-wider text-gold-700">
                How It Works
              </p>
              <h2 className="mt-2 text-2xl font-black text-fairway-950 sm:text-3xl">
                레슨 시작까지 딱 3단계
              </h2>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "프로 영상 · 프로필 확인",
                  desc: "이현 프로의 JTBC 레슨 영상과 검증된 프로들의 스타일·커리큘럼을 먼저 살펴봅니다.",
                },
                {
                  step: "02",
                  title: "카톡 · DM으로 편하게 문의",
                  desc: "현재 타수와 고민 1가지만 고르면 문의 문구가 완성돼 부담 없이 바로 보낼 수 있습니다.",
                },
                {
                  step: "03",
                  title: "맞춤 1:1 레슨 시작",
                  desc: "연습장·필드 일정과 방향을 편하게 조율한 뒤 나만의 백타 탈출 루틴을 시작합니다.",
                },
              ].map((item) => (
                <div key={item.step} className="card p-6">
                  <span className="text-2xl font-black text-gold-500">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-fairway-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fairway-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-gold-700">
                  Golf Guide
                </p>
                <h2 className="mt-1.5 text-xl font-black text-fairway-950 sm:text-2xl">
                  100타 탈출 전 알아두면 좋은 가이드
                </h2>
              </div>
              <Link
                href="/info"
                className="shrink-0 text-sm font-bold text-fairway-700 hover:underline"
              >
                전체 보기 →
              </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {GOLF_INFO_CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/info/${category.slug}`}
                  className="card group overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-fairway-200 hover:shadow-card-hover"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-fairway-100">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-bold uppercase text-gold-700">
                      {category.eyebrow}
                    </p>
                    <h3 className="mt-1 text-base font-black text-fairway-950">
                      {category.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-fairway-600">
                      {category.highlights.join(" · ")}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. 하단 마무리 CTA */}
      <section className="container-page pt-6 pb-4">
        <div className="relative overflow-hidden rounded-3xl bg-fairway-950 px-6 py-12 text-center text-white shadow-card sm:px-12 sm:py-16">
          <div
            className="motion-hero-drift absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${CTA_IMAGE})` }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-wider text-gold-300">
              Break 100 Together
            </p>
            <h2 className="mt-3 text-2xl font-black leading-tight sm:text-4xl">
              다음 라운드에서는 90대 스코어카드를 적어볼까요?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-fairway-200 sm:text-base">
              혼자 유튜브 보며 헤매던 시간, 이현 프로와 검증된 프로들에게
              가볍게 물어보는 것부터 시작해보세요.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/pros/lee-hyun#direct-contact" className="btn-gold">
                이현 프로에게 바로 문의
              </Link>
              <Link
                href="/request"
                className="btn border border-white/25 bg-white/10 text-white hover:bg-white/20"
              >
                100타 맞춤 진단받기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.3 3.3 6.8-6.8a1 1 0 011.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}
