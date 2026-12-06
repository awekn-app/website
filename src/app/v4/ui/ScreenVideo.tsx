"use client";

import { useEffect, useId, useRef, useState } from "react";
import { preload } from "react-dom";
import { MEDIA, type MediaId } from "../media.generated";
import { STILLS, shownList } from "./clips";
import { autoplayAllowed, redirect, registerPlayer, type DirectedPlayer } from "./VideoDirector";
import styles from "./ScreenVideo.module.css";

/**
 * A real app screen, playing (PLAN 3.1, 6.3, 8).
 *
 *   <ScreenVideo id="V01" priority />        a hero: poster preloaded at high priority, plays from first paint
 *   <ScreenVideo id="V10" />                 any other clip: preload none, started by the director
 *   <ScreenVideo ids={["V06","V07","V08"]} />  a sequence: each clip ends into the next through a dip
 *                                            (150 ms out, then 150 ms in: never two screens at once)
 *   <ScreenVideo id="V05" still />           the poster only (side stills, carousel slides)
 *
 * Muted, inline, never autoplay by attribute: the page's VideoDirector starts a clip at 35% visible
 * and pauses it below 10%, two at most. Under reduced motion or Save-Data only the poster shows, with
 * a play key. Each tray has a pause key (WCAG 2.2.2). The video is aria-hidden; the clip's alt text
 * from the manifest is the figure's hidden caption. A clip the manifest has not marked ready renders
 * its nearest recorded clip, or its real still (clips.ts); with neither, an empty --card box of the right
 * proportion.
 *
 * Size it with `className` (width); the height follows the clip's aspect ratio.
 */
export type ScreenFrame = "phone" | "desktop" | "none";

export function ScreenVideo({
  id,
  ids,
  frame,
  priority = false,
  still = false,
  smallPoster = false,
  label,
  pauseKey = true,
  className,
  style,
}: {
  id?: MediaId;
  ids?: MediaId[];
  /** phone: the iPhone screen's own corner radius (default for phone clips); desktop: 12 px; none */
  frame?: ScreenFrame;
  priority?: boolean;
  still?: boolean;
  /** use the 360 px poster (marquees, small cards) */
  smallPoster?: boolean;
  /** overrides the manifest alt for the hidden caption */
  label?: string;
  /** false inside a link or button (no nested interactive); the clip still pauses off screen */
  pauseKey?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const wanted = ids && ids.length ? ids : id ? [id] : [];
  // a clip that is not recorded yet plays its nearest recorded one (clips.ts), or shows its real still
  const media = shownList(wanted).map((m) => MEDIA[m]);
  const first = media[0];
  const sequence = media.length > 1;
  const ready = media.length > 0;
  const fallback = !ready && wanted[0] ? STILLS[wanted[0]] : undefined;
  // a sequence of clips of different heights (Zeno chat windows are cut to their thread) takes the tallest clip's
  // box; each clip then sits in its own frame, centred in that box
  const tallest = sequence ? media.reduce((t, m) => (m.h / m.w > t.h / t.w ? m : t), media[0]) : first;
  const mixed = sequence && media.some((m) => m.w * tallest.h !== tallest.w * m.h);
  const box = tallest ?? fallback ?? (wanted[0] ? MEDIA[wanted[0]] : undefined);
  const shape: ScreenFrame = frame ?? (box && box.w > box.h ? "desktop" : "phone");

  const rootRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const playerRef = useRef<DirectedPlayer | null>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !ready || still) return;
    setManual(!autoplayAllowed());
    const current = () => videoRefs.current[activeRef.current];
    const player: DirectedPlayer = {
      el: root,
      play: () => {
        const v = current();
        if (!v) return;
        if (v.preload !== "auto") v.preload = "auto";
        v.play().catch(() => undefined);
      },
      pause: () => current()?.pause(),
      isPlaying: () => {
        const v = current();
        return !!v && !v.paused && !v.ended;
      },
      userPaused: false,
      userPlayed: false,
      priority,
    };
    playerRef.current = player;
    const off = registerPlayer(player);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setManual(!autoplayAllowed());
    mq.addEventListener("change", onMq);
    return () => {
      off();
      mq.removeEventListener("change", onMq);
      playerRef.current = null;
    };
  }, [ready, still, priority]);

  const onEnded = (i: number) => {
    if (!sequence || i !== activeRef.current) return;
    const next = (i + 1) % media.length;
    const v = videoRefs.current[next];
    activeRef.current = next;
    setActive(next);
    if (v) {
      v.currentTime = 0.05;
      if (v.preload !== "auto") v.preload = "auto";
      v.play().catch(() => undefined);
    }
  };

  const toggle = () => {
    const p = playerRef.current;
    if (!p) return;
    if (p.isPlaying()) {
      p.userPaused = true;
      p.userPlayed = false;
      p.pause();
    } else {
      p.userPaused = false;
      p.userPlayed = true;
      p.play();
    }
    redirect();
  };

  const alt = label ?? (first ? first.alt : fallback ? fallback.alt : "");
  // the phone screen's corner: 12.22% of the width, the same length down the side whatever the clip's height
  const corner = (w: number, h: number) => `12.22% / ${((12.22 * w) / h).toFixed(3)}%`;
  const ratio = box ? `${box.w} / ${box.h}` : "720 / 1566";
  const poster = (m: (typeof media)[number]) => (smallPoster ? m.poster360 : m.poster);
  const captionId = useId();
  // a hero's first frame is its LCP: fetch the poster at high priority on every page that has one, not only home
  if (priority && first) preload(poster(first), { as: "image", fetchPriority: "high" });

  return (
    <figure
      ref={rootRef}
      className={[styles.root, className ?? ""].filter(Boolean).join(" ")}
      style={{ aspectRatio: ratio, ...style }}
      data-playing={playing ? "true" : "false"}
      data-manual={manual ? "true" : "false"}
    >
      <div
        className={`${styles.screen} ${mixed ? styles.stage : styles[shape]}`}
        style={!mixed && shape === "phone" && box ? { borderRadius: corner(box.w, box.h) } : undefined}
      >
        {ready && first
          ? still
            ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className={styles.media}
                src={poster(first)}
                // a still never shows wider than about 400 css px: phones take the 360 px cut, retina desktops the 720
                srcSet={smallPoster ? undefined : `${first.poster360} 360w, ${first.poster} ${first.w}w`}
                sizes={smallPoster ? undefined : "(max-width: 767px) 45vw, 400px"}
                width={first.w}
                height={first.h}
                alt=""
                aria-hidden="true"
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={priority ? "high" : undefined}
              />
            )
            : media.map((m, i) => {
              const video = (
              <video
                key={m.id}
                ref={(el) => {
                  videoRefs.current[i] = el;
                }}
                className={`${styles.media} ${sequence && !mixed ? styles.clip : ""}`}
                data-active={sequence && !mixed ? String(i === active) : undefined}
                width={m.w}
                height={m.h}
                poster={poster(m)}
                muted
                playsInline
                loop={!sequence}
                preload="none"
                disablePictureInPicture
                disableRemotePlayback
                aria-hidden="true"
                tabIndex={-1}
                onPlay={() => i === activeRef.current && setPlaying(true)}
                onPause={() => i === activeRef.current && setPlaying(false)}
                onEnded={() => onEnded(i)}
              >
                <source src={`${m.webm}#t=0.05`} type='video/webm; codecs="vp9"' />
                <source src={`${m.mp4}#t=0.05`} type="video/mp4" />
              </video>
              );
              return mixed ? (
                <div
                  key={m.id}
                  className={`${styles.frame} ${styles.clip}`}
                  data-active={String(i === active)}
                  style={{ aspectRatio: `${m.w} / ${m.h}`, borderRadius: corner(m.w, m.h) }}
                >
                  {video}
                </div>
              ) : video;
            })
          : fallback
            ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className={styles.media}
                src={smallPoster ? fallback.small : fallback.src}
                width={fallback.w}
                height={fallback.h}
                alt=""
                aria-hidden="true"
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={priority ? "high" : undefined}
              />
            )
            : null}
      </div>
      {alt ? <figcaption id={captionId} className="sr-only">{alt}</figcaption> : null}
      {ready && !still && pauseKey ? (
        <button type="button" className={styles.key} onClick={toggle} aria-label={playing ? "Pause video" : "Play video"} aria-describedby={alt ? captionId : undefined}>
          {playing ? (
            <svg viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
              <rect x="2" y="1.5" width="2.75" height="9" rx="0.75" />
              <rect x="7.25" y="1.5" width="2.75" height="9" rx="0.75" />
            </svg>
          ) : (
            <svg viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
              <path d="M3 1.9v8.2c0 .6.65.95 1.15.62l6.2-4.1a.75.75 0 0 0 0-1.24l-6.2-4.1C3.65.95 3 1.3 3 1.9Z" />
            </svg>
          )}
        </button>
      ) : null}
    </figure>
  );
}
