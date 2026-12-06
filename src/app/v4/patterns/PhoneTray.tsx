// A graphite tray with one app screen standing in it, bleeding off the bottom edge (Mobbin's "Screens" card).
// A squarish clip is a close-up (a detail of a screen at reading size): it sits larger, with a plain rounded edge.
// A Zeno chat window (header and thread, about 0.6 wide to tall) sits whole and centred, as on home.
import { ScreenVideo, type MediaId } from "../ui";
import { MEDIA } from "../media.generated";
import s from "./patterns.module.css";

export function PhoneTray({ id, className }: { id: MediaId; className?: string }) {
  const ratio = MEDIA[id].w / MEDIA[id].h;
  const detail = ratio > 0.8;
  const chat = ratio > 0.55 && ratio <= 0.8;
  return (
    <div className={[s.phoneTray, detail ? s.detailTray : "", chat ? s.zenoTray : "", className].filter(Boolean).join(" ")}>
      <ScreenVideo id={id} frame={detail ? "desktop" : undefined} />
    </div>
  );
}
