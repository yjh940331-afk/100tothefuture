"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_NAME } from "@/lib/site";
import { getSupabaseBrowser } from "@/lib/supabase-browser";

const NAV = [
  { href: "/pros/lee-hyun", label: "이현 프로", featured: true },
  { href: "/lessons", label: "영상 처방전", featured: false },
  { href: "/pros", label: "프로 찾기", featured: false },
  { href: "/request", label: "100타 진단", featured: false },
  { href: "/info", label: "골프 가이드", featured: false },
  { href: "/bookings", label: "내 예약", featured: false },
];

const MOBILE_GROUPS = [
  {
    title: "대표 프로",
    items: [
      {
        href: "/pros/lee-hyun",
        label: "이현 프로 1:1 백타탈출",
        desc: "JTBC GOLF 200만+ 조회 · 카톡·DM 문의",
      },
      {
        href: "/lessons",
        label: "이현 프로 무료 영상 처방전",
        desc: "고민별 JTBC GOLF 대표 레슨 10편",
      },
    ],
  },
  {
    title: "레슨 매칭",
    items: [
      { href: "/pros", label: "프로 찾기", desc: "검증 프로 프로필 비교" },
      { href: "/request", label: "100타 탈출 진단", desc: "고민별 맞춤 매칭 요청" },
      { href: "/bookings", label: "내 예약", desc: "신청 내역 조회" },
    ],
  },
  {
    title: "콘텐츠",
    items: [
      { href: "/info", label: "골프 가이드", desc: "장비·웨어·필드 팁" },
      { href: "/quiz", label: "골린이 판독기", desc: "내 골프 레벨 테스트" },
    ],
  },
];

export function Header() {
  const pathname = usePathname() ?? "/";
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const [authed, setAuthed] = useState<boolean | null>(null);
  const open = openedPath === pathname;
  const setOpen = (next: boolean) => setOpenedPath(next ? pathname : null);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    supabase.auth.getUser().then(({ data }) => setAuthed(!!data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) =>
      setAuthed(!!session?.user),
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenedPath(null);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/pros") {
      return pathname === "/pros";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-[70] border-b border-sand-200 bg-white/95 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link href="/" className="min-w-0" aria-label={`${SITE_NAME} 홈`}>
            <BrandLogo />
          </Link>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="주요 메뉴"
          >
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold transition-colors ${
                  isActive(n.href)
                    ? "bg-fairway-50 text-fairway-950"
                    : "text-fairway-600 hover:bg-fairway-50/70 hover:text-fairway-950"
                }`}
              >
                {n.featured && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-gold-500"
                    aria-hidden
                  />
                )}
                {n.label}
              </Link>
            ))}
            <Link
              href="/pro/apply"
              className="rounded-xl px-3 py-2 text-sm font-semibold text-fairway-500 transition-colors hover:bg-fairway-50 hover:text-fairway-950"
            >
              프로 입점
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={authed ? "/mypage" : "/login"}
              className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-fairway-600 transition-colors hover:bg-fairway-50 hover:text-fairway-950 sm:inline-flex"
            >
              {authed ? "마이페이지" : "로그인"}
            </Link>
            <Link
              href="/pros/lee-hyun#direct-contact"
              className="btn-primary hidden !min-h-10 !px-4 !text-xs sm:inline-flex sm:!text-sm"
            >
              이현 프로 문의
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="메뉴 열기"
              aria-expanded={open}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-fairway-800 hover:bg-fairway-50 md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-[100] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="모바일 메뉴"
        >
          <button
            type="button"
            aria-label="메뉴 닫기"
            onClick={() => setOpen(false)}
            className="motion-backdrop-in absolute inset-0 bg-fairway-950/55 backdrop-blur-[2px]"
          />

          <aside className="motion-drawer-in absolute inset-y-0 right-0 flex h-[100dvh] w-[min(86vw,360px)] max-w-full flex-col overflow-hidden bg-white shadow-2xl">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-fairway-100 px-5">
              <BrandLogo compact />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="메뉴 닫기"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-fairway-800 hover:bg-fairway-50"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
              <nav className="space-y-5" aria-label="모바일 주요 메뉴">
                {MOBILE_GROUPS.map((group) => (
                  <section key={group.title}>
                    <h2 className="px-1 text-xs font-extrabold uppercase tracking-wide text-gold-700">
                      {group.title}
                    </h2>
                    <div className="mt-2 space-y-1.5">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 transition-colors ${
                            isActive(item.href)
                              ? "bg-fairway-900 text-white"
                              : "bg-cream/60 text-fairway-900 hover:bg-fairway-50"
                          }`}
                        >
                          <span>
                            <span className="block text-sm font-extrabold">
                              {item.label}
                            </span>
                            <span
                              className={`mt-0.5 block text-xs ${
                                isActive(item.href)
                                  ? "text-fairway-200"
                                  : "text-fairway-500"
                              }`}
                            >
                              {item.desc}
                            </span>
                          </span>
                          <span aria-hidden className="text-lg leading-none">
                            ›
                          </span>
                        </Link>
                      ))}
                    </div>
                  </section>
                ))}

                <section>
                  <h2 className="px-1 text-xs font-extrabold uppercase tracking-wide text-gold-700">
                    파트너
                  </h2>
                  <Link
                    href="/pro/apply"
                    className="mt-2 flex items-center justify-between gap-3 rounded-xl bg-cream/60 px-3.5 py-3 text-fairway-900 hover:bg-fairway-50"
                  >
                    <span>
                      <span className="block text-sm font-extrabold">
                        검증 프로 입점 신청
                      </span>
                      <span className="mt-0.5 block text-xs text-fairway-500">
                        100투더퓨처 파트너 프로 합류
                      </span>
                    </span>
                    <span aria-hidden className="text-lg leading-none">
                      ›
                    </span>
                  </Link>
                </section>
              </nav>
            </div>

            <div className="shrink-0 space-y-2 border-t border-fairway-100 bg-white px-5 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-3.5">
              <Link
                href={authed ? "/mypage" : "/login"}
                className="btn-outline w-full"
              >
                {authed ? "마이페이지" : "로그인 / 회원가입"}
              </Link>
              <Link
                href="/pros/lee-hyun#direct-contact"
                className="btn-primary w-full"
              >
                이현 프로에게 바로 문의
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
