import { ImageResponse } from "next/og";

export const alt = "Stride — Prepare for what moves you";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#f3f5ed",
          color: "#17231f",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 700, letterSpacing: -2 }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "#244c3b", color: "#d6f36a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 }}>↗</div>
          stride.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 76, lineHeight: 1.02, fontWeight: 700, letterSpacing: -4, display: "flex", flexDirection: "column" }}>
            <span>Big goals.</span>
            <span style={{ color: "#52745e" }}>Clear direction.</span>
          </div>
          <div style={{ fontSize: 25, color: "#69756e" }}>Prepare for what moves you.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 18, color: "#718071" }}>
          <span>Training · Nutrition · Progress</span>
          <span>usestridelab.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
