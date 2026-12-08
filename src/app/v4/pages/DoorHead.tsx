import t from "../patterns/type.module.css";
import s from "./Door.module.css";

export { s as doorStyles };

/** the done mark: white on black, the app's done platinum, never a colour */
export function DoneMark() {
  return (
    <div className={s.done} aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 22 22">
        <path d="M5.5 11.5 L9.2 15 L16.5 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** A door's head (pages/Door): the done mark when it is done, the caption, the title. Safe in a client component. */
export function DoorHead({ kicker, title, done = false }: { kicker?: string; title: string; done?: boolean }) {
  return (
    <>
      {done ? <DoneMark /> : null}
      {kicker ? <p className={`${t.caption} ${s.kicker}`}>{kicker}</p> : null}
      <h1 className={`${t.close} ${s.title}`}>{title}</h1>
    </>
  );
}
