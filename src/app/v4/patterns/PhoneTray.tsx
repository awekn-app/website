// A graphite tray with one app screen standing in it, bleeding off the bottom edge (Mobbin's "Screens" card).
// A squarish clip is a close-up (a detail of a screen at reading size): it sits larger, with a plain rounded edge.
// A Zeno chat window (header and thread, cut to the thread's height) sits whole and centred, as on home; a short
// one sets the tray's height, with the same room above and below.
import { ScreenVideo, type MediaId } from "../ui";
import { MEDIA } from "../media.generated";
import s from "./patterns.module.css";

export function PhoneTray({ id, className }: { id: MediaId; className?: string }) {
  const chat = MEDIA[id].chat;
  const detail = !chat && MEDIA[id].w / MEDIA[id].h > 0.8;
  // a short chat window (V08, cut to its thread) gets a tray sized to it, never a small card floating in a tall tray
  const short = chat && MEDIA[id].h < MEDIA[id].w * 1.2;
  return (
    <div className={[s.phoneTray, detail ? s.detailTray : "", chat ? s.zenoTray : "", short ? s.zenoShort : "", className].filter(Boolean).join(" ")}>
      <ScreenVideo id={id} frame={detail ? "desktop" : undefined} />
    </div>
  );
}
