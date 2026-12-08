import Link from "next/link";
import { ExternalAppLink } from "@/components/ExternalAppLink";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-fairway-900 bg-[#0d1812] text-fairway-100">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <BrandLogo tone="light" />
          <p className="max-w-xs text-sm leading-relaxed text-fairway-300">
            100타 탈출을 원하는 골퍼와 검증된 레슨 프로를 연결하는 골프 레슨
            매칭 플랫폼.
          </p>
        </div>

        <div>
          <h4 className="mb-3.5 text-sm font-bold text-white">서비스</h4>
          <ul className="space-y-2.5 text-sm text-fairway-300">
            <li>
              <Link href="/pros/lee-hyun" className="hover:text-gold-300">
                대표 프로 · 이현 프로
              </Link>
            </li>
            <li>
              <Link href="/lessons" className="hover:text-gold-300">
                이현 프로 무료 영상 처방전
              </Link>
            </li>
            <li>
              <Link href="/pros" className="hover:text-white">
                검증 프로 찾기
              </Link>
            </li>
            <li>
              <Link href="/request" className="hover:text-white">
                100타 탈출 진단
              </Link>
            </li>
            <li>
              <Link href="/info" className="hover:text-white">
                골프 가이드
              </Link>
            </li>
            <li>
              <Link href="/pro/apply" className="hover:text-white">
                프로 입점 신청
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3.5 text-sm font-bold text-white">약관 · 정책</h4>
          <ul className="space-y-2.5 text-sm text-fairway-300">
            <li>
              <Link href="/terms" className="hover:text-white">
                이용약관
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white">
                개인정보처리방침
              </Link>
            </li>
            <li>
              <Link href="/policy/reviews" className="hover:text-white">
                리뷰 운영정책
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3.5 text-sm font-bold text-white">고객 · 제휴 문의</h4>
          <ul className="space-y-2.5 text-sm text-fairway-300">
            <li>
              <a
                href="mailto:contact@100tothefuture.com"
                className="hover:text-white"
              >
                contact@100tothefuture.com
              </a>
            </li>
            <li>
              <ExternalAppLink
                href="https://www.instagram.com/leehyun_golf/"
                className="hover:text-gold-300"
              >
                이현 프로 Instagram @leehyun_golf
              </ExternalAppLink>
            </li>
            <li className="text-xs leading-relaxed text-fairway-400">
              100투더퓨처는 골퍼와 검증된 레슨 프로를 연결하는 플랫폼입니다.
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-fairway-400">
        © {new Date().getFullYear()} 100 to the Future. All rights reserved.
      </div>
    </footer>
  );
}
