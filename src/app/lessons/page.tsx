import type { Metadata } from "next";
import Link from "next/link";
import { getInstructorBySlug } from "@/lib/data";
import { LEE_HYUN_VIDEOS } from "@/lib/lee-hyun-videos";
import { getDirectContactForSlug } from "@/lib/pro-contacts";
import { absoluteUrl, pageSeo } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ProAvatar } from "@/components/ProAvatar";
import { LessonsLibraryClient } from "@/components/LessonsLibraryClient";

export const metadata: Metadata = pageSeo({
  title: "이현 프로 100타 탈출 무료 영상 처방전 (JTBC GOLF 모음)",
  description:
    "조회수 62만 임팩트 손목의 비밀, 61만 그립 레슨, 20만 헤드스피드, 드라이버 슬라이스·필드 실전까지. JTBC GOLF 이현 프로 대표 레슨 10편을 고민별로 보고 바로 1:1 레슨을 문의하세요.",
  path: "/lessons",
  keywords: [
    "이현 프로 유튜브",
    "이현 프로 그립",
    "이현 프로 임팩트",
    "이현 프로 드라이버 슬라이스",
    "이현 프로 비거리",
    "JTBC GOLF 이현 프로",
    "100타 탈출 레슨 영상",
  ],
});

export default async function LessonsPage() {
  const pro = await getInstructorBySlug("lee-hyun");
  const contact = getDirectContactForSlug("lee-hyun");

  const videoListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "이현 프로 100타 탈출 JTBC GOLF 레슨 영상 모음",
    itemListElement: LEE_HYUN_VIDEOS.map((video, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "VideoObject",
        name: video.title,
        description: video.summary,
        thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
        contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
        url: absoluteUrl("/lessons"),
      },
    })),
  };

  return (
    <div className="bg-cream">
      <JsonLd data={videoListJsonLd} />

      <section className="border-b border-sand-200 bg-white">
        <div className="container-page py-10 sm:py-14">
          <p className="eyebrow-club">JTBC GOLF Video Archive</p>
          <div className="mt-2 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-black tracking-[-0.025em] text-fairway-950 sm:text-4xl">
                이현 프로 100타 탈출 무료 영상 처방전
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-fairway-600 sm:text-base">
                JTBC GOLF 공식 채널에서 가장 사랑받은 이현 프로의 대표 레슨
                10편을 고민별로 정리했습니다. 영상을 보고 내 스윙을 직접
                점검받고 싶다면 옆 문의 카드로 바로 연락해보세요.
              </p>
            </div>

            {pro && (
              <Link
                href="/pros/lee-hyun"
                className="flex shrink-0 items-center gap-3.5 rounded-2xl border border-sand-200 bg-cream px-4 py-3 transition hover:border-fairway-400"
              >
                <ProAvatar
                  src={pro.profile_image}
                  alt={pro.display_name}
                  size="sm"
                />
                <div>
                  <p className="text-sm font-black text-fairway-950">
                    {pro.display_name}
                  </p>
                  <p className="text-xs font-semibold text-fairway-600">
                    대표 검증 프로 · 프로필 보기 →
                  </p>
                </div>
              </Link>
            )}
          </div>

          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-2xl border border-sand-200 bg-cream/70 p-3 sm:p-4">
              <p className="whitespace-nowrap text-lg font-black tracking-tight text-fairway-950 sm:text-2xl">
                200만+
              </p>
              <p className="mt-1 text-[11px] font-semibold leading-snug text-fairway-600 sm:text-xs">
                JTBC 레슨 누적 조회
              </p>
            </div>
            <div className="rounded-2xl border border-sand-200 bg-cream/70 p-3 sm:p-4">
              <p className="whitespace-nowrap text-lg font-black tracking-tight text-fairway-950 sm:text-2xl">
                10편
              </p>
              <p className="mt-1 text-[11px] font-semibold leading-snug text-fairway-600 sm:text-xs">
                고민별 무료 처방전
              </p>
            </div>
            <div className="rounded-2xl border border-sand-200 bg-cream/70 p-3 sm:p-4">
              <p className="whitespace-nowrap text-lg font-black tracking-tight text-fairway-950 sm:text-2xl">
                1:1
              </p>
              <p className="mt-1 text-[11px] font-semibold leading-snug text-fairway-600 sm:text-xs">
                카톡 · DM 바로 연결
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="container-page py-10 sm:py-14">
        {pro && contact && (
          <LessonsLibraryClient proId={pro.id} contact={contact} />
        )}
      </main>
    </div>
  );
}
