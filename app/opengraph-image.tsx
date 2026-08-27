import { ImageResponse } from "next/og";

export const alt = "Krishna Dixit — Lead Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#0B0F1A";
const CHROME = "#06090F";
const LINE = "#1B2335";
const TXT = "#CDD5E1";
const DIM = "#69768F";
const ACCENT = "#F2A03D";

/** The share card is a screenshot of the editor, because that is the product. */
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: BG,
          fontFamily: "monospace",
        }}
      >
        {/* title bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: 56,
            background: CHROME,
            borderBottom: `1px solid ${LINE}`,
            padding: "0 24px",
            gap: 10,
          }}
        >
          <div style={{ width: 13, height: 13, borderRadius: 7, background: "#F27D72" }} />
          <div style={{ width: 13, height: 13, borderRadius: 7, background: ACCENT }} />
          <div style={{ width: 13, height: 13, borderRadius: 7, background: "#7FBF9B" }} />
          <div style={{ flex: 1, display: "flex", justifyContent: "center", color: DIM, fontSize: 20 }}>
            README.md — krishna-dixit — kd-code
          </div>
        </div>

        <div style={{ display: "flex", flex: 1 }}>
          {/* activity rail */}
          <div
            style={{
              width: 64,
              background: CHROME,
              borderRight: `1px solid ${LINE}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              paddingTop: 18,
              gap: 16,
            }}
          >
            {[ACCENT, "#3D4759", "#3D4759", "#3D4759", "#3D4759"].map((c, i) => (
              <div key={i} style={{ width: 22, height: 22, borderRadius: 5, background: c, opacity: i ? 0.5 : 1 }} />
            ))}
          </div>

          {/* body */}
          <div style={{ display: "flex", flexDirection: "column", padding: "48px 56px", flex: 1 }}>
            <div style={{ color: ACCENT, fontSize: 22, letterSpacing: 4 }}>README.MD</div>
            <div
              style={{
                color: "#FFFFFF",
                fontSize: 86,
                fontWeight: 700,
                letterSpacing: -3,
                marginTop: 14,
                lineHeight: 1.05,
              }}
            >
              Krishna Dixit
            </div>
            <div style={{ color: ACCENT, fontSize: 28, marginTop: 16 }}>
              Lead Software Developer · Seeking SDE roles
            </div>

            <div style={{ display: "flex", gap: 20, marginTop: 44 }}>
              {[
                { v: "90%+", l: "extraction accuracy" },
                { v: "<200ms", l: "inference latency" },
                { v: "+30%", l: "API response time" },
              ].map((m) => (
                <div
                  key={m.l}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    border: `1px solid ${LINE}`,
                    borderRadius: 12,
                    padding: "18px 22px",
                    background: "#0D121D",
                  }}
                >
                  <div style={{ color: ACCENT, fontSize: 42, fontWeight: 700 }}>{m.v}</div>
                  <div style={{ color: TXT, fontSize: 20, marginTop: 6 }}>{m.l}</div>
                </div>
              ))}
            </div>

            <div style={{ color: DIM, fontSize: 22, marginTop: "auto" }}>
              MedRisk AI · Scan &amp; Save · SAGIT — Winner, IKIGAI National Hackathon 2026
            </div>
          </div>
        </div>

        {/* status bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: 42,
            background: CHROME,
            borderTop: `1px solid ${LINE}`,
            padding: "0 24px",
            color: DIM,
            fontSize: 18,
            gap: 24,
          }}
        >
          <span style={{ color: ACCENT }}>main</span>
          <span>Gwalior, IN</span>
          <span style={{ flex: 1 }} />
          <span style={{ color: ACCENT }}>Open to work</span>
        </div>
      </div>
    ),
    size
  );
}
