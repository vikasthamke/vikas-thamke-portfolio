import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card generated at the edge — no design tool needed. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0a0a0c 0%, #16161d 100%)",
          color: "#ededf0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", color: "#818cf8", fontSize: 28, letterSpacing: 4 }}>
          DATA ENGINEER
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, marginTop: 16 }}>
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: "#9d9da8",
            marginTop: 24,
            maxWidth: 900,
          }}
        >
          Real-time & batch data pipelines · Azure · AWS · Spark · Kafka · Snowflake ·
          DBT
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            fontSize: 26,
            color: "#818cf8",
          }}
        >
          {site.url.replace("https://", "")}
        </div>
      </div>
    ),
    size,
  );
}
