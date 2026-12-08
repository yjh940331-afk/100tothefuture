import Image from "next/image";
import Link from "next/link";
import type { Instructor } from "@/lib/types";
import { getDirectContactForSlug } from "@/lib/pro-contacts";
import { RatingInline } from "./Stars";
import { Badge } from "./Badge";
import { ProAvatar } from "./ProAvatar";

const priceFmt = (n: number) =>
  n > 0 ? `${n.toLocaleString("ko-KR")}원~` : "1:1 맞춤 상담";

function careerLabel(pro: Instructor) {
  if (pro.career_years > 0) return `경력 ${pro.career_years}년`;
  if (pro.badges.includes("media_featured")) return "JTBC GOLF 출연";
  return "검증 레슨 프로";
}

function topBadges(badges: string[]): string[] {
  const priority = [
    "founding_pro",
    "media_featured",
    "breakout_expert",
    "cert_verified",
    "beginner_friendly",
    "women_popular",
    "many_reviews",
    "fast_response",
    "career_verified",
    "profile_verified",
  ];
  return priority.filter((b) => badges.includes(b)).slice(0, 2);
}

export function InstructorCard({ pro }: { pro: Instructor }) {
  const coverImage = pro.gallery[0] ?? pro.profile_image;
  const isSignature = pro.slug === "lee-hyun";
  const directContact = getDirectContactForSlug(pro.slug);

  return (
    <Link
      href={`/pros/${pro.slug}`}
      className={`card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${
        isSignature
          ? "border-gold-300/80 ring-1 ring-gold-300/40"
          : "hover:border-fairway-200"
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-fairway-900">
        <Image
          src={coverImage}
          alt={pro.display_name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-fairway-950/80 via-fairway-950/20 to-transparent" />

        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          {isSignature ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-400 px-3 py-1 text-xs font-extrabold text-fairway-950 shadow-sm">
              대표 프로
            </span>
          ) : (
            pro.verification_status === "verified" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-fairway-950 backdrop-blur">
                검증완료
              </span>
            )
          )}
        </div>

        <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <ProAvatar
              src={pro.profile_image}
              alt={pro.display_name}
              size="sm"
              className="ring-gold-300/80"
            />
            <div className="min-w-0 text-white">
              <h3 className="truncate text-base font-black leading-tight drop-shadow-sm">
                {pro.display_name}
              </h3>
              <p className="mt-0.5 truncate text-xs font-medium text-fairway-100">
                {pro.region} · {careerLabel(pro)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <RatingInline
            value={pro.rating_avg}
            count={pro.review_count}
            emptyLabel={
              isSignature ? "JTBC 출연 · 1:1 상담 오픈" : "검증 완료 · 상담 가능"
            }
          />
          <span className="shrink-0 text-sm font-black text-fairway-950">
            {priceFmt(pro.price_from)}
          </span>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-fairway-600">
          {pro.bio}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {topBadges(pro.badges).map((b) => (
            <Badge key={b} badgeKey={b} />
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-fairway-100 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {pro.specialties.slice(0, 3).map((s) => (
              <span
                key={s}
                className="rounded-md bg-fairway-50 px-2 py-0.5 text-xs font-semibold text-fairway-700"
              >
                #{s}
              </span>
            ))}
          </div>
          <span className="shrink-0 text-xs font-extrabold text-fairway-800 group-hover:text-gold-700">
            {directContact ? "바로 문의 →" : "프로필 보기 →"}
          </span>
        </div>
      </div>
    </Link>
  );
}
