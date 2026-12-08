import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GOLF_INFO_CATEGORIES, getGolfInfoCategory } from "@/lib/golf-info";
import { pageSeo } from "@/lib/seo";

export function generateStaticParams() {
  return GOLF_INFO_CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getGolfInfoCategory(slug);
  if (!category) return { title: "골프 가이드" };
  return pageSeo({
    title: category.title,
    description: category.description,
    path: `/info/${category.slug}`,
    image: category.image,
    imageAlt: `${category.title} 골프 가이드`,
    keywords: [category.title, category.eyebrow, ...category.highlights],
    type: "article",
  });
}

export default async function GolfInfoCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getGolfInfoCategory(slug);
  if (!category) notFound();

  return (
    <main>
      <section className="relative overflow-hidden bg-fairway-950 text-white">
        <Image
          src={category.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-35"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-fairway-950 via-fairway-950/90 to-fairway-950/40" />
        <div className="container-page relative py-10 sm:py-16">
          <Link
            href="/info"
            className="text-sm font-bold text-fairway-200 hover:text-white"
          >
            ← 골프 가이드 전체
          </Link>
          <p className="mt-6 text-xs font-extrabold uppercase tracking-wider text-gold-300">
            {category.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">
            {category.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fairway-100 sm:text-base">
            {category.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {category.highlights.map((highlight) => (
              <span
                key={highlight}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold text-white backdrop-blur"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page grid gap-6 py-12 md:grid-cols-3 sm:py-16">
        {category.articles.map((article) => (
          <article
            key={article.title}
            className="card flex flex-col p-6"
          >
            <span className="w-fit rounded-full bg-gold-100 px-3 py-1 text-xs font-extrabold text-gold-900">
              {article.tag}
            </span>
            <h2 className="mt-4 text-lg font-black leading-snug text-fairway-950">
              {article.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fairway-600">
              {article.description}
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-fairway-100 pt-4">
              {article.tips.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2 text-sm leading-relaxed text-fairway-800"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                  {tip}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="container-page pb-10">
        <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="text-base font-black text-fairway-950">
              내 스윙에 맞는 1:1 레슨도 같이 알아볼까요?
            </p>
            <p className="mt-1 text-sm text-fairway-600">
              이현 프로에게 바로 문의하거나, 조건에 맞는 검증 프로를 찾아볼 수
              있습니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/pros/lee-hyun#direct-contact"
              className="btn-primary"
            >
              이현 프로에게 문의
            </Link>
            <Link href="/pros" className="btn-outline">
              프로 찾기
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
