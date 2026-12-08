import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalAppLink } from "@/components/ExternalAppLink";
import { notFound } from "next/navigation";
import { getInstructorBySlug } from "@/lib/data";
import { getCurrentProfile } from "@/lib/auth";
import { getDirectContactForSlug } from "@/lib/pro-contacts";
import { DEFAULT_OG_IMAGE, pageSeo } from "@/lib/seo";
import { BookingForm } from "@/components/BookingForm";
import { LoginPrompt } from "@/components/LoginPrompt";
import { DemoBanner } from "@/components/DemoBanner";
import { ProAvatar } from "@/components/ProAvatar";
import { InstagramIcon } from "@/components/ProDirectContactCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pro = await getInstructorBySlug(slug);
  if (!pro) return { title: "예약 요청" };
  return pageSeo({
    title: `${pro.display_name} 상담·예약 요청`,
    description: `${pro.display_name}에게 원하는 일정과 골프 고민을 남기고 상담·예약을 요청하세요.`,
    path: `/pros/${pro.slug}/booking`,
    image:
      pro.slug === "lee-hyun"
        ? DEFAULT_OG_IMAGE
        : pro.gallery[0] || pro.profile_image,
    imageAlt: `${pro.display_name} 상담·예약`,
    keywords: [
      `${pro.display_name} 예약`,
      `${pro.region} 골프레슨 예약`,
      ...pro.specialties,
    ],
    noIndex: true,
  });
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pro = await getInstructorBySlug(slug);
  if (!pro) notFound();

  const profile = await getCurrentProfile();
  const member = profile
    ? { name: profile.name, phone: profile.phone, region: profile.region }
    : null;
  const directContact = getDirectContactForSlug(pro.slug);
  const careerLabel =
    pro.career_years > 0
      ? `경력 ${pro.career_years}년`
      : pro.badges.includes("media_featured")
        ? "JTBC GOLF 출연"
        : "검증 레슨 프로";
  const priceLabel =
    pro.price_from > 0
      ? `${pro.price_from.toLocaleString("ko-KR")}원~`
      : "1:1 맞춤 상담";
  const coverImage = pro.gallery[0] ?? pro.profile_image;

  return (
    <>
      <DemoBanner />
      <div className="border-b border-fairway-100 bg-white">
        <div className="container-page py-8">
          <Link
            href={`/pros/${pro.slug}`}
            className="text-sm font-semibold text-fairway-500 hover:text-fairway-800"
          >
            ← {pro.display_name} 프로필로 돌아가기
          </Link>

          <div className="mt-5 flex items-center gap-4">
            <ProAvatar
              src={pro.profile_image}
              alt={pro.display_name}
              size="md"
              className="ring-gold-200"
            />
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-gold-700">
                1:1 상담 · 일정 신청
              </span>
              <h1 className="mt-1 text-2xl font-black text-fairway-950 sm:text-3xl">
                원하는 일정과 백타 고민을 남겨주세요
              </h1>
              <p className="mt-1 text-sm text-fairway-600">
                {pro.display_name} · {pro.region} · {careerLabel}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-4">
          {!member && <LoginPrompt next={`/pros/${pro.slug}/booking`} />}
          <BookingForm pro={pro} member={member} />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit">
          {directContact && (
            <div className="card border-gold-300/70 bg-cream p-5">
              <p className="text-xs font-extrabold text-gold-800">
                더 빠르게 물어보고 싶다면?
              </p>
              <h2 className="mt-1 text-base font-black text-fairway-950">
                {pro.display_name}에게 바로 DM·카톡 문의
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-fairway-600">
                일정 신청서 작성 없이도 프로필의 10초 문의 카드로 편하게 바로
                연락할 수 있습니다.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {directContact.instagramDmUrl && (
                  <ExternalAppLink
                    href={directContact.instagramDmUrl}
                    className="btn-primary w-full !min-h-10 text-xs"
                  >
                    <InstagramIcon />
                    인스타 DM 바로 보내기 (@{directContact.instagramHandle})
                  </ExternalAppLink>
                )}
                <Link
                  href={`/pros/${pro.slug}#direct-contact`}
                  className="btn-outline w-full !min-h-10 text-xs"
                >
                  문의 문구 자동 생성하러 가기
                </Link>
              </div>
            </div>
          )}

          <div className="card p-5">
            <h2 className="text-base font-extrabold text-fairway-950">
              신청 전 확인사항
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-fairway-600">
              <li>• 결제는 상담 및 일정 확정 이후 별도로 안내됩니다.</li>
              <li>• 희망 일정은 프로 스케줄에 맞춰 편하게 조율됩니다.</li>
              <li>• 연락처는 레슨 상담과 일정 확정을 위해서만 사용됩니다.</li>
            </ul>
          </div>

          <div className="card overflow-hidden">
            <div className="relative aspect-[16/10] bg-fairway-100">
              <Image
                src={coverImage}
                alt={pro.display_name}
                fill
                sizes="360px"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3">
                <ProAvatar
                  src={pro.profile_image}
                  alt={pro.display_name}
                  size="sm"
                />
                <div>
                  <h2 className="font-extrabold text-fairway-950">
                    {pro.display_name}
                  </h2>
                  <p className="text-xs text-fairway-600">
                    {pro.region} · {careerLabel}
                  </p>
                </div>
              </div>
              <div className="mt-4 border-t border-fairway-100 pt-4">
                <div className="text-xs font-semibold text-fairway-500">
                  레슨 안내
                </div>
                <div className="mt-1 text-xl font-black text-fairway-950">
                  {priceLabel}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
