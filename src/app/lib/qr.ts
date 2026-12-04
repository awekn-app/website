import QRCode from "qrcode";

/**
 * A QR code as an inline SVG string, drawn on the server (no script on the page): dark modules on a light square,
 * the quiet zone kept, error correction M (a phone reads it off a laptop screen at an angle).
 */
export async function qrSvg(text: string): Promise<string> {
  return QRCode.toString(text, { type: "svg", errorCorrectionLevel: "M", margin: 2, color: { dark: "#050506", light: "#F5F5F7" } });
}
