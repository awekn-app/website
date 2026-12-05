// A graphite tray with one app screen standing in it, bleeding off the bottom edge (Mobbin's "Screens" card).
import { ScreenVideo, type MediaId } from "../home/sections/ui";
import s from "./patterns.module.css";

export function PhoneTray({ id, className }: { id: MediaId; className?: string }) {
  return (
    <div className={[s.phoneTray, className].filter(Boolean).join(" ")}>
      <ScreenVideo id={id} />
    </div>
  );
}
