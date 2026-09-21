import { ImageResponse } from "next/og";
import { site } from "@/content/data/site";

export const runtime = "edge";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social card: terminal prompt on near-black, matching the site's dark theme. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#080D0C",
          fontFamily: "monospace",
        }}
      >
        <div style={{ color: "#39FF88", fontSize: 30 }}>~$ whoami</div>
        <div
          style={{
            color: "#E8F5EE",
            fontSize: 80,
            fontWeight: 700,
            marginTop: 20,
          }}
        >
          {site.name}
        </div>
        <div style={{ color: "#8FA99B", fontSize: 34, marginTop: 20 }}>
          {site.role}
        </div>
        <div style={{ color: "#39FF88", fontSize: 26, marginTop: 48 }}>
          github.com/{site.handle}
        </div>
      </div>
    ),
    size
  );
}
