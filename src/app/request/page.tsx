import type { Metadata } from "next";
import Link from "next/link";
import { pageSeo } from "@/lib/seo";
import { QuoteRequestForm } from "@/components/QuoteRequestForm";
import { LoginPrompt } from "@/components/LoginPrompt";
import { getCurrentProfile } from "@/lib/auth";

export const metadata: Metadata = pageSeo({
  title: "30초 100타 탈출 진단 요청",
  description:
    "OB, 아이언 컨택, 숏게임, 퍼팅 중 내 고민만 고르면 100타 탈출에 맞는 검증 골프 레슨 프로를 연결해 드립니다.",
  path: "/request",
  keywords: [
    "100타 탈출 진단",
    "골프 레슨 견적",
    "골프 레슨 매칭",
    "초보 골프 레슨",
  ],
});

type SP = Record<string, string | string[] | undefined>;

export default async function RequestPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;
  const initialGoal = typeof sp.goal === "string" ? sp.goal : undefined;

  const profile = await getCurrentProfile();
  const member = profile
    ? { name: profile.name, phone: profile.phone, region: profile.region }
    : null;

  return (
    <div className="bg-cream">
      {/* 에디토리얼 라이트 헤더 (캐러셀 제거 → 바로 진단 시작) */}
      <section className="border-b border-sand-200 bg-white">
        <div className="container-page py-8 sm:py-12">
          <p className="eyebrow-club">Break 100 Diagnosis · 30 Seconds</p>
          <div className="mt-2 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-black tracking-[-0.025em] text-fairway-950 sm:text-4xl">
                30초 만에 내 백타 고민 진단하기
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-fairway-600 sm:text-base">
                고민 유형·타수·희망 조건만 3단계로 선택하시면 대표 프로 이현
                프로를 포함해 조건에 맞는 레슨 방향을 안내해 드립니다.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-fairway-700">
              <span className="rounded-full border border-sand-200 bg-cream px-3 py-1.5">
                01 고민 선택
              </span>
              <span className="rounded-full border border-sand-200 bg-cream px-3 py-1.5">
                02 타수 · 조건
              </span>
              <span className="rounded-full border border-sand-200 bg-cream px-3 py-1.5">
                03 연락처 입력
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="container-page grid gap-8 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_330px]">
        <section id="request-form" className="min-w-0 space-y-4">
          {!member && <LoginPrompt next="/request" />}
          <QuoteRequestForm initialGoal={initialGoal} member={member} />
        </section>

        <aside className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:h-fit">
          <div className="card border-gold-200 bg-white p-5">
            <p className="eyebrow-club">Signature Pro</p>
            <h2 className="mt-1.5 text-lg font-black text-fairway-950">
              이현 프로에게 바로 물어보실래요?
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-fairway-600">
              진단서 대신 현재 타수와 고민 1가지만 고르면 카톡·인스타 DM으로
              10초 만에 바로 문의할 수 있습니다.
            </p>
            <Link
              href="/pros/lee-hyun#direct-contact"
              className="btn-primary mt-4 w-full !min-h-10 text-xs"
            >
              이현 프로 10초 문의하기 →
            </Link>
          </div>

          <div className="card p-5">
            <h2 className="text-base font-extrabold text-fairway-950">
              매칭 진행 방식
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-fairway-600">
              <li className="flex items-start gap-2.5">
                <span className="font-serif text-base font-semibold italic text-gold-600">
                  01
                </span>
                <span>고민 유형과 평균 타수로 핵심 교정 포인트 정리</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-serif text-base font-semibold italic text-gold-600">
                  02
                </span>
                <span>희망 지역·시간에 맞는 검증 레슨 프로 확인</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-serif text-base font-semibold italic text-gold-600">
                  03
                </span>
                <span>카카오톡 또는 문자로 편하게 상담·일정 안내</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-sand-200 bg-white/70 p-5">
            <p className="text-sm font-extrabold text-fairway-900">
              골프 레슨 프로로 활동하시나요?
            </p>
            <p className="mt-1 text-xs leading-relaxed text-fairway-600">
              100투더퓨처 검증 프로로 합류해 100타 탈출 수강생을 만나보세요.
            </p>
            <Link
              href="/pro/apply"
              className="btn-outline mt-3.5 inline-flex w-full !min-h-10 justify-center text-xs"
            >
              검증 프로 입점 신청
            </Link>
          </div>
        </aside>
      </main>
    </div>
  );
}
