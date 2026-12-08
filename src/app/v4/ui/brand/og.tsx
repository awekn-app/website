import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { flatMarkSvg, dataUri } from "./svgString";

/**
 * The share card for every route (PLAN 9.2): black, the A mark, a title in Hanken Grotesk SemiBold
 * and one line under it in Regular, and on the right a real app screen standing in the card and cropped by its
 * bottom edge (og-screens/: the clip posters as JPEG, which the renderer reads). Flat: no gradient, no glow. Use from any opengraph-image.tsx:
 *
 *   export const size = OG_SIZE; export const contentType = "image/png";
 *   export default function Image() { return ogImage({ title: "Zeno", line: "Your training companion. It knows every set." }); }
 */
export const OG_SIZE = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "src/app/v4/ui/brand/fonts");
const screenDir = join(process.cwd(), "src/app/v4/ui/brand/og-screens");

export type OgScreen = "V01" | "V06";

export async function ogImage({ title, line, screen = "V01" }: { title: string; line: string; screen?: OgScreen }) {
  const [semi, regular, shot] = await Promise.all([
    readFile(join(fontDir, "HankenGrotesk_600SemiBold.ttf")),
    readFile(join(fontDir, "HankenGrotesk_400Regular.ttf")),
    readFile(join(screenDir, `${screen}.jpg`)),
  ]);
  // three sizes so a mid-length title (a plan name like "Upper / Lower 4x") sets on one line, never orphaning a word
  const size = title.length > 24 ? 72 : title.length > 12 ? 84 : 104;
  const shotUri = `data:image/jpeg;base64,${shot.toString("base64")}`;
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
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dataUri(flatMarkSvg())} alt="" width={92} height={72} />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          <div style={{ fontSize: size, fontWeight: 600, lineHeight: 1, letterSpacing: size === 104 ? -3.5 : size === 84 ? -2.5 : -2 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 30, lineHeight: 1.3, fontWeight: 400, color: "#A1A1A8" }}>{line}</div>
        </div>
        <div
          style={{
            position: "absolute",
            right: 80,
            top: 72,
            width: 300,
            height: 652,
            display: "flex",
            borderRadius: 40,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.14)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shotUri} alt="" width={300} height={652} />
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
