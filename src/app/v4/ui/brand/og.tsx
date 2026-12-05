import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { flatMarkSvg, dataUri } from "./svgString";

/**
 * The share card for every route (PLAN 9.2): black, the A mark, a title in Hanken Grotesk SemiBold
 * and one line under it in Regular. Flat: no gradient, no glow. Use from any opengraph-image.tsx:
 *
 *   export const size = OG_SIZE; export const contentType = "image/png";
 *   export default function Image() { return ogImage({ title: "Zeno", line: "A coach that knows your training." }); }
 */
export const OG_SIZE = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "src/app/v4/ui/brand/fonts");

export async function ogImage({ title, line }: { title: string; line: string }) {
  const [semi, regular] = await Promise.all([
    readFile(join(fontDir, "HankenGrotesk_600SemiBold.ttf")),
    readFile(join(fontDir, "HankenGrotesk_400Regular.ttf")),
  ]);
  const long = title.length > 30;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#000000",
          color: "#FFFFFF",
          fontFamily: "Hanken Grotesk",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dataUri(flatMarkSvg())} alt="" width={92} height={72} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: long ? 84 : 112, fontWeight: 600, lineHeight: 1, letterSpacing: long ? -2.5 : -3.5, maxWidth: 1000 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 36, fontWeight: 400, color: "#A1A1A8" }}>{line}</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Hanken Grotesk", data: semi, weight: 600, style: "normal" },
        { name: "Hanken Grotesk", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
