import { scoreColor } from "../styles/theme";

export default function HistoryList({ scans, onSelect, activeId }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          letterSpacing: 1,
          color: "#8A8778",
          marginBottom: 10,
          textTransform: "uppercase",
        }}
      >
        Recent scans
      </div>
      {scans.map((s) => (
        <button
          key={s._id}
          onClick={() => onSelect(s._id)}
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: activeId === s._id ? "#EFEBDD" : "none",
            border: "none",
            borderBottom: "1px solid #E4E1D6",
            padding: "10px 8px",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12.5,
              color: "#1A1917",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              maxWidth: 200,
            }}
          >
            {s.url.replace(/^https?:\/\//, "")}
          </span>
          <span style={{ fontFamily: "'Archivo', sans-serif", fontWeight: 700, fontSize: 13, color: scoreColor(s.score) }}>
            {s.score}
          </span>
        </button>
      ))}
    </div>
  );
}
