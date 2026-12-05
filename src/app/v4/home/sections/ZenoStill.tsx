// A still of a real Zeno reply, cropped to the reply card (the marquee). Until lane 4 delivers the poster it is
// an empty graphite card of the same size, never an invented reply.
import { MEDIA, type MediaId } from "./ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export function ZenoStill({ id }: { id: MediaId }) {
  const m = MEDIA[id];
  return (
    <figure className={s.still}>
      {m.ready ? (
        <img src={m.poster360} alt="" loading="lazy" decoding="async" width={360} height={Math.round((360 * m.h) / m.w)} />
      ) : null}
      <figcaption className={t.srOnly}>{m.alt}</figcaption>
    </figure>
  );
}
