import { ImageResponse } from "next/og";

export const alt = "Kongu A2 Technologies — Building the Future with Artificial Intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "radial-gradient(circle at 80% 20%, #3b2a8a 0%, #0b1030 45%, #070B18 100%)", color: "#F7F9FF", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 8, color: "#00D4FF" }}>AI · DATA · CLOUD · TRAINING</div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, marginTop: 24, lineHeight: 1.05 }}>KONGU <span style={{ color: "#00D4FF", marginLeft: 24 }}>A2</span></div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, lineHeight: 1.05 }}>TECHNOLOGIES</div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 36, color: "#C4B5FD" }}>Building the Future with Artificial Intelligence</div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 40, color: "#A7B0C3" }}>AI Training · Internships · College Workshops · Corporate Training — Coimbatore, India</div>
      </div>
    ),
    size,
  );
}
