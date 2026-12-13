"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/* ── Reduced-motion preference ── */
const RM_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeRM(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeRM,
    () => window.matchMedia(RM_QUERY).matches,
    () => false,
  );
}

/* ── Section label with logo-echo disc ── */
export function RunHead({
  num,
  disc,
  children,
}: {
  num?: string;
  disc?: 1 | 2 | 3 | 4 | 5;
  children: React.ReactNode;
}) {
  return (
    <p className="runhead">
      {disc && (
        <span className="disc" aria-hidden="true" style={{ "--disc": `var(--disc-${disc})` } as React.CSSProperties} />
      )}
      {num && <span className="runhead__num">{num}</span>}
      <span>{children}</span>
    </p>
  );
}

/* ── Silent product loop: plays only while on screen, still under reduced motion ── */
export function LoopClip({ name, label }: { name: string; label: string }) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const poster = `/loops/${name}.jpg`;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced) return;
    if (paused) {
      video.pause();
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.preload === "none") video.preload = "auto";
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(video);
    return () => obs.disconnect();
  }, [reduced, paused]);

  return (
    <figure className="mat" style={{ margin: 0 }}>
      <div className="mat__frame">
        {reduced ? (
          <Image src={poster} alt={label} fill sizes="(max-width: 767px) 100vw, 540px" />
        ) : (
          <>
            <video ref={videoRef} muted loop playsInline preload="none" poster={poster} aria-label={label}>
              <source src={`/loops/${name}.mp4`} type="video/mp4" />
            </video>
            <button
              type="button"
              className="loop-control"
              onClick={() => setPaused(!paused)}
              aria-label={`${paused ? "Play" : "Pause"} video: ${label}`}
            >
              {paused ? "▶" : "Ⅱ"}
            </button>
          </>
        )}
      </div>
    </figure>
  );
}
