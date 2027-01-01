import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Brokwise — India's Verified Real Estate Broker Network";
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
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 80% 20%, rgba(232,182,98,0.22), transparent 55%), linear-gradient(135deg, #020408 0%, #07101F 55%, #0D1B2E 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand pill */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 999,
              background: "linear-gradient(135deg, #F3CD86, #C9A96E)",
              color: "#07101F",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            B
          </div>
          <span
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: "#E8B662",
              letterSpacing: "-0.02em",
            }}
          >
            Brokwise
          </span>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span style={{ color: "#F1F5F9" }}>India&apos;s Verified Network for</span>
            <span style={{ color: "#E8B662" }}>Real Estate Brokers.</span>
          </div>
          <div style={{ fontSize: 26, color: "#CBD5E1", lineHeight: 1.4 }}>
            Aadhaar &amp; RERA-verified brokers · Validated listings · 100% contact privacy
          </div>
        </div>

        {/* Footer trust strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 24,
            fontSize: 20,
            color: "#94A3B8",
          }}
        >
          <span>Connect. Transact. Grow.</span>
          <span style={{ color: "#E8B662", fontWeight: 600 }}>brokwise.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
