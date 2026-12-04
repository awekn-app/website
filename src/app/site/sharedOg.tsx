import { ImageResponse } from "next/og";
import { chromeMarkSvg, chromeWordSvg, dataUri } from "./brand/svgString";

export const OG_SIZE = { width: 1200, height: 630 };

/** The share card for a shared link: the site's chrome card with the link's own words (never a person's data). */
export function sharedOg(title: string, line: string) {
  const mark = dataUri(chromeMarkSvg());
  const word = dataUri(chromeWordSvg());
  const size = title.length > 22 ? 72 : 92;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "linear-gradient(180deg, #111113 0%, #050506 75%)", color: "#F5F5F7", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", right: -60, top: -260, width: 820, height: 820, display: "flex", background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 36%, rgba(255,255,255,0) 60%)" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} alt="" width={380} height={297} style={{ position: "absolute", right: 110, top: 150, opacity: 0.9 }} />
        <div style={{ display: "flex", flexDirection: "column", padding: "70px 72px", width: 760, height: "100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={word} alt="" width={236} height={55} />
          <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
            <div style={{ fontSize: size, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3, display: "flex" }}>{title}</div>
            <div style={{ display: "flex", marginTop: 26, fontSize: 28, color: "#C7C8CD" }}>{line}</div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
