"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { parseVideo, youtubeEmbed, youtubeThumb } from "@/lib/video";

/**
 * Silent preview that plays while a project card is hovered (uploaded videos only; a YouTube
 * link shows just the "Video tour" badge). Skipped on touch screens and for reduced motion.
 */
export function CardVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const video = parseVideo(src);
  const file = video?.kind === "file" ? video.src : null;

  useEffect(() => {
    const v = ref.current;
    const card = v?.closest("a");
    if (!v || !card) return;
    if (!matchMedia("(hover: hover)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = () => {
      v.preload = "auto";
      v.play().catch(() => {});
    };
    const off = () => v.pause();
    card.addEventListener("pointerenter", on);
    card.addEventListener("pointerleave", off);
    return () => {
      card.removeEventListener("pointerenter", on);
      card.removeEventListener("pointerleave", off);
    };
  }, [file]);

  if (!file) return null;
  return (
    <video
      ref={ref}
      src={file}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:opacity-100"
    />
  );
}

/** The walk-through player on a project page: cover + play button, loads the video only on click. */
export function ProjectVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const video = parseVideo(src);
  const [playing, setPlaying] = useState(false);
  if (!video) return null;

  const cover = video.kind === "youtube" && !poster ? youtubeThumb(video.id) : poster;

  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-ink shadow-[0_30px_60px_-30px_rgba(1,1,124,0.6)]">
      {playing ? (
        video.kind === "youtube" ? (
          <iframe
            src={youtubeEmbed(video.id)}
            title={`${title} video`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <video src={video.src} poster={poster} controls autoPlay playsInline className="absolute inset-0 h-full w-full bg-ink object-contain" />
        )
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 block h-full w-full text-left"
          aria-label={`Play the ${title} video`}
        >
          {cover && (
            <Image
              src={cover}
              alt=""
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/10" />
          <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-white shadow-[0_18px_40px_-10px_rgba(252,106,0,0.9)] transition duration-500 group-hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />
            <Play className="relative ml-1 h-8 w-8 fill-current" />
          </span>
          <span className="absolute bottom-5 left-6 font-display text-xl text-white">Watch the walk-through</span>
        </button>
      )}
    </div>
  );
}
