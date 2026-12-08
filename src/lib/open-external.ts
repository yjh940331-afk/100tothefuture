// 카카오톡·인스타그램 같은 앱 링크를 여는 공통 로직.
//
// 모바일에서 새 탭(target=_blank / window.open)으로 열면 그 탭이 곧바로
// 카톡·인스타 앱으로 넘어가 버려서, 사용자가 브라우저로 돌아오면 빈 탭만
// 남는다. 모바일에서는 같은 탭에서 이동시켜 "뒤로 가기"로 사이트에
// 돌아오게 하고, 데스크톱에서는 기존처럼 새 탭으로 연다.

export function isMobileDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;
  // iPadOS 13+ 는 데스크톱 Safari UA(Macintosh)를 보낸다.
  return /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
}

export function openExternal(url: string): void {
  if (isMobileDevice()) {
    window.location.href = url;
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}
