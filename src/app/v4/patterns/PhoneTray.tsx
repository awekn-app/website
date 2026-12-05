// A graphite tray with one app screen standing in it, bleeding off the bottom edge (Mobbin's "Screens" card).
// A squarish clip is a close-up (a detail of a screen at reading size): it sits larger, with a plain rounded edge.
import { ScreenVideo, type MediaId } from "../ui";
import { MEDIA } from "../media.generated";
import s from "./patterns.module.css";

export function PhoneTray({ id, className }: { id: MediaId; className?: string }) {
  const detail = MEDIA[id].w / MEDIA[id].h > 0.8;
  return (
    <div className={[s.phoneTray, detail ? s.detailTray : "", className].filter(Boolean).join(" ")}>
      <ScreenVideo id={id} frame={detail ? "desktop" : undefined} />
    </div>
  );
}
