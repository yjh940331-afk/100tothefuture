import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GOLF_INFO_CATEGORIES } from "@/lib/golf-info";
import { pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageSeo({
  title: "골프 가이드",
  description:
    "100타 탈출을 준비하는 골퍼를 위한 골프웨어, 장비 선택, 실전 스코어 관리, 기본 용어·매너 가이드.",
  path: "/info",
  keywords: ["골프 가이드", "골프웨어", "골프장비", "100타 탈출 팁", "골프위키"],
});

export default function GolfInfoPage() {
  const featured = GOLF_INFO_CATEGORIES[2]; // 100타 탈출 노트

  return (
    <main>
      <section className="border-b border-fairway-100 bg-white">
        <div className="container-page grid gap-8 py-10 md:grid-cols-[1.08fr_0.92fr] md:items-center md:py-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-gold-700">
              Golf Guide
            </p>
            <h1 className="mt-2 text-3xl font-black leading-tight text-fairway-950 sm:text-4xl">
              100타 탈출 전후에
              <br />
              바로 써먹는 골프 가이드
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-fairway-600">
              레슨 받기 전 알아두면 좋은 기본 용어와 필드 매너부터, 장비·웨어
              선택 기준과 스코어 관리 핵심까지 알기 쉽게 정리했습니다.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {GOLF_INFO_CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/info/${category.slug}`}
                  className="rounded-full border border-fairway-200 bg-white px-4 py-2 text-sm font-bold text-fairway-800 transition-colors hover:border-fairway-400 hover:bg-fairway-50"
                >
                  {category.title}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href={`/info/${featured.slug}`}
            className="group overflow-hidden rounded-2xl bg-fairway-950 text-white shadow-card"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-fairway-950 via-fairway-950/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-extrabold uppercase text-gold-300">
                  {featured.eyebrow}
                </p>
                <h2 className="mt-1 text-xl font-black">{featured.title}</h2>
                <p className="mt-1 text-sm text-fairway-100">
                  {featured.articles[0]?.title}
                </p>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GOLF_INFO_CATEGORIES.map((category) => (
            <InfoCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="container-page pb-8">
        <div className="card flex flex-col gap-4 bg-fairway-950 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-gold-300">
              1:1 Private Lesson
            </p>
            <h2 className="mt-1.5 text-xl font-black sm:text-2xl">
              글보다 내 스윙을 직접 점검받고 싶다면?
            </h2>
            <p className="mt-1 text-sm text-fairway-200">
              이현 프로에게 현재 타수와 고민을 가볍게 물어보고 100타 탈출
              방향을 잡아보세요.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link href="/pros/lee-hyun#direct-contact" className="btn-gold">
              이현 프로에게 문의
            </Link>
            <Link
              href="/pros"
              className="btn border border-white/25 bg-white/10 text-white hover:bg-white/20"
            >
              프로 둘러보기
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoCard({
  category,
}: {
  category: (typeof GOLF_INFO_CATEGORIES)[number];
}) {
  return (
    <Link
      href={`/info/${category.slug}`}
      className="card group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-fairway-200 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-fairway-100">
        <Image
          src={category.image}
          alt={category.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <p className="text-[11px] font-extrabold uppercase text-gold-700">
          {category.eyebrow}
        </p>
        <h2 className="mt-1 text-lg font-black text-fairway-950">
          {category.title}
        </h2>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-fairway-600">
          {category.description}
        </p>
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {category.highlights.map((highlight) => (
            <span
              key={highlight}
              className="rounded-md bg-fairway-50 px-2 py-0.5 text-xs font-bold text-fairway-700"
            >
              {highlight}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
