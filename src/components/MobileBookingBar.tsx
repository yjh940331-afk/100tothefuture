import Link from "next/link";
import { getDirectContactForSlug } from "@/lib/pro-contacts";

// 모바일 하단 고정 CTA (데스크톱은 우측 사이드바가 대신하므로 lg 이상에서 숨김)
export function MobileBookingBar({
  slug,
  price,
}: {
  slug: string;
  price: number;
}) {
  const direct = getDirectContactForSlug(slug);
  const label =
    price > 0 ? `${price.toLocaleString("ko-KR")}원~` : "1:1 맞춤 상담";

  return (
    <div className="fixed inset-x-0 bottom-14 z-40 border-t border-fairway-100 bg-white/95 shadow-[0_-4px_20px_rgba(12,30,21,0.06)] backdrop-blur sm:bottom-0 lg:hidden">
      <div className="container-page flex items-center gap-2.5 py-2.5">
        {direct ? (
          <>
            <a
              href="#direct-contact"
              className="btn-primary flex-1 !min-h-11 !px-3 text-sm"
            >
              카톡 · DM 바로 문의
            </a>
            <Link
              href={`/pros/${slug}/booking`}
              className="btn-outline shrink-0 !min-h-11 !px-3.5 text-xs"
            >
              일정 신청
            </Link>
          </>
        ) : (
          <>
            <div className="shrink-0">
              <div className="text-[11px] font-semibold text-fairway-500">
                레슨 시작가
              </div>
              <div className="text-base font-black text-fairway-900">
                {label}
              </div>
            </div>
            <Link
              href={`/pros/${slug}/booking`}
              className="btn-primary flex-1 !min-h-11 text-sm"
            >
              상담 · 예약 요청하기
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
