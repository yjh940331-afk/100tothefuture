import Link from "next/link";

// 로그아웃 사용자에게 카카오 로그인을 유도하는 배너 (폼 상단 등에 배치)
export function LoginPrompt({ next = "/mypage" }: { next?: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-sand-200 bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="min-w-0">
        <p className="text-sm font-extrabold text-fairway-950">
          로그인하면 다음부터 더 간편해요
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-fairway-600 sm:text-sm">
          이름·연락처가 자동 입력되고, 내 예약과 찜한 프로를 한곳에서 확인할 수
          있습니다.
        </p>
      </div>
      <Link
        href={`/login?next=${encodeURIComponent(next)}`}
        className="btn-kakao shrink-0 !min-h-10 !px-4 text-xs sm:text-sm"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
          aria-hidden
        >
          <path d="M12 3C6.9 3 3 6.3 3 10.3c0 2.5 1.7 4.7 4.2 6L6.3 20c-.1.3.3.6.5.4l3.9-2.6c.4 0 .9.1 1.3.1 5.1 0 9-3.3 9-7.6S17.1 3 12 3z" />
        </svg>
        카카오 3초 로그인
      </Link>
    </div>
  );
}
