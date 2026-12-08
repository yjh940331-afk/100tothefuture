"use client";

import Image from "next/image";
import { useState } from "react";
import { trackAdEvent } from "@/lib/analytics";

type YouTubeFacadeProps = {
  youtubeId: string;
  title: string;
  eyebrow?: string;
  viewsLabel?: string;
  duration?: string;
  className?: string;
};

export function YouTubeFacade({
  youtubeId,
  title,
  eyebrow = "JTBC GOLF 공식 영상",
  viewsLabel,
  duration,
  className = "",
}: YouTubeFacadeProps) {
  const [playing, setPlaying] = useState(false);
  const thumbnail = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  if (playing) {
    return (
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-2xl bg-fairway-950 shadow-card ${className}`}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        trackAdEvent("video_play", { title, youtubeId });
        setPlaying(true);
      }}
      aria-label={`${title} 영상 재생하기`}
      className={`group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl bg-fairway-950 text-left shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 ${className}`}
    >
      <Image
        src={thumbnail}
        alt={title}
        fill
        sizes="(max-width: 1024px) 100vw, 580px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-fairway-950/90 via-fairway-950/30 to-fairway-950/20 transition-opacity duration-300 group-hover:via-fairway-950/20" />

      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-fairway-950/80 px-2.5 py-0.5 text-[11px] font-bold text-gold-200 backdrop-blur-md sm:px-3 sm:py-1 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-300" aria-hidden />
            {eyebrow}
          </span>
          {viewsLabel && (
            <span className="truncate rounded-full bg-gold-300 px-2 py-0.5 text-[10px] font-extrabold text-fairway-950 shadow-sm sm:px-2.5 sm:py-1 sm:text-[11px]">
              {viewsLabel}
            </span>
          )}
        </div>
        {duration && (
          <span className="shrink-0 rounded-md bg-fairway-950/85 px-2 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur sm:text-[11px]">
            {duration}
          </span>
        )}
      </div>

      <span className="absolute left-1/2 top-[46%] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-fairway-950 shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-white sm:top-1/2 sm:h-16 sm:w-16">
        <svg
          viewBox="0 0 24 24"
          className="ml-0.5 h-5 w-5 sm:ml-1 sm:h-7 sm:w-7"
          fill="currentColor"
          aria-hidden
        >
          <path d="M8 5.14v13.72a1 1 0 001.52.85l11.2-6.86a1 1 0 000-1.7L9.52 4.29A1 1 0 008 5.14z" />
        </svg>
      </span>

      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
        <p className="line-clamp-1 text-xs font-extrabold leading-snug text-white sm:line-clamp-2 sm:text-base">
          {title}
        </p>
        <p className="mt-0.5 hidden text-xs font-medium text-fairway-200 sm:block">
          클릭하면 페이지 안에서 바로 재생됩니다
        </p>
      </div>
    </button>
  );
}
