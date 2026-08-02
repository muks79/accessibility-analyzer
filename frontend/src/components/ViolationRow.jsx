import { useState } from "react";
import { IMPACT_COLORS } from "../styles/theme";

export default function ViolationRow({ violation }) {
  const [open, setOpen] = useState(false);
  const color = IMPACT_COLORS[violation.impact];

  return (
    <div style={{ borderBottom: "1px solid #E4E1D6" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 4px",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <span style={{ width: 4, alignSelf: "stretch", background: color, flexShrink: 0, borderRadius: 1 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "#1A1917" }}>
            {violation.id}
          </div>
          <div style={{ fontSize: 14, color: "#514F47", marginTop: 2 }}>{violation.help}</div>
        </div>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: 0.5,
            color,
            flexShrink: 0,
          }}
        >
          {violation.impact}
        </span>
        <span style={{ color: "#B3B0A2", flexShrink: 0 }}>{open ? "\u2212" : "+"}</span>
      </button>

      {open && (
        <div style={{ padding: "0 4px 18px 22px" }}>
          {violation.nodes.map((node, i) => (
            <pre
              key={i}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12.5,
                background: "#1A1917",
                color: "#E4E1D6",
                padding: "10px 12px",
                borderRadius: 4,
                overflowX: "auto",
                margin: "6px 0",
              }}
            >
              {node.html}
            </pre>
          ))}
          <a href={violation.helpUrl} target="_blank" rel="noreferrer" style={{ fontSize: 12.5, color: "#2F5D50" }}>
            How to fix this →
          </a>
        </div>
      )}
    </div>
  );
}
