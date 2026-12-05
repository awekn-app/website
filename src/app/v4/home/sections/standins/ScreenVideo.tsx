"use client";
// STAND-IN for lane 1's ScreenVideo + VideoDirector (PLAN.md 6.2, 6.3, 6.5, 9.3).
// One IntersectionObserver for the page. At most two videos play at once: the most visible ones that are
// at least 35% in view; a playing video keeps playing until it drops under 10%. Nothing plays while the tab
// is hidden or when motion is calm (reduced motion, Save-Data, 2g); then each tray shows its poster and a
// play key. A clip that lane 4 has not delivered yet renders a --card box of the right aspect.

import { useEffect, useRef, useState } from "react";
import { MEDIA, type MediaId } from "./media";
import { isCalm } from "./motion";
import s from "./standins.module.css";

type Entry = {
  ratio: number;
  allowed: boolean;
  userPaused: boolean;
  userPlay: boolean;
  sync: (playing: boolean) => void;
};

const reg = new Map<HTMLVideoElement, Entry>();
let io: IntersectionObserver | null = null;
let listening = false;

function schedule() {
  const visible = document.visibilityState === "visible";
  const calm = isCalm();
  const ranked = [...reg.entries()]
    .filter(([v, e]) => {
      if (!visible || !e.allowed || e.userPaused) return false;
      if (calm && !e.userPlay) return false;
      return e.ratio >= 0.35 || (!v.paused && e.ratio >= 0.1);
    })
    .sort((a, b) => b[1].ratio - a[1].ratio)
    .slice(0, 2)
    .map(([v]) => v);
  for (const [v, e] of reg) {
    const should = ranked.includes(v);
    if (should && v.paused) {
      v.play().then(() => e.sync(true), () => e.sync(false));
    } else if (!should && !v.paused) {
      v.pause();
      e.sync(false);
    }
  }
}

function director() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          const e = reg.get(en.target as HTMLVideoElement);
          if (e) e.ratio = en.isIntersecting ? en.intersectionRatio : 0;
        }
        schedule();
      },
      { threshold: [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 1] },
    );
  }
  if (!listening) {
    document.addEventListener("visibilitychange", schedule);
    listening = true;
  }
  return io;
}

export function ScreenVideo({
  id,
  play = true,
  loop = true,
  onEnded,
  className,
  pauseKey = true,
}: {
  id: MediaId;
  /** false holds the video on its poster (a carousel's side slide, a sequence's waiting clip) */
  play?: boolean;
  loop?: boolean;
  onEnded?: () => void;
  className?: string;
  pauseKey?: boolean;
}) {
  const m = MEDIA[id];
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !m.ready) return;
    setCalm(isCalm());
    const entry: Entry = { ratio: 0, allowed: play, userPaused: false, userPlay: false, sync: setPlaying };
    reg.set(v, entry);
    const o = director();
    o.observe(v);
    return () => {
      o.unobserve(v);
      reg.delete(v);
      v.pause();
    };
    // `play` is synced by the effect below without re-registering
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m.ready]);

  const wasAllowed = useRef(play);
  useEffect(() => {
    const v = ref.current;
    const e = v ? reg.get(v) : undefined;
    if (!v || !e) return;
    e.allowed = play;
    // a clip that is handed the stage again (carousel, sequence) starts from its first frame
    if (play && !wasAllowed.current) v.currentTime = 0.05;
    wasAllowed.current = play;
    schedule();
  }, [play]);

  const toggle = () => {
    const v = ref.current;
    const e = v ? reg.get(v) : undefined;
    if (!v || !e) return;
    if (playing) {
      e.userPaused = true;
      e.userPlay = false;
    } else {
      e.userPaused = false;
      e.userPlay = true;
    }
    schedule();
  };

  const wide = m.w > m.h;
  return (
    <figure className={[s.figure, className].filter(Boolean).join(" ")}>
      <div
        className={[s.screen, wide ? s.screenWide : ""].filter(Boolean).join(" ")}
        style={{ aspectRatio: `${m.w} / ${m.h}` }}
      >
        {m.ready ? (
          <video
            ref={ref}
            aria-hidden="true"
            muted
            loop={loop}
            playsInline
            preload="none"
            poster={m.poster}
            width={m.w}
            height={m.h}
            onEnded={onEnded}
          >
            <source src={`${m.webm}#t=0.05`} type='video/webm; codecs="vp9"' />
            <source src={`${m.mp4}#t=0.05`} type="video/mp4" />
          </video>
        ) : null}
      </div>
      <figcaption className={s.srOnly}>{m.alt}</figcaption>
      {m.ready && pauseKey && (play || calm) ? (
        <button type="button" className={s.pauseKey} onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <rect x="2" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" />
              <rect x="7.4" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 1.8v8.4a.6.6 0 0 0 .9.5l6.6-4.2a.6.6 0 0 0 0-1L3.9 1.3a.6.6 0 0 0-.9.5Z" fill="currentColor" />
            </svg>
          )}
        </button>
      ) : null}
    </figure>
  );
}
