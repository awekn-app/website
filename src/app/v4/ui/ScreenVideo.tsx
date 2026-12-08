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

/** where a sequence clip starts (the sources carry the same #t=0.05 media fragment) */
const SEQ_START = 0.05;

export function ScreenVideo({
  id,
  ids,
  frame,
  priority = false,
  still = false,
  smallPoster = false,
  label,
  pauseKey = true,
  sizes,
  stillSrc,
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
  /** with `still`: the img sizes, when the still shows at a known width (default: about 400 css px at most) */
  sizes?: string;
  /** with `still`: another frame of the same clip, cut to public/v4/still (full width and a 360 px cut) */
  stillSrc?: { src: string; small: string };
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
  const mediaRef = useRef(media);
  const startedRef = useRef(new Set<number>());
  const handingRef = useRef(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    mediaRef.current = media;
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !ready || still) return;
    setManual(!autoplayAllowed());
    const current = () => videoRefs.current[activeRef.current];
    const player: DirectedPlayer = {
      el: root,
      play: () => {
        const i = activeRef.current;
        const v = videoRefs.current[i];
        if (!v || handingRef.current) return;
        if (v.preload !== "auto") v.preload = "auto";
        // the first play of a clip starts on its poster's own frame, so the poster never cuts to another state
        // (a clip whose poster is its finished end state plays that hold first, then loops to its opening)
        const m = mediaRef.current[i];
        if (!startedRef.current.has(i)) {
          startedRef.current.add(i);
          // a sequence's first clip with an opening poster plays from its opening, so a first visit sees it stream
          // (with autoplay off the tray rests on the answered poster instead, so a tap plays on from there)
          const opens = mediaRef.current.length > 1 && i === 0 && !!m?.open && autoplayAllowed();
          if (m && !opens && m.posterAt > 0.1 && v.currentTime < 0.1) v.currentTime = m.posterAt;
        }
        v.play().catch(() => undefined);
        // a sequence buffers its next clip and parks it on its opening frame, ready for the handover
        if (mediaRef.current.length > 1) park((i + 1) % mediaRef.current.length);
      },
      pause: () => current()?.pause(),
      isPlaying: () => {
        if (handingRef.current) return true;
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

  // park a sequence clip on its opening frame with its data loaded, so a handover never shows its poster
  const park = (j: number) => {
    const v = videoRefs.current[j];
    if (!v) return;
    startedRef.current.add(j);
    if (v.preload !== "auto") v.preload = "auto";
    if (Math.abs(v.currentTime - SEQ_START) > 0.02) v.currentTime = SEQ_START;
  };

  // a sequence hands over only once the next clip has its opening frame decoded: until then the outgoing clip holds
  // its last frame, then the dip runs (150 ms out, 150 ms in)
  const onEnded = (i: number) => {
    if (!sequence || i !== activeRef.current || handingRef.current) return;
    const next = (i + 1) % media.length;
    const v = videoRefs.current[next];
    if (!v) return;
    handingRef.current = true;
    const go = () => {
      handingRef.current = false;
      activeRef.current = next;
      setActive(next);
      v.play().catch(() => undefined);
      park((next + 1) % media.length);
    };
    const ready = () => v.readyState >= 2 && !v.seeking && Math.abs(v.currentTime - SEQ_START) <= 0.02;
    if (ready()) return go();
    park(next);
    const check = () => {
      if (!ready()) return;
      v.removeEventListener("seeked", check);
      v.removeEventListener("loadeddata", check);
      v.removeEventListener("canplay", check);
      go();
    };
    v.addEventListener("seeked", check);
    v.addEventListener("loadeddata", check);
    v.addEventListener("canplay", check);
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
  // a sequence's first clip shows its opening poster when it has one and autoplay is on (it plays from there, see play())
  const seqPoster = (m: (typeof media)[number], i: number) =>
    sequence && i === 0 && m.open && !manual ? (smallPoster ? m.open.poster360 : m.open.poster) : poster(m);
  const captionId = useId();
  // a hero's first frame is its LCP: fetch the poster at high priority on every page that has one, not only home
  if (priority && first) preload(still ? (stillSrc ? (smallPoster ? stillSrc.small : stillSrc.src) : poster(first)) : seqPoster(first, 0), { as: "image", fetchPriority: "high" });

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
                src={stillSrc ? (smallPoster ? stillSrc.small : stillSrc.src) : poster(first)}
                // a still never shows wider than about 400 css px: phones take the 360 px cut, retina desktops the 720
                srcSet={smallPoster ? undefined : `${stillSrc?.small ?? first.poster360} 360w, ${stillSrc?.src ?? first.poster} ${first.w}w`}
                sizes={smallPoster ? undefined : (sizes ?? "(max-width: 767px) 45vw, 400px")}
                width={first.w}
                height={first.h}
                alt=""
                aria-hidden="true"
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={priority ? "high" : undefined}
              />
            )
            : (() => {
              const videos = media.map((m, i) => (
              <video
                key={m.id}
                ref={(el) => {
                  videoRefs.current[i] = el;
                }}
                className={`${mixed ? styles.fitted : styles.media} ${sequence ? styles.clip : ""}`}
                data-active={sequence ? String(i === active) : undefined}
                width={m.w}
                height={m.h}
                poster={seqPoster(m, i)}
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
              ));
              if (!mixed) return videos;
              // clips of different heights share one screen frame, whose height eases to the active clip's during
              // the dip (300 ms), so the tray never jumps between a tall and a short window
              const m = media[active];
              return (
                <div className={styles.frame} style={{ height: `${((m.h / m.w) / (tallest.h / tallest.w)) * 100}%` }}>
                  {videos}
                </div>
              );
            })()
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
