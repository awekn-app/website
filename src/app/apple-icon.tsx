import { ImageResponse } from "next/og";
import { flatMarkSvg, dataUri } from "./v4/ui/brand/svgString";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The home-screen icon: the white A mark on black. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000000" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dataUri(flatMarkSvg())} alt="" width={116} height={91} style={{ marginTop: 2 }} />
      </div>
    ),
    { ...size },
  );
}
