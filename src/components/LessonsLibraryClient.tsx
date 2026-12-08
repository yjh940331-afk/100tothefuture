"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  LEE_HYUN_VIDEOS,
  VIDEO_CATEGORIES,
  type LeeHyunVideo,
  type VideoCategoryKey,
} from "@/lib/lee-hyun-videos";
import type { ProDirectContact } from "@/lib/pro-contacts";
import { YouTubeFacade } from "./YouTubeFacade";
import { ProDirectContactCard } from "./ProDirectContactCard";
import { ExternalAppLink } from "./ExternalAppLink";

export function LessonsLibraryClient({
  proId,
  contact,
}: {
  proId: string;
  contact: ProDirectContact;
}) {
  const [filter, setFilter] = useState<"all" | VideoCategoryKey>("all");
  const [activeVideo, setActiveVideo] = useState<LeeHyunVideo>(
    LEE_HYUN_VIDEOS[0],
  );

  const visibleVideos = useMemo(
    () =>
      filter === "all"
        ? LEE_HYUN_VIDEOS
        : LEE_HYUN_VIDEOS.filter((video) => video.category === filter),
    [filter],
  );

  function pickVideo(video: LeeHyunVideo) {
    setActiveVideo(video);
    const theater = document.getElementById("lesson-theater");
    theater?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="space-y-12">
      {/* 메인 시어터 + 자동 연동 10초 문의 카드 */}
      <section
        id="lesson-theater"
        className="scroll-mt-24 grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10"
      >
        <div className="min-w-0 space-y-4">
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
              <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-extrabold text-gold-900">
                {activeVideo.tabLabel}
              </span>
              <span className="text-xs font-bold text-fairway-500">
                {activeVideo.viewsLabel} · {activeVideo.duration}
              </span>
            </div>
            <h2 className="mt-3 text-lg font-black text-fairway-950 sm:text-xl">
              {activeVideo.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fairway-700">
              {activeVideo.summary}
            </p>
            <ul className="mt-4 space-y-2 border-t border-sand-200 pt-4">
              {activeVideo.checklist.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2 text-sm font-semibold text-fairway-800"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="min-w-0 lg:sticky lg:top-24">
          <ProDirectContactCard
            proId={proId}
            contact={contact}
            variant="spotlight"
            syncedStruggle={activeVideo.struggleMatch}
            watchedVideoTitle={activeVideo.shortTitle}
            showProfileLink
          />
        </div>
      </section>

      {/* 전체 10편 카테고리 필터 + 아카이브 그리드 */}
      <section className="space-y-6 border-t border-sand-200 pt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow-club">All Prescriptions</p>
            <h2 className="mt-1 text-2xl font-black text-fairway-950">
              고민별 무료 레슨 아카이브 ({visibleVideos.length}편)
            </h2>
          </div>

          <div className="scrollbar-none flex gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                filter === "all"
                  ? "border-fairway-950 bg-fairway-950 text-white"
                  : "border-sand-300 bg-white text-fairway-700 hover:border-fairway-400 hover:bg-cream"
              }`}
            >
              전체 {LEE_HYUN_VIDEOS.length}편
            </button>
            {VIDEO_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setFilter(cat.key)}
                className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  filter === cat.key
                    ? "border-fairway-950 bg-fairway-950 text-white"
                    : "border-sand-300 bg-white text-fairway-700 hover:border-fairway-400 hover:bg-cream"
                }`}
              >
                {cat.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {visibleVideos.map((video) => {
            const isPlayingNow = activeVideo.id === video.id;
            return (
              <article
                key={video.id}
                className={`card overflow-hidden transition-all duration-200 ${
                  isPlayingNow
                    ? "border-fairway-900 ring-1 ring-fairway-900/20"
                    : "hover:-translate-y-0.5 hover:border-fairway-300 hover:shadow-card-hover"
                }`}
              >
                <button
                  type="button"
                  onClick={() => pickVideo(video)}
                  className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-fairway-950 text-left"
                >
                  <Image
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-fairway-950/80 via-transparent to-fairway-950/25" />
                  <div className="absolute left-3 top-3 flex items-center gap-1.5">
                    <span className="rounded-full bg-fairway-950/80 px-2.5 py-0.5 text-[11px] font-bold text-gold-200 backdrop-blur">
                      {video.tabLabel}
                    </span>
                    <span className="rounded-full bg-gold-300 px-2 py-0.5 text-[10px] font-extrabold text-fairway-950">
                      {video.viewsLabel}
                    </span>
                  </div>
                  <span className="absolute right-3 top-3 rounded bg-fairway-950/80 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    {video.duration}
                  </span>
                  {isPlayingNow && (
                    <span className="absolute bottom-3 left-3 rounded-full bg-cream px-2.5 py-1 text-[11px] font-extrabold text-fairway-950">
                      현재 상단에서 선택됨
                    </span>
                  )}
                </button>

                <div className="p-5">
                  <h3 className="line-clamp-2 text-base font-black leading-snug text-fairway-950">
                    {video.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fairway-600">
                    {video.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-sand-200 pt-3.5">
                    <button
                      type="button"
                      onClick={() => pickVideo(video)}
                      className="cursor-pointer text-xs font-extrabold text-fairway-900 hover:text-gold-700 hover:underline sm:text-sm"
                    >
                      이 영상 보고 문의 연동하기 →
                    </button>
                    <ExternalAppLink
                      href={`https://www.youtube.com/watch?v=${video.id}`}
                      className="text-xs font-semibold text-fairway-500 hover:text-fairway-900"
                    >
                      YouTube ↗
                    </ExternalAppLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
