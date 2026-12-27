import { ImageResponse } from "next/og";

export const dynamic = "force-static";

// The picture shown when the site is shared on WhatsApp, Facebook, etc.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#14202f", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 44, color: "#f58a55" }}>Umusare</div>
        <div style={{ display: "flex", fontSize: 92, lineHeight: 1.1, maxWidth: 950 }}>A trusted driver for your own car</div>
        <div style={{ display: "flex", fontSize: 36, color: "#c9d3df" }}>Kigali. Book on WhatsApp.</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
