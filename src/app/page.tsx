import type { Metadata } from "next";
import Link from "next/link";
import { ExternalAppLink } from "@/components/ExternalAppLink";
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
    num: "01",
    title: "어렵지 않은 쉬운 설명",
    desc: "복잡한 스윙 이론 대신 연습장에서 바로 감을 잡을 수 있는 핵심 언어만 짚어드립니다.",
  },
  {
    num: "02",
    title: "내 몸에 맞는 자연스러운 스윙",
    desc: "억지로 폼을 끼워 맞추지 않고 캐스팅·체중이동·순서처럼 100타를 막는 진짜 원인을 교정합니다.",
  },
  {
    num: "03",
    title: "부담 없이 편한 1:1 분위기",
    desc: "초보나 백돌이도 눈치 보지 않고 질문할 수 있는 따뜻하고 편안한 레슨 스타일로 인기가 높습니다.",
  },
] as const;

const VERIFICATION_STANDARDS = [
  {
    num: "01",
    title: "경력 · 방송 · 자격 직접 검수",
    desc: "투어·방송·지도 이력이 확인된 레슨 프로만 플랫폼에 등록합니다.",
  },
  {
    num: "02",
    title: "허위 없는 실제 수강생 후기",
    desc: "실제 레슨 완료가 확인된 수강생 후기만 검수 절차를 거쳐 투명하게 공개합니다.",
  },
  {
    num: "03",
    title: "부담 없는 직접 상담 연결",
    desc: "복잡한 절차 없이 카톡·인스타 DM 또는 30초 진단으로 나에게 맞는 프로와 바로 연결됩니다.",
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

  const hasMultiplePros = featured.length >= 2;

  return (
    <>
      <DemoBanner />

      {/* 1. 에디토리얼 페어웨이 히어로 — 밝고 청량한 골프 클럽 무드 + 모바일 첫 화면 이현 프로 노출 */}
      <section className="relative overflow-hidden bg-fairway-950 text-white">
        <div
          className="motion-hero-drift absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-fairway-950/90 via-fairway-950/65 to-fairway-950/30" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-fairway-950/85 to-transparent" />

        <div className="container-page relative grid items-center gap-8 py-10 sm:py-16 lg:grid-cols-[minmax(0,1.12fr)_390px] lg:gap-12 lg:py-20">
          <div className="motion-fade-up max-w-2xl">
            <p className="font-serif text-sm font-semibold italic tracking-[0.06em] text-gold-200 sm:text-base">
              100 to the Future · Private Lesson Club
            </p>

            <h1 className="mt-3 text-3xl font-black leading-[1.18] tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.14]">
              100타의 벽,
              <br />
              <span className="text-gold-200">검증된 프로와 편하게 깹니다</span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fairway-50/90 sm:text-lg">
              어려운 이론 대신 내 몸에 맞는 자연스러운 스윙으로. JTBC GOLF 출연
              이현 프로와 검증된 레슨 프로에게 지금 바로 백타 탈출을
              문의해보세요.
            </p>

            {/* 모바일 첫 화면(Above-the-fold)에서 바로 보이는 대표 프로 이현 프로필 바 */}
            {leeHyunPro && (
              <Link
                href="/pros/lee-hyun"
                className="mt-5 flex items-center gap-3.5 rounded-2xl border border-white/20 bg-fairway-950/65 p-3 backdrop-blur-md transition hover:border-gold-300/60 hover:bg-fairway-950/80 lg:hidden"
              >
                <ProAvatar
                  src={leeHyunPro.profile_image}
                  alt={leeHyunPro.display_name}
                  size="sm"
                  priority
                  className="ring-gold-300"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-white">
                      {leeHyunPro.display_name}
                    </span>
                    <span className="rounded-full bg-gold-300 px-2 py-0.5 text-[10px] font-extrabold text-fairway-950">
                      대표 프로
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-fairway-100/90">
                    JTBC GOLF 출연 · {leeHyunPro.region}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-bold text-gold-200">
                  프로필 →
                </span>
              </Link>
            )}

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <a href="#lee-hyun-spotlight" className="btn-ivory">
                이현 프로에게 바로 문의
              </a>
              <Link
                href="/pros"
                className="btn border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
              >
                검증 프로 둘러보기
              </Link>
            </div>

            <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-5 sm:mt-10 sm:pt-6">
              <div>
                <p className="text-[11px] font-semibold text-fairway-200">
                  대표 검증 프로
                </p>
                <p className="mt-1 text-sm font-extrabold text-white sm:text-base">
                  JTBC GOLF 출연
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-fairway-200">
                  바로 문의
                </p>
                <p className="mt-1 text-sm font-extrabold text-white sm:text-base">
                  카톡 · 인스타 DM
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-fairway-200">
                  레슨 특화
                </p>
                <p className="mt-1 text-sm font-extrabold text-white sm:text-base">
                  100타 탈출 1:1
                </p>
              </div>
            </div>
          </div>

          {/* 데스크톱 대표 프로 이현 에디토리얼 카드 */}
          {leeHyunPro && (
            <div className="motion-fade-up motion-delay-1 hidden rounded-2xl border border-white/20 bg-fairway-950/75 p-6 text-white shadow-2xl backdrop-blur-xl lg:block">
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                  Signature Pro
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-fairway-100">
                  {leeHyunPro.response_time ?? "당일 답변"}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <ProAvatar
                  src={leeHyunPro.profile_image}
                  alt={leeHyunPro.display_name}
                  size="lg"
                  priority
                  className="ring-gold-300/90"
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

              <blockquote className="mt-5 border-l-2 border-gold-300/70 pl-3.5 text-sm leading-relaxed text-fairway-100">
                “억지로 자세를 꾸미기보다, 현재 스윙에서 정말 필요한 한두
                가지만 편하게 잡아드립니다.”
              </blockquote>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {leeHyunPro.specialties.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-fairway-50"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <a
                  href="#lee-hyun-spotlight"
                  className="btn-gold !min-h-10 !px-3 text-xs sm:text-sm"
                >
                  10초 문의하기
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

      {/* 2. 대표 프로 이현 집중 소개 + JTBC 영상 + 10초 바로 문의 */}
      {leeHyunPro && leeHyunContact && (
        <section
          id="lee-hyun-spotlight"
          className="scroll-mt-20 border-b border-sand-200 bg-cream py-14 sm:py-20"
        >
          <div className="container-page">
            <div className="max-w-2xl">
              <p className="eyebrow-club">Signature Pro · 대표 검증 프로</p>
              <h2 className="mt-2 text-2xl font-black tracking-[-0.025em] text-fairway-950 sm:text-4xl">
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
              <div className="min-w-0 space-y-6">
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
                      <ExternalAppLink
                        href="https://www.instagram.com/leehyun_golf/"
                        className="inline-flex items-center gap-1 font-bold text-fairway-900 hover:text-gold-700 hover:underline"
                      >
                        <InstagramIcon className="h-3.5 w-3.5" />
                        @leehyun_golf 보기
                      </ExternalAppLink>
                    </div>
                  </div>
                )}

                <div className="divide-y divide-sand-200 rounded-2xl border border-sand-200 bg-white px-5 shadow-card">
                  {LEE_HYUN_STRENGTHS.map((item) => (
                    <div key={item.num} className="flex items-start gap-4 py-4">
                      <span className="font-serif text-xl font-semibold italic leading-none text-gold-600">
                        {item.num}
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

              <div className="min-w-0 lg:sticky lg:top-24">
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

      {/* 3. 멀티 프로 섹션 — 프로가 2명 이상이면 균형 그리드, 1명일 때는 빈 칸 없이 검증 기준 & 프로 합류 배너로 구성 */}
      <section className="border-b border-sand-200 bg-white py-14 sm:py-20">
        <div className="container-page">
          {hasMultiplePros ? (
            <>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow-club">Verified Pro Directory</p>
                  <h2 className="mt-2 text-2xl font-black tracking-[-0.025em] text-fairway-950 sm:text-3xl">
                    {currentProfile
                      ? "회원님 조건에 맞춘 추천 프로"
                      : "100투더퓨처 검증 레슨 프로"}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-fairway-600 sm:text-base">
                    지역, 목표, 레슨 스타일이 다른 검증 프로들을 비교하고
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

              <div
                className={`mt-8 grid gap-6 ${
                  featured.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {featured.map((pro) => (
                  <InstructorCard key={pro.id} pro={pro} />
                ))}
              </div>
            </>
          ) : (
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
              <div>
                <p className="eyebrow-club">Verified Pro Standard</p>
                <h2 className="mt-2 text-2xl font-black tracking-[-0.025em] text-fairway-950 sm:text-3xl">
                  아무 프로나 올리지 않고,
                  <br />
                  검증된 프로와만 함께합니다
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-fairway-600 sm:text-base">
                  100투더퓨처는 대표 프로 이현 프로를 시작으로, 실력과 인품을
                  직접 확인한 레슨 프로를 순차적으로 확장하고 있습니다.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  {VERIFICATION_STANDARDS.map((item) => (
                    <div
                      key={item.num}
                      className="rounded-2xl border border-sand-200 bg-cream/60 p-4"
                    >
                      <span className="font-serif text-xl font-semibold italic text-gold-600">
                        {item.num}
                      </span>
                      <h3 className="mt-2 text-sm font-extrabold text-fairway-950">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-fairway-600">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-sand-200 bg-cream p-6 sm:p-7">
                <p className="eyebrow-club">For Golfers & Pros</p>
                <h3 className="mt-2 text-xl font-black text-fairway-950">
                  내 조건에 맞는 레슨 찾기
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fairway-600">
                  지역·타수·고민을 30초만 체크하면 대표 프로 이현 프로를 포함해
                  조건에 맞는 레슨 방향을 안내해 드립니다.
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Link href="/request" className="btn-primary flex-1">
                    30초 100타 진단
                  </Link>
                  <Link href="/pros" className="btn-outline flex-1">
                    프로 디렉토리
                  </Link>
                </div>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-sand-200 pt-4 text-xs text-fairway-600">
                  <span>검증 레슨 프로로 합류를 원하시나요?</span>
                  <Link
                    href="/pro/apply"
                    className="shrink-0 font-extrabold text-fairway-950 underline underline-offset-2 hover:text-gold-700"
                  >
                    프로 입점 신청 →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. 에디토리얼 골린이 판독기 */}
      <GolfRookieQuiz />

      {/* 5. 실제 수강 후기 (승인된 후기가 있을 때만 노출) */}
      {reviewItems.length > 0 && (
        <section className="border-b border-sand-200 bg-white py-14 sm:py-20">
          <div className="container-page">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="eyebrow-club">Verified Reviews</p>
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
                  className="card group flex flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-fairway-300 hover:shadow-card-hover"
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

                  <div className="mt-5 flex items-center gap-3 border-t border-sand-200 pt-4">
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

      {/* 6. 이용 방법 3단계 + 골프 가이드 */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="container-page space-y-16">
          <div>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow-club">How It Works</p>
              <h2 className="mt-2 text-2xl font-black tracking-[-0.025em] text-fairway-950 sm:text-3xl">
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
                  <span className="font-serif text-3xl font-semibold italic leading-none text-gold-600">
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
                <p className="eyebrow-club">Golf Journal</p>
                <h2 className="mt-1.5 text-xl font-black text-fairway-950 sm:text-2xl">
                  100타 탈출 전 알아두면 좋은 가이드
                </h2>
              </div>
              <Link
                href="/info"
                className="shrink-0 text-sm font-bold text-fairway-800 hover:text-gold-700 hover:underline"
              >
                전체 보기 →
              </Link>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {GOLF_INFO_CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/info/${category.slug}`}
                  className="card group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-fairway-300 hover:shadow-card-hover"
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
                    <p className="font-serif text-xs font-semibold italic text-gold-700">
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
      <section className="container-page pb-4 pt-6">
        <div className="relative overflow-hidden rounded-3xl bg-fairway-950 px-6 py-12 text-center text-white shadow-card sm:px-12 sm:py-16">
          <div
            className="motion-hero-drift absolute inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: `url(${CTA_IMAGE})` }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-fairway-950/60" />
          <div className="relative mx-auto max-w-2xl">
            <p className="font-serif text-sm font-semibold italic tracking-[0.06em] text-gold-200">
              Break 100 Together
            </p>
            <h2 className="mt-3 text-2xl font-black leading-tight sm:text-4xl">
              다음 라운드에서는 90대 스코어카드를 적어볼까요?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-fairway-100 sm:text-base">
              혼자 유튜브 보며 헤매던 시간, 이현 프로와 검증된 프로들에게
              가볍게 물어보는 것부터 시작해보세요.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/pros/lee-hyun#direct-contact" className="btn-ivory">
                이현 프로에게 바로 문의
              </Link>
              <Link
                href="/request"
                className="btn border border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                30초 100타 진단받기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
