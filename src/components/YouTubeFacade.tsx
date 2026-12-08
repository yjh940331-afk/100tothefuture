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

      <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-1.5 sm:left-4 sm:top-4">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-fairway-950/75 px-3 py-1 text-xs font-bold text-gold-200 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-300" aria-hidden />
          {eyebrow}
        </span>
        {viewsLabel && (
          <span className="rounded-full bg-gold-300 px-2.5 py-1 text-[11px] font-extrabold text-fairway-950 shadow-sm">
            {viewsLabel}
          </span>
        )}
      </div>

      {duration && (
        <span className="absolute right-3.5 top-3.5 rounded-md bg-fairway-950/80 px-2 py-0.5 font-mono text-[11px] font-bold text-white backdrop-blur sm:right-4 sm:top-4">
          {duration}
        </span>
      )}

      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-fairway-950 shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-white">
        <svg
          viewBox="0 0 24 24"
          className="ml-1 h-7 w-7"
          fill="currentColor"
          aria-hidden
        >
          <path d="M8 5.14v13.72a1 1 0 001.52.85l11.2-6.86a1 1 0 000-1.7L9.52 4.29A1 1 0 008 5.14z" />
        </svg>
      </span>

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <p className="line-clamp-2 text-sm font-extrabold leading-snug text-white sm:text-base">
          {title}
        </p>
        <p className="mt-1 text-xs font-medium text-fairway-200">
          클릭하면 페이지 안에서 바로 재생됩니다
        </p>
      </div>
    </button>
  );
}
