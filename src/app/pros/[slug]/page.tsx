import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalAppLink } from "@/components/ExternalAppLink";
import { notFound } from "next/navigation";
import { getInstructorBySlug, getReviews } from "@/lib/data";
import { getFeaturedVideoForSlug, getPortfolioForSlug } from "@/lib/portfolio";
import { getDirectContactForSlug } from "@/lib/pro-contacts";
import { DAYS_KO } from "@/lib/constants";
import { BadgeList } from "@/components/Badge";
import { Stars, RatingInline } from "@/components/Stars";
import { AvailabilityTable } from "@/components/AvailabilityTable";
import { DemoBanner } from "@/components/DemoBanner";
import { ReviewForm } from "@/components/ReviewForm";
import { ProTabBar, type ProTab } from "@/components/ProTabBar";
import { MobileBookingBar } from "@/components/MobileBookingBar";
import { JsonLd } from "@/components/JsonLd";
import { FavoriteButton } from "@/components/FavoriteButton";
import { ProAvatar } from "@/components/ProAvatar";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { ProVideoTabs } from "@/components/ProVideoTabs";
import {
  ProDirectContactCard,
  InstagramIcon,
} from "@/components/ProDirectContactCard";
import { getCurrentProfile } from "@/lib/auth";
import { getSupabaseServer } from "@/lib/supabase-server";
import { SITE_NAME } from "@/lib/site";
import {
  DEFAULT_OG_IMAGE,
  absoluteUrl,
  pageSeo,
  truncateMeta,
} from "@/lib/seo";

const won = (n: number) =>
  n > 0 ? `${n.toLocaleString("ko-KR")}원` : "상담 시 맞춤 안내";
const wonFrom = (n: number) =>
  n > 0 ? `${n.toLocaleString("ko-KR")}원~` : "1:1 맞춤 상담";
const ogImageForPro = (pro: {
  slug: string;
  gallery: string[];
  profile_image: string;
}) =>
  pro.slug === "lee-hyun"
    ? DEFAULT_OG_IMAGE
    : pro.gallery[0] || pro.profile_image;

const DEFAULT_FAQS = [
  {
    q: "골프 입문자나 110타 이상 백돌이도 레슨 받을 수 있나요?",
    a: "네, 오히려 처음이나 100~120타 구간에서 기본 순서와 핵심 원인만 잡으면 스코어가 가장 빠르게 줄어듭니다. 현재 구력과 타수를 편하게 알려주시면 눈높이에 맞춰 진행합니다.",
  },
  {
    q: "레슨 장소와 시간은 어떻게 정하나요?",
    a: "카카오톡·인스타 DM 또는 일정 신청으로 희망 지역과 가능 시간대를 남겨주시면 실내·야외 연습장 및 필드 레슨 일정을 편하게 조율해 드립니다.",
  },
  {
    q: "패키지를 바로 등록해야 하나요? 1회 진단만 받아볼 수도 있나요?",
    a: "1회 스윙 진단과 원포인트 상담으로 먼저 내 스윙의 원인을 확인해본 뒤, 본인에게 맞는 주기와 구성을 결정하실 수 있습니다.",
  },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pro = await getInstructorBySlug(slug);
  if (!pro) return { title: "프로를 찾을 수 없습니다" };
  const title = `${pro.display_name} ${pro.region} 골프레슨`;
  const price =
    pro.price_from > 0
      ? ` ${pro.price_from.toLocaleString("ko-KR")}원부터.`
      : "";
  const rating =
    pro.review_count > 0
      ? ` 후기 ${pro.review_count}개, 평점 ${pro.rating_avg.toFixed(1)}.`
      : "";

  return pageSeo({
    title,
    description: `${pro.bio}.${price}${rating} ${pro.specialties.join(", ")} 전문. 레슨 영상, 약력, 커리큘럼을 확인하고 카카오톡·DM으로 바로 문의하세요.`,
    path: `/pros/${pro.slug}`,
    image: ogImageForPro(pro),
    imageAlt: `${pro.display_name} 골프 레슨 프로필`,
    keywords: [
      `${pro.region} 골프레슨`,
      `${pro.display_name} 프로`,
      ...pro.specialties,
      ...pro.lesson_places,
    ],
    type: "profile",
  });
}

export default async function ProDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pro = await getInstructorBySlug(slug);
  if (!pro) notFound();

  const reviews = await getReviews(pro.id);
  const portfolio = getPortfolioForSlug(pro.slug);
  const featuredVideo = getFeaturedVideoForSlug(pro.slug);
  const directContact = getDirectContactForSlug(pro.slug);

  let favorited = false;
  let likeCount = 0;
  let currentProfile: Awaited<ReturnType<typeof getCurrentProfile>> = null;
  try {
    currentProfile = await getCurrentProfile();
    const sb = await getSupabaseServer();
    const [{ count }, { data: authData }] = await Promise.all([
      sb
        .from("favorites")
        .select("id", { count: "exact", head: true })
        .eq("instructor_id", pro.id),
      sb.auth.getUser(),
    ]);
    likeCount = count ?? 0;
    const uid = authData.user?.id;
    if (uid) {
      const { data: fav } = await sb
        .from("favorites")
        .select("id")
        .eq("instructor_id", pro.id)
        .eq("student_user_id", uid)
        .maybeSingle();
      favorited = !!fav;
    }
  } catch {
    /* 로그인/테이블 미구성 시 무시 */
  }

  const sameAs = portfolio
    .map((item) => item.href)
    .filter((href) => href.startsWith("https://"));

  const hasPortfolio =
    Boolean(featuredVideo) ||
    portfolio.length > 0 ||
    pro.career_history.length > 0 ||
    pro.certifications.length > 0 ||
    pro.curriculum.length > 0;
  const hasPhotos = pro.gallery.length > 0;

  const tabs: ProTab[] = [
    { id: "info", label: "프로 소개" },
    ...(hasPortfolio ? [{ id: "portfolio", label: "레슨 영상 · 경력" }] : []),
    ...(hasPhotos ? [{ id: "photos", label: "레슨 현장" }] : []),
    { id: "reviews", label: reviews.length > 0 ? `후기 ${reviews.length}` : "후기" },
    { id: "qna", label: "자주 묻는 질문" },
  ];

  const days = Array.from(
    new Set(pro.availability.map((a) => a.day_of_week)),
  ).sort();
  const availSummary = days.length
    ? `${days.map((d) => DAYS_KO[d]).join("·")} 가능`
    : "문의 후 편한 일정 조율";

  const careerText =
    pro.career_years > 0
      ? `경력 ${pro.career_years}년`
      : pro.badges.includes("media_featured")
        ? "JTBC GOLF 레슨 출연"
        : "검증 레슨 프로";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: pro.display_name,
    image: absoluteUrl(ogImageForPro(pro) || DEFAULT_OG_IMAGE),
    description: truncateMeta(pro.bio, 180),
    jobTitle: "골프 레슨 프로",
    url: absoluteUrl(`/pros/${pro.slug}`),
    worksFor: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
    knowsAbout: pro.specialties,
    areaServed: pro.region,
    sameAs,
  };

  const lessonServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${pro.display_name} 골프 레슨`,
    serviceType: "Golf lesson",
    description: truncateMeta(pro.about || pro.bio, 220),
    url: absoluteUrl(`/pros/${pro.slug}`),
    image: absoluteUrl(ogImageForPro(pro) || DEFAULT_OG_IMAGE),
    provider: {
      "@type": "Person",
      name: pro.display_name,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: pro.region,
    },
    offers:
      pro.price_from > 0
        ? {
            "@type": "Offer",
            priceCurrency: "KRW",
            price: pro.price_from,
            url: absoluteUrl(`/pros/${pro.slug}/booking`),
            availability: "https://schema.org/InStock",
          }
        : undefined,
    aggregateRating:
      pro.review_count > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: pro.rating_avg,
            reviewCount: pro.review_count,
            bestRating: 5,
            worstRating: 1,
          }
        : undefined,
  };

  return (
    <>
      <DemoBanner />
      <JsonLd data={[personJsonLd, lessonServiceJsonLd]} />

      {/* 에디토리얼 프로 헤더 */}
      <div className="border-b border-sand-200 bg-white">
        <div className="container-page py-6 sm:py-8">
          <Link
            href="/pros"
            className="inline-flex items-center gap-1 text-sm font-semibold text-fairway-500 transition-colors hover:text-fairway-900"
          >
            ← 전체 레슨프로 목록
          </Link>

          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4 sm:items-center sm:gap-5">
              <ProAvatar
                src={pro.profile_image}
                alt={pro.display_name}
                size="lg"
                priority
                className="ring-gold-200"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-black text-fairway-950 sm:text-3xl">
                    {pro.display_name}
                  </h1>
                  {pro.verification_status === "verified" && (
                    <span className="rounded-full bg-fairway-900 px-2.5 py-0.5 text-xs font-bold text-gold-300">
                      {pro.slug === "lee-hyun" ? "대표 검증 프로" : "검증완료"}
                    </span>
                  )}
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-fairway-600">
                  <RatingInline
                    value={pro.rating_avg}
                    count={pro.review_count}
                    emptyLabel={
                      pro.slug === "lee-hyun"
                        ? "JTBC 출연 · 1:1 상담 오픈"
                        : "검증 완료 · 상담 가능"
                    }
                  />
                  <span className="text-fairway-300">·</span>
                  <span>{pro.region}</span>
                  <span className="text-fairway-300">·</span>
                  <span>{careerText}</span>
                </div>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fairway-600">
                  {pro.bio}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
              {directContact?.instagramUrl && (
                <ExternalAppLink
                  href={directContact.instagramUrl}
                  className="btn-outline !min-h-10 !px-3.5 text-xs sm:text-sm"
                >
                  <InstagramIcon />@{directContact.instagramHandle}
                </ExternalAppLink>
              )}
              <FavoriteButton
                instructorId={pro.id}
                initialActive={favorited}
                initialCount={likeCount}
              />
            </div>
          </div>

          <div className="mt-4">
            <BadgeList badges={pro.badges} />
          </div>
        </div>
      </div>

      {/* 탭바 */}
      <ProTabBar tabs={tabs} />

      <div className="container-page grid gap-8 pb-32 pt-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:pb-14">
        {/* 본문 */}
        <div className="min-w-0 space-y-10">
          {/* 프로 소개 */}
          <Section id="info" title="프로 소개">
            <div className="grid gap-x-6 gap-y-3.5 rounded-2xl border border-fairway-100 bg-white p-5 shadow-sm sm:grid-cols-2">
              <InfoRow icon={<PinIcon />} label="활동 지역" value={pro.region} />
              <InfoRow
                icon={<PlaceIcon />}
                label="레슨 장소"
                value={pro.lesson_places.join(", ") || "상담 후 결정"}
              />
              <InfoRow
                icon={<ClockIcon />}
                label="가능 일정"
                value={availSummary}
              />
              {pro.response_time && (
                <InfoRow
                  icon={<BoltIcon />}
                  label="응답 안내"
                  value={pro.response_time}
                />
              )}
              <InfoRow
                icon={<CardIcon />}
                label="상담 방식"
                value={
                  directContact
                    ? "카카오톡 · 인스타 DM · 일정 신청"
                    : "상담 확정 후 안내"
                }
              />
              <InfoRow
                icon={<WonIcon />}
                label="레슨 시작가"
                value={wonFrom(pro.price_from)}
              />
            </div>

            <div className="mt-6 rounded-2xl border border-fairway-100 bg-white p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-fairway-950">
                레슨 철학 및 인사말
              </h3>
              <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-fairway-700">
                {pro.about}
              </p>

              {pro.lesson_style.length > 0 && (
                <div className="mt-5 border-t border-fairway-100 pt-4">
                  <p className="mb-2 text-xs font-bold text-fairway-500">
                    레슨 스타일
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {pro.lesson_style.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-fairway-50 px-3 py-1 text-xs font-bold text-fairway-800"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-4">
                <p className="mb-2 text-xs font-bold text-fairway-500">
                  전문 분야
                </p>
                <div className="flex flex-wrap gap-2">
                  {pro.specialties.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg bg-gold-100 px-3 py-1 text-xs font-bold text-gold-900"
                    >
                      #{s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4 rounded-2xl border border-fairway-100 bg-white p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-fairway-950">
                첫 골프 레슨, 결제 전에 확인할 4가지
              </h3>
              <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-fairway-700">
                <li>
                  <strong>레슨 목표</strong> · 위 전문 분야를 보고 내 고민을 첫
                  시간에 다룰 수 있는지 물어보세요.
                </li>
                <li>
                  <strong>진행 방식</strong> · 회당 레슨 시간과 스윙
                  촬영·피드백이 포함되는지 확인하세요.
                </li>
                <li>
                  <strong>장소와 시간</strong> · 프로 소개의 레슨 장소와 가능
                  일정을 보고 정확한 연습장과 시간을 조율하세요.
                </li>
                <li>
                  <strong>총비용</strong> · 타석료나 공값을 포함해 실제로 얼마를
                  내는지 확인하세요.
                </li>
              </ol>
              <Link href="/request" className="btn-outline">
                프로를 아직 못 골랐다면 견적 요청
              </Link>
            </div>

            {pro.packages.length > 0 && (
              <div className="card mt-6 space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-extrabold text-fairway-950">
                    레슨 구성과 가격
                  </h2>
                  <span className="text-xs font-semibold text-fairway-500">
                    {wonFrom(pro.price_from)}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {pro.packages.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-fairway-100 bg-cream/60 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-fairway-950">
                          {p.title}
                        </span>
                        <span className="shrink-0 text-xs font-extrabold text-gold-800">
                          {won(p.price)}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-semibold text-fairway-500">
                        {p.session_count}회 · 회당 {p.duration_minutes}분
                      </div>
                      {p.description && (
                        <div className="mt-1 text-xs leading-relaxed text-fairway-600">
                          {p.description}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pro.availability.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 text-base font-extrabold text-fairway-950">
                  주간 가능 시간
                </h3>
                <AvailabilityTable rules={pro.availability} />
                <p className="mt-2 text-xs text-fairway-500">
                  * 실제 예약 가능 여부는 상담을 통해 확정됩니다.
                </p>
              </div>
            )}
          </Section>

          {/* 레슨 영상 · 경력 · 커리큘럼 */}
          {hasPortfolio && (
            <Section id="portfolio" title="레슨 영상 · 경력">
              {pro.slug === "lee-hyun" ? (
                <div className="mb-7">
                  <ProVideoTabs />
                </div>
              ) : (
                featuredVideo && (
                  <div className="mb-7 rounded-2xl border border-sand-200 bg-white p-4 shadow-sm sm:p-5">
                    <YouTubeFacade
                      youtubeId={featuredVideo.youtubeId}
                      title={featuredVideo.title}
                      eyebrow={featuredVideo.eyebrow}
                    />
                    <p className="mt-4 text-sm leading-relaxed text-fairway-700">
                      {featuredVideo.summary}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {featuredVideo.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs font-semibold text-fairway-700 sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}

              {pro.curriculum.length > 0 && (
                <div className="mb-7">
                  <h3 className="mb-3 text-base font-extrabold text-fairway-950">
                    100타 탈출 커리큘럼
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {pro.curriculum.map((c) => (
                      <div
                        key={c.session}
                        className="flex items-start gap-3 rounded-xl border border-fairway-100 bg-white p-4 shadow-sm"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-fairway-900 text-xs font-extrabold text-gold-300">
                          {c.session}
                        </span>
                        <span className="text-sm font-semibold leading-snug text-fairway-800">
                          {c.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {pro.career_history.length > 0 && (
                <div className="mb-7 rounded-2xl border border-fairway-100 bg-white p-5">
                  <h3 className="mb-3 text-base font-extrabold text-fairway-950">
                    주요 약력 · 방송 출연
                  </h3>
                  <ul className="space-y-2">
                    {pro.career_history.map((c, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-fairway-700"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {pro.certifications.length > 0 && (
                <div className="mb-7">
                  <h3 className="mb-3 text-base font-extrabold text-fairway-950">
                    검증 자격 · 이력
                  </h3>
                  <div className="space-y-2.5">
                    {pro.certifications.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between rounded-xl border border-fairway-100 bg-white px-4 py-3"
                      >
                        <div>
                          <div className="text-sm font-bold text-fairway-950">
                            {c.title}
                          </div>
                          <div className="text-xs text-fairway-500">
                            {c.issuer}
                            {c.issued_year ? ` · ${c.issued_year}년` : ""}
                          </div>
                        </div>
                        {c.verification_status === "verified" && (
                          <span className="rounded-full bg-fairway-100 px-3 py-1 text-xs font-bold text-fairway-800">
                            확인됨
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {portfolio.length > 0 && (
                <div>
                  <h3 className="mb-3 text-base font-extrabold text-fairway-950">
                    채널 · 미디어 포트폴리오
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {portfolio.map((item) => {
                      const imageMode = item.imageMode ?? "cover";
                      return (
                        <ExternalAppLink
                          key={`${item.platform}-${item.title}`}
                          href={item.href}
                          className={`group overflow-hidden rounded-2xl border border-fairway-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-fairway-200 hover:shadow-card ${
                            imageMode === "cover"
                              ? ""
                              : "flex min-h-[124px] items-center gap-3.5 p-3.5"
                          }`}
                        >
                          {imageMode === "cover" ? (
                            <>
                              <div className="relative aspect-video overflow-hidden bg-fairway-100">
                                <Image
                                  src={item.image}
                                  alt={item.title}
                                  fill
                                  sizes="(max-width: 768px) 100vw, 40vw"
                                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-black text-fairway-950 backdrop-blur">
                                  {item.platform}
                                </span>
                              </div>
                              <div className="p-4">
                                <p className="text-[11px] font-bold text-gold-700">
                                  {item.eyebrow}
                                </p>
                                <h4 className="mt-1 text-sm font-black text-fairway-950">
                                  {item.title}
                                </h4>
                                <p className="mt-1.5 text-xs leading-relaxed text-fairway-600">
                                  {item.description}
                                </p>
                              </div>
                            </>
                          ) : (
                            <>
                              {imageMode === "thumbnail" && (
                                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-fairway-100 sm:h-24 sm:w-24">
                                  <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    sizes="96px"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                  />
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <span className="rounded-full bg-fairway-50 px-2.5 py-0.5 text-[11px] font-bold text-fairway-800">
                                  {item.platform}
                                </span>
                                <h4 className="mt-1.5 text-sm font-black text-fairway-950">
                                  {item.title}
                                </h4>
                                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-fairway-600">
                                  {item.description}
                                </p>
                              </div>
                            </>
                          )}
                        </ExternalAppLink>
                      );
                    })}
                  </div>
                </div>
              )}
            </Section>
          )}

          {/* 레슨 현장 사진 */}
          {hasPhotos && (
            <Section id="photos" title="레슨 무드 · 현장">
              <div className="grid gap-3 sm:grid-cols-3">
                {pro.gallery.map((g, i) => (
                  <div
                    key={`${g}-${i}`}
                    className={`relative overflow-hidden rounded-2xl bg-fairway-100 ${
                      i === 0 ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={g}
                      alt={`${pro.display_name} 레슨 무드 ${i + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* 후기 */}
          <Section
            id="reviews"
            title={reviews.length > 0 ? `수강 후기 ${reviews.length}` : "수강 후기"}
          >
            {reviews.length === 0 ? (
              <div className="rounded-2xl border border-fairway-100 bg-white p-6 text-center">
                <p className="text-sm font-bold text-fairway-900">
                  실제 레슨을 완료한 수강생 후기만 검수 후 공개합니다
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-fairway-500">
                  허위·조작 후기 없이 투명하게 운영하며, 레슨 완료 후 첫 후기를
                  남겨주실 수 있습니다.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {reviews.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-2xl border border-fairway-100 bg-white p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-fairway-950">
                        {r.student_name_masked}
                      </span>
                      <Stars value={r.rating_total} size={15} />
                    </div>
                    {r.recommend_for && (
                      <span className="mt-2 inline-block rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-bold text-gold-900">
                        추천 대상: {r.recommend_for}
                      </span>
                    )}
                    <p className="mt-2.5 text-sm leading-relaxed text-fairway-700">
                      {r.content}
                    </p>
                    {r.instructor_reply && (
                      <div className="mt-3 rounded-xl bg-fairway-50 p-3.5 text-sm">
                        <span className="text-xs font-extrabold text-fairway-800">
                          {pro.display_name} 답글
                        </span>
                        <p className="mt-1 leading-relaxed text-fairway-700">
                          {r.instructor_reply}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            <div className="mt-5">
              <ReviewForm
                instructorId={pro.id}
                defaultName={currentProfile?.name ?? currentProfile?.nickname}
                defaultPhone={currentProfile?.phone}
              />
            </div>
          </Section>

          {/* 자주 묻는 질문 */}
          <Section id="qna" title="자주 묻는 질문">
            <div className="space-y-3">
              {DEFAULT_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-fairway-100 bg-white p-5"
                >
                  <h3 className="text-sm font-extrabold text-fairway-950 sm:text-base">
                    Q. {faq.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fairway-600">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* 오른쪽 사이드바 (모바일에서도 바로 문의 영역으로 노출, 데스크톱에서는 sticky) */}
        <aside
          id="direct-contact"
          className="min-w-0 scroll-mt-32 space-y-5 lg:sticky lg:top-24 lg:h-fit"
        >
          {directContact ? (
            <ProDirectContactCard
              proId={pro.id}
              contact={directContact}
              variant="sidebar"
            />
          ) : (
            <div className="card space-y-4 p-5">
              <div>
                <div className="text-xs font-bold text-fairway-500">
                  레슨 시작가
                </div>
                <div className="mt-1 text-2xl font-black text-fairway-950">
                  {wonFrom(pro.price_from)}
                </div>
              </div>

              <Link
                href={`/pros/${pro.slug}/booking`}
                className="btn-primary w-full"
              >
                상담 · 예약 요청하기
              </Link>
              <p className="text-center text-xs text-fairway-500">
                회원가입 없이 바로 요청할 수 있어요
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* 모바일 하단 고정 CTA */}
      <MobileBookingBar slug={pro.slug} price={pro.price_from} />
    </>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-32 border-b border-fairway-100 pb-10 last:border-b-0"
    >
      <h2 className="mb-4 text-xl font-black text-fairway-950">{title}</h2>
      {children}
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2.5 text-sm">
      <span className="text-fairway-500">{icon}</span>
      <span className="w-20 shrink-0 font-bold text-fairway-500">{label}</span>
      <span className="min-w-0 flex-1 truncate font-semibold text-fairway-900">
        {value}
      </span>
    </div>
  );
}

const iconCls = "h-4 w-4";
function PinIcon() {
  return (
    <svg viewBox="0 0 20 20" className={iconCls} fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M10 18s6-5.3 6-10a6 6 0 10-12 0c0 4.7 6 10 6 10zm0-7.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
        clipRule="evenodd"
      />
    </svg>
  );
}
function PlaceIcon() {
  return (
    <svg viewBox="0 0 20 20" className={iconCls} fill="currentColor" aria-hidden>
      <path d="M3 8l7-5 7 5v8a1 1 0 01-1 1h-4v-5H8v5H4a1 1 0 01-1-1V8z" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg viewBox="0 0 20 20" className={iconCls} fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-12a.75.75 0 00-1.5 0v4c0 .3.18.57.46.69l2.75 1.25a.75.75 0 00.62-1.36L10.75 9.5V6z"
        clipRule="evenodd"
      />
    </svg>
  );
}
function BoltIcon() {
  return (
    <svg viewBox="0 0 20 20" className={iconCls} fill="currentColor" aria-hidden>
      <path d="M11 2L4 11h4l-1 7 7-9h-4l1-7z" />
    </svg>
  );
}
function CardIcon() {
  return (
    <svg viewBox="0 0 20 20" className={iconCls} fill="currentColor" aria-hidden>
      <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v1H2V6zm0 3h16v5a2 2 0 01-2 2H4a2 2 0 01-2-2V9zm3 4h4v1H5v-1z" />
    </svg>
  );
}
function WonIcon() {
  return (
    <svg viewBox="0 0 20 20" className={iconCls} fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zM6.2 7l1.1 4 1.2-3h1l1.2 3 1.1-4h1.2l-1.7 6h-1.1l-1.2-3-1.2 3H6.7L5 7h1.2z"
        clipRule="evenodd"
      />
    </svg>
  );
}
