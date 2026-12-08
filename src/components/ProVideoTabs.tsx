"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LEE_HYUN_VIDEOS,
  SPOTLIGHT_VIDEOS,
  type LeeHyunVideo,
} from "@/lib/lee-hyun-videos";
import { YouTubeFacade } from "./YouTubeFacade";

export function ProVideoTabs() {
  const [active, setActive] = useState<LeeHyunVideo>(SPOTLIGHT_VIDEOS[0]);

  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-card sm:p-5">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="eyebrow-club">JTBC GOLF · Official Lessons</p>
          <h3 className="mt-0.5 text-base font-black text-fairway-950 sm:text-lg">
            고민별 대표 레슨 영상 미리보기
          </h3>
        </div>
        <Link
          href="/lessons"
          className="text-xs font-extrabold text-fairway-800 hover:text-gold-700 hover:underline sm:text-sm"
        >
          전체 {LEE_HYUN_VIDEOS.length}편 보기 →
        </Link>
      </div>

      <div className="scrollbar-none mb-4 flex gap-1.5 overflow-x-auto pb-1">
        {SPOTLIGHT_VIDEOS.map((video) => {
          const selected = active.id === video.id;
          return (
            <button
              key={video.id}
              type="button"
              onClick={() => setActive(video)}
              aria-pressed={selected}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                selected
                  ? "border-fairway-950 bg-fairway-950 text-white"
                  : "border-sand-300 bg-cream/60 text-fairway-800 hover:border-fairway-400 hover:bg-white"
              }`}
            >
              <span>{video.tabLabel}</span>
              {video.badgeViews && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                    selected
                      ? "bg-gold-300 text-fairway-950"
                      : "bg-gold-100 text-gold-900"
                  }`}
                >
                  {video.badgeViews}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <YouTubeFacade
        key={active.id}
        youtubeId={active.id}
        title={active.title}
        eyebrow={active.program}
        viewsLabel={active.viewsLabel}
        duration={active.duration}
      />

      <p className="mt-4 text-sm leading-relaxed text-fairway-700">
        {active.summary}
      </p>

      <ul className="mt-3 space-y-1.5">
        {active.checklist.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2 text-xs font-semibold text-fairway-800 sm:text-sm"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
