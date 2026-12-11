import { ImageResponse } from "next/og";

export const alt = "Stride: prepare for what moves you";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 40, background: "#1d4430", fontFamily: "Arial, sans-serif" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 56, borderRadius: 32, background: "#ffffff", color: "#121513" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 32, fontWeight: 600, letterSpacing: -1 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "#1d4430", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 5, padding: 10 }}>
              <div style={{ width: 7, height: 11, borderRadius: 4, background: "#d9f65c" }} />
              <div style={{ width: 7, height: 19, borderRadius: 4, background: "#d9f65c" }} />
              <div style={{ width: 7, height: 27, borderRadius: 4, background: "#d9f65c" }} />
            </div>
            Stride
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ fontSize: 84, lineHeight: 1, fontWeight: 400, letterSpacing: -4, display: "flex", flexDirection: "column" }}>
              <span>Train for the thing</span>
              <span>you signed up for.</span>
            </div>
            <div style={{ fontSize: 26, color: "#545955" }}>Race, fight, lift or play. Start from where you are.</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 20, color: "#545955" }}>
            <span style={{ padding: "10px 20px", borderRadius: 999, background: "#d9f65c", color: "#121513" }}>Build my plan</span>
            <span>usestridelab.com</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
