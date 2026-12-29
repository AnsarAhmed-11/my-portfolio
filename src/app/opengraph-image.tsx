import { ImageResponse } from "next/og";

export const alt = "Ahmed Developers — Web Development Studio & Full Stack Portfolio";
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
          padding: "72px 80px",
          backgroundColor: "#0b0b0c",
          backgroundImage:
            "radial-gradient(circle at 80% 15%, rgba(212,175,106,0.18), transparent 45%)",
          color: "#f3efe8",
          border: "1px solid #272522",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              border: "2px solid #d4af6a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#d4af6a",
              fontSize: "26px",
              fontStyle: "italic",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div
            style={{
              fontSize: "18px",
              letterSpacing: "0.2em",
              color: "#cbc5ba",
              textTransform: "uppercase",
            }}
          >
            Ahmed Developers
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              color: "#f3efe8",
            }}
          >
            Web craft built to convert.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#d4af6a",
              fontStyle: "italic",
            }}
          >
            Next.js  |  MERN Stack  |  E-commerce  |  Custom Web Applications
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #272522",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#9a948a",
          }}
        >
          <span>ahmeddevelopers.vercel.app</span>
          <span style={{ color: "#e7cca0" }}>Portfolio Websites from INR 1,999</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
