import type { Metadata } from "next";
import Link from "next/link";
import { listInstructors, type InstructorFilters as Filters } from "@/lib/data";
import { pageSeo } from "@/lib/seo";
import { InstructorCard } from "@/components/InstructorCard";
import { InstructorFilters } from "@/components/InstructorFilters";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = pageSeo({
  title: "골프 레슨프로 찾기",
  description:
    "대표 프로 이현 프로를 비롯한 검증된 골프 레슨프로를 지역, 전문분야, 스타일별로 비교하고 바로 문의하세요.",
  path: "/pros",
  keywords: [
    "골프 레슨프로 찾기",
    "골프 프로 비교",
    "지역별 골프 레슨",
    "골프 레슨 추천",
  ],
});

type SP = Record<string, string | string[] | undefined>;

export default async function ProsPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;
  const get = (k: string) =>
    typeof sp[k] === "string" ? (sp[k] as string) : undefined;

  const filters: Filters = {
    region: get("region"),
    specialty: get("specialty"),
    place: get("place"),
    timeSlot: get("timeSlot"),
    gender: get("gender"),
    priceMax: get("priceMax") ? Number(get("priceMax")) : undefined,
    sort: (get("sort") as Filters["sort"]) ?? "recommended",
  };

  const pros = await listInstructors(filters);

  return (
    <div className="bg-cream">
      <DemoBanner />

      <div className="border-b border-sand-200 bg-white">
        <div className="container-page flex flex-col gap-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:py-12">
          <div>
            <p className="eyebrow-club">Verified Pro Directory</p>
            <h1 className="mt-2 text-3xl font-black tracking-[-0.025em] text-fairway-950 sm:text-4xl">
              검증 레슨프로 찾기
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fairway-600 sm:text-base">
              대표 프로 이현 프로를 비롯해 실력과 인품이 검증된 프로의 레슨
              스타일과 커리큘럼을 확인하고 바로 문의하세요.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href="/request"
              className="btn-outline !min-h-10 text-xs sm:text-sm"
            >
              레슨 견적 요청
            </Link>
            <Link
              href="/pro/apply"
              className="btn-primary !min-h-10 text-xs sm:text-sm"
            >
              프로 입점 신청
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page space-y-8 py-8 sm:py-10">
        {/* 상단 가로 컴팩트 필터 바 */}
        <InstructorFilters />

        <section>
          <div className="mb-5 flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-fairway-700">
              조건에 맞는 검증 프로{" "}
              <span className="font-black text-fairway-950">{pros.length}명</span>
            </p>
            <span className="text-xs font-semibold text-fairway-500">
              경력·방송·자격 검수 완료 프로만 노출
            </span>
          </div>

          {pros.length === 0 ? (
            <div className="card p-12 text-center">
              <h2 className="text-lg font-extrabold text-fairway-950">
                선택한 조건에 맞는 프로가 아직 없어요
              </h2>
              <p className="mt-2 text-sm text-fairway-600">
                필터를 넓히거나 30초 진단을 남겨주시면 조건에 맞는 프로를
                안내해 드립니다.
              </p>
              <div className="mt-5 flex justify-center gap-2">
                <Link href="/pros" className="btn-outline">
                  필터 초기화
                </Link>
                <Link href="/request" className="btn-primary">
                  30초 맞춤 진단받기
                </Link>
              </div>
            </div>
          ) : pros.length === 1 ? (
            /* 프로 1명일 때도 빈 여백 없이 균형 잡힌 2컬럼 에디토리얼 구성 */
            <div className="grid gap-6 lg:grid-cols-2">
              <InstructorCard pro={pros[0]} />
              <div className="card flex flex-col justify-between bg-white p-6 sm:p-8">
                <div>
                  <p className="eyebrow-club">Curated Expansion</p>
                  <h2 className="mt-2 text-2xl font-black tracking-[-0.02em] text-fairway-950">
                    더 많은 검증 프로가
                    <br />
                    순차적으로 합류하고 있습니다
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-fairway-600">
                    100투더퓨처는 숫자만 늘리기보다 실제로 100타 탈출을 도울 수
                    있는 검증된 프로만 선별해 모시고 있습니다. 원하는 지역과
                    시간대를 남겨주시면 맞춤 프로 연결을 도와드립니다.
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-sand-200 pt-5">
                  <Link href="/request" className="btn-primary w-full">
                    내 지역 · 타수로 30초 진단 남기기
                  </Link>
                  <Link href="/pro/apply" className="btn-outline w-full">
                    검증 레슨 프로로 합류 신청하기
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div
              className={`grid gap-6 ${
                pros.length === 2
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {pros.map((pro) => (
                <InstructorCard key={pro.id} pro={pro} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
