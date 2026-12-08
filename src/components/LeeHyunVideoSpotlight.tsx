"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LEE_HYUN_VIDEOS,
  SPOTLIGHT_VIDEOS,
  VIDEO_CATEGORIES,
  getRelatedVideos,
  getVideoByCategory,
  type LeeHyunVideo,
  type VideoCategoryKey,
} from "@/lib/lee-hyun-videos";
import type { ProDirectContact } from "@/lib/pro-contacts";
import { YouTubeFacade } from "./YouTubeFacade";
import { InstagramIcon, ProDirectContactCard } from "./ProDirectContactCard";
import { ExternalAppLink } from "./ExternalAppLink";

type LeeHyunVideoSpotlightProps = {
  proId: string;
  contact: ProDirectContact;
  initialCategory?: VideoCategoryKey;
  showStrengths?: boolean;
  showProfileLink?: boolean;
};

const STRENGTHS = [
  {
    num: "01",
    title: "어렵지 않은 쉬운 설명",
    desc: "복잡한 스윙 이론 대신 연습장에서 바로 감을 잡을 수 있는 핵심 언어만 짚어드립니다.",
  },
  {
    num: "02",
    title: "내 몸에 맞는 자연스러운 스윙",
    desc: "억지로 폼을 끼워 맞추지 않고 캐스팅·체중이동·순서처럼 100타를 막는 진짜 원인을 교정합니다.",
  },
  {
    num: "03",
    title: "부담 없이 편한 1:1 분위기",
    desc: "초보나 백돌이도 눈치 보지 않고 질문할 수 있는 따뜻하고 편안한 레슨 스타일로 인기가 높습니다.",
  },
] as const;

export function LeeHyunVideoSpotlight({
  proId,
  contact,
  initialCategory = "impact",
  showStrengths = true,
  showProfileLink = false,
}: LeeHyunVideoSpotlightProps) {
  const [activeVideo, setActiveVideo] = useState<LeeHyunVideo>(() =>
    getVideoByCategory(initialCategory),
  );

  const related = getRelatedVideos(activeVideo.category, activeVideo.id);

  function selectCategory(cat: VideoCategoryKey) {
    setActiveVideo(getVideoByCategory(cat));
  }

  return (
    <div className="space-y-6">
      {/* 고민별 영상 탭 전환 바 */}
      <div className="scrollbar-none flex items-center gap-2 overflow-x-auto pb-1">
        {VIDEO_CATEGORIES.map((cat) => {
          const active = activeVideo.category === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => selectCategory(cat.key)}
              aria-pressed={active}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                active
                  ? "border-fairway-950 bg-fairway-950 text-white shadow-sm"
                  : "border-sand-300 bg-white text-fairway-800 hover:border-fairway-400 hover:bg-cream"
              }`}
            >
              <span>{cat.shortLabel}</span>
              {cat.viewsHighlight && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                    active
                      ? "bg-gold-300 text-fairway-950"
                      : "bg-gold-100 text-gold-900"
                  }`}
                >
                  {cat.viewsHighlight}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10">
        {/* 왼쪽: 선택된 고민 맞춤 JTBC 영상 + 핵심 요약 + 관련 영상 */}
        <div className="min-w-0 space-y-5">
          <div className="space-y-3">
            <YouTubeFacade
              key={activeVideo.id}
              youtubeId={activeVideo.id}
              title={activeVideo.title}
              eyebrow={activeVideo.program}
              viewsLabel={activeVideo.viewsLabel}
              duration={activeVideo.duration}
            />

            <div className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif text-xs font-semibold italic text-gold-700">
                  Key Takeaways · 핵심 체크포인트
                </span>
                <span className="text-xs font-bold text-fairway-500">
                  선택한 주제 → 우측 문의 문구 자동 반영
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-fairway-700">
                {activeVideo.summary}
              </p>

              <ul className="mt-3.5 space-y-2 border-t border-sand-200 pt-3.5">
                {activeVideo.checklist.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2 text-xs font-semibold leading-relaxed text-fairway-800 sm:text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                    {tip}
                  </li>
                ))}
              </ul>

              {related.length > 0 && (
                <div className="mt-4 border-t border-sand-200 pt-3.5">
                  <p className="text-[11px] font-bold text-fairway-500">
                    같은 고민 추가 처방 영상
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {related.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveVideo(item)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sand-300 bg-cream/70 px-3 py-1.5 text-xs font-bold text-fairway-900 transition hover:border-fairway-500 hover:bg-white"
                      >
                        <span className="text-gold-700">▶</span>
                        {item.shortTitle}
                        {item.badgeViews && (
                          <span className="text-[10px] text-fairway-500">
                            ({item.badgeViews})
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-sand-200 pt-3.5 text-xs">
                <Link
                  href="/lessons"
                  className="font-extrabold text-fairway-950 hover:text-gold-700 hover:underline"
                >
                  이현 프로 무료 영상 처방전 {LEE_HYUN_VIDEOS.length}편 전체 보기
                  →
                </Link>
                <ExternalAppLink
                  href="https://www.instagram.com/leehyun_golf/"
                  className="inline-flex items-center gap-1 font-bold text-fairway-700 hover:text-fairway-950 hover:underline"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  @leehyun_golf
                </ExternalAppLink>
              </div>
            </div>
          </div>

          {showStrengths && (
            <div className="divide-y divide-sand-200 rounded-2xl border border-sand-200 bg-white px-5 shadow-card">
              {STRENGTHS.map((item) => (
                <div key={item.num} className="flex items-start gap-4 py-4">
                  <span className="font-serif text-xl font-semibold italic leading-none text-gold-600">
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-fairway-950 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-fairway-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 오른쪽: 보고 있는 영상 주제와 자동 연동되는 10초 백타탈출 문의 카드 */}
        <div className="min-w-0 lg:sticky lg:top-24">
          <ProDirectContactCard
            proId={proId}
            contact={contact}
            variant="spotlight"
            syncedStruggle={activeVideo.struggleMatch}
            watchedVideoTitle={activeVideo.shortTitle}
            showProfileLink={showProfileLink}
          />
          <p className="mt-3 px-2 text-center text-xs text-fairway-500">
            JTBC GOLF 대표 레슨 {SPOTLIGHT_VIDEOS.length}개 주제 · 누적 200만+
            조회 검증
          </p>
        </div>
      </div>
    </div>
  );
}
