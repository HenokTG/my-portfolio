"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon } from "@/components/icons";

type YouTubePlayerProps = {
  youtubeId: string;
  title: string;
  /** Local still shown until the visitor presses play. Falls back to YouTube's thumbnail. */
  poster?: { src: string; alt: string };
};

/**
 * Click-to-play YouTube embed. Nothing is requested from YouTube until the visitor
 * presses play, so project pages stay fast and set no third-party cookies on load.
 */
export function YouTubePlayer({ youtubeId, title, poster }: YouTubePlayerProps) {
  const [playing, setPlaying] = useState(false);
  const id = encodeURIComponent(youtubeId);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group absolute inset-0 h-full w-full cursor-pointer"
    >
      {poster ? (
        <Image
          src={poster.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 960px, 100vw"
          className="object-cover object-top"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- remote thumbnail, only when no local still exists
        <img
          src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <span className="absolute inset-0 bg-bg/35 transition group-hover:bg-bg/20" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-fg text-bg shadow-lg transition group-hover:scale-105">
        <PlayIcon className="h-8 w-8" />
      </span>
      <span className="absolute bottom-4 left-4 rounded-full bg-bg/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-fg">
        Watch walkthrough
      </span>
    </button>
  );
}
