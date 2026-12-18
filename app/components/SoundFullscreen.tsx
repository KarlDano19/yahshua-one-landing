"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore, type CSSProperties, type RefObject } from "react";

/* ── Fullscreen with sound, for the looping screen recordings ──
   The clips loop muted inside the page. A visitor who wants the narration presses the button: the clip goes
   fullscreen from the start, with sound and the browser's own controls. Leaving fullscreen puts it back to a
   muted loop. Safari on iPhone has no Fullscreen API for elements, so it uses the video-only webkit call. */

type FsVideo = HTMLVideoElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
  webkitEnterFullscreen?: () => void;
};
type FsDocument = Document & { webkitFullscreenElement?: Element | null; webkitFullscreenEnabled?: boolean };

const noopSubscribe = () => () => {};

function detectFullscreen(): boolean {
  const d = document as FsDocument;
  return Boolean(d.fullscreenEnabled || d.webkitFullscreenEnabled || "webkitEnterFullscreen" in HTMLVideoElement.prototype);
}

/** True once we know on the client that the browser can show a video fullscreen. False on the server and in the first render. */
export function useCanFullscreen(): boolean {
  return useSyncExternalStore(noopSubscribe, detectFullscreen, () => false);
}

export function requestVideoFullscreen(video: HTMLVideoElement): Promise<void> {
  const v = video as FsVideo;
  try {
    if (v.requestFullscreen) return v.requestFullscreen();
    if (v.webkitRequestFullscreen) return Promise.resolve(v.webkitRequestFullscreen());
    if (v.webkitEnterFullscreen) { v.webkitEnterFullscreen(); return Promise.resolve(); }
  } catch (err) {
    return Promise.reject(err);
  }
  return Promise.reject(new Error("Fullscreen is not available"));
}

function fullscreenElement(): Element | null {
  const d = document as FsDocument;
  return document.fullscreenElement ?? d.webkitFullscreenElement ?? null;
}

function inViewport(el: Element): boolean {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
}

/** Wires a muted looping <video> to a "fullscreen with sound" action.
 *  `active` is true while the clip is fullscreen, so the caller's play/pause logic can stand aside.
 *  `shouldResume` lets the caller keep a clip paused that the visitor paused themselves. */
export function useSoundFullscreen(
  ref: RefObject<HTMLVideoElement | null>,
  { shouldResume }: { shouldResume?: () => boolean } = {},
) {
  const active = useRef(false);
  const resumeCheck = useRef(shouldResume);
  useEffect(() => { resumeCheck.current = shouldResume; });

  const leave = useCallback(() => {
    if (!active.current) return;
    active.current = false;
    const v = ref.current;
    if (!v) return;
    v.controls = false;
    v.muted = true;
    v.loop = true;
    if (inViewport(v) && (resumeCheck.current?.() ?? true)) v.play().catch(() => {});
    else v.pause();
  }, [ref]);

  useEffect(() => {
    const onChange = () => { if (active.current && fullscreenElement() !== ref.current) leave(); };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    // iPhone Safari reports leaving its native player on the video, and media events do not bubble.
    document.addEventListener("webkitendfullscreen", leave, true);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
      document.removeEventListener("webkitendfullscreen", leave, true);
    };
  }, [ref, leave]);

  const enter = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    active.current = true;
    // Everything below runs inside the click, so the browser lets the sound start.
    v.loop = false;
    v.muted = false;
    v.controls = true;
    try { v.currentTime = 0; } catch { /* metadata not loaded yet: it starts from the beginning anyway */ }
    v.play().catch(() => {});
    requestVideoFullscreen(v).catch(() => {
      // iPhone Safari refuses its native player until the video has metadata. Try once more when it does.
      if (v.readyState < 1) v.addEventListener("loadedmetadata", () => { requestVideoFullscreen(v).catch(leave); }, { once: true });
      else leave();
    });
  }, [ref, leave]);

  return { enter, active };
}

function ExpandIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M1.5 5V1.5H5M8 1.5H11.5V5M11.5 8V11.5H8M5 11.5H1.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The pill that sits on a clip. The parent positions it through `style`. */
export function FullscreenPill({ onClick, label = "Fullscreen with sound", style }: { onClick: () => void; label?: string; style?: CSSProperties }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} style={{
      position: "absolute", display: "inline-flex", alignItems: "center", gap: 7, padding: "8px 13px 8px 11px",
      background: "rgba(10,14,20,0.72)", color: "#fff", border: "1px solid rgba(255,255,255,0.16)", borderRadius: 999,
      backdropFilter: "blur(8px)", fontSize: 12.5, fontWeight: 500, lineHeight: 1, cursor: "pointer", fontFamily: "inherit",
      ...style,
    }}>
      <ExpandIcon />
      {label}
    </button>
  );
}
