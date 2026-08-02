import { scoreColor } from "../styles/theme";

export default function ScoreDial({ score }) {
  const color = scoreColor(score);
  return (
    <div style={{ textAlign: "right" }}>
      <div style={{ fontFamily: "'Archivo', sans-serif", fontWeight: 700, fontSize: 44, lineHeight: 1, color }}>
        {score}
      </div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#8A8778", letterSpacing: 1 }}>
        / 100
      </div>
    </div>
  );
}
