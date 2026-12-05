"use client";

/**
 * THE VIDEO DIRECTOR (PLAN 6.2 and 6.3): one IntersectionObserver for the whole page. It plays the
 * most visible clips, up to a budget set by the screen (maxPlaying), starts a clip when 35% of it is in view, pauses it
 * below 10%, and pauses everything while the tab is hidden. Under reduced motion, Save-Data or a 2g
 * connection nothing plays by itself: the visitor can still press a tray's play key.
 *
 * Players register a small controller (ScreenVideo does this); the director never touches the DOM.
 */
export type DirectedPlayer = {
  el: Element;
  play: () => void;
  pause: () => void;
  isPlaying: () => boolean;
  /** the visitor pressed pause: the director leaves it paused */
  userPaused: boolean;
  /** the visitor pressed play (the only way a clip plays when autoplay is off) */
  userPlayed: boolean;
  /** the hero: plays from first paint when allowed */
  priority: boolean;
};

/**
 * How many clips may play at once. A phone gets two (battery, one decoder's worth of heat); a tablet three;
 * a desktop six, so a grid of living cards (Mobbin's six, our "Everything else") is alive end to end instead
 * of four frozen posters. Every clip is a short 720 px loop under 1.5 MB that loads only when it is chosen.
 */
function maxPlaying(): number {
  const w = window.innerWidth;
  if (w >= 1024) return 6;
  if (w >= 768) return 3;
  return 2;
}
const START = 0.35;
const STOP = 0.1;

const players = new Map<Element, DirectedPlayer>();
const ratios = new Map<Element, number>();
let io: IntersectionObserver | null = null;
let listening = false;

export function autoplayAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (c?.saveData) return false;
  if (c?.effectiveType === "2g" || c?.effectiveType === "slow-2g") return false;
  return true;
}

function decide() {
  if (typeof document === "undefined") return;
  if (document.hidden) {
    players.forEach((p) => p.isPlaying() && p.pause());
    return;
  }
  const auto = autoplayAllowed();
  const eligible: DirectedPlayer[] = [];
  players.forEach((p) => {
    const r = ratios.get(p.el) ?? 0;
    const wants = auto ? !p.userPaused : p.userPlayed;
    const visible = r >= START || (p.isPlaying() && r >= STOP) || (p.priority && r > 0);
    if (wants && visible) eligible.push(p);
  });
  // a clip the visitor asked for comes first, then the most visible
  eligible.sort((a, b) => Number(b.userPlayed) - Number(a.userPlayed) || (ratios.get(b.el) ?? 0) - (ratios.get(a.el) ?? 0));
  const chosen = new Set(eligible.slice(0, maxPlaying()));
  players.forEach((p) => {
    if (chosen.has(p)) {
      if (!p.isPlaying()) p.play();
    } else if (p.isPlaying()) {
      p.pause();
      // a clip the visitor started stops being special once it leaves the screen
      if ((ratios.get(p.el) ?? 0) < STOP) p.userPlayed = false;
    }
  });
}

function observer() {
  if (io) return io;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) ratios.set(e.target, e.isIntersecting ? e.intersectionRatio : 0);
      decide();
    },
    { threshold: [0, 0.05, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 1] },
  );
  if (!listening) {
    listening = true;
    document.addEventListener("visibilitychange", decide);
    window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", decide);
  }
  return io;
}

export function registerPlayer(p: DirectedPlayer): () => void {
  players.set(p.el, p);
  observer().observe(p.el);
  return () => {
    players.delete(p.el);
    ratios.delete(p.el);
    io?.unobserve(p.el);
  };
}

/** Re-run the choice (after a key press changes a player's wishes). */
export function redirect() {
  decide();
}
